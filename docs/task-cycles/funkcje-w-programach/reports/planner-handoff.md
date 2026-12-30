# Handoff: planner (step 8 of the task cycle)

The person who requested this cycle has delegated intermediate choices to the orchestrator. You are the planner of one task's change. Method: read .the-way/task-cycle/plan/SKILL.md whole and follow it. You write no code, test or foundation entry, and you ask the human nothing: questions come back to me.

- Worktree (work from its root): the worktree
- Branch task/funkcje-w-programach, base c5b4d6638777df004ae5c0d52f55e12e76a8ab91
- Frozen task, read whole: .runs/task-cycles/funkcje-w-programach/task.md
- Spec: none (no open design choice)
- Plan path: .runs/task-cycles/funkcje-w-programach/plan.md ; size report: .runs/task-cycles/funkcje-w-programach/plan-size.md
- Report path: .runs/task-cycles/funkcje-w-programach/reports/planner-report.md . This report is the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write the file; if the write is refused, return the report whole as your answer.
- Your directory for working copies: .runs/planner/
- The other files of the record directory (cycle.md included) are not yours to read.

## Answers of step 4
- Trust boundary: yes. saved-game.ts, carried-*.ts and program-check.ts take in the saved game and programs; mark the slices that touch a trust boundary of the part map.
- Irreversible operation: no.

## What the human set for this cycle (binds the plan)
1. As few slices as the size limit allows.
2. Another cycle (the first map of the cook) merges into main first and raises the saved game version from 42 to 43. This task's version is 44. Every change of the saved game's shape (SAVED_GAME_VERSION, saved-game.ts, carried-*.ts) and the merge of main wait for the human's sign: put them in the LAST slice, and make every earlier slice possible and green without them. main is merged by the orchestrator just before that slice, so the plan should say what that slice and the merge have to reconcile (the task's section "Do sprawdzenia z kodem" lists points that can only be checked after the merge).
3. New decisions are numbered from D-1140 to D-1159.
4. Locally nobody runs a whole tests/sim or tests/view directory or the full gate: each slice's Checks name test files. Heavy commands (npm ci, tests/quality, larger test batches, builds) run in the background through: python .runs/heavy/heavy.py -- <command>. At least 5 GB of memory free before tests and builds, tests in 2 processes.
5. The task is not to change what a program without functions does, so no map measurement.

## What to read
- Decisions: the index of the selection for parts simulation and browser-view and the task's decisions is at .runs/orchestrator/index.md (read it; open whole the entries the method "Reading the foundation" of .the-way/elements/common/way_of_working.md tells to open). Propose each slice's Read from it.
- Part map: foundations/part_map.md, parts browser-view and simulation. Invariants whose Part names browser-view, simulation or every: foundations/invariants.md. Glossary: foundations/glossary.md.
- Guidelines, each whole: guidelines/coding.md, coding-simulation-module.md, coding-saved-game.md, coding-content-data.md, coding-browser-module.md, testing.md, styleguide-browser-view.md (with its order-of-work example). Add balance-instrument only if your plan changes balance/.
- Icon grid of the task (16x16, colours): .runs/inputs/ikony_funkcje_rysunki.json . The icon rules are in .claude/skills/loop2-scene-art/SKILL.md (the part about icons).
- Mockups (untracked, read only): .runs/refine/funkcje/ ; the task's Context names three errors in them that must not be carried over.

## Working copies (copied word for word from the cycle's skill)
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

