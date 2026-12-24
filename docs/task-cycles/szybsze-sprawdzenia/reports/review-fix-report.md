PASS 0eedfad99a129d6daa6969ed568afb8eb08ae2cf

# Review of the fix: szybsze-sprawdzenia

Range `a4485859..0eedfad9` (a8d2f45c, 0eedfad9). No blocking finding, no Minor finding, none out of scope.

## The findings of the findings file

1. **Fixed** (Important, the test that failed at random). Each made-up counting test writes its number to `<its file>.count`, so no two processes write to one file, and `open_at_once` reads them all. The test still asserts that all 7 files ran and that no more than 4 ran at once. Evidence: the test alone passed 20 times of 20 and the whole file 3 times of 3, where the old test failed in 2 of 13 runs; the cause itself is gone from the code.
2. **Fixed** (Minor, the default of 4). The test now needs 4 files to run at the same time with no setting, in the full gate and in the part. Evidence: in a copy with `INVARIANT_PROCESSES = 3` that test fails, and it alone of the 8. With the test of "no more than 4" the two hold the number exactly. *Verification* of D-951 now says what the tests hold; its binding sentence is unchanged and agrees with the code.
3. **Fixed** (Minor, the stale comment). The comment of `tests/quality/test_test_gate.py` names the pool of `python_tests` with one thread, which is what the code has. The author reports that this break makes the test fail; I did not repeat it.

No finding was contested.

## What the fix itself could have broken

- Nothing found. The setting of an invalid number still shows that no test ran: `open_at_once()` is empty, and an ordinary run of `COUNTS` fills it, as the two other tests show.
- The marks `.count` of the first half of the test of the setting stay one for each file, so the expected `[1, 1, 1]` counts each file once.
- No assertion was weakened, no code of the product changed, and no test passes by a special case.
- Search for other places that state what the fix changed: `open-at-once` stands in no tracked file any more.

## Declined to judge

- The time of `test_local_start_access.py` as the lower bound of the time of the directory: it is for the measurement the orchestrator runs later.

## Checks

"heavy" stands for `python .runs/heavy/heavy.py --`.

| Check | Result |
|---|---|
| heavy: `python -B scripts/test.py tests/quality/test_invariant_processes.py`, 3 times | OK each, 8 tests |
| heavy: `test_no_more_than_four_files_run_at_once_with_no_setting` alone, 20 times | 20 OK |
| heavy: the 8 tests against a copy with the default at 3 | FAILED, 1, the test of the default, as it should |
| heavy: `python -B scripts/test.py tests/quality/test_test_gate.py` | OK, 16 tests |
| `ruff format --check` and `ruff check` on `tests/quality` | clean |
| `foundation_check.py`; `check_instructions.py` | 0 errors; 0 error, 0 warn |

Not run: the full gate, and what the review of the whole change left unrun, which this fix does not touch. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

none

## Working copies

`.runs/review-whole/`, with the copy of the gate with the default at 3 and the log of the runs: removed.

## Unread material

none

## Searches not found or unclear

none
