# Fix report — Minor findings of the whole-change review

**Status:** done

**Commit:** 074025d7 (on 958cf598). `guidelines/styleguide-browser-view.md`, +6 -4. Also edited, ignored by git: `reports/removed-sentences.md` (three entries marked as brought back). Not pushed.

## Findings

1. **Fixed.** The rule „A picture of a character and the dot before its line name no one” has a sentence again: „Obrazek postaci i kropka „●” przed linią tego, co postać robi, są ukryte przed czytnikiem ekranu. Powód: postać nazywa jej imię, a to, co robi, sama linia.” It no longer names Siedziba and Postać. The shared `src/browser/view/character-portrait.tsx` sets `aria-hidden` at all three of its places, the tile of „Wyślij na wyprawę” included, so the general sentence matches the code. The *Good* and *Bad* fields stay `none`. The three entries of this rule in `removed-sentences.md` that the sentence restores (the sentence, its form with the file path, its reason) are marked.
2. **Fixed.** Identifiers added, after reading each decision: row `accent` of Roles — D-274 · D-329 · D-331 · D-533; „Main button, secondary action and tab” — D-515 · D-502; „Program editor and the editing of a rule” — D-181; „The style of the mage and of the wolf” — D-539 (its field was `none`). I added the identifiers the finding names and did not audit the other removed sentences for further ones.
3. **Answered, nothing changed.** The finding concerns an executor's report. The reviewer compared the five changed comments and the other mentions with the finished file and found them true; I did not repeat that comparison and found no wrong comment. The main checkout was not checked by me either.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, 0 errors, 0 warnings.
- `npm test -- tests/quality/test_guideline_tables.py` (through `heavy.py`, 18.8 GB free) — exit 0, 2 tests.
- `npm test -- tests/quality/test_styleguide_length.py` (through `heavy.py`) — exit 0, 2 tests.
- Not run: the full suite and a browser, as the handoff gives.

## Own-work check

Requirement: item 8 and the acceptance criteria of the task, with the length limit of D-931. The fix lengthens the file from 130638 to 130852 characters (limit 170000); no heading changed (the diff touches none). **The lengths given in the request's description must use the new file: +214 characters.**

## Other places that state what changed

The fix adds one sentence and identifiers in *Decision* fields; it changes no count, name, list or path that another place states, apart from the file length above. The same requirement of the hidden picture stands in the header comment of `src/browser/view/character-portrait.tsx`, which agrees and stays. The *Decision* field of „Each role in its meaning” is not a union of the table's identifiers (it lacks some already), so it was not changed. I did not search the repository by the words of the restored sentence.

## Defects left uncorrected

none

## Choices

- The restored sentence speaks of every picture of a character, not of the two screens of the removed one; way rejected: repeating the two screens, which the tests already hold. Cost if wrong: one sentence to narrow.
- The reason is shortened and cites no identifiers; the rule's *Decision* field already names D-280 and D-447.

## Reach, working copies, unread material, searches

- Reach beyond the dispatch: `src/browser/view/character-portrait.tsx` (read whole) and a search of `src/browser` for the portrait and the dot, to check that the restored sentence is true; `tests/quality/test_styleguide_length.py` opened in part; the author's `git.md` and `scripts.md`.
- Working copies: no worktree or clone. I made a one-off edit script and two check logs in the session's scratch directory (`the session's scratch directory`: `fix.py`, `fc.txt`, `ci.txt`), against the rule that puts them in `.runs/fix/`; all three are removed.
- Unread material: `foundations/decisions.md` and the guideline file were read by the named entries and places only; `removed-sentences.md` was searched and read at the places of the findings; `plan.md` was not read.
- Searches not found or unclear: none.
