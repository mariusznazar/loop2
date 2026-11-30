# Executor 10 report — slice 10 of `czary-maga`: the spells of combat

**Status:** `questions`

What is made: „Iskra”, „Podmuch” and „Zawierucha” act in the turns. The turns read the energy that earlier turns left and pay for each spell. „Druga skóra” loses one blow at each bite. After a flight the next attack waits half the cooldown. `resolveCombat` is split into the creature's turn and the character's turn.

What is not made: „Rozbłysk”, which gives the character the first action of every turn. Its record needs a shape that the files of this slice's *Change* cannot hold. The question below asks which way to take. My commits stay in place; nothing in them depends on the answer.

## Commits (on base `5a583e24e25b03817ad5e2ce79fb35d847009a8f`)

- `4ccc24d8` test: the test of the spells of combat, written first and failing (`tests/sim/combat-spells.test.mjs`, and its line in `stryker.config.json`)
- `23750928` test: each quotation of that test begins a sentence of its decision, as the foundation check requires
- `9feeb556` feat: `combat-spells.ts`; `resolveCombat` with its two turn functions; the combat pick passes over a spell short of energy; `run.ts` calls the half cooldown; the slice-5 test of the turns' result now uses an Otulina of minutes

## Files changed (`git diff --numstat 5a583e24 HEAD`, added / removed)

| File | + | − |
|---|---|---|
| `src/browser/sim/combat-spells.ts` (new) | 114 | 0 |
| `src/browser/sim/combat.ts` | 209 | 128 |
| `src/browser/sim/program.ts` (reach beyond *Change*) | 12 | 6 |
| `src/browser/sim/run.ts` | 3 | 4 |
| `stryker.config.json` (reach the handoff allows) | 1 | 0 |
| `tests/sim/combat-spells.test.mjs` (new) | 276 | 0 |
| `tests/sim/saved-game-spells.test.mjs` (reach: an existing test the task changes) | 5 | 4 |

## Checks (command → exit code)

**Written first, on the base code (after `4ccc24d8`, before `9feeb556`):**
- `npm run build` → 0, then `node scripts/test-node-file.mjs tests/sim/combat-spells.test.mjs` → **1** (7 of 8 failed).
  - One test passed on the base: „Iskra” deals 6, and 8 with a rank. That damage already worked through the data and the generic damage path (slices 1 and 7). The test guards a wrong base number or a lost rank bonus.
  - Five tests stopped on the product's own `Error: combat: selected strike has no weapon to strike with`: the „Podmuch” test, the half-cooldown test, the two „Zawierucha” tests and the second „Druga skóra” test. This is the absent behaviour that finding M1 of review 7 names. It is not a missing module.
  - Two tests failed on assertions. The 15-energy test failed because the second „Iskra” was carried out at 5 energy. The first „Druga skóra” test failed because Otulina stood unchanged after the bites.

**After the change (at `9feeb556`, a build before each node run):**
- `npm run build` → 0
- `node scripts/test-node-file.mjs tests/sim/combat-spells.test.mjs` → 0 (8 of 8)
- `node scripts/test-node-file.mjs tests/sim/combat.test.mjs` → 0 (20)
- `node scripts/test-node-file.mjs tests/sim/encounters.test.mjs` → 0 (29)
- `node scripts/test-node-file.mjs tests/sim/gear-combat.test.mjs` → 0 (8)
- `node scripts/test-node-file.mjs tests/sim/otulina.test.mjs` → 0 (13)
- `python -B scripts/test.py tests/invariants/test_action_in_progress.py` → 0
- `python -B scripts/test.py tests/invariants/test_map_run_repeatability.py` → 0
- `python -B scripts/test.py tests/invariants/test_simulation_randomness.py` → 0
- `python -B scripts/test.py tests/quality/test_function_and_file_size.py` → 0 (run before and after Prettier formatted `combat.ts`)
- `npm run typecheck` → 0 (run before and after Prettier)
- `python -B .the-way/elements/common/foundation_check.py`: the first run → **1**, with 10 errors of the form "the quotation does not begin a sentence" in my new test. Fixed in `23750928`; the next run → 0 ("0 errors"), and again → 0 at the head.
- `python -B scripts/test.py tests/quality/test_mutation_test_selection.py` → 0

**Tests of the code I touched (program.ts, combat.ts):**
- `node scripts/test-node-file.mjs tests/sim/saved-game-spells.test.mjs`: the first run → **1**. The test "the result of the turns holds the nature energy and the Otulina as the map run held them…" got `wrap` null where it expected `{ lasting, blowsLeft: 2 }`. It passes on the base. It fails because the task changes the behaviour it checks (see *Changed existing test*). After the change → 0 (13).
- Each of these → 0: `tests/sim/spells-actions.test.mjs` (13), `tests/sim/pressure.test.mjs` (16), `tests/sim/program.test.mjs` (19), `tests/sim/rule-signs.test.mjs` (40), `tests/sim/gear-combat-wear.test.mjs` (10).
- `npx eslint` on the six changed code and test files → 0.
- `npx prettier --check` on the same and `stryker.config.json`: the first run → **1** on `combat.ts`, one `exchanges.push(...)` call too long. `prettier --write` split it across lines, and the next check → 0.

**The reviewer's probe** `.runs/task-cycles/czary-maga/reports/review-7-probe-combat-spells.mjs`:
- Before (at the base, after `npm run build`), exit 0:
  - `spark at energy 0: resolved … {"kind":"spark"} … "damage":6 … energy after: 0`
  - `gust at energy 100: THROWS combat: selected strike has no weapon to strike with`
  - `gale at energy 100: THROWS combat: selected strike has no weapon to strike with`
- After (at the head), exit 0:
  - `spark at energy 0: … first action of the character undefined energy after: 0`. „Iskra” is passed over with no energy, so the character has no action.
  - `gust at energy 100: … {"kind":"gust"} … "creatureHealth":24,"characterHealth":93 … energy after: 80`
  - `gale at energy 100: … {"kind":"gale"} … energy after: 10` (three casts at 30)

**Not run:** the full gate (`npm test`), as the handoff orders. The cycle runs it.

## Changed existing test

`tests/sim/saved-game-spells.test.mjs`, test "the result of the turns holds the nature energy and the Otulina as the map run held them, and the map run holds them after the turns" (slice 5). It sent a lasting Otulina, `{ lasting, blowsLeft: 2 }`, through a kicking fight and expected it back unchanged.

That expectation is what this slice changes. Changed D-141 says: "The turns take in M+5 the nature energy of the spells they carry out, … and the creature's blows count against Otulina with „Druga skóra” there." *To do* 8 says every blow of the creature counts.

The test guards three faults: the result dropping Otulina, the result sharing the Otulina object with the map run, and the map run losing Otulina at resolution. It now uses an Otulina of minutes, `{ timed, minutesLeft: 40 }`, which the turns leave as it was, so it still guards all three. Counting blows against a lasting Otulina is held by the new tests.

## Own-work check

- **The requirement I judged weakest:** "Each turn reads the nature energy as the turns before it left it" (*Goal*; D-141). The tests show the pick passing over a spell short of energy. They do not show a rule's *condition* reading that energy. Before this slice, the program and the creature read their view of the map run with the energy as it stood at the attack.
- **The check:** the probe `.runs/task-cycles/czary-maga/reports/executor-10-probe-energy-condition.mjs` (run it from the worktree root with `node <path>` after `npm run build`). The program is „Energia natury poniżej 10 → Kopnij” then „Zawsze → Iskra”, with energy 25.
- **What it showed:** `actions: spark,spark,kick,kick,kick,kick`, `energy after: 5`, `creatureDefeated`. The condition read 5 in the third turn. With the energy at the attack it would have read 25: the kick rule would never hold, and the third turn would have no action.
- **Mutations I checked in my head:** a lost turn added instead of set back (the reset test counts 4 lost turns, not 6); lost turns outside the limit (40 exchanges, not 44); a bite of 0 not counted against „Druga skóra” (Otulina would stay at 2); energy not paid (the 15-energy test); the half not applied, or `>=` in place of `>` (E+90 must give no attack, E+91 must); practice not given (the practice assertions). `simulation` has its mutation tool, so the reviewer runs StrykerJS there (WAY-253).

## Walk of `walkthrough.md`

**What a user sees differently.** A program rule with „Podmuch” or „Zawierucha” used to break the game at the next fight: an uncaught throw from `resolveCombat`. Now the fight resolves:
- „Iskra” pays 10 energy.
- „Zawierucha” takes the wolf's next turns.
- „Podmuch” ends the fight in flight, with no beaten attack.
- the energy and health shown after the fight follow the turns.
- a spell short of energy is passed over.

Shared code this touches: `combatRefusal` in `program.ts`, which judges every combat pick and the reasons shown beside rules, and `resolveCombat`, which every fight runs.

**The way to the running product.** `.claude/skills/loop2-play/SKILL.md`: `npm run local` (it printed `Local game: https://127.0.0.1:52704`), Playwright CLI 0.1.22 with Chromium, Windows 11, a made-up account `agent@example.test`. The game state was composed by `.runs/task-cycles/czary-maga/reports/executor-10-walk-compose-combat.mjs` (`node <path> gale 100` and `node <path> gust 25`). It builds the state with the game's own functions: 181 real minutes on Las — głębiej, the attack stream set to a hit in minute 181, „Zawierucha” bought, and the body set healthy before the attack. Each state was checked with `loadSavedGame` and sent by `PUT /api/saved-game`. I reloaded, opened the map run, pressed „Wznów” and read the page text after the minutes of combat.

| Case | By what | Verdict |
|---|---|---|
| A fight with „Zawierucha, Podmuch, Iskra, Kopnij” at 100 energy resolves with no error and the wolf is beaten | browser, the chronicle text and `playwright-cli console error` | passes: „Wilk pokonany.”, „Pokonane napaści 1/2”, console 0 errors |
| „Zawierucha” three times (100→70→40→10), the wolf losing turns 2 to 5, „Iskra” at 10 energy, then kicks | browser, the record paragraph | passes in the simulation: „Mag rzuca zawieruchę: wilk 24/24” three times, „Mag rzuca iskrę: wilk 18/24”, then the kicks to „wilk 0/24”. **The record's words are wrong for a lost turn**: it reads „Wilk odskakuje” where *To do* 5 asks for „Wilk zbiera się z ziemi” (see below) |
| Energy and health after the fight | browser, the body row and the practice line | passes: Zdrowie 72 (four bites of 7), Energia natury 2 at minute 190 (0 after the turns, then 0.5 a minute in 187–190), „Rzucanie czaru Iskra +1 · Rzucanie czaru Podmuch +3” |
| A fight with „Zawierucha, Podmuch, Kopnij” at 25.5 energy ends in flight, unbeaten | browser, the record paragraph; then the saved game read back by `GET /api/saved-game` | passes: „Wilk gryzie: −7 · Mag rzuca podmuch: wilk 24/24”; the save holds `outcome: "characterFled"`, `attackCooldownStart: 186`, `defeatedAttacks: 0`, energy 8 at minute 191 (5.5 after the turns, then 0.5 a minute); „Pokonane napaści 0/2”, „Rzucanie czaru Podmuch +1”. **The record's last words are wrong**: „Wilk odszedł.” where *To do* 5 asks for „Wilk odleciał — starcie przerwane.” |
| The next attack after a flight from E+91 | not checked in the browser | an attack there comes by a random draw of 0.01 a minute, so the browser gives no fixed result. Checked at the level of the map run by the test „after a flight in minute E …” |
| „Rozbłysk” | not checked | not made (status `questions`) |
| Side observation | browser | for the whole program the rule rows read „tylko w walce” and „tura”, as for the other combat rules; „Wykonano 3× / 0× / 1× / 6×” matches the turns. No error line in the server output |

**What I did not check:** the phone layout and a screenshot. This slice changes no file of the interface, and `ui_check.md` asks for a screenshot of a changed interface, so I took none and pushed none. I also did not check the half cooldown in the browser (see the table) or „Rozbłysk”.

**Errors outside this slice's scope:** the two wrong words in the record — „Wilk odskakuje” for a lost turn and „Wilk odszedł.” after a flight. They come from `src/browser/view/combat-line.ts`, which prints every creature action that is no strike as a dodge and every outcome besides death and a beaten creature as the creature leaving. Slice 15 changes that file to these words („Wilk zbiera się z ziemi”, „Wilk odleciał — starcie przerwane.”). I did not correct them: they are slice 15's *Change*, not mine.

## Questions

**1. How is the record of an encounter with „Rozbłysk” held?** The *Goal* says: "with „Rozbłysk” bought the character acts first in every turn of the encounter, attacked or not, and the record gives the actions in the order they took place (D-147)". It also says „Zawierucha” with „Rozbłysk” takes "that of the same turn too".

The record cannot hold this, and its shape lies outside this slice's *Change*:
- `CombatExchange` in `src/browser/sim/types.ts` is `{ creatureAction: CombatCreatureAction; characterAction: … | null }`. The creature's part is never null, and nothing says which side acted first.
- With „Rozbłysk”, a turn in which the character's action beats the wolf or flees by „Podmuch” has no creature action at all. The glossary's combat turn: "ending early when either side dies or the character flees by „Podmuch” before the other side's response".
- `src/browser/sim/saved-game.ts` (a trust boundary) loads the exchanges strictly, with these two keys and a creature part that is never null.
- The view, `combat-line.ts`, always prints the creature first. Slice 15 is to give "the actions in the order the turns give them", so the order must stand in the result.
- Executor 5 (slice 5) chose this shape and did not plan for the order. The spec leaves the shape to the maker.

The ways I see:
- **a. (recommended)** Widen slice 10's *Change* by `src/browser/sim/types.ts`, `src/browser/sim/saved-game.ts` and `tests/sim/saved-game-spells.test.mjs`.
  - `CombatResult` gains `characterFirst: boolean`. One order for the whole encounter is enough, since D-140 gives „Rozbłysk” every turn.
  - `CombatExchange.creatureAction` becomes `CombatCreatureAction | null`. It is null only in the last exchange of a result with `characterFirst: true` and an outcome of `creatureDefeated` or `characterFled`.
  - The load reads both inside version 15. No version raise is needed, since no save of version 15 exists outside this branch (executor 5's report says the same). It refuses `characterFirst: true` for a character without „Rozbłysk”, a null creature part anywhere else, and a non-boolean, each as `shape`, with crafted-value cases in the test.
  - The trust-boundary review covers the slice. Slice 15 reads `characterFirst`, and slice 22 names the new refusals in the testing guidelines.
  - Cost: about 40 lines in `saved-game.ts` and its tests. The game's combat code then holds a second order of the turn.
- b. A new slice for „Rozbłysk” after slice 10, with the same files as (a) plus `combat.ts`, `combat-spells.ts` and a test. My commits stand as they are. The cost is one more handoff and review.
- c. Let the view work out the order from the map run character's skills, so no field is added. Rejected: the beaten-or-fled turn still needs a null creature part, which changes `types.ts` and `saved-game.ts` all the same. The view's `combatText` receives no skills either.

`combat.ts` is ready for either answer. The turn loop calls `creatureTurn` and `characterTurn`, which take and return the `Fight`, and `losingTurn` already takes "the next action not yet come", so with the character first it takes that turn's creature action.

## Reaches beyond the handoff

- **`src/browser/sim/program.ts`, changed (12+, 6−).** The combat pick (`combatRefusal`) did not read the nature energy, and the *Goal* requires "a rule of a spell short of energy is passed over for a later one (D-23)". The pick has one judging function, `judgeProgram`, so the check belongs there. A new `energyRefusal` serves `actionRefusal` and `combatRefusal` alike, so the words stay those of D-380. Slice 7's report and finding M1 left this to slice 10.
- `tests/sim/saved-game-spells.test.mjs`, changed (*Changed existing test*). `stryker.config.json`, changed, as the handoff allows.
- Read for the shape of the record:
  - `src/browser/view/combat-line.ts:80-139`
  - `src/browser/sim/saved-game.ts:940-1070` (exchanges and the result)
  - `.runs/task-cycles/czary-maga/plan.md` (a grep for „Rozbłysk|combat-line|### Slice”, then the section of slice 15, lines 185-193)
  - `.runs/task-cycles/czary-maga/spec.md:270-375` (the entries, the notes for the foundation step, *Left to the maker*), after a grep for „Rozbłysk|order”
  - `reports/executor-5-report.md` (a grep for the form chosen)
- Read for the code:
  - `src/browser/sim/program.ts` (lines 60-190 and 500-878)
  - `src/browser/sim/spells.ts` (whole)
  - `src/browser/sim/data/actions.ts` (the header and the three spells)
  - `src/browser/sim/data/skills.ts` (the branches of the spells, the dodge branch, the skills' thresholds)
  - `src/browser/sim/skills.ts` (`skillBonus`, `practiced`)
  - `src/browser/sim/body.ts` (energy helpers)
  - `src/browser/sim/types.ts:380-439`
  - `tests/sim/combat.test.mjs:1-140`, `tests/sim/encounters.test.mjs` (setup and the cooldown tests), `tests/sim/otulina.test.mjs:30-48`, `tests/sim/program-fixture.mjs`, `tests/sim/understanding-fixture.mjs`
- For the walk: `.the-way/task-cycle/change/walkthrough.md`, `.the-way/task-cycle/change/ui_check.md`, `.claude/skills/loop2-play/SKILL.md` and its `compose-state.mjs`.

## Working copies

- `.runs/executor-10/`: the outputs of the runs, the scripts that fixed the quotations and patched the compose script, and the walk's inputs. Removed before return.
- `.playwright-cli/` at the worktree root: the composed states, the send scripts and the console log. Removed before return. The browser was closed with `playwright-cli close`, and the start was ended with `npm run local:stop` ("Local starts stopped: 1").
- The local start's database under `.runs/local-start/` stays, as the play skill gives: "The database stays until the next start and is no leftover to clean up."
- Kept beside this report as the input and command of the walk and the probe: `reports/executor-10-walk-compose-combat.mjs` and `reports/executor-10-probe-energy-condition.mjs`.

## Unread material

none. Every passage, entry and guideline file of the handoff was read whole. `guidelines/testing.md` was read in two parts that cover the whole file.

## Searches not found or unclear

- How the record of an encounter holds the order of a turn under „Rozbłysk": not found in the code, the spec or executor 5's report (Question 1).
- The order in which `stryker.config.json` sorts its files: the list puts `x.test.mjs` before `x-…test.mjs` (`loop.test` before `loop-record`), so `combat-spells.test.mjs` stands after `combat.test.mjs`. The selection test passed.

## Choices, with the way rejected and the cost if wrong

1. **No move out of `run.ts`.** The handoff asks for a move "before you add any line to `run.ts`". The slice's change to it is one import line and one condition that is 3 lines shorter, so `run.ts` loses a line net, and the size test passes. Rejected: a move into a module of its own, which would be churn with no line to make room for. Cost if wrong: none now; a later slice that adds to `run.ts` makes the move.
2. **The state of the turns, `Fight`, stands in `combat-spells.ts`.** The spells' functions take and return it, and `combat.ts` imports it. Rejected: `types.ts`, outside the *Change* and no type of the game state; or `combat.ts`, which would make the import a cycle. Cost if wrong: moving one type.
3. **`resolveCombat` split into `creatureTurn` and `characterTurn`, with `viewOf` and `outcomeOf`.** Each turn's view of the map run carries the character, the energy and the Otulina of the fight, so a creature rule or a program condition reads what the turns before left. `resolveCombat` went from 138 lines to about 50. `characterTurn` is about 110 lines, under the 200 of D-425. Rejected: keeping the turn inline with calls only, which would put the function over 200.
4. **A spell of combat is recognized by its data**: a `combat` effect together with a price in nature energy (`isCombatSpell`). „Iskra” has the same effect shape as „Kopnij” (`{ damage }`), and only the price tells them apart. Rejected: a list of kinds in code, against D-18. Cost if wrong: a future paid combat action that is no spell would be handled as a spell.
5. **Lost turns are a counter set to `losesTurns` of the data (2), never added to.** Each creature part of a turn takes one. A lost turn leaves the dodge's pending reduction in place, since D-144 says only a strike consumes it. Rejected: adding to the counter, which *To do* 5 rules out.
6. **The half cooldown is `> cooldownMinutes / 2`**, read from `lastCombat.result.outcome` as executor 5 chose. For 180 the first minute is E+91. For an odd cooldown the half is fractional, and the strict comparison still gives the first whole minute past it. Rejected: `Math.floor`/`Math.ceil` of the half, which would change the boundary for odd numbers with no word of the task behind it.
7. **„Druga skóra” counts every creature strike, including one at 0 damage**, in the creature's turn, even the strike that kills the character. An Otulina of minutes is not touched in combat. Rejected: counting only bites that deal damage, which D-144 and *To do* 8 rule out.

## Problems, as observed

- **The *Verification* of several decisions still says "which no test holds yet"** for parts that the new tests now hold:
  - D-140 („Zawierucha”)
  - D-141 (the energy of the turns, Otulina)
  - D-142 (the cooldown after a flight)
  - D-144 („Iskra”)
  - D-146 („Podmuch”)
  - D-150 (the trees of the spells)
  - D-71 (the energy of the turns, „Druga skóra”)

  The foundation check reports no error for this. The entries are not this slice's to change; they go through the foundation skills, at the orchestrator's choice.
- The record's words for a lost turn and for a flight are those of today's view (see the walk). Slice 15 changes them.
