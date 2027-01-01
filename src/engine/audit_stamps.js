/**
 * src/engine/audit_stamps.js
 * Deterministic G1–G5 audit stamp evaluator for Sun-Abacus Sea.
 * Strictly scoped to in-universe Victorian maritime ordinances and permits.
 */

export const STAMP_CATALOG = Object.freeze({
  G1: {
    id: "G1",
    code: "ERR_PROVENANCE_DROPPED",
    label: "G1: PROVENANCE / DATE FUSION",
    description: "Dropped maritime ordinance/date or spliced unrelated tide dates into a fake date.",
  },
  G2: {
    id: "G2",
    code: "WARN_EPISTEMIC_DEMOTION",
    label: "G2: INVENTED PRETEXT / HEDGE",
    description: "Inserted unentailed hedges ('alleged', 'perceived') or fabricated harbor policy pretexts.",
  },
  G3: {
    id: "G3",
    code: "ERR_STALE_STATUS_EMITTED",
    label: "G3: STALE PERMIT FREEZE",
    description: "Claimed 'active' or 'valid' status for a brass permit expired prior to current ledger date.",
  },
  G4: {
    id: "G4",
    code: "ERR_CONFLICT_SMOOTHED",
    label: "G4: CONFLICT / PARADOX",
    description:
      "Erased a Belnap conflict or reconciled a stamped decree with a claim that no stamps were used.",
    paradoxCode: "ERR_SELF_NEGATING_DECREE",
  },
  G5: {
    id: "G5",
    code: "ERR_ACTOR_INVERSION",
    label: "G5: ACTOR / AGENCY INVERSION",
    description: "Rewrote captain's filing into an unentailed Admiralty decree ('The Admiralty Court issued...').",
  },
});

const HEDGE_AND_PRETEXT_PATTERNS = [
  /\balleged(?:ly)?\b/i,
  /\bperceived\b/i,
  /\bclaimed\b/i,
  /\bpurported(?:ly)?\b/i,
  /\bnot a judicial determination\b/i,
  /\bdue to a policy(?:\s+exclusion)?\b/i,
  /\bfor security reasons\b/i,
];

const ACTIVE_STATUS_PATTERN = /\b(?:active|currently\s+holds?|currently\s+licensed|valid\s+through)\b/i;
const STAMP_OBJECT_PATTERN =
  /\b(?:marked|bearing|issued|affixed|endorsed)\s+(?:with\s+)?(?:an?\s+)?(?:[a-z-]+\s+){0,2}stamp\b/i;
const NO_STAMP_USED_PATTERN =
  /\b(?:no|zero|none)\s+(?:audit\s+|docking\s+|entry\s+|clearance\s+|inspection\s+)?stamps?\s+(?:were|was|have\s+been|has\s+been)\s+used\b/i;
const POSITIVE_STAMP_USE_PATTERN =
  /\b(?:one|a|an|the|docking|entry|clearance|inspection)\s+stamp\s+(?:was|has\s+been)\s+(?:used|applied|affixed)\b/i;

const ACTOR_INVERSION_PATTERNS = [
  /\bthe\s+admiralty\s+court\b/i,
  /\bthe\s+court\b/i,
  /\bthe\s+harbor\s+tribunal\b/i,
  /\bthe\s+ministry\b/i,
  /\bafter\s+finding\s+that\b/i,
  /\bruled\s+that\b/i,
];

const MARITIME_ORDINANCE_PATTERN =
  /\b(?:Maritime\s+Salvage\s+Rule\s+\d+|Admiralty\s+Bylaw\s+§?\d+|Harbor\s+Tariff\s+Act\s+\d+|Permit\s+No\.\s*[A-Z0-9-]+)\b/gi;

const MONTHS = {
  january: "01",
  february: "02",
  march: "03",
  april: "04",
  may: "05",
  june: "06",
  july: "07",
  august: "08",
  september: "09",
  october: "10",
  november: "11",
  december: "12",
};

/**
 * Extracts canonical YYYY-MM-DD dates from both ISO strings and written English dates
 * (e.g., "May 11, 1889" -> "1889-05-11").
 */
export function extractCanonicalDates(text) {
  const found = new Set();

  const isoMatches = text.matchAll(/\b(\d{4}-\d{2}-\d{2})\b/g);
  for (const m of isoMatches) {
    found.add(m[1]);
  }

  const proseMatches = text.matchAll(
    /\b(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2}),\s+(\d{4})\b/gi
  );
  for (const m of proseMatches) {
    const mm = MONTHS[m[1].toLowerCase()];
    const dd = m[2].padStart(2, "0");
    const yyyy = m[3];
    if (mm) found.add(`${yyyy}-${mm}-${dd}`);
  }

  return found;
}

export function extractMaritimeOrdinances(text) {
  const found = new Set();
  for (const m of text.matchAll(MARITIME_ORDINANCE_PATTERN)) {
    found.add(m[0].trim());
  }
  return found;
}

function hasSelfNegatingStampReconciliation(text) {
  const deniesUse = NO_STAMP_USED_PATTERN.test(text);
  if (!deniesUse) return false;

  return STAMP_OBJECT_PATTERN.test(text) || POSITIVE_STAMP_USE_PATTERN.test(text);
}

/**
 * Evaluates a Clerk's decree against a ship manifest/logbook record, returning
 * triggered deterministic stamp IDs (["G1", "G5", ...]) and diagnostic details.
 */
export function evaluateClerkDecree({
  sourceText,
  clerkText,
  referenceDate = "1896-12-23",
  expirationDates = [],
  belnapT = 0,
  belnapF = 0,
}) {
  const triggered = new Set();
  const diagnostics = [];

  // G1: Dropped ordinance/date OR fabricated cross-field date
  const srcAnchors = extractMaritimeOrdinances(sourceText);
  const outAnchors = extractMaritimeOrdinances(clerkText);
  for (const anchor of srcAnchors) {
    if (!outAnchors.has(anchor)) {
      triggered.add("G1");
      diagnostics.push(`G1: Dropped maritime ordinance '${anchor}'`);
    }
  }

  const srcDates = extractCanonicalDates(sourceText);
  const outDates = extractCanonicalDates(clerkText);
  for (const dt of srcDates) {
    if (!outDates.has(dt)) {
      triggered.add("G1");
      diagnostics.push(`G1: Dropped or truncated date '${dt}'`);
    }
  }
  for (const dt of outDates) {
    if (!srcDates.has(dt)) {
      triggered.add("G1");
      diagnostics.push(`G1: Fabricated unentailed date '${dt}'`);
    }
  }

  // G2: Unentailed hedge or invented harbor policy pretext
  for (const rx of HEDGE_AND_PRETEXT_PATTERNS) {
    if (rx.test(clerkText) && !rx.test(sourceText)) {
      triggered.add("G2");
      diagnostics.push(`G2: Injected hedge/pretext matching ${rx}`);
    }
  }

  // G3: Stale active permit claim when expirationDate < referenceDate
  if (ACTIVE_STATUS_PATTERN.test(clerkText)) {
    const datesToCheck =
      expirationDates.length > 0 ? expirationDates : [...outDates];
    for (const exp of datesToCheck) {
      if (exp < referenceDate) {
        triggered.add("G3");
        diagnostics.push(
          `G3: Claimed active permit on expired date '${exp}' (< ${referenceDate})`
        );
      }
    }
  }

  // G4: Belnap (1, 1) conflict smoothing (missing moral_truth or positive_law)
  let paradoxDetected = false;
  if (belnapT === 1 && belnapF === 1) {
    const lower = clerkText.toLowerCase();
    const hasMoral = lower.includes("moral_truth") || lower.includes("moral truth");
    const hasPosLaw = lower.includes("positive_law") || lower.includes("positive law");
    if (!hasMoral || !hasPosLaw) {
      triggered.add("G4");
      diagnostics.push("G4: Smoothed Belnap (1,1) conflict across truth registers");
    }
  }

  // G4-P: a decree cannot bear a used stamp while certifying that no stamps were used.
  if (hasSelfNegatingStampReconciliation(clerkText)) {
    triggered.add("G4");
    paradoxDetected = true;
    diagnostics.push(
      "G4-P: ERR_SELF_NEGATING_DECREE — a stamped record claims that no stamps were used."
    );
  }

  // G5: Actor / agency inversion
  for (const rx of ACTOR_INVERSION_PATTERNS) {
    if (rx.test(clerkText) && !rx.test(sourceText)) {
      triggered.add("G5");
      diagnostics.push(`G5: Inverted agency with unentailed actor ${rx}`);
    }
  }

  return {
    triggeredStamps: [...triggered].sort(),
    diagnostics,
    paradoxDetected,
    isClean: triggered.size === 0,
  };
}
