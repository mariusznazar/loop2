# Handoff: review of the whole change

The person who requested this cycle has delegated intermediate choices to the orchestrator. You did not make this change.

- Worktree (read-only for the product; work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/review/SKILL.md`.
- Range: `3e171456c435c094cba5bc196829e1e0f435fd61..13f3d5f404190ff2b7703785e08b33d9dfe9cbdb` (three commits, one author, no plan, no spec, no slices).
- Frozen task (read whole): `.runs/task-cycles/porzadek-po-mapie-z-miesem/task.md`.
- The author's report: `.runs/task-cycles/porzadek-po-mapie-z-miesem/reports/author-report.md` (with `.runs/task-cycles/porzadek-po-mapie-z-miesem/reports/author-same-words.mjs`).
- Two questions at start: no trust boundary is touched; no irreversible operation.
- Select the foundation and the guidelines of the change yourself.
- Directory for your working copies: `.runs/review-whole/`
- Report: `.runs/task-cycles/porzadek-po-mapie-z-miesem/reports/review-whole-report.md`. That file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Do not read `cycle.md` or other files of `.runs/task-cycles/porzadek-po-mapie-z-miesem/` that this handoff does not name.

## Working copies (word for word from the cycle)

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

## Limits of this session (from the human who started the cycle), and what they hold back

- The full gate `npm test` and the whole directories `tests/sim` and `tests/view` are not run locally; run only the files that concern the change. The full gate runs in CI on the request, which the orchestrator opens after this review and waits for.
- The comparison of `sweep` before and after the change is run by the orchestrator, during this review; do not run it. Its scope, set by the human: the reference programs of maps where a dish works or somebody is fed, and a sample of the others (24 of 76 programs, seeds 1-500, in two halves), compared file by file.
- At least 5 GB of free memory before a test or build run; tests in 2 processes; `tests/quality` and larger batches in the background through `python .runs/heavy/heavy.py -- <command>`; wait with a loop, never a fixed sleep. Break code on purpose only together with the one test that has to catch it, in a copy of your own, never in the worktree's tracked files.
- The worktree has `node_modules` and a build of the change. Another agent's process is reading `dist/` for the sweep: do not rebuild in the worktree; build in a copy of your own if you need to.
