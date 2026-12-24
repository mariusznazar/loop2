# Handoff: planner

Method: read `.the-way/task-cycle/plan/SKILL.md` whole and follow it (stage `plan-task`).
Stage and boundary: write the plan of slices and its size report, then return. Make no code, no commit.
Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/planner-report.md`
Plan: `.runs/task-cycles/galezie-nie-liczbowe/plan.md`; size report: `.runs/task-cycles/galezie-nie-liczbowe/plan-size.md`.
Your directory for working copies: `.runs/planner/`.

Frozen task (read whole): `.runs/task-cycles/galezie-nie-liczbowe/task.md`. No spec. No pin move, so no checks carried by one.
Base commit: 6f6a61a5 (= origin/main). Checks failing on the base: none.

Answers of the two questions at start: trust boundary YES — `src/browser/sim/saved-game.ts` (part `simulation`) and `assets/icons/**` (part `browser-view`); irreversible operation NO.
Open design choice: none found. Route: planned slices, because seven new branches, new actions and a condition, saved game, screens, scene, icons and foundation entries are too much for one agent.

Models: the orchestrator runs on claude-sonnet-5-6; the strongest class allowed is claude-opus-5-6. Set each slice's *Model* by the method (`cheaper`, `same` or `strongest`) and give the reason for every class other than `cheaper`. `cheaper` is below the orchestrator's model.

Further constraints for the plan:
- The foundation entries the task carries (every row of *Settlements to record*, the changes of *Decisions in play*, the environment facts for five icons) are written by the plan's *Foundation entries* step or by slices, as the method gives.
- The task's point 18 gives the file layout; the free room of `skills.ts` (at least 40 lines) is a hard requirement. Keep in mind the 800-line limit of `program.ts`, `understanding.ts`, `run.ts` and the 200-line limit of a function (D-425).
- The full `progression` measurement (point 9 of the task) is NOT a slice: it runs later, on the human's signal. No slice runs it.
- No slice runs the full gate.
- Parallel cycle of enchanting merges after this one; keep the lists' insertion places the task gives.

Guidelines to read whole: `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `src/browser/AGENTS.md`.
Part map: `foundations/part_map.md`.
Foundation entries: the index `.runs/planner/decisions-index.md` holds the question, binding sentences and scope of the decisions of *Decisions in play* and a few more; open others by number in `foundations/decisions.md` as you need. Invariants: `program-closed-lists`, `icon-credits` in `foundations/invariants.md`.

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


## Rules of this cycle that bind every agent

- Delegation: the person who requested this cycle delegated intermediate choices to the orchestrator. Questions go back to the orchestrator in your return, never to the human.
- Worktree: `the worktree of the task`, branch `task/galezie-nie-liczbowe`. Work from its root. Every other worktree and checkout of this repository is read-only for you; other cycles work in them now. Never run `git stash`.
- The files of `.runs/task-cycles/galezie-nie-liczbowe/` other than those this handoff names are not yours to read.
- Memory of the computer is nearly full. Before every test run and every build check the free physical memory and go on only with at least 5 GB free (PowerShell: `(Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB`); if it is less, wait and check again. Tests run with at most 2 processes at once (`node --test --test-concurrency=2 <files>`). Do NOT run `npm test` or any other run of the whole gate: CI on the request is the gate. Run focused tests of what you change.
- Browser: at most one at a time, only with at least 6 GB free, headless (no window). Close it when done.
- Do not run a `progression` measurement of the balance instrument; the human gives its start signal later.
- New decisions of this task are numbered D-770 to D-789, and no other number. D-790 and above belong to other tasks.
- After this task `src/browser/sim/data/skills.ts` must keep at least 40 free lines of code under the limit of 800.
- The version of the saved game is one higher than the one on `main` today (29); it is checked again just before the merge, since parallel cycles raise it too.
- The pinned the-way is `.the-way` in the worktree. Name of the other parallel cycles: enchanting (`task/zaklinanie`, merges after this one) and hints of program errors (`task/podpowiedzi-bledow-programu`). Their shared behaviour is written by the cycle merged second, not by this one.
- Your report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is required; write it at the report path given.
