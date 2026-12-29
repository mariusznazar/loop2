# Handoff — executor-25b

Stage: a slice, or the retry of a slice. Slice 25b of the plan.
Agent directory for working copies: .runs/executor-25b/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; your variant is „a slice, or the retry of a slice”).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Report path: .runs/task-cycles/potrawy-kucharza/reports/executor-25b-report.md — the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
Commit your work by path, with messages in English in the form of the repository's commits. Do not commit anything under .runs/.
The worktree has `npm ci` to be run where node_modules is missing, in the background through the shared queue.

The walk of this slice runs the product as .the-way/task-cycle/change/walkthrough.md gives. Browser: one at a time, headless, only with at least 6 GB of memory free. No limit on test runs holds back the walk.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 25b — the sentence that the cook does not cook goes

- **Goal:** „Kucharz jeszcze nie gotuje. Potrawy dojdą w jednej z następnych zmian gry.” stands nowhere in the game. Only the cook held such a sentence, and the field's own comment asks for its removal once the thing is done, so the field `note` of an archetype, the function `archetypeNote`, the two places that show it — the card of adding a character and the screen „Postać” — its style and its test go too. The space it took closes, and the two places look as they do for the other archetypes. The slice walks both in both layouts.
- **From the merge of main (PR 289):** the comment at `src/browser/headquarters.css:492` on the sentence goes with its style. The window „Nowa postać” of the cook lost its own words of dishes that come later in Slice 25a. Check the tile that creates a character and the screen of skills of a cook for any other word that the cook does not cook yet or that dishes come later. In the walk, the card of sending a character names „Ugotuj” and „Ugotuj garnek” rightly at a mage and at a craftsman.
- **Change:** `src/browser/sim/data/archetypes.ts` · `src/browser/view/team-cards.tsx` · `src/browser/view/character-screen.tsx` · `src/browser/headquarters.css` · `tests/view/archetype-note.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/potrawy-kucharza/task.md:57-57` To do, item 11 · `src/browser/headquarters.css:470-515` team-add-note · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-772` End the check
- **Model:** cheaper
- **Risk:** none
- **Checks:** `git ls-files -z -- ':!.the-way' | xargs -0 rg -U "jeszcze\s+nie\s+gotuje|Potrawy\s+dojdą|archetypeNote|team-add-note"` prints nothing, `tests/view/archetype-note.test.mjs` being removed. `npm run build`; `node --test --test-concurrency=2 tests/view/character-screen.test.mjs tests/view/archetype-choice.test.mjs tests/view/headquarters-screen.test.mjs tests/sim/archetypes.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; the walk of the Goal in the game
- **Depends on:** Slices 14, 16 and 25a

## Current ranges of the foundation entries (where they differ from the section's, these hold)



The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.

## From slice 25a (binding)

Its walk did not reach the window „Nowa postać” of the cook: the composed run stopped on the cold hint before the entrance tile. Your walk also shows that window with its new first point „Tylko on gotuje.” in both layouts. Compose a state that meets the cook at once: warm clothing or the hint already seen, and the tile next to the entrance already explored (tests of the tutorial window show what the window needs).
