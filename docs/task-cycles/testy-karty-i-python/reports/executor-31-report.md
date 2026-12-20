# Report — executor of Slice 31

**Status:** done

## Change

`tests/quality/test_invariant_support.py` +52 −0 (an `import time`, the helper `process_is_running`, the constant `PARENT_LEAVING_A_CHILD` and the class `WindowsExitedProcessCleanup`, skipped off Windows with the reason "the shortcut of kill_tree is taken only on Windows"; the branch it holds is taken only on Windows, so the skip is not a weakened check). No product code changed.

Commit: `1f546bc5` test: :white_check_mark: hold that kill_tree kills a child left running by an exited process and starts no PowerShell query for an exited process with no child on Windows

Tests:
1. `test_child_left_running_by_an_exited_process_is_killed`: a parent starts a sleeping child with no handle of its pipes, prints the child's pid and exits; the test asserts as preconditions that the parent has exited and the child runs, calls `support.kill_tree(parent)`, and asserts the child is gone within 10 s. Break it catches: `_windows_child_running` answering False (or reading the wrong field) for a running child, which leaves orphans. A bug, not a decision.
2. `test_process_that_exited_with_no_child_starts_no_query`: a process that exits at once; `kill_tree` with `subprocess.run` patched starts nothing (`assert_not_called`). Break it catches: the shortcut removed or never taken (the old cost of about 0.77 s per command returns). It asserts the absence of any process start, which is the behaviour Slice 30 exists for; the only thing replaced is `subprocess.run`, observed, not asserted as a result.

Expected values are literals; no decision line, so the foundation check was not needed.

## Checks (command, exit code)

| Command | Exit |
|---|---|
| `npm test -- tests/quality/test_invariant_support.py` | 0 (15 tests, 6.4 s) |
| `npm test -- tests/quality/test_quality_invariants.py` (Ruff lint and format among them) | 0 (8 tests, 41.3 s) |
| mutation: `th32ParentProcessID` -> `th32ProcessID` in `_windows_child_running`, then `npm test -- tests/quality/test_invariant_support.py` | 1, test 1 FAILS |
| mutation: `... and not _windows_child_running(process.pid)` -> only `process.poll() is not None` | 1, test 1 FAILS |
| mutation: shortcut condition replaced by `if False:` | 1, test 2 FAILS |

The product file was restored after the mutations; `git status` shows it unchanged. Not run: the full gate and the whole of `tests/invariants` (forbidden); the foundation check (no decision line changed). No check ran over 15 minutes.

## Own-work check (WAY-164)

Requirement most likely missed: a child left running by an exited process still gets killed, and the shortcut does not hide it. Check: test 1 on the real support module with a real exited parent and a real running child, plus the mutation that makes `_windows_child_running` read the wrong field, which fails it. Showed: passes on the code, fails on the mutation.

## Walk

The change alters no behaviour a user sees in the running product: it adds a test of a test helper.

## Other places that state what changed

none: the slice adds a test and alters nothing a file states (the search of Slice 30 for `kill_tree`, `_windows_descendants`, `Get-CimInstance` stands as it was).

## Working copies

Made none besides the log files `.runs/executor-31-a.log`, `-m1.log`, `-m2.log`, `-m3.log`, `-q.log` (ignored `.runs/`), kept as the record; the saved copy of the support file was removed. The untracked `.runs-npm.log` was there at the start and is not mine.

## Reaches beyond the dispatch

`.the-way/task-cycle/change/slice.md` (named by the method) and `.runs/executor-30/check_orphan.py` (named by the report of Slice 30 as the one-off script).

## Unread material

none

## Searches not found or unclear

none
