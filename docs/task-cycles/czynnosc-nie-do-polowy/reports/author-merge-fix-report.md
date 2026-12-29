# Fix report — finding I-1 of the review of the merge

**Status:** done

**Commit (after `c19b10fa1`, not pushed):** `fd04ddbb9` give the made-up actions valid rows and check that they stay valid

**Files changed:** `tests/invariants/test_new_mechanic_entries.py` +11 −1. Nothing under `src/` changed.

**Findings**

- **I-1, fixed.** The made-up action rows drop `iconTitle`, name an icon the game has (`explore`) and give the required `plate`. The test now also asserts that the compiler reports no error in the files that receive the made-up shapes and rows (`types.ts`, `data/actions.ts`, `data/conditions.ts`, `data/camp-programs.ts`), so the next required field fails it with a message that says what to do. An invariant's test changed: it asks for more than before and drops no assertion.
- M-1 is not fixed, as asked; it goes to the request's list.

**Checks (command → exit code)**

- `python -B tests/invariants/test_new_mechanic_entries.py`:
  - the new assertion with the old rows → fails, 6 errors on the rows in `data/actions.ts`
  - with the valid rows → OK
  - with the reviewer's break of `takenBy` in the working tree (a row read as `ActionDef` and `default: return [];`) → fails at `waited-things.ts`, `takenBy`; the test as merged passes on the same break
  - with the file restored (`git checkout`, `cmp` with a copy → identical) → OK
- `ruff format --check` and `ruff check` on the test → 0
- `python -B .the-way/elements/common/foundation_check.py` → 0 errors
- Not run: `npm test` (left to CI), `sweep` and the other tests, since one test file changed.

**Checks over 15 minutes:** none.

**Own-work check:** the requirement most likely unmet was that a silent branch cannot hide behind an error of a row. The break above shows that the test now catches it where the merged one did not.

**Walk through the running product:** none; no code of the product changed.

**Reaches beyond the dispatch:** none.

**Working copies:** none; one file under `src/` was broken on purpose for a run and restored.

**Other places that state what changed:** the header of the test, which now names the new assertion. D-1070, the invariant `new-mechanic-entries` and the rule of the guideline say nothing of the rows. No other place.

**Defects left uncorrected:** M-1 of the same review, by the dispatch.

**Unread material:** none

**Searches not found or unclear:** none

**Choices:** the valid rows are checked by the compiler's errors in the four files. Rejected: building the made-up rows from an existing row of the data, which would hide what a row must hold and pick up optional fields the probes must not have.

**Foundation entries:** none written or changed.

**Problems observed:** none.
