import type {
  CrusherDef,
  ExitDef,
  InputState,
  PlatformDef,
  PlayerState,
  Rect,
  SawDef,
  Shard,
  ShockRing,
  Spark,
  SpikeDef,
  StageDef,
} from './types';

// Tuned precision platformer constants
export const PHYSICS = {
  GRAVITY: 1950,
  MAX_FALL: 920,
  WALL_SLIDE_SPEED: 115,
  MOVE_SPEED: 325,
  GROUND_ACCEL: 2900,
  GROUND_DECEL: 2800,
  AIR_ACCEL: 2100,
  AIR_DECEL: 1100,
  JUMP_VEL: -625,
  JUMP_CUT_MULT: 0.48,
  WALL_JUMP_VX: 345,
  WALL_JUMP_VY: -595,
  WALL_JUMP_LOCK: 0.095,
  POGO_VEL: -595,
  COYOTE_TIME: 0.105,
  JUMP_BUFFER: 0.125,
  SLASH_DURATION: 0.135,
  SLASH_COOLDOWN: 0.19,
  RESPAWN_DELAY: 0.44,
  PLAYER_W: 18,
  PLAYER_H: 38,
};

export interface RuntimePlatform {
  def: PlatformDef;
  x: number;
  y: number;
  w: number;
  h: number;
  active: boolean;
  /** For crumble: 0 = intact, 1 = shaking, 2 = falling */
  crumbleState: 0 | 1 | 2;
  crumbleTimer: number;
  fallVy: number;
  /** For vanish_beat / vanish_approach visual alpha 0..1 */
  alpha: number;
  vanishTriggered: boolean;
}

export interface RuntimeSpike {
  def: SpikeDef;
  triggered: boolean;
  /** 0 = hidden flush, 1 = fully extended */
  extend: number;
}

export interface RuntimeSaw {
  def: SawDef;
  x: number;
  y: number;
  angle: number;
  progress: number;
  dir: 1 | -1;
}

export interface RuntimeCrusher {
  def: CrusherDef;
  x: number;
  y: number;
  w: number;
  h: number;
  triggered: boolean;
  delayTimer: number;
  progress: number; // 0..1
}

export interface RuntimeExit {
  def: ExitDef;
  x: number;
  y: number;
  w: number;
  h: number;
  fakeTriggered: boolean;
  moveProgress: number; // 0..1
  glitchTimer: number;
}

export interface SimEvents {
  onJump: () => void;
  onWallJump: () => void;
  onSlash: () => void;
  onPogo: (x: number, y: number) => void;
  onDeath: (x: number, y: number) => void;
  onTrap: () => void;
  onCrumble: () => void;
  onStageClear: () => void;
}

export class StageSimulation {
  public stage: StageDef;
  public player: PlayerState;
  public platforms: RuntimePlatform[] = [];
  public spikes: RuntimeSpike[] = [];
  public saws: RuntimeSaw[] = [];
  public crushers: RuntimeCrusher[] = [];
  public exit!: RuntimeExit;

  public shards: Shard[] = [];
  public sparks: Spark[] = [];
  public rings: ShockRing[] = [];

  public elapsed = 0;
  public hitStop = 0;
  public shakeTimer = 0;
  public shakeIntensity = 0;
  public stageCleared = false;
  public deathsInStage = 0;

  private events: SimEvents;

  constructor(stage: StageDef, events: SimEvents) {
    this.stage = stage;
    this.events = events;
    this.player = this.createPlayer(stage.spawn.x, stage.spawn.y);
    this.resetStage(false);
  }

  private createPlayer(x: number, y: number): PlayerState {
    const scarf = Array.from({ length: 5 }, () => ({ x: x + 9, y: y + 14 }));
    return {
      x,
      y,
      w: PHYSICS.PLAYER_W,
      h: PHYSICS.PLAYER_H,
      vx: 0,
      vy: 0,
      facing: 1,
      onGround: false,
      onWall: 0,
      coyoteTimer: 0,
      jumpBufferTimer: 0,
      wallJumpLockTimer: 0,
      slashTimer: 0,
      slashCooldown: 0,
      slashDidPogo: false,
      alive: true,
      respawnTimer: 0,
      runCycle: 0,
      squashX: 1,
      squashY: 1,
      scarf,
    };
  }

  public resetStage(keepShards = true): void {
    this.stageCleared = false;
    this.elapsed = 0;
    this.player = this.createPlayer(this.stage.spawn.x, this.stage.spawn.y);

    this.platforms = this.stage.platforms.map((def) => ({
      def,
      x: def.x,
      y: def.y,
      w: def.w,
      h: def.h,
      active: true,
      crumbleState: 0,
      crumbleTimer: 0,
      fallVy: 0,
      alpha: 1,
      vanishTriggered: false,
    }));

    this.spikes = this.stage.spikes.map((def) => ({
      def,
      triggered: !def.popup,
      extend: def.popup ? 0 : 1,
    }));

    this.saws = this.stage.saws.map((def) => {
      const p = def.phase ?? 0;
      return {
        def,
        x: def.x1 + (def.x2 - def.x1) * p,
        y: def.y1 + (def.y2 - def.y1) * p,
        angle: 0,
        progress: p,
        dir: 1,
      };
    });

    this.crushers = this.stage.crushers.map((def) => ({
      def,
      x: def.x,
      y: def.y,
      w: def.w,
      h: def.h,
      triggered: false,
      delayTimer: def.delay ?? 0,
      progress: 0,
    }));

    this.exit = {
      def: this.stage.exit,
      x: this.stage.exit.x,
      y: this.stage.exit.y,
      w: this.stage.exit.w,
      h: this.stage.exit.h,
      fakeTriggered: false,
      moveProgress: 0,
      glitchTimer: 0,
    };

    if (!keepShards) {
      this.shards = [];
      this.sparks = [];
      this.rings = [];
    }
  }

  public step(dt: number, input: InputState, demoMode = false): void {
    // Clamp dt and update hit-stop / shake
    const safeDt = Math.min(Math.max(dt, 0), 0.05);
    if (this.shakeTimer > 0) {
      this.shakeTimer = Math.max(0, this.shakeTimer - safeDt);
    }

    // Update particles even during hit-stop
    this.updateEffects(safeDt);

    if (this.hitStop > 0) {
      this.hitStop = Math.max(0, this.hitStop - safeDt);
      return;
    }

    this.elapsed += safeDt;

    // Update saws even in demo/title mode so world feels alive
    this.updateSaws(safeDt);
    this.updatePlatforms(safeDt, demoMode);

    if (demoMode) {
      // Gentle breathing idle in title screen
      this.player.runCycle += safeDt * 2.2;
      this.updateScarf(safeDt);
      return;
    }

    if (this.stageCleared) {
      return;
    }

    const p = this.player;

    if (!p.alive) {
      p.respawnTimer -= safeDt;
      if (p.respawnTimer <= 0) {
        this.resetStage(true);
      }
      return;
    }

    this.updateCrushers(safeDt);
    this.updateSpikes(safeDt);
    this.updateExit(safeDt);

    // --- Player Timers ---
    if (p.coyoteTimer > 0) p.coyoteTimer = Math.max(0, p.coyoteTimer - safeDt);
    if (p.jumpBufferTimer > 0) p.jumpBufferTimer = Math.max(0, p.jumpBufferTimer - safeDt);
    if (p.wallJumpLockTimer > 0) p.wallJumpLockTimer = Math.max(0, p.wallJumpLockTimer - safeDt);
    if (p.slashCooldown > 0) p.slashCooldown = Math.max(0, p.slashCooldown - safeDt);
    if (p.slashTimer > 0) {
      p.slashTimer = Math.max(0, p.slashTimer - safeDt);
    }

    // Smooth squash & stretch recovery
    p.squashX += (1 - p.squashX) * Math.min(1, safeDt * 18);
    p.squashY += (1 - p.squashY) * Math.min(1, safeDt * 18);

    // --- Downward Air-Slash / Pogo Input ---
    // Trigger on dedicated slash key (Z/J/X/Click) while airborne, OR Down + Jump while airborne
    const wantsSlash =
      !p.onGround &&
      p.slashCooldown <= 0 &&
      (input.slashPressed || (input.down && input.jumpPressed));

    if (wantsSlash) {
      p.slashTimer = PHYSICS.SLASH_DURATION;
      p.slashCooldown = PHYSICS.SLASH_COOLDOWN;
      p.slashDidPogo = false;
      this.events.onSlash();
    }

    // Jump buffer (don't buffer a regular jump if player intentionally did Down+Jump pogo in mid-air)
    if (input.jumpPressed && !(input.down && !p.onGround)) {
      p.jumpBufferTimer = PHYSICS.JUMP_BUFFER;
    }

    // --- Horizontal Acceleration ---
    const moveDir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
    if (p.wallJumpLockTimer <= 0) {
      if (moveDir !== 0) {
        p.facing = moveDir as 1 | -1;
        const accel = p.onGround ? PHYSICS.GROUND_ACCEL : PHYSICS.AIR_ACCEL;
        p.vx += moveDir * accel * safeDt;
        if (Math.abs(p.vx) > PHYSICS.MOVE_SPEED) {
          p.vx = Math.sign(p.vx) * PHYSICS.MOVE_SPEED;
        }
      } else {
        const decel = p.onGround ? PHYSICS.GROUND_DECEL : PHYSICS.AIR_DECEL;
        if (Math.abs(p.vx) <= decel * safeDt) {
          p.vx = 0;
        } else {
          p.vx -= Math.sign(p.vx) * decel * safeDt;
        }
      }
    }

    // --- Jump & Wall-Jump ---
    if (p.jumpBufferTimer > 0) {
      if (p.coyoteTimer > 0) {
        // Ground / coyote jump
        p.vy = PHYSICS.JUMP_VEL;
        p.onGround = false;
        p.coyoteTimer = 0;
        p.jumpBufferTimer = 0;
        p.squashX = 0.78;
        p.squashY = 1.26;
        this.spawnDust(p.x + p.w * 0.5, p.y + p.h, 5);
        this.events.onJump();
      } else if (p.onWall !== 0) {
        // Crisp wall-jump away from wall
        p.vx = -p.onWall * PHYSICS.WALL_JUMP_VX;
        p.vy = PHYSICS.WALL_JUMP_VY;
        p.facing = (-p.onWall) as 1 | -1;
        p.wallJumpLockTimer = PHYSICS.WALL_JUMP_LOCK;
        p.jumpBufferTimer = 0;
        p.squashX = 0.76;
        p.squashY = 1.24;
        const wx = p.onWall === 1 ? p.x + p.w : p.x;
        this.spawnDust(wx, p.y + p.h * 0.5, 6);
        this.events.onWallJump();
      }
    }

    // Variable jump height cut on release
    if (!input.jumpHeld && p.vy < -180 && p.wallJumpLockTimer <= 0 && !p.slashDidPogo) {
      p.vy *= Math.pow(PHYSICS.JUMP_CUT_MULT, safeDt * 18);
    }

    // --- Gravity & Wall Slide ---
    const pressingIntoWall =
      !p.onGround &&
      ((p.onWall === -1 && input.left) || (p.onWall === 1 && input.right));

    p.vy += PHYSICS.GRAVITY * safeDt;
    const maxFall = pressingIntoWall && p.vy > 0 ? PHYSICS.WALL_SLIDE_SPEED : PHYSICS.MAX_FALL;
    if (p.vy > maxFall) {
      p.vy = maxFall;
    }

    if (pressingIntoWall && p.vy > 30 && Math.random() < safeDt * 18) {
      const wx = p.onWall === 1 ? p.x + p.w : p.x;
      this.sparks.push({
        x: wx,
        y: p.y + p.h * 0.35 + Math.random() * 14,
        vx: -p.onWall * (18 + Math.random() * 26),
        vy: -15 - Math.random() * 35,
        size: 2.5,
        color: 0x141416,
        life: 0.18,
        maxLife: 0.18,
      });
    }

    // --- Move & Resolve Collisions ---
    const wasOnGround = p.onGround;
    const solids = this.getActiveSolidRects();

    // Horizontal step
    p.x += p.vx * safeDt;
    p.onWall = 0;
    for (const s of solids) {
      if (this.rectsOverlap(p.x, p.y, p.w, p.h, s.x, s.y, s.w, s.h)) {
        if (p.vx > 0) {
          p.x = s.x - p.w;
          p.vx = 0;
          p.onWall = 1;
        } else if (p.vx < 0) {
          p.x = s.x + s.w;
          p.vx = 0;
          p.onWall = -1;
        }
      }
    }

    // Also probe 2px left/right for responsive wall-slide / wall-jump forgiveness
    if (p.onWall === 0 && !p.onGround) {
      for (const s of solids) {
        if (this.rectsOverlap(p.x + 2.5, p.y + 4, p.w, p.h - 8, s.x, s.y, s.w, s.h)) {
          p.onWall = 1;
          break;
        }
        if (this.rectsOverlap(p.x - 2.5, p.y + 4, p.w, p.h - 8, s.x, s.y, s.w, s.h)) {
          p.onWall = -1;
          break;
        }
      }
    }

    // Vertical step
    p.y += p.vy * safeDt;
    p.onGround = false;
    let landedPlatform: RuntimePlatform | null = null;

    for (const s of solids) {
      if (this.rectsOverlap(p.x, p.y, p.w, p.h, s.x, s.y, s.w, s.h)) {
        if (p.vy >= 0) {
          p.y = s.y - p.h;
          if (!wasOnGround && p.vy > 220) {
            p.squashX = 1.24;
            p.squashY = 0.78;
            this.spawnDust(p.x + p.w * 0.5, p.y + p.h, 5);
          }
          p.vy = 0;
          p.onGround = true;
          p.slashDidPogo = false;
          if (s.plat) landedPlatform = s.plat;
        } else if (p.vy < 0) {
          p.y = s.y + s.h;
          p.vy = 0;
        }
      }
    }

    if (p.onGround) {
      p.coyoteTimer = PHYSICS.COYOTE_TIME;
      if (Math.abs(p.vx) > 20) {
        p.runCycle += safeDt * (Math.abs(p.vx) / 28);
      } else {
        p.runCycle += safeDt * 2;
      }
    }

    // Trigger false floor crumble immediately upon landing!
    if (landedPlatform && landedPlatform.def.kind === 'crumble' && landedPlatform.crumbleState === 0) {
      landedPlatform.crumbleState = 1;
      landedPlatform.crumbleTimer = landedPlatform.def.crumbleDelay ?? 0.06;
      this.events.onCrumble();
    }

    // --- Downward Slash Pogo Check (BEFORE lethal hazard check so well-timed pogos ALWAYS win!) ---
    if (p.slashTimer > 0 && !p.slashDidPogo) {
      this.checkPogoHit();
    }

    // --- Check Crushed by Crusher ---
    for (const c of this.crushers) {
      if (this.rectsOverlap(p.x + 3, p.y + 3, p.w - 6, p.h - 6, c.x, c.y, c.w, c.h)) {
        this.killPlayer();
        return;
      }
    }

    // --- Check Lethal Spikes & Saws ---
    if (this.checkHazards()) {
      this.killPlayer();
      return;
    }

    // --- Check Pit Fall ---
    if (p.y > this.stage.worldHeight + 55) {
      this.killPlayer();
      return;
    }

    // --- Check Exit Door ---
    if (
      this.rectsOverlap(p.x, p.y, p.w, p.h, this.exit.x + 4, this.exit.y + 4, this.exit.w - 8, this.exit.h - 4) &&
      (!this.exit.def.fakeout || this.exit.moveProgress >= 0.85)
    ) {
      this.stageCleared = true;
      this.events.onStageClear();
      return;
    }

    this.updateScarf(safeDt);
  }

  private checkPogoHit(): void {
    const p = this.player;
    // Generous crescent hitbox below player's feet
    const slashBox: Rect = {
      x: p.x - 14,
      y: p.y + p.h - 6,
      w: p.w + 28,
      h: 34,
    };

    // 1. Check pogo against extended spikes
    for (const sp of this.spikes) {
      if (sp.extend < 0.35) continue;
      const r = this.getSpikeRect(sp);
      if (this.rectsOverlap(slashBox.x, slashBox.y, slashBox.w, slashBox.h, r.x, r.y, r.w, r.h)) {
        this.triggerPogo(p.x + p.w * 0.5, r.y);
        return;
      }
    }

    // 2. Check pogo against moving sawblades
    for (const saw of this.saws) {
      if (this.circleRectOverlap(saw.x, saw.y, saw.def.radius + 7, slashBox)) {
        this.triggerPogo(p.x + p.w * 0.5, saw.y - saw.def.radius * 0.6);
        return;
      }
    }
  }

  private triggerPogo(hitX: number, hitY: number): void {
    const p = this.player;
    p.vy = PHYSICS.POGO_VEL;
    p.slashDidPogo = true;
    p.slashCooldown = 0.14;
    p.squashX = 0.74;
    p.squashY = 1.3;
    this.hitStop = 0.032;
    this.shakeTimer = 0.09;
    this.shakeIntensity = 4;

    this.rings.push({
      x: hitX,
      y: hitY,
      radius: 6,
      maxRadius: 34,
      color: 0xe59819,
      life: 0.18,
      maxLife: 0.18,
    });

    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI * 0.1 - Math.random() * Math.PI * 0.8;
      const spd = 120 + Math.random() * 220;
      this.sparks.push({
        x: hitX,
        y: hitY,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: 3 + Math.random() * 2.5,
        color: i % 2 === 0 ? 0xe59819 : 0xffffff,
        life: 0.22 + Math.random() * 0.1,
        maxLife: 0.32,
      });
    }

    this.events.onPogo(hitX, hitY);
  }

  private checkHazards(): boolean {
    const p = this.player;
    // Forgiving inner hurtbox so near-misses feel fair
    const hx = p.x + 3;
    const hy = p.y + 4;
    const hw = p.w - 6;
    const hh = p.h - 7;

    for (const sp of this.spikes) {
      if (sp.extend < 0.45) continue;
      const r = this.getSpikeRect(sp);
      // Trim spike tip slightly for fair precision feel
      if (this.rectsOverlap(hx, hy, hw, hh, r.x + 3, r.y + 4, Math.max(4, r.w - 6), Math.max(4, r.h - 4))) {
        return true;
      }
    }

    for (const saw of this.saws) {
      if (this.circleRectOverlap(saw.x, saw.y, saw.def.radius - 4, { x: hx, y: hy, w: hw, h: hh })) {
        return true;
      }
    }

    return false;
  }

  public killPlayer(): void {
    const p = this.player;
    if (!p.alive) return;
    p.alive = false;
    p.respawnTimer = PHYSICS.RESPAWN_DELAY;
    this.deathsInStage += 1;
    this.hitStop = 0.045;
    this.shakeTimer = 0.22;
    this.shakeIntensity = 9;

    const cx = p.x + p.w * 0.5;
    const cy = p.y + p.h * 0.5;

    // Crimson impact ring
    this.rings.push({
      x: cx,
      y: cy,
      radius: 8,
      maxRadius: 56,
      color: 0xd92638,
      life: 0.28,
      maxLife: 0.28,
    });

    // Shatter stick-figure into 20 bouncing geometric fragments!
    // 1. Head ring shard
    this.shards.push({
      x: cx,
      y: p.y + 6,
      vx: p.vx * 0.35 + (Math.random() - 0.5) * 180,
      vy: -240 - Math.random() * 140,
      rot: 0,
      vrot: (Math.random() - 0.5) * 14,
      size: 6,
      kind: 'head',
      color: 0x141416,
      life: 1.5,
      maxLife: 1.5,
    });

    // 2. Limb lines & geometric shards
    for (let i = 0; i < 19; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 110 + Math.random() * 290;
      const isCrimson = i % 4 === 0;
      this.shards.push({
        x: cx + (Math.random() - 0.5) * 10,
        y: cy + (Math.random() - 0.5) * 20,
        vx: Math.cos(ang) * spd + p.vx * 0.25,
        vy: Math.sin(ang) * spd - 140,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 18,
        size: 4 + Math.random() * 6,
        kind: i < 6 ? 'line' : 'tri',
        color: isCrimson ? 0xd92638 : 0x141416,
        life: 1.2 + Math.random() * 0.5,
        maxLife: 1.7,
      });
    }

    this.events.onDeath(cx, cy);
  }

  private updatePlatforms(dt: number, demoMode: boolean): void {
    const p = this.player;
    const pcx = p.x + p.w * 0.5;
    const pcy = p.y + p.h * 0.5;

    for (const plat of this.platforms) {
      if (plat.def.kind === 'crumble') {
        if (plat.crumbleState === 1) {
          plat.crumbleTimer -= dt;
          if (plat.crumbleTimer <= 0) {
            plat.crumbleState = 2;
            plat.active = false;
            plat.fallVy = 80;
          }
        } else if (plat.crumbleState === 2) {
          plat.fallVy += PHYSICS.GRAVITY * 0.9 * dt;
          plat.y += plat.fallVy * dt;
          plat.alpha = Math.max(0, plat.alpha - dt * 2.2);
        }
      } else if (plat.def.kind === 'vanish_beat') {
        const cycle = plat.def.cycleSec ?? 2.4;
        const phase = (this.elapsed + (plat.def.phaseSec ?? 0)) % cycle;
        const isSolid = phase < cycle * 0.54;
        plat.active = isSolid;
        plat.alpha = isSolid ? 1 : 0.16;
      } else if (plat.def.kind === 'vanish_approach' && !demoMode) {
        if (!plat.vanishTriggered) {
          const cx = plat.x + plat.w * 0.5;
          const cy = plat.y + plat.h * 0.5;
          const dist = Math.hypot(pcx - cx, pcy - cy);
          if (dist < (plat.def.triggerDist ?? 95)) {
            plat.vanishTriggered = true;
            plat.active = false;
            this.events.onTrap();
            this.spawnDust(cx, cy, 8);
          }
        } else {
          plat.alpha = Math.max(0, plat.alpha - dt * 7);
        }
      }
    }
  }

  private updateSpikes(dt: number): void {
    const p = this.player;
    for (const sp of this.spikes) {
      if (!sp.triggered && sp.def.popup && sp.def.triggerZone) {
        const tz = sp.def.triggerZone;
        if (this.rectsOverlap(p.x, p.y, p.w, p.h, tz.x, tz.y, tz.w, tz.h)) {
          sp.triggered = true;
          this.events.onTrap();
        }
      }
      if (sp.triggered && sp.extend < 1) {
        sp.extend = Math.min(1, sp.extend + dt * 15);
      }
    }
  }

  private updateSaws(dt: number): void {
    for (const saw of this.saws) {
      saw.angle += dt * 11;
      const dist = Math.hypot(saw.def.x2 - saw.def.x1, saw.def.y2 - saw.def.y1);
      if (dist > 1) {
        saw.progress += (saw.def.speed / dist) * saw.dir * dt;
        if (saw.progress >= 1) {
          saw.progress = 1;
          saw.dir = -1;
        } else if (saw.progress <= 0) {
          saw.progress = 0;
          saw.dir = 1;
        }
        saw.x = saw.def.x1 + (saw.def.x2 - saw.def.x1) * saw.progress;
        saw.y = saw.def.y1 + (saw.def.y2 - saw.def.y1) * saw.progress;
      }
    }
  }

  private updateCrushers(dt: number): void {
    const p = this.player;
    for (const c of this.crushers) {
      if (!c.triggered) {
        const tz = c.def.triggerZone;
        if (this.rectsOverlap(p.x, p.y, p.w, p.h, tz.x, tz.y, tz.w, tz.h)) {
          c.triggered = true;
          this.events.onTrap();
        }
      }
      if (c.triggered && c.progress < 1) {
        if (c.delayTimer > 0) {
          c.delayTimer -= dt;
        } else {
          const totalDist = Math.hypot(c.def.dx, c.def.dy);
          if (totalDist > 0) {
            c.progress = Math.min(1, c.progress + (c.def.speed / totalDist) * dt);
            c.x = c.def.x + c.def.dx * c.progress;
            c.y = c.def.y + c.def.dy * c.progress;
            if (c.progress >= 1) {
              this.shakeTimer = Math.max(this.shakeTimer, 0.14);
              this.shakeIntensity = Math.max(this.shakeIntensity, 5);
            }
          }
        }
      }
    }
  }

  private updateExit(dt: number): void {
    const ex = this.exit;
    const fk = ex.def.fakeout;
    if (!fk) return;

    const p = this.player;
    if (!ex.fakeTriggered) {
      const tz = fk.triggerZone;
      if (this.rectsOverlap(p.x, p.y, p.w, p.h, tz.x, tz.y, tz.w, tz.h)) {
        ex.fakeTriggered = true;
        ex.glitchTimer = 0.25;
        this.events.onTrap();
        this.shakeTimer = Math.max(this.shakeTimer, 0.16);
        this.shakeIntensity = Math.max(this.shakeIntensity, 5);

        if (fk.collapsePlatformIds) {
          for (const id of fk.collapsePlatformIds) {
            const plat = this.platforms.find((pl) => pl.def.id === id);
            if (plat && plat.crumbleState === 0) {
              plat.crumbleState = 1;
              plat.crumbleTimer = 0.22;
              this.events.onCrumble();
            }
          }
        }
        if (fk.triggerSpikeIds) {
          for (const id of fk.triggerSpikeIds) {
            const sp = this.spikes.find((s) => s.def.id === id);
            if (sp) sp.triggered = true;
          }
        }
      }
    } else if (ex.moveProgress < 1) {
      ex.glitchTimer = Math.max(0, ex.glitchTimer - dt);
      ex.moveProgress = Math.min(1, ex.moveProgress + dt * 3.8);
      const t = 1 - Math.pow(1 - ex.moveProgress, 3); // easeOutCubic
      ex.x = ex.def.x + (fk.moveToX - ex.def.x) * t;
      ex.y = ex.def.y + (fk.moveToY - ex.def.y) * t;
    }
  }

  private updateEffects(dt: number): void {
    const solids = this.getActiveSolidRects();

    // Bouncing geometric death shards
    for (let i = this.shards.length - 1; i >= 0; i--) {
      const sh = this.shards[i];
      sh.life -= dt;
      if (sh.life <= 0) {
        this.shards.splice(i, 1);
        continue;
      }
      sh.vy += PHYSICS.GRAVITY * 0.72 * dt;
      const nx = sh.x + sh.vx * dt;
      const ny = sh.y + sh.vy * dt;

      let bounced = false;
      for (const s of solids) {
        if (nx >= s.x && nx <= s.x + s.w && ny >= s.y && ny <= s.y + s.h) {
          if (sh.y < s.y && sh.vy > 0) {
            sh.y = s.y - 1;
            sh.vy = -sh.vy * 0.52;
            sh.vx *= 0.78;
            sh.vrot *= 0.75;
          } else {
            sh.vx = -sh.vx * 0.55;
          }
          bounced = true;
          break;
        }
      }
      if (!bounced) {
        sh.x = nx;
        sh.y = ny;
      }
      sh.rot += sh.vrot * dt;
    }

    // Sparks
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const sp = this.sparks[i];
      sp.life -= dt;
      if (sp.life <= 0) {
        this.sparks.splice(i, 1);
        continue;
      }
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vy += 420 * dt;
    }

    // Shock rings
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.life -= dt;
      if (r.life <= 0) {
        this.rings.splice(i, 1);
        continue;
      }
      const p = 1 - r.life / r.maxLife;
      r.radius = r.maxRadius * (1 - Math.pow(1 - p, 2));
    }
  }

  private updateScarf(dt: number): void {
    const p = this.player;
    const anchorX = p.x + p.w * 0.5 - p.facing * 2;
    const anchorY = p.y + 13;
    p.scarf[0].x = anchorX;
    p.scarf[0].y = anchorY;

    for (let i = 1; i < p.scarf.length; i++) {
      const prev = p.scarf[i - 1];
      const cur = p.scarf[i];
      const targetX = prev.x - p.facing * 5.5;
      const targetY = prev.y + 1.5 + Math.sin(this.elapsed * 12 + i * 1.1) * 1.2;
      cur.x += (targetX - cur.x) * Math.min(1, dt * 22);
      cur.y += (targetY - cur.y) * Math.min(1, dt * 22);
    }
  }

  private spawnDust(x: number, y: number, count: number): void {
    for (let i = 0; i < count; i++) {
      this.sparks.push({
        x: x + (Math.random() - 0.5) * 10,
        y,
        vx: (Math.random() - 0.5) * 110,
        vy: -30 - Math.random() * 75,
        size: 2.5 + Math.random() * 2,
        color: 0x38383d,
        life: 0.2 + Math.random() * 0.12,
        maxLife: 0.32,
      });
    }
  }

  public getSpikeRect(sp: RuntimeSpike): Rect {
    const d = sp.def;
    if (d.dir === 'up') {
      const h = d.h * sp.extend;
      return { x: d.x, y: d.y + (d.h - h), w: d.w, h };
    }
    if (d.dir === 'down') {
      return { x: d.x, y: d.y, w: d.w, h: d.h * sp.extend };
    }
    if (d.dir === 'left') {
      const w = d.w * sp.extend;
      return { x: d.x + (d.w - w), y: d.y, w, h: d.h };
    }
    return { x: d.x, y: d.y, w: d.w * sp.extend, h: d.h };
  }

  private getActiveSolidRects(): Array<Rect & { plat?: RuntimePlatform }> {
    const res: Array<Rect & { plat?: RuntimePlatform }> = [];
    for (const pl of this.platforms) {
      if (pl.active) {
        res.push({ x: pl.x, y: pl.y, w: pl.w, h: pl.h, plat: pl });
      }
    }
    for (const c of this.crushers) {
      res.push({ x: c.x, y: c.y, w: c.w, h: c.h });
    }
    return res;
  }

  private rectsOverlap(
    ax: number,
    ay: number,
    aw: number,
    ah: number,
    bx: number,
    by: number,
    bw: number,
    bh: number
  ): boolean {
    return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
  }

  private circleRectOverlap(cx: number, cy: number, r: number, rect: Rect): boolean {
    const closestX = Math.max(rect.x, Math.min(cx, rect.x + rect.w));
    const closestY = Math.max(rect.y, Math.min(cy, rect.y + rect.h));
    const dx = cx - closestX;
    const dy = cy - closestY;
    return dx * dx + dy * dy <= r * r;
  }
}
