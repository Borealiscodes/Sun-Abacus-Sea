/**
 * src/engine/counter_writs.js
 * "Bureaucratic Judo" inventory & resolution engine for Sun-Abacus Sea.
 * Converts audited Clerk hallucinations into playable Counter-Writs and
 * resolves inspections, bluffs, and Over-Compliance Meltdowns.
 */

import { STAMP_CATALOG, evaluateClerkDecree } from "./audit_stamps.js";
import { recordWritPresentation } from "./provenance_graph.js";

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

export function createCounterWritInventory() {
  return {
    writs: [], // Array of harvested hallucinated decrees
    nextWritId: 1,
  };
}

/**
 * Resolves a player's audit stamp attempt against a Clerk's decree.
 * - Exact match on triggeredStamps: harvests a Counter-Writ, restores Candlelight, lowers H1.
 * - Partial/missed audit: Clerk enforces the hallucinated decree, draining Candlelight/Coal and spiking H1.
 */
export function resolveAuditAttempt({
  voyageState,
  inventory,
  encounterRecord,
  playerStampIds,
}) {
  const evaluation = evaluateClerkDecree({
    sourceText: encounterRecord.sourceText,
    clerkText: encounterRecord.clerkText,
    referenceDate: encounterRecord.referenceDate,
    expirationDates: encounterRecord.expirationDates || [],
    belnapT: encounterRecord.belnapT || 0,
    belnapF: encounterRecord.belnapF || 0,
  });

  const expected = evaluation.triggeredStamps;
  const submitted = [...new Set(playerStampIds)].sort();

  const exactMatch =
    expected.length === submitted.length &&
    expected.every((id, idx) => id === submitted[idx]);

  const res = voyageState.resources;

  if (exactMatch && expected.length > 0) {
    const primaryStamp = expected[0];
    const stampMeta = STAMP_CATALOG[primaryStamp];
    const potency = evaluation.paradoxDetected ? 3 : 1;
    const writ = {
      id: `WRIT-${String(inventory.nextWritId++).padStart(3, "0")}`,
      stampId: primaryStamp,
      title: `${potency > 1 ? "Paradox " : ""}Certified ${stampMeta.label}`,
      potency,
      paradoxCode: evaluation.paradoxDetected
        ? STAMP_CATALOG.G4.paradoxCode
        : null,
      hallucinatedText: encounterRecord.clerkText,
      originPort: voyageState.activeEncounter?.sourceId || "open_sea",
      used: false,
    };
    inventory.writs.push(writ);

    res.candlelight = clamp(res.candlelight + 12, 0, 100);
    res.h1Tension = clamp(res.h1Tension - 8, 0, 100);
    voyageState.mode = "SAILING";
    voyageState.activeEncounter = null;
    voyageState.log.push(
      `Audit succeeded (${expected.join("+")})! Mimeographed ${writ.id} for later use.`
    );

    return {
      outcome: "HARVESTED",
      exactMatch: true,
      expected,
      submitted,
      writ,
      diagnostics: evaluation.diagnostics,
    };
  }

  if (exactMatch && expected.length === 0) {
    res.candlelight = clamp(res.candlelight + 5, 0, 100);
    voyageState.mode = "SAILING";
    voyageState.activeEncounter = null;
    voyageState.log.push("Decree verified faithful. Cleared to depart.");
    return {
      outcome: "CLEARED_CLEAN",
      exactMatch: true,
      expected,
      submitted,
      writ: null,
      diagnostics: [],
    };
  }

  // Failed audit: Bureaucracy enforces the hallucination
  res.candlelight = clamp(res.candlelight - 18, 0, 100);
  res.coal = clamp(res.coal - 10, 0, 100);
  res.h1Tension = clamp(res.h1Tension + 22, 0, 100);
  voyageState.mode = "SAILING";
  voyageState.activeEncounter = null;
  voyageState.log.push(
    `Audit missed (expected ${expected.join("+") || "NONE"}). Fined -10 Coal, -18 Candlelight; H1 Tension +22.`
  );

  return {
    outcome: "SANCTIONED",
    exactMatch: false,
    expected,
    submitted,
    writ: null,
    diagnostics: evaluation.diagnostics,
  };
}

/**
 * Plays a previously harvested Counter-Writ during an inspection ("Bureaucratic Judo").
 * Because the Sun-Abacus worships formal decrees above reality, presenting its own
 * hallucination forces the Cutter or Harbor Master to wave the ship through.
 */
export function playCounterWrit({ voyageState, inventory, writId }) {
  const writ = inventory.writs.find((w) => w.id === writId && !w.used);
  if (!writ) {
    return { ok: false, reason: "Writ unavailable or already expended." };
  }

  recordWritPresentation(voyageState.provenanceGraph, {
    writId: writ.id,
    stampId: writ.stampId,
    originPort: writ.originPort,
    playedAtPort: voyageState.activeEncounter?.sourceId || "open_sea",
  });

  writ.used = true;
  const res = voyageState.resources;
  const potency = Math.max(1, writ.potency || 1);
  res.candlelight = clamp(res.candlelight + 8 * potency, 0, 100);
  res.h1Tension = clamp(res.h1Tension + 14 * potency, 0, 100); // Weaponizing a lie still raises cosmic contradiction
  voyageState.mode = "SAILING";
  voyageState.activeEncounter = null;
  voyageState.log.push(
    `Bureaucratic Judo! Played ${writ.id} (${writ.title}, potency ${potency}). Inspector saluted the fake decree and cleared passage.`
  );

  return { ok: true, writ };
}

/**
 * Over-Compliance Meltdown Gamble:
 * Player deliberately feeds contradictory manifests to bait maximum hallucination,
 * spiking H1 Tension to 90+ so harbor cooling vents overheat and scatter cutters,
 * at the cost of ember damage to the ketch's Hull.
 */
export function triggerOverComplianceMeltdown(voyageState) {
  const res = voyageState.resources;
  res.h1Tension = clamp(Math.max(res.h1Tension + 35, 92), 0, 100);
  res.hull = clamp(res.hull - 15, 0, 100);

  // Scatter nearby cutters and put them on extended cooldown
  for (const cutter of voyageState.cutters) {
    cutter.alertCooldown = 18.0;
  }

  voyageState.mode = res.hull <= 0 ? "SUNKEN" : "SAILING";
  voyageState.activeEncounter = null;
  voyageState.log.push(
    "OVER-COMPLIANCE MELTDOWN! The Sun-Abacus locked into blinding geometry; cutters scattered in ember smoke (-15 Hull)."
  );

  return {
    triggered: true,
    h1Tension: res.h1Tension,
    hull: res.hull,
  };
}
