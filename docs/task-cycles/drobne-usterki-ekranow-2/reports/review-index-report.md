PASS 3648af4d5e44a5d19594cc242ec0959c77358df8

Completes the review of the whole change, b6d9a9f5d7ff489e693b4cc6857061964208f2c1..3648af4d5e44a5d19594cc242ec0959c77358df8, with the index of the selection read whole. It adds to `review-whole-report.md` and `review-fix-report.md`.

The branch stood at 1938ba82de548ffa08ee9a4f4a9c7d20fa2762cf when I built the index, one commit after the head judged. That commit changes `foundations/decisions.md` in the *Verification* of D-27 alone, a field the index does not hold, and the two copies of the skill `loop2-play`; no source, test or guideline. So the index is that of 3648af4d too. This verdict is not a review of 1938ba82.

## The index

- Decisions in the index: 472 — 82 listed in full, 390 by heading alone. All read: the binding sentences of the 82, the questions of the 390.
- Decisions of the index read whole: 35.
  - Before this report, 7: D-147, D-308, D-309, D-334, D-335, D-336, D-503.
  - For this report, 28: D-20, D-27, D-40, D-43, D-47, D-62, D-71, D-75, D-78, D-81, D-82, D-83, D-84, D-88, D-92, D-122, D-132, D-140, D-141, D-143, D-291, D-320, D-322, D-396, D-421, D-518, D-527, D-720.
- I also searched the whole log for „Teraz”, „Potem”, „Autorzy grafiki” and the window or section of the credits, and read the lines found in the decisions not opened whole.

## Findings

### Critical

none

### Important

none

### Minor

1. `tests/browser/credits-window.test.mjs`, the line `decision: D-27` — the requirement the test stands for, „✕” on no text of the list, stands in no entry of the foundation. D-82 says that what a test needs of the requirement it checks stands in the foundation. The cited sentence of D-27 gives only that the list scrolls in the window; the sentence on „✕” stands in the styleguide alone. Consequence: a reader who follows the test's reference finds the scrolling and not the reason for the assertion. The task mandates this placement (*Settlements to record*, row 4: "guidelines: styleguide"), so the change does what was settled. The expectation is also a relation of two rectangles that the product's code does not compute, a source D-82 allows, so I grade it as a matter of the reference. Within the task (To do 5).

Counts: blocking 0; Minor 1; out of scope 0.

The out-of-scope Minor finding of `review-whole-report.md` stands: the list in D-75 does not name the new scenario, at 1938ba82 either.

## What the decisions say of the change

- D-71, D-20, D-141, D-140: a run that goes on picks its next ordinary action in the final combat minute, and the pause of a discovery is taken after that minute has finished. So „Teraz” has an action or a wait to name there, as the change relies on.
- D-122, D-322, D-320: at a stop at a discovery the scene keeps its colours and shows its badge with the current action; „Teraz” now names the same action. The stop at the first attack (D-143) comes in the attack minute, where „Teraz” still names the fight.
- D-62, D-132: the end of a map run keeps its precedence in `nowLine`.
- D-308, D-309, D-518, D-527: the signs of the rules, the animation of the pick and the step of a rule that cannot start read `ruleSigns` or the pick, not „Teraz”, and the change leaves them alone.
- D-336, D-291: in the resolution minute the row now names a rule, so it takes its icon and a click, as in every other minute.
- D-27, D-40, D-43, D-47, D-396, D-421: the list scrolls in the window; the block keeps its background and frame; the new rules hold no value outside the tokens and no `outline`, and stand in `credits.css`, where D-421 puts them; „✕” keeps 48 px in the phone layout and nothing scrolls to the side.
- D-75, D-78, D-81, D-83, D-84, D-88: the browser test comes with a defect only a browser shows, fails without the fix, protects one behaviour in two named layouts and stands in the directory of its level.

## Declined to judge

- The commit 1938ba82: outside the range named.

## Checks

- `python -B .the-way/elements/common/decision_index.py --output .runs/review-whole/index.txt` with `--section` for "Combat", "Screen of a map run and the end-of-run window", "Rule panel and the signs of a rule" and "Look of the browser view: styleguide, controls, pictures and fonts", `--part browser-view --part simulation` and `--decision` for 147, 334, 335, 27, 396, 272, 20, 71, 92, 141 and 132 — the index written.
- Search of `src` for the callers of `nowAndNext` and `nowLine`: the rows and the plaques alone.
- No test was run for this report; the runs stand in the two earlier reports.

## Working copies

`.runs/review-whole/` of the task worktree, with the index and the text of the opened decisions: removed. `git status` is clean.

## Unread material

Decisions of the index read whole: 35 of 472. No decision that bears on the change stayed unread. D-272, which the task names as unchanged, I read by its binding sentences.

Of the guidelines, still not read whole, as `review-whole-report.md` lists them: `guidelines/styleguide-browser-view.md`, `guidelines/testing.md` and `guidelines/coding.md`. The glossary is not read, and the invariants other than rule-state-from-pick, action-in-progress and function-and-file-size are read by name and part alone. `guidelines/coding-browser-module.md` and `src/browser/AGENTS.md` have been read whole since.

## Searches not found or unclear

none
