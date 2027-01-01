# Handoff — measurer (the comparison "the game plays the same")

Worktree of the task: the task's worktree. Your directory for working copies: .runs/measurer/ . A checkout of the base (62b15e56e) already stands at .runs/base (with .the-way); you may build in it.
Your report: .runs/task-cycles/porzadek-po-pierwszej-podrozy/reports/measurer-report.md (write it even if your tool warns about report files).
You write no product code and commit nothing.

## What is asked
Acceptance: „Gra działa tak samo: to samo ziarno daje ten sam wynik i te same zdarzenia przejścia mapy i podróży, a wynik `sweep` przed zmianą i po niej jest identyczny.”

Now (phase 1), on the base:
1. `sweep` of every reference program on its map, seeds 1-500, as the section "A rebuild of the simulation" of .claude/skills/loop2-balance/SKILL.md gives. Write a driver script that builds the flags from tests/sim/reference-programs.mjs and `programs --out`, and that splits the seeds into parts run side by side (the human's rule), so that it can be run again on another checkout with the same flags. One --out file per program and part; compare with cmp later. Save progress per file and skip files that exist, so an interrupted run resumes.
2. A journey comparison script: plays journeys on several seeds through the public functions of src/browser/sim (the built modules), with a program that walks, gathers and returns, and writes the states and events of every step to a file; also a map run's events the same way for a few maps. It must not import anything the change moves (see .runs/task-cycles/porzadek-po-pierwszej-podrozy/plan.md, slice 2), so that the same script runs after the change. The journey's seed must be fixed by the script. Run it on the base.
Keep scripts and outputs in .runs/measurer/ and do not delete them: phase 2 runs the same on the changed tree. Say in the report the exact commands of phase 2.

## Rules
- At least 5 GB of memory free before starting; larger batches in the background through `python .runs/heavy/heavy.py -- <command>`; at most 2 heavy processes per batch beyond what the queue gives; wait with a loop or notification, not a fixed sleep. Build the base with `npm run build` there (node_modules resolve from the task worktree).
- Do not read cycle.md.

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
Exception to removing your copy: the scripts and outputs of .runs/measurer/ stay until phase 2.
