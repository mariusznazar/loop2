# Handoff — executor-23

Stage: a slice, or the retry of a slice. Slice 23 of the plan.
Agent directory for working copies: .runs/executor-23/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; your variant is „a slice, or the retry of a slice”).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Report path: .runs/task-cycles/potrawy-kucharza/reports/executor-23-report.md — the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
Commit your work by path, with messages in English in the form of the repository's commits. Do not commit anything under .runs/.
The worktree has `npm ci` to be run where node_modules is missing, in the background through the shared queue.

The walk of this slice runs the product as .the-way/task-cycle/change/walkthrough.md gives. Browser: one at a time, headless, only with at least 6 GB of memory free. No limit on test runs holds back the walk.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 23 — the card of a character names its dish at the camp

- **Goal:** The line „W obozie” of a character's card ends with the dish that works there and its minutes, after what the character does or why its work stands, as „W obozie · robi: suszone jagody · zupa 140 min”; with no dish it reads as before. The word and the minutes come from the property `dish` of the thing and from the field `dish` of the character's entry of the camp, which Slice 16 makes pass. A cooking under way is named as its rule names it, and the portions cooked stand in the report after an absence as the things made do. The slice walks the card and the report.
- **Change:** `src/browser/view/camp-lines.ts` · `tests/view/camp-lines.test.mjs` · `tests/view/camp-report.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/potrawy-kucharza/task.md:47-48` To do, item 6, the card and a dish of the camp · `src/browser/view/camp-report.ts` · `foundations/decisions.md:5231-5255` D-447 · `foundations/decisions.md:11305-11322` D-1009 · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-772` End the check · `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout · Foundation entries, row 16
- **Model:** cheaper
- **Risk:** none
- **Checks:** written first, failing: the cases of a dish in `tests/view/camp-lines.test.mjs`. `npm run build`; `node --test --test-concurrency=2 tests/view/camp-lines.test.mjs tests/view/camp-report.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; the walk of the Goal in the game
- **Depends on:** Slice 16 · Foundation entries, row 16

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 16 — D-447 and D-1009: the working dish on the card, and the portions cooked in the report — D-447 — D-447, D-1009

## Current ranges of the foundation entries (where they differ from the section's, these hold)

- D-447 — `foundations/decisions.md:5231-5255`
- D-1009 — `foundations/decisions.md:11305-11322`

The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.
