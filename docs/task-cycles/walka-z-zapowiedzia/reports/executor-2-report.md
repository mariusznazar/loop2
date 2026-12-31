# Report: executor-2 (Slice 2)

**Status:** done

## Change

Commit `9129f8d9b3fcacfc84723182a6a22de2f85870ca` (slice base `852e6852b`).

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/sim/new-condition.ts` (new: `newCondition`, the check of the keys) | 67 | 0 |
| `src/browser/view/condition-edits.ts` | 2 | 62 |
| `src/browser/view/rule-picks.ts` | 7 | 8 |
| `guidelines/coding-simulation-module.md` (row of the new file in "Files of this kind") | 1 | 0 |
| `tests/sim/new-condition.test.mjs` (new) | 46 | 0 |

`newCondition` moved word for word and is now exported. In `rule-picks.ts` the table `named: Record<ConditionTarget, boolean>` became `lacking: Partial<Record<ConditionTarget, boolean>>`, which lists only `resource` and `item`.

## Checks

| Command | Exit |
| --- | --- |
| `heavy.py -- npm ci` (the worktree had no `node_modules`; the first build and test run failed on the missing compiler) | 0 |
| `heavy.py -- npm run build` against an empty `newCondition` | 0 |
| `heavy.py -- node --test tests/sim/new-condition.test.mjs`, written first: 4 of 4 failed on their assertions (`actual: null`) | 1 |
| `heavy.py -- npm run build` after the move | 0 |
| `heavy.py -- node --test --test-concurrency=2` on the five files of *Checks*: 58 pass, 0 fail | 0 |
| `heavy.py -- node --test tests/sim/new-condition.test.mjs` after the quotation fix: 4 pass | 0 |
| `heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | 0 |
| `python -B .the-way/elements/common/foundation_check.py`, first run: 136 errors, one of them mine (the D-376 quotation of the new test did not begin its sentence; fixed) | 1 |
| the same after the fix: 135 errors, all quotations in test files this slice does not touch | 1 |
| `npx eslint` on the four code files of the commit | 0 |
| `npx prettier --check tests/sim/new-condition.test.mjs` (and `prettier --write` on the four code files left them unchanged) | 0 |

Free memory before the builds and tests was 16 GB; `heavy.py` held its 5 GB threshold.

Not run: the full suite (the cycle's run). `tests/sim/simulation-inputs.test.mjs` imports every module of the simulation and calls every export, the new one included; it is not in *Checks*, so it was not run. Read in its source: a call that throws is recorded and does not fail it.

No long check and no long measurement.

## Own-work check

- Requirement: Slice 3 can add a new sort of target in the simulation alone. Check: added `"probe"` to `ConditionTarget` for a moment and ran `tsc -p tsconfig.browser.json --noEmit`, then restored the file. Two errors, both in the simulation, none in the view: `src/browser/sim/new-condition.ts(44,4)` TS2366 (the switch lacks the case) and `src/browser/sim/carried-programs.ts(276,44)` TS2322. **For Slice 3:** `carried-programs.ts` is a second place a new sort of target has to be handled.
- Requirement: no behaviour changes in the greying of the cells. Check: a probe on a knowing game with no known item printed `hereBelow` and `itemBelow` greyed with „nie znasz jeszcze celu”, `emptyPlace` and `always` not greyed, as the replaced table gives.

## Walk

The slice changes no behaviour a user sees: the function that makes a condition moved unchanged, and the greying of the cells follows the same two cases.

## Choices

- `Partial<Record<...>>` with only the two sorts that can be lacking, over a `switch` or a chain of comparisons. Cost if wrong: a future sort of target that can be lacking is greyed only once someone adds it here, with no type error to remind them. That is what the *Goal* asks for.
- No entry for `new-condition.ts` in the list of places of the rule "Gdzie dochodzi nowa mechanika": it reads the data and the shape, and a new sort of target or a further key already fails the type check.
- The D-423 test lines quote a decision that speaks of "the program editor"; the sentence it holds is now carried out by the simulation's function.

## Other places that state what changed

Searched: `newCondition`, `condition-edits`, `rule-picks`, `ConditionTarget`, `conditionTarget`, `new-condition`, and "takes the first item the character knows", over the repository without `.the-way`, `dist` and `.runs`.

- Changed: the table of files in `guidelines/coding-simulation-module.md`.
- Named only, outside *Change*: `src/browser/sim/data/conditions.ts`, comment of `defaultItem` (lines 37-41), says "the program editor takes the first item the character knows". It still describes what the editor's new condition holds, though the code that does it now stands in `new-condition.ts`.
- No repeat of the moved code was found.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-423 whole and the first paragraph of D-459, for the sentences the new test holds; a search for D-376's numbers in the existing tests.
- `src/browser/sim/gear-places.ts`, `conditionNumber` in `program.ts`, parts of `data/conditions.ts` and `data/gear.ts`: the helpers of the moved function and the expected values.
- `tests/view/rule-picks.test.mjs`, parts of `tests/sim/simulation-inputs.test.mjs`, `tests/sim/import-cycles.test.mjs`, `tests/sim/rule-pick-data.test.mjs`: the form of tests and how the inputs test meets a new export.
- `.runs/heavy/heavy.py`: how the queue waits.
- `.the-way/task-cycle/change/slice.md`, as the method gives.

## Working copies

`.runs/executor-2/` (two scripts, a probe, a copy of `conditions.ts`, logs) and the log `.runs/executor-2-npm-ci.log`, both under the worktree: removed. `node_modules/` and `dist/` stay in the worktree for the later stages; they are what `npm ci` and the build make.

## Unread material

`foundations/decisions.md:12312-12339` was read at the current range of D-306, `12354-12382`, as the handoff gives. `guidelines/styleguide-browser-view.md` was read in parts, whole. Nothing else.

## Searches not found or unclear

- The handoff's *Checks* and the plan do not say that a fresh worktree needs `npm ci` before its first build.
