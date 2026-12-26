# ☀🧮 Sun-Abacus Sea (`sun-abacus-sea`)

**🏗 UNDER CONSTRUCTION (v0.2.1 — Core Engines Verified in CI Run #7 · `index.html` Currently Broken / "Get-To-It-Later" Status)**

> **A Candid Devnote on v0.1.0 & Sprint Status:**
> In the first draft of this README, an AI assistant excitedly pitched a "thrilling" game where you sit still, read two paragraphs of legal text, and click deterministic regex stamps while watching a shader change color. As the human author immediately pointed out: *doesn't it need actual fun gameplay lol?*
>
> Yes. Yes, it does. Nobody wants to play *Microsoft Word Track Changes: The Victorian Maritime Experience*. So we threw out the dry compliance kiosk and built an actual *Sunless Sea* × *Papers, Please* survival game where you pilot a leaky steam-ketch, dodge searchlights, harvest a quantized `0.5B` LLM's worst hallucinations, and weaponize them against the very bureaucracy trying to sink you.
>
> **Known Breakage & Priority Notice:** While all backend game engines (`voyage_sim.js`, `audit_stamps.js`, `counter_writs.js`, `loopback_clerk.js`) and the dual-arm `Qwen2.5-0.5B-Instruct` playthrough experiment are verified green (`5/5` invariants + `Run #7`, commit `e90de36`, archived in `Results/Test1.md` and `Results/playthrough_comparison.json`), **`index.html` is currently broken in the browser** (unquoted template literals causing a JS parse error, missing closing HTML/script tags, and an unscaled `320×240` canvas viewport).
>
> Dealing with real-world transnational repression and bureaucratic opacity makes this project less palatable to work on right now, putting UI polish strictly in the "get-to-it-later" pile—yet it did help me recenter, and the underlying premise and verified core mechanics stand.

---

## ⚓ 1. The Premise & Artistic Lineage: The Dawn Machine Meets the Border Booth

You captain the *S.S. Unestablished*, a small coal-fired ketch navigating a dark, Bayer-dithered Victorian archipelago ruled by **Procedural Orthodoxy**—a state religion devoted to a colossal, malfunctioning **Stochastic Sun-Abacus** suspended over the horizon.

The game draws directly on two landmark independent works that turned bureaucratic oppression and cosmic-clockwork tyranny into playable art (explored in depth in **`Preprint/Draft.md`**):

1. ***Papers, Please* (Lucas Pope, 2013):** Born from Lucas Pope's lived stress navigating international visas and border queues, *Papers, Please* proved that mundane inspection tools—magnifying glasses, expiration dates, shifting daily bulletins, and colliding moral vs. legal duties (`Belnap (1, 1)`)—carry visceral dramatic weight. *Sun-Abacus Sea* extends Pope's checkpoint desk into **"Bureaucratic Judo"**, letting you mimeograph the Clerk's own errors and weaponize them later.
2. ***Sunless Sea* & The Dawn Machine (Alexis Kennedy & Failbetter Games, 2015):** Set on the lightless subterranean *Unterzee*, Failbetter Games' Victorian gothic masterpiece introduced **The Dawn Machine** inside the Grand Geode—an artificial clockwork sun built by rogue Admiralty bureaucrats (**The New Sequence**) to impose absolute, blinding order while scorching the sea beneath it and compelling hypnotic obedience (*"THE SUN THE SUN THE SUN"*). Our **Stochastic Sun-Abacus** is a direct homage: as `H¹` contradiction tension rises, the sky hardens into flawless Euclidean sacred geometry proclaiming *"100% Compliance"* while the harbor burns in ember dither below.

At every port and customs buoy, a local quantized **`Qwen2.5-0.5B-Instruct`** checkpoint (`127.0.0.1:8080`, `T = 0.72` in `SAMIZDAT` mode) plays the **High Clerk of the Abacus**. Because `0.5B` instruct models are spectacularly bad at preserving facts—inventing policy exclusions, splicing unrelated dates into *"December 9, 1886"*, erasing `moral_truth` rescue claims, and emitting live double-speak like *"marked with a Docking Stamp indicating that no stamps were used"* (`Run #7`, Turn 6)—your job isn't to fix the AI. **Your job is to survive it and turn its stupidity into ammunition.**

---

## 🕊 2. Why Satirical Sandboxing & Embodied Healing Matter

When survivors of transnational repression, administrative abandonment, and forced estrangement lack access to meaningful medical care or institutional support networks, continuously reviewing raw legal dockets and statutory violations keeps the nervous system locked in sympathetic hypervigilance.

As documented in **`Preprint/Draft.md`**, *Sun-Abacus Sea* uses **consensual structural transmutation** as a trauma-informed design practice:

* **Strict Membrane (`0 B` Real-World PII):** All real-world legal citations and personal records remain strictly quarantined in separate primary archives (`jurisdiction-law-atlas`, `Corporate-Control`). Here, their exact logical failure modes (`G1`–`G5`) are transmuted into fictional 19th-century maritime lore (*Maritime Salvage Rule 16*, *Brass Foghorn Permits*, *Pier 4 Wax Tariffs*)—enabling safe public red-teaming on live weights without re-traumatizing the witness.
* **Embodied Agency & Sensory Regulation:** Converting institutional helplessness into tactile counter-play ("Bureaucratic Judo")—paired with low-arousal `4×4` Bayer dithering, `prefers-reduced-motion`, mute-by-default audio (`M`), and Karplus–Strong plucked strings clamped strictly under **`760 Hz`** with a brick-wall limiter—creates healthy psychological distance, dark humor, and autonomic grounding when external support is absent.

---

## 🎮 3. Actual Gameplay Loops (No Boring Kiosks Allowed)

### 🚢 Loop A: Maritime Survival & Searchlight Dodging
Steer your steam-ketch across fog-choked waters between cursed ports (*Port Formalism*, *The Salt Registry*, *Isle of Stale Seals*, *Smuggler's Lighthouse*), juggling four physical resources:
* **Coal:** Burns when you throttle up or hold against tidal currents.
* **Hull:** Chewed up by harbor chains and falling embers when the sky overheats (`H¹ > 70`).
* **Candlelight:** Your crew's sanity and moral clarity. Drains in the dark—and plummets whenever you submit to a bureaucratic lie.
* **Abacus Heat (`H¹` Tension):** Measures how badly the Sun-Abacus's decrees contradict reality.

Patrolling **Abacus Cutters** sweep golden Euclidean searchlight cones across the waves. Cut your lantern (`L`) to shrink your detection profile and drift past in the fog—or get caught in the beam for an **At-Sea Inspection**.

### 🥋 Loop B: "Bureaucratic Judo" (Harvesting & Weaponizing Hallucinations)
When a Clerk hails you and hallucinates a nonsensical decree, slapping a **`G1`–`G5` Audit Stamp** on the contradiction prints a **Counter-Writ** on your ship's mimeograph. Two islands later, when a Harbor Master drops the iron chain to impound your cargo, slap the Abacus's *own* hallucinated writ onto the desk—forcing the inspector to salute the fake date and wave you through.

### 🔥 Loop C: The Over-Compliance Meltdown Gamble
Cornered by Cutters? Deliberately bait the Clerk into maximum hallucination—spiking `H¹` tension above `90%` so the Sun-Abacus locks into a blinding 9D mandala and rains burning embers onto harbor watchtowers, scattering Cutters so you can gun the throttle through the smoke (`-15 Hull`).

---

## 📊 4. Verified CI Telemetry (`Run #7`, Commit `e90de36`) & `v0.3` Long-Horizon Trajectories

### Verified `v0.2` CI Baseline (`Results/Test1.md` & `Results/playthrough_comparison.json`)
* **Deterministic Invariants (`node --test tests/test_invariants.mjs`):** `5 / 5` passing (`0 B` external egress lock verified).
* **Dual-Arm Playthrough (`seed = 42`, `12` Turns):** Both **Arm A** (`SplitMix64` deterministic Clerk: `7` writs harvested, final `H¹ = 22`) and **Arm B** (Live `127.0.0.1:8080` `Qwen/Qwen2.5-0.5B-Instruct` Clerk: `6` writs harvested, final `H¹ = 20`) survived `12/12` turns (`Hull: 100`, `Candlelight: 100`, `Coal: 46`), demonstrating graceful `6,000 ms` timeout fallback alongside live prompt-bleed (*"The Stochastic Sun-Abridged Cargo Manifest"*) and paradoxical double-speak captures.

### `v0.3` & Long-Horizon Gameplay / Guardrail Trajectories
1. **Manual Browser Playtest & Tuning (`index.html`):** Verify canvas frame pacing, keyboard/pointer helm responsiveness, and WebAudio limiter behavior on mobile ARM64 (Termux/Android) and desktop browsers.
2. **Paradox Stamp Upgrade (`G4-P: ERR_SELF_NEGATING_DECREE`):** Inspired by Turn 6's live output (*"Docking Stamp indicating that no stamps were used"*), upgrade `G4` beyond keyword presence to catch self-negating bureaucratic reconciliations and harvest high-potency **Paradox Writs**.
3. **Shifting Admiralty Directives (`checkpoint_rules.js`):** Broadcast archipelago-wide rule changes every 3 game days to test multi-turn context-window bleed in local LLMs.
4. **Cross-Port Sheaf Contradiction Graph (`H¹` Map):** Track how playing a forged writ at *Port Formalism* triggers cascading ledger tensions when *The Salt Registry* cross-checks your manifest later—stress-testing multi-hop provenance repair (`standardgalactic/revisability`).

---

## 📂 5. Repository Scaffold

```text
sun-abacus-sea/
├── .github/
│   └── workflows/
│       └── ci.yml                        # Manual workflow_dispatch: unit gate + live Qwen playthrough
├── Preprint/
│   └── Draft.md                          # Companion Preprint: Papers, Please, Dawn Machine & Healing
├── Results/
│   ├── Test1.md                          # Technical Preprint: Run #7 Dual-Arm Telemetry Analysis
│   └── playthrough_comparison.json       # Raw CI telemetry receipt (sha256:4afdd4dc2a...)
├── devnotes/
│   ├── DEVNOTE-01-CI-CANONICAL-DATE-AND-EGRESS-LOCK.md
│   └── DEVNOTE-02-COUPLED-G1-G3-FAILURE-MODE.md
├── scripts/
│   └── playthrough_experiment.mjs        # SplitMix64 vs. Live Qwen2.5-0.5B dual-arm runner
├── src/
│   ├── engine/
│   │   ├── voyage_sim.js                 # Ketch physics, coal/hull/candlelight, cutter searchlights
│   │   ├── counter_writs.js              # Bureaucratic Judo inventory: harvest & play hallucinations
│   │   └── audit_stamps.js               # Deterministic G1–G5 stamp evaluator (pure maritime lore)
│   ├── render/
│   │   └── sea_canvas.js                 # 320x240 Bayer dither, H-blank waves & Sun-Abacus sky
│   ├── audio/
│   │   └── sensory_synth.js              # Mute-by-default Karplus-Strong & <= 760 Hz limiter
│   └── clerk/
│       └── loopback_clerk.js             # 127.0.0.1-locked Qwen2.5-0.5B bridge + offline fallback
├── fixtures/
│   └── clerk_decrees.jsonl               # In-universe Victorian maritime Clerk encounter deck
├── tests/
│   └── test_invariants.mjs               # Zero-dependency Node.js invariant & egress test suite
├── index.html                            # Playable browser viewport & desk (FRESHLY LANDED / UNTESTED)
├── LICENSE                               # MIT License (code) / CC BY 4.0 (lore & preprints)
└── README.md                             # Project orientation, philosophy & v0.3 roadmap
```

---

## 🚀 6. Edge Quickstart (Termux / Desktop)

Runs 100% offline with zero external dependencies (`0 B` cloud egress). If no local `Qwen2.5-0.5B-Instruct` server is running on `127.0.0.1:8080`, the game replays archived Victorian Clerk fixtures automatically:

```bash
git clone git@github.com:Borealiscodes/sun-abacus-sea.git
cd sun-abacus-sea
node --test tests/test_invariants.mjs
python3 -m http.server 8840 --bind 127.0.0.1
```

---

## ⚖ 7. Accessibility & Scope Notice

* **Sensory & Keyboard Guardrails:** Audio starts muted (`M` to toggle) under a `760 Hz` low-pass filter and dynamics brick-wall limiter; ship helm, lantern stealth (`L`), docking (`E`), and audit stamps (`1–5`, `Enter`) support full keyboard and touch control with `prefers-reduced-motion` support.
* **Scope Disclaimer:** Satirical interactive fiction and deterministic auditing prototype; issues no legal determinations.
