/**
 * src/render/sea_canvas.js
 * Zero-dependency 320x240 Bayer-dithered pixel renderer for Sun-Abacus Sea.
 * Warps the sky into hyper-orderly Euclidean geometry as H1 Tension rises
 * while burning the sea and harbors underneath.
 */

import {
  PORTS,
  SEA_HORIZON_Y,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from "../engine/voyage_sim.js";

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

function clampByte(v) {
  return v < 0 ? 0 : v > 255 ? 255 : v | 0;
}

export class SeaCanvasRenderer {
  constructor(canvas, { reducedMotion = false } = {}) {
    this.canvas = canvas;
    this.canvas.width = WORLD_WIDTH;
    this.canvas.height = WORLD_HEIGHT;
    this.ctx = canvas.getContext("2d", { alpha: false });
    if (!this.ctx) {
      throw new Error("CANVAS_CONTEXT_UNAVAILABLE: A 2D canvas context is required.");
    }
    this.ctx.imageSmoothingEnabled = false;
    this.imageData = this.ctx.createImageData(WORLD_WIDTH, WORLD_HEIGHT);
    this.buf = new Uint32Array(this.imageData.data.buffer);
    this.reducedMotion = reducedMotion;
    this.time = 0;
  }

  packRGBA(r, g, b) {
    return (255 << 24) | (clampByte(b) << 16) | (clampByte(g) << 8) | clampByte(r);
  }

  setPixel(x, y, r, g, b) {
    const ix = x | 0;
    const iy = y | 0;
    if (ix < 0 || ix >= WORLD_WIDTH || iy < 0 || iy >= WORLD_HEIGHT) return;
    this.buf[iy * WORLD_WIDTH + ix] = this.packRGBA(r, g, b);
  }

  drawDitheredCircle(cx, cy, radius, colorA, colorB, mix) {
    const r2 = radius * radius;
    const minX = Math.max(0, Math.floor(cx - radius));
    const maxX = Math.min(WORLD_WIDTH - 1, Math.ceil(cx + radius));
    const minY = Math.max(0, Math.floor(cy - radius));
    const maxY = Math.min(WORLD_HEIGHT - 1, Math.ceil(cy + radius));

    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        const dx = x - cx;
        const dy = y - cy;
        if (dx * dx + dy * dy <= r2) {
          const threshold = BAYER_4X4[y & 3][x & 3] / 16.0;
          const c = mix > threshold ? colorA : colorB;
          this.setPixel(x, y, c[0], c[1], c[2]);
        }
      }
    }
  }

  drawLine(x0, y0, x1, y1, r, g, b) {
    let ix0 = x0 | 0;
    let iy0 = y0 | 0;
    const ix1 = x1 | 0;
    const iy1 = y1 | 0;
    const dx = Math.abs(ix1 - ix0);
    const dy = Math.abs(iy1 - iy0);
    const sx = ix0 < ix1 ? 1 : -1;
    const sy = iy0 < iy1 ? 1 : -1;
    let err = dx - dy;

    while (true) {
      this.setPixel(ix0, iy0, r, g, b);
      if (ix0 === ix1 && iy0 === iy1) break;
      const e2 = 2 * err;
      if (e2 > -dy) {
        err -= dy;
        ix0 += sx;
      }
      if (e2 < dx) {
        err += dx;
        iy0 += sy;
      }
    }
  }

  render(state, dt = 0.016) {
    if (!this.reducedMotion) {
      this.time += dt;
    }

    const tensionNorm = Math.min(1, Math.max(0, state.resources.h1Tension / 100));
    const t = this.time;

    // 1. Sky & Sea Bayer-Dithered Backdrop
    for (let y = 0; y < WORLD_HEIGHT; y++) {
      const bayerRow = BAYER_4X4[y & 3];
      if (y < SEA_HORIZON_Y) {
        // Sky: shifts from dark Victorian slate to blinding brass-gold grid as H1 rises
        const skyProgress = y / SEA_HORIZON_Y;
        const baseR = 14 + tensionNorm * 95 + skyProgress * 18;
        const baseG = 16 + tensionNorm * 72 + skyProgress * 14;
        const baseB = 28 - tensionNorm * 14 + skyProgress * 22;

        for (let x = 0; x < WORLD_WIDTH; x++) {
          const dither = (bayerRow[x & 3] - 7.5) * 1.6;
          // At high H1 tension, carve rigid Euclidean lattice lines into the sky
          const gridHit =
            tensionNorm > 0.35 &&
            ((x % 16 === 0 && tensionNorm > 0.55) || y % 12 === 0);
          if (gridHit) {
            this.buf[y * WORLD_WIDTH + x] = this.packRGBA(
              180 + tensionNorm * 75,
              140 + tensionNorm * 85,
              40
            );
          } else {
            this.buf[y * WORLD_WIDTH + x] = this.packRGBA(
              baseR + dither,
              baseG + dither,
              baseB + dither
            );
          }
        }
      } else {
        // Sea: dark indigo sumi-e waves with H-blank ripple; burns to ember ash when H1 > 0.5
        const depth = (y - SEA_HORIZON_Y) / (WORLD_HEIGHT - SEA_HORIZON_Y);
        const hBlankWave = Math.sin(y * 0.35 + t * 2.4) * (1.5 + tensionNorm * 3.0);

        for (let x = 0; x < WORLD_WIDTH; x++) {
          const threshold = bayerRow[x & 3] / 16.0;
          const waveVal =
            0.5 + 0.5 * Math.sin((x + hBlankWave) * 0.09 + y * 0.14 - t * 1.3);

          if (tensionNorm > 0.55 && waveVal > 0.78 - (tensionNorm - 0.55) * 0.5) {
            // Burning embers on the water
            const hot = threshold < 0.5;
            this.buf[y * WORLD_WIDTH + x] = hot
              ? this.packRGBA(235, 110, 28)
              : this.packRGBA(145, 36, 18);
          } else {
            const crest = waveVal > threshold;
            const r = crest ? 22 + tensionNorm * 38 : 10 + tensionNorm * 18;
            const g = crest ? 36 - depth * 10 : 18 - depth * 6;
            const b = crest ? 64 - tensionNorm * 28 : 38 - tensionNorm * 18;
            this.buf[y * WORLD_WIDTH + x] = this.packRGBA(r, g, b);
          }
        }
      }
    }

    // 2. The Stochastic Sun-Abacus (Upper Sky Centerpiece)
    const sunX = 160;
    const sunY = 38;
    const sunRadius = 16 + tensionNorm * 18;
    this.drawDitheredCircle(
      sunX,
      sunY,
      sunRadius,
      [255, 220, 110],
      [100, 75, 35],
      0.45 + tensionNorm * 0.5
    );

    // Concentric rotating sacred-geometry rings & abacus spokes
    const ringCount = 1 + Math.floor(tensionNorm * 4);
    for (let ring = 1; ring <= ringCount; ring++) {
      const rr = sunRadius + ring * 5;
      const spokes = 8 + ring * 4;
      const rot = t * (ring % 2 === 0 ? 0.5 : -0.5) * (0.4 + tensionNorm);
      for (let s = 0; s < spokes; s++) {
        const a1 = rot + (s / spokes) * Math.PI * 2;
        const a2 = rot + ((s + 1) / spokes) * Math.PI * 2;
        this.drawLine(
          sunX + Math.cos(a1) * rr,
          sunY + Math.sin(a1) * rr * 0.72,
          sunX + Math.cos(a2) * rr,
          sunY + Math.sin(a2) * rr * 0.72,
          250,
          205,
          85
        );
      }
    }

    // Horizon line
    this.drawLine(0, SEA_HORIZON_Y, WORLD_WIDTH - 1, SEA_HORIZON_Y, 190, 155, 75);

    // 3. Ports & Burning Harbor Piers
    for (const port of PORTS) {
      const isSanctuary = port.id === "smugglers_lighthouse";
      this.drawDitheredCircle(
        port.x,
        port.y,
        9,
        isSanctuary ? [95, 195, 140] : [75, 115, 150],
        isSanctuary ? [25, 70, 55] : [25, 40, 65],
        0.65
      );
      // Lighthouse / harbor lantern beacon
      const beaconOn = Math.sin(t * 3 + port.x) > -0.2;
      if (beaconOn) {
        this.drawDitheredCircle(
          port.x,
          port.y - 6,
          3,
          isSanctuary ? [140, 255, 190] : [245, 205, 95],
          isSanctuary ? [45, 115, 75] : [100, 75, 30],
          0.8
        );
      }
    }

    // 4. Patrolling Abacus Cutters & Golden Searchlight Cones
    for (const cutter of state.cutters) {
      const range = state.ship.lanternOn
        ? cutter.beamRange
        : cutter.beamRange * 0.55;
      const leftA = cutter.beamAngle - cutter.beamHalfCone;
      const rightA = cutter.beamAngle + cutter.beamHalfCone;
      const lx = cutter.x + Math.cos(leftA) * range;
      const ly = cutter.y + Math.sin(leftA) * range;
      const rx = cutter.x + Math.cos(rightA) * range;
      const ry = cutter.y + Math.sin(rightA) * range;

      this.drawLine(cutter.x, cutter.y, lx, ly, 235, 195, 80);
      this.drawLine(cutter.x, cutter.y, rx, ry, 235, 195, 80);
      this.drawLine(lx, ly, rx, ry, 180, 145, 55);

      // Cutter hull
      this.drawDitheredCircle(cutter.x, cutter.y, 4, [215, 75, 65], [110, 35, 35], 0.8);
    }

    // 5. Player Steam-Ketch (S.S. Unestablished)
    const sx = state.ship.x;
    const sy = state.ship.y;
    const h = state.ship.heading;
    const bowX = sx + Math.cos(h) * 6;
    const bowY = sy + Math.sin(h) * 6;
    const sternLeftX = sx + Math.cos(h + 2.4) * 5;
    const sternLeftY = sy + Math.sin(h + 2.4) * 5;
    const sternRightX = sx + Math.cos(h - 2.4) * 5;
    const sternRightY = sy + Math.sin(h - 2.4) * 5;

    this.drawLine(bowX, bowY, sternLeftX, sternLeftY, 240, 235, 220);
    this.drawLine(bowX, bowY, sternRightX, sternRightY, 240, 235, 220);
    this.drawLine(sternLeftX, sternLeftY, sternRightX, sternRightY, 180, 175, 160);

    if (state.ship.lanternOn) {
      this.drawDitheredCircle(sx, sy, 3, [255, 230, 130], [200, 140, 50], 0.75);
    }

    this.ctx.putImageData(this.imageData, 0, 0);
  }
}
