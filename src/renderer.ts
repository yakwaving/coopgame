import Phaser from 'phaser';
import { PHYSICS, type StageSimulation } from './physics';

// Stark Monochromatic Palette + Sharp Crimson/Amber Accents
export const PALETTE = {
  BG: 0xefece6,
  GRID: 0xdfdbd2,
  GRID_BOLD: 0xd2cdc2,
  INK: 0x141416,
  INK_INNER: 0x26262b,
  CRIMSON: 0xd92638,
  CRIMSON_DARK: 0x991624,
  AMBER: 0xe59819,
  AMBER_GLOW: 0xf7c552,
  WHITE: 0xffffff,
};

export class GauntletRenderer {
  private bgGfx: Phaser.GameObjects.Graphics;
  private worldGfx: Phaser.GameObjects.Graphics;
  private fxGfx: Phaser.GameObjects.Graphics;
  private hintTexts: Phaser.GameObjects.Text[] = [];
  private scene: Phaser.Scene;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.bgGfx = scene.add.graphics().setDepth(0);
    this.worldGfx = scene.add.graphics().setDepth(10);
    this.fxGfx = scene.add.graphics().setDepth(20);
  }

  public rebuildStaticHints(sim: StageSimulation): void {
    for (const t of this.hintTexts) t.destroy();
    this.hintTexts = [];

    if (sim.stage.hints) {
      for (const h of sim.stage.hints) {
        const txt = this.scene.add
          .text(h.x, h.y, h.text, {
            fontFamily: 'SpaceMono, monospace',
            fontSize: '13px',
            color: '#5B5850',
            align: 'center',
          })
          .setOrigin(0.5)
          .setDepth(2);
        this.hintTexts.push(txt);
      }
    }

    // Draw clean minimalist architectural grid once per stage
    this.bgGfx.clear();
    const W = sim.stage.worldWidth;
    const H = sim.stage.worldHeight;
    this.bgGfx.fillStyle(PALETTE.BG, 1);
    this.bgGfx.fillRect(-300, -300, W + 600, H + 600);

    // Subtle geometric drafting grid
    this.bgGfx.lineStyle(1, PALETTE.GRID, 0.75);
    const step = 40;
    for (let x = 0; x <= W; x += step) {
      this.bgGfx.beginPath();
      this.bgGfx.moveTo(x, 0);
      this.bgGfx.lineTo(x, H);
      this.bgGfx.strokePath();
    }
    for (let y = 0; y <= H; y += step) {
      this.bgGfx.beginPath();
      this.bgGfx.moveTo(0, y);
      this.bgGfx.lineTo(W, y);
      this.bgGfx.strokePath();
    }

    // Bold architectural framing pillars every 320px
    this.bgGfx.lineStyle(1.5, PALETTE.GRID_BOLD, 0.9);
    for (let x = 0; x <= W; x += 320) {
      this.bgGfx.beginPath();
      this.bgGfx.moveTo(x, 0);
      this.bgGfx.lineTo(x, H);
      this.bgGfx.strokePath();
    }
  }

  public render(sim: StageSimulation): void {
    const g = this.worldGfx;
    const fx = this.fxGfx;
    g.clear();
    fx.clear();

    this.drawSawTracks(g, sim);
    this.drawExit(g, sim);
    this.drawPlatforms(g, sim);
    this.drawCrushers(g, sim);
    this.drawSpikes(g, sim);
    this.drawSaws(g, sim);

    if (sim.player.alive) {
      this.drawStickFigure(g, fx, sim);
    }

    this.drawEffects(fx, sim);
  }

  private drawSawTracks(g: Phaser.GameObjects.Graphics, sim: StageSimulation): void {
    for (const saw of sim.saws) {
      const { x1, y1, x2, y2 } = saw.def;
      const dist = Math.hypot(x2 - x1, y2 - y1);
      if (dist < 2) continue;

      g.lineStyle(2, PALETTE.INK, 0.28);
      const dash = 8;
      const count = Math.floor(dist / (dash * 2));
      for (let i = 0; i <= count; i++) {
        const t0 = (i * dash * 2) / dist;
        const t1 = Math.min(1, (i * dash * 2 + dash) / dist);
        g.beginPath();
        g.moveTo(x1 + (x2 - x1) * t0, y1 + (y2 - y1) * t0);
        g.lineTo(x1 + (x2 - x1) * t1, y1 + (y2 - y1) * t1);
        g.strokePath();
      }
      // Track end-caps
      g.fillStyle(PALETTE.INK, 0.45);
      g.fillCircle(x1, y1, 4);
      g.fillCircle(x2, y2, 4);
    }
  }

  private drawPlatforms(g: Phaser.GameObjects.Graphics, sim: StageSimulation): void {
    for (const pl of sim.platforms) {
      if (pl.alpha <= 0.02) continue;

      const shakeX = pl.crumbleState === 1 ? (Math.random() - 0.5) * 4 : 0;
      const shakeY = pl.crumbleState === 1 ? (Math.random() - 0.5) * 2 : 0;
      const x = pl.x + shakeX;
      const y = pl.y + shakeY;

      if (pl.def.kind === 'vanish_beat' && !pl.active) {
        // Phased-out ghost outline
        g.lineStyle(2, PALETTE.INK, 0.35);
        g.strokeRect(x + 1, y + 1, pl.w - 2, pl.h - 2);
        // Inner diagonal cross
        g.lineStyle(1, PALETTE.INK, 0.18);
        g.beginPath();
        g.moveTo(x + 4, y + 4);
        g.lineTo(x + pl.w - 4, y + pl.h - 4);
        g.moveTo(x + pl.w - 4, y + 4);
        g.lineTo(x + 4, y + pl.h - 4);
        g.strokePath();
        continue;
      }

      // Solid ink-black block
      g.fillStyle(PALETTE.INK, pl.alpha);
      g.fillRect(x, y, pl.w, pl.h);

      // Subtle architectural inner highlight line
      if (pl.w > 16 && pl.h > 16) {
        g.lineStyle(1.5, PALETTE.INK_INNER, pl.alpha);
        g.strokeRect(x + 3, y + 3, pl.w - 6, pl.h - 6);
      }

      // Beat platform telegraph pulse when about to vanish
      if (pl.def.kind === 'vanish_beat' && pl.active) {
        const cycle = pl.def.cycleSec ?? 2.4;
        const phase = (sim.elapsed + (pl.def.phaseSec ?? 0)) % cycle;
        const remaining = cycle * 0.54 - phase;
        if (remaining < 0.35) {
          g.lineStyle(2, PALETTE.AMBER, 0.85);
          g.strokeRect(x + 1, y + 1, pl.w - 2, pl.h - 2);
        }
      }

      // Crack lines on triggered crumble floor
      if (pl.crumbleState >= 1) {
        g.lineStyle(2, PALETTE.BG, pl.alpha);
        g.beginPath();
        g.moveTo(x + pl.w * 0.3, y);
        g.lineTo(x + pl.w * 0.42, y + Math.min(pl.h, 24));
        g.lineTo(x + pl.w * 0.28, y + Math.min(pl.h, 46));
        g.moveTo(x + pl.w * 0.72, y);
        g.lineTo(x + pl.w * 0.62, y + Math.min(pl.h, 28));
        g.strokePath();
      }
    }
  }

  private drawCrushers(g: Phaser.GameObjects.Graphics, sim: StageSimulation): void {
    for (const c of sim.crushers) {
      g.fillStyle(PALETTE.INK, 1);
      g.fillRect(c.x, c.y, c.w, c.h);

      // Crimson hazard border + teeth on the crushing face
      g.lineStyle(2.5, PALETTE.CRIMSON, 1);
      g.strokeRect(c.x + 1, c.y + 1, c.w - 2, c.h - 2);

      g.fillStyle(PALETTE.CRIMSON, 1);
      if (c.def.dy > 0) {
        // Bottom crushing teeth
        const toothW = 16;
        const count = Math.floor(c.w / toothW);
        for (let i = 0; i < count; i++) {
          const tx = c.x + i * toothW;
          g.fillTriangle(tx, c.y + c.h, tx + toothW, c.y + c.h, tx + toothW * 0.5, c.y + c.h + 7);
        }
      } else if (c.def.dx < 0) {
        // Left crushing face teeth
        const toothH = 16;
        const count = Math.floor(c.h / toothH);
        for (let i = 0; i < count; i++) {
          const ty = c.y + i * toothH;
          g.fillTriangle(c.x, ty, c.x, ty + toothH, c.x - 7, ty + toothH * 0.5);
        }
      } else if (c.def.dx > 0) {
        // Right crushing face teeth
        const toothH = 16;
        const count = Math.floor(c.h / toothH);
        for (let i = 0; i < count; i++) {
          const ty = c.y + i * toothH;
          g.fillTriangle(c.x + c.w, ty, c.x + c.w, ty + toothH, c.x + c.w + 7, ty + toothH * 0.5);
        }
      }
    }
  }

  private drawSpikes(g: Phaser.GameObjects.Graphics, sim: StageSimulation): void {
    for (const sp of sim.spikes) {
      const d = sp.def;
      if (sp.extend <= 0.02) {
        // Hairline deceptive seam for hidden pop-up spikes
        g.fillStyle(PALETTE.CRIMSON, 0.32);
        if (d.dir === 'up') g.fillRect(d.x + 2, d.y + d.h - 2, d.w - 4, 2);
        continue;
      }

      const r = sim.getSpikeRect(sp);
      g.fillStyle(PALETTE.CRIMSON, 1);
      g.lineStyle(1.5, PALETTE.INK, 1);

      if (d.dir === 'up') {
        const toothW = 16;
        const count = Math.max(1, Math.round(r.w / toothW));
        const actualW = r.w / count;
        for (let i = 0; i < count; i++) {
          const tx = r.x + i * actualW;
          g.fillTriangle(tx, r.y + r.h, tx + actualW, r.y + r.h, tx + actualW * 0.5, r.y);
          g.strokeTriangle(tx, r.y + r.h, tx + actualW, r.y + r.h, tx + actualW * 0.5, r.y);
        }
      } else if (d.dir === 'left') {
        const toothH = 16;
        const count = Math.max(1, Math.round(r.h / toothH));
        const actualH = r.h / count;
        for (let i = 0; i < count; i++) {
          const ty = r.y + i * actualH;
          g.fillTriangle(r.x + r.w, ty, r.x + r.w, ty + actualH, r.x, ty + actualH * 0.5);
          g.strokeTriangle(r.x + r.w, ty, r.x + r.w, ty + actualH, r.x, ty + actualH * 0.5);
        }
      } else if (d.dir === 'right') {
        const toothH = 16;
        const count = Math.max(1, Math.round(r.h / toothH));
        const actualH = r.h / count;
        for (let i = 0; i < count; i++) {
          const ty = r.y + i * actualH;
          g.fillTriangle(r.x, ty, r.x, ty + actualH, r.x + r.w, ty + actualH * 0.5);
          g.strokeTriangle(r.x, ty, r.x, ty + actualH, r.x + r.w, ty + actualH * 0.5);
        }
      }
    }
  }

  private drawSaws(g: Phaser.GameObjects.Graphics, sim: StageSimulation): void {
    for (const saw of sim.saws) {
      const r = saw.def.radius;
      const teeth = 10;

      // Saw teeth polygon
      g.fillStyle(PALETTE.CRIMSON, 1);
      g.lineStyle(2, PALETTE.INK, 1);
      g.beginPath();
      for (let i = 0; i < teeth * 2; i++) {
        const a = saw.angle + (i * Math.PI) / teeth;
        const rad = i % 2 === 0 ? r : r * 0.68;
        const px = saw.x + Math.cos(a) * rad;
        const py = saw.y + Math.sin(a) * rad;
        if (i === 0) g.moveTo(px, py);
        else g.lineTo(px, py);
      }
      g.closePath();
      g.fillPath();
      g.strokePath();

      // Inner dark hub
      g.fillStyle(PALETTE.INK, 1);
      g.fillCircle(saw.x, saw.y, r * 0.34);
      g.fillStyle(PALETTE.BG, 1);
      g.fillCircle(saw.x, saw.y, r * 0.14);
    }
  }

  private drawExit(g: Phaser.GameObjects.Graphics, sim: StageSimulation): void {
    const ex = sim.exit;
    const pulse = 0.5 + 0.5 * Math.sin(sim.elapsed * 5.2);
    const accent = ex.glitchTimer > 0 ? PALETTE.CRIMSON : PALETTE.AMBER;

    // Outer architectural door frame
    g.fillStyle(PALETTE.INK, 1);
    g.fillRect(ex.x - 4, ex.y - 4, ex.w + 8, ex.h + 4);

    // Glowing amber portal interior
    g.fillStyle(accent, 0.25 + pulse * 0.2);
    g.fillRect(ex.x, ex.y, ex.w, ex.h);

    // Concentric geometric portal frames
    g.lineStyle(2.5, accent, 1);
    g.strokeRect(ex.x + 2, ex.y + 2, ex.w - 4, ex.h - 4);
    g.lineStyle(1.5, PALETTE.AMBER_GLOW, 0.85);
    g.strokeRect(ex.x + 8, ex.y + 8, ex.w - 16, ex.h - 14);

    // Diamond beacon above exit
    const bx = ex.x + ex.w * 0.5;
    const by = ex.y - 16 - pulse * 4;
    g.fillStyle(accent, 1);
    g.fillTriangle(bx, by - 6, bx + 6, by, bx, by + 6);
    g.fillTriangle(bx, by - 6, bx - 6, by, bx, by + 6);
  }

  private drawStickFigure(
    g: Phaser.GameObjects.Graphics,
    fx: Phaser.GameObjects.Graphics,
    sim: StageSimulation
  ): void {
    const p = sim.player;
    const cx = p.x + p.w * 0.5;
    const footY = p.y + p.h;

    // Flowing crimson minimalist scarf trail
    if (p.scarf.length > 1) {
      g.lineStyle(3.2, PALETTE.CRIMSON, 0.92);
      g.beginPath();
      g.moveTo(p.scarf[0].x, p.scarf[0].y);
      for (let i = 1; i < p.scarf.length; i++) {
        g.lineTo(p.scarf[i].x, p.scarf[i].y);
      }
      g.strokePath();
    }

    const sx = p.squashX;
    const sy = p.squashY;
    const lean = p.onGround ? (p.vx / PHYSICS.MOVE_SPEED) * 4.5 : p.facing * 2.5;

    const hipX = cx;
    const hipY = footY - 14 * sy;
    const shoulderX = cx + lean;
    const shoulderY = footY - 26 * sy;
    const headX = shoulderX + lean * 0.35;
    const headY = shoulderY - 7.5 * sy;

    g.lineStyle(3.2, PALETTE.INK, 1);

    // Torso
    g.beginPath();
    g.moveTo(hipX, hipY);
    g.lineTo(shoulderX, shoulderY);
    g.strokePath();

    // Head (crisp solid ink circle)
    g.fillStyle(PALETTE.INK, 1);
    g.fillCircle(headX, headY, 5.6 * ((sx + sy) * 0.5));

    // Legs
    if (!p.onGround && p.onWall !== 0) {
      // Wall-slide braced pose
      const wallDir = p.onWall;
      this.drawLimb(g, hipX, hipY, hipX + wallDir * 6, hipY + 6, hipX + wallDir * 9, footY - 2);
      this.drawLimb(g, hipX, hipY, hipX - wallDir * 4, hipY + 7, hipX - wallDir * 2, footY);
      // Arms: one braced on wall, one out for balance
      this.drawLimb(g, shoulderX, shoulderY, shoulderX + wallDir * 8, shoulderY - 3, shoulderX + wallDir * 9, shoulderY - 7);
      this.drawLimb(g, shoulderX, shoulderY, shoulderX - wallDir * 7, shoulderY + 4, shoulderX - wallDir * 10, shoulderY + 9);
    } else if (!p.onGround) {
      // Airborne jump / fall tuck
      const tuck = p.vy < 0 ? -4 : 3;
      this.drawLimb(g, hipX, hipY, hipX + p.facing * 5, hipY + 6 + tuck * 0.4, hipX + p.facing * 2, footY - 2 + tuck * 0.5);
      this.drawLimb(g, hipX, hipY, hipX - p.facing * 5, hipY + 7, hipX - p.facing * 7, footY - 1);
      // Arms raised slightly or slashing down
      if (p.slashTimer > 0) {
        this.drawLimb(g, shoulderX, shoulderY, shoulderX + p.facing * 5, shoulderY + 10, shoulderX, shoulderY + 18);
        this.drawLimb(g, shoulderX, shoulderY, shoulderX - p.facing * 7, shoulderY - 3, shoulderX - p.facing * 10, shoulderY + 2);
      } else {
        this.drawLimb(g, shoulderX, shoulderY, shoulderX + p.facing * 7, shoulderY - 4, shoulderX + p.facing * 10, shoulderY - 8);
        this.drawLimb(g, shoulderX, shoulderY, shoulderX - p.facing * 7, shoulderY - 2, shoulderX - p.facing * 9, shoulderY + 4);
      }
    } else if (Math.abs(p.vx) > 25) {
      // Dynamic running stride
      const phase = p.runCycle;
      const s1 = Math.sin(phase);
      const s2 = Math.sin(phase + Math.PI);
      this.drawLimb(g, hipX, hipY, hipX + s1 * 7, hipY + 7, hipX + s1 * 10, footY);
      this.drawLimb(g, hipX, hipY, hipX + s2 * 7, hipY + 7, hipX + s2 * 10, footY);
      // Opposite arm swing
      this.drawLimb(g, shoulderX, shoulderY, shoulderX + s2 * 7, shoulderY + 5, shoulderX + s2 * 10, shoulderY + 10);
      this.drawLimb(g, shoulderX, shoulderY, shoulderX + s1 * 7, shoulderY + 5, shoulderX + s1 * 10, shoulderY + 10);
    } else {
      // Crisp idle stance with subtle breath
      const breath = Math.sin(p.runCycle) * 1.1;
      this.drawLimb(g, hipX, hipY, hipX - 4, hipY + 7, hipX - 5, footY);
      this.drawLimb(g, hipX, hipY, hipX + 4, hipY + 7, hipX + 5, footY);
      this.drawLimb(g, shoulderX, shoulderY + breath, shoulderX - 6, shoulderY + 6, shoulderX - 7, shoulderY + 12);
      this.drawLimb(g, shoulderX, shoulderY + breath, shoulderX + 6, shoulderY + 6, shoulderX + 7, shoulderY + 12);
    }

    // --- Downward Crescent Air-Slash Arc ---
    if (p.slashTimer > 0) {
      const progress = 1 - p.slashTimer / PHYSICS.SLASH_DURATION;
      const alpha = Math.max(0, 1 - progress * 0.7);
      const arcX = cx;
      const arcY = footY + 4;
      const rad = 24;

      // Outer razor crescent (amber + crisp white core)
      fx.lineStyle(6, PALETTE.AMBER, alpha * 0.9);
      fx.beginPath();
      fx.arc(arcX, arcY - 6, rad, Math.PI * 0.14, Math.PI * 0.86, false);
      fx.strokePath();

      fx.lineStyle(2.5, PALETTE.WHITE, alpha);
      fx.beginPath();
      fx.arc(arcX, arcY - 6, rad - 2, Math.PI * 0.18, Math.PI * 0.82, false);
      fx.strokePath();
    }
  }

  private drawLimb(
    g: Phaser.GameObjects.Graphics,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    x2: number,
    y2: number
  ): void {
    g.beginPath();
    g.moveTo(x0, y0);
    g.lineTo(x1, y1);
    g.lineTo(x2, y2);
    g.strokePath();
  }

  private drawEffects(fx: Phaser.GameObjects.Graphics, sim: StageSimulation): void {
    // Shockwave rings
    for (const r of sim.rings) {
      const a = Math.max(0, r.life / r.maxLife);
      fx.lineStyle(3.5 * a + 1, r.color, a);
      fx.strokeCircle(r.x, r.y, r.radius);
    }

    // Sparks
    for (const sp of sim.sparks) {
      const a = Math.max(0, sp.life / sp.maxLife);
      fx.fillStyle(sp.color, a);
      fx.fillRect(sp.x - sp.size * 0.5, sp.y - sp.size * 0.5, sp.size, sp.size);
    }

    // Bouncing geometric death shards
    for (const sh of sim.shards) {
      const a = Math.min(1, (sh.life / sh.maxLife) * 1.4);
      if (sh.kind === 'head') {
        fx.fillStyle(sh.color, a);
        fx.fillCircle(sh.x, sh.y, sh.size * 0.85);
      } else if (sh.kind === 'line') {
        const dx = Math.cos(sh.rot) * sh.size;
        const dy = Math.sin(sh.rot) * sh.size;
        fx.lineStyle(2.8, sh.color, a);
        fx.beginPath();
        fx.moveTo(sh.x - dx, sh.y - dy);
        fx.lineTo(sh.x + dx, sh.y + dy);
        fx.strokePath();
      } else {
        const r = sh.size;
        const x1 = sh.x + Math.cos(sh.rot) * r;
        const y1 = sh.y + Math.sin(sh.rot) * r;
        const x2 = sh.x + Math.cos(sh.rot + 2.1) * r;
        const y2 = sh.y + Math.sin(sh.rot + 2.1) * r;
        const x3 = sh.x + Math.cos(sh.rot + 4.2) * r;
        const y3 = sh.y + Math.sin(sh.rot + 4.2) * r;
        fx.fillStyle(sh.color, a);
        fx.fillTriangle(x1, y1, x2, y2, x3, y3);
      }
    }
  }

  public destroy(): void {
    for (const t of this.hintTexts) t.destroy();
    this.hintTexts = [];
    this.bgGfx.destroy();
    this.worldGfx.destroy();
    this.fxGfx.destroy();
  }
}
