PASS f145f8d3f3275997085a9373cd6f8295f82b82c2

# Review of the return step, ce1b8f26..f145f8d3

## Critical

none

## Important

none

## Minor

1. `foundations/decisions.md`, the entries D-305 (binding paragraph on when a problem is in sight, and *Verification*), D-295 and D-306 (*Verification*): the replaced sentences stand on lines of several hundred characters inside paragraphs wrapped at about 100, and D-305 goes on with a line broken after „The mark”. The rendered text reads the same; only the next diff of these paragraphs is harder to read. Evidence: `git diff ce1b8f26..f145f8d3 -- foundations/decisions.md`. In scope, not blocking.

## What was verified

- **D-305, the changed binding sentence, agrees with the code and the task.** `faultInSight` in `src/browser/sim/rule-faults.ts` gives a contradiction at once, a covered rule when it could start and the covering rule wins, and a threshold only when the stock of every lacking item has reached `stopsAt` (no live rule gathers it) and `wouldStart` holds. *To do* 3 asks for the same. With the wait removed from the built code, six results of the tests fail (probe 3), so tests hold the new part.
- **Parts taken out of the pairs of examples** (WAY-419): each was compared with a test.
  - D-288, D-306: the click on the mark, the only button of a row, a click beside the mark: `tests/view/rule-fault.test.mjs`.
  - D-295: one mark, unfolding, the first rule from the top: `tests/view/rule-fault-both.test.mjs`.
  - D-305: pace, order of rules, chest, no restart of the count, game state, earning loop and judging: `tests/sim/fault-marks.test.mjs`, `fault-marks-kept.test.mjs`, `rule-faults.test.mjs`, `rule-faults-reference.test.mjs`.
  - D-396: the touch field, in a row and in a folded header: `tests/browser/screen-layout.test.mjs` measures `touchAreasSmallerThan48` in both states (read, not run).
  - D-482, D-810: `tests/sim/shared-condition.test.mjs`, `tests/view/tutorial-shared-condition.test.mjs`, `tests/view/program-panel-advice.test.mjs`. What no test holds (a step that pauses the run, the order of the parts, a drag alone) stays in the pair of D-810.
  - D-811: the folding of the lines and „no other row”: `tests/view/rule-fault-both.test.mjs`; the look of the line stays in the pair.
- **The lost texts of D-306** are back, compared with the branch before the merge (`ce1b8f26^1`): the *Rationale* sentence and „for the click on the mark, unknown”.
- **The two strengthened tests**, which the author had not seen failing, fail when their behaviour breaks (probes 1, 2 and 4).
- **The search for other places** repeated with „other two reasons”, „missing pieces alone” and „holds no button”: no place keeps the old wording.
- No invariant test, product behaviour, guideline or reserved choice is changed; no screenshot is among the commits. The author's judgment that nothing a user sees changes agrees with the diff: the one product file changed is a comment in `src/browser/program-panel.css`.

## Declined to judge

- Whether a tap near the mark in a folded header lands as intended on a phone (the comment at `src/browser/view/rule-row.tsx:114`, which the author names as unchecked): behaviour of the feature's code, not changed in this range, and it needs a browser.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 error, 0 warn.
- `git diff --check ce1b8f26..f145f8d3`: no output.
- A script compared the 255 `decision:` quotations of D-288, D-295, D-305, D-306, D-396, D-482, D-810 and D-811 in `tests/` with the text of `foundations/decisions.md`: all found.
- `node --test --test-concurrency=2` on `rule-fault`, `rule-fault-both` (view), `rule-faults`, `fault-marks` (sim): 87 passed, 0 failed, in the copy before any probe.
- `node --test --test-concurrency=2` on `rule-editor`, `program-panel-advice`, `tutorial-shared-condition` (view), `shared-condition`, `fault-marks-kept`, `rule-conditions`, `rule-faults-reference` (sim): 205 passed, 0 failed, in the worktree.
- Probes, each a change of the built file in the copy, then the same four files or the view files among them:
  1. `dist/browser/view/rule-list.js`, `openGroupFault`: `rules.find(` to `rules.findLast(`: 1 failed, „after the group unfolds, its explanation stands under the first faulty rule”.
  2. `dist/browser/view/rule-fault.js` without the `onClick` that stops the event, together with `clickedBody` of `rule-row.js` returning true: 2 failed, the tests of the click on the mark of a rule and of a group. The first change alone fails nothing, since `clickedBody` guards the same thing; the code has two guards and the behaviour stays.
  3. `dist/browser/sim/rule-faults.js`: `return stopped && ` to `return `: 6 failed.
  4. `rule-row.js`, `RowText` that never asks to open: 1 failed, the test with the new check of a click beside the mark.
- Not run: `tests/browser/screen-layout.test.mjs` and any other browser check (the handoff forbids a browser now; the range changes only comments there); the whole suites, typecheck and build (the handoff forbids them; CI is the gate).
- No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/sim/rule-faults.ts`, `src/browser/sim/shared-condition.ts`, parts of `src/browser/view/tutorial-tracker.ts` and of the built `rule-row.js`, `rule-list.js`, `rule-fault.js`: to compare the entries with the code.
- The test files named above: to find what holds each part taken out of a pair.
- `guidelines/testing.md`: the range changes tests.

## Working copies

`.runs/review-return/` under the worktree held a copy of `dist/` and `tests/`, one script and one text file; removed. `.runs/measure/` untouched.

## Unread material

- `guidelines/testing.md`: read, except the rows of the table of trust boundaries, which the change does not touch.
- The *Verification*, *Rationale* and *Rejected* of D-288, D-306, D-396 and D-482: read as the diff shows them; the unchanged parts outside the diff not read.

## Searches not found or unclear

none
