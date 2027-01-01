PASS ab3fbf2192fc018cbd06360ada41c43c5d440abf

Review of the return step, range `76ab191fe..ab3fbf219`: one commit, four files, *Verification* of D-375, D-443 and D-1577 and nine `decision:` lines. No binding sentence, product code or assertion changed.

## Critical

None.

## Important

None.

## Minor

None.

## What was compared

- **Every line added to a test.** Opened each test and compared its assertions with the quotation.
  - D-1575 in `camp-walk.test.mjs`: the rule is never counted and is barred with "nie ma tu obozu".
  - D-1575 in `carried-journey.test.mjs`: what the load of a game with the map solved adds, in three documents, beside the same documents unsolved.
  - D-1575 in `journey-signposts.test.mjs`: one clause of the game-map sentence at each of four tests, three of the lines new; and the two additions at the walk of two rules, which goes farther out and home to the camp. The quotation runs wider than the single test because the template has it begin at the start of a sentence; the clauses are all held between these tests and `camp-walk`. This also settles the Minor finding of the fix review.
  - D-375: a run on a map equal with both directions. D-1576: the program check refuses an opposite direction and a list of lands. D-1579: neither direction holds on a map; its numbers and missing unit are held in `data.test.mjs`.
- **The parts named as unchecked are unchecked.**
  - D-375: the tests see the candidates and the distance, never the draw among them.
  - D-443: no chronicle or „Teraz” test uses `away`; only the sentence function and the editor are tested. The code does what the entry says: `startWords` in `src/browser/view/now-lines.ts` calls `actionSentence`.
  - D-1577: the tests call `ruleConditionFault` and the words of the view, not a run or a journey. Both reach it through `ruleFaults`.
- **Entries whose *Verification* stays as it was.** D-1576 and D-1579 (`none`) and D-1575 (the turn back alone) agree with the tests found.
- **Settlements 1-9.** Each stands, in the binding sentences, where the return report says: D-443, D-1576, D-1577, D-118, D-375, D-118 with D-548, D-988 with D-290, D-1578, D-1579. The projected entry is D-1575, with the third condition.
- **The form.** The new sentences follow the template. No pair of examples is due for the three new unchecked parts, since their boundary is clear and tests hold the rest of each entry.

## Declined to judge

- The conditions in a fight without a permanent test: the merge review's Minor finding, outside this range.

## Checks

- `git rev-parse HEAD`: the given head; `git status --short`: clean.
- `git diff 76ab191fe..ab3fbf219`, test files: only comment lines added.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors; it compares each quotation with its entry.
- `gh run view 53158121749`: success on this head, all five jobs.
- Not run: the test files and a browser walk. The range holds comments and foundation text alone, and CI ran the tests on this commit. No fault was planted in the code, so that the tests fail on one rests on reading their assertions.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-118, D-290, D-306, D-320, D-548, D-988, D-1578: the sentences on „Wędruj” and the three conditions, to check the places of the settlements; not read whole.
- `.the-way/elements/decisions/template.md`, "Verification", and `.the-way/task-cycle/skill/return_step.md`: the rules the step follows.
- `wander.ts`, `activity-start.ts`, `journey.ts` in `src/browser/sim/`, `now-lines.ts`, `camp-lines.ts` in `src/browser/view/`: whether the entries say what the code does.
- `tests/sim/data.test.mjs`, `tests/sim/land-bounds.test.mjs`, `tests/view/journey-signposts.test.mjs`, `tests/view/rule-pick-view.test.mjs`, in part: tests the return report relies on.

## Working copies

None made.

## Unread material

None of the dispatch: the task, the return report and the six entries were read whole.

## Searches not found or unclear

None.
