# Handoff - review of the whole change

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human and do not seek approval.

- Worktree (work from its root): `the worktree`. Read-only: no commit, no edit of tracked files.
- Your method: `.the-way/task-cycle/review/SKILL.md` with `.the-way/task-cycle/review/whole_change.md`, the review of the whole change.
- Task, frozen: `docs/task-cycles/walka-cios-po-ciosie/task.md`. Spec: `docs/task-cycles/walka-cios-po-ciosie/spec.md`. Plan: `docs/task-cycles/walka-cios-po-ciosie/plan.md`.
- Head: `fb37e297`. Range: `7f8cd661..fb37e297`. `7f8cd661` is the head of `origin/main` merged last, so this diff is what the task changes. The history also holds the cycle's base `14a5fb05`, merges of `main` (b6d9a9f5, b2e70fd8, 5e6e31a2, 7f8cd661), a merge of the then unmerged branch of the landscapes (7fbe0c65), and fixes d573cef0, 065ebb42; a slice's range below may hold such a commit. Reports of the merges: `docs/task-cycles/walka-cios-po-ciosie/reports/merge-1-report.md`, `merge-2-report.md`, `merge-3-report.md`; of the fix and of the belt: `fix-isolation-report.md`, `belt-report.md`.
- The plan's *Foundation entries* were written first (14a5fb05..55ea999b); their report: `docs/task-cycles/walka-cios-po-ciosie/reports/foundation-report.md`.
- Slice 10 of the plan fell out: the merge of `main` removed the trial movement it was about.

## Slices

| Slice | Range | Review | Mechanical check |
|---|---|---|---|
| 1 | 14a5fb05..8c810904 | no review of its own | range and files match *Change*; build and tests unchecked |
| 2 | 8c810904..a63fefae | own review | range and files match *Change*; checks with exit codes; size failure on the base too, fixed by the later merge of the landscapes |
| 3 | bdca4524..072606f8 | no review of its own | range and files match *Change*; checks with exit codes |
| 4 | 072606f8..a5e7c46a | own review | range and files match *Change*; checks with exit codes |
| 5 | d573cef0..109ad7e9 | own review | range and files match *Change*; checks with exit codes |
| 6 | 109ad7e9..e0d26078 | own review | range and files match *Change*; checks with exit codes |
| 7 | e0d26078..ed19567d | no review of its own | range; two files outside *Change*, a call each, passed to the whole-change review |
| 8 | ed19567d..1e867923 | own review | range; files outside *Change* for the taking of task 8's pictures |
| 9 | 1e867923..bb629667 | own review | range and files match *Change*; checks with exit codes |
| 11 | bb629667..1b9810c5 | no review of its own | range and files match *Change*; checks with exit codes |
| 12 | 065ebb42..f87a661c | no review of its own | range and files match *Change*; checks with exit codes |
| 13 | f87a661c..8bbb2bf3 | no review of its own | range; one comment outside *Change* |
| 14 | 8bbb2bf3..99e2e923 | no review of its own | range and files match *Change*; checks with exit codes |
| 15 | 99e2e923..d85279f6 | no review of its own | range and files match *Change*; checks with exit codes |
| 16 | e77be373..6a6b852f | no review of its own | range; one test outside *Change* (scene-round.test.mjs) |
| 17 | 6a6b852f..087c9abf | no review of its own | range and files match *Change*; checks with exit codes |
| 18 | 087c9abf..544423a5 | no review of its own | range and files match *Change*; checks with exit codes |
| 19 | 544423a5..58e36fbb | no review of its own | range and files match *Change*; checks with exit codes |
| 20 | 58e36fbb..62d7329c | no review of its own | range and files match *Change*; checks with exit codes |
| 21 | 62d7329c..b1ba40d4 | no review of its own | range and files match *Change*; checks with exit codes |
| 22 | b1ba40d4..ebf96c39 | no review of its own | range; two files outside *Change*, passed to the whole-change review |
| 23 | ebf96c39..a8cf3b02 | no review of its own | range and files match *Change*; checks with exit codes |
| 24 | a8cf3b02..a0e03776 | no review of its own | range; checks with exit codes |
| 25 | 42efaf7b..805ae614 | no review of its own | range and files match *Change*; checks with exit codes |
| 26 | 805ae614..f1f23da2 | no review of its own | range and files match *Change*; checks with exit codes |
| 27 | f1f23da2..b14d8253 | no review of its own | range; one test helper outside *Change* |
| 28 | b14d8253..9acbd393 | no review of its own | range; checks with exit codes |
| 29 | 58b52c62..fb37e297 | no review of its own | range and files match *Change*; checks with exit codes |

Executor reports of the slices with no review of their own, in `docs/task-cycles/walka-cios-po-ciosie/reports/`: executor-1-report.md, executor-3-report.md, executor-7-report.md, executor-11-report.md, executor-12-report.md, executor-13-report.md, executor-14-report.md, executor-15-report.md, executor-16-report.md, executor-17-report.md, executor-18-report.md, executor-19-report.md, executor-20-report.md, executor-21-report.md, executor-22-report.md, executor-23-report.md, executor-24-report.md, executor-25-report.md, executor-26-report.md, executor-27-report.md, executor-28-report.md, executor-29-report.md. Slice 8 had its own review and took a walk: also `executor-8-report.md` and `executor-8-fix-report.md`.

Reports of the slice reviews, in `docs/task-cycles/walka-cios-po-ciosie/reports/`, whose Minor and out-of-scope findings you grade as findings of this review:
- slice 2: review-slice-2-report.md
- slice 4: review-slice-4-report.md
- slice 5: review-slice-5-report.md
- slice 6: review-slice-6-report.md
- slice 8: review-slice-8-report.md (FAIL) and review-slice-8-fix-report.md (PASS of the fix)
- slice 9: review-slice-9-report.md

## Choices the cycle made, for your judgement

They are facts of how the change was made, not grades.

- A creature that attacks from the character's left runs in from the left edge, and one that departs leaves by the edge of its side. The first is the decision of the user's delegate for the day („Pętla /doradca-dnia”), not of the human; the second the cycle derived from it. D-316 was edited.
- With „Rozbłysk” a creature hit and losing the same turn shows the loss from the spell on.
- The fox's muzzle still meets the mushroom when an attack catches the character between the two places of the herb (`reports/executor-16-report.md`).
- The sign of fire, stun or frost shows on the creature before the spell reaches it, as the spec has it.
- After a fight at the right edge the character keeps facing the beaten creature until „Wznów” (`reports/merge-2-report.md`).
- A fight at 16x shows no separate blows; the delegate reported that the human confirmed it.

## Limits

- Report path: `docs/task-cycles/walka-cios-po-ciosie/reports/review-whole-report.md`; write it as a file, with "Unread material" and "Searches not found or unclear". The first line is the verdict as your method gives.
- Your directory for working copies: `.runs/review-whole/`, removed before you return. `cycle.md` and the files of the record directory not named here are not yours to read; reports named here are.
- Memory is nearly full: before any test or build at least 5 GB free, at most 2 test processes; `tests/quality`, `npm ci` and larger test batches in the background through `python the shared queue script of the main checkout -- <command>`; `npm run build` and `npm run typecheck` in the background outside it. Never the full gate (`npm test` with no file): CI on the request is the gate. A browser: one at a time, headless, with at least 6 GB free. Other worktrees of the repository are read only. Never push; never use bare `git stash`.
