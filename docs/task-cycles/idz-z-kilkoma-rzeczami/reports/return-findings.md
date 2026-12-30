# Findings of the review of the return step (range bd8b07a63..f424de47e), in the reviewer's words

## Important

### 1. D-1231 loses its pair of examples for the pick on the screen, and no test holds that part (blocking, within the task)

- **Place:** `foundations/decisions.md`, D-1231, *Verification* (now `none`); `tests/sim/walk-things.test.mjs:229`, the new test with the line `decision: D-1231`.
- **What is wrong:** at the base D-1231 carried a pair of examples, both about the pick on the screen: complies „Obchód” with one thing and no fields over its targets, violates „+ jeszcze jedna rzecz” at „Wyczuj”. The return step removes the pair and writes *Verification* `none`, which means "no unchecked part". The new test reads the check of a program and the load of a saved game only. It never draws the pick, though the scope of D-1231 names browser-view.
- **Why it matters:** the violating example the entry held can now be built with every test green, and the entry tells the next reviewer there is nothing left to compare. The player would see a button for a second thing at „Wyczuj” that the game does not hold. The part had a pair at the base and now has no invariant, no test and no pair (WAY-419).
- **Evidence:** a trial in a worktree of the head. In the built `dist/browser/view/rule-pick.js` the condition `"kind" in action && isWalkTo(action) ?` was changed to `"kind" in action && (isWalkTo(action) || action.kind === "sense") ?`, so „Wyczuj” is given the fields and the button. Then:
  `node --test --test-concurrency=2 tests/view/walk-fields.test.mjs tests/view/rule-pick-view.test.mjs tests/view/rule-picks.test.mjs tests/view/spells-pick.test.mjs tests/view/program-editor.test.mjs tests/view/extraction-pick.test.mjs tests/view/archetype-picks.test.mjs tests/view/suppressed-pick.test.mjs tests/view/pressure-pick.test.mjs tests/view/repair-pick.test.mjs tests/view/action-suggestion.test.mjs tests/sim/walk-things.test.mjs`
  gave 186 pass, 0 fail. The other test files were not run on the broken code. No other file under `tests/` names „+ jeszcze jedna rzecz”.
- **Ways to mend:** a case in `tests/view/walk-fields.test.mjs`, with a line `decision: D-1231`, that opens the pick at „Wyczuj” and at another action with a target and finds no field and no „+ jeszcze jedna rzecz”; then `none` is true. Naming the part unchecked and putting the pair back is the weaker way.

