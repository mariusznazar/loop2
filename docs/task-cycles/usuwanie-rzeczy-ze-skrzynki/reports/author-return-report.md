# Return step — usuwanie-rzeczy-ze-skrzynki

## Status

`done`

## Commit

`4495dfb9` — `docs: :memo: record what the chest discard settled and where the focus goes`, on `34abf078`, not pushed. No file of `src/browser/sim` changed, so it forces no new measurement.

| File | + | - | What |
|---|---|---|---|
| guidelines/styleguide-browser-view.md | 4 | 2 | see below |
| src/browser/view/chest-grid.tsx | 4 | 3 | the header comment alone |
| tests/sim/chest-discard.test.mjs | 5 | 1 | an assertion that nothing comes in exchange |
| tests/view/chest-discard.test.mjs | 3 | 0 | lines `decision:` |

## Corrections

- The header of chest-grid.tsx said the focus after a closing goes to the tile that opened the details, and named the tab only for a tile that goes. It now says what the fix made true, and what finding 7 of the review of the fix observed: the tile of the kind standing in that place, or the tab.
- The styleguide line of row 5 carried the same wording about the focus; corrected likewise. Finding 7 is thereby written down as the behaviour, not changed in code.
- Two choices of the change that bind after the merge went to the styleguide, screen Siedziba: the field with „Wszystkie” in one row and „Wyrzuć {n}” under them; the question gives the focus to „Wróć” and „Wróć” gives it back to „Wyrzuć”.
- The files line of the list of accounts now names `confirm-row.css`, which draws part of its confirmation.
- Three tests held sentences of D-983 and D-984 with no line `decision:`; lines added. „gives nothing in exchange” had no assertion; added.

## Where each settlement went

| Row | Place |
|---|---|
| 1 | decision D-983 |
| 2 | decision D-984 |
| 3 | D-507, a paragraph of its own (and a sentence of its rationale) |
| 4 | decision D-985 |
| 5 | styleguide-browser-view.md, The screen Siedziba |
| Decisions in play | D-503, a paragraph on the controls |

Choices of the cycle that bind after the merge: the two styleguide rules above. No invariant, glossary term, part-map change or environment fact: no new word needs an entry, the foundation check assigns every file to a part, and the change rests on no outside source.

## Parts and their checks

- D-983, controls of a counted item (field 1 to stock, „Wszystkie” only writes, „Wyrzuć {n}” at once) — tests/view/chest-discard.test.mjs, the first and second cases.
- D-983, lost, nothing in exchange, room freed — tests/sim/chest-discard.test.mjs, first and one-piece cases.
- D-983, {n} lowered to stock and what the chest still holds — view case of the earning loop; sim case of a number above the stock.
- D-983, inactive at empty, zero, fraction — view case of the lowered and inactive button.
- D-983, details stay after a part, close after the last — view first and second cases.
- D-984, button, question, „Tak, wyrzuć”, „Wróć”, rest in sight — view case of the question; the colour `warning` of the sentence is unchecked, named in *Verification*.
- D-984, the piece shown, details close — sim case of the piece the player saw; view case of two identical pieces.
- D-984, no equal piece — sim and view cases.
- D-985, any time: manual map run — sim case; earning loop — view case with a stand-in store; things worn untouched — sim first case. No warning, and what a loop takes next: unchecked, named in *Verification*.
- D-507, the new paragraph — view first case and case of the question. „Porzuć zmiany”: unchecked, named in *Verification*.
- D-503, the new paragraph — view first case; tests/view/knowledge-kind-tab.test.mjs for the card of Wiedza (the sheet; the card beside the grid is the same component, not asserted apart).

Not held by a test and not a binding sentence: that focus outside the details stays put when they close by themselves (finding 6 of the review of the fix; the code does it).

## Checks

| Command | Exit |
|---|---|
| `npm run build` (queue) | 0 |
| `npx prettier --check` and `npx eslint` on the changed source and test files | 0 |
| `node --test --test-concurrency=1` on view chest-discard, sim chest-discard, view headquarters-screen (queue) | 0 (86 pass) |
| `npm test -- tests/quality/test_<f>.py` for function_and_file_size, quality_invariants, styleguide_length, guideline_tables (queue) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |

Not run: the full `npm test`, `tests/browser/`, `check_instructions.py` (no instruction file changed), a `progression` measurement. No walk in the return step. `.runs/measure/` not touched.

## Other places that state what changed

Searched `src`, `foundations` and `guidelines` for throwing out of the chest, and the guidelines and the part map for the files the change touched. Changed: the places above. No other found stale.

## Reaches beyond the dispatch

none

## Unread material

none

## Searches not found or unclear

none

## Working copies

`.runs/author/` (edit and check scripts, logs) — removed.
