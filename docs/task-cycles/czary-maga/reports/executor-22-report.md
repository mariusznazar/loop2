# Report — executor of slice 22, `czary-maga`

**Status:** done

## Files changed and commits
- `guidelines/testing.md` — 2 lines changed (the row `src/browser/sim/saved-game.ts` and the row `src/browser/sim/previous-programs.ts` of the table of trust boundaries; each is one long line).
- `guidelines/coding-saved-game.md` — 1 paragraph line changed (the list "Wczytanie sprawdza też wobec danych").
- Commit: `407cbdb1` (on base `c1ef10e7`).

What was added:
- testing.md, row saved-game.ts: after the case for version 13, "od wersji 15 także przypadek „the document of version 14 is refused as version, whatever its game holds”"; and a sentence naming `tests/sim/saved-game-spells.test.mjs` with the nine refusal / no-throw cases (slices 5, 7, 24) by the names the tests give, each with what it covers.
- testing.md, row previous-programs.ts: the first case now says it reads a document of each version from 1 to 15, 15 being the current one.
- coding-saved-game.md: Otulina (minutes 1 up to the most the data give: "Otul" plus every rank of every branch lengthening it, today 100; blows 1 up to those of "Druga skóra", today 3), the result of a flight (`characterFled`), the lost turn (`lost`), the energy of a result from 0 up to the cap, `characterFirst` only with "Rozbłysk", the turn with no creature action only as the last turn of a `creatureDefeated`/`characterFled` result. Read against `src/browser/sim/saved-game.ts:825-875, 1030-1060`.

## Checks (command, exit code)
- `python -B .the-way/elements/common/foundation_check.py` — exit 0 ("0 errors").
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0; 0 ERROR lines; warnings only (nested-pointer of `.stryker-tmp/sandbox-*` copies, which are git-ignored and not mine; INFO dead-path lines of other files).
- For each of the 11 case names the table now gives, `rg -F "<name>" tests/sim` — each found in exactly one test file (saved-game.test.mjs, previous-programs.test.mjs or saved-game-spells.test.mjs). Exit 0 for each.
- No test ran (the slice names none); no failing test.

## Own-work check
Weakest requirement: the numbers and rules the guideline now states (100 minutes, 3 blows, `characterFirst` only with "Rozbłysk", the lone creature-less turn) must match the load. Checked against `saved-game.ts` (`WRAP_MINUTES_MOST`, `WRAP_BLOWS_MOST`, `natureEnergy`, `characterFirst`, `exchanges`) and the edge cases in `saved-game-spells.test.mjs` (100 loads, 101 refused; 3 loads, 4 refused). They match. The case names were also checked by the search above.

## Walkthrough
The slice alters no behaviour a user sees: it changes two files of guidelines (prose for people) only.

## Reaches beyond the handoff
- Read `src/browser/sim/saved-game.ts` (lines 815-880, 1025-1060) and the comments above each case of `tests/sim/saved-game-spells.test.mjs`, to state the rules and what each case covers accurately; read `tests/sim/previous-programs.test.mjs` 128-300 and 1075-1110 to confirm the table runs versions 1 to 15.

## Working copies
None made. A scratch file `.runs/executor-22-ci.txt` (output of the instruction check) was removed.

## Skills `the-way-maintain-testing-guidelines` / `the-way-maintain-coding-guidelines`
Read as files. Both lead a refinement with the human; I did not run that refinement and made only the change the plan names, by the form of the existing lines. Where a step of the skills needs the human (settling new levels, recipes, exclusions), none applied: no level, recipe, exemplar or exclusion changed.

## Unread material
- `foundations/decisions.md` D-206 and invariants `save-version`, `previous-save-programs-reader`: read whole. `tests/sim/saved-game.test.mjs:2110-2160`: not read at those lines (the file moved on; I read the current case at lines 2318-2345 and the grep of DOCUMENT_V13/V14/V15 comments). `guidelines/coding.md`: read whole. Skills' referenced sub-files (`recognize.md`, `settle.md` etc.) not read, since no refinement ran.

## Searches not found or unclear
- The plan says the previous-programs row names "versions" where version 15 is to appear as the current one; the row named only versions 9, 12 and 13, never the current one by number. I added the number to the first case's description (adaptation, one line). Alternative: leave it unchanged; cost if wrong: one parenthetical to drop.

## Choices
- Added the spells cases as one sentence in the saved-game.ts row (after the pieces sentence), the form the pieces cases took, rather than a new table row. Rejected: a new row (the table's rows are per boundary, not per test file). Cost if wrong: moving one sentence.
- Did not add D-58/D-140/D-146 to the `Decision` header list of the Trust boundaries rule; the pieces sentence cites D-471/D-469 inline without listing them either. The foundation check passes.
- In coding-saved-game.md I put "dziś 100" and "dziś 3" next to the rules (the file's own form "dziś patyka"); the numbers come from the data, so they go stale if the data change. Cost if wrong: two numbers to edit. The code reads them from the data.
- The rule "Wersja podnoszona razem z kształtem" (when the version rises) was left unchanged: the plan's Change names only the list of what the load checks.

## Problems as observed
None.
