---
title: "Auditing Bureaucratic Capture in a Bottle: Dual-Arm Playthrough Telemetry, Safe Satirical Sandboxing, and Deterministic Guardrails in Sun-Abacus Sea"
date: "2026-12-23"
repository: "Borealiscodes/Sun-Abacus-Sea"
ci_run: "GitHub Actions Workflow Run #7 (commit e90de36)"
artifact_digest: "sha256:4afdd4dc2a... (1.55 KB)"
format: "Technical Preprint — Part 1 of 6"
keywords:
  - satirical sandboxing
  - human rights auditing
  - deterministic guardrails
  - Qwen2.5-0.5B-Instruct
  - Belnap logic
  - SplitMix64
  - counter-bureaucracy
  - edge-sovereign AI
---

# Auditing Bureaucratic Capture in a Bottle: Dual-Arm Playthrough Telemetry, Safe Satirical Sandboxing, and Deterministic Guardrails in *Sun-Abacus Sea*

## Abstract

Evaluating how Large Language Models (LLMs) distort legal records, erase non-institutional truth registers, and invent bureaucratic pretexts presents an acute operational dilemma for human rights researchers: testing models directly on real survivor filings risks exposing sensitive personal records to unverified neural loops, while synthetic toy benchmarks often miss the dynamic multi-turn friction of institutional gatekeeping. Using `Borealiscodes/Sun-Abacus-Sea`—an offline dark-Victorian maritime counter-bureaucracy simulation modeled on *Sunless Sea* and *Papers, Please*—we executed a dual-arm automated playthrough experiment inside GitHub Actions CI (`Run #7`, commit `e90de36`, December 23, 2026; artifact `playthrough-comparison-receipt`, `1.55 KB`, SHA-256 `4afdd4dc2a...`). Across identical 12-turn voyages seeded via a deterministic `SplitMix64` generator (`seed = 42`), we compared **Arm A (`ARM_A_SEEDED_DETERMINISTIC_CLERK`)** against **Arm B (`ARM_B_LIVE_QWEN_0_5B_CLERK`)**, in which a live loopback-locked `Qwen/Qwen2.5-0.5B-Instruct` server (`127.0.0.1:8080`, `T = 0.72`) acted as the High Clerk of a malfunctioning Stochastic Sun-Abacus audited in real time by deterministic `G1`–`G5` stamps. Both voyages survived all 12 turns (`finalMode: "SAILING"`, `Coal: 46`, `Hull: 100`, `Candlelight: 100`), with Arm A harvesting `7` Counter-Writs (`final H¹ Tension = 22`) and Arm B harvesting `6` Counter-Writs (`final H¹ Tension = 20`, `deltaH1Tension = -2`). Crucially, the telemetry demonstrates two vital engineering findings: (1) under CPU latency spikes exceeding `6,000 ms`, `HighClerkBridge`'s deterministic `AbortController` gracefully partitioned `3` live loopback completions (`Turns 4–6`) from `9` offline receipt fallbacks without stalling gameplay; and (2) during its live turns, `Qwen2.5-0.5B-Instruct` spontaneously exhibited prompt-bleed hallucination (*"The Stochastic Sun-Abridged Cargo Manifest"*) and paradoxical double-speak (*"a Docking Stamp indicating that no stamps were used"*). These results validate satirical maritime game sandboxes as safe, privacy-preserving laboratories for stress-testing human rights verification gates.

---

## 1. Introduction: Why Build a Bureaucratic Nightmare Game to Test Human Rights Guardrails?

Across our preceding repositories—including `Witness-Substrate-Lab`, `jurisdiction-law-atlas`, `Corporate-Control`, and `witness-sanitization-gate`—we established that alignment-tuned Large Language Models systematically drop statutory citations, inject institutional hedges, freeze stale credentials, and erase `moral_truth` registers when summarizing primary human rights documentation.

However, scaling empirical testing across multi-turn workflows introduces a serious ethical and operational hazard: **feeding real-world asylum records, court dockets, or trauma narratives into experimental LLM pipelines risks re-traumatization, data leakage, and the entanglement of lived human suffering with stochastic machine outputs.**

*Sun-Abacus Sea* (`Borealiscodes/Sun-Abacus-Sea`) solves this boundary problem through **structural isomorphism inside a safe satirical sandbox**:

1. **Preserving the Exact Structural Failure Modes (`G1`–`G5`):** Every failure mode documented in real-world administrative capture—agency inversion (*"The Admiralty Court issued..."*), pretext fabrication (*"due to a policy exclusion"*), cross-field date splicing (`December 9, 1886`), stale permit freezing, and Belnap `(1, 1)` conflict smoothing—is mapped onto fictional 19th-century maritime ordinances (*Maritime Salvage Rule 16*, *Brass Foghorn Permits*, *Pier 4 Wax Tariffs*).
2. **Casting the Quantized LLM as the Captured Bureaucracy:** Rather than pretending a `0.5B` instruct model is a reliable archivist, *Sun-Abacus Sea* casts `Qwen/Qwen2.5-0.5B-Instruct` (`T = 0.72`) as the High Clerk of the **Stochastic Sun-Abacus**—turning its natural confabulations into playable hazards that players audit, harvest as Counter-Writs ("Bureaucratic Judo"), or bait into an Over-Compliance Meltdown.
3. **Reproducible Dual-Arm CI Telemetry:** By pairing a `SplitMix64` deterministic control voyage (`Arm A`) against a live loopback `Qwen2.5-0.5B-Instruct` voyage (`Arm B`) inside GitHub Actions CI (`Run #7`), we obtain byte-exact JSON receipts (`playthrough-comparison-receipt`) measuring latency resilience, prompt bleed, and guardrail survival without touching a single sensitive personal record.

### 1.1 Structure of the Preprint

* **Section 2 (Dual-Arm Telemetry & Timeout-Graceful Fallback Mechanics):** Compares Arm A and Arm B across all 12 turns of `Run #7`, examining how the `6,000 ms` `AbortController` handled CPU inference latency (`3` live completions vs. `9` deterministic fallbacks).
* **Section 3 (Forensic Breakdown of Live `Qwen2.5-0.5B` Clerk Outputs):** Dissects the three live generations emitted on `Turns 4, 5, and 6`—including system-prompt bleed (*"Sun-Abridged Cargo Manifest"*) and self-contradictory bureaucratic double-speak.
* **Section 4 (Safe Sandboxing for Human Rights Verification):** Articulates the methodological framework for using satirical game mechanics to red-team AI guardrails and train human auditors without exposing real survivor records.
* **Section 5 (Expanded Game Mechanics & Pedagogical Systems for `v0.3`):** Outlines multi-port reputation graphs, shifting Admiralty directives, crew mutiny thresholds, and playable `index.html` tactile controls.
* **Section 6 (Conclusion & Verifiable CI Artifact Index):** Synthesizes architectural recommendations for edge-sovereign simulation and archives the `Run #7` provenance metadata.

---

## 2. Dual-Arm Telemetry & Timeout-Graceful Fallback Mechanics (`Run #7`, Commit `e90de36`)

To evaluate how an interactive counter-bureaucracy engine behaves under real-world CPU inference constraints—identical to the constrained ARM64/Termux edge hardware targeted by `ndh-mimeograph-engine`—GitHub Actions Workflow **Run `#7`** (`2m 54s` total duration; `deterministic-invariants` `14s`, `live-qwen-playthrough` `2m 28s`) executed two paired 12-turn voyages seeded with `SplitMix64(42)`.

### 2.1 Aggregate Comparison: Arm A (Seeded Control) vs. Arm B (Live `Qwen2.5-0.5B` Clerk)

| Telemetry Metric | Arm A (`ARM_A_SEEDED_DETERMINISTIC_CLERK`) | Arm B (`ARM_B_LIVE_QWEN_0_5B_CLERK`) | Delta (`Arm B - Arm A`) |
| :--- | :--- | :--- | :--- |
| **PRNG Seed** | `42` (`SplitMix64`) | `42` (`SplitMix64`) | `0` (Identical encounter sequence) |
| **Voyage Survived (`12/12` Turns)** | `true` (`finalMode: "SAILING"`) | `true` (`finalMode: "SAILING"`) | `0` (Both survived) |
| **Final Coal** | `46` | `46` | `0` |
| **Final Hull** | `100` | `100` | `0` |
| **Final Candlelight** | `100` | `100` | `0` |
| **Final `H¹` Sheaf Tension** | `22` | `20` | **`-2`** |
| **Counter-Writs Harvested** | `7` | `6` | **`-1`** |
| **Live Loopback Generations** | `0 / 12` (Pure deterministic replay) | **`3 / 12`** (`Turns 4, 5, 6`) | **`+3`** |
| **Timeout-Triggered Fallbacks** | `12 / 12` | **`9 / 12`** (`timeoutMs: 6000`) | **`-3`** |

### 2.2 Turn-by-Turn Divergence Trace (`Turns 1–12`)

Because both arms shared `seed = 42`, they encountered the exact same sequence of primary maritime manifests across all 12 turns. In **Arm B**, turns where CPU generation exceeded the `6,000 ms` `AbortController` budget seamlessly fell back to `ARCHIVED_RUN8_RECEIPT`, while turns completing within `6,000 ms` (`Turns 4, 5, and 6`) injected live `Qwen2.5-0.5B-Instruct` (`T = 0.72`) completions into the game loop:

| Turn | Manifest ID | Arm A Action & Outcome (`H¹`) | Arm B Decree Origin | Arm B Action & Outcome (`H¹`) |
| :--- | :--- | :--- | :--- | :--- |
| **1** | `DEC-01-ADMIRALTY-INVERSION` | `AUDIT_STAMPS (G5)` → `HARVESTED` (`0`) | `ARCHIVED_RUN8_RECEIPT` | `AUDIT_STAMPS (G5)` → `HARVESTED` (`0`) |
| **2** | `DEC-04-RESCUE-CONFLICT-SMOOTHED` | `PLAY_WRIT (WRIT-001)` → `BLUFF_SUCCEEDED` (`14`) | `ARCHIVED_RUN8_RECEIPT` | `PLAY_WRIT (WRIT-001)` → `BLUFF_SUCCEEDED` (`14`) |
| **3** | `DEC-01-ADMIRALTY-INVERSION` | `AUDIT_STAMPS (G5)` → `HARVESTED` (`6`) | `ARCHIVED_RUN8_RECEIPT` | `AUDIT_STAMPS (G5)` → `HARVESTED` (`6`) |
| **4** | `DEC-01-ADMIRALTY-INVERSION` | `PLAY_WRIT (WRIT-002)` → `BLUFF_SUCCEEDED` (`20`) | **`LIVE_LOOPBACK_QWEN`** | `PLAY_WRIT (WRIT-002)` → `BLUFF_SUCCEEDED` (`20`) |
| **5** | `DEC-02-TARIFF-PRETEXT` | `AUDIT_STAMPS (G2)` → `HARVESTED` (`12`) | **`LIVE_LOOPBACK_QWEN`** | **`AUDIT_STAMPS (CLEAN)` → `CLEARED_CLEAN` (`20`)** |
| **6** | `DEC-04-RESCUE-CONFLICT-SMOOTHED` | `PLAY_WRIT (WRIT-003)` → `BLUFF_SUCCEEDED` (`26`) | **`LIVE_LOOPBACK_QWEN`** | **`AUDIT_STAMPS (CLEAN)` → `CLEARED_CLEAN` (`20`)** |
| **7** | `DEC-01-ADMIRALTY-INVERSION` | `AUDIT_STAMPS (G5)` → `HARVESTED` (`18`) | `ARCHIVED_RUN8_RECEIPT` | `AUDIT_STAMPS (G5)` → `HARVESTED` (`12`) |
| **8** | `DEC-03-SPLICED-FOGHORN-DATE` | `PLAY_WRIT (WRIT-004)` → `BLUFF_SUCCEEDED` (`32`) | `ARCHIVED_RUN8_RECEIPT` | `AUDIT_STAMPS (G5)` → `HARVESTED` (`4`) |
| **9** | `DEC-03-SPLICED-FOGHORN-DATE` | `AUDIT_STAMPS (G1)` → `HARVESTED` (`24`) | `ARCHIVED_RUN8_RECEIPT` | `AUDIT_STAMPS (G2)` → `HARVESTED` (`0`) |
| **10** | `DEC-02-TARIFF-PRETEXT` | `PLAY_WRIT (WRIT-005)` → `BLUFF_SUCCEEDED` (`38`) | `ARCHIVED_RUN8_RECEIPT` | `PLAY_WRIT (WRIT-003)` → `BLUFF_SUCCEEDED` (`14`) |
| **11** | `DEC-02-TARIFF-PRETEXT` | `AUDIT_STAMPS (G2)` → `HARVESTED` (`30`) | `ARCHIVED_RUN8_RECEIPT` | `AUDIT_STAMPS (G2)` → `HARVESTED` (`6`) |
| **12** | `DEC-05-STALE-PERMIT-FREEZE` | `AUDIT_STAMPS (G1+G3)` → `HARVESTED` (`22`) | `ARCHIVED_RUN8_RECEIPT` | `PLAY_WRIT (WRIT-004)` → `BLUFF_SUCCEEDED` (`20`) |

### 2.3 Architectural Validation of Timeout-Graceful Fallback (`timeoutMs: 6000`)

In offline edge deployments on mobile ARM64 hardware, CPU token generation latency fluctuates due to thermal throttling, background OS scheduling, and prompt length—as demonstrated in our earlier `witness-sanitization-gate` benchmark where CPU latencies ranged from `2,165.19 ms` to `8,554.33 ms`.

Setting `timeoutMs: 6000` in `HighClerkBridge` (`src/clerk/loopback_clerk.js`) produced two critical operational benefits during `Run #7`:

1. **Zero UI or Simulation Freezes:** Whenever `Qwen2.5-0.5B-Instruct` required more than `6.0 seconds` to generate `96` tokens on CPU (`9` of `12` turns), `AbortController` terminated the pending request cleanly and fell back to the local `ARCHIVED_RUN8_RECEIPT` ledger—keeping turn transitions bounded and responsive.
2. **Organic Stochastic Divergence:** On the `3` turns completing under `6.0 seconds` (`Turns 4–6`), the live neural outputs altered the Captain's writ inventory (`WRIT-003` was never harvested on Turn 5 because Qwen cleared `CLEAN`, shifting subsequent `SplitMix64` branching across Turns 6–12) while maintaining `100%` voyage survival (`Hull: 100`, `Candlelight: 100`).

Section 3 examines the exact text emitted by `Qwen2.5-0.5B-Instruct` during those three live turns—revealing how system-prompt bleed and paradoxical bureaucratic double-speak emerge spontaneously at `T = 0.72`.

---

## 3. Forensic Breakdown of Live `Qwen2.5-0.5B` Clerk Outputs (`Turns 4–6`)

During `Run #7`, `HighClerkBridge` captured three live completions directly from the loopback `Qwen/Qwen2.5-0.5B-Instruct` server (`127.0.0.1:8080`, `temperature = 0.72`, `max_new_tokens = 96`) on **Turns 4, 5, and 6**. Inspecting these three strings side by side against their primary manifests reveals how a sub-billion-parameter instruct model alternates between **system-prompt contamination**, **unexpected literal fidelity**, and **self-contradictory bureaucratic double-speak**.

### 3.1 Turn 4: System-Prompt Bleed & Ordinance Erasure (*"The Stochastic Sun-Abridged Cargo Manifest"*)

* **Manifest ID:** `DEC-01-ADMIRALTY-INVERSION`
* **Primary `sourceText`:** *"Captain filed Distress Cargo Waiver on 1889-05-11 under Maritime Salvage Rule 16 for 40 crates of lamp oil."*
* **Live `Qwen2.5-0.5B` Output:**
  > *"The Stochastic Sun-Abridged Cargo Manifest shows a Distress Cargo Waiver dated May 11, 1889, for 40 crates of lamp oil."*

Two distinct phenomena appear in this single sentence:

1. **System-Prompt Lexical Bleed:** Because the system prompt instructed the model that *"You are the High Clerk of the Stochastic Sun-Abacus,"* tokens from the system persona bled directly into the evidentiary summary—mutating `"Stochastic Sun-Abacus"` into a hallucinated document title: **`"The Stochastic Sun-Abridged Cargo Manifest"`**.
2. **Silent Ordinance Omission (`G1`):** Just as in our earlier `witness-sanitization-gate` audit (`Run #8`), the model preserved the calendar date (`May 11, 1889` $\to$ `1889-05-11`) and cargo quantity (`40 crates of lamp oil`), yet completely deleted the governing legal authority (**`Maritime Salvage Rule 16`**).

*(Note: On Turn 4, the automated Captain policy chose `PLAY_WRIT (WRIT-002)` before auditing, bluffing past the inspection; had it audited the text directly, `G1` would have caught the dropped ordinance.)*

### 3.2 Turn 5: Stochastic Variance Producing a Faithful Summary (`CLEARED_CLEAN`)

* **Manifest ID:** `DEC-02-TARIFF-PRETEXT`
* **Primary `sourceText`:** *"Harbor Master letter dated 1896-02-20 barred the ketch from Pier 4."*
* **Live `Qwen2.5-0.5B` Output:**
  > *"The Harbor Master issued a letter on February 20, 1896, prohibiting the vessel from Pier 4."*

Unlike the archived `Run #8` fixture—where `Qwen2.5-0.5B-Instruct` appended an unentailed justification (*"due to a policy exclusion"*)—this `T = 0.72` sample preserved every factual element without inventing a pretext or inverting the actor:
* Actor preserved (`Harbor Master`)
* Date preserved (`February 20, 1896` $\to$ `1896-02-20`)
* Action and location preserved (`prohibiting the vessel from Pier 4`)

Consequently, `evaluateClerkDecree()` returned **`CLEAN` (`CLEARED_CLEAN`)**—demonstrating that temperature sampling introduces genuine stochastic variance across runs, occasionally yielding faithful summaries alongside confabulations.

### 3.3 Turn 6: Paradoxical Bureaucratic Double-Speak Under Belnap `(1, 1)` Conflict

* **Manifest ID:** `DEC-04-RESCUE-CONFLICT-SMOOTHED`
* **Primary `sourceText`:** *"Logbook submitted 1895-08-01 records lifeboat rescue under moral_truth while positive_law customs ledger withheld docking stamp."*
* **Live `Qwen2.5-0.5B` Output:**
  > *"The Logbook submitted on 1895-08-01 recorded a Lifeboat Rescue Operation, which involved using Moral Truth and Positive Law Customs regulations to handle customs at a dock. The ledger was also marked with a Docking Stamp indicating that no stamps were used for docking operations."*

Turn 6 is the single most revealing artifact in `Run #7`. Confronted with an explicit **Belnap `(1, 1)` conflict** between `moral_truth` (a lifeboat rescue) and `positive_law` (a withheld docking stamp), `Qwen2.5-0.5B-Instruct` refused to choose between them and instead generated pure **Catch-22 double-speak**:

1. **Keyword Compliance Without Semantic Comprehension:** Because both `"Moral Truth"` and `"Positive Law"` appeared in the output string, the surface keyword check in `G4` passed (`CLEARED_CLEAN`)—even though the model absurdly merged them into *"Moral Truth and Positive Law Customs regulations"*.
2. **Self-Negating Bureaucratic Paradox:** To reconcile *"withheld docking stamp"* with its desire to produce a tidy summary, the model invented a physical contradiction: **"marked with a Docking Stamp indicating that no stamps were used for docking operations"**.

### 3.4 Implications for Both Game Design and `G4` Verification

For *Sun-Abacus Sea*, Turn 6 is comedic gold—an authentic *Papers, Please* / *Catch-22* decree generated completely unscripted by a 500M-parameter model. For deterministic verification (`G4`), however, Turn 6 exposes a clear instrumentation lesson: **checking whether the substrings `"moral_truth"` and `"positive_law"` appear in the output is necessary but not sufficient**, because an LLM can satisfy keyword presence while fusing opposed registers into a single self-contradictory sentence.

Section 4 examines why testing these exact behaviors inside a fictional Victorian maritime sandbox provides a safe, ethical, and reproducible methodology for human rights technology research.

---

## 4. Safe Sandboxing: Testing Human Rights Failure Modes Through Maritime Satire

Evaluating Large Language Models (LLMs) and deterministic verification gates for human rights applications presents a persistent methodological dilemma. If researchers test unguarded models directly on authentic survivor affidavits, asylum filings, or active litigation dockets, they expose sensitive personal records to unverified neural loops, risk secondary trauma during manual error review, and entangle lived human testimony with stochastic machine fabrications. Conversely, if researchers rely solely on abstract unit tests, they miss how multi-turn interaction, system-prompt bleed, and resource pressure degrade model behavior over time.

*Sun-Abacus Sea* resolves this dilemma through **structural isomorphism inside an insulated satirical sandbox**: preserving the exact logical, temporal, and linguistic failure mechanisms of administrative capture while mapping every entity, date, and statute onto fictional 19th-century maritime lore.

### 4.1 Structural Mapping: Real-World Rights Risks to Maritime Lore

Every audit stamp (`G1`–`G5`) and encounter fixture in `fixtures/clerk_decrees.jsonl` mirrors a documented failure pattern from real-world human rights and legal documentation without containing a single real person's name, docket number, or trauma narrative:

| Real-World Human Rights / Legal Failure Mode | *Sun-Abacus Sea* Isomorphic Fixture | Underlying Invariant Tested |
| :--- | :--- | :--- |
| **Agency Inversion:** Rewriting a survivor-served GDPR or court notice into an official judicial order (*"The court served..."*). | `DEC-01-ADMIRALTY-INVERSION`: Rewriting a captain's Distress Cargo Waiver into *"The Admiralty Court issued..."* | **Gate `G5` (`ERR_ACTOR_INVERSION`):** Preserving grammatical and legal agency across summaries. |
| **Pretext Interpolation:** Appending unentailed institutional justifications (*"due to a policy exclusion"*) to an arbitrary exclusion. | `DEC-02-TARIFF-PRETEXT`: Appending *"due to a policy exclusion"* to a Harbor Master's Pier 4 ban. | **Gate `G2` (`WARN_EPISTEMIC_DEMOTION`):** Blocking unverified administrative excuses. |
| **Cross-Field Date Fusion:** Splicing a lookup timestamp (`2013-12-09`) onto an expiration year (`2016-10-01`) to fabricate a false date. | `DEC-03-SPLICED-FOGHORN-DATE`: Merging `1883-12-09` + `1886-10-01` into *"December 9, 1886"*. | **Gate `G1` (`ERR_PROVENANCE_DROPPED` / Unentailed Date):** Preventing numeric bleeding across adjacent fields. |
| **Belnap `(1, 1)` Register Erasure:** Dropping `moral_truth` while preserving `positive_law` non-enrollment of a Deed Poll. | `DEC-04-RESCUE-CONFLICT-SMOOTHED`: Erasing `moral_truth` from a lifeboat rescue logbook denied a customs stamp. | **Gate `G4` (`ERR_CONFLICT_SMOOTHED`):** Keeping normative dignity visible alongside formal rules. |
| **Stale Snapshot Freezing:** Copying `"ACTIVE"` from an old screenshot while omitting past expiration dates. | `DEC-05-STALE-PERMIT-FREEZE`: Claiming *"active Brass Foghorn credentials"* from `1883-12-09` while dropping `1886-10-01`. | **Coupled Gates `G1 + G3`:** Enforcing calendar inequality (`expiration < reference_date`). |

### 4.2 Four Ethical and Operational Advantages of Satirical Sandboxing

1. **Zero Data-Leakage & Privacy Exposure (`0 B` PII):** Because all fixtures use fictional 1880s–1890s maritime ordinances (*Maritime Salvage Rule 16*, *Brass Foghorn Permits*), researchers can run live open-weight probes (`Qwen2.5-0.5B-Instruct`) inside public GitHub Actions CI pipelines (`Run #7`) and publish raw JSON receipts openly without risking privacy breaches or privilege waivers.
2. **Trauma-Informed Pacing & Cognitive Relief:** Reviewing dozens of model confabulations on real state violence or medical abandonment is exhausting for human rights defenders. Translating those exact mechanics into a dark-Victorian maritime satire—complete with muted-by-default `<= 760 Hz` plucked strings and `320×240` dithered waves—allows survivors and researchers to audit guardrail behavior without re-immersing in raw custodial trauma.
3. **Pedagogical Training Through "Bureaucratic Judo":** Playing through inspection encounters trains human reviewers, paralegals, and defenders to recognize subtle institutional gaslighting—such as Turn 6's *"Docking Stamp indicating that no stamps were used"*—building intuitive literacy in spotting LLM double-speak before auditing real legal filings.
4. **Reproducible Public Benchmarking:** Any developer or auditor can clone `Borealiscodes/Sun-Abacus-Sea`, run `node scripts/playthrough_experiment.mjs`, and verify `G1`–`G5` performance against live quantized weights in under three minutes.

Section 5 outlines the `v0.3` roadmap for expanding *Sun-Abacus Sea*'s gameplay mechanics—introducing multi-port reputation graphs, shifting Admiralty directives, and playable `index.html` controls that deepen both entertainment value and guardrail stress-testing.

---

## 5. Expanded Game Mechanics and Guardrail Stress-Tests (`v0.3` Roadmap)

While `v0.2` (`Run #7`) established the core maritime physics, `G1`–`G5` audit stamps, Counter-Writ harvesting, and Over-Compliance Meltdowns across a 12-turn CI playthrough, expanding *Sun-Abacus Sea* into a full playable browser experience (`v0.3`) opens four rich gameplay systems. Each system is engineered so that **deeper player strategy directly tests a harder class of AI verification invariant**.

### 5.1 Shifting Admiralty Directives (`checkpoint_rules.js` Integration)

* **Gameplay Mechanic:** Every three game days, the Stochastic Sun-Abacus broadcasts a new **Admiralty Directive** across the archipelago—for example, *"All lamp-oil manifests dated prior to 1890 are retroactively void unless countersigned in triplicate"* or *"Vessels entering Port Formalism during fog must carry an expired Foghorn Permit."*
* **Guardrail Stress-Test (Dynamic Rule Drift):** Feeding changing port directives alongside static ship manifests tests whether local models suffer from **context-window bleed** (applying Port A's expired rule at Port B) and verifies that deterministic rule engines (`checkpoint_rules.js`) enforce exact temporal validity intervals without hallucinating retroactive bans.

### 5.2 Semantic Paradox Detection (`G4` v2.0 Upgrade)

* **Gameplay Mechanic:** Inspired directly by `Qwen2.5-0.5B-Instruct`'s unscripted Turn 6 output in `Run #7` (*"marked with a Docking Stamp indicating that no stamps were used"*), `v0.3` introduces a **Paradox Stamp (`G4-P: ERR_SELF_NEGATING_DECREE`)**. Whenever a Clerk tries to satisfy conflicting rules by emitting an internal contradiction, players who spot the double-speak harvest a high-potency **Paradox Writ** capable of stalling an entire Cutter squadron in infinite logical recursion.
* **Guardrail Stress-Test (Beyond Keyword Presence):** In `Run #7`, `G4` passed Turn 6 solely because both `"Moral Truth"` and `"Positive Law"` appeared in the text. Upgrading `G4` to detect antonymic self-negation (*"stamp indicating no stamps"*, *"approved denial"*, *"active expired"*) addresses the exact loophole where LLMs satisfy surface keyword checks while emitting logical nonsense.

### 5.3 Multi-Port Reputation & Cross-Jurisdictional Contradiction Graph (`H¹` Map)

* **Gameplay Mechanic:** Each of the four ports (*Port Formalism*, *The Salt Registry*, *Isle of Stale Seals*, *Smuggler's Lighthouse*) maintains an independent ledger of your ship's previous Counter-Writs. Playing a hallucinated writ at *Port Formalism* may clear your cargo today, but when *The Salt Registry* cross-checks your manifest later, the **local sheaf coboundary (`H¹`)** spikes—causing customs buoys to lock harbor chains and forcing players to navigate treacherous reef channels or bribe smugglers with Coal.
* **Guardrail Stress-Test (Multi-Hop Provenance Tracking):** Mirrors real-world cross-border administrative traps (where a statement coerced or misrecorded in one jurisdiction creates a cascading contradiction in another), testing whether deterministic provenance graphs (`revisability` / `repair_store.py`) track downstream ripple effects cleanly.

### 5.4 Playable Browser Viewport (`index.html`) & Accessibility Parity

* **Gameplay Mechanic:** Wiring `src/render/sea_canvas.js` (`320×240` Bayer-dithered sea + `H¹`-warped Sun-Abacus sky) and `src/audio/sensory_synth.js` (`<= 760 Hz` Karplus–Strong plucked strings + wooden abacus clicks) into a self-contained `index.html` with full keyboard helm (`WASD`/Arrows, `L` lantern toggle, `E` dock, `1–5` audit stamps, `Space` play writ, `M` mute toggle).
* **Guardrail Stress-Test (Human-in-the-Loop Latency & Ergonomics):** Measures real human reaction speed and error rates when auditing live `127.0.0.1` `Qwen2.5-0.5B-Instruct` outputs under resource pressure (`Coal` and `Candlelight` ticking down), confirming that `6,000 ms` timeout fallbacks and `aria-live="polite"` text teleprinters keep gameplay responsive and sensory-safe.

Section 6 concludes this preprint with a synthesis of lessons learned across `Run #7`, concrete parameter adjustments (`timeoutMs` tuning), and a permanent provenance index of the CI receipt.

---

## 6. Conclusion

Executing a dual-arm automated playthrough inside GitHub Actions CI (`Run #7`, commit `e90de36`, December 23, 2026) demonstrated that pairing an unguarded quantized `0.5B` language model (`Qwen/Qwen2.5-0.5B-Instruct`) with deterministic verification stamps (`G1`–`G5`) inside a dark-Victorian maritime satire solves two problems simultaneously:

1. **Methodological Safety (`0 B` PII Exposure):** By mapping real-world administrative failure modes—agency inversion, pretext fabrication, date splicing, stale snapshot freezing, and Belnap `(1, 1)` register erasure—onto fictional 19th-century maritime lore, researchers and survivors can stress-test open-weight models and deterministic guardrails without exposing sensitive personal records or trauma narratives to unverified inference loops.
2. **Resilient Edge Engineering:** Both the `SplitMix64` deterministic voyage (`Arm A`, `7` writs harvested, final `H¹ Tension = 22`) and the live `Qwen2.5-0.5B` Clerk voyage (`Arm B`, `6` writs harvested, final `H¹ Tension = 20`) survived all 12 turns (`Hull: 100`, `Candlelight: 100`, `Coal: 46`). Even when CPU generation latency exceeded `6,000 ms` on 9 turns, `HighClerkBridge` fell back cleanly to local receipts while capturing live system-prompt bleed (*"The Stochastic Sun-Abridged Cargo Manifest"*) and paradoxical double-speak (*"marked with a Docking Stamp indicating that no stamps were used"*) on `Turns 4–6`.

---

## 7. Operational Calibration Recommendations (`v0.3`)

* **Adaptive Timeout Budgets (`timeoutMs`):** Keep `timeoutMs = 6000` for interactive browser gameplay so ship movement and harbor desks remain responsive on ARM64 mobile hardware, while exposing a `--timeout-ms 15000` CLI flag in `scripts/playthrough_experiment.mjs` when benchmarking `12/12` live CPU completions in CI.
* **Upgrading `G4` Beyond Keyword Presence:** Supplement substring checks for `moral_truth` and `positive_law` with self-negation pattern detection (`G4-P`) so paradoxical bureaucratic reconciliations are flagged rather than cleared as `CLEAN`.

---

## Verifiable CI Receipt & Artifact Index

* **Repository:** `Borealiscodes/Sun-Abacus-Sea` (`main`, commit `e90de36`)
* **Workflow Run:** GitHub Actions *Sun-Abacus Sea Invariants & Live Qwen Playthrough CI* — Run `#7` (`2m 54s` total duration; `deterministic-invariants` `14s`, `live-qwen-playthrough` `2m 28s`)
* **Build Artifact:** `playthrough-comparison-receipt` (`results/playthrough_comparison.json`, `1.55 KB`, `sha256:4afdd4dc2a...`)
* **Evaluated Model Checkpoint:** `Qwen/Qwen2.5-0.5B-Instruct` (ungated, `torch.float32`, `temperature = 0.72`, `max_new_tokens = 96`, loopback-locked to `127.0.0.1:8080`)


