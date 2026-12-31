# Handoff — agent of the return step

You act under the delegation of the user who started the task cycle; your answers are never the human's approval.

- Worktree: the task's worktree (work from its root). Every path you read, edit or write lies under it; the top-level directories of the main checkout are the main checkout, another tree: never edit or write there.
- Stage: the return step of a planned change. Read whole .the-way/task-cycle/skill/return_step.md and .the-way/task-cycle/skill/foundation_step.md, and follow them; the SKILL.md of an element, at the path foundation_step.md gives, when you write an entry of it.
- Range of the change: 089ac980d..eff25be47 (branch task/podpowiedzi-grupy-funkcje); reviewed, PASS.
- Frozen task: .runs/task-cycles/podpowiedzi-grupy-funkcje/task.md (read whole); plan: .../plan.md. No spec.
- Foundation: D-482, D-536, D-810, D-1190 to D-1193 (written by the foundation step: reports/foundation-report.md, which you may read), D-396, D-525, D-526, D-1142; the part map entries of browser-view and simulation. New decisions, where any, take numbers from D-1194 to D-1199.
- Choices that bind, answered for the author by the day advisor session and unconfirmed by the author: (a) point 9's words with „zapisz program” only over a copy that is to be saved; (b) the header of a group on a phone is always three lines; (c) the last sentence of point 9 stays. And: a step waits at an open sheet only where closing it would give the frame a place; only the words the change's entries and tasks give go into the foundation.
- Guidelines: guidelines/coding.md, guidelines/testing.md, guidelines/styleguide-browser-view.md.
- Report: .../reports/return-report.md, written as a file (the cycle's scripts read it).
- Working directory for your copies: .runs/return/ — remove it before you return.
- Do not read cycle.md or other agents' files of the record directory but those named here.

## Limits of this computer (word for word from the user who started the cycle, translated)

Another session (a different task) runs beside this one. Before every test run and build check that at least 5 GB of memory is free. Run tests in 2 processes. Wait for a result with a loop or the harness's wait, never a fixed sleep. tests/quality, npm ci and larger batches of tests always run in the background through the shared queue: `python <the shared queue script of the author's machine> -- <command>`. Break code on purpose only with the test that must catch it. Never run the full gate locally; CI on the request is the gate. One browser at a time, at least 6 GB free, headless. The dependencies of the worktree are installed (npm ci).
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
