# Author report: the merge of main

**Status:** done. Merge commit `c918c152e`, parents `7930d9bb3` and `396d8ab68` (PR 330). Not pushed.

## The conflict

`src/browser/sim/game.ts`, in `passMinutes`, where a completion gives the recipe of its map. PR 330 moved the question "was the run completed, and does the map teach a dish" into `withRecipe(run, map, …)` of the new `map-recipe.ts`. This task had made `map` null for a journey.

Resolved to PR 330's call, asked only where there is a map: `map && withRecipe(finished.run, map, …)`. A game map keeps its recipe; a journey, whose return also counts as a completion of the run, gives none.

## What git merged by itself

Nothing else needed a change. Checked against the journey:

| Moved by PR 330 | On a journey |
|---|---|
| `wantedFromLoot` in `dressing.ts` (how much of a carcass is taken) | called by the loot of a beaten creature alone; nobody attacks on a journey |
| `carcassNotBrought`, `inSightAtOnce`, `rule-faults.ts`, `fault-marks.ts` | serve the signs of rules, which a journey does not get (question 7) |
| `firstDefenceTurn` with the repertoire (`combat.ts`, `run-readouts.ts`) | takes a map run alone; the suppression it once read itself comes with the repertoire |
| `isRecipe` in `map-recipe.ts` | words of the page, no run |
| „Opraw”, untouched by the move | run once on a journey: the cook sets off with a wolf's carcass and after 20 minutes holds 3 pieces of meat and no carcass |

The version of the saved game stays 49. The table of files in `guidelines/coding-simulation-module.md` holds the rows of both sides.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm run -s typecheck`, `npm run -s build` | 0 | |
| `npx eslint` and `npx prettier --check` on the files the merge changed | 0 | |
| `node --test --test-concurrency=2`, 76 files, through the queue: recipe, dressing, carcass, loot, faults, signs, combat, encounters, discovery, journey, import cycles, and the tests that read the moved functions | 0 | 1164 pass |
| `npm test -- <file>`, one by one: `tests/quality/test_function_and_file_size.py`, `test_guideline_tables.py`, `tests/invariants/test_new_mechanic_entries.py`, `test_simulation_isolation.py` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `node compare-runs.mjs --base <396d8ab68> --change . --seeds 1-20 --workers 4` | 0 | 4380 runs, 0 differ between main and the merge |

Not run: the whole suite, as ordered. The comparison on seeds 1–500 was not repeated; it stands for the code before the merge.

**Working copies:** `.runs/author/` held `base`, a git worktree of `396d8ab68` (removed with `git worktree remove --force` and `prune`), and two scripts; all removed.

**Reaches beyond the dispatch:** none. **Problems observed:** none.

## Own-work check

| Requirement of the handoff | Check | What it showed |
|---|---|---|
| Both sides hold in `game.ts` | the resolved lines against both versions; `map-recipe.test.mjs` and the journey tests; 4380 map runs against main | the recipe of a map is given as on main, the journey tests pass, 0 runs differ |
| The rules PR 330 moved hold for a journey as for a map | the diff of PR 330 in `src` read whole, each moved function followed to its callers; „Opraw” run once on a journey | the table above; that a journey never reaches the loot, the signs and the defence turn was read from the code, and no test of its own was added for it |
| The test files the merged code affects | chosen by name and by a search for the moved functions | 1164 pass, none failed and none was run again |
| The saved game's version | `SAVED_GAME_VERSION` in `saved-game.ts` | 49 |

„Opraw” was tried twice: the first try set off with a mage, who cannot dress a carcass and so waited; the second, with a cook, gave the meat. The probe was a script, now removed, and is not kept as a test.

**Unread material:** the changes of PR 330 in `tests/sim/rule-faults.test.mjs` and `tests/sim/rule-signs.test.mjs` were run, not read. Its commits and its request were not read beyond the titles.

**Searches not found or unclear:** none
