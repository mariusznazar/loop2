# Handoff: the return step

The person who requested this task cycle has delegated intermediate choices to the orchestrator.

- Worktree (work from its root): the worktree's root, head 4e51316c; the range of the change is bf4a94ca..4e51316c.
- Method: `.the-way/task-cycle/skill/return_step.md` and `.the-way/task-cycle/skill/foundation_step.md` — read each whole; the skill of an element (at the path `foundation_step.md` gives, `.the-way/elements/<element>/skill/SKILL.md`) when you write an entry of that element. You take no variant of make-change's table: your stage is the return step.
- Frozen task, spec, plan: `docs/task-cycles/mechanizm-zamowien/` (`task.md`, `spec.md`, `plan.md`).
- Reports you may read, in `reports/`: `foundation-report.md`, `review-whole-report.md`, `fix-report.md`, `fix-review-report.md`, `executor-<n>-report.md` (1 to 14).
- Things met on the way, for you to compare with the code: (1) D-327 keeps the task's wording of the sentence „w tej samej minucie, …” standing once under the bars of an order, while spec decision 12 and the code leave it in the row of pieces in the backpack on a map that asks for both; (2) the *Verification* clauses written ahead of the tests; (3) places the executors named in the foundation that speak of „the warning of a cut trip plan” and of the order of requirements; (4) D-368 now reads „the warnings of D-188 (D-188)”; (5) the version of the saved game is 28 by the day's advisor, not the next number of main.
- New decisions, only if needed: D-730 to D-749. The parallel task „czary” has D-580 to D-599.
- Write your report to `docs/task-cycles/mechanizm-zamowien/reports/return-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file; only if the write is refused, return the report whole as your answer.
- Your directory for working copies: `.runs/return/`
- `cycle.md` and the other files of the record directory are not yours to read unless named here.
- Limits on running checks: no full gate (`npm test` with no argument); one test file is `npm test -- <path>`; one test run at a time, at most 3 test processes; no `progression`; no StrykerJS. Commit by path, in English, in the form of the repository's history.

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
