# Handoff — executor-9

Stage: a slice, or the retry of a slice. Slice 9 of the plan.
Agent directory for working copies: .runs/executor-9/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; your variant is „a slice, or the retry of a slice”).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Report path: .runs/task-cycles/potrawy-kucharza/reports/executor-9-report.md — the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
Commit your work by path, with messages in English in the form of the repository's commits. Do not commit anything under .runs/.
The worktree has `npm ci` to be run where node_modules is missing, in the background through the shared queue.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 9 — a campfire of a map keeps its embers

- **Goal:** A campfire on a map says two more things: how many minutes its embers last, and whether they were used. When it goes out and its embers were not used since its last lighting, they last 60 game minutes, a number of the campfire's data, and lose one in each later minute; while it burns there are none. Any lighting makes it new, with embers not used. Fuel that brings the fire back does not: used embers stay used at the next going out, and unused ones last 60 minutes again. A campfire that never burned has none. The campfire that a camp program reads gets the same two fields with nothing in them; Slice 16 fills them. Nothing uses embers yet: Slice 14 starts a cooking on them and marks them used. No screen shows embers.
  Left failing: until Slice 12 the tests of the saved game named in Slice 2's Goal, `tests/sim/saved-game.test.mjs` and its neighbours, since the reader learns the fields in Slice 10.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/campfire.ts` · `src/browser/sim/world.ts` · `src/browser/sim/landing.ts` · `src/browser/sim/camp-pick.ts` · `tests/sim/campfire.test.mjs` · `tests/sim/world.test.mjs` · `tests/sim/encounters.test.mjs` · `tests/sim/furnace-fire.test.mjs` · `tests/sim/campfire-embers.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `src/browser/sim/types.ts:500-530` Campfire and Furnace · `tests/sim/encounters.test.mjs:200-310` a campfire during a fight · `.runs/task-cycles/potrawy-kucharza/task.md:53-53` To do, item 7, „Gotowanie na żarze” · `.runs/task-cycles/potrawy-kucharza/task.md:61-64` Acceptance criteria · `foundations/decisions.md:7462-7475` D-69 · `foundations/invariants.md:165-174` map-run-repeatability · Foundation entries, row 2
- **Model:** cheaper
- **Risk:** none
- **Checks:** written first, failing: `tests/sim/campfire-embers.test.mjs`. `npm run build`; `node --test --test-concurrency=2 tests/sim/campfire-embers.test.mjs tests/sim/campfire.test.mjs tests/sim/world.test.mjs tests/sim/encounters.test.mjs tests/sim/furnace-fire.test.mjs tests/sim/furnace-embers.test.mjs tests/sim/dismantle.test.mjs tests/sim/flint.test.mjs tests/sim/lantern-fire.test.mjs tests/sim/camp-pick.test.mjs tests/sim/map-run-repeatability.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Foundation entries, row 2

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Ogień musi się palić na początku każdego gotowania; wyjątkiem jest jedna próba na żarze na rozpalenie, do godziny po zgaśnięciu. — D-1024

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — The fire of a cooking: it has to burn at the start of each cooking, with one try on embers for each lighting — D-1024

## Current ranges of the foundation entries (where they differ from the section's, these hold)

- D-69 — `foundations/decisions.md:7472-7485`
- map-run-repeatability — `foundations/invariants.md:165-174`
- D-1024 — `foundations/decisions.md:7697-7712`

The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.
