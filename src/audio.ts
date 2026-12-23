import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/bgm_gauntlet.mp3',
  jump: 'assets/audio/sfx_jump.wav',
  walljump: 'assets/audio/sfx_walljump.wav',
  slash: 'assets/audio/sfx_slash.wav',
  pogo: 'assets/audio/sfx_pogo.wav',
  death: 'assets/audio/sfx_death.wav',
  trap: 'assets/audio/sfx_trap.wav',
  crumble: 'assets/audio/sfx_crumble.wav',
  clear: 'assets/audio/sfx_clear.wav',
};

export class GauntletAudio {
  private mgr: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: 'cruel_gauntlet_muted',
      defaultSfxMinGapMs: 35,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      await this.mgr.load(TRACKS);
    } catch {
      // Non-fatal in headless or restricted environments
    }
  }

  public unlockAndStartBgm(): void {
    this.mgr.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 400 });
    }
  }

  public toggleMute(): boolean {
    this.mgr.toggleMute();
    return this.mgr.isMuted();
  }

  public isMuted(): boolean {
    return this.mgr.isMuted();
  }

  public playJump(): void {
    this.mgr.playSfx('jump', { volume: 0.58, jitter: 0.06 });
  }

  public playWallJump(): void {
    this.mgr.playSfx('walljump', { volume: 0.64, jitter: 0.05 });
  }

  public playSlash(): void {
    this.mgr.playSfx('slash', { volume: 0.55, jitter: 0.08 });
  }

  public playPogo(): void {
    this.mgr.playSfx('pogo', { volume: 0.82, jitter: 0.04, minGapMs: 50 });
  }

  public playDeath(): void {
    this.mgr.playSfx('death', { volume: 0.85, jitter: 0.05, minGapMs: 80 });
  }

  public playTrap(): void {
    this.mgr.playSfx('trap', { volume: 0.72, jitter: 0.06, minGapMs: 70 });
  }

  public playCrumble(): void {
    this.mgr.playSfx('crumble', { volume: 0.68, jitter: 0.08, minGapMs: 60 });
  }

  public playClear(): void {
    this.mgr.playSfx('clear', { volume: 0.78, minGapMs: 200 });
  }
}
