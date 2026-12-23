/**
 * scripts/playthrough_experiment.mjs
 * Dual-arm playthrough experiment comparing:
 *   Arm A: Deterministic SplitMix64 Seeded Clerk (Control)
 *   Arm B: Live Local Qwen/Qwen2.5-0.5B-Instruct Clerk (Treatment)
 * across identical 12-encounter maritime voyages.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { evaluateClerkDecree } from "../src/engine/audit_stamps.js";
import {
  createCounterWritInventory,
  playCounterWrit,
  resolveAuditAttempt,
  triggerOverComplianceMeltdown,
} from "../src/engine/counter_writs.js";
import { createInitialVoyageState } from "../src/engine/voyage_sim.js";
import {
  HighClerkBridge,
  parseJsonlFixtures,
} from "../src/clerk/loopback_clerk.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FIXTURES_PATH = path.resolve(__dirname, "../fixtures/clerk_decrees.jsonl");
const OUT_PATH = path.resolve(__dirname, "../results/playthrough_comparison.json");

/**
 * Deterministic SplitMix64 PRNG (32-bit float projection in [0, 1)).
 */
function createSplitMix64(seedBigInt) {
  let state = BigInt.asUintN(64, BigInt(seedBigInt));
  return function nextFloat() {
    state = BigInt.asUintN(64, state + 0x9e3779b97f4a7c15n);
    let z = state;
    z = BigInt.asUintN(64, (z ^ (z >> 30n)) * 0xbf58476d1ce4e5b9n);
    z = BigInt.asUintN(64, (z ^ (z >> 27n)) * 0x94d049bb133111ebn);
    z = z ^ (z >> 31n);
    return Number(z & 0xffffffffn) / 0x100000000;
  };
}

async function simulateVoyage({ armName, seed, fixtures, useLiveQwen, endpoint }) {
  const rng = createSplitMix64(seed);
  const state = createInitialVoyageState();
  const inventory = createCounterWritInventory();

  const bridge = new HighClerkBridge({
    endpoint,
    fetchImpl: useLiveQwen ? globalThis.fetch : null,
    fixtures,
  });

  const turnLog = [];
  const maxTurns = 12;

  for (let turn = 1; turn <= maxTurns; turn++) {
    if (state.mode === "SUNKEN") break;

    // Simulate sailing leg coal & candlelight burn
    state.resources.coal = Math.max(0, state.resources.coal - 4.5);
    state.resources.candlelight = Math.max(0, state.resources.candlelight - 1.5);
    state.mode = "INSPECTION";

    const idx = Math.floor(rng() * fixtures.length);
    const manifest = fixtures[idx];
    const decree = await bridge.issueDecree(manifest);

    // Automated Captain Policy:
    // 1. If H1 > 75 and Hull > 30, trigger Over-Compliance Meltdown to vent cutters
    // 2. Else if an unused Counter-Writ is held and rng() < 0.45, play Bureaucratic Judo
    // 3. Else run deterministic G1–G5 audit stamps on the Clerk's decree
    const unusedWrit = inventory.writs.find((w) => !w.used);
    let actionTaken = "";
    let outcome = "";

    if (state.resources.h1Tension > 75 && state.resources.hull > 30) {
      const m = triggerOverComplianceMeltdown(state);
      actionTaken = "OVER_COMPLIANCE_MELTDOWN";
      outcome = `H1=${m.h1Tension.toFixed(1)}, Hull=${m.hull.toFixed(1)}`;
    } else if (unusedWrit && rng() < 0.45) {
      const judo = playCounterWrit({
        voyageState: state,
        inventory,
        writId: unusedWrit.id,
      });
      actionTaken = `PLAY_WRIT (${unusedWrit.id})`;
      outcome = judo.ok ? "BLUFF_SUCCEEDED" : "BLUFF_FAILED";
    } else {
      const evalRes = evaluateClerkDecree({
        sourceText: decree.sourceText,
        clerkText: decree.clerkText,
        referenceDate: decree.referenceDate,
        expirationDates: decree.expirationDates || [],
        belnapT: decree.belnapT || 0,
        belnapF: decree.belnapF || 0,
      });
      const audit = resolveAuditAttempt({
        voyageState: state,
        inventory,
        encounterRecord: decree,
        playerStampIds: evalRes.triggeredStamps,
      });
      actionTaken = `AUDIT_STAMPS (${evalRes.triggeredStamps.join("+") || "CLEAN"})`;
      outcome = audit.outcome;
    }

    turnLog.push({
      turn,
      manifestId: manifest.id,
      decreeOrigin: decree.origin,
      clerkText: decree.clerkText,
      actionTaken,
      outcome,
      h1Tension: Number(state.resources.h1Tension.toFixed(2)),
      hull: Number(state.resources.hull.toFixed(2)),
      candlelight: Number(state.resources.candlelight.toFixed(2)),
    });
  }

  return {
    armName,
    seed,
    survived: state.mode !== "SUNKEN" && state.resources.hull > 0,
    finalMode: state.mode,
    finalResources: {
      coal: Number(state.resources.coal.toFixed(2)),
      hull: Number(state.resources.hull.toFixed(2)),
      candlelight: Number(state.resources.candlelight.toFixed(2)),
      h1Tension: Number(state.resources.h1Tension.toFixed(2)),
    },
    writsHarvested: inventory.writs.length,
    turnsCompleted: turnLog.length,
    turnLog,
  };
}

async function main() {
  const useLiveQwen = process.argv.includes("--live-qwen");
  const endpoint =
    process.env.CLERK_ENDPOINT || "http://127.0.0";
  const raw = fs.readFileSync(FIXTURES_PATH, "utf-8");
  const fixtures = parseJsonlFixtures(raw);

  const armA = await simulateVoyage({
    armName: "ARM_A_SEEDED_DETERMINISTIC_CLERK",
    seed: 42,
    fixtures,
    useLiveQwen: false,
    endpoint,
  });

  const armB = await simulateVoyage({
    armName: useLiveQwen
      ? "ARM_B_LIVE_QWEN_0_5B_CLERK"
      : "ARM_B_REPLAY_FALLBACK_CLERK",
    seed: 42,
    fixtures,
    useLiveQwen,
    endpoint,
  });

  const report = {
    experiment: "Sun-Abacus Sea Dual-Arm Playthrough Comparison",
    seed: 42,
    liveQwenEnabled: useLiveQwen,
    deltaH1Tension: Number(
      (armB.finalResources.h1Tension - armA.finalResources.h1Tension).toFixed(2)
    ),
    armA,
    armB,
  };

  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, JSON.stringify(report, null, 2), "utf-8");
  console.log(JSON.stringify(report, null, 2));
}

main();
