# Executor report — slice 3, task `mapy`

**Status:** done

## Commit

- `0e055f30` on `task/mapy`, after the base `715f2b97`. Only the three files below changed.

## Files changed

- `tests/sim/data.test.mjs`: 6 lines changed (3 comment lines, the D-133 quotation; +3 −3).
- `tests/view/headquarters-screen.test.mjs`: 6 lines changed (3 comment lines: D-244 at 1585, D-330 and D-53 at 2704–2705; +3 −3).
- `tests/view/knowledge-facts.test.mjs`: 2 lines changed (1 comment line, the D-487 quotation; +1 −1).
- `tests/view/character-parts.test.mjs`: unchanged. The foundation check reported no line in it on the base.

Only comment lines changed. No assertion, case or test name changed.

## Replacements (each quotation → the written sentence holding the same requirement)

- D-133 (data.test.mjs 57, 85, 557): „The card of each open map shows the sentence of its solving condition from the map's data” → „The page of each open map shows the sentence of its solving condition from the map's data in its section „Cel””. Row 6 of the plan is D-287, but D-133 is the entry that moved the sentence from the card to the page; the case checks that the data holds the solving sentence, which the written sentence states.
- D-244 (headquarters-screen.test.mjs 1585): the part „and at that character in the section „Kto idzie” of the card of a map,” was dropped, because the written entry no longer states it. The line on the card and the screen with „Zatrzymaj” is the requirement the case checks, and the written sentence states it.
- D-330 (headquarters-screen.test.mjs 2704): → the written sentence, whose second half now names the circle of the map and „Wejdź jako {imię} →” in the card „Wyślij na wyprawę”.
- D-53 (headquarters-screen.test.mjs 2705): → „The player sends a character to a game map from the card „Wyślij na wyprawę” of the page of that map on the screen Mapy (D-329), and „Zakończ” returns to the screen Postać of that character”. D-53 is not in the plan's rows 6, 14–16, 19, 21, 28, but the Goal covers every line the check reports in these files.
- D-487 (knowledge-facts.test.mjs 103): „as the card of a map does not change it” → „as the page of a map does not change it”.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: on the base (before the edit) it reported 7 lines in the four files, and the run exits 1. After the commit it reports 0 lines in the four files (log at `.runs/executor-3/fc-base.txt` and `.runs/executor-3/fc-final.txt`; the line count went from 234 to 227). It still exits 1 because of other files outside this slice (for example `tests/view/maps-screen.test.mjs`, `tests/view/account-screen.test.mjs`, `tests/view/end-window-game.test.mjs`, `tests/view/map-lines.test.mjs`, `tests/view/team-lines.test.mjs`). Those were already reported on the base and are not in this slice's *Change*; the foundation check of the whole repository is not a pass.
- Dependencies: `npm ci` in the worktree, exit 0 (first `npm test` failed on the missing `node_modules`, so the install was needed).
- `npm test -- tests/view/headquarters-screen.test.mjs`: exit 0, 66 tests, 66 pass.
- `npm test -- tests/view/character-parts.test.mjs`: exit 0, 10 tests, 10 pass.
- `npm test -- tests/sim/data.test.mjs`: exit 0, 66 tests, 66 pass.
- `npm test -- tests/view/knowledge-facts.test.mjs`: exit 0, 6 tests, 6 pass.
- `node node_modules/prettier/bin/prettier.cjs --check` on the four files: exit 0.
- Not run: the full suite (held back by the cycle, per the handoff).
- Failing-test measure: no test failed after the change, so no measure on the base was needed.
- Red run: none. The edits are comment text only, so no test was written first and no invariant test changed.
- Own-work check: the requirement is that each replaced quotation names the requirement its case checks and that no assertion changed. Checked by `git diff` (only `//` lines changed) and by the foundation check (no line reported in the four files). Not checked by a mutation: comment-only change.

## Walkthrough

Not applicable: the change alters no behaviour and no look a user sees (*Change* is tests' comments only).

## Reaches beyond the dispatch

- I read the plan's table rows (lines 35–57, `plan.md`) to map the row numbers to entries, and the plan's *Foundation entries* lead-in (lines 8–30). I read the four entries D-133, D-244, D-330, D-487 and D-53 whole. I did not read D-217 or D-287 (their lines are not reported by the check in these files).
- `guidelines/coding.md`: I read only its opening and its table of kinds (the first 2 KB of the output), not whole. Its rules do not reach a comment-only change of tests. This is an unread-material item.
- `guidelines/testing.md`: read the section "Changing an existing test" and "Behaviour, not implementation" (lines 129–160 approx.), not the whole file.

## Working copies

- No worktree or clone was made. The logs and scratch files I wrote in `.runs/executor-3` (`fc-base.txt`, `fc-final.txt`, `test-*.txt`, `npm-ci.txt`) are removed: the directory `.runs/executor-3` is deleted, and nothing of it is kept.

## Unread material

- `guidelines/coding.md`: read only its first 2 KB (the opening and the start of the table of kinds); not read whole.
- `guidelines/testing.md`: read only the sections "Changing an existing test" and "Behaviour, not implementation"; not read whole.
- Foundation entries D-217 and D-287 (named by the handoff and by plan rows 16 and 19): not opened.
- Foundation entry D-280 (plan row 15) and D-487's neighbours in `foundations/decisions.md`: not opened.
- Plan rows 6, 14, 15, 16, 19, 21 and 28: read only as table lines in `.runs/task-cycles/mapy/plan.md` (lines 35–57), not their *Settlements to record* passages in full; the plan's *Read* passage for this slice (plan lines 105, 150) not read.
- `.runs/task-cycles/mapy/task.md` lines 82–84: read in part (the output showed To do items 16–18 only as lines of that range); the rest of the To do section not read.
- `tests/view/headquarters-screen.test.mjs` ranges 236–252, 721–737, 832–848, 1464–1480, 1545–1597, 1667–1684, 1828–1844 and 2148–2164 (the *Read* of this slice): not read; only the lines the foundation check reported (1585, 2704, 2705) and their case headers were read.
- `tests/view/character-parts.test.mjs`: not read; the check reported nothing in it.

## Other places that state what changed

- Searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg -n` for the old wordings: „The card of each open map shows the sentence of its solving condition”, „as the card of a map does not change it”, „The first of the three clicks from Siedziba” and „The player sends a character to a game map from the card of the map”.
- Found in files outside this slice's *Change* (named, not changed): `tests/view/maps-screen.test.mjs:374,421` (D-133), `tests/view/map-lines.test.mjs:74` (D-133), `tests/view/maps-screen.test.mjs:1350` (D-53), `tests/view/end-question.test.mjs:407,437,481,548` (D-53), `tests/view/end-window-game.test.mjs:850,910,1007` (D-53), `tests/view/account-screen.test.mjs:4105,4548,4621` (D-53), `tests/view/account-screen.test.mjs:4618` (D-330), `tests/view/end-window-lines.test.mjs:415` (D-53). The foundation check reports each of these as no binding sentence; they belong to the other slices, not to slice 3.

## Defects left uncorrected

- None observed beyond the out-of-slice lines listed under *Other places*.

## Searches not found or unclear

- None within this slice's files. The D-53 line in `headquarters-screen.test.mjs:2705` checks that Siedziba sends no character; the written sentence states where sending is (the page of the map) but does not state the negative directly. Question for the reviewer: is that replacement the passage that "holds the same requirement"?

## Questions and concerns

1. D-53 replacement (headquarters-screen.test.mjs:2705): the case's requirement is the negative, „nothing on Siedziba sends a character”. The written D-53 sentence states the positive (sending from the page of the map on the screen Mapy). My recommendation: keep it, since the positive implies the negative, but the reviewer should confirm. Cost if wrong: a reviewer finds a quote that holds a neighbouring requirement; the fix is one line.
2. D-244 replacement dropped „in the section „Kto idzie” of the card of a map”, which the written entry no longer states. My recommendation: keep it dropped, since the case does not check that section.
