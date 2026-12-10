# Plan — Specjalizacja w drzewach

- Task: `.runs/task-cycles/specjalizacja-w-drzewach/task.md`
- Spec: `.runs/task-cycles/specjalizacja-w-drzewach/spec.md`
- Base: aaa97ac4dc55055b55715789c4908a9637142e31

## Foundation entries

The number before each entry is its place in this table, by which the slices name it. The writer of
the foundation step keeps word for word every passage a test quotes today whose meaning does not
change (Choice „quoted passages”).

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. new: Can the player take back a bought rank of a branch? | decision | projected entry (task, „Wpisy rzutowane”); spec | Slices 9, 11 |
| 2. new: Do the points of a character skill buy its whole tree?, with about two thirds as the aim | decision | projected entry; Settlements row 1, its share; spec | Slices 1, 5 |
| 3. new: which branches of its tree may a character buy (the tiers; D-191 and D-200 in *Relations*) | decision | Settlements row 1, its rule of tiers; spec | Slices 1-5, 10, 11, 13-15 |
| 4. new: `tier` | glossary term | spec, decision 3 | Slices 1-5, 10, 11, 13-15 |
| 5. D-379, changed and split into entries that each answer their own question: curves, tiers, the fourteen new branches, the four new kinds of effect, the numbers of „Kontra” and „Zwinny odskok” (Choice „numbers of Kontra”) | decision | Settlements row 8; task, To do 13; spec | Slices 1-5, 16 |
| 6. D-144, changed: the weakening after „Uderz” and „Kopnij”, one waiting reduction with its source, the damage of „Odskocz” with „Kontra” and no shield in the second hand | decision | Settlements rows 14 and 16; spec | Slices 4, 5, 6 |
| 7. D-440, changed: a take-back erases every judging of the character | decision | Settlements row 2; spec | Slices 9, 11 |
| 8. D-463, changed: one count of the player's acts that erase a character's judgings | decision | spec, decision 1 | Slices 7, 9 |
| 9. D-441, changed: the sentence of its *Rationale* on the stored count | decision | spec | Slice 9 |
| 10. D-200, changed: no „no undo of a purchase” and no example of it in *Verification* | decision | task, „Decisions in play”; spec | Slices 9, 11 |
| 11. D-199, changed: tiles in tiers, a tier not reached, the dots of the ranks, „Cofnij” | decision | Settlements rows 3 and 5; spec | Slices 11, 13, 14 |
| 12. D-416, changed: „od poziomu {n}” above the first tier | decision | Settlements row 4; spec | Slice 15 |
| 13. D-287, changed: the sentence at „Umiejętności” | decision | Settlements row 6; spec | Slice 12 |
| 14. the rule on a map that fails the full measurement, in both copies of the skill of the balance instrument | no foundation entry: skill text, written by Slice 16 | Settlements row 7 | Slice 16 |

## Slices

### Slice 1 — the new thresholds, the tiers of today's branches and the refusal of a purchase

- **Goal:** The fourteen trees the task deepens have the thresholds of To do 1 (the tree „Wytwarzanie
  prostych narzędzi” keeps 5, 15, 35). Every branch in the data holds the skill level of its tier, the
  first tier included, as a field `tier`; today's branches take the level To do 1 gives each (To do 2,
  toolmaking included), and the branches of a tree stand by tier and within a tier in today's order, so
  „Ucisk” moves before „Szybkie gojenie”. One function `tierReached` in `src/browser/sim/skills.ts`
  answers from a character's skills and a branch whether the level of the skill reaches the tier;
  `buyBranch` refuses a branch whose tier is not reached, as it refuses one the points do not pay
  (spec, decision 4). The level comes from practice, never from spent points (Foundation entries, row 3).
  Not in this slice: new branches (Slices 2-5) and „Zwinny odskok”, which keeps two ranks at 1 point
  (Slice 5). The test written first is the new `tests/sim/tiers.test.mjs` (refusal below the tier,
  purchase at it; the level of each branch is written out in the test from the foundation entries, not
  read back from the data). Tests that the new numbers break are
  followed in this slice: the curves in `tests/sim/skills.test.mjs`, `tests/sim/spells-data.test.mjs`,
  `tests/sim/tending.test.mjs`, `tests/view/character-skills.test.mjs`, `tests/view/spell-trees.test.mjs`;
  „Zwiad” now needs 200 practice of Eksploracja in `tests/view/character-screen.test.mjs`; „Zawierucha”
  needs 55 practice of Podmuch in `tests/sim/saved-game-spells-cast.test.mjs`. Quotations of the curves
  that the foundation step moved out of D-379 are moved in these files. The foundation check may still
  report quotations in test files that Slices 7, 9, 11, 12, 13 and 15 change; those are theirs. The screen
  Postać still offers „Kup” as active at a tier not reached, and the press buys nothing; Slice 11 greys
  it. Walk in the running game: the new thresholds in the lines of the trees on Postać, and a press of
  „Kup” at a tier not reached buying nothing.
- **Change:** `src/browser/sim/data/skills.ts` · `src/browser/sim/skills.ts` · `tests/sim/tiers.test.mjs` ·
  `tests/sim/skills.test.mjs` · `tests/sim/spells-data.test.mjs` · `tests/sim/tending.test.mjs` ·
  `tests/sim/saved-game-spells-cast.test.mjs` · `tests/view/character-skills.test.mjs` ·
  `tests/view/spell-trees.test.mjs` · `tests/view/character-screen.test.mjs`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:29-88` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:95-96` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/spec.md:82-96` The word is tier; Units ·
  Foundation entries, row 3 · Foundation entries, row 4 · Foundation entries, row 5 ·
  `foundations/decisions.md:7683-7703` D-191 · `foundations/decisions.md:7884-7907` D-200 ·
  `foundations/decisions.md:7974-8036` D-379 · `foundations/invariants.md:214-235` simulation-isolation; simulation-inputs ·
  `foundations/invariants.md:236-246` content-identifiers · `foundations/glossary.md:5-11` character skill ·
  `foundations/glossary.md:186-191` practice · `foundations/part_map.md:35-66` simulation ·
  `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` · `tests/sim/skills.test.mjs:1-200` ·
  `tests/sim/skills.test.mjs:810-963` · `tests/view/character-screen.test.mjs:1-60` ·
  `tests/view/character-screen.test.mjs:300-520` · `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing tests of `tests/sim/tiers.test.mjs` first · `npm test -- tests/sim/tiers.test.mjs` ·
  `npm test -- tests/sim/skills.test.mjs` · `npm test -- tests/sim/spells-data.test.mjs` ·
  `npm test -- tests/sim/tending.test.mjs` · `npm test -- tests/sim/pressure.test.mjs` ·
  `npm test -- tests/sim/saved-game-spells-cast.test.mjs` · `npm test -- tests/view/character-skills.test.mjs` ·
  `npm test -- tests/view/spell-trees.test.mjs` · `npm test -- tests/view/character-screen.test.mjs` ·
  `npm test -- tests/view/knowledge-screen.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` ·
  `npm test -- tests/invariants/test_simulation_inputs.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, row 3 · Foundation entries, row 5

### Slice 2 — the five branches that make a spell cheaper

- **Goal:** „Tańszy płomyk”, „Tańsza iskra”, „Tańszy podmuch”, „Tańsza zawierucha” and „Tańsze
  wyczucie” stand in the data with the tier, prices, amount, description and preview To do 1 gives, each
  in its tree after the branches of its tier (ids `cheaperFlame`, `cheaperSpark`, `cheaperGust`,
  `cheaperGale`, `cheaperSense`). They have a new kind of effect `spellEnergy` that names the actions it
  makes cheaper; each rank lowers the nature energy of those actions by its amount, never below 0.
  „Tańsza otulina” keeps its own kind `wrapEnergy` (Choice „cheaper spells”). „Tańszy płomyk” lowers
  „Zapal — {rzecz}” and „Zapal — ognisko”, also at a character with „Czysty płomień”; the bare „Zapal”
  still costs 0. One function prices every spell, `energyPrice` of `src/browser/sim/program.ts`, so the
  rule panel, the pick of a target and the fight follow it. A branch that acts on the action of another
  branch („Tańsza zawierucha”) is bought without that branch and then gives nothing (To do 2). Written
  first: the new `tests/sim/cheaper-spells.test.mjs`. Follow the lists of branches in
  `tests/sim/spells-data.test.mjs` and `tests/view/spell-trees.test.mjs`. Walk in the running game: the
  new branches on Postać and Wiedza, and the price of a cheaper spell where the screen of a map run or
  the window of a rule shows it.
  Comments the foundation step left stale: the one in `src/browser/sim/data/skills.ts` saying the spell branches stand „in the order of D-379” (the new spell branches are in D-497), and the one in `src/browser/sim/program.ts` saying no other spell is changed by a branch.
- **Change:** `src/browser/sim/data/skills.ts` · `src/browser/sim/program.ts` ·
  `tests/sim/cheaper-spells.test.mjs` · `tests/sim/spells-data.test.mjs` · `tests/view/spell-trees.test.mjs`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:29-29` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:46-49` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:71-82` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:89-90` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:95-95` To do ·
  Foundation entries, row 5 · `foundations/decisions.md:6856-6902` D-63 · `foundations/decisions.md:7604-7653` D-177 ·
  `foundations/decisions.md:7974-8036` D-379 · `foundations/invariants.md:958-967` nature-energy-range ·
  `foundations/invariants.md:214-235` simulation-isolation; simulation-inputs ·
  `foundations/part_map.md:35-66` simulation · `guidelines/coding.md` · `guidelines/coding-content-data.md` ·
  `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing tests of `tests/sim/cheaper-spells.test.mjs` first ·
  `npm test -- tests/sim/cheaper-spells.test.mjs` · `npm test -- tests/sim/spells-data.test.mjs` ·
  `npm test -- tests/sim/spells-actions.test.mjs` · `npm test -- tests/sim/campfire.test.mjs` ·
  `npm test -- tests/sim/body.test.mjs` · `npm test -- tests/sim/tiers.test.mjs` ·
  `npm test -- tests/view/spell-trees.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Foundation entries, row 5

### Slice 3 — the six other new branches outside combat

- **Goal:** „Czujny krok”, „Zwinne palce”, „Szybkie dorzucanie”, „Pożywny posiłek”, „Trwała otulina”
  and „Szybka odnowa” stand in the data with the tier, prices, amount, description and preview To do 1
  gives (ids `waryStep`, `nimbleFingers`, `quickFeeding`, `nourishingMeal`, `enduringWrap`,
  `quickRenew`). Five use kinds of effect the game has (a shorter action, more minutes of Otulina), each
  shortened action lasting at least one game minute (D-374). „Pożywny posiłek” has a new kind of effect
  `nourishment`: „Zjedz” gives the satiety of the food's data raised by the branch's amount for each
  bought rank, still never above the starting satiety. After this slice every tree has its new branches
  but Walka, Kopanie and Unik (Slices 4 and 5). Written first: the new
  `tests/sim/deeper-branches.test.mjs`. Follow the lists and counts of branches in
  `tests/sim/spells-data.test.mjs`, `tests/view/spell-trees.test.mjs`,
  `tests/view/knowledge-lines.test.mjs`, `tests/view/knowledge-screen.test.mjs` and
  `tests/view/character-screen.test.mjs`. Walk in the running game: the new branches on Postać and
  Wiedza.
  `python -B .the-way/elements/common/foundation_check.py` reports broken quotations in `tests/sim/tiers.test.mjs` (slice 1's file): quotations that do not begin a sentence of D-495 or D-496, and one of D-494 that stands in no binding sentence. Mend them here, quoting words that begin a sentence of the entry; the test's table of tiers gains your branches.
- **Change:** `src/browser/sim/data/skills.ts` · `src/browser/sim/run.ts` ·
  `tests/sim/deeper-branches.test.mjs` · `tests/sim/spells-data.test.mjs` · `tests/view/spell-trees.test.mjs` ·
  `tests/view/knowledge-lines.test.mjs` · `tests/view/knowledge-screen.test.mjs` ·
  `tests/view/character-screen.test.mjs` ·
  `tests/sim/tiers.test.mjs`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:29-45` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:66-70` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:83-85` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:91-91` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:95-95` To do ·
  Foundation entries, row 5 · `foundations/decisions.md:6822-6851` D-387 · `foundations/decisions.md:7927-7942` D-374 ·
  `foundations/decisions.md:7974-8036` D-379 · `foundations/invariants.md:968-977` action-duration-minimum ·
  `foundations/invariants.md:214-235` simulation-isolation; simulation-inputs ·
  `foundations/part_map.md:35-66` simulation · `guidelines/coding.md` · `guidelines/coding-content-data.md` ·
  `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `tests/view/character-screen.test.mjs:1-60` · `tests/view/character-screen.test.mjs:720-760` ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing tests of `tests/sim/deeper-branches.test.mjs` first ·
  `npm test -- tests/sim/deeper-branches.test.mjs` · `npm test -- tests/sim/spells-data.test.mjs` ·
  `npm test -- tests/sim/skills.test.mjs` · `npm test -- tests/sim/eating-time.test.mjs` ·
  `npm test -- tests/sim/otulina.test.mjs` · `npm test -- tests/sim/sense-renew.test.mjs` ·
  `npm test -- tests/view/spell-trees.test.mjs` · `npm test -- tests/view/knowledge-lines.test.mjs` ·
  `npm test -- tests/view/knowledge-screen.test.mjs` · `npm test -- tests/view/character-screen.test.mjs` ·
  `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2 · Foundation entries, row 5

### Slice 4 — „Parowanie” and „Podcięcie”, the weakening after a hit

- **Goal:** „Parowanie” (Walka) and „Podcięcie” (Kopanie) stand in the data as To do 1 gives (ids
  `parry`, `legSweep`), with a new kind of effect `weakening` that names its action; their previews
  decline „obrażenie mniej”, „obrażenia mniej”, „obrażeń mniej” by the value. „Uderz” with a bought
  „Parowanie” and „Kopnij” with a bought „Podcięcie” set the weakening of the creature's next blow, by
  the amount for each rank. The fight holds one waiting reduction together with whether „Odskocz” set
  it: an action that sets a reduction later replaces the waiting one with its source; only a reduction
  of „Odskocz” gives practice of „Unik przed ciosem” when the blow takes it. „Uderz” and „Kopnij” with no
  rank of their branch set nothing and leave the waiting one. Nothing of it enters the saved state.
  Written first: the new `tests/sim/weakening.test.mjs`. Follow the count of branches of „Kopanie” in
  `tests/view/knowledge-lines.test.mjs` and `tests/view/knowledge-screen.test.mjs`. Walk in the running
  game: the two branches on Postać and Wiedza, and a fight in which the creature's blow is weaker after
  a hit.
  The table of tiers in `tests/sim/tiers.test.mjs` gains your branches.
- **Change:** `src/browser/sim/data/skills.ts` · `src/browser/sim/combat.ts` ·
  `src/browser/sim/combat-spells.ts` · `tests/sim/weakening.test.mjs` ·
  `tests/view/knowledge-lines.test.mjs` · `tests/view/knowledge-screen.test.mjs` ·
  `tests/sim/tiers.test.mjs`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:50-55` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:92-92` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:94-94` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:219-219` Context ·
  Foundation entries, row 5 · Foundation entries, row 6 · `foundations/decisions.md:7264-7321` D-144 ·
  `foundations/decisions.md:7467-7486` D-150 · `foundations/decisions.md:7974-8036` D-379 ·
  `foundations/invariants.md:214-235` simulation-isolation; simulation-inputs ·
  `foundations/part_map.md:35-66` simulation · `guidelines/coding.md` · `guidelines/coding-content-data.md` ·
  `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing tests of `tests/sim/weakening.test.mjs` first · `npm test -- tests/sim/weakening.test.mjs` ·
  `npm test -- tests/sim/combat.test.mjs` · `npm test -- tests/sim/combat-spells.test.mjs` ·
  `npm test -- tests/sim/shield.test.mjs` · `npm test -- tests/sim/skills.test.mjs` ·
  `npm test -- tests/view/knowledge-lines.test.mjs` · `npm test -- tests/view/knowledge-screen.test.mjs` ·
  `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3 · Foundation entries, row 5 · Foundation entries, row 6

### Slice 5 — „Kontra”, the new numbers of „Zwinny odskok” and the computation of their numbers

- **Goal:** „Kontra” stands in the data (id `counter`) with a new kind of effect `dodgeDamage`, and
  „Zwinny odskok” has one rank, as Choice „numbers of Kontra” gives, copied: „„Zwinny odskok” one rank at
  price 2; „Kontra” two ranks at prices 2 and 2, from level 4, 2 damage for each rank; thresholds of „Unik
  przed ciosem” 4, 15, 35, 65”. „Odskocz” with a bought „Kontra” also takes that damage from the creature
  at the moment of the dodge, only where the character holds no shield in the second hand then, read as
  `shieldReduction` of `src/browser/sim/worn.ts` reads it; the damage ends a fight as a blow does, wears
  no weapon, gives no practice beyond today's and counts in the damage a judging remembers. The
  description of the branch states the condition of the shield. The three profiles of players buy „Zwinny
  odskok” once. Written first: the new `tests/sim/counter.test.mjs`; it also holds the test of To do 3,
  that in every tree of the data the points of all thresholds are fewer than the cost of the whole tree.
  Then run the computation of To do 14 with the game's own `resolveCombat`, by a script kept under
  `.runs/` (in your reports directory), never a test of the repository: for every creature of the data
  and every number of ranks the „Odskocz” side can buy, the condition of *Acceptance criteria*. Put the
  table (creature × ranks × weapon, health lost on both sides) and the command into your report. Where the
  condition fails with the numbers above, change nothing further, and report the computation and the
  numbers that would hold within To do 14, so that the entry is rewritten first. Walk in the running
  game: „Kontra” and „Zwinny odskok” on Postać and Wiedza, and a fight with „Odskocz” in which the
  creature loses health; the words of that turn in the paragraph of the encounter are Slice 6.
  The table of tiers in `tests/sim/tiers.test.mjs` gains your branch.
- **Change:** `src/browser/sim/data/skills.ts` · `src/browser/sim/combat.ts` · `tests/sim/counter.test.mjs` ·
  `tests/sim/combat-spells.test.mjs` · `tests/sim/shield.test.mjs` · `tests/sim/skills.test.mjs` ·
  `tests/view/character-skills.test.mjs` · `balance/players/edge-daily-best.json` ·
  `balance/players/edge-daily-decent.json` · `balance/players/edge-daily-decent-stock.json`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:56-60` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:93-96` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:107-113` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:117-117` Acceptance criteria ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:219-226` Context ·
  Foundation entries, row 5 · Foundation entries, row 6 · `foundations/decisions.md:7129-7183` D-140 ·
  `foundations/decisions.md:7264-7321` D-144 · `foundations/decisions.md:7391-7415` D-146 ·
  `foundations/decisions.md:7974-8036` D-379 · `foundations/invariants.md:214-235` simulation-isolation; simulation-inputs ·
  `foundations/part_map.md:35-66` simulation · `guidelines/coding.md` · `guidelines/coding-content-data.md` ·
  `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `src/browser/sim/worn.ts` · `src/browser/sim/data/creatures.ts` · `src/browser/sim/data/items.ts` ·
  `tests/sim/skills.test.mjs:1-95` · `tests/sim/skills.test.mjs:600-660` ·
  `.claude/skills/loop2-play/SKILL.md` ·
  `foundations/decisions.md:7322-7390` D-145
- **Model:** same — it settles by computation numbers that bind the foundation's entry and the balance, across data, the fight and the players' profiles
- **Risk:** none
- **Checks:** the failing tests of `tests/sim/counter.test.mjs` first · `npm test -- tests/sim/counter.test.mjs` ·
  `npm test -- tests/sim/weakening.test.mjs` · `npm test -- tests/sim/combat.test.mjs` ·
  `npm test -- tests/sim/combat-spells.test.mjs` · `npm test -- tests/sim/shield.test.mjs` ·
  `npm test -- tests/sim/skills.test.mjs` · `npm test -- tests/sim/judging.test.mjs` ·
  `npm test -- tests/view/character-skills.test.mjs` · `npm test -- tests/balance/campaign.test.mjs` ·
  `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4 · Foundation entries, row 5 · Foundation entries, row 6

### Slice 6 — the paragraph of an encounter shows the damage of „Kontra”

- **Goal:** A turn of „Odskocz” whose recorded damage is above 0, which „Kontra” alone gives, reads the
  creature's health after it as a strike does („Mag odskakuje: wilk 20/24”); with no damage it stays „Mag
  odskakuje”; where the damage ends the fight, the words of the result follow it as after a blow
  („Mag odskakuje: wilk 0/24 · Wilk pokonany.”). The comment of the field `damage` in
  `src/browser/sim/types.ts` says that „Odskocz” with „Kontra” deals damage. Written first: the cases in
  `tests/view/combat-line.test.mjs`. Walk in the running game: the paragraph of an encounter with „Kontra”
  with no shield and with a shield, in both layouts.
  `tests/sim/spells-data.test.mjs` fails on this slice's base: it expects 7 preview units with three forms and the data hold 10 since „Parowanie”, „Podcięcie” and „Kontra”. Set the expected number to the data's 10.
- **Change:** `src/browser/view/combat-line.ts` · `src/browser/sim/types.ts` · `tests/view/combat-line.test.mjs` ·
  `tests/sim/spells-data.test.mjs`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:93-93` To do ·
  Foundation entries, row 6 · `foundations/decisions.md:7416-7449` D-147 ·
  `foundations/invariants.md:236-246` content-identifiers · `foundations/part_map.md:3-33` browser-view ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` ·
  `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:12-67` Roles; Each role in its meaning ·
  `guidelines/styleguide-browser-view.md:689-711` Nothing scrolls to the side in the phone layout ·
  `guidelines/styleguide-browser-view.md:766-793` A change is checked in both layouts ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing cases of `tests/view/combat-line.test.mjs` first ·
  `npm test -- tests/view/combat-line.test.mjs` · `npm test -- tests/view/combat-line-spells.test.mjs` ·
  `npm test -- tests/invariants/test_content_identifiers.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5

### Slice 7 — one count of the acts that erase a character's judgings, and saved-game version 22

- **Goal:** The count at a character that today counts the gear changes becomes the field
  `judgingResets`, the one count of the player's acts on Postać that erase the character's judgings (spec,
  decision 1): putting on, exchanging and taking off count one each as today; Slice 9 adds the take-back.
  The type, the new game, the gear acts, the load and the save take the new name, and the judging cache
  of the browser view reads it from the character; the cache's stored field and key version stay until
  Slice 9. `SAVED_GAME_VERSION` rises to the next number after main's, 22, and its doc comment says why
  (the shape changes here; the tiers and the numbers of the dodge branches change what the rules make).
  Written first: the name and the count in `tests/sim/gear-acts.test.mjs`, followed in
  `tests/sim/gear-pieces.test.mjs` and `tests/sim/gear-state.test.mjs`. `src/browser/sim/game.ts` stands
  at about 796 of the 800 lines of D-425: add no line to it. This slice leaves failing, until the slice
  named: `tests/sim/saved-game.test.mjs`, `tests/sim/team.test.mjs`, `tests/sim/previous-programs.test.mjs`
  and `tests/sim/saved-game-spells.test.mjs` (Slice 8); `tests/view/judging-cache.test.mjs`,
  `tests/view/judging-cache-gear.test.mjs` and `tests/view/judging-cache-record.test.mjs` (Slice 9);
  `tests/sim/saved-game-pieces.test.mjs` (Slice 10). No walk: no screen changes.
  Comments the foundation step left stale, which speak of „the count of the gear changes (D-463)” (D-463 now counts every act of the player that erases judgings): in `src/browser/sim/gear.ts`, `src/browser/sim/types.ts`, `src/browser/sim/saved-game.ts` and `src/browser/view/judging-cache.ts` (Slice 9 holds the latter too).
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/game.ts` · `src/browser/sim/gear.ts` ·
  `src/browser/sim/saved-game.ts` · `src/browser/view/judging-cache.ts` · `tests/sim/gear-acts.test.mjs` ·
  `tests/sim/gear-pieces.test.mjs` · `tests/sim/gear-state.test.mjs`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/spec.md:38-81` One count; The saved game state ·
  Foundation entries, row 8 · `foundations/decisions.md:14031-14047` D-463 ·
  `foundations/decisions.md:3896-3948` D-206 · `foundations/invariants.md:1048-1057` save-version ·
  `foundations/invariants.md:1478-1487` judging-cache-reading ·
  `foundations/invariants.md:1428-1437` function-and-file-size · `foundations/glossary.md:338-343` gear ·
  `foundations/part_map.md:3-66` browser-view; simulation ·
  `guidelines/coding.md` · `guidelines/coding-saved-game.md` · `guidelines/coding-simulation-module.md` ·
  `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:766-793` A change is checked in both layouts ·
  `src/browser/sim/saved-game.ts:100-165` SAVED_GAME_VERSION · `src/browser/sim/saved-game.ts:595-665` the character of the team
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts` · `src/browser/view/judging-cache.ts`
- **Checks:** the failing cases of `tests/sim/gear-acts.test.mjs` first · `npm test -- tests/sim/gear-acts.test.mjs` ·
  `npm test -- tests/sim/gear-pieces.test.mjs` · `npm test -- tests/sim/gear-state.test.mjs` ·
  `npm test -- tests/sim/gear-transfer.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 5 · Foundation entries, row 8

### Slice 8 — the tests of the simulation take version 22 and the new count

- **Goal:** Tests only, after Slice 7, which renamed the count of gear changes at a character to
  `judgingResets` and raised the saved-game version to 22. `tests/sim/saved-game.test.mjs` holds the
  document of the current version as version 22, a test that refuses the document of version 21 as
  another version, and its cases on the count under the new name; `tests/sim/previous-programs.test.mjs`
  reads a document of version 22 with the others; `tests/sim/team.test.mjs` and
  `tests/sim/saved-game-spells.test.mjs` take the name and the version. Earlier documents stay in the
  tests (`guidelines/coding-saved-game.md`). The table of trust boundaries of `guidelines/testing.md`,
  which names the cases of `saved-game.ts` and `previous-programs.ts` by version, names the new case and
  version 22. Every document of the current version in these files holds
  no rank above the tier of its branch, since Slice 10 makes the load refuse one: „Rozbłysk” needs 130
  practice of Iskra and „Zawierucha” 55 of Podmuch. No walk: no product code changes.
- **Change:** `tests/sim/saved-game.test.mjs` · `tests/sim/previous-programs.test.mjs` ·
  `tests/sim/team.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `guidelines/testing.md`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/spec.md:55-81` The saved game state ·
  `foundations/decisions.md:3896-3948` D-206 · `foundations/invariants.md:1048-1057` save-version ·
  `foundations/part_map.md:35-66` simulation · `guidelines/coding.md` · `guidelines/coding-saved-game.md` ·
  `guidelines/testing.md` · `tests/sim/saved-game.test.mjs:1-60` · `tests/sim/saved-game.test.mjs:338-366` ·
  `tests/sim/saved-game.test.mjs:1060-1078` · `tests/sim/saved-game.test.mjs:1695-1745` ·
  `tests/sim/saved-game.test.mjs:2005-2030` · `tests/sim/saved-game.test.mjs:2155-2310` ·
  `tests/sim/saved-game.test.mjs:2930-2965` · `tests/sim/saved-game.test.mjs:3075-3110` ·
  `tests/sim/saved-game.test.mjs:4755-4825` · `tests/sim/saved-game.test.mjs:5640-5662`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/previous-programs.test.mjs` ·
  `npm test -- tests/sim/team.test.mjs` · `npm test -- tests/sim/saved-game-spells.test.mjs` ·
  `npm test -- tests/sim/loop-record.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 7

### Slice 9 — the take-back of a rank, which erases the judgings, and judging-cache version 4

- **Goal:** `takeBackBranch(state, characterId, branchId)` in `src/browser/sim/skills.ts`, used as
  `buyBranch` is, removes the last bought rank of a branch: it changes nothing where a purchase is closed
  (D-200), where the character or the branch is unknown, or where no rank is bought; otherwise the points
  of that rank return (spent points are counted from the ranks held), a branch left with no rank has no
  entry among the ranks, and the character's count `judgingResets` (Slice 7's field of the acts that
  erase its judgings) rises by one. A purchase counts none and the count never falls. A map run going on
  or waiting keeps the skills of its start, so „Restart” after a take-back starts with the rank, and the
  next map run, the next of an earning loop included, without it; a program rule with the action of a
  branch no longer bought stays and gives the reason „gałąź niewykupiona”. The judging cache stores the
  count under the new name in a value whose key version is 4, so a value of version 3 shows nothing.
  Written first: the new `tests/sim/take-back.test.mjs`; follow the cache's form in the three tests of the
  judging cache, which pass again here, with a case in which a take-back erases a remembered judging and a
  repurchase does not bring it back. The table of trust boundaries of `guidelines/testing.md`, which
  describes the cases of the judging cache by the count of gear changes and by key version, names the new
  count, the new version and the new cases. No walk: the control is Slice 11.
- **Change:** `src/browser/sim/skills.ts` · `src/browser/view/judging-cache.ts` · `tests/sim/take-back.test.mjs` ·
  `tests/view/judging-cache.test.mjs` · `tests/view/judging-cache-gear.test.mjs` ·
  `tests/view/judging-cache-record.test.mjs` · `guidelines/testing.md`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:97-99` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/spec.md:38-54` One count ·
  `.runs/task-cycles/specjalizacja-w-drzewach/spec.md:90-96` Units ·
  Foundation entries, row 1 · Foundation entries, row 7 · Foundation entries, row 8 · Foundation entries, row 9 ·
  Foundation entries, row 10 · `foundations/decisions.md:7884-7907` D-200 ·
  `foundations/decisions.md:13732-13781` D-440 · `foundations/decisions.md:13782-13835` D-441 ·
  `foundations/decisions.md:14031-14047` D-463 · `foundations/decisions.md:10727-10791` D-289 ·
  `foundations/invariants.md:226-235` simulation-inputs · `foundations/invariants.md:1478-1487` judging-cache-reading ·
  `foundations/glossary.md:308-313` judging · `foundations/part_map.md:3-66` browser-view; simulation ·
  `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:766-793` A change is checked in both layouts ·
  `foundations/decisions.md:11096-11140` D-310
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/view/judging-cache.ts`
- **Checks:** the failing tests of `tests/sim/take-back.test.mjs` first · `npm test -- tests/sim/take-back.test.mjs` ·
  `npm test -- tests/sim/skills.test.mjs` · `npm test -- tests/sim/gear-acts.test.mjs` ·
  `npm test -- tests/view/judging-cache.test.mjs` · `npm test -- tests/view/judging-cache-gear.test.mjs` ·
  `npm test -- tests/view/judging-cache-record.test.mjs` · `npm test -- tests/view/judging-cache-page.test.mjs` ·
  `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 7 · Foundation entries, row 1 · Foundation entries, row 7

### Slice 10 — the load refuses a rank above its tier and a dodge's damage with no „Kontra”

- **Goal:** A saved game of the current version is refused as `shape` where a branch holds a rank and the
  practice of the same record does not give the level of its tier, asked through `tierReached` of
  `src/browser/sim/skills.ts`, at a character of the team and at the character of a map run, a map run of
  an earning loop included; and where a turn of „Odskocz” in a combat record deals damage above 0 and
  the character of that map run, by the map run's own skills, bought no rank of „Kontra” (branch id
  `counter`). Admitted: any damage of „Odskocz” from 0 where „Kontra” is bought, with a shield or not,
  never compared with ranks; skills of a map run's character that differ from the team's. No new key and
  no further raise of the version. The paragraph of `guidelines/coding-saved-game.md` that lists what the
  load checks against the data names both checks. Written first, seen failing: the new
  `tests/sim/saved-game-tiers.test.mjs`, whose refusal cases carry `// invariant: save-version`; the table
  of trust boundaries of `guidelines/testing.md` names that file and its refusals. `tests/sim/saved-game-suppression.test.mjs` takes practice that
  reaches the tiers of its ranks; `tests/sim/saved-game-pieces.test.mjs`, failing since Slice 7, takes
  version 22 and passes again. No walk: the screens show nothing new.
  `tests/quality/test_mutation_test_selection.py` fails on this slice's base: `stryker.config.json` lacks, in `tap.testFiles`, the simulation tests `cheaper-spells`, `counter`, `deeper-branches`, `tiers` and `weakening` (`tests/sim/*.test.mjs`) of earlier slices; register them and your new test there.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game-tiers.test.mjs` ·
  `tests/sim/saved-game-suppression.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` ·
  `guidelines/coding-saved-game.md` · `guidelines/testing.md` ·
  `stryker.config.json`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/spec.md:55-81` The saved game state ·
  Foundation entries, row 3 · Foundation entries, row 6 · `foundations/decisions.md:699-743` D-213 ·
  `foundations/decisions.md:3896-3948` D-206 · `foundations/invariants.md:214-235` simulation-isolation; simulation-inputs ·
  `foundations/invariants.md:1048-1057` save-version · `foundations/part_map.md:35-66` simulation ·
  `guidelines/coding.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `src/browser/sim/saved-game.ts:458-500` characterSkills · `src/browser/sim/saved-game.ts:1035-1180` characterAction and the turns ·
  `src/browser/sim/saved-game.ts:1470-1520` plainMapRun
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** the failing tests of `tests/sim/saved-game-tiers.test.mjs` first ·
  `npm test -- tests/sim/saved-game-tiers.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` ·
  `npm test -- tests/sim/saved-game-spells.test.mjs` · `npm test -- tests/sim/saved-game-spells-cast.test.mjs` ·
  `npm test -- tests/sim/saved-game-suppression.test.mjs` · `npm test -- tests/sim/saved-game-pieces.test.mjs` ·
  `npm test -- tests/sim/previous-programs.test.mjs` · `npm test -- tests/invariants/test_simulation_inputs.py` ·
  `python -B .the-way/instruction-files/check_instructions.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5 · Slice 8

### Slice 11 — „Cofnij” on the screen Postać, „Kup” greyed above a tier and the sentence of a waiting run

- **Goal:** In today's list of branches on Postać, every branch has a shared button „Cofnij” beside „Kup”
  with the accessible name „Cofnij: {nazwa gałęzi}”, always present, disabled at a branch with no bought
  rank and where purchases are closed; it calls the take-back of Slice 9 (`takeBackBranch`) the way
  „Kup” calls the purchase, with no catch-up of time. „Kup” is also disabled at a branch whose tier is not
  reached (`tierReached`). The sentence over „Umiejętności” at a waiting map run is Slice 12's. The rules of the screen Postać in the styleguide say what „Cofnij” shows. Written first: the
  cases in `tests/view/character-screen.test.mjs`, whose quotations of D-199 follow the changed entry. The accessible names „Kup: {nazwa}” stay. Walk in the running game, in both layouts: To do 4,
  5 and 6, the judging badge on Mapy gone after a take-back included.
- **Change:** `src/browser/view/character-trees.tsx` · `src/browser/view/character-screen.tsx` ·
  `src/browser/view/character-entry.ts` · `guidelines/styleguide-browser-view.md` ·
  `tests/view/character-screen.test.mjs`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:97-99` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:103-103` To do ·
  Foundation entries, row 1 · Foundation entries, row 11 ·
  `foundations/decisions.md:7841-7883` D-199 · `foundations/decisions.md:7884-7907` D-200 ·
  `foundations/invariants.md:236-246` content-identifiers ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:12-91` Roles; Each role in its meaning; Every background with its text ·
  `guidelines/styleguide-browser-view.md:243-449` States of shared controls ·
  `guidelines/styleguide-browser-view.md:583-617` The kitchen-sink page ·
  `guidelines/styleguide-browser-view.md:689-861` Nothing scrolls; touch; both layouts; buttons ·
  `guidelines/styleguide-browser-view.md:909-920` Focus does not fall to the page ·
  `guidelines/styleguide-browser-view.md:1284-1465` The screen Postać ·
  `tests/view/character-screen.test.mjs:1-60` · `tests/view/character-screen.test.mjs:300-520` ·
  `.claude/skills/loop2-play/SKILL.md` ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:95-96` To do
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing cases of `tests/view/character-screen.test.mjs` first ·
  `npm test -- tests/view/character-screen.test.mjs` · `npm test -- tests/view/account-screen.test.mjs` ·
  `npm test -- tests/view/shared-controls.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` ·
  `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 9 · Foundation entries, row 11

### Slice 12 — the sentence at „Umiejętności” of a waiting map run

- **Goal:** The sentence over „Umiejętności” on Postać at the character of a manual map run that waits in
  a pause or has ended reads: „Przejście na mapie {mapa} jest niezakończone. Kupiony stopień działa, a
  cofnięty przestaje działać od następnego przejścia tej postaci, także w pętli; „Restart” zaczyna bez
  tych zmian.” The take-back it speaks of is the „Cofnij” of Slice 11. Written first: the case of the
  sentence in `tests/view/character-screen.test.mjs`; its quotation of D-287 and the one in
  `tests/view/maps-screen.test.mjs`, which holds the same sentence, follow the changed entry; the latter
  file changes nothing else. Walk in the running game: the sentence at a waiting and at an ended map run,
  in both layouts.
- **Change:** `src/browser/view/character-trees.tsx` · `tests/view/character-screen.test.mjs` ·
  `tests/view/maps-screen.test.mjs`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:102-102` To do ·
  Foundation entries, row 13 · `foundations/decisions.md:11665-11727` D-287 ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:689-793` Scrolling; touch; both layouts ·
  `tests/view/character-screen.test.mjs:380-460` · `tests/view/maps-screen.test.mjs:1440-1460` ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing case of `tests/view/character-screen.test.mjs` first ·
  `npm test -- tests/view/character-screen.test.mjs` · `npm test -- tests/view/maps-screen.test.mjs` ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 11 · Foundation entries, row 13

### Slice 13 — the words of a tile of a branch

- **Goal:** A pure function `branchCard` in `src/browser/view/character-skills.ts` gives from a character
  and a branch what a tile of the new look shows, each part on its own, all from the data: the name, the
  bought and all ranks (for the dots ●●○), the description, „teraz → po kupnie” at a numerical branch
  (its value alone once fully bought, none at a branch with no number), the price of the next rank or none,
  and the heading of its tier „od poziomu {n}” with whether the character reaches that level
  (`tierReached`). `branchText` stays for the screen until Slice 14 removes it. The tests of the words of a
  branch in `tests/view/character-skills.test.mjs` and `tests/view/spell-trees.test.mjs` hold the new
  function, written first, and their quotations of D-199 follow the changed entry. No walk: no screen
  changes.
- **Change:** `src/browser/view/character-skills.ts` · `tests/view/character-skills.test.mjs` ·
  `tests/view/spell-trees.test.mjs`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:100-100` To do ·
  Foundation entries, row 3 · Foundation entries, row 11 · `foundations/decisions.md:7841-7883` D-199 ·
  `foundations/invariants.md:236-246` content-identifiers · `foundations/part_map.md:3-33` browser-view ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` ·
  `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1284-1465` The screen Postać
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing tests of the two files first · `npm test -- tests/view/character-skills.test.mjs` ·
  `npm test -- tests/view/spell-trees.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 11 · Foundation entries, row 11

### Slice 14 — the new look of an open tree: tiles in tiers

- **Goal:** An open tree on Postać stands as tiles of its branches in tiers, one tier after another, each
  under the heading „od poziomu {n}”; a tier the character has not reached is greyed with that heading as
  its reason; within a tier the tiles stand side by side as the area holds, and one under another in the
  phone layout at 360 px. A tile draws the parts that `branchCard` of Slice 13 gives (name, dots of the
  ranks, description, „teraz → po kupnie”, price, tier) with „Kup” and „Cofnij” as Slice 11 left them;
  `branchText`, with no use left, goes. To do 7 is a threshold, not a pattern: you may depart in look,
  words, proportions, spacing and arrangement, not to a way Q7 did not choose (a list with headings, a
  drawn tree, „−”/„+”), and report what and why. A new role or meaning of a role would need a decision
  before the code: use roles the styleguide has. A new shared control or state of one goes on the
  kitchen-sink page. The rules of the screen Postać in the styleguide say the new look. Written first: the
  cases in `tests/view/character-screen.test.mjs`. Walk, in both layouts, To do 7 and 10, and make the
  comparison of screenshots of To do 11: „before” from a worktree of the base aaa97ac4 and „after” from
  this tree, the same practice of every skill and the same bought ranks, composed as the play skill's
  „Compose a game state” gives, an open deep tree, a tier not reached (the „after” side only), a branch
  bought partly, fully and not at all, desktop and 360 px; push them as D-418 and D-419 give and report
  their links and the practice and ranks of each side.
- **Change:** `src/browser/view/character-trees.tsx` · `src/browser/view/character-skills.ts` ·
  `src/browser/character-screen.css` · `guidelines/styleguide-browser-view.md` ·
  `tests/view/character-screen.test.mjs`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:100-100` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:103-104` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:155-162` Questions to settle, Q7 ·
  Foundation entries, row 11 · `foundations/decisions.md:7841-7883` D-199 ·
  `foundations/decisions.md:1692-1721` D-418; D-419 ·
  `foundations/invariants.md:478-507` browser-view-token-values; browser-view-focus-outline; design-token-contrast ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:12-174` Roles to Visible focus ·
  `guidelines/styleguide-browser-view.md:465-617` Stylesheets; values; the kitchen-sink page ·
  `guidelines/styleguide-browser-view.md:618-793` Layouts; scrolling; touch; both layouts ·
  `guidelines/styleguide-browser-view.md:909-920` Focus does not fall to the page ·
  `guidelines/styleguide-browser-view.md:1284-1465` The screen Postać ·
  `tests/view/character-screen.test.mjs:1-60` · `tests/view/character-screen.test.mjs:300-520` ·
  `tests/view/character-screen.test.mjs:720-862` · `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — it designs a look the human judges on screenshots, within the styleguide's roles and two layouts
- **Risk:** none
- **Checks:** the failing cases of `tests/view/character-screen.test.mjs` first ·
  `npm test -- tests/view/character-screen.test.mjs` · `npm test -- tests/view/account-screen.test.mjs` ·
  `npm test -- tests/view/character-skills.test.mjs` · `npm test -- tests/view/spell-trees.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_design_token_contrast.py` · `npm test -- tests/invariants/test_content_identifiers.py` ·
  `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 12 · Slice 13 · Foundation entries, row 11

### Slice 15 — the screen Wiedza shows „od poziomu {n}”

- **Goal:** The screen Wiedza keeps today's look and shows the new branches with their lines of steps as
  today; at each branch of a tier above the first it adds „od poziomu {n}”, by default in the branch's
  first line after „· {n} stopni” as „· od poziomu {n}”. It is the level of the tier from the data, never
  the character's level; the screen still shows no level of a character, no practice, no points, no bought
  ranks and no purchase. The default may be departed from as in To do 7. The rules of the screen Wiedza in
  the styleguide say so (the *Bad* entry and the sentence on what the screen does not show speak of the
  character's level; the sentence on the first line of a branch gains the addition). The quotations of
  D-416 in `tests/view/knowledge-screen.test.mjs` follow
  the changed entry. After this slice the foundation check reports no
  broken quotation. Written first: the cases of the two knowledge tests. Walk in the running game, in both
  layouts.
- **Change:** `src/browser/view/knowledge-lines.ts` · `src/browser/view/knowledge-screen.tsx` ·
  `src/browser/knowledge-screen.css` · `guidelines/styleguide-browser-view.md` ·
  `tests/view/knowledge-lines.test.mjs` · `tests/view/knowledge-screen.test.mjs`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:101-101` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:103-103` To do ·
  Foundation entries, row 12 · `foundations/decisions.md:4855-4910` D-416 ·
  `foundations/invariants.md:236-246` content-identifiers ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:12-91` Roles; Each role in its meaning; Every background with its text ·
  `guidelines/styleguide-browser-view.md:689-793` Scrolling; touch; both layouts ·
  `guidelines/styleguide-browser-view.md:1208-1283` The screen Wiedza ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing cases of the knowledge tests first · `npm test -- tests/view/knowledge-lines.test.mjs` ·
  `npm test -- tests/view/knowledge-screen.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 14 · Foundation entries, row 12

### Slice 16 — the full measurement, the balance skill's rule and the instructions

- **Goal:** One full run of the balance instrument's mode `progression` (every map, seeds 1-500) on the
  finished data passes every condition. Where a map fails, change first the numbers this task brings
  (thresholds, prices, branches, their tiers), by the smallest change, within 63-71 % of each deepened
  tree; never a map's numbers or a reference program; where that does not suffice, stop and report the
  question to the human. A changed number is changed in the data, in the tests that hold it and named in
  the report, together with the entry that must follow; after a change of the numbers of „Walka bronią
  jednoręczną”, „Unik przed ciosem” or a creature, run the computation of Slice 5 again. Both copies of
  the skill of the balance instrument, byte for byte equal, get in „Changes that need a full measurement
  before the merge” the rule of Foundation entries, row 14, with no name of the project, a task or a
  question and no example of task 5: where a map fails the measurement, follow first the rule for such
  failures that the task's own document accepted; without one, or where it does not suffice, change first
  the numbers the task brings, also those of a map the task itself adds or changes, by the smallest change,
  and say so in the request for the merge; where that does not suffice, stop in a blocked request and ask
  the human; never the numbers of a map the task does not change, nor a reference program beyond what the
  task itself changes. The first sentence of that section and the sentence of `AGENTS.md` that sends to it
  name the tiers of the branches beside the curves and prices. Run the foundation check clean. Report for
  the request: the two tables of the measurement, that it does not check the numbers of „Parowanie”,
  „Podcięcie” and „Kontra” (the character it builds does not reach their tiers, and the reference programs
  do not dodge and kick only at the end of a fight), and every number changed.
  The sentences of `AGENTS.md` and of both copies of the balance skill that send to D-379 for the curves of practice and the prices now also name D-495 (curves), D-496 (tiers), D-497 and D-498 (prices of new branches).
- **Change:** `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md` ·
  `AGENTS.md` · `src/browser/sim/data/skills.ts`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:105-105` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:170-175` Questions to settle, Q9 ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:213-218` Context ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:314-314` Settlements to record ·
  Foundation entries, row 5 · `foundations/decisions.md:6269-6321` D-438; D-448; D-449 ·
  `foundations/decisions.md:13672-13688` D-488 · `foundations/invariants.md:1438-1467` instrument-game-agreement; balance instrument ·
  `foundations/part_map.md:129-159` balance-tools; agent-workflow · `guidelines/coding.md` ·
  `guidelines/coding-content-data.md` · `guidelines/testing.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run --silent balance -- progression`, its flags as the skill gives, with the full seeds and a
  file of `--out` under `.runs/` · `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` ·
  `npm test -- tests/balance/progression.test.mjs` · `npm test -- tests/balance/campaign.test.mjs` ·
  `npm test -- tests/balance/overlay.test.mjs` · `python -B .the-way/instruction-files/check_instructions.py` ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 15

## Coverage

| What the task requires | Slices or entries |
|---|---|
| To do 1: thresholds and tiers of today's branches | Slice 1; Foundation entries, row 5 |
| To do 1: cheaper spells | Slice 2 |
| To do 1: the other new branches outside combat, „pożywniejsze jedzenie” | Slice 3 |
| To do 1: „osłabienie po trafieniu” | Slice 4; Foundation entries, row 6 |
| To do 1: „obrażenia przy odskoku”, „Zwinny odskok”, the previews that decline, the profiles of players | Slice 5; the paragraph of the encounter and the comment of `damage` in Slice 6 |
| To do 2: tiers, refusal of a purchase, order of the data, a branch of another branch's action | Slice 1; Slice 2; greyed „Kup” in Slice 11 |
| To do 3: points buy less than every tree, with a test over the data | Slice 5; Foundation entries, row 2 |
| To do 4: „Cofnij” and the take-back | Slices 9 and 11; Foundation entries, row 1 |
| To do 5: when a take-back acts, „Restart”, „gałąź niewykupiona” | Slice 9; walked in Slice 11 |
| To do 6: a take-back erases the judgings | Slices 7 and 9; Foundation entries, row 7 |
| To do 7: the new look | Slices 13 and 14; Foundation entries, row 11 |
| To do 8: Wiedza | Slice 15; Foundation entries, row 12 |
| To do 9: the sentence of D-287 | Slice 12; Foundation entries, row 13 |
| To do 10: styleguide rules, kitchen-sink page, touch target, no sideways scroll | Slices 11, 14 and 15 |
| To do 11: comparison of screenshots | Slice 14 |
| To do 12: full measurement | Slice 16 |
| To do 13: projected entries, changed decisions, split of D-379, the rule of Settlements row 7 in the skill | Foundation entries; Slice 16; quotations moved in Slices 1, 7, 9, 11, 12, 13 and 15 |
| To do 14 and *Acceptance criteria*: computation of the numbers | Slice 5; again in Slice 16 where numbers change |
| Question carried: version of the saved game, refusals of the load | Slices 7, 8 and 10 |
| Question carried: how a take-back is remembered | Slices 7 and 9; Foundation entries, row 8 |
| Question carried: the word for a tier | Foundation entries, row 4 |
| Settlements row 1 | Foundation entries, row 2 and row 3 |
| Settlements row 2 | Foundation entries, row 7; Slice 9 |
| Settlements row 3 | Foundation entries, row 11; Slice 14 |
| Settlements row 4 | Foundation entries, row 12; Slice 15 |
| Settlements row 5 | Foundation entries, row 11; Slice 11 |
| Settlements row 6 | Foundation entries, row 13; Slice 12 |
| Settlements row 7 | Foundation entries, row 14; Slice 16 |
| Settlements row 8 | Foundation entries, row 5; Slices 1-5 |
| Settlements row 14 | Foundation entries, row 6; Slice 4 |
| Settlements row 16 | Foundation entries, row 6; Slice 5 |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| „names”: a field `tier` at each branch, `tierReached`, `takeBackBranch`, the count `judgingResets`, the branch ids and the kinds `spellEnergy`, `nourishment`, `weakening`, `dodgeDamage` as the slices give them | each name left to its executor: later slices could not name what earlier ones bring | a rename of identifiers; `judgingResets` is a saved key, so its rename after a deploy raises the saved-game version |
| „cheaper spells”: „Tańsza otulina” keeps `wrapEnergy`, the five new branches use `spellEnergy` | one kind for all six: changes a branch and its test for no difference to the player | a later merge of two kinds |
| „numbers of Kontra”: „Zwinny odskok” one rank at price 2; „Kontra” two ranks at prices 2 and 2, from level 4, 2 damage for each rank; thresholds of „Unik przed ciosem” 4, 15, 35, 65 — the starting point of To do 1, written by the foundation step and confirmed by the computation of Slice 5 | choosing numbers before the foundation step: `resolveCombat` has no „Kontra” before its code exists | one rewrite of the entry and of the data where the computation refutes them |
| „quoted passages”: D-379 keeps its identifier and keeps word for word the opening sentences „Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order” of its paragraphs and its sentences on „Mocne wiązanie” and on the data; new entries take what does not fit | moving today's branches to new entries: the quotations of some twenty test files move | a slice moves more quotations |
| „take-back first”: „Cofnij” comes into today's list (Slice 11) before the words of a tile (Slice 13) and the new look (Slice 14) | one slice for all: its reading exceeds one agent | the styleguide's rules of the screen are written twice |
| „count in two steps”: Slice 7 renames the count and raises the version, Slice 9 renames the stored field of the judging cache and raises its key version | one slice for both: more than 10 files | between the two slices three tests of the cache fail |
| „styleguide by ranges”: a slice that changes `browser-view` reads the sections of the styleguide its change touches, not the file whole, as earlier cycles of this repository planned; a slice of the simulation that only follows expectations in a test of `tests/view/` reads neither the styleguide nor the browser-module guidelines | the whole file, as `product-guidelines/reading.md` gives: with the testing guidelines it exceeds the limit of one agent before any code | a rule outside the named sections is missed by the executor and found by the review |
