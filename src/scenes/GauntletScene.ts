import Phaser from 'phaser';
import EventEmitter from 'eventemitter3';
import { setTouchControls } from '@pillowfort/web-kit/platform';
import { STAGES } from '../stages';
import { StageSimulation } from '../physics';
import { GauntletRenderer } from '../renderer';
import type { GauntletAudio } from '../audio';
import type { InputState, ScreenState } from '../types';

export interface HudSnapshot {
  screen: ScreenState;
  stageIndex: number;
  stageCount: number;
  stageName: string;
  deaths: number;
  runTimeSec: number;
  stageDeaths: number;
  stageTimeSec: number;
}

export class GauntletScene extends Phaser.Scene {
  public sim!: StageSimulation;
  public gauntletRenderer!: GauntletRenderer;
  public eventsBus!: EventEmitter;
  public audio!: GauntletAudio;

  public screen: ScreenState = 'title';
  public stageIndex = 0;
  public totalDeaths = 0;
  public totalRunTime = 0;
  public stageTime = 0;
  public paused = false;

  private keys!: {
    left: Phaser.Input.Keyboard.Key;
    right: Phaser.Input.Keyboard.Key;
    up: Phaser.Input.Keyboard.Key;
    down: Phaser.Input.Keyboard.Key;
    a: Phaser.Input.Keyboard.Key;
    d: Phaser.Input.Keyboard.Key;
    w: Phaser.Input.Keyboard.Key;
    s: Phaser.Input.Keyboard.Key;
    space: Phaser.Input.Keyboard.Key;
    z: Phaser.Input.Keyboard.Key;
    j: Phaser.Input.Keyboard.Key;
    x: Phaser.Input.Keyboard.Key;
    shift: Phaser.Input.Keyboard.Key;
    r: Phaser.Input.Keyboard.Key;
    m: Phaser.Input.Keyboard.Key;
  };

  private prevJumpHeld = false;
  private prevSlashHeld = false;
  private pointerSlashQueued = false;
  private camX = 0;
  private camY = 0;
  private hudEmitAccum = 0;
  private resizeHandler?: () => void;

  constructor() {
    super({ key: 'GauntletScene' });
  }

  public init(data: { eventsBus?: EventEmitter; audio?: GauntletAudio }): void {
    if (data?.eventsBus) this.eventsBus = data.eventsBus;
    if (data?.audio) this.audio = data.audio;
  }

  public create(): void {
    this.screen = 'title';
    this.stageIndex = 0;
    this.totalDeaths = 0;
    this.totalRunTime = 0;
    this.stageTime = 0;
    this.paused = false;
    this.prevJumpHeld = false;
    this.prevSlashHeld = false;
    this.pointerSlashQueued = false;

    this.gauntletRenderer = new GauntletRenderer(this);
    this.loadStageInternal(0, false);

    // Keyboard bindings
    const kb = this.input.keyboard!;
    this.keys = {
      left: kb.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT, false),
      right: kb.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT, false),
      up: kb.addKey(Phaser.Input.Keyboard.KeyCodes.UP, false),
      down: kb.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN, false),
      a: kb.addKey(Phaser.Input.Keyboard.KeyCodes.A, false),
      d: kb.addKey(Phaser.Input.Keyboard.KeyCodes.D, false),
      w: kb.addKey(Phaser.Input.Keyboard.KeyCodes.W, false),
      s: kb.addKey(Phaser.Input.Keyboard.KeyCodes.S, false),
      space: kb.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE, false),
      z: kb.addKey(Phaser.Input.Keyboard.KeyCodes.Z, false),
      j: kb.addKey(Phaser.Input.Keyboard.KeyCodes.J, false),
      x: kb.addKey(Phaser.Input.Keyboard.KeyCodes.X, false),
      shift: kb.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT, false),
      r: kb.addKey(Phaser.Input.Keyboard.KeyCodes.R, false),
      m: kb.addKey(Phaser.Input.Keyboard.KeyCodes.M, false),
    };

    // Mouse / pointer tap on canvas while airborne triggers pogo slash
    this.input.on('pointerdown', () => {
      if (this.screen === 'playing' && !this.paused) {
        this.audio?.unlockAndStartBgm();
        this.pointerSlashQueued = true;
      }
    });

    // Quick restart & mute hotkeys
    this.keys.r.on('down', () => {
      if (this.screen === 'playing') {
        this.restartCurrentStage();
      }
    });

    this.keys.m.on('down', () => {
      if (this.audio) {
        const muted = this.audio.toggleMute();
        this.eventsBus?.emit('mute-changed', muted);
      }
    });

    this.updateCameraLayout();
    this.resizeHandler = () => this.updateCameraLayout();
    this.scale.on('resize', this.resizeHandler);

    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
        this.resizeHandler = undefined;
      }
      setTouchControls(null);
      this.gauntletRenderer?.destroy();
    });

    setTouchControls(null);
    this.emitHud();
    this.eventsBus?.emit('scene-ready', this);
  }

  public startNewRun(startStage = 0): void {
    this.audio?.unlockAndStartBgm();
    this.totalDeaths = 0;
    this.totalRunTime = 0;
    this.stageTime = 0;
    this.paused = false;
    this.screen = 'playing';
    this.loadStageInternal(Math.max(0, Math.min(startStage, STAGES.length - 1)), false);
    this.enableTouchGamepad();
    this.emitHud();
  }

  public loadStage(index: number): void {
    const clamped = Math.max(0, Math.min(index, STAGES.length - 1));
    this.stageTime = 0;
    this.screen = 'playing';
    this.loadStageInternal(clamped, false);
    this.enableTouchGamepad();
    this.emitHud();
  }

  public nextStage(): void {
    this.audio?.unlockAndStartBgm();
    if (this.stageIndex + 1 < STAGES.length) {
      this.stageIndex += 1;
      this.stageTime = 0;
      this.screen = 'playing';
      this.loadStageInternal(this.stageIndex, false);
      this.enableTouchGamepad();
      this.emitHud();
    } else {
      this.screen = 'gameover';
      setTouchControls(null);
      this.emitHud();
      this.eventsBus?.emit('victory', this.getSnapshot());
    }
  }

  public restartCurrentStage(): void {
    if (!this.sim) return;
    this.sim.resetStage(false);
    this.emitHud();
  }

  private enableTouchGamepad(): void {
    setTouchControls({
      dpad: 'arrows',
      a: { label: 'JUMP', key: 'Space' },
      b: { label: 'POGO', key: 'KeyZ' },
    });
  }

  private loadStageInternal(index: number, keepShards: boolean): void {
    this.stageIndex = index;
    const def = STAGES[index];
    this.sim = new StageSimulation(def, {
      onJump: () => this.audio?.playJump(),
      onWallJump: () => this.audio?.playWallJump(),
      onSlash: () => this.audio?.playSlash(),
      onPogo: () => {
        this.audio?.playPogo();
        navigator.vibrate?.(12);
      },
      onDeath: () => {
        this.totalDeaths += 1;
        this.audio?.playDeath();
        navigator.vibrate?.(25);
        this.emitHud();
      },
      onTrap: () => this.audio?.playTrap(),
      onCrumble: () => this.audio?.playCrumble(),
      onStageClear: () => this.handleStageClear(),
    });
    if (!keepShards) {
      this.sim.shards = [];
    }

    this.gauntletRenderer.rebuildStaticHints(this.sim);
    this.camX = this.sim.player.x + 120;
    this.camY = this.sim.player.y - 40;
    this.updateCameraLayout();
  }

  private handleStageClear(): void {
    this.audio?.playClear();
    navigator.vibrate?.([15, 40, 25]);
    setTouchControls(null);

    if (this.stageIndex + 1 >= STAGES.length) {
      this.screen = 'gameover';
      this.emitHud();
      this.eventsBus?.emit('victory', this.getSnapshot());
    } else {
      this.screen = 'stage_clear';
      this.emitHud();
      this.eventsBus?.emit('stage-clear', this.getSnapshot());
    }
  }

  private updateCameraLayout(): void {
    if (!this.cameras?.main || !this.sim) return;
    const cam = this.cameras.main;
    const vw = this.scale.width || 1280;
    const vh = this.scale.height || 720;

    // Fit ~640px vertical world height nicely across desktop and mobile landscape
    const targetH = this.sim.stage.worldHeight;
    const zoomY = vh / targetH;
    const zoomX = vw / 1020;
    const zoom = Math.max(0.55, Math.min(1.65, Math.min(zoomY * 1.04, zoomX * 1.15)));

    cam.setZoom(zoom);
    cam.setBounds(0, 0, this.sim.stage.worldWidth, this.sim.stage.worldHeight);
  }

  private pollInput(): InputState {
    let left = this.keys.left.isDown || this.keys.a.isDown;
    let right = this.keys.right.isDown || this.keys.d.isDown;
    let down = this.keys.down.isDown || this.keys.s.isDown;
    let jumpHeld = this.keys.space.isDown || this.keys.up.isDown || this.keys.w.isDown;
    let slashHeld =
      this.keys.z.isDown ||
      this.keys.j.isDown ||
      this.keys.x.isDown ||
      this.keys.shift.isDown;

    // Hardware Gamepad support via navigator.getGamepads()
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const pad of pads) {
      if (!pad) continue;
      if (pad.axes[0] < -0.35 || pad.buttons[14]?.pressed) left = true;
      if (pad.axes[0] > 0.35 || pad.buttons[15]?.pressed) right = true;
      if (pad.axes[1] > 0.45 || pad.buttons[13]?.pressed) down = true;
      if (pad.buttons[0]?.pressed || pad.buttons[12]?.pressed) jumpHeld = true;
      if (pad.buttons[2]?.pressed || pad.buttons[1]?.pressed || pad.buttons[5]?.pressed) {
        slashHeld = true;
      }
    }

    const jumpPressed = jumpHeld && !this.prevJumpHeld;
    const slashPressed = (slashHeld && !this.prevSlashHeld) || this.pointerSlashQueued;

    this.prevJumpHeld = jumpHeld;
    this.prevSlashHeld = slashHeld;
    this.pointerSlashQueued = false;

    return { left, right, down, jumpHeld, jumpPressed, slashPressed };
  }

  public update(_time: number, delta: number): void {
    if (this.paused || !this.sim) return;
    const dt = Math.min(delta / 1000, 0.05);
    this.stepSimulation(dt);
  }

  public stepFixed(seconds: number): void {
    const stepSize = 1 / 60;
    let rem = Math.max(0, seconds);
    while (rem > 0.0001) {
      const dt = Math.min(stepSize, rem);
      this.stepSimulation(dt);
      rem -= dt;
    }
  }

  private stepSimulation(dt: number): void {
    const isDemo = this.screen !== 'playing';
    const input: InputState = isDemo
      ? { left: false, right: false, down: false, jumpHeld: false, jumpPressed: false, slashPressed: false }
      : this.pollInput();

    if (!isDemo) {
      this.totalRunTime += dt;
      this.stageTime += dt;
    }

    this.sim.step(dt, input, isDemo);

    // Smooth look-ahead camera tracking
    const p = this.sim.player;
    const targetX = isDemo ? 560 : p.x + p.w * 0.5 + p.facing * 70;
    const targetY = isDemo ? 350 : p.y + p.h * 0.5 - 24;

    const lerp = Math.min(1, dt * 8.5);
    this.camX += (targetX - this.camX) * lerp;
    this.camY += (targetY - this.camY) * lerp;

    let shakeX = 0;
    let shakeY = 0;
    if (this.sim.shakeTimer > 0) {
      const mag = this.sim.shakeIntensity * (this.sim.shakeTimer / 0.22);
      shakeX = (Math.random() - 0.5) * 2 * mag;
      shakeY = (Math.random() - 0.5) * 2 * mag;
    }

    this.cameras.main.centerOn(this.camX + shakeX, this.camY + shakeY);
    this.gauntletRenderer.render(this.sim);

    this.hudEmitAccum += dt;
    if (this.hudEmitAccum >= 0.08) {
      this.hudEmitAccum = 0;
      this.emitHud();
    }
  }

  public getSnapshot(): HudSnapshot {
    return {
      screen: this.screen,
      stageIndex: this.stageIndex,
      stageCount: STAGES.length,
      stageName: this.sim?.stage.name ?? STAGES[0].name,
      deaths: this.totalDeaths,
      runTimeSec: this.totalRunTime,
      stageDeaths: this.sim?.deathsInStage ?? 0,
      stageTimeSec: this.stageTime,
    };
  }

  private emitHud(): void {
    this.eventsBus?.emit('hud-update', this.getSnapshot());
  }
}
