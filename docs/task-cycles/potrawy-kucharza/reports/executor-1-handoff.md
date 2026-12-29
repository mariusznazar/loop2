# Handoff — executor-1

Stage: a slice, or the retry of a slice. Slice 1 of the plan.
Agent directory for working copies: .runs/executor-1/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; your variant is „a slice, or the retry of a slice”).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Report path: .runs/task-cycles/potrawy-kucharza/reports/executor-1-report.md — the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
Commit your work by path, with messages in English in the form of the repository's commits. Do not commit anything under .runs/.
The worktree has `npm ci` to be run where node_modules is missing, in the background through the shared queue.

The walk of this slice runs the product as .the-way/task-cycle/change/walkthrough.md gives. Browser: one at a time, headless, only with at least 6 GB of memory free. No limit on test runs holds back the walk.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 1 — move the walk targets and the start of an activity out of two full files

- **Goal:** Behaviour does not change. `src/browser/sim/program.ts` holds 791 lines and `src/browser/sim/run.ts` 775 of the 800 that D-425 allows, comments and blank lines not counted, and later slices add to both. Out of `program.ts` go the functions that find a target to walk to — `nearestCampfireMinutes`, `walkTarget`, `campfireTarget`, `furnaceTarget`, `nearestByWalking` — to a new file `src/browser/sim/walk-targets.ts`, whose functions take only the parts of a map run they read, so that the file uses no type of `program.ts`. Out of `run.ts` goes `startActivity` to a new file `src/browser/sim/activity-start.ts`, which itself declares the type of the event `activityStarted` that it gives; the union `GameEvent` of `run.ts` then takes that type in. Neither file re-exports what the other defines, no pair of files uses each other's definitions, and every import, in tests too, points at the new place.
- **Change:** `src/browser/sim/program.ts` · `src/browser/sim/walk-targets.ts` · `src/browser/sim/run.ts` · `src/browser/sim/activity-start.ts` · `tests/sim/simulation-inputs.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `foundations/decisions.md:898-915` D-425 · `foundations/invariants.md:1488-1496` function-and-file-size · `foundations/invariants.md:226-234` simulation-inputs · `foundations/invariants.md:214-224` simulation-isolation · `foundations/invariants.md:285-294` walk-target · `.claude/skills/loop2-balance/SKILL.md:722-773` A rebuild of the simulation
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`; `node --test --test-concurrency=2 tests/sim/walk-target.test.mjs tests/sim/walk-feasibility.test.mjs tests/sim/furnace-walk.test.mjs tests/sim/simulation-inputs.test.mjs tests/sim/map-run-repeatability.test.mjs tests/sim/program-rule-pick.test.mjs tests/sim/world.test.mjs tests/sim/skills.test.mjs tests/sim/purity.test.mjs`; `python -B tests/quality/test_function_and_file_size.py` through the queue. The proof that nothing changed: `sweep` on seeds 1-500, on the base and on this slice, of the programs `forestLairClub` and `slopeFlintCamp` with the flags of the skill's section, and `cmp` of the two pairs of files; Slice 17 plays all reference programs. `grep -rn "walkTarget\|campfireTarget\|furnaceTarget" src tests` names no import from `program.js`.
- **Depends on:** none

## Current ranges of the foundation entries (where they differ from the section's, these hold)

- D-425 — `foundations/decisions.md:898-915`
- function-and-file-size — `foundations/invariants.md:1488-1496`
- simulation-inputs — `foundations/invariants.md:226-234`
- simulation-isolation — `foundations/invariants.md:214-224`
- walk-target — `foundations/invariants.md:285-294`

The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.
