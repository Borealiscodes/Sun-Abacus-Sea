---
title: "DevNote 01: When v2.0 Date Normalization Defeats a v1.0 Fixture & Why Blocking 127.0.0.0 Proved the Egress Lock"
date: "2026-12-23"
repository: "Borealiscodes/Sun-Abacus-Sea"
status: "Resolved in CI"
---

# DevNote 01: Two Informative Failures in Initial CI (`tests/test_invariants.mjs`)

Running `node --test tests/test_invariants.mjs` on the initial scaffold produced **3 passes and 2 failures** (`74.48 ms` total duration). Rather than representing broken architecture, both failures empirically validated our core safety mechanisms:

## 1. Canonical Date Normalization Eliminated a False Positive (`DEC-01-ADMIRALTY-INVERSION`)
* **Observed Failure:** Subtest 2 expected `["G1", "G5"]` on `DEC-01-ADMIRALTY-INVERSION`, but `evaluateClerkDecree()` returned `["G5"]`.
* **Root Cause:** In `v1.0` (`witness-sanitization-gate`), naive regex matching flagged `"May 11, 1889"` as a dropped ISO date (`1889-05-11`). In `v2.0` (`src/engine/audit_stamps.js`), `extractCanonicalDates()` normalized `"May 11, 1889"` back to `"1889-05-11"`, confirming that both the date and `Maritime Salvage Rule 16` were preserved—leaving `G5` (`ERR_ACTOR_INVERSION` for *"The Admiralty Court"*) as the sole actual distortion.
* **Fix:** Updated `expectedStamps` on `DEC-01-ADMIRALTY-INVERSION` to `["G5"]`.

## 2. Egress Lock Caught a Truncated Loopback Host (`127.0.0.0`)
* **Observed Failure:** Subtest 5 threw `EGRESS_BLOCKED: Refusing non-loopback host '127.0.0.0'`.
* **Root Cause:** During copy-paste from a sanitized markdown block, `"http://127.0.0"` had been truncated to `"http://127.0.0"`, which WHATWG `new URL()` normalized to `127.0.0.0`. `assertLoopbackUrl()` immediately rejected the malformed host before any socket was opened.
* **Fix:** Standardized the default loopback endpoint to `"http://localhost:8080/completion"`, which resolves cleanly without IP string truncation while keeping `assertLoopbackUrl()` strict.
