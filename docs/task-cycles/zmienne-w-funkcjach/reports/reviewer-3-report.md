PASS 4902ef62150c02033c74bf8d02bdab24acf723f1

# Review of slice 3 (b3f1ed890..4902ef621)

Blocking: 0. Minor: 1. Out of scope: 2 (both under Declined to judge).

The load passes `variables` and `nextVariableId` of a function to the program check, both or neither. Values of uses in the player's list are checked against the list's functions, those of the copy and its base against their own. I found no crafted input that throws or reaches the game unchecked. The version stays 44, as the section of the plan gives.

## Findings

### Critical

none

### Important

none

### Minor

1. `guidelines/coding-saved-game.md`, section "Funkcje i numery ich reguł", the new paragraph on values. It says a use holds `values` with one value for each variable, and that the key is absent in a use of a function that never had a variable. It does not say that a use of a function that lost its last variable is admitted both with `values: {}` and with no `values` key.
   - Why it matters: a reader could take `values: {}` to be required there, and a later change could make the load refuse the other form.
   - Evidence: `checkUseValues` in `src/browser/sim/variable-check.ts` returns early where `values === undefined && own.length === 0`, whether or not the function has `variables`. The test "functions with variables and filled uses come back ..." asserts both forms (`for (const use of [{ use: 4, values: {} }, { use: 4 }])`).

## Declined to judge

These are outside this slice. Both are states made by an act of the game that the load refuses (against D-386). No screen reaches them, since no screen makes a variable before Slice 12. I did not read the rest of the plan, so I could not confirm which slice covers them; the orchestrator should check that the plan holds both.

- Out of scope: `editFunction` and `editFunctionInCopy` (`src/browser/sim/function-acts.ts`) with a content that adds a variable leave the uses without a value for it, and the saved state is refused as `shape`. This is item 12 of the task, an act of editing and not of loading.
- Out of scope: `unfoldUse` and `unfoldUseInCopy` on a use whose thing does not fit a rule store a part with `misfit: true`, and the saved state is refused as `shape`. D-1143 has the button stand off there; `unfoldRefusal` does not yet ask about values.
- Probe for both: `reviewer-3-probe.test.mjs` beside this report. Copy it to `tests/sim/`, build, and run `node --test tests/sim/<file>`. Its lines `editFunction adds a variable`, `editFunctionInCopy adds a variable`, `unfold list` and `unfold copy` print `REFUSED shape`. Its lines `saveAsNew` and `saveInto` are refused only because they start from the misfit unfold; with a fitting value they load.
- Its line `run 400` also prints `REFUSED shape`. This is no fault of the change: the character dies on a map that the fixture marks as solved, and a plain program with no function is refused the same way.

## Against the task, foundation and guidelines

- Items 12 and 15 of the task, as far as the load goes: variables and values are written and read back from the list, the copy, the base and a loop; documents without variables load as before (the untouched tests of `saved-game.test.mjs` pass).
- No invariant test was changed. The new refusal test is marked `saved-game-reader` and `save-version`; I saw it fail on a broken check (below).
- D-547: a gone thing as a value round-trips in the list and in a loop. A gone initial value of a variable has no round-trip test in this slice; the check reads it by the same reader as a value.
- Guidelines: the shared functions of `document-checks.ts` are used, the refusal is the loader's own, comments say why, Prettier and ESLint pass. Keeping version 44 while the shape grows departs from "Wersja podnoszona razem z kształtem" only until Slice 4, which the section of the plan orders.
- Walk: the report's "none" agrees with the change.

## Checks

All in a worktree of the head, compiled with `tsc -p tsconfig.sim.json` and `tsc -p tsconfig.browser.json` (exit 0). `npm run build` there failed (exit 1), because the worktree holds no `node_modules` for the path that `scripts/build.mjs` names; the two compiler runs stand in for it, and the bundle of the page was not built.

| Check | Result |
| --- | --- |
| `node --test --test-concurrency=2 tests/sim/saved-game-functions.test.mjs tests/sim/saved-game.test.mjs` | 120 pass, 0 fail |
| `variable-check.ts` with `&& variables.length <= MOST_VARIABLES` removed, then `node --test --test-name-pattern="ill-formed variables" tests/sim/saved-game-functions.test.mjs` | fails with `the list: eleven variables`; restored |
| Probe of game acts followed by save and load | as under Declined to judge; runs of 0 to 200 minutes, ended run, loop, fitting unfold, save into and as new, discard: load |
| `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree) | 0 errors |
| `npx prettier --check`, `npx eslint` on the two code files | exit 0 |

Not run: `npm test` and `tests/quality` (the gate is CI's).

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/sim/variable-check.ts` whole, parts of `program-check.ts` (stored readers, `checkFunctionUse`, `checkUseValues` callers) and `document-checks.ts`: what the load hands its keys to.
- `src/browser/sim/function-acts.ts` (make, unfold, edit, delete) and `program-functions.ts` (`expandedProgram`, `plainProgram`): which states the game's acts make (D-386).
- D-1143, D-1201, D-1202 in `foundations/decisions.md`: whether an unfold of a misfit value is allowed.
- `scripts/build.mjs`: why the build failed in my worktree.

## Working copies

A git worktree at `.runs/reviewer-3/wt` of the task's worktree; removed with `git worktree remove --force`, pruned, and `.runs/reviewer-3/` removed. The probe is kept beside this report. The reviewed worktree is at the head and clean.

## Unread material

`src/browser/sim/saved-game.ts` (changed file) was read at the passages around the change and the copy, loop and state readers, not whole. `guidelines/coding-simulation-module.md` was not read (`coding-saved-game.md` replaces it for the changed source file). `tests/sim/function-fixture.mjs` and `saved-game-fixture.mjs` were not read. The foundation entries the handoff lists, `guidelines/coding.md`, `coding-saved-game.md` and `testing.md` were read whole. No row of the task or the plan was missing from the handoff.

## Searches not found or unclear

none
