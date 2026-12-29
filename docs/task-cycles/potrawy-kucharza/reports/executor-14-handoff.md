# Handoff — executor-14

Stage: a slice, or the retry of a slice. Slice 14 of the plan.
Agent directory for working copies: .runs/executor-14/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; your variant is „a slice, or the retry of a slice”).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Report path: .runs/task-cycles/potrawy-kucharza/reports/executor-14-report.md — the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
Commit your work by path, with messages in English in the form of the repository's commits. Do not commit anything under .runs/.
The worktree has `npm ci` to be run where node_modules is missing, in the background through the shared queue.

The walk of this slice runs the product as .the-way/task-cycle/change/walkthrough.md gives. Browser: one at a time, headless, only with at least 6 GB of memory free. No limit on test runs holds back the walk.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 14 — the cook cooks on a map

- **Goal:** A cooking that ends on a map takes its pieces from the backpack and puts the portions there: „Ugotuj” takes 3 pieces and gives 1 portion, „Ugotuj garnek” takes 9 and gives 3. Each finished one grows „Gotowanie” by 1. The campfire has to burn at the start of every cooking, asked anew each time; a fire that goes out meanwhile does not stop it, and an attack breaks it off with no piece lost, the next one taking the whole time again. The ranks of „Dodatkowa porcja” give their chance of one more portion, 15 percentage points each, drawn once for a cooking, also of a pot, from the generator `cooking` that Slice 10 put into the map run; no draw where no rank is bought; a portion with no room is lost. A character that bought „Gotowanie na żarze” may start one cooking at a campfire that does not burn while the embers that Slice 9 gave the campfire last and are not used; the start itself uses them, also of a cooking an attack then breaks, and a start at a burning fire does not. The refusals and the choice of a rule follow `src/browser/sim/cooking.ts` of Slice 3, which now asks for the embers too; what is new of the portions and the draw stands there as well. With 2 sticks lit, no fuel added and no „Gotowanie na żarze” no cooking starts after the 60 minutes of the campfire, and with that branch exactly one does. A map run without a cooking gives the same as before. The slice walks a cook that cooks and eats on a map itself; its movement and place at the campfire come with Slice 22.
- **Change:** `src/browser/sim/cooking.ts` · `src/browser/sim/landing.ts` · `src/browser/sim/activity-start.ts` · `src/browser/sim/run.ts` · `src/browser/sim/camp-landing.ts` · `tests/sim/cooking-run.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/potrawy-kucharza/task.md:27-31` To do, item 1 · `.runs/task-cycles/potrawy-kucharza/task.md:49-53` To do, item 7 · `.runs/task-cycles/potrawy-kucharza/task.md:61-64` Acceptance criteria · `src/browser/sim/pieces.ts` · `src/browser/sim/skills.ts` · `tests/sim/furnace-embers.test.mjs` · `foundations/decisions.md:6191-6238` D-22 · `foundations/decisions.md:7460-7477` D-68 · `foundations/decisions.md:9867-9893` D-126 · `foundations/invariants.md:176-185` simulation-randomness · `foundations/invariants.md:187-196` action-in-progress · `foundations/invariants.md:165-174` map-run-repeatability · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-772` End the check · Foundation entries, rows 2, 3 and 9
- **Model:** cheaper
- **Risk:** none
- **Checks:** written first, failing: `tests/sim/cooking-run.test.mjs` (both halves of the second acceptance criterion, an attack, the pot, the extra portion and its room, the use of the embers). `npm run build`; `node --test --test-concurrency=2 tests/sim/cooking-run.test.mjs tests/sim/cooking-start.test.mjs tests/sim/cooking-tree.test.mjs tests/sim/campfire-embers.test.mjs tests/sim/action-in-progress.test.mjs tests/sim/simulation-randomness.test.mjs tests/sim/map-run-repeatability.test.mjs tests/sim/pieces-run.test.mjs tests/sim/program-rule-pick.test.mjs tests/sim/camp-landing.test.mjs tests/sim/camp-minutes.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; the walk of the Goal in the game
- **Depends on:** Slices 6, 12 and 13 · Foundation entries, rows 2, 3 and 9

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Ogień musi się palić na początku każdego gotowania; wyjątkiem jest jedna próba na żarze na rozpalenie, do godziny po zgaśnięciu. — D-1024
- Settlements to record, row 3 — Potrawy liczy się w sztukach i nie mają własnych liczb, więc gałęzie kucharza zmieniają gotowanie, a nie potrawę. — D-1025

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — The fire of a cooking: it has to burn at the start of each cooking, with one try on embers for each lighting — D-1024
- Foundation entries, row 3 — Dishes are counted and hold no numbers of their own — D-1025
- Foundation entries, row 9 — D-496: the branches of „Gotowanie” — D-496 — D-496, D-1026

## Current ranges of the foundation entries (where they differ from the section's, these hold)

- D-22 — `foundations/decisions.md:6191-6238`
- D-68 — `foundations/decisions.md:7460-7477`
- D-126 — `foundations/decisions.md:9867-9893`
- simulation-randomness — `foundations/invariants.md:176-185`
- action-in-progress — `foundations/invariants.md:187-196`
- map-run-repeatability — `foundations/invariants.md:165-174`
- D-1024 — `foundations/decisions.md:7706-7721`
- D-1025 — `foundations/decisions.md:7723-7736`
- D-496 — `foundations/decisions.md:8763-8786`
- D-1026 — `foundations/decisions.md:9029-9046`

The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.
