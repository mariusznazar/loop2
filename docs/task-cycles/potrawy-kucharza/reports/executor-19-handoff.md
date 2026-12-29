# Handoff — executor-19

Stage: a slice, or the retry of a slice. Slice 19 of the plan.
Agent directory for working copies: .runs/executor-19/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; your variant is „a slice, or the retry of a slice”).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Report path: .runs/task-cycles/potrawy-kucharza/reports/executor-19-report.md — the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
Commit your work by path, with messages in English in the form of the repository's commits. Do not commit anything under .runs/.
The worktree has `npm ci` to be run where node_modules is missing, in the background through the shared queue.

The walk of this slice runs the product as .the-way/task-cycle/change/walkthrough.md gives. Browser: one at a time, headless, only with at least 6 GB of memory free. No limit on test runs holds back the walk.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 19 — the chronicle names a replaced dish

- **Goal:** When an eaten dish takes the place of another that still worked, the chronicle writes „Zupa jagodowa przestała działać” or „Gorący wywar z mchu przestał działać”, from the event that Slice 13 gives, with the verb in the gender of the dish's name in the data, as an entry of the kind of what happens around the character. A dish whose time passed writes nothing, and neither does the same dish eaten again. The slice walks the replacement in the game.
- **Change:** `src/browser/view/chronicle-entries.ts` · `tests/view/chronicle-dish.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/potrawy-kucharza/task.md:38-38` To do, item 4 · `src/browser/sim/run.ts:86-125` GameEvent · `foundations/decisions.md:14022-14057` D-344 · `foundations/decisions.md:13841-13912` D-340 · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-772` End the check · Foundation entries, rows 1 and 15
- **Model:** cheaper
- **Risk:** none
- **Checks:** written first, failing: `tests/view/chronicle-dish.test.mjs`. `npm run build`; `node --test --test-concurrency=2 tests/view/chronicle-dish.test.mjs tests/view/chronicle-entries.test.mjs tests/view/lantern-words.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; the walk of the Goal in the game
- **Depends on:** Slice 13 · Foundation entries, rows 1 and 15

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Działa tylko ostatnio zjedzona potrawa. — D-1023

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — „How does one dish differ from another?”: the two dishes, their numbers and the rule that only the dish eaten last works — D-1023
- Foundation entries, row 15 — D-344: the entry of a dish that another one replaced — D-344

## Current ranges of the foundation entries (where they differ from the section's, these hold)

- D-344 — `foundations/decisions.md:14022-14057`
- D-340 — `foundations/decisions.md:13841-13912`
- D-1023 — `foundations/decisions.md:7685-7704`

The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.
