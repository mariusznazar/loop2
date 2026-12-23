# Executor report, slice 19

- **Status:** done with concerns
- **Commit:** 192abf2c (base 563bf931)

## Files changed (added / removed)

- balance/character.mjs 115 / 21
- balance/progression.mjs 61 / 19
- balance/stock.mjs 17 / 10
- tests/balance/progression-character.test.mjs 211 / 69
- tests/balance/progression-feed.test.mjs 119 / 24
- .claude/skills/loop2-balance/SKILL.md 18 / 3 and the identical .agents copy

balance/threads.mjs and tests/balance/threads.test.mjs are in the slice's *Change* and were not changed: the threads call `programStocksInput` and `seedRunsOf`, which now take the map, and the workers run `fedAttempts`, which now goes through `withThings`. See "Own-work check".

## Concerns

1. `tests/balance/pieces.test.mjs` (in *Checks*, not in *Change*) has 2 failing cases, the same 2 as on the base: "a program measured after a stock starts each map run with the pieces of that stock in its backpack" and "the stock the mode progression brings out holds the pieces its manual runs made, with their numbers and wear, beside the counts". The file makes a club in a mage's program (line 207), which the mage no longer makes (D-562); that cause is my reading, the failure on the base is measured. It needs a fix outside this slice.
2. Base failures in my *Change*, repaired here: 5 cases of progression-character.test.mjs ("unknown skill toolmaking", D-562 replaced the tree) and 1 of progression-feed.test.mjs ("an item no map lays ..." made a club). Measured on a worktree of 563bf931.
3. `foundation_check.py` without `--skip-test-citations` reports 1 error: invariant `craftsman-first-maps` reads `test` and no test cites it. My diff touches neither the invariant nor any citation of it. Not run on the base.
4. A test of the branch effect in stock runs changed what it observes. The mage now makes nothing that is kept piece by piece, so "club blows +5" cannot be seen. Both branch cases now use the passive branch `keenEye` and assert that the chest differs from the chest without it.

## Checks

| Command | Result |
|---|---|
| `npm test -- tests/balance/progression-character.test.mjs` | failing first (9 of 13, 5 of them as on base), then exit 0, 13 pass |
| `npm test -- tests/balance/progression-feed.test.mjs` | failing first (2 of 17: the new fed case, the base club case), then exit 0, 17 pass |
| `npm test -- tests/balance/progression.test.mjs` | exit 0, 38 pass |
| `npm test -- tests/balance/threads.test.mjs` | exit 0, 10 pass |
| `npm test -- tests/balance/craftwork.test.mjs` | exit 0, 16 pass |
| `npm test -- tests/balance/pieces.test.mjs` | exit 1, 8 pass, 2 fail (concern 1) |
| `cli`, `check-map`, `gear` test files of tests/balance | exit 0 |
| `tests/quality/test_function_and_file_size.py` | OK |
| `git diff --no-index` of the two SKILL.md copies | prints nothing |
| `npx prettier --check balance tests/balance`, `npx eslint balance tests/balance` | clean |
| `foundation_check.py --skip-test-citations` | 0 errors |
| `check_instructions.py` | 0 error, 0 warn |

The first failing run of the new fed case failed on the made-up programs' map ("no program counts on feedWall"), not on the assertion; the test was corrected before the code. Its assertion was then seen failing with `thingsAmong(...)` replaced by `[]` in `feedOf`. The opener case was seen failing with `listMapId: opener` removed. Both mutations were restored.

The two SKILL.md files were not run through `prettier --write`: the base version already fails `prettier --check`, and writing reformats tables the slice does not touch.

Not run: the full gate (`npm test`), any `progression` measurement, StrykerJS.

## Own-work check

Requirement most likely unmet: "one thread and many give one result" with things, since no case of threads.test.mjs has a craftsman's thing. One-off probe (`reports/executor-19-probe.mjs`, run from the worktree root as `node .runs/executor-19/probe.mjs`): a fed attempt whose candidate wears a club, on made-up maps, `programStocks` on 1 and 3 threads. Result: `runs 4, fiber 0, moss 1, feeder probeMill`, equal on both. The same probe: the largest raw list of a reference program after the meeting map is 23 pieces (`ravineClub`), below the chest capacity of 60.

## Walk

None. The change alters what the `progression` command measures and one clause of its sentence; the handoff allows tests only and forbids a measurement without the human's signal, and a map after the meeting map needs the whole chain before it. Left unchecked: the real command's output on a map after Zbocze, and whether the real stocks gather the ingredients (the task's control before the full measurement).

## Choices

- Things are made in `balance/character.mjs` from `craftwork.mjs`; `stock.mjs` still takes plain lists, and `programStocksInput` hands it the raw ones. Rejected: opening the recipes inside stock.mjs, which would hide the list from its callers.
- `programStocksInput` and `runStocks` take `mapId`; a measurement takes `listMapId` where the stock was brought out for another map (the opener). Rejected: deciding by the measured map, which would make things in the opener's comparison from leftover ingredients.
- In a fed attempt, "the candidate's best program goes with its things" means: before each of the candidate's runs, the craftsman's things of its gear and take list that it does not already hold are made from the chest, and the gear ones are put on. Non-craftsman gear (bandages) stays as before. Made things that survive stay in the chest or on the character, as the game leaves them, and count as already made when the measured character's things are made. Rejected: stripping them from the final stock. Cost if wrong: a measured character could wear a piece already used in a supplier chain.
- The fill target of a feed is the raw list of the candidate's take list plus the things of its gear, cut to what its stock held.
- Attempts from an empty chest are unchanged: a candidate there goes without things.
- No permanent threads case added. Cost if wrong: a future divergence between the thread paths for things would go unnoticed.
- The sentence under the first table now says that a craftsman's thing is brought out as its ingredients and made from them.

## Adaptations

- The plan's test "the same program on the meeting map" is made with `measureProgram` on `slope` with a hand-written stock.
- tests/balance/progression-character.test.mjs: `gearMaker` (crafted clubs) and the Workshop solving condition of a club were replaced by `gearGatherer` / `gearForager` and a condition of one stick. The expectations changed because the list now holds raw ingredients (D-477) and the mage makes no club (D-562). No `decision:` line was dropped.

## Reaches beyond the dispatch

- task.md lines 91-93 and the match list for "przestawi|ladder" (point 9 heading and line 104): to see how a fed supplier serves a thing and whether the trial move of the meeting goes through data or `ladder`.
- plan.md: one search for the fed-attempt wording, count of matches only; its text was not read.
- D-438, D-448, D-468, D-477, D-483 and invariants instrument-game-agreement to balance-instrument-threads, read whole in one output; the recipes of items and the branches of skills in product data.

## Working copies

- `.runs/executor-19/` (edit and probe scripts, logs) and `.runs/executor-19/base` (worktree of 563bf931 with its own `npm ci`): both removed; `git worktree prune` run.

## Other places that state what changed

Searched tracked files outside `.the-way` and `foundations/` for "wear the gear", "gear it/the program names", "one piece of each item", `programStocksInput(`, `wornFromStock(`. Changed: the balance skill (both copies, "What a reference program names" and the fed paragraph), the header of stock.mjs and progression.mjs, the doc comments of the changed functions, the sentence of `renderProgression`. Left as still true: SKILL.md lines near 197-209 and 370. Foundation entries (rows 3, 18, 19 of the plan) are not in this slice's *Change* and were not edited. No repeat was found.

## Unread material

guidelines/testing.md lines 155-281 (outside the named ranges). Otherwise none.

## Searches not found or unclear

none
