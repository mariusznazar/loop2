# Fix of the failing tests of run 1 in CI

**Status:** done
**Commit:** f15927763 on task/zmienne-w-funkcjach, not pushed. No product code changed.

| File | + | - |
| --- | --- | --- |
| tests/invariants/test_new_mechanic_entries.py | 2 | 2 |
| tests/sim/carried-fields-fixture.mjs | 1 | 2 |

## 1. tests/sim/carried-fields.test.mjs: fixed

- **Cause (verified):** slice 5 listed the name of a variable in a function of the copy's base as skipped. Slice 6 (9e3a9c0a1) made `changedInCopy` in src/browser/sim/function-copy.ts compare the variables with their names, where it had compared the rules alone. With the name missing in the base, the function counts as changed in the map run, which changes what is carried. The field is therefore read, and the row was out of date. The test failed at efcba46a6 too, so that commit did not mend it.
- **Change:** the row of the name is gone from `SKIPPED`, so the test now requires that the field changes the outcome. `nextVariableId` of the base stays skipped, with its reason reworded.
- **Proof of the cause:** with `changedInCopy` in dist/ comparing without names, the corrected test fails with "game.run.copy.baseFunctions.*.variables.*.name: neither carried nor listed as skipped". dist/ was restored.

## 2. tests/invariants/test_new_mechanic_entries.py: fixed

- **Cause (verified):** the types `Condition` and `Action` in src/browser/sim/types.ts now open with `= Markable<` (the marks of variables), and the test searches for the exact old line. `Action` would have failed next.
- **Change:** the two lines the test searches for. The made-up kinds now stand inside `Markable<…>`, as a real new kind does. No assertion changed.
- **Seen failing:** with `default: return null;` put for a moment into `worldRefusal` of src/browser/sim/program.ts, the test fails at that place alone. The code was restored.

Both are tests of invariants (`saved-game-reader`, through its fixture, and `new-mechanic-entries`).

## Checks

| Command | Exit |
| --- | --- |
| `npm run build` | 0 |
| `node --test --test-concurrency=2 tests/sim/carried-fields.test.mjs`, before the fix | 1, the failure of CI |
| the same, after the fix (56 s) | 0, 2 of 2 |
| the same, with names left out of the comparison in dist/ | 1 test failed, as expected; exit code not recorded (piped) |
| `python -B -m unittest discover -s tests/invariants -p test_new_mechanic_entries.py`, after the fix | 0 |
| the same, with the broken `worldRefusal` | 1 failure, as expected; exit code not recorded (piped) |
| `node --test --test-concurrency=2 tests/sim/carried-fields-44.test.mjs tests/sim/carried-fields-versions.test.mjs tests/sim/carried-functions.test.mjs` | 0, 33 of 33 |
| `prettier --check` and `eslint` on the fixture | 0 each |
| `ruff check` and `ruff format --check` on the Python test, with the ruff of the main checkout's .runs/quality-venv, as this worktree has none | 0 each |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |

Free memory was read before the build and before most of the test runs: 14.8 GB each time. It was not read again before each run of the Python test.

**Not run:**

- Test 2 before the fix; its failure is taken from the CI log.
- `carried-fields-26` to `-43`, which read the changed fixture. The removed row names a field that exists only from version 45, so I expect no effect; CI shows it.
- `npm test` and `tests/quality`, left to CI.

## Own-work check

Most at risk: that removing the row hides a fault of the reader. The break in dist/ above shows that the comparison in `changedInCopy` alone makes the field count.

## Choice

I kept the comparison of names in `changedInCopy`, which slice 6 wrote on purpose. Rejected: comparing without names there, which keeps the old row but changes product code. Accepted effect, read from the code: a damaged save whose base lacks a variable's name keeps that function and its program as new ones.

## Other

- **Reaches beyond the handoff:** the reports of executors 5 and 6, and function-copy.ts, carried-outings.ts and kept-copy.ts, all for the cause.
- **Other places that state what changed:** searched `export type Condition =`, `export type Action =`, the reason of the row and its field over tracked files; no other place.
- **Working copies:** one backup of a dist/ file and one edit script, directly in .runs/ instead of a directory of their own; both removed.
- **Defects left uncorrected:** none.
- **Unread material:** plan.md and task.md read in part, by search; guidelines/coding.md to line 160 and guidelines/testing.md to line 175; the test files changed were read whole.
- **Searches not found or unclear:** the handoff names no directory for working copies.
