# Handoff — planner

Method: `.the-way/task-cycle/plan/SKILL.md` (`plan-task`), read whole. Stage: plan; boundary: write `plan.md` and `plan-size.md` in the record's directory, no product code, no commits; return before any slice is made.

Frozen task (read whole): `.runs/task-cycles/krotszy-pomiar-map/task.md`.
Reviewed spec (read whole): `.runs/task-cycles/krotszy-pomiar-map/spec.md`.
Plan: `.runs/task-cycles/krotszy-pomiar-map/plan.md`. Report: `.runs/task-cycles/krotszy-pomiar-map/reports/planner-report.md`.
Working copies directory: `.runs/planner/`.
Read also `.runs/task-cycles/krotszy-pomiar-map/reports/common-constraints.md` — delegation, computer limits, report form, working copies. It binds you, and the *Checks* of every slice must fit its computer limits (no full gate; map measurements through the shared queue).

The move of the pin carried no check: this task moves no pin.

Keep the number of slices small: each costs a fresh agent. The piece of the spec's decision 12 (stock runs cut short) is last and revertible alone; the 60 % of processor time is measured before it.

## Foundation

- Decisions (read whole in `foundations/decisions.md`): D-438, D-448, D-468, D-477, D-483, D-488, D-429, D-427, D-794, D-263, D-425. New decisions of the task are numbered from D-980.
- Invariants (`foundations/invariants.md`): `instrument-game-agreement`, `balance-instrument-file-writes`, `balance-instrument-repeatability`, `balance-instrument-threads`.
- Part map (`foundations/part_map.md`): `balance-tools`, `simulation`, `agent-workflow`.

## Guidelines, each whole

`guidelines/coding.md`, `guidelines/coding-balance-instrument.md`, `guidelines/testing.md`; `guidelines/coding-simulation-module.md` for the slice that changes its text.
