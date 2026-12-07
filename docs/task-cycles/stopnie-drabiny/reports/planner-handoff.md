# Handoff: the planner of the task `stopnie-drabiny`

You are the planner of one task cycle of the-way. The person who requested the cycle has delegated
the intermediate choices to the orchestrator; nothing you read here is that person's approval of an
open question. If the task, your sources or the numbers below do not pass your own arithmetic, say
so in the plan instead of fitting the plan to them.

## Worktree and method

- Work from the root of the worktree `the worktree's root`
  (branch `task/stopnie-drabiny`, base `e322afab`, the pinned the-way is `.the-way` at `06d828db`).
  Read nothing outside this worktree except what a path below names.
- Method of your stage: `.the-way/task-cycle/plan/SKILL.md` (`plan-task`). Read it whole; read a file
  it names only when the step that names it comes. Your stage ends when `plan.md` and `plan-size.md`
  are written and you return. Write no code, make no commit, run no gate.
- Your working directory for copies is `.runs/planner/` (name: `planner`).
- Write `plan.md` and `plan-size.md` in `.runs/task-cycles/stopnie-drabiny/` and your full report in
  `.runs/task-cycles/stopnie-drabiny/reports/planner-report.md` (the report file is the input of the
  cycle's scripts; `task-cycle/remarks_check.py` reads it). Your report holds, as the method gives,
  **Unread material** and **Searches not found or unclear**, each `none` or a list.
- `cycle.md` and the other files of `.runs/task-cycles/stopnie-drabiny/` are not yours to read unless
  this handoff names them.

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason.

## The task

- Frozen task: `.runs/task-cycles/stopnie-drabiny/task.md` (read it whole). Status `ready for cycle`,
  Project relation: plan item `stopnie-drabiny`. Human actions: none.
- Answers of step 4: trust boundary — no; irreversible operation — no; no open design choice; no
  reserved choice; route: planned slices (judged by the orchestrator: about fifteen new maps tuned by
  measurement, the numbers of Pustkowie and Pustkowie — legowisko, the path of the bandages, four
  small items after the tutorial, the foundation entries). The decision of the route is yours to
  challenge in your size report.
- Rows of *Settlements to record* 1–4 are accepted and go to the foundation step as the task gives
  them (row 1 decision, row 2 sentence of D-449, row 3 data/code and a sentence of D-379 only where
  the price changes, row 4 sentence of D-482).
- The process rules of the task cycle that bind you: foundation entries are written only through the
  project skills of the-way (`the-way-record-decision` and the others, by the path
  `task-cycle/skill/foundation_step.md` gives), so the plan lists them in its *Foundation entries*.

## Facts the orchestrator measured before the plan (read them as data, not as the plan)

1. The gate on the base `e322afab` is green: 4399 of 4399 node tests pass, `tests/agent_workflow` 89 OK,
   `tests/quality` 97 OK, `foundation_check.py` and `check_instructions.py` `0 error, 0 warn`. The list
   of checks failing before the change is empty. Log: `.runs/task-cycles/stopnie-drabiny/reports/base-gate.log`.
   The full gate takes 17 minutes on a cold Docker cache here; the orchestrator runs it, no slice does.
2. The full baseline measurement `progression` of every map on seeds 1–500 at the head of the base, with
   every reference program: `.runs/task-cycles/stopnie-drabiny/reports/baseline-progression.md`
   (the task's To do 1; it stands). The margins of the check "harder than the map that opens it" in runs,
   (best share of the opener − best share of the map with the opener's character) × 500, which the
   instrument does not print, are computed in `.runs/task-cycles/stopnie-drabiny/reports/baseline-margins.md`;
   they equal the figures of the task's Context, so the base reproduces the earlier measurement. Only
   Pustkowie reads `no`.
3. A full `progression` run takes about 9 minutes on 18 threads; a run narrowed with `--maps` and
   `--seeds 1-100` is far shorter (`.claude/skills/loop2-balance/SKILL.md`, "Timing"). Plan the slices
   so that the tuning of a slice uses narrowed runs and ends with a full run only where the slice's
   *Goal* needs it; the whole final measurement (task To do 6) is a separate slice or the
   orchestrator's, as you propose.

## What to read (the orchestrator's selection; the plan's *Read* may add to it)

Parts the work touches (part map `foundations/part_map.md`): `simulation` (`src/browser/sim/data/maps.ts`,
`src/browser/sim/data/skills.ts`, `tests/sim/**`, among them `tests/sim/reference-programs.mjs` and the
tests that list the maps in the order of the data), `balance-tools` (read only; `balance/progression.mjs`
function `mapsBefore`), `browser-view` (`src/browser/maps-screen.css`, `tests/view/hint-frame.test.mjs`)
and `agent-workflow` (`guidelines/styleguide-browser-view.md`, the two copies of
`loop2-balance/SKILL.md` in `.claude/skills/` and `.agents/skills/`) and `product-foundation`
(`foundations/decisions.md`, through the skills).

- Decisions: the index of the orchestrator's selection, `.runs/orchestrator/decision-index.md`
  (sections *Maps: their content, time and solving*, *Balance measurement*, *Character skills and nature
  energy*, *Tutorial*, *Screen Mapy and Siedziba*, `--part simulation`, `--part balance-tools`, and by
  identifier D-438, D-448, D-449, D-464, D-465, D-466, D-427, D-468, D-477, D-379, D-482, D-388, D-398,
  D-404, D-206, D-386). Read the index; open whole, in `foundations/decisions.md`, the decisions the
  work changes or answers otherwise — D-438, D-448, D-449, D-482, D-379 and D-466 — with their
  *Rejected*.
- Invariants: those whose *Part* is `simulation`, `balance-tools` or `every` and that bear on maps,
  the order of maps, solving and the first exploration (`first-exploration-discovery` among them), by
  `foundations/invariants.md`; the tests that cite them show which a change of the data can break.
- Glossary: `wall`, `rung` (and the terms the task uses), in `foundations/glossary.md`.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-content-data.md`,
  `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` (only the passage on the states of
  shared controls and the rule `.maps-who-heading` matter, but read the file as your method gives),
  `src/browser/AGENTS.md`.
- Skills of the product: `.claude/skills/loop2-balance/SKILL.md` (whole; its twin
  `.agents/skills/loop2-balance/SKILL.md` must stay equal).

## What the plan must make visible

- Coverage of every item of the task: To do 1–7 (7.1–7.4), the acceptance criterion, rows 1–4 of
  *Settlements to record*, the carried projected entries, the *Questions carried to cycle*.
- The order of slices follows the dependency the instrument has: a map is measured with everything
  that stands before it in the order of the rows of the data (`mapsBefore`), so an early rung changes
  every later measurement; say in each slice which maps are measured again and why the earlier slices
  are not undone.
- The bandage path (To do 5) is a measured choice between routes; the plan makes it a slice with a
  Goal that is checkable by a run and an explicit stop of the slice for the emergency exit (the
  price of „Ucisk” in `skills.ts`, `costs: [3]`) and for the "Needed from you" case.
- Honest size: a slice that adds many maps is too large; split by lines of rungs.
- Slices that touch the foundation, the styleguide and the skills copies are separate from slices of
  data, so a review of data does not wait on prose.
