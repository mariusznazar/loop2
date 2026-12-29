# Handoff — executor-16

Stage: a slice, or the retry of a slice. Slice 16 of the plan.
Agent directory for working copies: .runs/executor-16/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; your variant is „a slice, or the retry of a slice”).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Report path: .runs/task-cycles/potrawy-kucharza/reports/executor-16-report.md — the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
Commit your work by path, with messages in English in the form of the repository's commits. Do not commit anything under .runs/.
The worktree has `npm ci` to be run where node_modules is missing, in the background through the shared queue.

The walk of this slice runs the product as .the-way/task-cycle/change/walkthrough.md gives. Browser: one at a time, headless, only with at least 6 GB of memory free. No limit on test runs holds back the walk.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 16 — the camp cooks, and a dish works there

- **Goal:** At the end of a cooking at the camp its pieces leave the chest and its portions enter it, with the same extra portion as on a map, drawn from the generator `cooking` of the character's entry of the camp, and „Gotowanie” grows by 1; a fire that went out or hunger in the meantime spoils nothing. The campfire of the camp has embers as one of a map has: 60 minutes after it went out, one start for all characters together, by a character that has „Gotowanie na żarze”, renewed only by a lighting and not by fuel; the start uses it. A dish eaten at the camp works there: the field `dish` of the character's entry, which Slice 10 made, is set as on a map and loses a minute with every minute of the camp; the soup slows the fall of satiety by 50 %, the brew gives only its satiety, since the camp has no cold, though its minutes pass too. A character that leaves for a map loses its dish for good, and a dish of a map run does not come back to the camp. A character with no camp program eats a dish only where the chest gives no other food. The report of an absence counts every portion made, not every cooking. A long absence passes as fast as before for a camp without cooking. The slice walks a cook that cooks at the camp itself; its card names the dish with Slice 23.
- **Change:** `src/browser/sim/camp-pick.ts` · `src/browser/sim/camp-landing.ts` · `src/browser/sim/camp-minutes.ts` · `src/browser/sim/camp-state.ts` · `src/browser/sim/cooking.ts` · `tests/sim/camp-cooking.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `src/browser/sim/body.ts` · `.runs/task-cycles/potrawy-kucharza/task.md:41-48` To do, item 6 · `.runs/task-cycles/potrawy-kucharza/task.md:53-53` To do, item 7, „Gotowanie na żarze” · `tests/sim/camp-fixture.mjs` · `foundations/decisions.md:11254-11275` D-1004 · `foundations/decisions.md:7320-7333` D-1005 · `foundations/decisions.md:9566-9579` D-1006 · `foundations/decisions.md:11292-11303` D-1008 · `foundations/decisions.md:11305-11322` D-1009 · `foundations/invariants.md:1178-1186` catch-up-state · `foundations/invariants.md:1188-1196` catch-up-minutes · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-772` End the check · Foundation entries, rows 1, 2, 6, 7, 10 and 16
- **Model:** same — the minutes of the camp, its shared fire and an absence meet here
- **Risk:** none
- **Checks:** written first, failing: `tests/sim/camp-cooking.test.mjs`. `npm run build`; `node --test --test-concurrency=2 tests/sim/camp-cooking.test.mjs tests/sim/camp-cooking-pick.test.mjs tests/sim/camp-landing.test.mjs tests/sim/camp-minutes.test.mjs tests/sim/camp-pick.test.mjs tests/sim/camp-return.test.mjs tests/sim/camp-together.test.mjs tests/sim/camp-lantern.test.mjs tests/sim/camp-energy.test.mjs tests/sim/chest-leave.test.mjs tests/sim/catch-up.test.mjs tests/sim/saved-game-dish.test.mjs tests/view/camp-report.test.mjs`, through the queue; `python -B .the-way/elements/common/foundation_check.py`; the walk of the Goal in the game
- **Depends on:** Slice 15 · Foundation entries, rows 1, 2, 6, 7, 10 and 16

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Działa tylko ostatnio zjedzona potrawa. — D-1023
- Settlements to record, row 2 — Ogień musi się palić na początku każdego gotowania; wyjątkiem jest jedna próba na żarze na rozpalenie, do godziny po zgaśnięciu. — D-1024

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — „How does one dish differ from another?”: the two dishes, their numbers and the rule that only the dish eaten last works — D-1023
- Foundation entries, row 2 — The fire of a cooking: it has to burn at the start of each cooking, with one try on embers for each lighting — D-1024
- Foundation entries, row 6 — D-1005: a dish eaten at the camp does not go into a map run — D-1005
- Foundation entries, row 7 — D-1004: neither hunger nor a fire that went out stops a cooking as work; a character with no camp program eats a dish last — D-1004
- Foundation entries, row 10 — D-58: the brew under the cap of 70 %, the soup and the fall of satiety, the minutes of combat — D-58 — D-58, D-1023
- Foundation entries, row 16 — D-447 and D-1009: the working dish on the card, and the portions cooked in the report — D-447 — D-447, D-1009

## Current ranges of the foundation entries (where they differ from the section's, these hold)

- D-1004 — `foundations/decisions.md:11254-11275`
- D-1005 — `foundations/decisions.md:7320-7333`
- D-1006 — `foundations/decisions.md:9566-9579`
- D-1008 — `foundations/decisions.md:11292-11303`
- D-1009 — `foundations/decisions.md:11305-11322`
- catch-up-state — `foundations/invariants.md:1178-1186`
- catch-up-minutes — `foundations/invariants.md:1188-1196`
- D-1023 — `foundations/decisions.md:7685-7704`
- D-1024 — `foundations/decisions.md:7706-7721`
- D-58 — `foundations/decisions.md:6985-7010`
- D-447 — `foundations/decisions.md:5231-5255`

The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.

## From slices 10 and 15 (binding)

- The load refuses embers under a burning fire. `campfireAfter` in `camp-landing.ts` must set `emberMinutesLeft` to 0 on a lighting or a feeding and `embersUsed` to false on a lighting.
- The walk of slice 15 was not run. Your walk also shows that a camp program holding „Ugotuj” with the condition „Działanie potrawy” loads and cooks at the camp.
- Run larger test sets through the shared queue (heavy.py), as common.md says.
