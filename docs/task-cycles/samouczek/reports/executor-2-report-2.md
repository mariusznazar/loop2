# Report 2: executor of slice 2, places outside the Change, task samouczek

## Status

done with concerns: the foundation check still ends with the 2 `D-337` errors that stand on the slice's base.

## Commits

- `6a64482a39cb0394a39b5a3da37a23bb3e9c50c7` on `task/samouczek`, after `11e6cd9c1cb5fb1641c9e3cf1c05b9f3c76824ec`

## Files changed

Both are outside this slice's *Change*; changed because the orchestrator sent me back to them.

| File | Added | Removed | What |
|---|---|---|---|
| `guidelines/coding-saved-game.md` | 2 | 1 | the list of what the load checks against the data gains „identyfikatory podpowiedzi samouczka” (line 119) |
| `guidelines/coding-content-data.md` | 1 | 0 | the table *Files of this kind* gains the row of `src/browser/sim/data/hints.ts`, `copy`, `—` (line 24, in the table's alphabetical order) |

## Checks

- `python -B .the-way/elements/common/foundation_check.py` (both files staged): exit 1, 2 errors, `tests/view/body-row.test.mjs:553` and `tests/view/shared-controls.test.mjs:899`, "the quotation stands in no binding sentence of `D-337`". The same 2 lines as on the slice's base (measured for the first report). Nothing about the two changed files.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings, 120 info.
- Not run: any test file (two lines of guideline prose and a table row change no code) and the full gate (the handoff forbids it).

## Own-work check

Requirement: the added row has the form of the rows of the other data files that are no exemplar, and the added item states what the code does. The row reads as its neighbours (`copy`, `—`); the load reads `hints.shown` with `uniqueOf(read.shown, HINTS)` in `src/browser/sim/saved-game.ts`, so identifiers are checked against the data, and the sentence that follows the list (a document that no longer meets such a check is refused as `shape`, with no raise of the version) holds for them too.

## Walk through the running product

The change alters no behaviour a user sees: it changes two guideline files only.

## Reaches beyond the dispatch

none

## Working copies

`.runs/executor-2/` held the output of the instruction-file check; removed.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The new item stands after „umiejętności postaci i gałęzi ich drzew”, the lines of the paragraph left as they were but the one split for it | beside the identifiers of maps and items at the start of the list, which would rewrap three lines | one sentence of a guideline |

## Other places that state what changed

Searched, outside `.runs/` and `src/`: the phrase „sprawdza też wobec danych” and `sim/data/traits.ts` (as the mark of a list of the data files). Found only the two files changed here. The places the first report names in `guidelines/testing.md` and the three test files belong to Slice 3, and the clause `tests:` of D-482 to the return step; left.

## Unread material

none

## Searches not found or unclear

none

## Questions

none
