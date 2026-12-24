# Handoff: the one author

The user delegated the intermediate choices of this task cycle to the orchestrator.

- Worktree (work only here; other worktrees of this repository are read-only): the task's worktree
- Method: .the-way/task-cycle/change/SKILL.md, variant "the whole change as the one author"
- Foundation step: .the-way/task-cycle/skill/foundation_step.md (read whole)
- Frozen task (read whole): .runs/task-cycles/drobne-usterki-ekranow-2/task.md — base b6d9a9f5d7ff489e693b4cc6857061964208f2c1; no spec, no plan
- Answers at start: no trust boundary touched; no irreversible operation
- Directory for your working copies: .runs/author/
- Report: .runs/task-cycles/drobne-usterki-ekranow-2/reports/author-report.md — this file is the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file

## Read

- Decisions: D-147, D-334, D-335 (changed), D-27, D-396, D-272 (unchanged); invariant rule-state-from-pick; the part map entries of simulation and browser-view
- Guidelines, each whole: guidelines/coding.md, guidelines/coding-simulation-module.md, guidelines/coding-browser-module.md, guidelines/testing.md, guidelines/styleguide-browser-view.md; src/browser/AGENTS.md; .claude/skills/loop2-play/SKILL.md for running the game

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

The files of the record directory other than the ones this handoff names are not yours to read.

## This computer's limits (binding, from the user)

- Memory is nearly full. Before every test run or build check that at least 5 GB is free; tests with at most 2 processes at once.
- tests/quality, npm ci and larger batches of tests always in the background through the shared queue: python .runs/heavy/heavy.py -- <command>
- Do not run the full gate (npm test) locally; CI on the request is the final gate.
- One browser at a time, headless, only with at least 6 GB free. When memory is short, wait; never run a check anyway.
- Another cycle ("walka cios po ciosie") is changing the scene in parallel; do not touch scene files.

## Screenshots

The task requires before and after screenshots of both places, in both layouts, in the request. Take the "before" ones from the base before you change the code, and publish all of them where the product's foundation settles screenshots, as .the-way/task-cycle/change/ui_check.md gives, in the cycle directory loop2/drobne-usterki-ekranow-2/. Give their addresses in the report.
