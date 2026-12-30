# Handoff — review of the whole change

You review the whole change of a task cycle of the-way; you made none of it. The person who requested this cycle delegated the intermediate choices to the orchestrator.

- Worktree (work from its root): `the worktree of the task`
- Method: `.the-way/task-cycle/review/SKILL.md`, the review of the whole change. Read-only: commit and change nothing.
- Frozen task (read whole): `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md`. Plan: `.runs/task-cycles/naprawy-po-mapie-kucharza/plan.md`. Spec: none.
- Range: the task's base is `98dace9c4eb63b05678d52c2955354638a5b26b8`, the head `3bba6534e3ff79226789f39c150f5f8fa76534d3`. `main` (`b287155ad`, PR 308, functions in programs) was merged into the branch in `49a6a6a87` with no conflict; its own change is not under review. The change under review is `git diff b287155ad..3bba6534e`; judge also whether it and what the merge brought still hold together.
- Slices, none of which had a review of its own: 1 `98dace9c4..cd4050be8` (points 1-2), 2 `cd4050be8..5ec624d72` (points 3-4), 3 `49a6a6a87..39ead79af` (points 5-6), 4 `39ead79af..1f642366f` (point 7), Foundation entries `1f642366f..54a26657e` (row 1, D-302), 5 `54a26657e..3bba6534e` (point 8).
- Reports of their agents: `.runs/task-cycles/naprawy-po-mapie-kucharza/reports/executor-1-report.md` to `executor-5-report.md`, and `.runs/task-cycles/naprawy-po-mapie-kucharza/reports/foundation-report.md`. No slice took a walk over from another.
- Mismatches the mechanical checks passed on: slice 1 changed `src/browser/sim/character.ts`, outside its *Change* (two helpers moved there); slice 4 read the guidelines of coding, testing and the browser module by headings only; slice 3 left `.runs/executor-3/` and `.runs/sweep-after/` behind; `tests/view/rule-editor.test.mjs` was added to the *Change* of slice 5.
- The D-131 *Verification* and the D-302 *Verification* are stated by the reports as out of date; the return step, after this review, corrects them.
- Answers of step 4: trust boundary: no; irreversible operation: no.
- The product holds a CI file; all tests run on GitHub on this head (run https://github.com/mariusznazar/loop2/actions/runs/52705506512, ordered by the orchestrator). Do not run the gate.
- The guidelines and the foundation: you select them yourself by the parts of the change.
- Directory for your working copies: `.runs/review-whole/`
- Report path: `.runs/task-cycles/naprawy-po-mapie-kucharza/reports/review-whole-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is required.
- `cycle.md` and the other files of the record directory not named here are not yours to read.

## Limits of this computer (set by the user, they hold for you)

- Before every test run and every build, check that at least 5 GB of memory is free.
- Tests run in 2 processes. Wait for a result by a loop on a condition, never by a fixed sleep.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <the shared queue script of this computer> -- <command>`.
- Never run the whole directories `tests/sim` or `tests/view` locally, only named files. All tests run on GitHub, which the orchestrator orders.
- Break code on purpose (a mutation probe) only together with the test that is to catch it.
- Never run the full gate locally.
- One browser at a time, headless, and only with at least 6 GB of memory free.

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
