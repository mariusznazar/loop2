# Handoff — reviewer of the spec

Method: `.the-way/task-cycle/spec/SKILL.md` (`write-spec`), read whole; your variant is the review of a spec, made by an agent that did not write it. Stage: review of the spec; boundary: read-only, no edit of the spec, no product code, no commits.

Frozen task (read whole): `.runs/task-cycles/krotszy-pomiar-map/task.md`.
Spec under review: `.runs/task-cycles/krotszy-pomiar-map/spec.md`.
Report: `.runs/task-cycles/krotszy-pomiar-map/reports/spec-review-report.md`.
Working copies directory: `.runs/review-spec/`.
Read also `.runs/task-cycles/krotszy-pomiar-map/reports/common-constraints.md` — delegation, computer limits, report form, working copies. It binds you.

## Foundation

- Decisions (read each entry whole in `foundations/decisions.md`): D-438, D-448, D-468, D-477, D-483, D-488, D-429, D-427, D-794. Make an index of your own with `elements/common/decision_index.py` only if you need more.
- Invariants (`foundations/invariants.md`): `instrument-game-agreement`, `balance-instrument-file-writes`, `balance-instrument-repeatability`, `balance-instrument-threads`.
- Part map (`foundations/part_map.md`): `balance-tools`, `simulation`, `agent-workflow`.

## Guidelines, each whole

`guidelines/coding.md`, `guidelines/coding-balance-instrument.md`, `guidelines/testing.md`.

## Product files to start from

`balance/progression.mjs`, `balance/best-share.mjs`, `balance/stock.mjs`, `balance/threads.mjs`, `balance/worker.mjs`, `balance/cli.mjs`, `balance/engine.mjs`, `balance/character.mjs`, `balance/craftwork.mjs`, `balance/overlay.mjs`, `tests/sim/reference-programs.mjs`, `.claude/skills/loop2-balance/SKILL.md`.
