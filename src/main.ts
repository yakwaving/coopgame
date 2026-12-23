import Phaser from 'phaser';
import EventEmitter from 'eventemitter3';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { GauntletAudio } from './audio';
import { GauntletScene, type HudSnapshot } from './scenes/GauntletScene';
import type { SaveRecord } from './types';

const SAVE_KEY = 'cruel_gauntlet_records_v1';
const DEFAULT_SAVE: SaveRecord = {
  schemaVersion: 1,
  bestTimeMs: null,
  fewestDeaths: null,
  unlockedStage: 0,
};

function formatTime(sec: number): string {
  const safe = Math.max(0, Number.isFinite(sec) ? sec : 0);
  const mins = Math.floor(safe / 60);
  const rem = safe - mins * 60;
  const whole = Math.floor(rem);
  const tenths = Math.floor((rem - whole) * 10);
  return `${String(mins).padStart(2, '0')}:${String(whole).padStart(2, '0')}.${tenths}`;
}

function computeRank(deaths: number, timeSec: number): string {
  if (deaths <= 5 && timeSec <= 95) return 'S';
  if (deaths <= 15 && timeSec <= 150) return 'A';
  if (deaths <= 35) return 'B';
  return 'C';
}

async function hydrateRecords(): Promise<SaveRecord> {
  const raw = await loadState<Partial<SaveRecord> | null>(SAVE_KEY, null);
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_SAVE };
  }
  return {
    schemaVersion: 1,
    bestTimeMs: typeof raw.bestTimeMs === 'number' && Number.isFinite(raw.bestTimeMs) ? raw.bestTimeMs : null,
    fewestDeaths:
      typeof raw.fewestDeaths === 'number' && Number.isFinite(raw.fewestDeaths) ? raw.fewestDeaths : null,
    unlockedStage:
      typeof raw.unlockedStage === 'number' && Number.isFinite(raw.unlockedStage)
        ? Math.max(0, Math.min(4, Math.floor(raw.unlockedStage)))
        : 0,
  };
}

async function boot(): Promise<void> {
  try {
    await document.fonts.ready;
  } catch {
    // Continue even if font readiness rejects
  }

  const audio = new GauntletAudio();
  void audio.preload();

  let records = await hydrateRecords();
  const eventsBus = new EventEmitter();

  // DOM references
  const hudBar = document.getElementById('hud-bar')!;
  const hudStageNum = document.getElementById('hud-stage-num')!;
  const hudStageName = document.getElementById('hud-stage-name')!;
  const hudDeaths = document.getElementById('hud-deaths')!;
  const hudTime = document.getElementById('hud-time')!;
  const btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;
  const btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  const titleScreen = document.getElementById('title-screen')!;
  const controlsCopy = document.getElementById('controls-copy')!;
  const btnPlay = document.getElementById('btn-play') as HTMLButtonElement;
  const btnContinue = document.getElementById('btn-continue') as HTMLButtonElement;
  const titleBest = document.getElementById('title-best')!;

  const clearScreen = document.getElementById('clear-screen')!;
  const clearKicker = document.getElementById('clear-kicker')!;
  const clearTitle = document.getElementById('clear-title')!;
  const clearDeaths = document.getElementById('clear-deaths')!;
  const clearTime = document.getElementById('clear-time')!;
  const btnNextStage = document.getElementById('btn-next-stage') as HTMLButtonElement;

  const victoryScreen = document.getElementById('victory-screen')!;
  const victoryRank = document.getElementById('victory-rank')!;
  const victoryTime = document.getElementById('victory-time')!;
  const victoryDeaths = document.getElementById('victory-deaths')!;
  const victoryBestTime = document.getElementById('victory-best-time')!;
  const victoryBestDeaths = document.getElementById('victory-best-deaths')!;
  const btnPlayAgain = document.getElementById('btn-play-again') as HTMLButtonElement;

  // Device-aware control prompt
  if (window.matchMedia?.('(pointer: coarse)').matches) {
    controlsCopy.innerHTML =
      '<span><b>MOVE</b> D-Pad</span><span><b>JUMP / WALL-JUMP</b> A Button</span><span><b>POGO SLASH</b> B Button / Tap</span>';
  }

  function refreshTitleRecords(): void {
    if (records.unlockedStage > 0) {
      btnContinue.style.display = 'inline-block';
      btnContinue.textContent = `STAGE ${records.unlockedStage + 1}`;
    } else {
      btnContinue.style.display = 'none';
    }
    if (records.bestTimeMs !== null) {
      titleBest.textContent = `BEST RUN: ${formatTime(records.bestTimeMs / 1000)}  •  FEWEST DEATHS: ${records.fewestDeaths ?? 0}`;
    } else {
      titleBest.textContent = '';
    }
  }
  refreshTitleRecords();

  // Disable start buttons until scene finishes create()
  btnPlay.disabled = true;
  btnContinue.disabled = true;

  let activeScene: GauntletScene | null = null;

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-root',
    backgroundColor: '#EFECE6',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    render: {
      antialias: true,
      pixelArt: false,
      roundPixels: false,
    },
    scene: [GauntletScene],
  });

  // Pass shared audio + event bus into scene start
  game.scene.start('GauntletScene', { eventsBus, audio });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  function syncScreens(snap: HudSnapshot): void {
    titleScreen.classList.toggle('visible', snap.screen === 'title');
    clearScreen.classList.toggle('visible', snap.screen === 'stage_clear');
    victoryScreen.classList.toggle('visible', snap.screen === 'gameover');
    hudBar.classList.toggle('visible', snap.screen === 'playing');

    hudStageNum.textContent = `STAGE ${snap.stageIndex + 1}/${snap.stageCount}`;
    hudStageName.textContent = snap.stageName;
    hudDeaths.textContent = String(snap.deaths);
    hudTime.textContent = formatTime(snap.runTimeSec);
  }

  eventsBus.on('scene-ready', (scene: GauntletScene) => {
    activeScene = scene;
    btnPlay.disabled = false;
    btnContinue.disabled = false;
    btnMute.textContent = audio.isMuted() ? 'MUTE' : 'SFX';
    syncScreens(scene.getSnapshot());
  });

  eventsBus.on('hud-update', (snap: HudSnapshot) => {
    syncScreens(snap);
  });

  eventsBus.on('mute-changed', (muted: boolean) => {
    btnMute.textContent = muted ? 'MUTE' : 'SFX';
  });

  eventsBus.on('stage-clear', async (snap: HudSnapshot) => {
    clearKicker.textContent = `STAGE ${snap.stageIndex + 1} CLEARED`;
    clearTitle.textContent = snap.stageName;
    clearDeaths.textContent = `DEATHS: ${snap.stageDeaths}`;
    clearTime.textContent = `TIME: ${formatTime(snap.stageTimeSec)}`;

    const nextIdx = Math.min(snap.stageCount - 1, snap.stageIndex + 1);
    if (nextIdx > records.unlockedStage) {
      records = { ...records, unlockedStage: nextIdx };
      await saveState(SAVE_KEY, records);
      refreshTitleRecords();
    }
  });

  eventsBus.on('victory', async (snap: HudSnapshot) => {
    const timeMs = Math.round(snap.runTimeSec * 1000);
    const bestTimeMs = records.bestTimeMs === null ? timeMs : Math.min(records.bestTimeMs, timeMs);
    const fewestDeaths =
      records.fewestDeaths === null ? snap.deaths : Math.min(records.fewestDeaths, snap.deaths);

    records = {
      schemaVersion: 1,
      bestTimeMs,
      fewestDeaths,
      unlockedStage: snap.stageCount - 1,
    };
    await saveState(SAVE_KEY, records);
    refreshTitleRecords();

    victoryRank.textContent = computeRank(snap.deaths, snap.runTimeSec);
    victoryTime.textContent = formatTime(snap.runTimeSec);
    victoryDeaths.textContent = String(snap.deaths);
    victoryBestTime.textContent = formatTime(bestTimeMs / 1000);
    victoryBestDeaths.textContent = String(fewestDeaths);
  });

  // UI Button Listeners
  btnPlay.addEventListener('click', () => {
    activeScene?.startNewRun(0);
  });

  btnContinue.addEventListener('click', () => {
    activeScene?.startNewRun(records.unlockedStage);
  });

  btnNextStage.addEventListener('click', () => {
    activeScene?.nextStage();
  });

  btnPlayAgain.addEventListener('click', () => {
    activeScene?.startNewRun(0);
  });

  btnRestart.addEventListener('click', () => {
    activeScene?.restartCurrentStage();
  });

  btnMute.addEventListener('click', () => {
    audio.unlockAndStartBgm();
    const muted = audio.toggleMute();
    btnMute.textContent = muted ? 'MUTE' : 'SFX';
  });

  // Allow Enter / Space to advance Stage Clear banner smoothly
  window.addEventListener('keydown', (e) => {
    if (!activeScene) return;
    if (activeScene.screen === 'stage_clear' && (e.code === 'Space' || e.code === 'Enter')) {
      e.preventDefault();
      activeScene.nextStage();
    } else if (activeScene.screen === 'title' && e.code === 'Enter') {
      e.preventDefault();
      activeScene.startNewRun(0);
    }
  });

  // Register deterministic window.game handle for playtesting & debugging
  window.game = {
    get state() {
      const sc = activeScene;
      const p = sc?.sim?.player;
      return {
        screen: sc?.screen ?? 'title',
        score: sc ? sc.stageIndex * 1000 : 0,
        lives: 99,
        stageIndex: sc?.stageIndex ?? 0,
        stageCount: 5,
        stageName: sc?.sim?.stage.name ?? 'TRUST NOTHING',
        deaths: sc?.totalDeaths ?? 0,
        runTimeSec: sc?.totalRunTime ?? 0,
        player: {
          x: p?.x ?? 0,
          y: p?.y ?? 0,
          vx: p?.vx ?? 0,
          vy: p?.vy ?? 0,
          onGround: p?.onGround ?? false,
          onWall: p?.onWall ?? 0,
          alive: p?.alive ?? true,
          slashing: (p?.slashTimer ?? 0) > 0,
        },
      };
    },
    sim(seconds: number) {
      activeScene?.stepFixed(seconds);
    },
    pause() {
      if (activeScene) activeScene.paused = true;
    },
    resume() {
      if (activeScene) activeScene.paused = false;
    },
    loadStage(index: number) {
      activeScene?.loadStage(index);
    },
    startNewRun() {
      activeScene?.startNewRun(0);
    },
  };
}

void boot();
