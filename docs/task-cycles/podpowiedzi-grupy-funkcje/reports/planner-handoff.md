# Handoff — planner

You act under the delegation of the user who started the task cycle: you plan, you write no code. Your answers are never the human's approval.

- Worktree: the task's worktree (work from its root; every command runs there).
- Method: .the-way/task-cycle/plan/SKILL.md (`plan-task`). Read it whole; a file it names only when its step comes.
- Stage and boundary: write the plan of slices and its size report, then return. No slice is made by you.
- Frozen task: .runs/task-cycles/podpowiedzi-grupy-funkcje/task.md — read it whole. No spec: the task leaves no open design choice. Its *Settlements to record* (7 rows) are the foundation entries of this change; new decisions are numbered D-1190 to D-1199, no other numbers.
- Plan: .runs/task-cycles/podpowiedzi-grupy-funkcje/plan.md; size report: .../plan-size.md. Report: .../reports/planner-report.md (it is the input of the cycle's scripts, task-cycle/remarks_check.py reads it, so write it as a file).
- Base commit: 089ac980d (branch task/podpowiedzi-grupy-funkcje, from main after PR 317).
- Two questions at start: no trust boundary, no irreversible operation.
- Working directory for your copies: .runs/planner/

The task's *Context* items from PR 309, 312 and 315 are work of this task (orchestrator's choice C-1). Its point 1 (the phone frame) is the first piece. The task says no saved-game version change is needed; main holds version 46 and another running task takes 47. If your reading shows a change of the saved game's shape is needed, say so in your report at once.

Read:
- Foundation: the part map entries of browser-view and simulation in foundations/part_map.md; decisions D-40, D-206, D-280, D-286, D-288, D-396, D-482, D-525, D-526, D-528, D-529, D-530, D-536, D-547, D-810, D-1130, D-1140, D-1141, D-1142, D-1146 and the index of the section "Tutorial" (`python -B .the-way/elements/common/decision_index.py --output .runs/planner/index.md --section Tutorial --decision D-... `); invariants browser-view-framework, content-identifiers, former-identifiers, saved-game-reader, save-version, simulation-isolation, simulation-type-check, scene-picture-coverage, terrain-drawing-numbers, browser-view-token-values, design-token-sources, function-and-file-size, cross-part-imports.
- Guidelines, each whole: guidelines/coding.md, guidelines/testing.md, guidelines/styleguide-browser-view.md, guidelines/coding-browser-module.md, guidelines/coding-simulation-module.md, guidelines/coding-content-data.md, src/browser/AGENTS.md.
- Product skills as files where the plan touches them: .claude/skills/loop2-play/SKILL.md, .claude/skills/loop2-scene-art/SKILL.md (the forest trees of "Las — rozstaje").

Limits of this computer, which every slice's checks must respect (put them in no slice's text; the orchestrator hands them on): another session runs beside this one; heavy commands go through a shared queue; no local run of the full gate, CI on the request is the gate; name test files in *Checks*, not directories. The tutorial has its own tests under tests/view/ and tests/sim/ — name those that hold the behaviour.

You may not read cycle.md or other agents' files of the record directory unless this handoff names them.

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
