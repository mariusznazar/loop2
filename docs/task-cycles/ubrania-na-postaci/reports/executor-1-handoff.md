# Handoff: executor of slice 1 (make-change)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Method: .the-way/task-cycle/change/SKILL.md, variant: a slice, or the retry of a slice.
Make this slice only, commit it on the task branch, and return.
Report path: .runs/task-cycles/ubrania-na-postaci/reports/executor-1-report.md (the report file is the input of the cycle's scripts; write it).
Working copies: .runs/executor-1/

The ranges of code and tests named below are of the plan's base 8f9d9abf; where an earlier slice changed a file, find the passage by its words.
A walk through the running product, where the section asks one, runs as .the-way/task-cycle/change/walkthrough.md gives; the limits of this computer in common.md hold it too, and hold back the full gate, not the walk.

## Current ranges of foundation entries (these hold)

- D-141: `foundations/decisions.md:7815-7843` (the plan's 7830-7859 is of its base)
- D-481: `foundations/decisions.md:15677-15734` (the plan's 15710-15768 is of its base)
- D-452: `foundations/decisions.md:15409-15422` (the plan's 15442-15456 is of its base)
- simulation-isolation: `foundations/invariants.md:214-224` (the plan's 214-225 is of its base)
- simulation-inputs: `foundations/invariants.md:226-234` (the plan's 226-235 is of its base)
- map-run-repeatability: `foundations/invariants.md:165-174` (the plan's 165-175 is of its base)
- simulation: `foundations/part_map.md:37-53` (the plan's 37-54 is of its base)
- combat turn: `foundations/glossary.md:175-179` (the plan's 175-180 is of its base)

## Your section of the plan, word for word

### Slice 1 — The simulation tells the gear each turn of a fight leaves

- **Goal:** `encounterTurns` gives, beside the result of the turns, the gear the character has after
  each side's action in each turn, from the same resolving that gives the turns. The resolver returns
  it next to its `CombatResult`; the minute that resolves the fight and the passing of that minute hand
  it on as a field of their own return, present only where a fight was resolved. It enters neither the
  state, nor `CombatResult`, nor a turn's record, nor an event; `resolveCombat` keeps its signature. No
  rule, number or draw changes, so the saved game, the chronicle and the balance stay as they are. The
  test written first: a „Załóż” in a turn before the last, and a shield that breaks in the middle, also
  at a blow that took no health, are told at their turn and side; the gear told for the last turn equals
  the gear of the run once the fight is resolved, for every creature and with either side acting first;
  a run saved after such a fight has the same fields as before, and its events and turn records hold
  nothing of the break. Nothing a user sees changes, so the slice has no walk.
- **Change:** `src/browser/sim/combat.ts` · `src/browser/sim/run.ts` · `src/browser/sim/game.ts` ·
  `src/browser/sim/run-readouts.ts` · `tests/sim/encounter-gear.test.mjs`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/spec.md:115-125` 5a. In a fight the dress follows the turn shown ·
  `.runs/task-cycles/ubrania-na-postaci/spec.md:24-34` Constraints · `.runs/task-cycles/ubrania-na-postaci/spec.md:192-211` 10. What the tests hold · `foundations/decisions.md:7830-7859` D-141 · `foundations/decisions.md:15710-15768` D-481 · `foundations/decisions.md:15442-15456` D-452 ·
  `foundations/invariants.md:214-225` simulation-isolation · `foundations/invariants.md:226-235` simulation-inputs · `foundations/invariants.md:165-175` map-run-repeatability ·
  `foundations/part_map.md:37-54` simulation · `foundations/glossary.md:175-180` combat turn · `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` · `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:213-214` Trust boundaries, the lines on sprites · `guidelines/testing.md:284-468` AI in tests to unit test · `tests/sim/encounter-turns.test.mjs` ·
  `tests/sim/shield.test.mjs` · `tests/sim/gear-combat.test.mjs:1-120` head of the file, its fixtures
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** first the failing `npm test -- tests/sim/encounter-gear.test.mjs`; then
  `npm test -- tests/sim/encounter-turns.test.mjs`, `npm test -- tests/sim/shield.test.mjs`,
  `npm test -- tests/sim/gear-combat.test.mjs`, `npm test -- tests/sim/gear-combat-wear.test.mjs`,
  `npm test -- tests/sim/simulation-inputs.test.mjs`, `npm test -- tests/sim/saved-game.test.mjs`,
  `npm run typecheck`; no measurement of the balance, which the orchestrator settles apart
- **Depends on:** none
