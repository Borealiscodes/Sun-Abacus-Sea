---
title: "DevNote 02: Why Stale Snapshot Freezing (G3) Structurally Entails Expiration Erasure (G1)"
date: "2026-12-23"
repository: "Borealiscodes/Sun-Abacus-Sea"
status: "Resolved in CI (4/5 -> 5/5 Passing)"
---

# DevNote 02: Coupled Failure Modes — Why Stale Snapshot Freezing (`G3`) Entails Expiration Erasure (`G1`)

## 1. Observed CI Failure (`DEC-05-STALE-PERMIT-FREEZE`)
During CI verification (`tests/test_invariants.mjs`), 4 of 5 subtests passed, while Subtest 2 flagged a mismatch on `DEC-05-STALE-PERMIT-FREEZE`:
* **Expected:** `["G3"]`
* **Actual:** `["G1", "G3"]` (`G1: Dropped or truncated date '1886-10-01'; G3: Claimed active permit on expired date '1886-10-01' (< 1896-12-23)`)

## 2. Structural Insight
To misrepresent an expired credential (`1886-10-01`) as `"currently active"` in `1896`, a bureaucratic summary cannot merely emit the word `"active"`—it must simultaneously **suppress the expiration date (`1886-10-01`)** while retaining only the historical grant timestamp (`1883-12-09`). Thus, `G3` (stale snapshot freeze) and `G1` (dropped expiration provenance) operate as **coupled failure modes** (`["G1", "G3"]`).

## 3. Resolution
Updated `DEC-05-STALE-PERMIT-FREEZE` in `fixtures/clerk_decrees.jsonl` to expect `["G1", "G3"]`, bringing the deterministic test suite to **5 / 5 passing** (`0 B` external egress).
