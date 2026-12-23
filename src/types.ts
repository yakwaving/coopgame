export type ScreenState = 'title' | 'playing' | 'stage_clear' | 'gameover';

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export type PlatformKind =
  | 'solid'
  | 'crumble'          // False floor: drops immediately on touch
  | 'vanish_beat'      // Disappears on a rhythmic beat
  | 'vanish_approach'; // Disappears when player gets close

export interface PlatformDef {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  kind: PlatformKind;
  /** For vanish_beat: cycle duration in seconds (default 2.4) */
  cycleSec?: number;
  /** For vanish_beat: phase offset in seconds */
  phaseSec?: number;
  /** For vanish_approach: trigger radius in px */
  triggerDist?: number;
  /** Optional crumble delay in seconds (default 0.06 for snappy false floor) */
  crumbleDelay?: number;
}

export type SpikeDir = 'up' | 'down' | 'left' | 'right';

export interface SpikeDef {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  dir: SpikeDir;
  /** If true, hidden until player enters triggerZone */
  popup?: boolean;
  triggerZone?: Rect;
}

export interface SawDef {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  radius: number;
  speed: number; // px/sec along track
  phase?: number; // 0..1 initial progress
}

export interface CrusherDef {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** Target displacement when triggered */
  dx: number;
  dy: number;
  /** Speed in px/sec when slamming */
  speed: number;
  triggerZone: Rect;
  /** Optional delay after entering triggerZone before slam starts */
  delay?: number;
}

export interface ExitFakeout {
  triggerZone: Rect;
  /** Where the exit slides/jumps to when player approaches */
  moveToX: number;
  moveToY: number;
  /** Optional platform IDs to immediately collapse when fakeout triggers */
  collapsePlatformIds?: string[];
  /** Optional popup spike IDs to immediately snap out */
  triggerSpikeIds?: string[];
}

export interface ExitDef {
  x: number;
  y: number;
  w: number;
  h: number;
  fakeout?: ExitFakeout;
}

export interface HintDef {
  x: number;
  y: number;
  text: string;
}

export interface StageDef {
  index: number;
  name: string;
  worldWidth: number;
  worldHeight: number;
  spawn: { x: number; y: number };
  platforms: PlatformDef[];
  spikes: SpikeDef[];
  saws: SawDef[];
  crushers: CrusherDef[];
  exit: ExitDef;
  hints?: HintDef[];
}

export interface Shard {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  size: number;
  kind: 'tri' | 'line' | 'head';
  color: number;
  life: number;
  maxLife: number;
}

export interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: number;
  life: number;
  maxLife: number;
}

export interface ShockRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  color: number;
  life: number;
  maxLife: number;
}

export interface PlayerState {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  facing: 1 | -1;
  onGround: boolean;
  onWall: -1 | 0 | 1; // -1 left wall, 1 right wall
  coyoteTimer: number;
  jumpBufferTimer: number;
  wallJumpLockTimer: number;
  slashTimer: number;
  slashCooldown: number;
  slashDidPogo: boolean;
  alive: boolean;
  respawnTimer: number;
  runCycle: number;
  squashX: number;
  squashY: number;
  scarf: Array<{ x: number; y: number }>;
}

export interface InputState {
  left: boolean;
  right: boolean;
  down: boolean;
  jumpHeld: boolean;
  jumpPressed: boolean;
  slashPressed: boolean;
}

export interface SaveRecord {
  schemaVersion: number;
  bestTimeMs: number | null;
  fewestDeaths: number | null;
  unlockedStage: number;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    stageIndex: number;
    stageCount: number;
    stageName: string;
    deaths: number;
    runTimeSec: number;
    player: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      onGround: boolean;
      onWall: number;
      alive: boolean;
      slashing: boolean;
    };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  loadStage(index: number): void;
  startNewRun(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
