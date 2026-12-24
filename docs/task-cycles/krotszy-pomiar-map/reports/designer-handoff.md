# Handoff — designer of the spec

Method: `.the-way/task-cycle/spec/SKILL.md` (`write-spec`), read whole. Stage: design of the spec; boundary: write `spec.md`, no plan, no product code, no commits.

Frozen task (read whole): `.runs/task-cycles/krotszy-pomiar-map/task.md`.
Spec to write: `.runs/task-cycles/krotszy-pomiar-map/spec.md`.
Report: `.runs/task-cycles/krotszy-pomiar-map/reports/designer-report.md`.
Working copies directory: `.runs/designer/`.
Read also `.runs/task-cycles/krotszy-pomiar-map/reports/common-constraints.md` — delegation, computer limits, report form, working copies. It binds you.

## The open design choice

The task leaves open (its *Questions carried to cycle*): the grain of a saved record (per map, per program on a map, or per run with its starting character) and the names of the two flags; how the fingerprint of the code leaves out map data that lives in code the map run loads (`src/browser/sim/data/maps.ts`) while every game change stays covered; what the fingerprint cannot cover and is therefore counted anew; whether a change of comments alone invalidates; whether the comparison with the opener may take the main table's result when the starting character is identical. The settled behaviour of the task stands: never widen it. A wrong reuse of a saved result is silent, so soundness of the fingerprint weighs more than reuse.

The task's last item (the stock runs cut short, point 9 of *To do*) is a separate piece that must be revertible on its own.

## Foundation

- Decisions (read each entry whole in `foundations/decisions.md`): D-438, D-448, D-468, D-477, D-483, D-488, D-429, D-427, D-794. Make an index of your own with `elements/common/decision_index.py` only if you need more.
- Invariants (`foundations/invariants.md`): `instrument-game-agreement`, `balance-instrument-file-writes`, `balance-instrument-repeatability`, `balance-instrument-threads`.
- Part map (`foundations/part_map.md`): `balance-tools`, `simulation`, `agent-workflow`.

## Guidelines, each whole

`guidelines/coding.md`, `guidelines/coding-balance-instrument.md`, `guidelines/testing.md`.

## Product files to start from

`balance/progression.mjs`, `balance/best-share.mjs`, `balance/stock.mjs`, `balance/threads.mjs`, `balance/worker.mjs`, `balance/cli.mjs`, `balance/engine.mjs`, `balance/character.mjs`, `balance/craftwork.mjs`, `balance/overlay.mjs`, `tests/sim/reference-programs.mjs`, `.claude/skills/loop2-balance/SKILL.md`.
