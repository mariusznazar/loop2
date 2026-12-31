# Author report: przebieg-podrozy

**Status:** done with concerns (the concerns stand under "Problems observed"; none blocks).

## Commits (branch `task/przebieg-podrozy`, base `9f21e54c9`, not pushed)

- `b75fae9be` feat: let a character of the camp go on a journey and come back or die
- `3ee5d1031` test: hold the course of a journey and carry version 48 of the saved game
- `712072ec8` docs: record how a journey starts, counts its ways and ends
- `00cf22131` test: check the way round the camp where only its first step decides
- `533fb6e2b` docs: name the journey and the walk to the camp where the camp and the steps are described
- `9df932678` refactor: keep what every run starts with in a file of its own
- `4d598edfc`, `e953709be` test: the picks of Ruch hold the new action

The first commit alone does not pass the size rule (`run.ts` 815 counted lines) nor the tests that commits 2, 7 and 8 update; the branch tip does.

## How it is built

- `GameState.journey` is one optional value (`JourneyRun` and its record, own `ruleCounts`, pause, discovery, rest of real time). The writer of the saved game drops it, so a saved document has no foreign key; `zapis-podrozy` adds the one field.
- `ground.ts` answers where tiles lie and what they hold for both grounds, a list of map tiles or the world of a journey. The rules that worked on a map's list now go through it. `journey.ts` sets off, restarts, ends, pauses and advances a journey; `camp-walk.ts` holds „Idź — obóz”; `run-start.ts` holds what every run starts with.
- `journey.ts` lends the state to the minute loop of the manual run with the journey's own counts, then gives the manual run's fields back.

## Files changed (added, removed)

```
2	2	.agents/skills/loop2-scene-art/SKILL.md
2	2	.claude/skills/loop2-scene-art/SKILL.md
33	18	foundations/decisions.md
1	1	foundations/glossary.md
4	0	guidelines/coding-simulation-module.md
1	1	guidelines/styleguide-browser-view.md
1	0	src/browser/sim/action-price.ts
13	6	src/browser/sim/activity-start.ts
5	3	src/browser/sim/attack-cooldown.ts
22	25	src/browser/sim/branch-actions.ts
2	2	src/browser/sim/branch-ranks.ts
3	1	src/browser/sim/camp-pick.ts
19	0	src/browser/sim/camp-walk.ts
10	9	src/browser/sim/combat.ts
2	2	src/browser/sim/cooking.ts
1	0	src/browser/sim/data/action-nouns.ts
17	1	src/browser/sim/data/actions.ts
1	0	src/browser/sim/data/movements-doings.ts
1	0	src/browser/sim/data/skills.ts
16	12	src/browser/sim/extraction.ts
11	10	src/browser/sim/fed.ts
2	2	src/browser/sim/furnace.ts
77	43	src/browser/sim/game.ts
10	14	src/browser/sim/gathering.ts
23	10	src/browser/sim/gear.ts
202	0	src/browser/sim/ground.ts
83	30	src/browser/sim/journey-paths.ts
4	0	src/browser/sim/journey-world.ts
413	0	src/browser/sim/journey.ts
26	20	src/browser/sim/landing.ts
13	3	src/browser/sim/loop-state.ts
7	5	src/browser/sim/loop.ts
3	2	src/browser/sim/program-check.ts
40	43	src/browser/sim/program.ts
11	11	src/browser/sim/programs.ts
20	12	src/browser/sim/revealing-events.ts
4	2	src/browser/sim/run-end.ts
6	3	src/browser/sim/run-record.ts
101	0	src/browser/sim/run-start.ts
130	151	src/browser/sim/run.ts
9	4	src/browser/sim/saved-game.ts
16	7	src/browser/sim/skills.ts
26	33	src/browser/sim/spells.ts
16	8	src/browser/sim/surroundings.ts
21	13	src/browser/sim/trip.ts
52	6	src/browser/sim/types.ts
10	9	src/browser/sim/understanding.ts
29	19	src/browser/sim/walk-targets.ts
15	27	src/browser/sim/world.ts
1	1	src/browser/view/character-screen.tsx
1	0	src/browser/view/end-window-lines.ts
1	0	src/browser/view/scene-actions.ts
3	3	tests/sim/body.test.mjs
134	0	tests/sim/camp-walk.test.mjs
2495	0	tests/sim/carried-document-48.mjs
8	0	tests/sim/carried-fields-48.test.mjs
1	1	tests/sim/carried-save.test.mjs
44	4	tests/sim/carried-versions.test.mjs
1	1	tests/sim/cooling.test.mjs
1	1	tests/sim/craft-and-tend.test.mjs
16	4	tests/sim/data.test.mjs
1	0	tests/sim/former-names.test.mjs
1	1	tests/sim/held-items.test.mjs
327	0	tests/sim/journey-beside.test.mjs
96	0	tests/sim/journey-fixture.mjs
107	9	tests/sim/journey-paths.test.mjs
556	0	tests/sim/journey-run.test.mjs
202	0	tests/sim/journey-tiles-run.test.mjs
1	0	tests/sim/program-closed-lists.test.mjs
1	1	tests/sim/rule-signs.test.mjs
1	1	tests/sim/saved-game-dish.test.mjs
1	1	tests/sim/saved-game-fight.test.mjs
5	3	tests/sim/saved-game-fixture.mjs
2	2	tests/sim/saved-game-pieces.test.mjs
4	4	tests/sim/saved-game-spells.test.mjs
11	3	tests/sim/saved-game.test.mjs
63	0	tests/sim/simulation-inputs.test.mjs
11	8	tests/sim/surroundings.test.mjs
1	1	tests/view/body-row.test.mjs
2	0	tests/view/doing-movements.test.mjs
3	2	tests/view/fed-end-window.test.mjs
2	0	tests/view/icons.test.mjs
2	0	tests/view/program-editor.test.mjs
2	1	tests/view/rule-pick-view.test.mjs
1	0	tests/view/rule-picks.test.mjs
1	0	tests/view/scene-picture.test.mjs
```

## Checks run

| Command | Exit | Result |
|---|---|---|
| `npm run typecheck`, `npm run -s build` | 0 | at the tip |
| `npx eslint` on every changed file of `src` and `tests` | 0 | at the tip |
| `npx prettier --check` on the changed files of `src`, `tests`, `guidelines` | 0 | `foundations/decisions.md` and `loop2-scene-art/SKILL.md` differ from Prettier's form at the base too, and were left so |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `npm test -- tests/quality/test_function_and_file_size.py` | 1, then 0 | failed: `run.ts` 815 lines of at most 800; passed after `run-start.ts` was split off |
| `npm test -- tests/quality/{test_guideline_tables,test_styleguide_length,test_quality_invariants}.py` | 0 | |
| `npm test -- tests/invariants/{test_new_mechanic_entries,test_simulation_isolation,test_simulation_type_check,test_cross_part_imports}.py` | 0 | |
| `node --test --test-concurrency=2`, files named by hand, about 130 of `tests/sim` and 8 of `tests/view` | 1 | 2103 tests, 1 failed: `rule-pick-view.test.mjs` listed the actions of Ruch without the new one |
| the same command, the rule and program screens, saved game, carried fields, journey | 1 | 1011 tests, the same one failed again: the test also counts the cells (6, now 7) |
| `node --test tests/view/rule-pick-view.test.mjs` | 0 | 17 pass after both corrections |
| the same command, 557 further tests (balance overlay and trace, furnace, data, action and knowledge screens) | 0 | 557 pass |

Earlier in the work: a run of 28 files had 736 tests, 5 failed, all lists of the actions that lacked the new one (rows of the data, repeats of icons, two in the program editor, picks of rules). They were extended.

**Tests written first.** The tests of the journey cannot run on the base: they import `journey.js` and `camp-walk.js`, which it lacks. So each was seen to fail by breaking one line of a copy of the build and running only its file:

| Broken | Tests that failed |
|---|---|
| surroundings always those of the camp tile | 4: temperature of the tile, tile left and entered in the minute of the entry, pick by the land entered, Martwa strefa |
| camp no longer avoided by a way | first run: only the one of equally near goals. The test of the way itself stayed green, so I added a case where the first step decides; now both fail |
| a character on a journey counts as at the camp | 3: at the camp until „Zakończ”, camp work and food, gear |
| counts of the manual run not given back | 1: a journey and a manual run do not touch each other |
| the journey written to the saved game | 1 |
| a tile of a journey never renews | 1 |
| the end checked with no step onto the camp | 13 |
| the camp does not take over satiety and nature energy | 1 |

`purchaseOpen` was not broken on purpose; `journey-beside.test.mjs` reads it going, paused and ended.

### Same map runs before and after

- `node compare-runs.mjs --base <base> --change <change> --seeds 1-500 --workers 5`, exit 0: 77 reference programs, 33 maps, 219 pairs, **109 500 runs, 45 977 589 game minutes, 26 090 226 events, 0 differ**. It compares the whole state at the end and every event.
- The script takes one difference out: it asserts that `walkToCamp` counts 0 in the record of the run and drops it, and drops the action from the full Understanding the harness fills from each build's data.
- That run used the build of `712072ec8`. After it only the move of code into `run-start.ts` touched `src`; on the build with the move, seeds 1–20 gave 4 380 runs, 0 differ.
- The comparison notices a broken rule (90 runs each): temperature a degree lower, 56 differ; no skill suppressed, 35; powers of enchanted things not suppressed, 15; nothing broken, 0. A further break, tiles of a map that never renew, did not end in several minutes; I stopped it, so it shows nothing.
- `enchanting.ts` is untouched, so no two full measurements are due.
- Kept beside this report: `compare-runs.mjs`, `compare-result.json`, `compare-sensitivity.sh`, `compare-sensitivity.txt`.

**Longer than 15 minutes:** the full comparison took about 59 minutes with 5 processes and shared the computer with other work. It has a switch of its own, `--workers`, and took some 5 cores.

**Not run:** the whole suite, the whole directories `tests/sim` and `tests/view`, and the full gate, as the handoff orders; the browser tests, since no screen changes. No long measurement is left to the orchestrator.

## Own-work check

| Requirement | Held by |
|---|---|
| Setting off, its refusals, trip plan, map program | `journey-run`, `journey-beside` |
| Minute of a journey, pause, discovery, counts | `journey-run`, `journey-beside` |
| Actions without bounds, ways round the camp, ties | `journey-tiles-run`, `journey-paths` |
| „Idź — obóz” | `camp-walk`, `data`, `fed-end-window` |
| Return, death, „Zakończ”, „Restart” | `journey-run` |
| Not at the camp; gear; ranks | `journey-beside` |
| Saved game 49, document 48 carried | `carried-fields-48`, `carried-versions`, `journey-beside` |
| One program home over a border of lands with its loot, another to a death | `journey-run` |
| Border of lands: body by the tile left, pick by the land entered, suppression included | `journey-run` |
| Same state, seed and program: the same minute by minute | `journey-run` |
| Requester: the rules judged anew by the new tile in the minute of the step | `journey-run`, line 284 |
| Requester: no "will never run" sign on a journey | the code alone: a journey runs on an empty set of signs and its state has no field for them; no test asserts it by name. On a map the sign's absence is in `camp-walk` |

**Walkthrough:** none. The change alters no behaviour a user sees: no screen lets the player set off, and no Understanding a player can reach holds „Idź — obóz”, so no pick shows it.

## Foundation entries

| Entry | Mark | English | Polski |
|---|---|---|---|
| D-170 | row 1 | The program a character sets off with becomes its map program. | Program, z którym postać wyrusza, staje się jej programem na mapę. |
| D-1166 | rows 2 and 9; the tie of „Przywołaj” is the cycle's | A way passes the camp by where one as short does; of equally near goals the one reachable without the camp wins, then row and column. „Przywołaj” settles ties by row and column too. | Droga omija obóz, gdy równie krótka to pozwala; z równie bliskich celów wygrywa ten bez wejścia do obozu, potem wiersz i kolumna. „Przywołaj” też rozstrzyga remis wierszem i kolumną. |
| D-453 | row 3 | Gear cannot be changed on a journey until „Zakończ”. | Wyposażenia w podróży nie zmienia się do „Zakończ”. |
| D-200 | row 4; the last sentence is the cycle's | Ranks are bought in a pause or after the end and act from the next start. A journey of one character does not close the purchases of another. | Rangę kupuje się w pauzie albo po końcu, a działa od następnego wyruszenia. Podróż jednej postaci nie zamyka zakupów innej. |
| D-71 | row 5 | The return is checked in place of completion, so a death in that minute is a death. | Powrót sprawdza się w miejscu rozwiązania, więc śmierć w tej minucie jest śmiercią. |
| D-1010 | row 6 | After a return and „Zakończ” the camp takes satiety and nature energy of the end; otherwise those of the start hold. | Po powrocie i „Zakończ” obóz przejmuje sytość i energię natury z końca, a w innym razie zostają te z wyruszenia. |
| D-290 | row 7 | „Idź — obóz” stands right after „Idź — wędrowcy”. | „Idź — obóz” stoi zaraz po „Idź — wędrowcy”. |
| D-368 | row 8 | Its minutes join „W drodze”. | Jej minuty liczą się do „W drodze”. |
| D-1160 | projected | Every start draws a new world, „Restart” included. | Każde wyruszenie losuje nowy świat, „Restart” też. |
| Glossary, „at the camp” | projected | A character on a journey is not at the camp. | Postać w podróży nie jest w obozie. |
| D-387 | the cycle's | On a journey the body cools by the temperature of its tile. | W podróży ciało stygnie według temperatury swojego kafelka. |
| D-389 | the cycle's | The picture band shows no character on a journey. | Pasek z obrazkiem nie pokazuje postaci w podróży. |
| D-128 | the cycle's | An action no event reveals yet is marked so and is not known in a new game. | Czynność, której nic jeszcze nie odsłania, ma oznaczenie i nowa gra jej nie zna. |
| D-58, D-120 | no mark | Only *Verification*: a gap the new tests close is removed. | Tylko *Verification*: znika luka, którą zamykają nowe testy. |

No new number was used. The definition of the project keeps three entries for later tasks; the parts this code makes true are not written, because the task gives them to tasks 4, 7 and 9.

## Reaches beyond the dispatch

- `guidelines/coding-simulation-module.md`, `guidelines/styleguide-browser-view.md` and both copies of `loop2-scene-art/SKILL.md`: table rows of the new files and the list of walking actions, as they state what changed.
- Decision quotations in `body`, `cooling`, `craft-and-tend`, `held-items`, `rule-signs` and `body-row` tests: only the quoted sentence changed, no assertion.

## Working copies

All stood in `.runs/author/` and are removed: `base` (a git worktree at the base, removed with `git worktree remove --force` and `prune`), `change`, `mut`, `cmp` and small scripts.

## Other places that state what changed:

Searched all tracked files outside `.the-way` for „Idź — wędrowcy”, `walkToWanderers`, `purchaseOpen`, `notRevealedYet`, versions 48 and 49 of the saved game, "at the camp when/where/if", "manual map run, going", „podróż”.

- Changed: D-389, the glossary, the style guide, both copies of the scene skill, the file table of the simulation guideline.
- Named only: `guidelines/coding-browser-module.md:349` says the purchase is closed while a manual run goes on. It stays true; the journey joins it with the screen of the journey. D-720 lists the walks without „Idź — obóz”: the sentence does not fit the limit of 600 words, and the scene already plays the ordinary step from the data.
- Repeats merged: the searches of tiles by distance in `spells.ts`, `branch-actions.ts`, `walk-targets.ts`, `gathering.ts` and `world.ts` now ask `ground.ts`. No drifted repeat was found.

## Unread material:

Read in part, by search and the lines around: `guidelines/styleguide-browser-view.md`, `guidelines/coding-browser-module.md`, `loop2-scene-art/SKILL.md`, the older `carried-*.ts` files and `saved-game.ts` outside the version, the writer and the reader of the run.

## Searches not found or unclear: none

## Choices, the way rejected, the cost if wrong

- One value `GameState.journey`. Rejected: the shared field `run` (every reader of the manual run would have to tell the two apart) and separate top-level fields. If wrong: `zapis-podrozy` moves one field.
- Purchases close for the travelling character alone. Rejected: closing the whole game, as a manual run does. If wrong: one condition in `purchaseOpen`.
- The seed of a journey comes from the last seed and the real time, and updates the last seed. Rejected: a second chain of seeds. If wrong: one function.
- „Restart” after a return does not hand satiety and nature energy to the camp; only „Zakończ” does, as on a map. If wrong: one branch in `restartJourney`.
- A campfire lit on the camp tile cannot be reached without ending the journey. Rejected: an exception, since any entry ends it by the task.
- `ActionDef.notRevealedYet` marks the action no event reveals. Rejected: an event that never comes. `pierwsza-podroz` removes the mark.
- The refusal of gear reads „Podróż jest niezakończona. Wyposażenie zmienisz po jej zakończeniu.” The wording is mine, after the one of a manual run; no screen shows it yet.

No invariant's test was changed.

## Problems observed

- A rule passed over for a suppressed skill gives the reason „wygaszone na tej mapie” on a journey too (`SUPPRESSED_ON_MAP`). No player can see it yet; the wording belongs to `pierwsza-podroz`.
- What a reset of the game does to a journey going on is untouched; the task leaves it to `zapis-podrozy`.
- Until then a journey going on is lost when the game is loaded, and the character stands at the camp with the chest already less what it took. No player can set off, so nothing is lost today.
