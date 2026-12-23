# Handoff: reviewer of the whole change

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You made none of this change; you review it, read-only.

- Worktree (work from its root): the worktree's root
- Method: `.the-way/task-cycle/review/SKILL.md` — read it whole; yours is the review of the whole change. You select your own foundation and guidelines by the parts of the change.
- Range to review: bf4a94ca..32239d86. The base is the branch of task 5 (wytwarzanie rzemieślnika) after its slice 31, not main; that branch and then main are merged in after this review.
- Frozen task (read it whole): `docs/task-cycles/mechanizm-zamowien/task.md`
- Spec: `spec.md`; plan: `plan.md` (same directory).
- The day's advisor, who answers for the person, settled after the plan: the version of the saved game is 28 (task 5 takes 27 and merges first), 29 should the task „czary” merge before this one.
- Trust boundary: `src/browser/sim/saved-game.ts` reads saved documents from outside; check crafted input there. Irreversible operation: none.
- Reports of the executors whose slices had no review of their own, in `reports/`: `executor-1-report.md`, `executor-2-report.md`, `executor-3-report.md`, `executor-5-report.md`, `executor-6-report.md`, `executor-7-report.md`, `executor-8-report.md`, `executor-9-report.md`, `executor-10-report.md`, `executor-11-report.md`, `executor-12-report.md`, `executor-13-report.md`; of the agent of the plan's *Foundation entries*: `foundation-report.md`. The reports of the slice reviews: `slice-4-review-report.md`, `slice-14-review-report.md`; their Minor and out-of-scope findings are yours to weigh.
- Write your report to `docs/task-cycles/mechanizm-zamowien/reports/review-whole-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file; only if the write is refused, return the report whole as your answer.
- Your directory for working copies: `.runs/review-whole/`
- `cycle.md` and the other files of the record directory are not yours to read unless named here.
- Limits on running checks: no full gate (`npm test` with no argument; CI on the request is the final gate); one test file is `npm test -- <path>`; one test run at a time, at most 3 test processes, long runs in the background; no `progression`; a browser only one at a time, headless, with at least 6 GB of memory free, never a window.

## Slices

- slice 1: bf4a94ca..fb76470a — no review of its own: you judge it; foundation commits 29afff4a and d16cf44a lie in this range; the balance skill, both copies, changed outside *Change* on send-back
- slice 2: fb76470a..37a61926 — no review of its own: you judge it
- slice 3: 37a61926..99628910 — no review of its own: you judge it
- slice 4: 99628910..f78dae27 — reviewed on its own: PASS
- slice 5: f78dae27..f200aad6 — no review of its own: you judge it
- slice 6: f200aad6..8de7113b — no review of its own: you judge it
- slice 7: 8de7113b..7669b61e — no review of its own: you judge it
- slice 8: 7669b61e..0670fbfa — no review of its own: you judge it
- slice 9: 0670fbfa..cf56318e — no review of its own: you judge it
- slice 10: cf56318e..6372d1bb — no review of its own: you judge it; sent back for a named comment and repeated test helpers: map-page.test.mjs, order-header.test.mjs and the new map-page-setup.mjs outside *Change*; a third copy of the laid hatchets and kit stays in tests/sim/order-run.test.mjs (a simulation test cannot import a module that loads jsdom)
- slice 11: 6372d1bb..1ebf8732 — no review of its own: you judge it; three CSS comments changed outside *Change* on send-back; after slice 12, commits 3fa3d58f, 58554b27 and 46a81f11 (between 91b1ec35 and ff014613) split EndWindowView, over the size threshold since this slice, named the third warning line in two places and kept the header labels on one line
- slice 12: 1ebf8732..91b1ec35 — no review of its own: you judge it
- slice 13: 46a81f11..ff014613 — no review of its own: you judge it
- slice 14: ff014613..32239d86 — reviewed on its own: PASS; two test files outside *Change* where only numbers of the version moved

## Working copies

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
