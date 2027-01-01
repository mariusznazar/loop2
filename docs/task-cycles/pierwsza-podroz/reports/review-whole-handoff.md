# Handoff — review of the whole change (reviewer)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval. Read-only: commit nothing in the reviewed worktree, push nothing.

- You make: the review of the whole change of a planned route.
- Method: .the-way/task-cycle/review/SKILL.md (`review-change`), with `whole_change.md` beside it. Read both whole.
- Reviewed worktree: the task's worktree (branch task/pierwsza-podroz). Range: base cfd1bea36, head 300cfd0d3.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md. Plan: docs/task-cycles/pierwsza-podroz/plan.md (the plan's slices 28 to 32 were added after the planner's). Spec: none.
- Report: docs/task-cycles/pierwsza-podroz/reports/review-whole-report.md; its first line is PASS or FAIL.
- Your directory for working copies: .runs/review-whole/. A checkout there that needs `node_modules` takes a junction to node_modules; remove the junction with `cmd /c rmdir` before the checkout, and never delete recursively through it.
- Limits of this computer: focused test files only, never the whole `npm test`, `tests/sim` or `tests/view` (the orchestrator runs them in CI); 5 GB free before tests, at most 2 processes (`LOOP2_INVARIANT_PROCESSES=2`); `tests/quality` and larger packs only through `python .runs/heavy/heavy.py -- <command>`, in the background, waiting by a loop on the condition. No browser.

## Slices

- slice 1: cfd1bea36..3f8578671 — no review of its own
- slice 27: 5772af3a2..c1f59deb1 — no review of its own
- slice 2: cfd1bea36..dba94ba70 — no review of its own
- slice 3: 5772af3a2..801a7c7ef — no review of its own
- slice 4: 5772af3a2..8b6669e53 — no review of its own
- slice 5: 3f8578671..b82ba7e37 — no review of its own
- slice 6: 095ad10f2..442ee1383 — had a review of its own
- slice 7: 680ec3bee..be2294c9c — had a review of its own
- slice 8: 680ec3bee..af1145dae — no review of its own
- slice 9: 680ec3bee..f416079e6 — had a review of its own
- slice 10: 6e0a56cf2..d5bb31e63 — had a review of its own
- slice 11: 55c95576e..b46482df5 — no review of its own
- slice 12: 55c95576e..41ecb9f1f — no review of its own
- slice 13: 41ecb9f1f..981bbb375 — no review of its own
- slice 14: 55c95576e..c2b4e283b — no review of its own
- slice 15: 55c95576e..29022f498 — no review of its own
- slice 16: 680ec3bee..a26c56b7b — no review of its own
- slice 17: 55c95576e..4519841b4 — no review of its own
- slice 18: 680ec3bee..ee9ff9ab8 — no review of its own
- slice 19: 6e0a56cf2..fc8e8505b — no review of its own
- slice 20: 417c7dfca..4e0157250 — no review of its own
- slice 21: 680ec3bee..80a58a084 — no review of its own
- slice 22: be85a2b1b..cdb2ff693 — no review of its own
- slice 23: db4bb65d4..06f54336f — no review of its own
- slice 24: d576b64dd..c98f0d1a5 — no review of its own
- slice 25: c98f0d1a5..2708cc08c — no review of its own
- slice 26: c98f0d1a5..930d4cb82 — no review of its own
- slice 28: 7d7c94f3c..00b020744 — no review of its own
- slice 29: b5cc5274f..f33e350b0 — no review of its own
- slice 30: be85a2b1b..b711f5ac9 — no review of its own
- slice 31: eceb3ef7e..3d6507a94 — no review of its own
- slice 32: eceb3ef7e..474e54551 — no review of its own

Executor reports of the slices with no review of their own: executor-1-report.md, executor-27-report.md, executor-2-report.md, executor-3-report.md, executor-4-report.md, executor-5-report.md, executor-8-report.md, executor-11-report.md, executor-12-report.md, executor-13-report.md, executor-14-report.md, executor-15-report.md, executor-16-report.md, executor-17-report.md, executor-18-report.md, executor-19-report.md, executor-20-report.md, executor-21-report.md, executor-22-report.md, executor-23-report.md, executor-24-report.md, executor-25-report.md, executor-26-report.md, executor-28-report.md, executor-29-report.md, executor-30-report.md, executor-31-report.md, executor-32-report.md in docs/task-cycles/pierwsza-podroz/reports/. Slices that took a walk over: 25 (the walk of slices 9 to 23), 31, 32. Slice 1 (the plan's *Foundation entries*): executor-1-report.md, and executor-27-report.md.

Minor and out-of-scope findings of the slice reviews, to grade here: those of review-6-report.md, review-7-report.md, review-9-report.md (the Minor one) and review-10-report.md in docs/task-cycles/pierwsza-podroz/reports/.

## Answers of the day's advisor, given in Mariusz's name and not confirmed by him

They are sources of requirements beside the task; cycle.md is not for you, so they are given here.

- The drawn tile of Las on a journey is `#3f6f54`, not the task's `#3f6e54`, which gives 2.9995:1; the threshold 3:1 stays literal and the scene keeps its colour.
- In a journey „Wyczuj — {rzecz}” can be picked for every thing not yet seen, with the same note; „Przywołaj” and the other actions stay greyed; maps unchanged; no sign at a rule says such a „Wyczuj” is certain not to run.
- The page of a journey ticks the character picked in the switch of Mapy, as the page of a map does.
- On the drawing of a journey the character is always drawn, its tile stays unrevealed and the drawing widens to hold the camp and the character.

## What executors carried forward as unread or unchecked

- The styleguide was read only in part by slices 5, 11, 22, 25, 31 and 32, among them the parts on the look of the screen of a journey; `guidelines/coding.md` was not read by slice 25.
- Files changed outside a slice's *Change* are named in the reports of slices 2, 3, 14, 13, 16, 18, 19, 20, 22, 24.
- `newUse` of `function-uses.ts` is not narrowed by the revealed world and the cost of `resourcesOfRun` is unmeasured (slice 15); the speed of the drawing at 1800 minutes was probed in jsdom (slice 11) and walked by slice 25.
- Line 139 of `.claude/skills/loop2-play/SKILL.md` still says the drawing shows the revealed tiles and one ring (slice 32).
- The saved-game version is 51 on the branch and becomes 52 when main is joined, after this review; the version number is no finding.
