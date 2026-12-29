# Handoff — review-slice-4

Stage: a review of a planned slice. Slice 4, range 4d365e8ed..edf3a3b5b.
Agent directory for working copies: .runs/review-slice-4/
Method: .the-way/task-cycle/review/SKILL.md (read it whole).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it. Read-only: you change no file of the repository.
The executor's report: .runs/task-cycles/potrawy-kucharza/reports/executor-4-report.md.
Report path: .runs/task-cycles/potrawy-kucharza/reports/review-slice-4-report.md — the input of the cycle's scripts, so write it as a file.
This slice is at a trust boundary: check crafted input at it.
A walk or a part of the task that the section leaves to a later slice is no finding here.

Below stands the executor's selection, as its handoff gave it.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 4 — a program may hold a cooking, and its start is tested

- **Goal:** The check of a program takes `cookDish` and `cookPot` with a dish as their target and refuses any other target; these are the actions „Ugotuj” and „Ugotuj garnek”, whose data, price and refusal (`src/browser/sim/cooking.ts`) Slice 3 made. Tests now hold what Slice 3 made: the data of both actions, their place in the lists written out by hand, the price of 3 and of 9 pieces, and the refusals: no campfire, an extinguished one, only a burning stick or torch on the tile, a campfire on another tile, missing pieces, and both missing at once, where the fire is named first.
- **Change:** `src/browser/sim/program-check.ts` · `tests/sim/data.test.mjs` · `tests/sim/item-sources.test.mjs` · `tests/sim/program-closed-lists.test.mjs` · `tests/sim/rule-pick-data.test.mjs` · `tests/sim/former-names.test.mjs` · `tests/sim/cooking-start.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `guidelines/coding-simulation-module.md` · `.runs/task-cycles/potrawy-kucharza/task.md:27-31` To do, item 1 · `tests/sim/data.test.mjs:1096-1186` groups of the pick · `tests/sim/data.test.mjs:2820-2915` revealing events · `foundations/invariants.md:364-373` program-closed-lists · `foundations/invariants.md:1438-1446` former-identifiers · `foundations/decisions.md:9861-9886` D-380 · Foundation entries, rows 2 and 11
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/sim/program-check.ts`, the check of a program from outside
- **Checks:** written first, failing: `tests/sim/cooking-start.test.mjs` and the two kinds in `tests/sim/program-closed-lists.test.mjs`. `npm run build`; `node --test --test-concurrency=2 tests/sim/cooking-start.test.mjs tests/sim/data.test.mjs tests/sim/item-sources.test.mjs tests/sim/program-closed-lists.test.mjs tests/sim/rule-pick-data.test.mjs tests/sim/former-names.test.mjs tests/sim/saved-program-edit.test.mjs tests/sim/action-targets.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3 · Foundation entries, rows 2 and 11

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Ogień musi się palić na początku każdego gotowania; wyjątkiem jest jedna próba na żarze na rozpalenie, do godziny po zgaśnięciu. — D-1024

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — The fire of a cooking: it has to burn at the start of each cooking, with one try on embers for each lighting — D-1024
- Foundation entries, row 11 — D-289 and D-290: the two actions, the condition, their groups and places — D-289 — D-289, D-290

## Current ranges of the foundation entries (where they differ from the section's, these hold)

- program-closed-lists — `foundations/invariants.md:364-373`
- former-identifiers — `foundations/invariants.md:1438-1446`
- D-380 — `foundations/decisions.md:9954-9979`
- D-1024 — `foundations/decisions.md:7697-7712`
- D-289 — `foundations/decisions.md:11768-11818`
- D-290 — `foundations/decisions.md:11820-11850`

The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.
