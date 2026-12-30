FAIL f424de47e501b27a098d9149854e73f435afe857

Review of the return step, range `bd8b07a63..f424de47e`.

## Critical

none

## Important

### 1. D-1231 loses its pair of examples for the pick on the screen, and no test holds that part (blocking, within the task)

- **Place:** `foundations/decisions.md`, D-1231, *Verification* (now `none`); `tests/sim/walk-things.test.mjs:229`, the new test with the line `decision: D-1231`.
- **What is wrong:** at the base D-1231 carried a pair of examples, both about the pick on the screen: complies „Obchód” with one thing and no fields over its targets, violates „+ jeszcze jedna rzecz” at „Wyczuj”. The return step removes the pair and writes *Verification* `none`, which means "no unchecked part". The new test reads the check of a program and the load of a saved game only. It never draws the pick, though the scope of D-1231 names browser-view.
- **Why it matters:** the violating example the entry held can now be built with every test green, and the entry tells the next reviewer there is nothing left to compare. The player would see a button for a second thing at „Wyczuj” that the game does not hold. The part had a pair at the base and now has no invariant, no test and no pair (WAY-419).
- **Evidence:** a trial in a worktree of the head. In the built `dist/browser/view/rule-pick.js` the condition `"kind" in action && isWalkTo(action) ?` was changed to `"kind" in action && (isWalkTo(action) || action.kind === "sense") ?`, so „Wyczuj” is given the fields and the button. Then:
  `node --test --test-concurrency=2 tests/view/walk-fields.test.mjs tests/view/rule-pick-view.test.mjs tests/view/rule-picks.test.mjs tests/view/spells-pick.test.mjs tests/view/program-editor.test.mjs tests/view/extraction-pick.test.mjs tests/view/archetype-picks.test.mjs tests/view/suppressed-pick.test.mjs tests/view/pressure-pick.test.mjs tests/view/repair-pick.test.mjs tests/view/action-suggestion.test.mjs tests/sim/walk-things.test.mjs`
  gave 186 pass, 0 fail. The other test files were not run on the broken code. No other file under `tests/` names „+ jeszcze jedna rzecz”.
- **Ways to mend:** a case in `tests/view/walk-fields.test.mjs`, with a line `decision: D-1231`, that opens the pick at „Wyczuj” and at another action with a target and finds no field and no „+ jeszcze jedna rzecz”; then `none` is true. Naming the part unchecked and putting the pair back is the weaker way.

## Minor

1. `tests/sim/walk-feasibility.test.mjs`, head comment, *Controls*: the edited paragraph still ends "a going started where no revealed tile holds the resource", one resource, beside its new wording "holds some of each". The report says every other place found is still true. No reader is led to wrong code by it.

## Declined to judge

none

## What was compared and holds

- D-26: the clause `tests:` is gone rightly. Each part it described has a test with a line `decision: D-26`, opened and read: one move toward the nearer of two campfires, passed over with none or on one, staying on the one reached, and no second campfire on a tile (`tests/sim/campfire.test.mjs`); a campfire and a burning stick on another tile not warming (`tests/sim/world.test.mjs`).
- The new test of D-1231 holds the program and the saved game: with „Wyczuj” keeping `besides` in the built check, that test alone fails.
- The mended refusals: `loadOf` gives the document its time, and the new test asserts that a right program loads through the same helper, so `shape` now comes from the program. The activity test uses the same time.
- The order case now has the nearer single things, so a walk that reads its first thing alone stops at step 1 and fails it (read, not run on its own).
- The added lines `decision:` for D-1230, D-1232 and D-1141 stand at tests that hold the quoted sentences.
- D-310, D-1141, D-1230 and D-1232 read against the code of `walk-things.ts`, `walk-targets.ts`, `checkWalk` and the fields: no disagreement found.
- No invariant test changed in what it checks; `walk-target` and `walk-feasibility` changed in comments. No product behaviour changed, so no walk is due; the author's judgment agrees with the diff.

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD` | the head given |
| `node …/typescript-compiler/bin/tsc -p tsconfig.browser.json` in the worktree | no error printed, `dist/browser` written |
| `node --test --test-concurrency=2` on `walk-things`, `walk-target`, `walk-feasibility`, `campfire`, `world` (`tests/sim/`) and `walk-fields` (`tests/view/`) | 81 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| Trial: fields at „Wyczuj” in the view | 186 pass, 0 fail: the break goes unseen (finding 1) |
| Trial: „Wyczuj” keeping a second thing in the check, `node --test tests/sim/walk-things.test.mjs` | 1 fail, the test of D-1231; 14 pass |

Exit codes of piped commands were not read on their own; the counts are from their output.

Not run: `npm run build` failed in the worktree, which had no `node_modules` of its own (`MODULE_NOT_FOUND`), so the compiler of the parent worktree was called directly. ESLint, Prettier, `check_instructions.py`, `tests/quality`, `tests/browser/`, `tests/invariants/` and the whole `npm test` were not repeated; CI is the final gate.

Check commands over 15 minutes: none.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md`, "Verification": what `none` means and when a pair or a clause `tests:` goes.
- `guidelines/testing.md` and `guidelines/coding.md`: the change alters tests and comments.
- D-26, D-310, D-1141, D-1230, D-1231, D-1232, each whole: the entries the change writes.
- `src/browser/view/rule-pick.tsx`, `src/browser/view/walk-fields.tsx`, `src/browser/sim/program-check.ts`, `variable-check.ts`, `walk-things.ts`, in part: whether the entries say what the code does.
- `tests/sim/campfire.test.mjs`, `tests/sim/world.test.mjs`, in part: the tests of D-26.

## Working copies

- `.runs/review-return/wt`, a worktree of the head: removed with `git worktree remove --force` and pruned.
- `.runs/review-return/`, with two copies of built files: removed.

## Unread material

none

## Searches not found or unclear

- A test that „Wyczuj” or another action shows no fields of things: not found (finding 1).
