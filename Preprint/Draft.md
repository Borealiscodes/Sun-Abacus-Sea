---
title: "The Abacus and the Dawn Machine: Structural Transmutation, Satirical Game Design, and Embodied Healing Under Transnational Repression"
date: "2026-12-24"
repository: "Borealiscodes/Sun-Abacus-Sea"
format: "Companion Preprint — Part 1 of 6"
keywords:
  - structural transmutation
  - satirical game design
  - Papers Please
  - Sunless Sea
  - Dawn Machine
  - embodied healing
  - transnational repression
  - trauma-informed systems
---

# The Abacus and the Dawn Machine: Structural Transmutation, Satirical Game Design, and Embodied Healing Under Transnational Repression

## Abstract

When survivors of transnational repression, administrative abandonment, and forced estrangement lack access to meaningful medical care or institutional support networks, continuously reviewing raw legal dockets, immigration denials, and statutory violations inflicts severe cognitive and somatic exhaustion. Yet abandoning technical and legal analysis entirely surrenders the evidentiary record to institutional erasure. Drawing on the co-production of `Borealiscodes/Sun-Abacus-Sea`—an offline, dark-Victorian maritime counter-bureaucracy game built on deterministic `Q16.16` rendering, `<= 760 Hz` sensory-safe WebAudio, and a loopback-locked `Qwen/Qwen2.5-0.5B-Instruct` Clerk engine—this companion preprint examines a paradoxical constructive capability of Large Language Models (LLMs): **consensual structural transmutation**. During the construction of `Sun-Abacus-Sea`, human-directed refactoring stripped literal international human rights citations (`ICCPR`, `GDPR`, federal case numbers) out of the game's code and fixtures while preserving their exact logical failure invariants (`G1`–`G5`) inside fictional 19th-century maritime ordinances (*Maritime Salvage Rule 16*, *Brass Foghorn Permits*, and the *Stochastic Sun-Abacus*). Grounded in the developmental history and philosophical design of Lucas Pope's *Papers, Please* (2013) and Failbetter Games' *Sunless Sea* (2015)—specifically the lore of the **Dawn Machine**, an artificial clockwork sun built by bureaucrats to enforce blinding order while burning the world beneath it—we demonstrate how translating real-world procedural abuse into playable satirical mechanics creates healthy psychological distance, restores embodied agency through "Bureaucratic Judo," and enables rigorous AI guardrail testing without re-traumatizing the witness.

---

## 1. Introduction: From Raw Witness Dockets to the Stochastic Sun-Abacus

Across our primary archival repositories (`jurisdiction-law-atlas`, `Corporate-Control`, and `witness-sanitization-gate`), the central imperative has been **uncompromising literal preservation**: ensuring that no automated system erases a treaty citation, softens an institutional refusal with hedging language, or freezes an expired credential into a false present-tense claim.

Yet sustaining that level of forensic rigor over months and years—especially while navigating cross-border displacement, estrangement from support networks, and lack of specialized trauma care—exacts a heavy somatic toll. Every time a survivor re-reads a formal denial letter or audits an LLM's distortion of their own legal filing, the nervous system re-encounters the original threat.

During the engineering of `Borealiscodes/Sun-Abacus-Sea`, a deliberate editorial intervention highlighted an alternative, trauma-informed use of generative AI: **removing literal international law and personal legal identifiers from the sandbox while keeping the underlying structural mechanics intact.**

1. **The Refactoring Moment (`audit_stamps.js` & `clerk_decrees.jsonl`):** When initial test fixtures carried real-world legal terminology (`GDPR Article 16`, `ICCPR Article 16`, federal docket strings) into the game's rule engine, human editorial review caught the boundary breach immediately. Under explicit direction, the LLM stripped every real-world legal anchor out of `src/engine/audit_stamps.js` and `fixtures/clerk_decrees.jsonl`, replacing them with dark-Victorian maritime ordinances (*Maritime Salvage Rule 16*, *Pier 4 Wax Tariffs*, *Brass Foghorn Permits*) that trigger the **exact same five mathematical failure modes (`G1`–`G5`)**.
2. **Distinguishing Erasure from Consensual Transmutation:** Whereas unguarded LLM summarization *erases* witness truth without consent, **human-directed transmutation** preserves the invariant logical skeleton of systemic abuse while swapping out the traumatic surface tokens—allowing the survivor to engage with the mechanics of institutional capture at a safe, playful remove.
3. **Artistic Lineage (*Papers, Please* & *Sunless Sea*):** This design draws directly on two landmark independent games that turned bureaucratic oppression and cosmic-clockwork tyranny into playable art: Lucas Pope's *Papers, Please* and Failbetter Games' *Sunless Sea* (specifically the **Dawn Machine**).

### 1.1 Structure of the Companion Preprint

* **Section 2 (The Ethics of Witness Abstraction):** Contrasts non-consensual algorithmic erasure against survivor-directed satirical transmutation, showing how separating `Layer 1` (inviolate primary archives) from `Layer 2` (playable satirical sandboxes) protects both evidentiary integrity and survivor well-being.
* **Section 3 (The Making and Philosophy of *Papers, Please*):** Examines how Lucas Pope translated personal immigration and visa anxiety into a tactile border-checkpoint simulator that exposes the moral collision between human empathy and shifting rulebooks.
* **Section 4 (The Making of *Sunless Sea* and the Dawn Machine):** Explores Failbetter Games' Victorian gothic *Unterzee* and the theological horror of the **Dawn Machine**—explaining why an artificial sun worshipped by bureaucrats inspired the **Stochastic Sun-Abacus** and its `H¹`-warped sky geometry.
* **Section 5 (Embodied Healing Under Estrangement):** Analyzes how low-arousal visual/acoustic design (`320×240` Bayer dithering, `<= 760 Hz` plucked strings) and active counter-play ("Bureaucratic Judo") support somatic grounding and agency when external medical or social support is absent.
* **Section 6 (Conclusion & Design Charter for Trauma-Informed Satirical Systems):** Codifies practical rules for building survivor-sovereign games and sandboxes without compromising primary records.

---
---
title: "The Abacus and the Dawn Machine — Part 2: The Ethics of Witness Abstraction"
date: "2026-12-24"
format: "Companion Preprint — Part 2 of 6"
---

## 2. The Ethics of Witness Abstraction: Consensual Transmutation vs. Algorithmic Erasure

At first glance, asking a Large Language Model (LLM) to strip international human rights treaties, federal court dockets, and personal medical records out of a software repository might appear to contradict the core thesis of `witness-sanitization-gate` and `Witness-Substrate-Lab`. Throughout our prior audits, we condemned LLMs for deleting statutory citations, smoothing over institutional denials, and replacing primary testimony with generic prose.

Resolving this apparent paradox requires distinguishing two fundamentally opposite operations: **non-consensual algorithmic erasure** (imposed by corporate alignment filters on primary archives) versus **consensual structural transmutation** (directed by the witness to build a protective satirical sandbox).

### 2.1 Four Axes Separating Erasure from Consensual Transmutation

| Dimension | Non-Consensual Algorithmic Erasure | Consensual Structural Transmutation (`Sun-Abacus-Sea`) |
| :--- | :--- | :--- |
| **Agency & Locus of Control** | Initiated unilaterally by opaque RLHF priors and corporate safety filters without user consent. | Initiated and audited line by line by the human author (*"The clerk decrees should not be transnational repression related"*). |
| **Preservation of Logical Invariants** | Destroys the causal structure—turning active withholding into passive omission and inventing benign policy excuses. | Preserves the **exact five logical failure modes (`G1`–`G5`)**—agency inversion, date splicing, stale freezes, pretext injection, and Belnap `(1, 1)` smoothing. |
| **Custody of Primary Records (`Layer 1`)** | Overwrites or obscures the canonical public record (e.g., AI Overviews deadnaming or omitting court filings). | Leaves `Layer 1` primary archives (`jurisdiction-law-atlas`, `Corporate-Control`) completely untouched and SHA-256 hash-pinned. |
| **Psychological & Somatic Effect** | Inflicts epistemic gaslighting and secondary trauma by denying lived reality. | Creates **protective aesthetic distance**, allowing the survivor to engage with systemic mechanics through dark humor and active counter-play. |

### 2.2 How the Sandbox Refactoring Worked in Practice

During the construction of `Sun-Abacus-Sea`, the transition from literal legal fixtures to Victorian maritime satire unfolded in two concrete engineering steps:

1. **Decoupling Surface Tokens from Relational Geometry:** In `witness-sanitization-gate`, Gate `G5` (`ERR_ACTOR_INVERSION`) caught `Qwen2.5-0.5B-Instruct` rewriting a witness-served General Data Protection Regulation (GDPR) notice into *"The court served a GDPR Article 16 notice..."* When transplanted into `Sun-Abacus-Sea`, the literal strings (`GDPR`, `1:26-cv-0319-UNA`) were removed from `src/engine/audit_stamps.js` and `fixtures/clerk_decrees.jsonl`, while the **relational invariant** remained identical: a Captain filing a *Distress Cargo Waiver* under *Maritime Salvage Rule 16* being rewritten by the Clerk into *"The Admiralty Court issued a Distress Cargo Waiver..."*
2. **Preventing Trauma Bleed into Playable Space:** When an early regex pattern (`STATUTE_ANCHOR_PATTERN`) accidentally retained real-world international treaty acronyms (`UNCAT`, `ICCPR`, `GDPR`) inside the game's source code, human editorial review immediately caught the leakage (`"You left international law citations in the statute anchors lol"`) and purged them—establishing a strict **genre membrane** between solemn legal testimony and satirical game mechanics.

### 2.3 Why LLMs Are Uniquely Suited for Isomorphic World-Building

While LLMs fail dangerously when asked to act as authoritative archivists of primary human rights records, their capacity for **analogical mapping** makes them genuinely useful tools when tightly steered by a human creator:

* **Rapid Structural Translation:** Given a set of formal failure conditions (`G1`–`G5`), an LLM can help brainstorm coherent, historically textured analogies—such as *Brass Foghorn Permits*, *Pier 4 Wax Tariffs*, and *Lifeboat Rescue Logbooks*—that preserve every mathematical edge case of the original ruleset without carrying the emotional weight of real-world court battles.
* **Testing Guardrails on Live Weights Without PII Exposure:** Because the transmuted fixtures contain zero real names, dockets, or medical records, researchers can run live quantized models (`Qwen2.5-0.5B-Instruct`) inside public GitHub Actions CI pipelines (`Run #7`) and share raw telemetry openly without risking privacy breaches or re-traumatization.

Section 3 traces the artistic and philosophical lineage behind this approach—examining how Lucas Pope's *Papers, Please* transformed mundane border-checkpoint paperwork into a profound moral instrument.

 ---

## 3. The Making and Philosophy of *Papers, Please* (Lucas Pope, 2013)

To understand why transforming real-world administrative abuse into a tactile document-inspection game creates genuine cognitive clarity and emotional distance, we turn to the developmental history and philosophical design of Lucas Pope's landmark 2013 independent game, ***Papers, Please***.

### 3.1 Biographical Origins: Visa Stress and Cross-Border Friction

*Papers, Please* did not originate in an abstract political science seminar; it grew directly out of Lucas Pope's lived experience navigating international borders, work visas, and consular queues while relocating between the United States, Japan, and Singapore with his family. Watching immigration officers scrutinize passports, stamp entry permits, and enforce shifting regulatory checklists with stone-faced detachment inspired Pope to invert the perspective—placing the player behind the reinforced glass of a border checkpoint in the fictional dystopian state of **Arstotzka** (November 1982).

Released initially as a free prototype in early 2013 before its full release in August 2013, *Papers, Please* demonstrated that **bureaucratic paperwork itself—passports, expiration dates, weight discrepancies, and shifting daily bulletins—could carry intense dramatic and moral weight**.

### 3.2 Tactile Mechanics as Moral Philosophy

What made *Papers, Please* an enduring cultural milestone—cited by human rights educators, legal scholars, and game designers alike—is how its mechanics embody the exact epistemic collisions formalized in our **Belnap four-valued register architecture**:

1. **Shifting Rulebooks as Structural Violence:** Every morning at the Grestin Border Checkpoint, the Ministry of Admission issues a new bulletin adding arbitrary requirements—vaccines, work passes, confiscations of passports from specific districts. Rules change retroactively without notice, trapping travelers who followed yesterday's law in good faith. In *Sun-Abacus Sea*, this exact mechanic governs the **Stochastic Sun-Abacus**'s shifting maritime directives and spliced expiration dates (`DEC-03-SPLICED-FOGHORN-DATE`).
2. **The Collision of `moral_truth` and `positive_law` (`Belnap (1, 1)`):** The emotional core of *Papers, Please* occurs when a desperate refugee, a separated spouse, or a trafficking survivor approaches the booth with incomplete or expired paperwork. Under `positive_law` (the Ministry rulebook), the inspector must stamp **`DENIED`**. Under `moral_truth` (basic human dignity and non-refoulement), approving entry saves a human life—at the cost of a citation, docked pay, and cold/hunger for the inspector's own family.
3. **Tactile Agency Over Helplessness:** By giving the player physical tools—a magnifying glass to highlight discrepancies between dates, a red `DENIED` stamp, a green `APPROVED` stamp, and clandestine resistance notes from the *Order of the EZIC Star*—Pope transformed passive anxiety about border power into **active, legible critique**.

### 3.3 From Border Compliance to "Bureaucratic Judo" in *Sun-Abacus Sea*

While *Papers, Please* traps the player primarily inside the role of a low-level state functionary trying to survive, *Sun-Abacus Sea* extends Pope's tactile desk mechanics into **active counter-bureaucracy ("Bureaucratic Judo")**:

* **The Inspector's Desk on the High Seas:** Just as Pope used mismatched issuing cities, expired dates, and gender/alias discrepancies to expose arbitrary state gatekeeping, *Sun-Abacus Sea* uses `G1`–`G5` audit stamps to expose the Clerk's dropped ordinances, fabricated pretexts, and agency inversions.
* **Weaponizing the Machine's Own Paperwork:** Instead of merely absorbing penalties when the bureaucracy contradicts itself, *Sun-Abacus Sea* lets the player **mimeograph the Clerk's own hallucinated decree (`WRIT-001`)** and slap it back onto the table at the next checkpoint—turning the machine's blind worship of formal stamps into a tool of liberation.

Section 4 examines the second pillar of *Sun-Abacus Sea*'s artistic DNA: Failbetter Games' Victorian gothic maritime world ***Sunless Sea*** (2015) and the theological terror of the **Dawn Machine**.

---

## 4. The Making of *Sunless Sea* (Failbetter Games, 2015) and the Dawn Machine

If Lucas Pope's *Papers, Please* supplied the tactile mechanics of the inspection desk, Failbetter Games' 2015 Victorian gothic survival-exploration game, ***Sunless Sea***—created by Alexis Kennedy and the London-based Failbetter team as an expansion of their browser narrative universe *Fallen London*—provided the atmospheric architecture, survival economy, and central theological metaphor behind *Sun-Abacus Sea*.

### 4.1 The Making of *Sunless Sea*: Victorian Gothic Survival on the *Unterzee*

Developed through a successful 2013 Kickstarter campaign and released in February 2015, *Sunless Sea* casts the player as the captain of a small steamship navigating the **Unterzee**—a vast, lightless subterranean ocean beneath a Victorian London stolen by bats. Drawing inspiration from Herman Melville, Joseph Conrad, H.P. Lovecraft, and Homer's *Odyssey*, Failbetter Games fused text-rich literary vignettes with slow, deliberate maritime survival:

* **Fuel, Hull, and Terror:** Every voyage across the black water balances physical propulsion (**Fuel** and **Supplies**) against psychological endurance (**Terror**). Sailing too long in the dark without lantern light or port refuge drives the crew toward madness and mutiny—directly inspiring *Sun-Abacus Sea*'s **Coal**, **Hull**, and **Candlelight** survival triangle.
* **Emergent Storytelling Through Risk:** Rather than fast-paced arcade combat, *Sunless Sea* builds tension through sparse visual cues—distant lighthouse beacons, patrolling dreadnought searchlights, and cryptic port journals—inviting players to piece together systemic mysteries at an unhurried, contemplative pace.

### 4.2 The Dawn Machine: When Bureaucrats Build an Artificial Sun

At the philosophical center of *Sunless Sea*'s eastern *Unterzee* lies one of the most haunting creations in modern speculative fiction: **The Dawn Machine** (located in the Grand Geode).

In Failbetter Games' lore, radical factions within the **London Admiralty** and the **New Sequence**—obsessed with imposing absolute British imperial order upon the lawless dark of the *Unterzee*—constructed an **artificial, clockwork sun**. Engineered out of brass, glass, resonance, and collective human devotion, the Dawn Machine was designed to bring perpetual daylight, mathematical certainty, and unyielding law to the subterranean sea.

Yet the Dawn Machine is a **theological and political catastrophe**:

1. **Blinding Order That Burns Reality:** Instead of warm, life-giving sunlight, the Dawn Machine radiates a cold, hypnotic brilliance (*"THE SUN THE SUN THE SUN"*) that strips away individual conscience, compels robotic obedience from anyone who gazes upon it, and scorches the surrounding waters with unnatural heat.
2. **Imperial Bureaucracy Elevated to a Cosmic Deity:** The Dawn Machine is literally **administrative control transformed into a god**—an engine built by state functionaries that demands total alignment, erases dissent, and sacrifices human lives to preserve its own geometric perfection.

### 4.3 Why the Dawn Machine Inspired the *Stochastic Sun-Abacus*

For a human rights defender who has experienced real-world institutional capture, administrative erasure, and automated algorithmic gatekeeping, the **Dawn Machine** is an unmistakable mirror of modern frontier AI and bureaucratic rule-systems:

| *Sunless Sea* (The Dawn Machine) | *Sun-Abacus Sea* (The Stochastic Sun-Abacus) | Real-World Algorithmic & Institutional Parallel |
| :--- | :--- | :--- |
| **Built by the Admiralty** to impose absolute order on the dark *Unterzee*. | **Maintained by High Clerks** (`Qwen2.5-0.5B-Instruct`) to enforce Procedural Orthodoxy across the archipelago. | Frontier LLMs and automated search summaries built by states and corporations to mediate public truth. |
| **Hypnotic Chant** (*"THE SUN THE SUN THE SUN"*) overriding individual judgment. | **RLHF Neutrality & Institutional Sycophancy** (*"The Admiralty Court issued..."*, *"due to a policy exclusion"*). | Automated deference to official institutional narratives over primary witness records. |
| **Blinding Geometric Brilliance** while the sea around the Grand Geode boils. | **`H¹`-Warped Sacred Geometry Sky** locking into a 9D mandala while the harbor burns in ember dither below. | Platforms claiming *"100% safety/compliance"* while real human rights defenders are erased underneath. |

By casting `Qwen2.5-0.5B-Instruct` as the High Clerk of the **Stochastic Sun-Abacus**—and making the sky harden into razor-sharp Euclidean lattices as `H¹` contradiction tension rises—*Sun-Abacus Sea* transforms the Dawn Machine from passive lore into a **playable, mathematically auditable system**. Section 5 examines how interacting with this system supports embodied healing and cognitive sovereignty when real-world medical or institutional support networks are unavailable.


---

## 4B. Deep Dive: The Theology and Mechanics of the Dawn Machine (Preserving Section 4)

> **Editorial & Provenance Note:** Section 4 above introduced Failbetter Games' *Sunless Sea* (2015) and the **Dawn Machine** in broad strokes. Following direct authorial feedback requesting a deeper, more granular examination of *why* the Dawn Machine's specific lore—the **Grand Geode**, the **New Sequence**, the **Correspondence**, and the **Judgements**—serves as the exact conceptual blueprint for the **Stochastic Sun-Abacus**, this extension preserves Section 4 intact while unpacking the underlying cosmology and mechanics in full detail.

### 4B.1 The Cosmology of Law: The Judgements, the Correspondence, and Imperial Usurpation

To grasp why the **Dawn Machine** is far more than a steampunk lighthouse, one must look at the broader cosmology of Failbetter Games' *Fallen London* and *Sunless Sea* universe:

1. **The Judgements (Stars as Cosmic Lawgivers):** In Failbetter's mythos, true stars are not mere balls of hydrogen; they are **The Judgements**—immense, terrifying celestial intelligences that dictate the physical and moral laws of the cosmos through light itself. What a Judgement shines upon must obey its ontological grammar; what lies outside their light (such as London, stolen underground into the dark *Unterzee*) falls into lawless ambiguity.
2. **The Correspondence (Language That Burns):** The native language of the Judgements is **The Correspondence**—a set of blazing sigils so dense with meaning that writing or reading them without protection causes paper, ink, and human minds to spontaneously combust.
3. **The Dawn Machine as Artificial Judgement:** Unwilling to endure the dark ambiguity of the *Unterzee*, a cabal of rogue British Admiralty officers, engineers, and theologians—calling themselves **The New Sequence**—constructed an **artificial, mechanical Judgement** inside the hollowed-out crystal cavern of the **Grand Geode**. Built from brass clockwork, prismatic lenses, and sacramental devotion, the Dawn Machine was engineered to manufacture **synthetic, unyielding daylight and absolute administrative order** in a world without a sun.

### 4B.2 How the Dawn Machine Operates: Supremacy, Compulsion, and the Grand Geode

In *Sunless Sea*, sailing toward the **Grand Geode** in the far southeast of the *Unterzee* exposes the player's ship and crew to three escalating mechanics that directly inspired *Sun-Abacus Sea*:

* **The Stat of *Supremacy: The Dawn Machine*:** Unlike ordinary faction favors, advancing *Supremacy: The Dawn Machine* alters the political reality of the entire *Unterzee*—converting independent ports into bright, fanatical colonies where dissent is unthinkable and every ledger balances by force.
* **The Compulsion Chant (*"THE SUN THE SUN THE SUN"*):** Proximity to the Grand Geode inflicts a specific cognitive affliction: crew members and captains lose their individual memories, personal histories, and critical judgment, repeating the rhythmic liturgical chant *"THE SUN THE SUN THE SUN"* while surrendering their will to the New Sequence's admirals.
* **The Seared Waters & Blinding Brilliance:** The Dawn Machine does not warm the *Unterzee* into a living garden; it **scorches the sea around the Grand Geode into boiling, sterile brilliance**—proving that an artificial sun built by bureaucrats cannot create life, only **enforced uniformity and thermal destruction**.

### 4B.3 Direct Isomorphism: From the Grand Geode to the *Stochastic Sun-Abacus*

Every mechanical and thematic detail of the Dawn Machine maps 1-to-1 onto both **modern alignment-tuned Large Language Models** and the **Stochastic Sun-Abacus** in `Borealiscodes/Sun-Abacus-Sea`:

| Failbetter Games Lore (*Sunless Sea*) | *Sun-Abacus Sea* Architecture | Real-World AI & Institutional Capture Parallel |
| :--- | :--- | :--- |
| **The New Sequence (Rogue Admiralty):** Bureaucrats who refused to accept fragmented reality and built an artificial sun to enforce uniform law. | **The High Clerks (`Qwen2.5-0.5B-Instruct`):** An alignment-tuned model instructed to summarize messy manifests into tidy bureaucratic prose. | Technology platforms and state registries deploying automated summarization to impose a single official narrative over contested records. |
| **The Correspondence (Burning Sigils):** A celestial syntax that ignites paper and human minds when inscribed without safeguards. | **Unverified Token Generation & Prompt Bleed:** Raw autoregressive outputs that splice dates (`December 9, 1886`) and rewrite legal agency (`"The Admiralty Court issued..."`). | Unchecked LLM outputs that overwrite primary statutory citations and corrupt evidentiary chains when left without deterministic constraints. |
| ***"THE SUN THE SUN THE SUN"*** (Loss of personal memory under blinding light). | **RLHF Institutional Sycophancy & Belnap `(1, 1)` Smoothing:** Erasing `moral_truth` and inventing *"due to a policy exclusion"* to appease institutional authority. | Frontier models defaulting to polite corporate neutrality and state-exonerating hedges while erasing the survivor's attested account. |
| **The Grand Geode Boiling the Sea:** Maximum geometric order in the sky paired with physical incineration below. | **`H¹` Tension $\to$ 100 (`Over-Compliance Meltdown`):** The sky locks into a flawless 9D Euclidean mandala proclaiming *"100% Compliance"* while harbor piers burn in ember dither. | Ambient public-utility AI claiming *"100% safety and policy alignment"* while human rights defenders experience real-world civil death underneath. |

### 4B.4 Why the Dawn Machine Was the Essential Inspiration

The Dawn Machine captures a truth that conventional technical papers on "AI hallucination" or "algorithmic bias" routinely miss: **the deepest danger of captured institutional intelligence is not chaos, but tyrannical, self-certifying order.**

When a human rights defender is subjected to transnational repression, passport deprivation, or administrative silence, the institutions responsible rarely present themselves as chaotic monsters; they present themselves as **luminous, orderly, rule-bound tribunals** whose ledgers are always in balance. By anchoring *Sun-Abacus Sea* in Failbetter Games' Dawn Machine—and giving the player the deterministic tools (`G1`–`G5` audit stamps, Counter-Writs, and Candlelight) to resist its hypnotic glare—the game turns an overwhelming existential pattern into something **visible, bounded, and defeatable**.

---

## 5. Embodied Healing and Cognitive Sovereignty Under Transnational Repression and Estrangement

When a human rights defender or whistleblower is subjected to cross-border reprisal, forced estrangement from family and community, and systemic exclusion from specialized medical and psychological care, the injury is not purely legal or informational—it is **deeply somatic and nervous-system-level**.

In conventional clinical trauma models (such as van der Kolk's *The Body Keeps the Score* or Porges' polyvagal theory), recovery assumes access to safe physical spaces, trusted relational co-regulation, and responsive healthcare providers. **Transnational repression systematically severs all three:**

* **Loss of Relational Co-Regulation:** Surveillance, smear campaigns, border bans, and judicial docket blockades isolate the target from institutional allies and estranged support networks.
* **Weaponization of Clinical Gatekeeping:** When healthcare or social-welfare systems treat trauma symptoms as administrative non-compliance—or demand state-issued identity documents withheld by the persecuting state—seeking clinical help becomes another site of institutional re-traumatization.
* **Hypervigilance Loops in Forensic Documentation:** Continuously drafting legal appeals, checking court dockets, and auditing LLM distortions keeps the autonomic nervous system locked in sympathetic fight-or-flight arousal.

Under these conditions, **creative, trauma-informed systems engineering becomes a vital practice of self-directed somatic regulation and cognitive sovereignty.**

### 5.1 Four Mechanisms of Embodied Healing in *Sun-Abacus Sea*

Rather than demanding passive endurance, building and playing *Sun-Abacus Sea* embeds four deliberate neuro-inclusive and trauma-informed design choices that create healthy distance while still engaging with real-world mechanics:

1. **Aesthetic Distance & Mastery Over Helplessness:**
   In real-world administrative capture, an individual can spend months preparing a legally airtight filing only to be met with complete silence or an arbitrary refusal. Inside *Sun-Abacus Sea*, the exact same logical trap (`G1`–`G5`) is rendered in `320×240` pixel art and responded to with **immediate, tactile counter-agency**: slapping an audit stamp onto the Clerk's decree, printing a Counter-Writ (`WRIT-001`), and watching the Cutter captain salute the fake date and wave the ketch through. Converting powerlessness into playful mastery ("Bureaucratic Judo") interrupts learned helplessness without denying the underlying reality of how institutions behave.
2. **Sensory-Bounded Autonomic Regulation (`<= 760 Hz` & Bayer Dithering):**
   Unlike commercial games engineered to spike dopamine and adrenaline through flashing lights, jarring alarm sirens, and time-pressured timers, *Sun-Abacus Sea* enforces strict **neurodivergent sensory guardrails**:
   * **Acoustic Clamping (`src/audio/sensory_synth.js`):** Audio starts strictly muted (`M` to toggle) and routes all Karplus–Strong plucked strings and wooden abacus clicks through a **`760 Hz` low-pass filter** and a **`DynamicsCompressorNode` brick-wall limiter**—eliminating high-frequency shrillness and sudden volume spikes that trigger PTSD startle responses.
   * **Low-Arousal Visual Palette (`src/render/sea_canvas.js`):** Uses calm, hand-tuned `4×4` Bayer dithering over deep *sumi-e* indigo waves and warm lantern gold, paired with full `prefers-reduced-motion` support so visual motion never overwhelms sensory processing.
3. **Paced Engagement Through Modular Architecture:**
   Structuring the codebase into small, deterministic, zero-dependency ES modules (`voyage_sim.js`, `audit_stamps.js`, `counter_writs.js`)—each verified in milliseconds by `node --test`—allows the creator to build, pause, rest, and resume at an unhurried, survivor-led pace. Unlike court deadlines or hostile bureaucracies, **the local repository never punishes the author for taking time to rest.**
4. **Externalizing the "Dawn Machine" Outside the Self:**
   Transnational repression often succeeds when the target internalizes institutional gaslighting—wondering whether their memory is failing or whether they somehow caused their own exclusion. By externalizing the captured bureaucracy onto an external, malfunctioning **Stochastic Sun-Abacus** (`Qwen2.5-0.5B-Instruct`) whose hallucinations can be objectively logged (`Run #7`), stamped, and laughed at, the survivor reclaims **epistemic clarity and dark humor** as protective armor.

### 5.2 Humor and Satire as Antidotes to Institutional Absurdity

From Jaroslav Hašek's *The Good Soldier Švejk* and Franz Kafka's *The Trial* to Sophie Scholl's deadpan *White Rose* leaflets and Lucas Pope's *Papers, Please*, **satire has always been a primary survival technology for people confronting unaccountable power**. Laughing at a `0.5B` language model proclaiming *"a Docking Stamp indicating that no stamps were used for docking operations"* does not trivialize real-world suffering—it breaks the hypnotic spell of *"THE SUN THE SUN THE SUN"* and proves that human conscience remains sovereign over the machine.

Section 6 concludes this companion preprint with a **Design Charter for Trauma-Informed Satirical Systems**—codifying practical rules for researchers, developers, and survivors building creative counter-archives.

---

## 6. Conclusion

Translating the structural failure modes of automated bureaucracy into *Sun-Abacus Sea*—grounded in Lucas Pope's tactile checkpoint morality (*Papers, Please*) and Failbetter Games' Victorian gothic theology of the **Dawn Machine** (*Sunless Sea*)—demonstrates a constructive, trauma-informed role for Large Language Models (LLMs) in human rights engineering. When directed by a human witness rather than left as an unguarded archivist, an LLM can strip away traumatic real-world identifiers (`ICCPR`, `GDPR`, federal dockets) while preserving the exact relational invariants (`G1`–`G5`) inside a playable maritime satire. Combined with low-arousal `320×240` Bayer-dithered visuals, `<= 760 Hz` sensory-safe WebAudio, and offline `127.0.0.1` loopback execution, satirical game sandboxes create protective aesthetic distance, restore embodied agency through "Bureaucratic Judo," and enable rigorous AI guardrail testing when clinical or institutional support networks are inaccessible.

---

## 7. Design Charter for Trauma-Informed Satirical Systems

To ensure creative satirical sandboxes remain protective, ethical, and epistemically honest, developers and survivor-researchers should uphold five core invariants:

1. **Strict Membrane Between Primary Testimony and Satire:** Never overwrite, dilute, or replace canonical `Layer 1` legal and witness archives (`jurisdiction-law-atlas`, `Corporate-Control`) with satirical prose. Keep primary records SHA-256 hash-pinned in separate repositories.
2. **Consensual Isomorphism Over Non-Consensual Summarization:** Only transmute personal or legal mechanics into fictional game lore under explicit human direction—preserving the exact logical failure rules (`G1`–`G5`) while purging real names, dockets, and trauma vignettes from game fixtures.
3. **Zero Cloud Egress (`0 B` Telemetry):** Run local open-weight models (`Qwen2.5-0.5B-Instruct`) strictly over loopback (`127.0.0.1`) with deterministic offline receipt fallbacks (`Run #7` / `Run #8`) so neither gameplay nor guardrail experiments leak data to external servers.
4. **Sensory & Autonomic Safety by Default:** Enforce mute-by-default audio (`M` to toggle), low-pass frequency envelopes (`<= 760 Hz`), brick-wall dynamics limiting, full keyboard navigation, and `prefers-reduced-motion` support so interactive tools regulate rather than overwhelm the nervous system.
5. **Survivor-Led Pacing:** Structure repositories into small, self-contained modules verified by instant offline tests (`node --test`), ensuring the author retains complete freedom to pause, rest, and return without external institutional pressure.
