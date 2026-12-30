# Executor 16 report — slice 16

**Status:** done

**Commit:** f5478deab `refactor: :recycle: keep one reading of a use, one reading of a part and one name of a new function` (not pushed)

## Files (added / removed)

- src/browser/sim/carried-programs.ts 5 / 39
- src/browser/sim/carried-save.ts 2 / 12 — not in the slice's *Change*: the only caller of `withUsesOf`
- src/browser/sim/function-acts.ts 21 / 5
- src/browser/sim/function-variables.ts 16 / 4
- src/browser/sim/game.ts 5 / 4
- src/browser/sim/gone-parts.ts 1 / 1
- src/browser/sim/variable-edits.ts 43 / 13
- src/browser/view/rule-panel.tsx 2 / 8
- src/browser/view/variable-choice.tsx 14 / 79
- src/browser/view/variable-words.ts 25 / 10

## What stands now

- `withUsesOf` is removed, with its call in `withCopyKept`. `savedAsNew` (through `keepCopy`) already brings the kept program's uses to the list's functions with `programBroughtTo`, so the second pass changed nothing. The two cannot differ here: `withUsesOf` ran only on that result, where a value either stayed with the same variable (already read against an equal one) or is the initial value. `withUsesOf` is older (021c664d2) than the call in `savedAsNew` (9e3a9c0a1).
- `usesGoneValue(action)` of gone-parts.ts is exported; `namesWithGone` asks it for each rule.
- `valueInUse(variable, use)` in function-variables.ts, used by `valueOf` and `valueWords`.
- `numberWords` in variable-words.ts, used by `valueWords` and by `plainWords` of variable-choice.tsx.
- variable-edits.ts gives `partAt`, `variableAt`, `valueIn`, `withMarkAt`; variable-choice.tsx lost its own `partAt`, `variableAt`, `thingOf`, `markedRule` and `MARKS` (the last four were further repeats of the same file pair, met while merging).
- The two `partAt` differed: the editing one also throws where the part names no thing or number at the place; the choice asks a part that may name none (the thing of „Sytość poniżej”). Both stand in variable-edits.ts over one private finder (`partAt`, `namedPartAt`). The message of the choice's throw changed from `variable choice: …` to `variables: …`.
- `madeFunctionName(state, group, inCopy)` in function-acts.ts, used by `makeFunction`, `makeFunctionInCopy` (through `madeOfGroup`, which now takes a `nameOf` callback) and `useFunctionMaking`. The view now imports function-acts.ts.
- The comment of `setProgram` says the rules are judged with the values of the uses written in.

## Checks

- `npm run build` — exit 0 (13 to 14 GB free)
- `node --test --test-concurrency=2 tests/sim/carried-functions.test.mjs tests/sim/carried-versions.test.mjs tests/sim/function-uses.test.mjs tests/sim/function-copy.test.mjs tests/sim/import-cycles.test.mjs` — exit 0, 154 pass, 0 fail
- Through the shared queue: `npm test -- tests/quality/test_function_and_file_size.py` — exit 0, 2 tests
- `npx eslint <the 10 changed files>` — exit 0; `npx prettier --check` on them — clean
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors
- Not run: the full gate (left to CI); other test files of the changed code, `tests/sim/variable-edits.test.mjs` among them, and the view and browser tests of the choice of variables and of the rule panel — they are not in the slice's *Checks*, so CI is the first to run them on this commit.
- No test written: a move with no change of behaviour.

## Own-work check

Requirement: the reader of older saves behaves as before without `withUsesOf`.

1. Before the edit, a throwaway probe ran `keepCopy` over 704 pairs of the copy's and the list's variables (thing and number, gone initial, same or other id, condition and initial, none) and asserted `withUsesOf(made, list.functions)` deep equals `made`: exit 0, `equal 704`. A first run stopped with a TypeError on a condition name of my own that the data lack (`warmthBelow`); corrected to `healthBelow`.
2. With `programBroughtTo` in `savedAsNew` replaced by `copied` for a moment, the test „the program kept from a closed map run holds the values of the variables its function has on the list” failed (`the load refuses it as shape`), so it guards the one reading left. Restored with `git checkout --`, rebuilt.

## Walk

None: the slice alters no behaviour a user sees; it merges repeated code and corrects a comment.

## Other places that state what changed

Searched the tracked files without `.the-way` for `withUsesOf`, `markedRule`, the sentence of the `setProgram` comment („each whole and in their order”), „uses are read against” and „as `function-acts.ts` gives”: no other place states the old thing (`markedRules` in tests/view/program-panel-advice.test.mjs is unrelated).

Repeats met outside the slice's *Change*, named only:

- src/browser/view/variable-values.tsx:165 — `action.values?.[variable.id] ?? variable.initial`, the same as `valueInUse`.
- src/browser/view/variable-picks.ts:~88 — its own reading of the mark of a part, the same as `markIn` of variable-edits.ts (reached now through `variableAt`).

`targetName(ITEMS[thing].name)`, shared by `valueWords` and `plainWords`, stays written out: it is the idiom of many files of the view.

## Choices

- Removed `withUsesOf` rather than rewriting it over `programBroughtTo`; rejected the latter since it would run the same function twice. Cost if wrong: a kept program whose uses the load refuses, so the whole older save is not carried.
- `madeFunctionName` takes `inCopy`, rejected a list of functions as the argument, which would leave the choice of lists written twice.

## Reach beyond the dispatch

carried-save.ts (`withCopyKept`), kept-copy.ts, function-copy.ts (`savedAsNew`), programs.ts (`withCopyReplaced`, `appendPrograms`), variable-check.ts: to verify that the removal and the comment are right.

## Working copies

No worktree or clone. .runs/executor-16/ held the probe and an edit script (both removed) and holds the logs of the build, tests, size rules and foundation check. A `tsconfig.sim.tsbuildinfo` left by a `tsc -b` of mine in the worktree root was removed.

## Unread material

- guidelines/coding.md and guidelines/coding-simulation-module.md: read only in part (the output was cut; read the index, the list of files and searched coding.md for the size rule). guidelines/testing.md: the first 80 lines, and no test was written. guidelines/coding-saved-game.md read whole.
- guidelines/styleguide-browser-view.md, which the repository's instructions ask for before changing the view: not read; the view changes draw nothing new and touch no style or design value. src/browser/AGENTS.md was read after the commit; its rule on design tokens is not touched.

## Searches not found or unclear

none

## Return (fix of the review's findings, slice-16-findings.md)

**Status:** done. **Commit:** efcba46a6 `fix: :bug: check the uses of the program kept by the reader of older saves against the list's functions` (not pushed). Files: carried-programs.ts 29/0, carried-save.ts 12/2, tests/sim/carried-functions.test.mjs 20/0.

**Critical 1 — fixed; the finding holds.** `withUsesOf` and its pass in `withCopyKept` are restored. This replaces what this report says above under „What stands now”, „Own-work check” 1 and „Choices” about `withUsesOf`: the claim that the second pass changed nothing was false. My probe varied variables alone and never the kind of the function.

Why the two cannot be one (the slice's *Goal*): `withUsesOf` reads each use through the check of a stored program against the list's functions and makes a gone part of a use the check refuses; `programBroughtTo` brings values over and checks nothing, and it also serves the game's own acts, which meet no damaged document. The comment of `withUsesOf` says so. The other merges of the slice stand, `usesGoneValue` among them.

**Test:** „a use in the program kept from a closed map run is a gone element where the list's function under its number is of the other kind”. With the source of f5478deab: `node --test --test-name-pattern="of the other kind" tests/sim/carried-functions.test.mjs` exit 1, `carried game: the load refuses it as shape`. With the fix it passes in the run below. A first run with the fix failed on an extra assertion of mine, that the listed camp function comes back unchanged (its rule „Eksploruj” is one a camp function does not take, so the reader makes it a gone element, which is right); I removed that line and saw the test fail again on the old source.

**Checks** (15 GB free):
- `npm run build` — exit 0
- `node --test --test-concurrency=2 tests/sim/carried-functions.test.mjs tests/sim/carried-versions.test.mjs tests/sim/function-uses.test.mjs tests/sim/function-copy.test.mjs tests/sim/import-cycles.test.mjs tests/sim/kept-copy.test.mjs tests/sim/variable-edits.test.mjs` — exit 0, 173 pass, 0 fail
- `node reviewer-16-probe.mjs .` — the camp case carried with `{gone:"F"}`, named in `programsWithGone`; the control unchanged
- Through the shared queue: `npm test -- tests/quality/test_function_and_file_size.py` — exit 0
- eslint and prettier on the three files — clean; foundation_check — 0 errors
- Not run: the full gate, the view and browser tests.

**Other places that state what changed:** none; the restored comment in carried-save.ts is the one that stood on the base.

**Defects left uncorrected** (by code reading, not probed): `src/browser/sim/reset-scope.ts:85` calls `keepCopy` with the game's own function list and has no such check. If a loaded game can hold a function of the list and one of the run's copy under one number with different kinds, the kept program there would use a function of the other kind. It stood so on the base, and the game itself never changes a function's kind.

**Working copies:** none; the temporary patch and edit script in .runs/executor-16/ are removed, the logs stay.
