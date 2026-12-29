# Handoff — executor-24

Stage: a slice, or the retry of a slice. Slice 24 of the plan.
Agent directory for working copies: .runs/executor-24/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; your variant is „a slice, or the retry of a slice”).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Report path: .runs/task-cycles/potrawy-kucharza/reports/executor-24-report.md — the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
Commit your work by path, with messages in English in the form of the repository's commits. Do not commit anything under .runs/.
The worktree has `npm ci` to be run where node_modules is missing, in the background through the shared queue.

The walk of this slice runs the product as .the-way/task-cycle/change/walkthrough.md gives. Browser: one at a time, headless, only with at least 6 GB of memory free. No limit on test runs holds back the walk.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 24 — „Wiedza” tells how a dish is cooked and what it does

- **Goal:** The entry of a dish in „Wiedza” says where it comes from — „Ugotuj” with its pieces at a burning campfire, in the form of the lines that say how a thing is made — and among its base values, beside the satiety and the minutes of eating that food has, how long it works and by how much it slows hunger or cooling, all from the data of the thing. No other entry changes. The slice walks both entries.
- **Change:** `src/browser/view/knowledge-facts.ts` · `tests/view/knowledge-facts.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/potrawy-kucharza/task.md:27-36` To do, items 1 and 2 · `src/browser/view/knowledge-card-facts.ts` · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-772` End the check · `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout · Foundation entries, row 1
- **Model:** cheaper
- **Risk:** none
- **Checks:** written first, failing: the cases of both dishes in `tests/view/knowledge-facts.test.mjs`. `npm run build`; `node --test --test-concurrency=2 tests/view/knowledge-facts.test.mjs tests/view/knowledge-card-facts.test.mjs tests/view/knowledge-card.test.mjs tests/view/knowledge-lines.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; the walk of the Goal in the game
- **Depends on:** Slice 14 · Foundation entries, row 1

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Działa tylko ostatnio zjedzona potrawa. — D-1023

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — „How does one dish differ from another?”: the two dishes, their numbers and the rule that only the dish eaten last works — D-1023

## Current ranges of the foundation entries (where they differ from the section's, these hold)

- D-1023 — `foundations/decisions.md:7685-7704`

The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.
