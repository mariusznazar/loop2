# Handoff — executor-6

Stage: a slice, or the retry of a slice. Slice 6 of the plan.
Agent directory for working copies: .runs/executor-6/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; your variant is „a slice, or the retry of a slice”).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Report path: .runs/task-cycles/potrawy-kucharza/reports/executor-6-report.md — the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
Commit your work by path, with messages in English in the form of the repository's commits. Do not commit anything under .runs/.
The worktree has `npm ci` to be run where node_modules is missing, in the background through the shared queue.

The walk of this slice runs the product as .the-way/task-cycle/change/walkthrough.md gives. Browser: one at a time, headless, only with at least 6 GB of memory free. No limit on test runs holds back the walk.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 6 — the tree „Gotowanie” of the cook

- **Goal:** The cook alone learns a new skill `cooking` „Gotowanie”, which grows by 1 at the end of either cooking action, `cookDish` „Ugotuj” and `cookPot` „Ugotuj garnek”, made by Slice 3, however many portions it gives. Its thresholds are 3, 8, 15, 25, 40, 60, 85 and 115, which give 8 points against the 12 the whole tree costs. Its branches stand in a new file `src/browser/sim/data/branches-of-cooking.ts`: from level 1 „Szybkie gotowanie”, prices 1, 1, 1, 2 minutes less of every cooking for each rank; from level 2 „Dodatkowa porcja”, prices 1, 2, 15 percentage points of a chance for one more portion for each rank; from level 4 „Duży garnek”, price 3, which opens „Ugotuj garnek”; from level 5 „Gotowanie na żarze”, price 3, which lets one cooking start within 60 minutes after the campfire went out. The shortening works at once through the code that shortens actions; the chance is read by Slice 14 and the embers by Slices 14 and 16. The tree stands among the trees of one archetype where the data's order puts such trees, and enters the Understanding with the meeting of the cook, as its first action does. A cook is now able to pick „Ugotuj”; others see „robi to kucharz”. The slice walks the new tree on „Postać” of a cook itself.
- **Change:** `src/browser/sim/data/skills.ts` · `src/browser/sim/data/branches-of-cooking.ts` · `src/browser/sim/data/branch-effects.ts` · `src/browser/sim/data/archetypes.ts` · `tests/sim/data.test.mjs` · `tests/sim/spells-data.test.mjs` · `tests/sim/former-names.test.mjs` · `tests/sim/cooking-tree.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `src/browser/sim/data/branches-of-furnace.ts` · `.runs/task-cycles/potrawy-kucharza/task.md:49-54` To do, items 7 and 8 · `tests/sim/data.test.mjs:2137-2360` skills and trees · `tests/sim/counter.test.mjs:205-227` the points of a tree · `foundations/decisions.md:8556-8581` D-479 · `foundations/decisions.md:8672-8691` D-495 · `foundations/decisions.md:8693-8712` D-496 · `foundations/decisions.md:8298-8319` D-193 · `foundations/invariants.md:1218-1226` understanding-order · `foundations/invariants.md:1438-1446` former-identifiers · `foundations/invariants.md:998-1006` action-duration-minimum · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-772` End the check · Foundation entries, rows 5, 8 and 9
- **Model:** cheaper
- **Risk:** none
- **Checks:** written first, failing: `tests/sim/cooking-tree.test.mjs` (thresholds, prices, the cook alone, the minutes of a cooking by rank, the entering of the tree at the meeting). `npm run build`; `node --test --test-concurrency=2 tests/sim/cooking-tree.test.mjs tests/sim/data.test.mjs tests/sim/spells-data.test.mjs tests/sim/former-names.test.mjs tests/sim/counter.test.mjs tests/sim/skills.test.mjs tests/sim/tree-entry.test.mjs tests/sim/repertoire.test.mjs tests/sim/archetypes.test.mjs tests/sim/archetype-meeting.test.mjs tests/sim/archetype-reason.test.mjs tests/sim/understanding-order.test.mjs tests/sim/completed-understanding.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; the walk of the Goal in the game
- **Depends on:** Slices 4 and 5 · Foundation entries, rows 5, 8 and 9

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 5 — Spotkanie kucharza odsłania gotowanie i obie pierwsze potrawy. — D-1017

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 5 — D-121 and D-1017: the meeting of the cook reveals the cooking, both dishes and the condition — D-121 — D-1017
- Foundation entries, row 8 — D-479 and D-495: the tree „Gotowanie” of the cook alone, its thresholds, tiers and prices — D-479 — D-479, D-495, D-1026
- Foundation entries, row 9 — D-496: the branches of „Gotowanie” — D-496 — D-496, D-1026

## Current ranges of the foundation entries (where they differ from the section's, these hold)

- D-479 — `foundations/decisions.md:8616-8643`
- D-495 — `foundations/decisions.md:8734-8755`
- D-496 — `foundations/decisions.md:8757-8780`
- D-193 — `foundations/decisions.md:8361-8382`
- understanding-order — `foundations/invariants.md:1218-1226`
- former-identifiers — `foundations/invariants.md:1438-1446`
- action-duration-minimum — `foundations/invariants.md:998-1006`
- D-1017 — `foundations/decisions.md:9584-9599`
- D-1026 — `foundations/decisions.md:9019-9036`

The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.

## From the walk of slice 5

Slice 5 could not show „Ugotuj” greyed with „robi to kucharz” at a character that is no cook: no skill grows the cooking yet, so it is open to everyone. Your walk runs this case (task.md lines 27-31).
