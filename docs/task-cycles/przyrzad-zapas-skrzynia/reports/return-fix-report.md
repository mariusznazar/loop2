# Fix of the finding of the review of the return step

Status: done

Head: `52c9e1857ef86b0a14735448b6e78a88f6a9f619`, one commit on `0a339fcc`:
`foundations/decisions.md`, 3 added, 3 removed.

## Finding 1 — fixed, by naming the part

*Verification* of D-952 now names as unchecked that the closing fill brings no own item of the
candidate that the supplier's map holds at a density of 0 alone, with a pair. The code does what the
sentence says: `lays` (`balance/stock.mjs:197-201`) asks a density above 0 (read). A test case was the
other repair; it was not taken, since it could not be run while the measurement goes on.

The pair of D-952 as it now stands, word for word:

- complies: no second attempt on a candidate whose first one ended with room in the chest; a second
  attempt for each of two candidates whose first attempts ended with a full chest; a closing fill that
  makes no run for an own item of the candidate that the supplier's map holds at a density of 0
- violates: a second attempt on every candidate where no list is held whole; a second attempt for one
  of those two candidates alone; a list „Zabierz” of a supplier that names a thing counted as the
  ingredients of that thing; a closing fill that makes runs up to the bound for an own item that the
  supplier's map holds at a density of 0

This also corrects the last row of the table in `return-report.md`: that part is unchecked, and the
break named there does not hold it.

## Checks

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py`: 0 errors | 0 |
| `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings | 0 |

Not run: every test, build and node command, as ordered; no code or test changed.

## Own-work check

The diff was read; the tree is clean. Nothing else was touched.

## Working copies

`.runs/author/` (one edit script):
removed.

## Defects left uncorrected

None found.

## Unread material

None of what the fix needed: the findings file, the part of `stock.mjs` it names and D-952.

## Searches not found or unclear

None.
