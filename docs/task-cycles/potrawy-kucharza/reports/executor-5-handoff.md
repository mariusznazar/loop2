# Handoff — executor-5

Stage: a slice, or the retry of a slice. Slice 5 of the plan.
Agent directory for working copies: .runs/executor-5/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; your variant is „a slice, or the retry of a slice”).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Report path: .runs/task-cycles/potrawy-kucharza/reports/executor-5-report.md — the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
Commit your work by path, with messages in English in the form of the repository's commits. Do not commit anything under .runs/.
The worktree has `npm ci` to be run where node_modules is missing, in the background through the shared queue.

The walk of this slice runs the product as .the-way/task-cycle/change/walkthrough.md gives. Browser: one at a time, headless, only with at least 6 GB of memory free. No limit on test runs holds back the walk.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 5 — the three icons and their authors

- **Goal:** `assets/icons/` holds `camp-cooking-pot.svg` (the two cooking actions, by Delapouite), `cauldron.svg` (the soup, by Lorc) and `teapot-leaves.svg` (the brew, by Delapouite), made from `.runs\project-refinement\kucharz\ic\delapouite_camp-cooking-pot.svg`, `lorc_cauldron.svg` and `delapouite_teapot-leaves.svg`, which that folder's `ikony-do-wyboru.png` shows; these three stand outside this repository's files git tracks and are read only as sources. The files follow the rules of untrusted icons as the other icons do, and „Autorzy grafiki” names each once with its author, its page and its change. The data that name the files came with Slices 2 and 3. The walk covers here also what those two left: the dishes in the list of things and in the pick of „Zjedz” (task.md lines 32-36), and „Ugotuj” greyed with „robi to kucharz” in the pick of a character that is no cook, once the cook is met (task.md lines 27-31).
- **Change:** `assets/icons/camp-cooking-pot.svg` · `assets/icons/cauldron.svg` · `assets/icons/teapot-leaves.svg` · `src/browser/sim/data/icon-credits.ts` · `tests/view/icon-credits.test.mjs` · `tests/view/icons.test.mjs` · `tests/view/scene-picture.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/potrawy-kucharza/task.md:27-36` To do, items 1 and 2 · `.runs/task-cycles/potrawy-kucharza/task.md:55-55` To do, item 9 · `tests/view/icons.test.mjs:169-389` TITLES and NAMED · `tests/view/scene-picture.test.mjs:466-530` the badge of each action · `foundations/invariants.md:318-328` icon-file-content · `foundations/invariants.md:330-341` icon-credits · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-772` End the check · Foundation entries, rows 17 and 18
- **Model:** cheaper
- **Risk:** trust boundary — `assets/icons/**`
- **Checks:** `npm run build`; `node --test --test-concurrency=2 tests/view/icons.test.mjs tests/view/icon-credits.test.mjs tests/view/scene-picture.test.mjs tests/view/login-card.test.mjs tests/view/login-card-focus.test.mjs tests/view/accounts-screen.test.mjs tests/view/headquarters-screen.test.mjs tests/view/own-save-page.test.mjs tests/view/owner-panel.test.mjs tests/view/previous-save.test.mjs tests/view/refused-load-mark.test.mjs tests/view/reset-unknown.test.mjs`; `python -B tests/invariants/test_icon_file_content.py`; `python -B .the-way/elements/common/foundation_check.py`; the walk of the Goal in the game
- **Depends on:** Slices 2, 3 and 4 · Foundation entries, rows 17 and 18

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 17 — The titles of the icons `camp-cooking-pot`, `cauldron` and `teapot-leaves` on their pages — game-icons-camp-cooking-pot-title, game-icons-cauldron-title, game-icons-teapot-leaves-title
- Foundation entries, row 18 — `icon-credits`: „Rests on” gains the three facts of Foundation entries, row 17; check: `tests/view/icon-credits.test.mjs` — icon-credits

## Current ranges of the foundation entries (where they differ from the section's, these hold)

- icon-file-content — `foundations/invariants.md:318-328`
- icon-credits — `foundations/invariants.md:330-341`
- game-icons-camp-cooking-pot-title — `foundations/environment_facts.md:1512-1516`
- game-icons-cauldron-title — `foundations/environment_facts.md:1518-1522`
- game-icons-teapot-leaves-title — `foundations/environment_facts.md:1524-1528`

The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.
