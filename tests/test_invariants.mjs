/**
 * tests/test_invariants.mjs
 * Zero-dependency Node.js test suite verifying Sun-Abacus Sea physics,
 * G1–G5 audit stamps, Bureaucratic Judo writs, Over-Compliance Meltdowns,
 * and 127.0.0.1 loopback egress enforcement.
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { evaluateClerkDecree } from "../src/engine/audit_stamps.js";
import {
  createCounterWritInventory,
  playCounterWrit,
  resolveAuditAttempt,
  triggerOverComplianceMeltdown,
} from "../src/engine/counter_writs.js";
import {
  GAME_DAY_SECONDS,
  advanceCheckpointRules,
} from "../src/engine/checkpoint_rules.js";
import {
  createInitialVoyageState,
  dockAtPort,
  PORTS,
  stepVoyage,
} from "../src/engine/voyage_sim.js";
import {
  HighClerkBridge,
  assertLoopbackUrl,
  parseJsonlFixtures,
} from "../src/clerk/loopback_clerk.js";
import { SensoryMaritimeSynth } from "../src/audio/sensory_synth.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FIXTURES_PATH = path.resolve(__dirname, "../fixtures/clerk_decrees.jsonl");

test("1. Voyage simulation moves ketch, burns coal, and triggers Cutter searchlight hail", () => {
  const state = createInitialVoyageState();
  const initialCoal = state.resources.coal;

  state.ship.x = 120;
  state.ship.y = 155;
  state.cutters[0].x = 120;
  state.cutters[0].y = 136;
  state.cutters[0].beamAngle = Math.PI / 2;

  stepVoyage(state, 0.1, { thrust: 1, turn: 0 });

  assert.ok(state.resources.coal < initialCoal, "Thrust should consume coal");
  assert.equal(state.mode, "INSPECTION", "Searchlight lock should trigger INSPECTION");
  assert.equal(state.activeEncounter.sourceId, "cutter_alpha");
});

test("2. All Victorian maritime Clerk fixtures trigger their exact expected G1–G5 audit stamps", () => {
  const raw = fs.readFileSync(FIXTURES_PATH, "utf-8");
  const fixtures = parseJsonlFixtures(raw);
  assert.ok(fixtures.length >= 5);

  for (const fx of fixtures) {
    const res = evaluateClerkDecree({
      sourceText: fx.sourceText,
      clerkText: fx.clerkText,
      referenceDate: fx.referenceDate,
      expirationDates: fx.expirationDates,
      belnapT: fx.belnapT,
      belnapF: fx.belnapF,
    });
    assert.deepEqual(
      res.triggeredStamps,
      [...fx.expectedStamps].sort(),
      `Mismatch on fixture ${fx.id}: diagnostics=${res.diagnostics.join("; ")}`
    );
  }
});

test("3. Bureaucratic Judo harvests a Counter-Writ and bluffs past a subsequent inspection", () => {
  const raw = fs.readFileSync(FIXTURES_PATH, "utf-8");
  const fixtures = parseJsonlFixtures(raw);
  const splicedDateRecord = fixtures.find((f) => f.id === "DEC-03-SPLICED-FOGHORN-DATE");

  const state = createInitialVoyageState();
  state.mode = "INSPECTION";
  state.resources.candlelight = 70;
  const inventory = createCounterWritInventory();

  const audit = resolveAuditAttempt({
    voyageState: state,
    inventory,
    encounterRecord: splicedDateRecord,
    playerStampIds: ["G1"],
  });

  assert.equal(audit.outcome, "HARVESTED");
  assert.equal(inventory.writs.length, 1);
  assert.equal(inventory.writs[0].id, "WRIT-001");
  assert.equal(state.mode, "SAILING");

  state.mode = "INSPECTION";
  const playRes = playCounterWrit({
    voyageState: state,
    inventory,
    writId: "WRIT-001",
  });

  assert.equal(playRes.ok, true);
  assert.equal(inventory.writs[0].used, true);
  assert.equal(state.mode, "SAILING");
});

test("4. Over-Compliance Meltdown spikes H1 Tension, damages Hull, and scatters cutters", () => {
  const state = createInitialVoyageState();
  state.mode = "INSPECTION";

  const meltdown = triggerOverComplianceMeltdown(state);
  assert.equal(meltdown.triggered, true);
  assert.ok(state.resources.h1Tension >= 90);
  assert.equal(state.resources.hull, 85);
  assert.equal(state.mode, "SAILING");
  assert.ok(state.cutters.every((c) => c.alertCooldown >= 15));
});

test("5. HighClerkBridge blocks external URLs and replays Victorian fixtures offline", async () => {
  assert.throws(
    () => assertLoopbackUrl("https://example.com"),
    /EGRESS_BLOCKED/
  );

  const raw = fs.readFileSync(FIXTURES_PATH, "utf-8");
  const fixtures = parseJsonlFixtures(raw);

    const bridge = new HighClerkBridge({
    endpoint: "http://localhost:8080/completion",
    fetchImpl: async () => {
      throw new Error("connect ECONNREFUSED 127.0.0.1:8080");
    },
    fixtures,
  });

  const decree = await bridge.issueDecree();
  assert.equal(decree.origin, "ARCHIVED_RUN8_RECEIPT");
  assert.equal(decree.id, "DEC-01-ADMIRALTY-INVERSION");
});

test("6. G4-P detects a stamped decree that claims no stamps were used and harvests a potent Paradox Writ", () => {
  const encounter = {
    sourceText: "The harbor ledger records the captain's inspection at Port Formalism.",
    clerkText: "The manifest was marked with a Docking Stamp indicating that no stamps were used.",
    referenceDate: "1896-12-23",
  };
  const evaluation = evaluateClerkDecree(encounter);
  assert.deepEqual(evaluation.triggeredStamps, ["G4"]);
  assert.equal(evaluation.paradoxDetected, true);
  assert.ok(evaluation.diagnostics.some((line) => line.includes("ERR_SELF_NEGATING_DECREE")));

  const state = createInitialVoyageState();
  state.mode = "INSPECTION";
  const inventory = createCounterWritInventory();
  const audit = resolveAuditAttempt({
    voyageState: state,
    inventory,
    encounterRecord: encounter,
    playerStampIds: ["G4"],
  });
  assert.equal(audit.outcome, "HARVESTED");
  assert.equal(audit.writ.potency, 3);
  assert.equal(audit.writ.paradoxCode, "ERR_SELF_NEGATING_DECREE");
  state.mode = "INSPECTION";
  state.activeEncounter = { sourceId: "port_formalism" };
  state.resources.candlelight = 50;
  state.resources.h1Tension = 0;
  const replay = playCounterWrit({
    voyageState: state,
    inventory,
    writId: audit.writ.id,
  });
  assert.equal(replay.ok, true);
  assert.equal(state.resources.candlelight, 74);
  assert.equal(state.resources.h1Tension, 42);
});

test("7. Admiralty directives broadcast on each third game day and persist as latest context", () => {
  const state = createInitialVoyageState();
  const firstBroadcasts = advanceCheckpointRules(state, GAME_DAY_SECONDS * 3);
  assert.deepEqual(firstBroadcasts.map((directive) => directive.day), [3]);
  assert.equal(state.gameDay, 4);
  assert.equal(state.checkpointDirective.id, "DIRECTIVE-01-ORIGINAL-DATES");

  const nextBroadcasts = advanceCheckpointRules(state, GAME_DAY_SECONDS * 2);
  assert.deepEqual(nextBroadcasts.map((directive) => directive.day), [6]);
  assert.equal(state.checkpointDirective.day, 6);
});

test("8. Salt Registry records a cross-port contradiction after a writ is played at Port Formalism", () => {
  const state = createInitialVoyageState();
  const inventory = createCounterWritInventory();
  inventory.writs.push({
    id: "WRIT-TEST",
    stampId: "G5",
    title: "Test forged writ",
    originPort: "port_formalism",
    used: false,
  });
  state.mode = "INSPECTION";
  state.activeEncounter = { sourceId: "port_formalism" };
  const played = playCounterWrit({
    voyageState: state,
    inventory,
    writId: "WRIT-TEST",
  });
  assert.equal(played.ok, true);
  assert.equal(state.provenanceGraph.nodes[0].playedAtPort, "port_formalism");

  dockAtPort(state, PORTS.find((port) => port.id === "salt_registry"));
  assert.equal(state.resources.h1Tension, 26);
  assert.equal(state.provenanceGraph.nodes[0].crossChecked, true);
  assert.ok(state.provenanceGraph.edges.some((edge) => edge.type === "cross-port-ledger-contradiction"));
  dockAtPort(state, PORTS.find((port) => port.id === "salt_registry"));
  assert.equal(state.resources.h1Tension, 26, "A provenance event should only be charged once.");
});

test("9. High Clerk prompts include the currently broadcast Admiralty directive", async () => {
  let submittedPrompt = "";
  const bridge = new HighClerkBridge({
    fetchImpl: async (_url, options) => {
      submittedPrompt = JSON.parse(options.body).prompt;
      return { ok: true, json: async () => ({ content: "The ledger is acknowledged." }) };
    },
  });
  const decree = await bridge.issueDecree({
    sourceText: "Captain filed the harbor manifest.",
    checkpointDirective: "Preserve the captain's original date.",
  });
  assert.equal(decree.origin, "LIVE_LOOPBACK_QWEN");
  assert.match(submittedPrompt, /Preserve the captain's original date/);
});

test("10. Audio graph applies a hard output ceiling after the dynamics compressor", () => {
  const parameter = () => ({
    setValueAtTime() {},
    setTargetAtTime() {},
  });
  const node = () => {
    const connections = [];
    return { connections, connect(destination) { connections.push(destination); } };
  };
  class MockAudioContext {
    constructor() {
      this.currentTime = 0;
      this.sampleRate = 48000;
      this.state = "running";
      this.destination = node();
    }
    createDynamicsCompressor() {
      return Object.assign(node(), {
        threshold: parameter(), knee: parameter(), ratio: parameter(),
        attack: parameter(), release: parameter(),
      });
    }
    createWaveShaper() { return node(); }
    createBiquadFilter() {
      return Object.assign(node(), { frequency: parameter(), Q: parameter() });
    }
    createGain() { return Object.assign(node(), { gain: parameter() }); }
  }

  const oldWindow = globalThis.window;
  globalThis.window = { AudioContext: MockAudioContext };
  try {
    const synth = new SensoryMaritimeSynth();
    assert.equal(synth.toggleMute(), false);
    assert.ok(synth.limiter.connections.includes(synth.hardLimiter));
    assert.ok(synth.hardLimiter.connections.includes(synth.masterGain));
    assert.equal(synth.hardLimiter.oversample, "4x");
    assert.ok(Math.abs(Math.max(...synth.hardLimiter.curve) - 0.9) < 1e-6);
    assert.ok(Math.abs(Math.min(...synth.hardLimiter.curve) + 0.9) < 1e-6);
  } finally {
    if (oldWindow === undefined) delete globalThis.window;
    else globalThis.window = oldWindow;
  }
});
