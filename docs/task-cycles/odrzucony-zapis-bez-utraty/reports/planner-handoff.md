# Handoff — planner (`plan-task`)

You are the planner of one task cycle of the-way. The user's delegation: the person who started the
cycle delegated intermediate choices to the orchestrator; no human answers questions in the cycle.
Never label an answer as the human's approval.

- Worktree (work from its root): `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`
- Method: read whole `.the-way/task-cycle/plan/SKILL.md` and the files it names when the step that names them comes. Your stage ends at the plan: you write no code, no test, no foundation entry.
- Frozen task (read whole): `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md`. No spec exists. The pin was not moved. Base: `04a71844881938e9d3d9ec9225d0668b1b4f8c17` on `main`. No check failed on the base.
- Answers of step 4: trust boundary = YES (load of a saved game, `account-api.ts`, the server's save route); irreversible operation = NO; open design choice = none. The wire form of the marker (name and value in the body of `PUT /api/saved-game`, its check by the server beside `version`, `basedOn`, `game`; D-204, D-104) is a choice of how: settle it in the plan's *Choices* with the smallest form that fits D-07/D-210 (the server reads nothing of the game).
- Plan path: `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md`; size report: `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan-size.md`.
- Report path (the report file is the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it): `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/planner-report.md`. Begin the report with your status. Include **Unread material** and **Searches not found or unclear** (`none` is an answer).
- Your directory for working copies: `.runs/planner/` (directly under the ignored `.runs/` of the worktree).
- `cycle.md` and the other files of the record directory (other handoffs, reports) are not yours to read unless named here.

Working copies (word for word from the process): An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. Before the agent returns, each time it returns, it removes its copy and states in the report where each copy stood and that it was removed.

## What to read

- Product guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-database-access.md`, `guidelines/coding-http-application.md`, `guidelines/coding-browser-api-client.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md` (large; the task changes its rule "Trust boundaries"), `src/browser/AGENTS.md`, and `guidelines/styleguide-browser-view.md` (`src/browser/view/app.ts` is a file of browser-view).
- Foundation: the parts are `simulation`, `account-server`, `browser-view`, `product-foundation`, `build-tools` (tests). Run `python -B .the-way/elements/common/decision_index.py --output .runs/planner/index.md` as "Reading the foundation" (`elements/common/way_of_working.md`) gives, with `--part` for each part and `--decision` for D-399, D-206, D-204, D-210, D-96, D-213, D-386, D-403, D-401, D-425, D-73, D-07, D-104, D-209, D-402, D-400; open whole the ones the work changes. Invariants: `previous-save-slot` whole, and those whose *Part* names a touched part and bears on the load, the save or the tests of them. Part map whole, glossary whole.
- Code (map before you size slices): `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `src/browser/account-api.ts`, `src/browser/sim/programs.ts` (`checkAction`), `src/browser/view/app.ts` (`showGame`), `src/server/database.ts` (`writeSavedGame`) and the server route that takes `PUT /api/saved-game`, the ~15 places of *Context* (gear.ts, trip.ts, chest-lines.ts, gathering.ts, loot.ts, game.ts, end-window-lines.ts, skills.ts, wear.ts, gear-lines.ts, body.ts, body-row.ts), and the tests `tests/sim/saved-game*.test.mjs`, `tests/sim/previous-programs.test.mjs`.

## What to plan (guidance of the orchestrator; the task binds)

All 10 items of *To do* and the 9 rows of *Settlements to record*, with these constraints:
- `Foundation entries` first (decisions D-213, D-386, D-399, D-206, D-204, D-425 (conditional on size after the change), invariant `previous-save-slot` and a new invariant for the tolerance (row 3), the glossary where needed, the coding guideline for row 6) — written through the foundation skills as `task-cycle/skill/foundation_step.md` gives; the plan names rows and *From*.
- Slices marked *Risk* trust boundary: those touching the load, `account-api.ts`, the server route, the marker.
- Order for the cheapest dependency chain: shared checking functions → load trimmed → simulation tolerance + tolerance test → server + browser marker → test rewrite (chain of historical versions, matrix of bad numbers from a table) → guidelines/testing.md edits → comments. Split anything too large for one executor with the size script; `tests/sim/saved-game.test.mjs` is 7 400 lines.
- The full gate (`npm test`, about 26 minutes) is run by the orchestrator only, on a start signal; slices' *Checks* name focused checks only (one test file at a time).
- Item 3 of the task: if your count of simulation places to harden exceeds what the cycle can finish, state the number in your report instead of cutting scope silently; the human decides a split.
