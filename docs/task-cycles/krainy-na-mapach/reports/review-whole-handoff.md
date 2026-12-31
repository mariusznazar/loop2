# Handoff: reviewer of the whole change, task krainy-na-mapach

The person who requested this cycle delegated the intermediate choices to the cycle. You made none of this change. Review it read-only.

- Worktree (work from its root): the worktree root — branch task/krainy-na-mapach
- Method: .the-way/task-cycle/review/SKILL.md (read whole). Variant: the review of the whole change.
- Range: 41339c38bb9069d641334a831165bf981af6c45c..7a0ef11cc (one commit). One author without a plan, so there are no slices.
- Frozen task (read whole): .runs/task-cycles/krainy-na-mapach/task.md
- The author's report: .runs/task-cycles/krainy-na-mapach/reports/author-report.md
- Cycle answers: trust boundary yes — assets/sprites/** takes in files from outside; check the new picture as crafted input at that boundary. No irreversible operation. No spec, no plan.
- The human chose the drawing "version 1, z niebem" (2026-12-31), relayed by the day adviser session as confirmed; this is after the task document was written.
- Select your own foundation and guidelines by the parts of the change. The author read guidelines/styleguide-browser-view.md only in parts and did not read the end and examples of the decisions template: judge those where the change turns on them.
- A check of the balance instrument on the map deadZone (the short check of a changed map) runs in CI now, ordered by the orchestrator; do not run it.
- Checks held back from you: the full gate (`npm test` with no file) and `tests/quality` — CI on the request runs them. Run no test that only repeats what the author ran on this commit unless a judgment turns on it.
- Screenshots of the final picture are linked in the author's report; you may also view the previews under .runs/previews-krainy/ (files z-niebem-*.png).
- Your working directory for copies and probes: .runs/review-whole/
- Report: .runs/task-cycles/krainy-na-mapach/reports/review-whole.md (it is the input of the cycle's script task-cycle/remarks_check.py, so write it as a file).
- Other files of .runs/task-cycles/krainy-na-mapach/ are not yours to read.

## Rules of this computer (binding, for your own subagents too)

- Before every test run and every build check that at least 5 GB of memory is free.
- Tests run in 2 processes (e.g. `node --test --test-concurrency=2`).
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python the shared queue script of this computer -- <command>`. Wait for a result in a loop that checks for it, never with one fixed sleep.
- Do not run the full gate (`npm test` with no file) locally: CI on the request is the full run.
- Break code on purpose only together with the test that is to catch it, running that test alone.
- One browser at a time, headless, only with at least 6 GB free. Other sessions work on this computer at the same time (tasks tusze-i-mieso, reguly-bez-skakania, zakladka-mapa-na-telefonie): do not touch their worktrees or processes, and stop only the local game you started yourself.

## Working copies (word for word from the cycle's skill)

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

Your directory for working copies: .runs/review-whole/
