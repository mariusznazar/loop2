# Handoff — executor-21

Stage: a slice, or the retry of a slice. Slice 21 of the plan.
Agent directory for working copies: .runs/executor-21/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; your variant is „a slice, or the retry of a slice”).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Report path: .runs/task-cycles/potrawy-kucharza/reports/executor-21-report.md — the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
Commit your work by path, with messages in English in the form of the repository's commits. Do not commit anything under .runs/.
The worktree has `npm ci` to be run where node_modules is missing, in the background through the shared queue.

The walk of this slice runs the product as .the-way/task-cycle/change/walkthrough.md gives. Browser: one at a time, headless, only with at least 6 GB of memory free. No limit on test runs holds back the walk.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 21 — „Ugotuj garnek” in the pick of a camp program

- **Goal:** In the pick of a camp program „Ugotuj garnek” (`cookPot`) may be picked once any character of the player bought „Duży garnek”; before that it stands greyed with „gałąź niewykupiona”, not with the reason „wybierzesz w przejściu postaci, która ją kupiła”, which stays for the programs of maps. After „Zacznij od nowa” takes the branches, a rule that holds it stays, shown as it is, and its cell is greyed again. „Ugotuj” may be picked in a camp program whoever the characters are, as „Wytwórz” may. Nothing else in the pick changes. The slice walks all of it in both layouts.
- **Change:** `src/browser/view/rule-picks.ts` · `tests/view/camp-cooking-pick.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/potrawy-kucharza/task.md:41-46` To do, item 6 · `src/browser/sim/skills.ts:235-275` branchActionAvailable · `src/browser/sim/data/camp-programs.ts` · `foundations/decisions.md:8427-8444` D-196 · `foundations/decisions.md:10057-10076` D-992 · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-772` End the check · `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout · Foundation entries, row 13
- **Model:** cheaper
- **Risk:** none
- **Checks:** written first, failing: `tests/view/camp-cooking-pick.test.mjs`. `npm run build`; `node --test --test-concurrency=2 tests/view/camp-cooking-pick.test.mjs tests/view/rule-picks.test.mjs tests/view/branch-picks.test.mjs tests/view/camp-programs.test.mjs tests/view/thing-pick.test.mjs tests/view/lantern-pick.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; the walk of the Goal in the game
- **Depends on:** Slices 15 and 20 · Foundation entries, row 13

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 13 — D-992: the closed lists of a camp program with the two actions and the condition; D-196: „Ugotuj garnek” by any character that bought the branch — D-992 — D-992, D-196

## Current ranges of the foundation entries (where they differ from the section's, these hold)

- D-196 — `foundations/decisions.md:8427-8444`
- D-992 — `foundations/decisions.md:10057-10077`

The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.
