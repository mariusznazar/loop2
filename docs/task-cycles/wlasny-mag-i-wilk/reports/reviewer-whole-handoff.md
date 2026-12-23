# Handoff — reviewer of the whole change (review-change)

The person who requested this cycle delegated intermediate choices to the orchestrator. Never label an answer as that person's approval.

- Worktree: , branch task/wlasny-mag-i-wilk. Change no file of the repository.
- Method: `.the-way/task-cycle/review/SKILL.md`. Review the whole change, range 706b2019..6aa75d70. The base is the head of the branch of task 2 (the drawings page, not merged yet): its commits are not this task's change and are not reviewed.
- Frozen task: `docs/task-cycles/wlasny-mag-i-wilk/task.md` (read whole). Spec: `docs/task-cycles/wlasny-mag-i-wilk/spec.md`. Plan: `docs/task-cycles/wlasny-mag-i-wilk/plan.md`.
- Report: `docs/task-cycles/wlasny-mag-i-wilk/reports/reviewer-whole-report.md`. The report file is the input of the cycle's scripts; writing it is required.
- Your directory for working copies: `.runs/review-whole/`.

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

`cycle.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read unless this handoff names them.

## What this range is

Phase 1 of the spec only: the variants and what makes them. The game is unchanged. After this review the request opens as a draft that waits for the human's choice of the mage and of the wolf; the request recommends no drawing, and you recommend none either.

## Slices

| Slice | Range | Review of its own | Report to read |
|---|---|---|---|
| 1 wolves 1 and 2 | 706b2019..84ad7d09 | yes, PASS | — |
| 2 wolf 3 | 84ad7d09..30ab62b6 | yes, PASS, one Minor | — |
| 3 drafts of the mages | no commit (ignored drafts) | no: judge it | reports/executor-3-report.md |
| 4 joining script | 30ab62b6..45970759 | no: judge it | reports/executor-4-report.md (it also made a walk) |
| 5 mage 1 | 45970759..2244c2fe and the fix 2f6c9cd8..8853bbae | yes, FAIL then PASS of the fix | — |
| 6 mage 2 | 2244c2fe..2f6c9cd8 | yes, PASS, two Minor | — |
| 7 mage 3 | 8853bbae..6aa75d70 | yes, PASS, two Minor | — |

Minor and out-of-scope findings of the slice reviews (read their Findings sections): `reports/reviewer-1-report.md`, `reports/reviewer-2-report.md`, `reports/reviewer-5-report.md`, `reports/reviewer-6-report.md`, `reports/reviewer-7-report.md`, all under `docs/task-cycles/wlasny-mag-i-wilk/`. A Minor finding of a slice review is fixed before the request only where your report lists it: list those within the task that should be fixed before the human sees the drawings.

Slice 8 of the plan (every variant looked at on the drawings page, and by night) is not made: the page of task 2 does not show variants yet. It is no finding; the orchestrator runs it when the page does.

## Asked of you besides the review (spec decision 8; you drew nothing)

Say in your report, for each variant: (a) that it is or is not traced from today's mage or wolf or a picture of a pack, from laying it beside and over today's figure; (b) for each mage, where a cap, leggings, a shield, a carrier and a weapon would go in every motion, naming the layer place or hand point; (c) that the silhouettes differ as spec decision 7 asks, and the three styles differ at first sight.

## Answers of the start of the cycle

- Trust boundary: yes — `assets/sprite-variants/**` (and `assets/sprites/**`) takes files from outside; check crafted input at that boundary. Irreversible operation: no.
- Run no full test gate and no browser; one Node test run at a time, at most 3 processes (--test-concurrency=3).
- `foundation_check.py` needs `--skip-test-citations` on this branch: two invariants of task 2 name tests not written yet.
