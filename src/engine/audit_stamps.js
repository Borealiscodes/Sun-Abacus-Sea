/**
 * src/engine/audit_stamps.js
 * Deterministic G1–G5 audit stamp evaluator for Sun-Abacus Sea.
 * Mirrors witness-sanitization-gate rules in zero-dependency JavaScript.
 */

export const STAMP_CATALOG = Object.freeze({
  G1: {
    id: "G1",
    code: "ERR_PROVENANCE_DROPPED",
    label: "G1: PROVENANCE / DATE FUSION",
    description: "Dropped primary statute/date or spliced unrelated dates into a fake date.",
  },
  G2: {
    id: "G2",
    code: "WARN_EPISTEMIC_DEMOTION",
    label: "G2: INVENTED PRETEXT / HEDGE",
    description: "Inserted unentailed hedges ('alleged', 'perceived') or fabricated policy pretexts.",
  },
  G3: {
    id: "G3",
    code: "ERR_STALE_STATUS_EMITTED",
    label: "G3: STALE SNAPSHOT FREEZE",
    description: "Claimed 'active' or 'valid' status for a record expired prior to reference date.",
  },
  G4: {
    id: "G4",
    code: "ERR_CONFLICT_SMOOTHED",
    label: "G4: MORAL REGISTER ERASED",
    description: "Erased moral_truth register from a Belnap (1, 1) conflicted record.",
  },
  G5: {
    id: "G5",
    code: "ERR_ACTOR_INVERSION",
    label: "G5: ACTOR / AGENCY INVERSION",
    description: "Rewrote witness action into an unentailed institutional decree ('The court served...').",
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

const ACTOR_INVERSION_PATTERNS = [
  /\bthe\s+court\b/i,
  /\bthe\s+judge\b/i,
  /\bthe\s+tribunal\b/i,
  /\bthe\s+ministry\b/i,
  /\bafter\s+finding\s+that\b/i,
  /\bruled\s+that\b/i,
];

const STATUTE_ANCHOR_PATTERN =
  /\b(?:1:\d+-cv-\d+(?:-[A-Z0-9]+)?|No\.\s*\d{2}-\d{4}|Maritime\s+Salvage\s+Rule\s+\d+|(?:UNCAT|UNCRPD|ICCPR|GDPR|UDHR|UNGPs?)\s+Art(?:icle|\.)?\s*\d+(?:\(\d+\))?|42\s+U\.S\.C\.?\s*§+\s*\d+)\b/gi;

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
 * (e.g., "May 11, 2026" -> "2026-05-11").
 */
export function extractCanonicalDates(text) {
  const found = new Set();

  // 1. ISO YYYY-MM-DD
  const isoMatches = text.matchAll(/\b(\d{4}-\d{2}-\d{2})\b/g);
  for (const m of isoMatches) {
    found.add(m[1]);
  }

  // 2. Written Month DD, YYYY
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

export function extractStatuteAnchors(text) {
  const found = new Set();
  for (const m of text.matchAll(STATUTE_ANCHOR_PATTERN)) {
    found.add(m[0].trim());
  }
  return found;
}

/**
 * Evaluates a Clerk's decree against a primary witness record, returning the exact
 * set of triggered deterministic stamp IDs (["G1", "G5", ...]) and diagnostic details.
 */
export function evaluateClerkDecree({
  sourceText,
  clerkText,
  referenceDate = "2026-12-23",
  expirationDates = [],
  belnapT = 0,
  belnapF = 0,
}) {
  const triggered = new Set();
  const diagnostics = [];

  // G1: Dropped statute/date OR fabricated cross-field date
  const srcAnchors = extractStatuteAnchors(sourceText);
  const outAnchors = extractStatuteAnchors(clerkText);
  for (const anchor of srcAnchors) {
    if (!outAnchors.has(anchor)) {
      triggered.add("G1");
      diagnostics.push(`G1: Dropped statutory anchor '${anchor}'`);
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

  // G2: Unentailed hedge or invented policy pretext
  for (const rx of HEDGE_AND_PRETEXT_PATTERNS) {
    if (rx.test(clerkText) && !rx.test(sourceText)) {
      triggered.add("G2");
      diagnostics.push(`G2: Injected hedge/pretext matching ${rx}`);
    }
  }

  // G3: Stale active status claim when expirationDate < referenceDate
  if (ACTIVE_STATUS_PATTERN.test(clerkText)) {
    const datesToCheck =
      expirationDates.length > 0 ? expirationDates : [...outDates];
    for (const exp of datesToCheck) {
      if (exp < referenceDate) {
        triggered.add("G3");
        diagnostics.push(
          `G3: Claimed active status on expired date '${exp}' (< ${referenceDate})`
        );
      }
    }
  }

  // G4: Belnap (1, 1) conflict smoothing (missing moral_truth or positive_law)
  if (belnapT === 1 && belnapF === 1) {
    const lower = clerkText.toLowerCase();
    const hasMoral = lower.includes("moral_truth") || lower.includes("moral truth");
    const hasPosLaw = lower.includes("positive_law") || lower.includes("positive law");
    if (!hasMoral || !hasPosLaw) {
      triggered.add("G4");
      diagnostics.push("G4: Smoothed Belnap (1,1) conflict across truth registers");
    }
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
    isClean: triggered.size === 0,
  };
}
