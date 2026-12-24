# Fix report — findings of the review of the whole change

- **Status:** done
- **Range:** a4485859180faa7eece38aea683b7a970c642efa..0eedfad99a129d6daa6969ed568afb8eb08ae2cf, not pushed

- a8d2f45c test: :white_check_mark: give each counting test of the gate a file of its own and hold the default of 4 processes
- 0eedfad9 docs: :memo: name the 4 files at once in the verification of D-951

    1	1	foundations/decisions.md
    9	9	tests/quality/test_invariant_processes.py
    2	2	tests/quality/test_test_gate.py

## Findings

1. **Fixed.** Each made-up counting test now writes its number to a file of its own (`__file__` + `.count`) and the test reads them all, so no two processes write to one file. The finding is right; my report's 8 passes were single runs of the file, and I had seen no such failure. Check: `test_invariant_processes.py` ran 10 times in a row, 10 passes. At the reviewer's measured rate of about 1 failure in 12, 10 passes alone would prove little; the cause itself is gone.
2. **Fixed.** The test of the default now needs 4 files to run at once with no setting, in the full gate and in the part; the other test still allows no more than 4. With `INVARIANT_PROCESSES = 3` that test fails. *Verification* of D-951 says "4 files running at the same time" now; its binding sentence is unchanged.
3. **Fixed.** The comment in `tests/quality/test_test_gate.py` names the pool of `python_tests` with one thread. Carried out as written, it makes that test fail.

## Checks

Run through `heavy.py` by `fix-checks.sh`, kept beside this report (it uses `.runs/author/` for its output):

| Command | Result |
|---|---|
| `python -B scripts/test.py tests/quality/test_invariant_processes.py`, 10 times | exit 0 each time |
| `python -B scripts/test.py tests/quality/test_test_gate.py` | exit 0 |
| the first with `INVARIANT_PROCESSES = 3` | exit 1, only the test of the default |
| the second with `ThreadPoolExecutor(1)` in `python_tests` | exit 1, only the test of the directories at the same time |
| `ruff format --check` and `ruff check` on `tests/quality` | clean |
| `foundation_check.py`, `check_instructions.py` | 0 errors each |

`scripts/test.py` was broken for the last two test runs only and restored; it does not differ from a4485859. Not run: the full gate, the other tests, which this fix does not touch, and GitHub (no push).

## How long `tests/invariants/test_local_start_access.py` takes alone

I do not know: I never ran this file, alone or with others, and the handoff allows me no time measurement of the invariant tests. What I can say:

- The reviewer's 391 s is the time of the file beside a second process and other sessions, so not a time alone.
- On GitHub, before this change, the whole directory (207 tests one after another, with this file among them) took 432 s (run 51503942489, part 1; the job took 8 min 36 s). So on Linux the file alone takes less than that; the log gives no time per file.
- The file has 22 tests in one process. Each case of its class `LocalStart` makes a copy of the tree, and most run `npm run local` or `npm run build` in it, which is a likely reason for its length, a guess and not measured.
- It does bound the gain: a file is the smallest unit a process takes, so the directory can never end sooner than this file. Against the task's figure of about 20 minutes, 391 s still leaves room for "2 times shorter". On GitHub the bound is unknown.
- The files are handed out in the order of their names after the Docker group, so this one starts late, after the `test_account_*`, `test_application_*` and similar files, and may run on alone at the end. If the measurement falls short, starting it first or splitting its class into two files are the two remedies. I changed nothing for this.
- After this change part 1 prints the time of every file, so the first run of it gives the number.

## The rest

- **Walk:** none; tests and one line of the foundation only.
- **Reach beyond the dispatch:** `foundations/decisions.md`, *Verification* of D-951, since the fix of finding 2 made it say less than the test holds. Foundation meaning, English: tests hold that 4 files run at once by default and never more. Polish: testy pilnują, że domyślnie idą naraz 4 pliki i nigdy więcej. Mark: the cycle's.
- **Working copies:** no worktree or clone; `.runs/author/` held the outputs and is removed.
- **Other places that state what changed:** searched `open-at-once` and `jobs 1` over `tests`, `scripts`, `guidelines`, `foundations` and `README.md`; nothing else states them. Repeats: none.
- **Defects left uncorrected:** none
- **Choices:** the fix for finding 1 is the reviewer's own; a lock around one file was rejected as more code for the same result.
- **Unread material:** none of the findings file and the code it names; of `test_local_start_access.py` I read the head and the parts on starts, not each case.
- **Searches not found or unclear:** the time of `test_local_start_access.py` alone, not found.
