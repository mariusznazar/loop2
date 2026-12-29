# Handoff — executor-13

Stage: a slice, or the retry of a slice. Slice 13 of the plan.
Agent directory for working copies: .runs/executor-13/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; your variant is „a slice, or the retry of a slice”).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Report path: .runs/task-cycles/potrawy-kucharza/reports/executor-13-report.md — the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
Commit your work by path, with messages in English in the form of the repository's commits. Do not commit anything under .runs/.
The worktree has `npm ci` to be run where node_modules is missing, in the background through the shared queue.

The walk of this slice runs the product as .the-way/task-cycle/change/walkthrough.md gives. Browser: one at a time, headless, only with at least 6 GB of memory free. No limit on test runs holds back the walk.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 13 — an eaten dish works on a map

- **Goal:** On a map a dish works from the end of its eating. „Zjedz” of a thing with the property `dish` sets the field `dish` of the map run, which Slice 10 made, to that thing with its whole minutes, 180 for the soup and 240 for the brew. The same dish sets the time anew and adds nothing; another one takes the place of the one that works; ordinary food leaves it. While the soup works, satiety falls 50 % slower; while the brew works, the cooling is 25 percentage points lower beside those of the clothes and of „Ciepły posiłek”, under the same cap of 70 %. The minutes pass in the step of the body, as those of the warm meal do, so they stand still in the minutes of a fight. „Szybki posiłek”, „Pożywny posiłek” and „Ciepły posiłek” work on a dish as on other food, and „Jedzenie” grows. The dish ends with the map run. What counts how long until the character starves or freezes counts the slowed rate. Where a dish takes the place of another still working, the game gives a new event that names the one replaced; a dish whose time passed gives none, and neither does the same dish eaten again. A map run with no dish gives the same as before. The slice walks the eating of both dishes from a backpack that holds them itself; the lines, the explanations and the entry of the chronicle come with Slices 18 and 19.
- **Change:** `src/browser/sim/body.ts` · `src/browser/sim/worn.ts` · `src/browser/sim/landing.ts` · `src/browser/sim/run.ts` · `src/browser/sim/camp-landing.ts` · `tests/sim/dish-effect.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/potrawy-kucharza/task.md:32-38` To do, items 2 to 4 · `.runs/task-cycles/potrawy-kucharza/task.md:61-64` Acceptance criteria · `src/browser/sim/types.ts:287-288` WarmMeal · `tests/sim/warm-meal.test.mjs` · `foundations/decisions.md:6985-7010` D-58 · `foundations/decisions.md:6191-6238` D-22 · `foundations/decisions.md:4088-4135` D-206 · `foundations/invariants.md:165-174` map-run-repeatability · `foundations/invariants.md:187-196` action-in-progress · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-772` End the check · Foundation entries, rows 1 and 10
- **Model:** cheaper
- **Risk:** none
- **Checks:** written first, failing: `tests/sim/dish-effect.test.mjs` (each effect, the cap, the same dish, another dish with its event, ordinary food, a fight, the end of the run, the counts until hunger and cold). `npm run build`; `node --test --test-concurrency=2 tests/sim/dish-effect.test.mjs tests/sim/warm-meal.test.mjs tests/sim/warm-clothing.test.mjs tests/sim/clothing.test.mjs tests/sim/body.test.mjs tests/sim/eating-time.test.mjs tests/sim/effect-branches.test.mjs tests/sim/map-run-repeatability.test.mjs tests/sim/map-card.test.mjs tests/sim/camp-landing.test.mjs tests/view/body-row.test.mjs tests/view/chronicle-entries.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; the walk of the Goal in the game
- **Depends on:** Slice 12 · Foundation entries, rows 1 and 10

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Działa tylko ostatnio zjedzona potrawa. — D-1023

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — „How does one dish differ from another?”: the two dishes, their numbers and the rule that only the dish eaten last works — D-1023
- Foundation entries, row 10 — D-58: the brew under the cap of 70 %, the soup and the fall of satiety, the minutes of combat — D-58 — D-58, D-1023

## Current ranges of the foundation entries (where they differ from the section's, these hold)

- D-58 — `foundations/decisions.md:6985-7010`
- D-22 — `foundations/decisions.md:6191-6238`
- D-206 — `foundations/decisions.md:4088-4135`
- map-run-repeatability — `foundations/invariants.md:165-174`
- action-in-progress — `foundations/invariants.md:187-196`
- D-1023 — `foundations/decisions.md:7685-7704`

The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.
