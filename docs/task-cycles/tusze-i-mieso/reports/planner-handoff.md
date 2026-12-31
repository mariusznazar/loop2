# Handoff — planner

The person who requested this cycle has delegated intermediate choices to the orchestrator. You are the planner of one task cycle of the-way. Stage boundary: write the plan and its size report and return before any code or slice is made.

- Worktree (work from its root): the worktree of the task — branch task/tusze-i-mieso, base 41339c38bb9069d641334a831165bf981af6c45c (= origin/main).
- Method: `.the-way/task-cycle/plan/SKILL.md` (read it whole; a file it names only when its step comes).
- Frozen task (read it whole): `docs/task-cycles/tusze-i-mieso/task.md`. No spec was written.
- Plan and size report: `docs/task-cycles/tusze-i-mieso/plan.md`, `docs/task-cycles/tusze-i-mieso/plan-size.md`.
- Report: `docs/task-cycles/tusze-i-mieso/reports/planner-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); writing it is wanted.
- Your directory for working copies: `.runs/planner/`.
- `cycle.md` and other files of the record directory are not yours to read unless named here.

## Copied from the method's cycle, word for word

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

## Answers of the start

- Trust boundary: yes. The saved game state (the files the part map names for `simulation`) and `assets/icons/**`. Mark the slices that touch them in *Risk*.
- Irreversible operation: no.
- Route: planned slices.
- Model: the strongest class in this session is opus. Set each slice's *Model* by your method's measure; `strongest` means opus here.

## First step the task itself asks for (*Questions carried to cycle*)

Before you plan, compare the description with the base commit (the reworked fight and the new maps of the mage are merged): decision numbers, save version, and the code places named in *Context* and *Decisions in play*. What I checked: `SAVED_GAME_VERSION` is 47, so this task takes the next; D-1310..D-1329 are free; the loot of wolf, bear and fox is as the task says. Check the rest, the maps that keep food out or ask for feeding or a dish among them (new maps may have been added). A drift that changes how the game behaves goes back to the human: return `questions` and say which. A drift that changes only where the code lies you take into the plan and name in the report.

## Constraints on how checks run on this machine (they bind the *Checks* you write and every agent after you)

- Before any test run or build, at least 5 GB of memory free. Tests in 2 processes. Wait for a result with a loop, never a fixed long sleep.
- `tests/quality`, `npm ci` and larger test batches always in the background through the shared queue: `python <the shared queue script of the main checkout> -- <command>`.
- A trial break of code (mutation probe) runs only with the test meant to catch it.
- No full gate on this machine; CI on the request is the final gate.
- One headless browser at a time, only with at least 6 GB free.
- The product's screenshots for the request description: the task's human wants screenshots in the description; plan who takes them (a walk of the slice that shows the screens).

## Other work going on beside this task

Branches `task/reguly-bez-skakania` (program screen) and `task/zakladka-mapa-na-telefonie` (phone layout) are in progress; `main` is merged in before the request. Do not read or touch their worktrees.

## Foundation to read

Decisions (`foundations/decisions.md`, by identifier; make your own index with `.the-way/elements/common/decision_index.py` into your directory and open whole only what "Reading the foundation" in `.the-way/elements/common/way_of_working.md` gives): D-64, D-50, D-480, D-479, D-1004, D-983, D-65, D-184, D-187, D-188, D-311, D-179, D-439, D-183, D-189, D-460, D-305, D-376, D-22, D-193, D-495, D-496, D-493, D-770, D-120, D-126, D-121, D-1017, D-290, D-988, D-1092, D-1290, D-388, D-1240, D-1262, D-1060, D-992, D-1024, D-1026, D-1008, D-1009, D-340, D-289, D-440, D-487, D-438, D-477, D-982, D-720, D-27, D-206.

Invariants (`foundations/invariants.md`): trip-transfer, map-run-repeatability, simulation-randomness, simulation-inputs, content-identifiers, program-rule-pick, program-closed-lists, walk-feasibility, save-version, saved-game-reader, former-identifiers, catch-up-state, instrument-game-agreement, balance-instrument-repeatability, new-mechanic-entries, simulation-import-cycles, function-and-file-size, icon-file-content, icon-credits, scene-picture-coverage, first-map-balance, craftsman-first-maps, rule-state-from-pick, understanding-order, over-limit-game-state.

Part map: `foundations/part_map.md`, parts simulation, browser-view, balance-tools, agent-workflow (the list of reserved icons), build-tools (where sprite files of the cook are joined). Glossary: `foundations/glossary.md`, the terms the task uses.

## Guideline files (each whole)

`guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-balance-instrument.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, and `src/browser/AGENTS.md`. Skill files the change needs: `.claude/skills/loop2-scene-art/SKILL.md` (icons and movement); `.claude/skills/loop2-play/SKILL.md` for the walk.

## Sources outside the repository

The task's project definition and plan are not needed beyond what the task quotes; the definition is `the task's note in the author's backlog` (section of projected foundation changes: full wording of D-479 and of the other entries the task writes). Read the passages you need. The task's *Settlements to record* number the decisions this change writes from D-1310.
