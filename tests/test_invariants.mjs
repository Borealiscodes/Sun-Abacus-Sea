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
  createInitialVoyageState,
  stepVoyage,
} from "../src/engine/voyage_sim.js";
import {
  HighClerkBridge,
  assertLoopbackUrl,
  parseJsonlFixtures,
} from "../src/clerk/loopback_clerk.js";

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
