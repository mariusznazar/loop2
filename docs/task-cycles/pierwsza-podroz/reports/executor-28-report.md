# Slice 28 — „Wyczuj” stays open in a journey

**Status:** done

## Change

Commit `00b020744e7e6eb7997f423873f8458c80bf48fd` on `task/pierwsza-podroz-s28`, base `7d7c94f3c76fa0f46b5afc888e6d582aefc33fae`.

| File | Added | Removed |
|---|---|---|
| `src/browser/view/rule-picks.ts` | 34 | 10 |
| `src/browser/view/function-picks.ts` | 16 | 5 |
| `tests/view/journey-picks.test.mjs` | 54 | 0 |
| `foundations/decisions.md` | 4 | 2 |

- In a journey the cell „Wyczuj” is open once the Understanding holds a resource it may take; each thing not yet seen is open, with the note „nie ma go w odkrytym świecie”. A seen thing keeps „leży w odkrytym świecie”.
- A thing of a variable whose every place is a „Wyczuj” action stands open with the same note; with any other place that needs it to lie, it stays greyed.
- Maps and every other action are unchanged.
- Rule signs: no code change needed. The refusal of „Wyczuj” is only „wokół wszystko odkryte” (held by the new test), and D-1475 leaves a journey only the two marks that do not read the world.

## Foundation entry

**D-310**, marked `the cycle's` (no row or projected entry of the task carries it; the plan's slice does). D-1477 is not used: D-310 held 470 binding words of its 600. Added as a paragraph of its own:

> In a journey the pick of „Wyczuj” leaves open each thing not yet seen, with the note „nie ma go w odkrytym świecie”, and no sign at a rule says that such a rule is certain not to run, since the spell reveals the nearest unrevealed tile the thing lies on.

- Meaning in English: in a journey, sensing can be picked for a thing not yet seen, with a note, and no rule sign calls such a rule certain not to run.
- Meaning in Polish: w podróży „Wyczuj” da się wybrać dla rzeczy jeszcze niewidzianej, z dopiskiem, a żaden znak przy regule nie mówi, że ta reguła na pewno nie ruszy.
- Also added: in *Rationale*, the reason and the sentence that this is the advisor's answer given in the author's name, not confirmed; in *Rejected*, „for the pick of „Wyczuj” in a journey, what was weighed is unknown”. *Relations* and *Verification* unchanged.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/journey-picks.test.mjs` with `src/` put back to the base (new tests in place) | 1 — both new tests fail, 6 others pass |
| `npm test -- tests/view/journey-picks.test.mjs` | 0 (8 pass) |
| `npm test -- tests/view/rule-picks.test.mjs` | 0 (19 pass) |
| `npm test -- tests/view/variable-values.test.mjs` | 0 (11 pass) |
| `npm test -- tests/view/suppressed-pick.test.mjs` | 0 (6 pass) |
| `npm test -- tests/view/archetype-picks.test.mjs` | 0 (12 pass) |
| `npm test -- tests/view/walk-fields.test.mjs` | 0 (14 pass) |
| `npm test -- tests/view/spells-pick.test.mjs` | 0 (12 pass) |
| `npx --no-install eslint` on the three changed code files | 0 |
| `npx --no-install prettier --check` on the same | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (before and after the commit) | 0 errors |

One call of `npm test` with three files exited 2 because `scripts/test.py` takes exactly one file; no test ran then, and each file was run on its own. The full suite and `tests/quality` were not run (handoff limits; CI's).

## Own-work check

Requirement most likely missed: „can be picked for every thing not yet seen” where nothing at all is revealed, so that the action cell itself would stay greyed with „nie znasz jeszcze celu” although the targets are open. Check: the new test on a journey with no revealed tile asserts the „Wyczuj” cell open, the „Zbierz” cell still greyed, and `mayBePicked` true on a journey with an unseen thing. Passes. That the program edit accepts such a rule was read, not run: `setProgram` checks against a map only where the state holds a map run.

## Walk

The change alters what a user sees (the pick of a rule in a journey). By the plan the walk is left to Slice 25: open the pick in a journey, „Wyczuj” open with unseen things open and noted, other actions greyed as before, the same for a variable of a function, no mark at such a rule or in „Teraz / Potem”, and a map run unchanged. No screenshot taken (the handoff asks for no browser).

## Choices

- The words of an open unseen thing stand in the cell's `note`, since the pick cell draws `reason` only on a greyed cell. Rejected: drawing reasons on open cells in the shared control — changes every pick. Cost if wrong: the look of the line (note role, not reason role).
- `seeksUnseen` names the kind `sense` in `rule-picks.ts`. Rejected: a new field in the actions' data — outside *Change*. Cost if wrong: a second such action needs a line here.
- The variable case uses the exported `variablePlaces` in `function-picks.ts`. Rejected: a new function in `sim/function-variables.ts` — outside *Change*. Cost if wrong: small.
- A paragraph in D-310 and not a new D-1477, as the slice's *Goal* orders. D-310's question is the reason of a rule, so a reviewer may prefer D-1477; the cost is moving one paragraph.

## Other places that state what changed

Searched `odkrytym świecie` (any whitespace) and `seeksUnseen` over the tracked files outside `.the-way`. Found D-310 in `foundations/decisions.md` (changed) and the quotation of D-310's unchanged sentence in `tests/sim/journey-opening.test.mjs:203` (still exact). D-289, read in `foundations/decisions.md`, greys a thing absent from the map of a map run only, so it was not changed. Code comments saying what is greyed, in the two changed view files, were updated. No code taken over.

- **Reach beyond the dispatch:** D-289, D-305, D-1475, D-990 in `foundations/decisions.md` (to see whether the change collides with them); `sim/program.ts`, `sim/program-check.ts`, `sim/game.ts`, `sim/function-variables.ts`, `view/pick-cells.ts`, `view/thing-pick.tsx`, `view/controls/react-pick-cell.tsx`, `view/action-suggestion.ts` (read in parts, to find where the pick, the edit check and the note are read); `guidelines/styleguide-browser-view.md` was opened only in part, see below.
- **Working copies:** no worktree or clone. Temporary edit scripts, a patch of `src/` and check outputs stood in `.runs/slice-28/.runs/executor-28/` and were removed with the directory.
- **Unread material:** none of what the handoff names: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md` and `src/browser/AGENTS.md` were read whole, the last three after the commit (their first output was cut); nothing in them asked for a change. Of `guidelines/styleguide-browser-view.md`, which the repository's `AGENTS.md` names, only the part „Program editor and the editing of a rule” and search hits on greyed cells and notes were read; the change draws no new element, role or style.
- **Searches not found or unclear:** none.
