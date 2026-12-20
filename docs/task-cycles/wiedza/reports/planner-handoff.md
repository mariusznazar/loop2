# Handoff to the planner (stage `plan-task`)

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator; the orchestrator's answers are never that person's approval. You get no human contact: questions go to the orchestrator as `questions` in your report.

## Where you work

- Worktree (your working directory, whose root you work from): `the task's worktree`, branch `task/wiedza`, base `4ab88401372d6468512baf19ef8522147f0374bc`. Do not `cd` elsewhere. Write nothing outside the record directory named below; you write no code.
- Method: read whole `.the-way/task-cycle/plan/SKILL.md` (in this worktree) and follow it; read a file it names, one beside it included, only when the step or variant that names the file comes. Your variant: the planner of the whole change (route: planned slices).
- Record directory (you write `plan.md` and `plan-size.md` there): `.runs/task-cycles/wiedza/`
- Your report: `.runs/task-cycles/wiedza/reports/planner-report.md` (the report file is the input of the cycle's scripts, e.g. `task-cycle/remarks_check.py`; where your tool refuses the write, return the report whole as your answer). The report needs its sections **Unread material** and **Searches not found or unclear** (`none` is an answer).
- Your directory for working copies: `.runs/planner/` (directly under the ignored `.runs/` of the worktree).

`cycle.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read unless named here.

## Working copies (word for word from the process)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason.

Remove your copies before you return and say in the report where each stood and that it was removed.

## Inputs

- Frozen task (read whole): `.runs/task-cycles/wiedza/task.md` (accepted 2026-12-19; its `Status: ready for cycle`; *Human actions*: none). Its *Context* holds measured sizes and the reasons for a split (127 000 tokens of guidelines per slice, Q6).
- Product rules: `AGENTS.md` of the worktree. Run no gate: the product's full tests (`npm test`) are held back by the human's instruction and run by the orchestrator; your *Checks* name focused checks only (WAY-160). The tests run through `python -B scripts/test.py`; read `guidelines/testing.md` for how focused tests are run before you write the *Checks*.
- Answers of step 4:
  - Trust boundary: **yes** — `src/browser/sim/saved-game.ts` (a saved game is read from the network): the slice(s) that touch the load of the new counts, the version bump and `guidelines/testing.md` "Trust boundaries" are marked *Risk* accordingly; also point 14 (a) (`tutorial-tracker.ts` restoring hints) is bound to the same version bump (task point 14).
  - Irreversible operation: **no**.
  - Open design choice: none (the orchestrator judged it; *Questions carried to cycle* are choices of how to make what the task settles — you may settle them in the plan as *Choices* with the evidence of the source).
  - Reserved choice: none.
- Foundation to read (select by identifier, by "Reading the foundation" of `.the-way/elements/common/way_of_working.md`): the entries of the task's *Decisions in play* — D-416, the new decision on what is new on Wiedza (projected, in the definition, not yet in the log), D-04, D-499, D-276, D-184, D-327, D-331, D-44, D-500, D-39, D-40, D-42, D-508, D-207, D-209, D-482, D-206, D-386, D-403, D-195, D-441, D-396, D-293, D-363, D-503, D-519; invariants `save-version`, `simulation-inputs`, `loop-run-knowledge`; the parts of `foundations/part_map.md` the change touches (`browser-view`, `simulation`, and the part holding `guidelines/` and `foundations/`). The projected entries are written whole in the task's *Decisions in play*; the foundation entries of the change are written by the-way skills `the-way-record-decision`, `the-way-record-invariant`, `the-way-update-part-map` (these are the foundation step's — the plan lists them as the plan's *Foundation entries* as `task-cycle/plan/SKILL.md` gives).
- Guidelines (each whole, by `.the-way/product-guidelines/reading.md`): `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-saved-game.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`. Their sizes (task *Context*): view-only chunk reads 124 410 tokens; simulation-with-saved-game chunk 57 041; a chunk that mixes view, simulation and saved game 132 434 — above the limit of 127 000 of Q6. So keep the simulation/saved-game chunk and the view chunk in separate slices; the guidelines slice (point 10, which edits `styleguide-browser-view.md` and `testing.md`) must itself stay within the limit and Q6 says: shorten other rules of the styleguide by as much as the Wiedza section adds, and where that cannot be done without losing meaning the cycle stops on a blocked request — plan that shortening as a part of the guidelines slice and say so.

## What the plan must do

Cover every item of the task (points 1–14), every row of *Settlements to record* (rows 1–9; row 7 is rejected), every projected entry the task carries (*Decisions in play*, "Zapisuje zadanie 7"), the *Acceptance criteria*, the *Questions carried to cycle*, and the *Context* facts (F4, F5, the readings of the chronicle member and of the switch member). Divide the change into slices that each fit by the size script, one after another; the foundation entries as the plan's *Foundation entries*. Mark *Model* (`cheaper` by default; a reason for any other class — the simulation with the saved game and the view slice of the screen are candidates for `same`), *Risk* (trust boundary where the files are `saved-game.ts` and the like), and give each slice's *Read* (decisions, invariants, guideline files, passages of the task) so that no slice reads above the limit. State for each slice what the walk through the running product shows (WAY-406): a slice that changes what a user sees names the walk (`task-cycle/change/walkthrough.md` is read by the executor).

Order hint, not binding: simulation with the saved game and its tests (counts, entering function, version bump, point 9, point 11 testing guidelines, point 14 (a)) before the view; the shared tile control and kitchen-sink page (points 3, 13) before the screen; the screen, card and sheet (points 1–8, 14 (b)); the styleguide (point 10); the foundation entries (point 12) as the plan's *Foundation entries*.

Return when `plan.md` and `plan-size.md` stand in the record directory; do not start any slice.
