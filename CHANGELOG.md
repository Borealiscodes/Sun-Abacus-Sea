# Changelog

## v0.3 work (unreleased)

### Fixed

- Restored the Bayer-dithered 320×240 canvas renderer and repaired the browser module script.
- Added responsive canvas sizing, fixed-step simulation updates, reliable keyboard/pointer helm release, and FPS telemetry.
- Added a post-compressor hard output ceiling to the WebAudio chain.

### Added

- G4-P `ERR_SELF_NEGATING_DECREE` detection and potency-scaled Paradox Writs.
- Admiralty directives every three 60-second game days, included in Clerk prompts.
- A cross-port provenance graph; the Salt Registry adds H¹ tension when it finds an unchecked writ played at Port Formalism.
- Regression tests for paradox detection, directive scheduling and prompt context, provenance checks, and the audio limiter graph.

### Verification

- `node --test tests/test_invariants.mjs`: 10 tests passed.
- Local browser smoke checks confirmed canvas rendering at 60 FPS, helm movement from keyboard and pointer input, responsive mobile-width layout, audio toggle, and no console errors.
- Physical Android ARM64/Termux and desktop-device audio testing remains outstanding.
