FAIL f5478deab4e0e7e2de923f173a9d7b52148ebff3

# Review — slice 16 (25c95db93..f5478deab)

## Findings

### Critical 1 — removing `withUsesOf` makes the reader of saved games throw on crafted input

- Place: `src/browser/sim/carried-save.ts` `withCopyKept` (pass removed), with `src/browser/sim/function-copy.ts` `savedAsNew` (`if (saved && !changed.has(each)) return each;`).
- What is wrong: `withUsesOf` did more than bring values over. It re-read each use of the kept program through `carriedUse`, which runs `checkStoredProgram` against the list's functions, and turned a use the list does not allow into a gone part. `programBroughtTo` checks nothing. When the list's function and the copy's function under one number differ in `kind` (list `camp`, copy `map`, copy unchanged against its base), `savedAsNew` shares the number with the list. The kept map program then uses a camp function, and `throughTheLoad` refuses the game.
- Result of the probe: on base 25c95db93 the document is carried, the kept program "Las (z wyprawy)" holds `{gone:"F"}` and is named in `programsWithGone`. On head f5478deab `carriedSave` throws `carried game: the load refuses it as shape`. The control case (same kind) gives the same result on both.
- Why it matters: the saved game is the task's trust boundary, and `carried-save.ts` states the reader "throws for no value of a document". The slice's goal says the reader behaves as before. A damaged or edited save now stops the whole carrying instead of costing one rule. The executor's claim "the second pass changed nothing / the two cannot differ here" is false. Its 704-pair probe varied only variables, never the function's kind. The five test files of the slice pass, so no test holds this case.
- Evidence: `.runs/task-cycles/zmienne-w-funkcjach/reports/reviewer-16-probe.mjs`. It is run as `node reviewer-16-probe.mjs <root of a built checkout>`; the build used was `tsc -p tsconfig.browser.json`.
- A fix needs a test with this document. Restoring the pass, or making the kept program's use of a function the list holds under another kind become what it was before, both keep the old behaviour. The other ground on which `checkFunctionUse` refuses a use, rule numbers at or above the compose bound, was probed with a huge rule id on the list function: head and base agree there.

### Minor 1 — a third spelling of the value of a use stays

`src/browser/view/variable-values.tsx:165` has `action.values?.[variable.id] ?? variable.initial`, which is exactly `valueInUse`, the helper this slice made to leave one reading. The plan names only `valueWords` and `valueOf`, and the executor named this line. It is a one-line change.

## Checked and found right

- `usesGoneValue`: the per-rule form in `namesWithGone` equals the removed per-program one.
- `madeFunctionName`: the same taken set (list, or list and copy) and the same fallback name as both former places.
- `variable-edits.ts` and `variable-choice.tsx`: `partAt` (asks no value) and `namedPartAt` keep the two former behaviours apart. `numberWords` and `valueIn` give the former text. `withMarkAt([rule], …)` marks the same parts as `markedRule` for the places `placesToChoose` gives. The only visible difference is the text of an internal throw.
- The `setProgram` comment agrees with `withCopyReplaced` (`counters` and `sameRules`).

## Declined to judge

- A current-version game that loads with a map run whose copy and list disagree on a function's kind, then keeps the copy at a reset or "save as new": that path (`reset-scope.ts`, `programs.ts`) never ran `withUsesOf` and is unchanged by this slice; outside the range. I did not probe it.
- `variable-picks.ts` has its own reading of a mark: the plan does not name it.

## Checks run

- `tsc -p tsconfig.browser.json` in worktrees of head and base — exit 0 both. (`npm run build` there exits 1 only because the copy has no `node_modules` of its own; not repeated, the executor's build passed.)
- `node --test --test-concurrency=2 tests/sim/carried-functions.test.mjs tests/sim/carried-versions.test.mjs tests/sim/function-uses.test.mjs tests/sim/function-copy.test.mjs tests/sim/import-cycles.test.mjs tests/sim/variable-edits.test.mjs tests/sim/kept-copy.test.mjs` (head) — 172 pass, 0 fail.
- Through the shared queue: `node --test --test-concurrency=2 tests/view/variable-choice.test.mjs tests/view/function-make.test.mjs tests/view/function-variable-rows.test.mjs tests/view/variable-values.test.mjs tests/view/variable-list.test.mjs` (head) — exit 0, 55 pass.
- Probe of the reader on head and base — shows Critical 1.
- Not run: the full gate (CI's), eslint, prettier, the size rule and the foundation check (the executor reports them passing; I did not repeat them), a browser walk (no drawing change).

## Reach beyond the dispatch

- `carried-outings.ts` (`copyOf`), `kept-copy.ts`, `function-copy.ts`, `function-uses.ts`, `programs.ts` (`withCopyReplaced`), `program-check.ts` (`checkFunctionUse`), `tests/sim/carried-functions.test.mjs` (first 140 lines and test names): to verify the removal and the comment.
- `tests/sim/variable-edits.test.mjs`, `tests/sim/kept-copy.test.mjs` and five view tests: run on suspicion, outside the slice's *Checks*.

## Working copies

- `.runs/reviewer-16/head` and `.runs/reviewer-16/base` (git worktrees): removed with `git worktree remove --force`, then pruned.
- `.runs/reviewer-16/` keeps `probe.mjs`, `probe2.mjs` and the build and test logs. The probe is copied to `reports/reviewer-16-probe.mjs`.

## Unread material

none. `guidelines/coding.md`, `coding-simulation-module.md`, `coding-saved-game.md`, `testing.md` and `styleguide-browser-view.md` were read whole; the diff departs from no rule of them beyond what the findings say. `testing.md` (Trust boundaries) is why the fix of Critical 1 needs a test under `saved-game-reader`.

## Searches not found or unclear

none

---

# Review of the fix (f5478deab..efcba46a6)

PASS efcba46a6c65ab3c7fde8e6d3e236ac855684b23

The first line of this file is the verdict on f5478deab; this section is the verdict on the fix.

- **Critical 1 — fixed.** `withUsesOf` and its pass in `withCopyKept` are back: `carried-save.ts` equals the base 25c95db93, and in `carried-programs.ts` the function body equals the base, with its comment now saying why it is not `programBroughtTo`. The other merge there (`usesGoneValue`) stands. The probe on efcba46a6 carries the camp case with `{gone:"F"}`, named in `programsWithGone`, as the base did; the control case is unchanged.
- **The new test** (`tests/sim/carried-functions.test.mjs`, "a use in the program kept from a closed map run is a gone element ... of the other kind") holds the case: with `src/` of f5478deab and the test of efcba46a6 it fails with `carried game: the load refuses it as shape`; on efcba46a6 it passes.
- **Broken by the fix:** nothing found. No new finding in the fix diff, and no other place states what it altered.
- **Minor 1** (`variable-values.tsx:165`) remains; it is not in the findings file and blocks nothing.
- **Note, outside the fix, blocks nothing:** the executor names `reset-scope.ts:85`, which calls `keepCopy` without this check. It is the line already under Declined to judge above; not probed.

Checks: `tsc -p tsconfig.browser.json` exit 0; the probe; `node --test --test-concurrency=2` on carried-functions, carried-versions, function-uses, function-copy, import-cycles, kept-copy and variable-edits of `tests/sim/` — 173 pass, 0 fail; the new test on the old source — fails as above. Not repeated: view tests (the fix touches no view file), eslint, prettier, the size rule, the foundation check (the executor reports them passing), the full gate.

Read for this review: `task-cycle/review/fix.md`, the findings file, the executor's "Return" section.

Working copy: `.runs/reviewer-16/fix` (git worktree), removed with `git worktree remove --force`, then pruned.
