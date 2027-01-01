/**
 * src/engine/voyage_sim.js
 * Zero-dependency fixed-step maritime survival & searchlight stealth engine
 * for Sun-Abacus Sea (320x240 logical world space).
 */

import {
  crossCheckManifest,
  createProvenanceGraph,
  CROSS_CHECK_TENSION,
  SALT_REGISTRY_PORT_ID,
} from "./provenance_graph.js";
import { advanceCheckpointRules } from "./checkpoint_rules.js";

export const WORLD_WIDTH = 320;
export const WORLD_HEIGHT = 240;
export const SEA_HORIZON_Y = 76;

export const PORTS = Object.freeze([
  {
    id: "port_formalism",
    name: "Port Formalism",
    x: 46,
    y: 118,
    radius: 16,
    hazard: "Strict Docket Stamping",
  },
  {
    id: "salt_registry",
    name: "The Salt Registry",
    x: 262,
    y: 112,
    radius: 16,
    hazard: "Retroactive Date Audits",
  },
  {
    id: "isle_stale_seals",
    name: "Isle of Stale Seals",
    x: 84,
    y: 204,
    radius: 16,
    hazard: "Expired Permit Seizures",
  },
  {
    id: "smugglers_lighthouse",
    name: "Smuggler's Lighthouse",
    x: 248,
    y: 202,
    radius: 16,
    hazard: "Free Sanctuary & Coal Co-op",
  },
]);

export function createInitialVoyageState() {
  return {
    tick: 0,
    gameClockSeconds: 0,
    gameDay: 1,
    checkpointDirective: null,
    mode: "SAILING", // "SAILING" | "INSPECTION" | "PORT" | "MELTDOWN" | "SUNKEN"
    ship: {
      x: 160,
      y: 158,
      vx: 0,
      vy: 0,
      heading: 0, // radians
      lanternOn: true,
    },
    resources: {
      coal: 100.0,
      hull: 100.0,
      candlelight: 100.0,
      h1Tension: 0.0, // 0.0 (calm) -> 100.0 (total Sun-Abacus capture / meltdown)
    },
    cutters: [
      {
        id: "cutter_alpha",
        x: 120,
        y: 136,
        vx: 14,
        vy: 0,
        minX: 70,
        maxX: 250,
        beamAngle: Math.PI / 2,
        beamSweepSpeed: 0.9,
        beamRange: 56,
        beamHalfCone: 0.34,
        alertCooldown: 0,
      },
      {
        id: "cutter_beta",
        x: 210,
        y: 184,
        vx: -16,
        vy: 0,
        minX: 80,
        maxX: 265,
        beamAngle: -Math.PI / 2,
        beamSweepSpeed: -1.1,
        beamRange: 58,
        beamHalfCone: 0.34,
        alertCooldown: 0,
      },
    ],
    activeEncounter: null,
    provenanceGraph: createProvenanceGraph(),
    log: ["Departed open water. Keep Coal fed and Candlelight steady."],
  };
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function normalizeAngle(rad) {
  let a = rad;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

export function isPointInSearchlight(px, py, cutter) {
  const dx = px - cutter.x;
  const dy = py - cutter.y;
  const dist = Math.hypot(dx, dy);
  if (dist > cutter.beamRange) return false;
  const angleToPoint = Math.atan2(dy, dx);
  const delta = Math.abs(normalizeAngle(angleToPoint - cutter.beamAngle));
  return delta <= cutter.beamHalfCone;
}

/**
 * Advances the maritime simulation by dt seconds (only active during SAILING).
 * inputs: { thrust: -1..1, turn: -1..1, toggleLantern: boolean }
 */
export function stepVoyage(state, dt, inputs = {}) {
  if (state.mode !== "SAILING") return state;

  const { thrust = 0, turn = 0 } = inputs;
  const ship = state.ship;
  const res = state.resources;

  advanceCheckpointRules(state, dt);
  state.tick += 1;

  // 1. Helm rotation & coal-burning propulsion
  ship.heading = normalizeAngle(ship.heading + turn * 2.4 * dt);

  const hasCoal = res.coal > 0.05;
  const effectiveThrust = hasCoal ? thrust : 0;

  if (Math.abs(effectiveThrust) > 0.01) {
    const accel = 42.0;
    ship.vx += Math.cos(ship.heading) * effectiveThrust * accel * dt;
    ship.vy += Math.sin(ship.heading) * effectiveThrust * accel * dt;
    res.coal = clamp(res.coal - Math.abs(effectiveThrust) * 2.2 * dt, 0, 100);
  }

  // Water drag + gentle westward tide
  const drag = Math.pow(0.28, dt);
  ship.vx = ship.vx * drag - 1.2 * dt;
  ship.vy = ship.vy * drag;

  ship.x = clamp(ship.x + ship.vx * dt, 10, WORLD_WIDTH - 10);
  ship.y = clamp(ship.y + ship.vy * dt, SEA_HORIZON_Y + 8, WORLD_HEIGHT - 10);

  // 2. Candlelight & H1 Tension dynamics
  if (ship.lanternOn && res.coal > 0) {
    res.coal = clamp(res.coal - 0.35 * dt, 0, 100);
    res.candlelight = clamp(res.candlelight + 0.6 * dt, 0, 100);
  } else {
    // Running dark saves coal and shrinks searchlight detection, but drains Candlelight
    res.candlelight = clamp(res.candlelight - 1.8 * dt, 0, 100);
  }

  // High H1 Tension (> 70) rains burning embers from the Sun-Abacus sky
  if (res.h1Tension > 70) {
    const emberDamage = ((res.h1Tension - 70) / 30) * 2.5 * dt;
    res.hull = clamp(res.hull - emberDamage, 0, 100);
  }

  if (res.hull <= 0 || res.candlelight <= 0) {
    state.mode = "SUNKEN";
    state.log.push(
      res.hull <= 0
        ? "Hull breached beneath the burning sky."
        : "Candlelight extinguished; crew surrendered to Procedural Orthodoxy."
    );
    return state;
  }

  // 3. Patrol Cutters & Searchlight Detection
  for (const cutter of state.cutters) {
    cutter.x += cutter.vx * dt;
    if (cutter.x <= cutter.minX || cutter.x >= cutter.maxX) {
      cutter.vx *= -1;
      cutter.x = clamp(cutter.x, cutter.minX, cutter.maxX);
    }
    cutter.beamAngle = normalizeAngle(
      cutter.beamAngle + cutter.beamSweepSpeed * dt
    );
    if (cutter.alertCooldown > 0) {
      cutter.alertCooldown = Math.max(0, cutter.alertCooldown - dt);
    }

    // Running dark halves effective detection range
    const effectiveRange = ship.lanternOn
      ? cutter.beamRange
      : cutter.beamRange * 0.55;
    const caught = isPointInSearchlight(ship.x, ship.y, {
      ...cutter,
      beamRange: effectiveRange,
    });

    if (caught && cutter.alertCooldown === 0) {
      cutter.alertCooldown = 8.0;
      state.mode = "INSPECTION";
      state.activeEncounter = {
        type: "CUTTER_HAIL",
        sourceId: cutter.id,
        title: `Hailed by ${cutter.id.replace("_", " ").toUpperCase()}`,
      };
      state.log.push(`Searchlight lock! ${cutter.id} demands an At-Sea Inspection.`);
      return state;
    }
  }

  return state;
}

export function findNearbyPort(ship) {
  for (const port of PORTS) {
    const dist = Math.hypot(ship.x - port.x, ship.y - port.y);
    if (dist <= port.radius) return port;
  }
  return null;
}

export function dockAtPort(state, port) {
  if (!port) return state;
  state.mode = "PORT";
  state.ship.vx = 0;
  state.ship.vy = 0;
  state.activeEncounter = {
    type: "PORT_DESK",
    sourceId: port.id,
    title: `${port.name} — High Clerk's Desk`,
  };
  if (port.id === "smugglers_lighthouse") {
    state.resources.coal = clamp(state.resources.coal + 25, 0, 100);
    state.resources.candlelight = clamp(state.resources.candlelight + 20, 0, 100);
    state.log.push("Smuggler's Lighthouse resupplied +25 Coal and +20 Candlelight.");
  } else {
    state.log.push(`Docked at ${port.name}. Prepare your manifest for the High Clerk.`);
  }
  if (port.id === SALT_REGISTRY_PORT_ID) {
    const contradictions = crossCheckManifest(state.provenanceGraph, port.id);
    if (contradictions.length > 0) {
      const addedTension = CROSS_CHECK_TENSION * contradictions.length;
      state.resources.h1Tension = clamp(
        state.resources.h1Tension + addedTension,
        0,
        100
      );
      state.log.push(
        `Salt Registry cross-check found ${contradictions.length} Formalism writ provenance contradiction(s); H1 Tension +${addedTension}.`
      );
    }
  }
  return state;
}
