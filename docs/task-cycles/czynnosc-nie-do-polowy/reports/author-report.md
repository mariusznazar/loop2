# Author report — czynnosc-nie-do-polowy

**Status:** done

No commit changes how the game plays; no player sees a difference.

**Commits (after `090605bd1`)** — each passes the type check of the simulation and of the browser and ESLint on its own:

1. `1cd07832e` move the price of an action out of `program.ts` into `action-price.ts` (pure move; 36 files, +296 −292)
2. `fb24a8db9` read which actions move the character and which cook from their rows (6 files, +196 −110)
3. `115b4081f` read what an action or a condition names from its shape (3 files, +42 −70)
4. `88d4be817` price and check of every action (2 files, +131 −99)
5. `ffd92d002` what the end of every action reveals (1 file, +99 −69)
6. `fe1501eda` the places of the camp (6 files, +158 −118)
7. `9c214ab07` the effect of every action (2 files, +135 −58)
8. `c5402d35c` the test, the list in the rule, D-1070, the invariant `new-mechanic-entries`, the part map (5 files, +248 −6)
9. `62fb2233f` creatures in `content-identifiers` (3 files, +41 −15)
10. `fe91478d3` wording of the rule (Bad names `action-price.ts`) and the examples of D-1070 (2 files, +4 −2)

**Files changed (added/removed, whole branch):**

- `foundations/decisions.md` +15 −0
- `foundations/invariants.md` +11 −1
- `foundations/part_map.md` +1 −0
- `guidelines/coding-browser-module.md` +3 −2
- `guidelines/coding-simulation-module.md` +39 −7
- `src/browser/sim/action-kinds.ts` +56 −0
- `src/browser/sim/action-price.ts` +276 −0
- `src/browser/sim/activity-start.ts` +39 −73
- `src/browser/sim/camp-landing.ts` +78 −76
- `src/browser/sim/camp-minutes.ts` +2 −4
- `src/browser/sim/camp-pick.ts` +35 −17
- `src/browser/sim/camp-programs.ts` +26 −8
- `src/browser/sim/combat-spells.ts` +2 −1
- `src/browser/sim/cooking.ts` +12 −6
- `src/browser/sim/landing.ts` +51 −16
- `src/browser/sim/program-check.ts` +16 −12
- `src/browser/sim/program.ts` +2 −232
- `src/browser/sim/revealing-events.ts` +99 −69
- `src/browser/sim/rule-faults.ts` +21 −13
- `src/browser/sim/run.ts` +87 −44
- `src/browser/sim/saved-game.ts` +2 −31
- `src/browser/sim/skills.ts` +2 −5
- `src/browser/sim/understanding.ts` +21 −58
- `src/browser/sim/waited-things.ts` +10 −16
- `src/browser/view/item-target-pick.ts` +1 −1
- `src/browser/view/knowledge-card-facts.ts` +1 −1
- `src/browser/view/knowledge-facts.ts` +1 −1
- `src/browser/view/program-editor.ts` +2 −1
- `tests/invariants/test_new_mechanic_entries.py` +188 −0
- `tests/sim/action-targets.test.mjs` +1 −1
- `tests/sim/actions.test.mjs` +1 −1
- `tests/sim/campfire.test.mjs` +2 −1
- `tests/sim/cheaper-spells.test.mjs` +1 −1
- `tests/sim/combat.test.mjs` +2 −1
- `tests/sim/content-identifiers.test.mjs` +37 −12
- `tests/sim/craft-and-tend.test.mjs` +1 −1
- `tests/sim/drop.test.mjs` +1 −1
- `tests/sim/effect-branches.test.mjs` +1 −1
- `tests/sim/enchanting.test.mjs` +2 −1
- `tests/sim/flint.test.mjs` +2 −5
- `tests/sim/furnace-embers.test.mjs` +2 −1
- `tests/sim/furnace-fire.test.mjs` +2 −1
- `tests/sim/gear-wear.test.mjs` +2 −5
- `tests/sim/iron-pickaxe.test.mjs` +2 −1
- `tests/sim/lantern-fire.test.mjs` +2 −1
- `tests/sim/lantern.test.mjs` +2 −2
- `tests/sim/mending.test.mjs` +2 −1
- `tests/sim/pressure.test.mjs` +1 −1
- `tests/sim/saved-game-moves.test.mjs` +86 −0
- `tests/sim/spells-actions.test.mjs` +1 −1
- `tests/sim/summon.test.mjs` +2 −5
- `tests/sim/throw.test.mjs` +2 −5
- `tests/view/extraction-price.test.mjs` +1 −1
- `tests/view/flint-price.test.mjs` +1 −1

**What each point of the task became**

- Listed places, 15: `program.ts` `worldRefusal`, `kindHolds`; `action-price.ts` `priceOfKind`; `program-check.ts` `checkAction`, `checkKind`; `activity-start.ts` `stepOf`; `landing.ts` `landUse`; `revealing-events.ts` `revealedByEnd`; `rule-faults.ts` `gatheredAtOnce`; `rule-conditions.ts` `LOWEST_READ`; `camp-pick.ts` `refusalOf`, `READ_BY_CONDITION`; `camp-landing.ts` `endRefusal`, `landedUse`; `waited-things.ts` `takenBy`.
- Read from data or shape, so not listed: whether an action moves the character (row with `minutes: null` and no combat verb; `saved-game.ts` lost its own list), cooking (`itemTargets.property` "dish"), what an action or condition names (field `item`/`resource`), what it adds to the backpack (`addsToBackpack`), a making's nature energy, the minutes.

**Checks (command → exit code)**

- Failing runs first:
  - `python -B tests/invariants/test_new_mechanic_entries.py` with a silent answer for the rest written into each of the 15 places of the working tree → 1, all 15 subtests fail ("pass the type check, so a new one is answered there in silence"); restored → 0. An earlier try, in which two of my silent answers did not compile, → 1 at the check of the unchanged copy.
  - `node --test tests/sim/content-identifiers.test.mjs` before the creatures stood in ENTRIES → 1 (the tripwire and the new control); with them → 0. With a view file holding „wilk” planted → 1 (`names the creature wolf by its name "wilk"`); removed.
  - `node --test tests/sim/saved-game-moves.test.mjs` with the load broken for `walkToFurnace` in `dist` → 1; rebuilt → 0.
- `node node_modules/typescript-compiler/bin/tsc -p tsconfig.sim.json` → 0; `-p tsconfig.browser.json` → 0; `npx eslint src/browser …` → 0; `node tests/quality/eslint-size-rules.mjs` → 0 functions and files over a threshold; `npx prettier --check` on every changed `.ts` and `.mjs` → 0.
- `python -B .the-way/elements/common/foundation_check.py` → 0 errors; `python -B .the-way/instruction-files/check_instructions.py` → 0 errors, 0 warnings.
- `python -B -m unittest discover -s tests/quality -p "test_*.py"` → 0, 127 tests (on HEAD).
- `python -B tests/invariants/test_simulation_type_check.py`, `test_simulation_isolation.py`, `test_cross_part_imports.py` → 0 each.
- `node --test --test-concurrency=2 "tests/sim/*.test.mjs" "tests/view/*.test.mjs"` on `1cd07832e` → 0; on HEAD → 0 (38 minutes).
- Not run: `npm test` (the handoff leaves it to CI); `tests/balance`, `tests/server`, browser tests and the other invariant tests; the sim and view tests on commits 2–9 separately, which had the type check and ESLint only.

**Checks over 15 minutes:** the sim and view tests, about 40 minutes a run with two processes while three other batches ran on this computer. The runner has `--test-concurrency`, so they can run in parallel; what they take on an idle computer I did not see.

**`sweep` before and after:** each of the 63 reference programs on its map, seeds 1–500, with the flags of the skill's section "A rebuild of the simulation" (`slopeFlintCamp` with the overlay). Before on `090605bd1`, after on `fe91478d3` less its texts (the code of `62fb2233f`). `cmp` on the 63 pairs → 0 differ. The commands are in `sweep-list.txt`, the script in `sweep.mjs`, beside this report.

**One-off comparison of old and new** (`compare-old-new.mjs`, results `compare-old-new-2400-runs.json` and `compare-old-new-alone.json`, beside this report): 0 differences. For the request's description:

- Camp start (`campPick`, 306 000 comparisons) and end (`campLanded`, 153 000): each of the 8 camp actions with each target the camp admits (eat 5, feedCampfire 2, craft 25, cookDish 2, cookPot 2, the three lightings), and as malformed input every other action as the one under way or in the program.
  - Chest: empty; exactly what the action needs, new and worn; one piece short of each need; enough but left by the player; two over with two left; one more of each; with a berry beside; filled to the limit, 1, 5 and 12 above it.
  - Campfire: extinguished, extinguished with 5 minutes of embers unused and used, 1 minute left, 200 minutes left.
  - Character: each archetype with no branch and with all; satiety 100 and 5 (starving); energy 100, 4 and 0; a working dish or none; a program with that rule alone and with „Zjedz” beside it.
  - Reasons met at the start: hunger (no rule, no food, other), fire with and without energy, energy, leave, full, missing, passed over. At the end: fire with and without energy, energy, leave, full, missing, nothing with no reason, and the effect. A stop for hunger is no reason of an end.
- `campPickReads` (35 298): every action, every condition with several numbers and targets, straight and opposite, in a rule and in a group's joined condition.
- `waitedThings`, its whole result (15 912): a waiting loop, a camp program with each camp action and target for each archetype, a second loop that brings; the thing held or not, left or not; the maker at work or standing.
- Beside the camp: `actionPrice` and `natureEnergyCost` for every kind × every item or none × every branch on its own and all of them; `checkAction` and the check of a condition with good and malformed values (same refusals, same messages); the minutes with each tool; the repertoire and its reasons; 2 401 random map runs and every action alone on the map with the furnace, minute by minute, 330 000 minutes in all, the whole state, the events and `happened` compared.
- `craftCampfire`, `repair`, `sharpen`, `patch`, `reforge` and `greatRenewal` did not come to their end in those runs; for them the evidence is the existing tests of the simulation, the price and the checks.
- The one intended difference is internal: `actionTarget` now names the resource of every action that has one, not of „Zbierz” alone. The minutes read by it are the same for every action, skill set and tool.

**Own-work check:** the requirement most likely unmet was that the camp asks nothing of an action it does not hold. I added the made-up kinds without their rows in the camp tables and ran the compiler: it reports the 10 places of the map and none of `camp-pick.ts`, `camp-landing.ts`, `waited-things.ts`. I also read each `default:` left in `src/browser/sim/`: none answers for a kind of action or condition in silence.

**Walk through the running product:** none; the change alters no behaviour a user sees, as the comparisons above show.

**Reaches beyond the dispatch:**

- `checkKind` (the check of a condition) is forced too, beyond the places the task names, since a new condition would otherwise fail only when a program is checked.
- `guidelines/coding-browser-module.md`: the rule on names from the data names creatures too, since it states the invariant that changed.

**Working copies**, both removed:

- `.runs/author/before` — worktree of `090605bd1`, for `sweep`, the comparison and Stryker.
- `.runs/author/after` — worktree for the tests of a commit; its `node_modules` was a junction, removed first.

**Other places that state what changed:**

- `guidelines/coding-simulation-module.md`: the rule on new mechanics (rewritten), its Bad example and the table of exemplars (new rows for `action-kinds.ts` and `action-price.ts`).
- The invariant `content-identifiers` in `foundations/invariants.md`, the header of `tests/sim/content-identifiers.test.mjs`, the rule in `guidelines/coding-browser-module.md`: changed. D-18 names creatures already and needs no change.
- Searched for `actionPrice`, `program.ts`, `MOVES`, `COMBAT_VERBS`, `content-identifiers` over every tracked file: `src/browser/sim/combat-pieces.ts:3` names `program.ts` for the pick of the program, which is still true. `tests/sim/rules.test.mjs:2` calls its S2 a check of `content-identifiers`; it scans maps, resources and archetypes only, and did not hold items before either. Named, not changed.
- Repeats taken over: the list of moving actions in `saved-game.ts` and in the start of an activity, merged into `action-kinds.ts`; no drift between them.

**Unread material:** none.

**Searches not found or unclear:** none

**Choices**

- The price moved to `action-price.ts` before the change: `program.ts` had 755 lines and would have come to about 791 of 800. Rejected: leaving it there, which the next mechanic would have had to undo. Cost if wrong: one import path.
- Before that move, Stryker on the price in `program.ts`: 86.88 % killed, 23 survivors, 6 without coverage (exit 0). Survivors: the price of the cookings, of `reforge`, of the lightings with a flint, of a bare `sharpen` and `patch`, a rank of extraction. Gaps that stood before; the exhaustive comparison of prices covers this change.
- `priceOfKind` and `revealedByEnd` keep one shared case "nothing" for the kinds that cost or reveal nothing, since no field says it. Rejected: reading an optional field (a missing one is silence again); a new required field on every row (more than the task asks).
- In the check of a program the refusal at run time of an unknown kind stays (`kind satisfies never` in the `default` that throws), so malformed input is refused as before. Rejected: a switch with no `default`, which would return nothing for it.
- `run.ts` hands the rest of the actions to `landUse` through a type that `landUse` must exhaust. Rejected: naming each of them in `run.ts` too, the same list twice.
- The test does not fail when the compiler reports a place the list lacks. Rejected: requiring equality, since tables of the screens and the data would then have to stand in the list. Cost: a new forced place may stay off the list; D-1070 names this as unchecked.
- D-1070 holds rows 1 and 2 of the settlements in one decision, since both answer what happens where an entry is missing. Rejected: the guideline alone, which would leave the invariant with no decision to derive from.

**Foundation entries**

- D-1070 (new) — `row 1` and `row 2`; its pair of examples is `the cycle's`. EN: a new action or condition without an entry at a listed place does not compile; the list stands once, and what the data or the shape tells gets no entry. PL: nowa czynność albo warunek bez wpisu w miejscu z listy nie przechodzi kompilacji; lista stoi w jednym miejscu, a to, co mówią dane albo kształt, nie dostaje wpisu.
- Invariant `new-mechanic-entries` (new, by a test) — `row 1`. EN: at each listed place the compiler refuses a new kind that has no case there. PL: w każdym miejscu z listy kompilator odrzuca nowy rodzaj, który nie ma tam przypadku.
- Rule „Gdzie dochodzi nowa mechanika” (changed) — `row 2`. EN: the one list of places, with what is read instead of entered. PL: jedyna lista miejsc, razem z tym, co się odczytuje zamiast wpisywać.
- Invariant `content-identifiers` (changed) — `row 3`. EN: no code of the browser outside the data names a creature either. PL: żaden plik przeglądarki poza danymi nie nazywa też zwierzęcia.
- Part map — `the cycle's`. EN: the new test belongs to the part `simulation`. PL: nowy test należy do części `simulation`.

**Problems observed** (outside the task, not corrected)

- Code that still tells some actions by name in one place each, where a new action of that sort would be answered as an ordinary one: `flintUsed` and `toolKindsTaken` in `landing.ts` (which actions spare or wear a flint, sharpening), `campProgramFor` and `hungerOf` in `camp-pick.ts` (feeding and eating at the camp), the lines on `patrol` and `eat` in `run.ts`. They are rules of one named action, not common places of the kinds, so they are not in the list.
- `sweep` plays no camp and no enchanted thing. The comparison above played the camp and all four enchantings, but not the two reference programs with enchanted gear; whether the two full measurements on GitHub are needed for them is the orchestrator's to settle.
