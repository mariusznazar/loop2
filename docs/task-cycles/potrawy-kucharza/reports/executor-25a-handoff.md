# Handoff — executor-25a

Stage: a slice, or the retry of a slice. Slice 25a of the plan.
Agent directory for working copies: .runs/executor-25a/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; your variant is „a slice, or the retry of a slice”).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Report path: .runs/task-cycles/potrawy-kucharza/reports/executor-25a-report.md — the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
Commit your work by path, with messages in English in the form of the repository's commits. Do not commit anything under .runs/.
The worktree has `npm ci` to be run where node_modules is missing, in the background through the shared queue.

The walk of this slice runs the product as .the-way/task-cycle/change/walkthrough.md gives. Browser: one at a time, headless, only with at least 6 GB of memory free. No limit on test runs holds back the walk.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 25a — the window of the cook says that he cooks

- **Goal:** The window „Nowa postać” of the cook, `cookWindow` in `src/browser/sim/data/hints.ts` (about line 541), says today „Tylko on będzie gotował. Potrawy dojdą w jednej z następnych zmian gry.” The cook cooks since Slice 14, so the first point of the window says „Tylko on gotuje.”, with „Tylko on” in bold as now, and nothing of a later change of the game; the other points stay. `tests/sim/hints.test.mjs`, which writes the points out by hand (about line 166), holds the new one. The slice walks the window, which stands at the meeting of the cook, in both layouts. The other sentence of the same kind, „Kucharz jeszcze nie gotuje. …” at the card of adding a character and on „Postać”, goes with Slice 25b.
- **Change:** `src/browser/sim/data/hints.ts` · `tests/sim/hints.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/potrawy-kucharza/task.md:57-57` To do, item 11 · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-772` End the check · `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout
- **Model:** cheaper
- **Risk:** none
- **Checks:** written first, failing: the new words in `tests/sim/hints.test.mjs`. `npm run build`; `node --test --test-concurrency=2 tests/sim/hints.test.mjs tests/view/tutorial-archetype-window.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; the walk of the Goal in the game
- **Depends on:** Slice 14

## Current ranges of the foundation entries (where they differ from the section's, these hold)



The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.
