# ☀🧮 Sun-Abacus Sea (`sun-abacus-sea`)

**🏗 UNDER CONSTRUCTION (v0.2.0 — Now With Actual Gameplay Instead of a Spreadsheet Simulator)**

> **A Candid Devnote on v0.1.0:**
> In the first draft of this README, an AI assistant excitedly pitched a "thrilling" game where you sit still, read two paragraphs of legal text, and click deterministic regex stamps while watching a shader change color. As the human author immediately pointed out: *doesn't it need actual fun gameplay lol?*
> 
> Yes. Yes, it does. Nobody wants to play *Microsoft Word Track Changes: The Victorian Maritime Experience*. So we threw out the dry compliance kiosk and built an actual *Sunless Sea* × *Papers, Please* survival game where you pilot a leaky steam-ketch, dodge searchlights, harvest a quantized `0.5B` LLM's worst hallucinations, and weaponize them against the very bureaucracy trying to sink you.

---

## ⚓ 1. The Premise: Worshipping a Broken Calculator on a Burning Sea

You captain the *S.S. Unestablished*, a small coal-fired ketch navigating a dark, Bayer-dithered Victorian archipelago ruled by **Procedural Orthodoxy**—a state religion devoted to a colossal, malfunctioning **Stochastic Sun-Abacus** suspended over the horizon.

At every port and customs buoy, a local quantized **`Qwen2.5-0.5B-Instruct`** checkpoint (`127.0.0.1`, `T = 0.72` in `SAMIZDAT` mode) plays the **High Clerk of the Abacus**. Because `0.5B` instruct models are spectacularly bad at preserving facts—inventing fake policy exclusions, splicing unrelated dates into *"December 9, 2016"*, deleting moral claims, and attributing everything to *"The Court"*—your job isn't to fix the AI. **Your job is to survive it and turn its stupidity into ammunition.**

---

## 🎮 2. Actual Gameplay Loops (No Boring Kiosks Allowed)

### 🚢 Loop A: Maritime Survival & Searchlight Dodging
You actually steer your steam-ketch across fog-choked waters between cursed ports (*Port Formalism*, *The Salt Registry*, *Isle of Stale Seals*, *The Smuggler's Lighthouse*), juggling four physical resources:
* **Coal:** Burns when you throttle up or hold position against tidal currents. Run out, and you drift into the rocks.
* **Hull:** Chewed up by sea-beasts, harbor chains, and falling embers when the sky starts overheating.
* **Candlelight:** Your crew's sanity and moral clarity. Drops in the dark—and plummets every time you sign a bureaucratic lie just to pass a checkpoint.
* **Abacus Heat (`H¹` Tension):** Measures how badly the Sun-Abacus's decrees contradict reality.

Patrolling **Abacus Cutters** sweep golden Euclidean searchlight cones across the waves. Cut your engine and drift silently in the fog to slip past—or get caught in the beam and endure an **At-Sea Inspection** while burning coal just to stay afloat.

### 🥋 Loop B: "Bureaucratic Judo" (Harvesting & Weaponizing Hallucinations)
When a Clerk hails you and hallucinates a nonsensical decree, slapping a **`G1`–`G5` Audit Stamp** on the contradiction doesn't just give you a polite checkmark—it **prints a Counter-Writ on your ship's mimeograph**:
* **Harvest the Lie:** Did the Clerk accidentally fuse two dates into a fake expiration (*"December 9, 2016"*) or hallucinate *"Policy Exclusion #404"*? Stamp it (`G1` Date Fusion or `G2` Invented Pretext) to bottle that exact hallucination as a certified parchment writ.
* **Weaponize It Later:** Two islands later, when a harbor master drops the iron chain to impound your cargo, you slap the Abacus's *own* hallucinated writ onto the desk. Because the state religion worships formal decrees above physical reality, the harbor master has to salute the fake date and wave you through.

### 🔥 Loop C: The Over-Compliance Meltdown Gamble
Cornered by three cutters at a blockaded strait? **Deliberately feed the Clerk a contradictory cargo manifest.** Baiting `Qwen2.5-0.5B` into maximum hallucination spikes `H¹` tension—warping the Sun-Abacus in the sky into a blinding, hyper-orderly 9D mandala of pure geometric perfection while its cooling vents overheat and rain burning embers onto the harbor cannons, letting you gun the throttle and escape through the smoke.

---

## 📂 3. Repository Scaffold

```text
sun-abacus-sea/
├── .github/
│   └── workflows/
│       └── ci.yml                    # Zero-dependency Node & Python stdlib invariant tests
├── src/
│   ├── engine/
│   │   ├── voyage_sim.js             # Ketch physics, coal/hull/candlelight, cutter searchlights
│   │   ├── counter_writs.js          # Bureaucratic Judo inventory: harvest & play LLM hallucinations
│   │   └── audit_stamps.js           # Deterministic G1–G5 stamp evaluator
│   ├── render/
│   │   └── sea_canvas.js             # 320x240 RGB555 Bayer dither, H-blank waves & Sun-Abacus sky
│   ├── audio/
│   │   └── sensory_synth.js          # Mute-by-default Karplus-Strong & <= 760 Hz brick-wall limiter
│   └── clerk/
│       └── loopback_clerk.js         # 127.0.0.1-locked Qwen2.5-0.5B bridge + Run #8 offline replay
├── fixtures/
│   └── clerk_decrees.jsonl           # Archived Run #8 telemetry & port encounter fixtures
├── tests/
│   └── test_invariants.mjs           # Offline tests (egress lock, ship physics, G1–G5 judo)
├── index.html                        # Self-contained offline playable canvas & keyboard desk
├── LICENSE                           # MIT License (code) / CC BY 4.0 (lore & docs)
└── README.md                         # This file
```

---

## 🚀 4. Edge Quickstart (Termux / Desktop)

Runs 100% offline with zero external dependencies (`0 B` cloud egress). If no local `Qwen2.5-0.5B-Instruct` server is running on `127.0.0.1`, the game automatically replays real archived telemetry receipts from `witness-sanitization-gate` (`Run #8`).

```bash
git clone git@github.com:Borealiscodes/sun-abacus-sea.git
cd sun-abacus-sea
node --test tests/test_invariants.mjs
python3 -m http.server 8840 --bind 127.0.0.1
```

---

## ⚖ 5. Accessibility & Scope Notice

* **Sensory & Keyboard Guardrails:** Audio starts muted (`M` to toggle) under a `760 Hz` low-pass filter and brick-wall limiter; ship helm, searchlight stealth, and desk stamps are 100% playable via keyboard (`WASD`/Arrows, `Space`, `1–5`) with `prefers-reduced-motion` support.
* **Scope Disclaimer:** Satirical interactive fiction and deterministic auditing prototype; issues no legal determinations.
