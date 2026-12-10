# Findings of the spec's review (the reviewer's words)

### 1. "Non-goals" excludes work the change has to do and contradicts "Goals"

Where: `spec.md`, "Goals and non-goals", lines 20 and 23 against line 14.

- Line 20 gives as a non-goal "The numbers of „Kontra”, „Zwinny odskok” and the new thresholds of „Unik przed ciosem” (task, *To do* 14)". The task makes choosing exactly these numbers part of this change: *To do* 14 has the cycle pick them by a computation of combat, shown in the merge request's description, and *Acceptance criteria* holds the condition they must meet. *To do* 1 and 14 say the numbers of *To do* 1 are only a starting point.
- Line 23 gives as a non-goal "Everything the task puts out of scope or answers in *Questions to settle*". The answers in *Questions to settle* are the substance of the change: rows (Q1), the share (Q2), the fourteen trees (Q4), erasing judgings (Q6), the tiles (Q7), „Cofnij” and the sentence of D-287 (Q8), the content of the trees (Q11), the condition on „Odskocz” and „Kontra” (Q12–Q14). Goal 1 (line 14, a take-back erases every judging) is the answer to Q6, so the same section states it as a goal and as a non-goal.

Why it goes wrong in the build: the spec's form gives "non-goals" the meaning "what the change deliberately does not do". A planner who takes the section at its word plans no step for the computation of *To do* 14 and may keep the starting numbers of *To do* 1 untested.

What the two lines evidently mean, and what would resolve the finding: the spec does not settle these (they stay as the task gives them, the numbers of *To do* 14 included, which the change still chooses). So line 20 should not stand as a non-goal of the change, and line 23 should exclude only the task's *Out of scope* and the ways the task did not choose.

No other finding.
