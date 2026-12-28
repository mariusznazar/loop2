FAIL cc4564513a6c512fb68c4eb7db3bc0ad2069b169

Range reviewed: 0fb06f6e..cc456451, the Foundation entries and slices 1 and 3-15 (slice 2 had its own review).

## Findings

### Critical

None.

### Important (blocking)

**1. The gate is red: a simulation file outside the data names the item `flint`.**

- **Place:** `src/browser/sim/camp-pick.ts:159-165`, the local `const flint = action.kind === "flintCampfire";` and its two uses.
- **Slice and commit:** slice 5, 8e4bfdea.
- **Reasoning:** the invariant `content-identifiers` (D-18) lets no TypeScript file of `src/browser/` outside the data name content. Its test scans whole words of the code, so the name of a local variable counts. The file breaks the invariant's check, and CI, which a merge requires, stops on it.
- **Evidence:** `node --test tests/sim/content-identifiers.test.mjs` at the head: exit 1, 5 of 6 pass, message `src/browser/sim/camp-pick.ts names the item flint by its identifier "flint"`. At the base 0fb06f6e the same file passes 6 of 6. No behaviour of the game is wrong; another name of the variable is enough.
- **What it hides:** Stryker's initial run fails on the same test, so Stryker can judge no mutant of this change until it is fixed.

### Minor

2. **The reader's check of a character key in canonical form has no test.** `carriedCamp`, `src/browser/sim/carried-save.ts:722`, `String(id) !== key`. The mutant to `false` survives `saved-game-camp.test.mjs`. With it, a key such as "01" in a damaged document would write over the entry of character 1. Slice 2's review already named it. Slice 2.
3. **Carrying an unreadable save loses the satiety and nature energy of a completed manual run that waits for „Zakończ”.** The character comes to the camp with the values it set out with, while closing the same run by a reset of the maps gives it the run's (`reset-scope.ts:136-139`). Probe: 12 carried where the run held 79.4. Players meet it at the next raise of the save version if a run waits then. Spans slices 2 and the reset's slice.
4. **`src/browser/sim/data/camp.ts` has no row in the table of `guidelines/coding-content-data.md`,** the only data file without one. Slice 1 (6da5d8e1).
5. **`byItem` in `src/browser/sim/saved-game.ts` repeats the loop in `chest`** (lines 447-453), which could call it. Slice 2.
6. **A comment stands over the wrong thing in `tests/view/page-saved-game.test.mjs`.** The new helper `caughtUp` was put between the comment on the click on „Pokaż podpowiedzi od nowa” and the test it describes.
7. **The `decision: D-22` line in `tests/sim/saved-game-camp.test.mjs` quotes more than its case holds:** the case does not show that no draw of a map run moved. `simulation-randomness.test.mjs` holds that.
8. **Under the notice „Przeliczam zdarzenia” the page can still be scrolled by the wheel or a finger.** `src/browser/view/catching-up.tsx` stops focus and scrolling keys only. Found by reading; not tried in a browser.
9. **The camp tests each repeat the same small helpers** (`frozen`, `flint`, `store`, `entry`, `game`).
10. **Two comments of `src/browser/sim/types.ts` (lines 98 and 100) still speak of the flint of the backpack alone,** though at the camp the flint of the chest serves too.
11. **D-250 names only the earning loops as going on through a pause;** the camp now does too. Incomplete, not false.

Outside the task: none.

## Declined to judge

- A crafted save with a satiety near 1e308, or a campfire at the largest safe integer that is then fed, loads, and the game's own next save of it is refused. The satiety of a map run already behaves so at the base; whether the load should bound them is the author's decision.
- The number of mutants above 25 in the runs of slices 5 and 7, and the missing browser walk of the plan's To do 8 on the team card in slice 9: matters of the cycle, for the orchestrator.

## Parts neither checked nor named: (WAY-419)

none

## Changed tests of invariants

`simulation-randomness` (sentence and test widened by the camp's seed), `catch-up-state` (sentence with the campfire; tests in `camp-together.test.mjs`), `save-version` and `saved-game-reader` (cases in `carried-versions`, `saved-game-camp`, `saved-game*`), `simulation-inputs` (cases added). None was weakened.

## Checks the product gives this review:

- **Stryker:** run once, `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/camp-state.ts"` (20 mutants): exit 1 in the initial run, because of finding 1. No mutant was judged by Stryker.
- **In its place, my own script** (the mutants of Stryker's instrumenter, one at a time, against named test files; not the product's check):

| Range | Caught | Caught by the memory limit | Caught by the time limit | Alive |
|---|---|---|---|---|
| `chest-leave.ts`, whole | 30 | - | - | 1 |
| `saved-game.ts` 1901-2035 | 88 | 5 | 0 | 5 |
| `camp-state.ts`, whole | 19 | 0 | 0 | 1, caught by the start tests |
| `carried-save.ts` 703-735 | 29 | 0 | 0 | 2 |
| `reset-scope.ts` 136-148 | 5 | 0 | 0 | 1 |
| `loop.ts` 588-692 | 38 | 0 | 19 | 12, 4 lines of them run again below |
| `loop.ts` 638, 669-684, with `catch-up.test.mjs` | 16 | 0 | 0 | 3 |
| `loop.ts` 692-767 | 83 | 0 | 1 | 4 |

  Of those alive, two show a missing case: finding 2, and `saved-game.ts:2026`, where the mutant `(line) => undefined` would refuse a sound report of the camp with two characters, since `saved-game-camp.test.mjs` loads a report of one line only (I did not try the mutant on the other test files). The rest make no difference that a player or a save could meet: the `true` values of `HUNGER_CAUSES`, of which only the keys are read, texts of errors, empty lists of events and equal behaviour.
- **These numbers replace earlier ones.** My first runs had no memory limit. A mutant in an endless loop took the computer's memory to 0.6 GB free, and a second time to 0.1 GB, because a limit of Node's heap does not bound memory outside the heap. I threw away every result of those runs except `chest-leave.ts`, which ended before them, and repeated the rest under a limit of the operating system (3 GB a process, the tree ended with it), one run at a time, with at least 15 GB free throughout.

## Checks

All in copies of the head under `.runs/review-whole/`, on this computer.

| Check | Result |
|---|---|
| `node --test` over all 518 files of `tests/sim` and `tests/view`, in parts | 1 failure: `content-identifiers.test.mjs` (finding 1), exit 1; all else passes |
| `node scripts/build.mjs --check` and the build | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| Prettier `--check` and ESLint on the changed code files | exit 0 |
| `tests/quality`: `test_function_and_file_size`, `test_guideline_tables`, `test_styleguide_length`, `test_source_tool_scope`, `test_node_test_selection`, `test_quality_invariants` | exit 0 |
| `tests/quality/test_gate_parts` | exit 1, from my copy, whose `.the-way` is empty; not a result on the change |
| `tests/invariants`: `test_browser_view_focus_outline`, `_framework`, `_token_values`, `test_cross_part_imports`, `test_design_token_contrast`, `test_design_token_sources`, `test_simulation_isolation`, `test_simulation_type_check`, `test_node_script_rules` | exit 0 |
| Same seed, same map run: 59 reference programs, seeds 1-20, base against head | 59 of 59 results identical |
| 3220 crafted actions at the camp in a save, and damaged camps in the carrying reader | no exception; 272 load, 2948 refused |
| 210 random camps and loops: one catch-up, open game minute by minute, random parts | equal |
| 30 days away, 12 characters, in Node | loops 3.1-3.7 s (base 3.0-3.6 s), camp 0.44-0.62 s; under 5 s |

**Not run:** the full gate `npm test` (the handoff forbids it here; CI runs it), so the other tests of `tests/quality`, `tests/invariants`, `tests/balance`, `tests/browser`, `tests/deploy` and the server's are unchecked by me; any check in a browser; the time limit with half the team in loops and half at the camp (the executor measured it). The `loop.ts` mutation range ran 23 minutes, over 15.

## Reach beyond the dispatch

I read the reports of the executors and of slice 2's review, and made four copies of the repository under `.runs/review-whole/`, now removed. My runs without a limit slowed the whole computer, as said above. No tracked file was changed and nothing was committed.

## Unread material:

Read whole: 13 of the 520 decisions of the index of my selection (D-1002 to D-1009, D-240, D-242, D-207, D-69, D-560, the last cut before its end). Of 116 I read the binding sentences; of 404 the heading only, and the headings below about D-62 not at all. Unread whole and bearing on the change: D-18, D-22, D-120, D-206, D-213, D-241, D-246, D-247, D-250, D-386, D-447, D-490, D-503 (binding sentences or diffs only).

Guideline files not read whole: `coding-simulation-module.md` (from line 163), `coding-browser-module.md`, `styleguide-browser-view.md`. The end of the diff of `tests/view/clock.test.mjs` was cut in my reading. `.the-way/project-level/technology/reserved_choices.md` unread; the change adds no dependency.

## Searches not found or unclear:

No report names a browser walk of the plan's To do 8 on the team card.
