import type { StageDef } from './types';

export const STAGES: StageDef[] = [
  // =========================================================================
  // STAGE 1: TRUST NOTHING
  // Teaches movement, jump, false floor (crumble), pop-up spikes, and crusher.
  // =========================================================================
  {
    index: 0,
    name: 'TRUST NOTHING',
    worldWidth: 1560,
    worldHeight: 640,
    spawn: { x: 96, y: 442 },
    hints: [
      { x: 140, y: 380, text: 'A / D  MOVE   •   SPACE  JUMP' },
      { x: 890, y: 210, text: 'KEEP MOVING' },
    ],
    platforms: [
      // Left boundary wall
      { id: 's1_wall_l', x: -40, y: 0, w: 40, h: 640, kind: 'solid' },
      // Start terrace
      { id: 's1_start', x: 0, y: 480, w: 280, h: 160, kind: 'solid' },
      // Deceptive false floor right after start!
      { id: 's1_false1', x: 280, y: 480, w: 130, h: 160, kind: 'crumble', crumbleDelay: 0.05 },
      // Mid terrace
      { id: 's1_mid1', x: 410, y: 480, w: 230, h: 160, kind: 'solid' },
      // Crusher corridor floor
      { id: 's1_corr', x: 750, y: 480, w: 300, h: 160, kind: 'solid' },
      // Step-up ledge
      { id: 's1_step', x: 1090, y: 430, w: 110, h: 210, kind: 'solid' },
      // Second deceptive false bridge before exit
      { id: 's1_false2', x: 1200, y: 430, w: 90, h: 40, kind: 'crumble', crumbleDelay: 0.06 },
      // Final exit terrace
      { id: 's1_end', x: 1290, y: 430, w: 270, h: 210, kind: 'solid' },
      // Right boundary wall
      { id: 's1_wall_r', x: 1560, y: 0, w: 40, h: 640, kind: 'solid' },
    ],
    spikes: [
      // Pop-up spike right before the first real jump!
      {
        id: 's1_pop1',
        x: 565,
        y: 456,
        w: 48,
        h: 24,
        dir: 'up',
        popup: true,
        triggerZone: { x: 510, y: 360, w: 130, h: 130 },
      },
    ],
    saws: [
      // Overhead menacing sawblade (also makes title screen look alive)
      {
        id: 's1_saw1',
        x1: 1060,
        y1: 270,
        x2: 1280,
        y2: 270,
        radius: 26,
        speed: 135,
        phase: 0.2,
      },
    ],
    crushers: [
      // Sudden ceiling crusher over the corridor
      {
        id: 's1_crush1',
        x: 800,
        y: 250,
        w: 190,
        h: 110,
        dx: 0,
        dy: 112,
        speed: 480,
        delay: 0.08,
        triggerZone: { x: 770, y: 340, w: 240, h: 150 },
      },
    ],
    exit: { x: 1430, y: 366, w: 44, h: 64 },
  },

  // =========================================================================
  // STAGE 2: BLADE DANCE
  // Teaches downward air-slash / pogo bouncing off spikes & saws + beat platforms.
  // =========================================================================
  {
    index: 1,
    name: 'BLADE DANCE',
    worldWidth: 1800,
    worldHeight: 640,
    spawn: { x: 88, y: 442 },
    hints: [
      { x: 400, y: 350, text: 'MID-AIR: DOWN + JUMP  OR  Z / J  TO POGO OFF SPIKES' },
      { x: 1390, y: 310, text: 'POGO THE SAWBLADE' },
    ],
    platforms: [
      { id: 's2_wall_l', x: -40, y: 0, w: 40, h: 640, kind: 'solid' },
      { id: 's2_start', x: 0, y: 480, w: 230, h: 160, kind: 'solid' },
      // Sub-floor under spike pit
      { id: 's2_pitfloor', x: 230, y: 540, w: 350, h: 100, kind: 'solid' },
      // Landing island after first pogo pit
      { id: 's2_mid1', x: 580, y: 460, w: 160, h: 180, kind: 'solid' },
      // Beat-vanishing platforms
      { id: 's2_beat1', x: 785, y: 415, w: 105, h: 24, kind: 'vanish_beat', cycleSec: 2.4, phaseSec: 0 },
      { id: 's2_beat2', x: 945, y: 380, w: 105, h: 24, kind: 'vanish_beat', cycleSec: 2.4, phaseSec: 1.2 },
      // Mid-island 2
      { id: 's2_mid2', x: 1100, y: 420, w: 160, h: 220, kind: 'solid' },
      // Final terrace
      { id: 's2_end', x: 1540, y: 400, w: 260, h: 240, kind: 'solid' },
      { id: 's2_wall_r', x: 1800, y: 0, w: 40, h: 640, kind: 'solid' },
    ],
    spikes: [
      // Wide pogo spike bed
      { id: 's2_spk1', x: 235, y: 514, w: 340, h: 26, dir: 'up' },
      // Sneaky pop-up spike on mid2 edge
      {
        id: 's2_pop1',
        x: 1210,
        y: 396,
        w: 44,
        h: 24,
        dir: 'up',
        popup: true,
        triggerZone: { x: 1165, y: 300, w: 110, h: 130 },
      },
    ],
    saws: [
      // Lower sawblade under beat platforms (alternative pro pogo route!)
      {
        id: 's2_saw1',
        x1: 790,
        y1: 490,
        x2: 1045,
        y2: 490,
        radius: 26,
        speed: 145,
        phase: 0,
      },
      // Final gap pogo sawblade
      {
        id: 's2_saw2',
        x1: 1345,
        y1: 425,
        x2: 1455,
        y2: 425,
        radius: 28,
        speed: 115,
        phase: 0.5,
      },
    ],
    crushers: [],
    exit: { x: 1665, y: 336, w: 44, h: 64 },
  },

  // =========================================================================
  // STAGE 3: THE CHIMNEY
  // Wall-slide & wall-jump climb with crushing wall, approach-vanish platform,
  // and a deceptive Exit Door fake-out!
  // =========================================================================
  {
    index: 2,
    name: 'THE CHIMNEY',
    worldWidth: 1760,
    worldHeight: 680,
    spawn: { x: 90, y: 522 },
    hints: [
      { x: 340, y: 470, text: 'WALL-SLIDE & WALL-JUMP' },
    ],
    platforms: [
      { id: 's3_wall_l', x: -40, y: 0, w: 40, h: 680, kind: 'solid' },
      { id: 's3_start', x: 0, y: 560, w: 280, h: 120, kind: 'solid' },
      // Chimney left wall (leaves gap at bottom to enter)
      { id: 's3_chim_l', x: 250, y: 220, w: 40, h: 250, kind: 'solid' },
      // Chimney right wall
      { id: 's3_chim_r', x: 410, y: 220, w: 40, h: 380, kind: 'solid' },
      // Floor at bottom of chimney
      { id: 's3_chim_floor', x: 280, y: 560, w: 170, h: 120, kind: 'solid' },
      // Top terrace out of chimney
      { id: 's3_top', x: 450, y: 220, w: 190, h: 40, kind: 'solid' },
      // Approach-vanishing trap platform!
      { id: 's3_vanish1', x: 700, y: 255, w: 115, h: 24, kind: 'vanish_approach', triggerDist: 92 },
      // Lower catch platform lined with pogo spikes
      { id: 's3_lower', x: 640, y: 460, w: 310, h: 40, kind: 'solid' },
      // Safe landing after lower pogo
      { id: 's3_mid', x: 1000, y: 410, w: 170, h: 270, kind: 'solid' },
      // False floor bridge before fake exit
      { id: 's3_false_bridge', x: 1170, y: 410, w: 105, h: 40, kind: 'crumble', crumbleDelay: 0.06 },
      // Fake exit platform (collapses when exit flees!)
      { id: 's3_fake_plat', x: 1275, y: 410, w: 135, h: 40, kind: 'crumble', crumbleDelay: 0.28 },
      // Small bridge for the escape
      { id: 's3_escape_step', x: 1445, y: 410, w: 70, h: 270, kind: 'solid' },
      // True exit terrace
      { id: 's3_end', x: 1545, y: 410, w: 215, h: 270, kind: 'solid' },
      { id: 's3_wall_r', x: 1760, y: 0, w: 40, h: 680, kind: 'solid' },
    ],
    spikes: [
      // Pogo spike bed on lower catch platform
      { id: 's3_spk1', x: 710, y: 436, w: 190, h: 24, dir: 'up' },
      // Pop-up spike triggered by the Exit fake-out
      {
        id: 's3_fake_spike',
        x: 1455,
        y: 386,
        w: 48,
        h: 24,
        dir: 'up',
        popup: true,
        triggerZone: { x: 1410, y: 280, w: 120, h: 150 },
      },
    ],
    saws: [],
    crushers: [
      // Crushing wall inside the chimney that narrows it mid-climb!
      {
        id: 's3_crush_wall',
        x: 410,
        y: 280,
        w: 40,
        h: 175,
        dx: -48,
        dy: 0,
        speed: 220,
        delay: 0.12,
        triggerZone: { x: 290, y: 310, w: 120, h: 170 },
      },
    ],
    exit: {
      x: 1320,
      y: 346,
      w: 44,
      h: 64,
      fakeout: {
        triggerZone: { x: 1235, y: 280, w: 160, h: 160 },
        moveToX: 1630,
        moveToY: 346,
        collapsePlatformIds: ['s3_fake_plat'],
        triggerSpikeIds: ['s3_fake_spike'],
      },
    },
  },

  // =========================================================================
  // STAGE 4: SAWBLADE SYMPHONY
  // Precision sawblade pogo chains, spiked wall-jump, crushing ceiling sprint.
  // =========================================================================
  {
    index: 3,
    name: 'SAWBLADE SYMPHONY',
    worldWidth: 2060,
    worldHeight: 680,
    spawn: { x: 80, y: 452 },
    platforms: [
      { id: 's4_wall_l', x: -40, y: 0, w: 40, h: 680, kind: 'solid' },
      { id: 's4_start', x: 0, y: 500, w: 200, h: 180, kind: 'solid' },
      // Mid island after twin sawblades
      { id: 's4_mid1', x: 660, y: 450, w: 150, h: 230, kind: 'solid' },
      // Wall-jump pillar left
      { id: 's4_pil_l', x: 870, y: 240, w: 38, h: 260, kind: 'solid' },
      // Wall-jump column right
      { id: 's4_pil_r', x: 1015, y: 220, w: 40, h: 350, kind: 'solid' },
      // Upper crushing corridor (mix of solid + crumble!)
      { id: 's4_corr1', x: 1055, y: 260, w: 135, h: 40, kind: 'solid' },
      { id: 's4_corr_c1', x: 1190, y: 260, w: 95, h: 40, kind: 'crumble', crumbleDelay: 0.06 },
      { id: 's4_corr2', x: 1285, y: 260, w: 85, h: 40, kind: 'solid' },
      { id: 's4_corr_c2', x: 1370, y: 260, w: 95, h: 40, kind: 'crumble', crumbleDelay: 0.06 },
      { id: 's4_corr3', x: 1465, y: 260, w: 80, h: 40, kind: 'solid' },
      // Final terrace
      { id: 's4_end', x: 1810, y: 390, w: 250, h: 290, kind: 'solid' },
      { id: 's4_wall_r', x: 2060, y: 0, w: 40, h: 680, kind: 'solid' },
    ],
    spikes: [
      // Pop-up spike on mid1 right edge
      {
        id: 's4_pop1',
        x: 760,
        y: 426,
        w: 44,
        h: 24,
        dir: 'up',
        popup: true,
        triggerZone: { x: 715, y: 330, w: 100, h: 130 },
      },
      // Lower wall spikes on right pillar so you stay high
      { id: 's4_wspk', x: 993, y: 430, w: 22, h: 120, dir: 'left' },
    ],
    saws: [
      // Saw 1: Horizontal glider
      { id: 's4_saw1', x1: 285, y1: 475, x2: 420, y2: 475, radius: 27, speed: 140, phase: 0 },
      // Saw 2: Vertical bouncer
      { id: 's4_saw2', x1: 550, y1: 415, x2: 550, y2: 515, radius: 27, speed: 120, phase: 0.35 },
      // Saw 3: Final gap pogo saw
      { id: 's4_saw3', x1: 1615, y1: 430, x2: 1735, y2: 430, radius: 28, speed: 130, phase: 0.5 },
    ],
    crushers: [
      // Crushing ceiling across the upper sprint corridor
      {
        id: 's4_crush1',
        x: 1120,
        y: 65,
        w: 320,
        h: 90,
        dx: 0,
        dy: 98,
        speed: 380,
        delay: 0.08,
        triggerZone: { x: 1085, y: 150, w: 360, h: 130 },
      },
    ],
    exit: { x: 1930, y: 326, w: 44, h: 64 },
  },

  // =========================================================================
  // STAGE 5: THE CRUEL GAUNTLET
  // Grand finale: crumble sprint, saw + beat pogo, crushing chimney,
  // ceiling squeeze, and final elevated Exit Door fake-out!
  // =========================================================================
  {
    index: 4,
    name: 'THE CRUEL GAUNTLET',
    worldWidth: 2260,
    worldHeight: 680,
    spawn: { x: 76, y: 462 },
    platforms: [
      { id: 's5_wall_l', x: -40, y: 0, w: 40, h: 680, kind: 'solid' },
      { id: 's5_start', x: 0, y: 500, w: 175, h: 180, kind: 'solid' },
      // Crumbling sprint bridge
      { id: 's5_c1', x: 175, y: 500, w: 92, h: 40, kind: 'crumble', crumbleDelay: 0.06 },
      { id: 's5_c2', x: 267, y: 500, w: 92, h: 40, kind: 'crumble', crumbleDelay: 0.06 },
      { id: 's5_c3', x: 359, y: 500, w: 92, h: 40, kind: 'crumble', crumbleDelay: 0.06 },
      // Landing pad
      { id: 's5_mid1', x: 451, y: 500, w: 120, h: 180, kind: 'solid' },
      // Beat platform between twin saws
      { id: 's5_beat1', x: 830, y: 425, w: 105, h: 24, kind: 'vanish_beat', cycleSec: 2.2, phaseSec: 0 },
      // Chimney base & walls
      { id: 's5_chim_base', x: 1095, y: 510, w: 185, h: 170, kind: 'solid' },
      { id: 's5_chim_l', x: 1110, y: 220, w: 38, h: 210, kind: 'solid' },
      { id: 's5_chim_r', x: 1255, y: 210, w: 40, h: 300, kind: 'solid' },
      // Upper sprint corridor
      { id: 's5_upper', x: 1295, y: 230, w: 365, h: 40, kind: 'solid' },
      // Final arena floor
      { id: 's5_arena', x: 1720, y: 440, w: 540, h: 240, kind: 'solid' },
      // High pedestal for the true Exit after fake-out!
      { id: 's5_high_exit', x: 2050, y: 295, w: 160, h: 32, kind: 'solid' },
      { id: 's5_wall_r', x: 2260, y: 0, w: 40, h: 680, kind: 'solid' },
    ],
    spikes: [
      // Pop-up spike mid-crumble bridge
      {
        id: 's5_pop_bridge',
        x: 292,
        y: 476,
        w: 44,
        h: 24,
        dir: 'up',
        popup: true,
        triggerZone: { x: 235, y: 380, w: 120, h: 140 },
      },
      // Pop-up spike inside upper crusher corridor
      {
        id: 's5_pop_upper',
        x: 1485,
        y: 206,
        w: 44,
        h: 24,
        dir: 'up',
        popup: true,
        triggerZone: { x: 1425, y: 120, w: 120, h: 120 },
      },
      // Pop-up spike row in final arena (turns into pogo launchpad to reach high exit!)
      {
        id: 's5_final_spikes',
        x: 1845,
        y: 414,
        w: 170,
        h: 26,
        dir: 'up',
        popup: true,
        triggerZone: { x: 1805, y: 300, w: 180, h: 160 },
      },
    ],
    saws: [
      { id: 's5_saw1', x1: 645, y1: 480, x2: 765, y2: 480, radius: 26, speed: 135, phase: 0 },
      { id: 's5_saw2', x1: 1010, y1: 395, x2: 1010, y2: 495, radius: 26, speed: 125, phase: 0.4 },
      // Helpful/deadly sawblade near high exit pedestal for chaining the final pogo
      { id: 's5_saw3', x1: 1965, y1: 345, x2: 2010, y2: 345, radius: 24, speed: 95, phase: 0.2 },
    ],
    crushers: [
      // Chimney wall crusher
      {
        id: 's5_crush_chim',
        x: 1110,
        y: 255,
        w: 38,
        h: 145,
        dx: 46,
        dy: 0,
        speed: 210,
        delay: 0.14,
        triggerZone: { x: 1148, y: 250, w: 110, h: 180 },
      },
      // Upper ceiling crusher
      {
        id: 's5_crush_ceil',
        x: 1350,
        y: 40,
        w: 255,
        h: 85,
        dx: 0,
        dy: 98,
        speed: 410,
        delay: 0.08,
        triggerZone: { x: 1320, y: 120, w: 300, h: 130 },
      },
    ],
    exit: {
      x: 1865,
      y: 376,
      w: 44,
      h: 64,
      fakeout: {
        triggerZone: { x: 1785, y: 300, w: 150, h: 160 },
        moveToX: 2110,
        moveToY: 231,
        triggerSpikeIds: ['s5_final_spikes'],
      },
    },
  },
];
