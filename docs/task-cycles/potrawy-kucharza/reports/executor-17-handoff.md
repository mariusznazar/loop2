# Handoff — executor-17

Stage: a slice, or the retry of a slice. Slice 17 of the plan.
Agent directory for working copies: .runs/executor-17/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; your variant is „a slice, or the retry of a slice”).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Report path: .runs/task-cycles/potrawy-kucharza/reports/executor-17-report.md — the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
Commit your work by path, with messages in English in the form of the repository's commits. Do not commit anything under .runs/.
The worktree has `npm ci` to be run where node_modules is missing, in the background through the shared queue.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 17 — the measurements are as they were

- **Goal:** The balance instrument gives for every reference program, on the seeds 1-500, exactly the results it gave on main as this branch took it, 459233816, after PR 290: no reference program holds a dish, and dishes change no result without one. The two sides are compared file by file with `cmp`; the base side runs in a worktree of the commit 459233816 in the agent's own directory for working copies. A test of the instrument holds that a dish counts among no things a craftsman makes and in no program the instrument builds, since a dish holds the property `dish` and no `recipe`. No code of the instrument changes; that it learns to measure dishes is another task. A difference found here is a fault of the slice that made it, and goes to the orchestrator with the first map, program and seed that differ.
- **Change:** `tests/balance/dishes-unmeasured.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-balance-instrument.md` · `.claude/skills/loop2-balance/SKILL.md:731-782` A rebuild of the simulation · `.runs/task-cycles/potrawy-kucharza/task.md:59-59` To do, item 13 · `.runs/task-cycles/potrawy-kucharza/task.md:61-64` Acceptance criteria · `balance/craftwork.mjs` · `tests/balance/craftwork.test.mjs` · `tests/sim/reference-programs.mjs:2354-2606` REFERENCE_PROGRAM_MAPS and REFERENCE_PROGRAM_NEEDS · `foundations/invariants.md:1498-1506` instrument-game-agreement · `foundations/invariants.md:165-174` map-run-repeatability
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`; `node --test --test-concurrency=2 tests/balance/dishes-unmeasured.test.mjs tests/balance/craftwork.test.mjs tests/balance/agreement.test.mjs tests/balance/extraction-stock.test.mjs tests/balance/craftsman-start.test.mjs`, through the queue; the `sweep` of every reference program on both sides and `cmp` of each pair, through the queue
- **Depends on:** Slice 16

## Current ranges of the foundation entries (where they differ from the section's, these hold)

- instrument-game-agreement — `foundations/invariants.md:1498-1506`
- map-run-repeatability — `foundations/invariants.md:165-174`

The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.
