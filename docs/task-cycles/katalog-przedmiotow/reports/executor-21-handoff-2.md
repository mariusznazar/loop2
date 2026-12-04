# Handoff 2 — executor of slice 21 of the task katalog-przedmiotow

Your first handoff (`executor-21-handoff.md`) holds, with this addition. Your slice is `1af80bd7`.

Answer to your concern: the words of a piece of clothing and of the shield in the chest list and the pick are slice 24's; leave them.

Your report names places outside your *Change* that your slice made stale. Change now those that no later slice's *Change* holds:

1. `foundations/decisions.md`: the *Verification* of D-379, D-121, D-454, D-456, D-459, D-469, D-478 and D-479, where they say no test holds what tests now hold, or state a list of the data that is no longer whole (D-456's list of the places of the items, which also misses the weapons and the loot of slice 17). Say what is held and what stays unheld: the effects and the wear of clothing and of the shield, which later slices make, and the loot's entry of the chronicle, stay unheld. Change no binding sentence. A decision is written by following `.the-way/elements/decisions/skill/SKILL.md`.
2. `guidelines/testing.md`, the row of `saved-game.ts` in the table of trust boundaries: the sentence on clothing and the shield laid on other rows, and the new case of a misplaced piece.
3. `src/browser/sim/data/gear.ts`, the comment of the words of the line of gear (about lines 8–10).

`src/browser/view/character-gear.tsx` and the failing tests go to later slices.

Add `// decision:` lines to your tests where an entry's rules ask for one; run `python -B .the-way/elements/common/foundation_check.py` after, and the test files you change; run `npx prettier --check` on the TypeScript and JavaScript files you change. Commit on the task branch, files by path.

Name the files in your report as changed outside your *Change*. Write the report to `.runs/task-cycles/katalog-przedmiotow/reports/executor-21-report-2.md` (an input of the cycle's scripts, so a file), with your checks, **Unread material** and **Searches not found or unclear**. Your working directory is `.runs/executor-21/`, by the same rule; remove it before you return. The limits of your first handoff hold.
