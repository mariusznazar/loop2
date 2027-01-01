# Handoff — planner

Stage: the plan of the task's change, method `.the-way/task-cycle/plan/SKILL.md` (`plan-task`). Write no code and no foundation entry.

- Plan path: `.runs/task-cycles/mapa-z-miesem/plan.md`; size report `plan-size.md` beside it.
- Report path: `.runs/task-cycles/mapa-z-miesem/reports/planner-report.md`
- Your directory for working copies: `.runs/planner/`
- No reviewed spec. No pin move.

## Read
- The frozen task whole.
- Foundation by identifier (select and open as "Reading the foundation" in `.the-way/elements/common/way_of_working.md` gives): the decisions the task's *Decisions in play* names — D-136, D-1090, D-1091, D-1093, D-1095, D-1094, D-133, D-302, D-19, D-344, D-380, D-290, D-376, D-988, D-318, D-720, D-1092, D-187, D-1290, D-1023, D-1006, D-1024, D-1025, D-1026, D-479, D-1027, D-1028, D-144, D-327, D-1291, D-448, D-438, D-477, D-982, D-1098, D-449, D-466, D-485, D-621, D-314, D-622, D-1097, D-1029, D-27, D-271, D-1060, D-206, D-549 — and, added by the orchestrator, D-1310, D-1311, D-1340, D-488, D-1161, D-464; the glossary entry "those fed" (`foundations/glossary.md`, from line 454); the invariants of the parts `simulation`, `browser-view`, `balance-tools`, `build-tools` that bear on the change; `foundations/part_map.md`.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-simulation-module.md` (its rule „Gdzie dochodzi nowa mechanika”), `guidelines/coding-content-data.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-balance-instrument.md`, `guidelines/styleguide-browser-view.md`; `src/browser/AGENTS.md`.
- Product skills, read as files: `.claude/skills/loop2-scene-art/SKILL.md`, `.claude/skills/loop2-balance/SKILL.md`.

## Facts the orchestrator checked on the base
- The task's *Context* was read on an older `main`. On the base: tusze, meat, dried meat and „Opraw” are in; save version `SAVED_GAME_VERSION = 48` in `src/browser/sim/saved-game.ts`; D-1330 to D-1339 are free (the task gives the new decisions these numbers); the code places of *Context* agree.
- The task's point 10 and *Acceptance criteria* need reference programs of the cook on „Las — wykrot” and on „Las — wataha”, and the short check of the new map, counted on GitHub. An executor does not order that measurement: give in the plan which slice brings the programs, and the flags and what the result has to show; the orchestrator orders it after the last slice that changes numbers.

## Common terms of every dispatch of this cycle

- The person who requested this cycle delegated intermediate choices to the orchestrator. Send questions back to the orchestrator; never ask the human.
- Worktree (work from its root, run nothing from the main checkout): ``. The pinned the-way is its `.the-way`. Product rules: its `AGENTS.md`.
- Base of the task: `main` 396d8ab681d781df26b809694cf650bb1ddcce36, branch `task/mapa-z-miesem`.
- Frozen task: `.runs/task-cycles/mapa-z-miesem/task.md`.
- Step 4: trust boundary yes (saved-game reading files of `simulation`, picture and icon files under `assets/`); irreversible operation no; no open design choice; no reserved choice.
- `cycle.md` and the other files of the record directory are not yours to read unless this handoff names them. Your report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Sketches of the refinement, outside the worktree, read only: `.runs/refine/mapa-z-miesem/` (`zwierzeta-do-wyboru.png` and `zwierzeta.py`: lynx drawings, variant A; `ikony-do-wyboru.png` and `ikony.py`: the icon grids).

### Working copies (word for word from the cycle's skill)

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

### Rules of this computer (from the person who started the cycle; they bind)

- Do not run the whole test set, `npm test`, or the whole directories `tests/sim` and `tests/view` on this computer. Run only the test files that concern your change. A full run is GitHub's: the orchestrator orders it.
- Before every test run and build, check that at least 5 GB of memory is free. Run tests in 2 processes.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Wait for a result by a loop on a condition, never by a fixed sleep.
- Split a `sweep` or any other replay of many seeds into parts and run them side by side.
- A measurement of a map goes to GitHub (`measure-progression.yml`), not to this computer.
- Break code on purpose only together with the test that must catch it.
- Do not run the full gate locally: the CI run on the request is enough.
- A browser: one at a time, headless, with at least 6 GB free.
- Other sessions work beside this one; session `loop2-przebieg-podrozy` takes save version 49. Where this change needs a new save version it takes 50, raised at the end after `main` is merged.
