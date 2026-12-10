FAIL

# Review of the spec — Specjalizacja w drzewach

Spec: `.runs/task-cycles/specjalizacja-w-drzewach/spec.md`, against `task.md` and the worktree at `aaa97ac4`.

## Findings

### 1. "Non-goals" excludes work the change has to do and contradicts "Goals"

Where: `spec.md`, "Goals and non-goals", lines 20 and 23 against line 14.

- Line 20 gives as a non-goal "The numbers of „Kontra”, „Zwinny odskok” and the new thresholds of „Unik przed ciosem” (task, *To do* 14)". The task makes choosing exactly these numbers part of this change: *To do* 14 has the cycle pick them by a computation of combat, shown in the merge request's description, and *Acceptance criteria* holds the condition they must meet. *To do* 1 and 14 say the numbers of *To do* 1 are only a starting point.
- Line 23 gives as a non-goal "Everything the task puts out of scope or answers in *Questions to settle*". The answers in *Questions to settle* are the substance of the change: rows (Q1), the share (Q2), the fourteen trees (Q4), erasing judgings (Q6), the tiles (Q7), „Cofnij” and the sentence of D-287 (Q8), the content of the trees (Q11), the condition on „Odskocz” and „Kontra” (Q12–Q14). Goal 1 (line 14, a take-back erases every judging) is the answer to Q6, so the same section states it as a goal and as a non-goal.

Why it goes wrong in the build: the spec's form gives "non-goals" the meaning "what the change deliberately does not do". A planner who takes the section at its word plans no step for the computation of *To do* 14 and may keep the starting numbers of *To do* 1 untested.

What the two lines evidently mean, and what would resolve the finding: the spec does not settle these (they stay as the task gives them, the numbers of *To do* 14 included, which the change still chooses). So line 20 should not stand as a non-goal of the change, and line 23 should exclude only the task's *Out of scope* and the ways the task did not choose.

No other finding.

## Checked against the worktree and found to hold

- `SAVED_GAME_VERSION` is 21 (`src/browser/sim/saved-game.ts:133`); the judging key is `loop2-judging-3|`.
- Nothing but the load reads the damage of a recorded turn of the character; apart from the load, only the judging cache reads `gearChanges`.
- The load reads a map run's combat record and Otulina by the map run's own skills, so a take-back in a wait or in an earning loop makes no document the game wrote fail the two new checks or the checks that stand.
- Nothing that pays practice or ends a map run writes the map run's skills back to the team, so a taken-back rank is not restored that way.
- The reduction waiting for the creature's next blow is in no saved state.
- The text the spec quotes from merged request #182, point 9, stands in that request's description.

## Reaches beyond the dispatch

- `.the-way/task-cycle/spec/review.md` and `design.md`: the method and the form of the spec.
- Code, in the parts the checks above needed: `src/browser/sim/skills.ts`, `saved-game.ts`, `combat.ts`, `judging.ts`, `game.ts`, `loop.ts`; `src/browser/view/combat-line.ts`, `judging-cache.ts`, `character-trees.tsx`, `character-entry.ts`; searches over `src/` and `tests/`.
- `foundations/decisions.md`: D-193, D-196, D-287 and D-416 (the latter two in part), and D-194 in part, to see whether the spec's list of changed entries misses one that the change would make false; searches for "gear change", "erase", "bought rank" and "tier".
- The description of merged request #182 (`gh pr view 182`, read only): to check the spec's quotation.

## Working copies

One extract of D-379, written to `.runs/d379.txt` and moved at once to `.runs/spec-reviewer/d379.txt`. The file and the directory `.runs/spec-reviewer/` were removed.

**Unread material:** none

**Searches not found or unclear:** none
