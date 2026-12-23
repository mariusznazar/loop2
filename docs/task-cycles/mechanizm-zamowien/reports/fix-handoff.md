# Handoff: fix of the findings of the review of the whole change

The person who requested this task cycle has delegated intermediate choices to the orchestrator.

- Worktree (work from its root): the worktree's root, head 32239d86
- Method: `.the-way/task-cycle/change/SKILL.md` — read it whole; your variant is "the fix of a review's findings".
- Findings file (in the reviewer's words): `docs/task-cycles/mechanizm-zamowien/reports/review-whole-findings.md`. The reviewer's whole report: `reports/review-whole-report.md` of the same directory. Fix the blocking finding and the Minor findings; answer with evidence a finding you hold wrong. The findings under *Outside the task* of the report (task 5's: finding 11 to 13, `flint.test.mjs` and `mending.test.mjs` in `stryker.config.json` included) are not yours to fix.
- Finding 8 and 9 are foundation text: write them through the method of the decision element, `.the-way/elements/decisions/SKILL.md`, at the path `.the-way/task-cycle/skill/foundation_step.md` gives.
- Frozen task, spec, plan: `docs/task-cycles/mechanizm-zamowien/` (`task.md`, `spec.md`, `plan.md`).
- Guidelines: `guidelines/coding.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md` by the parts you touch, `src/browser/AGENTS.md`.
- Write your report to `docs/task-cycles/mechanizm-zamowien/reports/fix-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file; only if the write is refused, return the report whole as your answer.
- Your directory for working copies: `.runs/fix/`
- `cycle.md` and the other files of the record directory are not yours to read unless named here.
- Limits on running checks: no full gate (`npm test` with no argument); one test file is `npm test -- <path>`; one test run at a time, at most 3 test processes; no `progression`; no StrykerJS; a browser only one at a time, headless, with at least 6 GB of memory free. Commit by path, in English, in the form of the repository's history.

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
