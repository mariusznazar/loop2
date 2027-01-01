# Handoff: writer of the plan's Foundation entries

The user delegated this cycle. Worktree (your root): 
Method: .the-way/task-cycle/change/SKILL.md. Your stage: the agent of the plan's *Foundation entries* (no variant of the table). Read .the-way/task-cycle/skill/foundation_step.md whole.
Stage boundary: write the entries of *Foundation entries* of the plan, commit, return. No code, no tests changed. Never push. Questions come to me.
Frozen task: docs/task-cycles/kolejne-mapy-kucharza/task.md (read it whole). Plan: docs/task-cycles/kolejne-mapy-kucharza/plan.md (the table *Foundation entries*, the orchestrator's step 1, and what its *Choices* say of these entries).
New decisions: D-1350, D-1351, D-1352. Add sentences; leave every sentence that a test quotes word for word as it stands; where „Nothing that can be eaten …” of D-1092 stops being true for one map, the exception comes as a sentence after it. Report any quote that python -B .the-way/elements/common/foundation_check.py names.
The cycle's questions that bind entries: the cook's practice from every earlier map stays as D-438 says.
Do not run tests beyond foundation_check.py. cycle.md and other files of the record are not yours to read.
Your directory for working copies: .runs/foundation/
Report: docs/task-cycles/kolejne-mapy-kucharza/reports/foundation.md — write the file (it is the input of task-cycle/remarks_check.py).

## Working copies (copied from the cycle's rules)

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
