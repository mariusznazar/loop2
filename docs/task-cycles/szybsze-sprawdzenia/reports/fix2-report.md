# Fix 2 report — the longest file first, the counts of the last line, the times of `progression`

- **Status:** done. Whether To do 3 now reaches "at least 2 times shorter" waits for the orchestrator's measurement.
- **Commits** (after c34fcb2a, not pushed):
  - 2ffb6c08: points 1 and 2. `scripts/test.py` +31/-10, `tests/quality/test_invariant_processes.py` +37/-1, `guidelines/testing.md` +6/-5
  - c6d0bbd4: point 3. Both copies of `loop2-balance/SKILL.md` +25/-17 each

## Points

1. **The longest file starts first.** `LONGEST_INVARIANTS` in `scripts/test.py` names `test_local_start_access.py`; it is handed out right after the Docker group, so with 2 processes or more both start at once. The file is not split.
   - Is that enough? The bound is the file itself: 481 s in the measured run, against 590 s, half of 1180 s. The rest took at most 1180 s less this file in the base run, so on three processes it should end sooner than the file does. I expect about 490 to 500 s. That is an estimate, and it leaves about 90 s of margin.
   - If the measurement misses, splitting the file is the next step.
   - The new test fails if the files go out by name. It also fails if the file gets another name, which would silently leave the rule without its file.
2. **The last line counts as `unittest` does:** failures, errors, skipped, expected failures, unexpected successes, in its words and order. The run of the two files with expected failures closes `OK (expected failures=2)`, as the base did. The exit code follows the same rule as before. A file that ended with no result still gives FAILED, with no count, and is named in the report.
3. **"Timing".** The bullet of the full run now gives both runs with their conditions: 55 min 17 s and 11983 s before, 55 min 44 s and 9382 s after, 22 % less processor time and no less time on the clock at 4 threads. The unfinished 33 min and the 26 min 1 s are gone. The other times stay, marked as measured on 19 threads before this cut. "Before the change" in them meant an earlier change, so it now names that change.
   - The times on 19 threads were not measured again, and the text says so.
   - 45 reference programs: counted in the tree. The programs and the maps' data do not differ between 9f486ffc and c34fcb2a.

## Checks

| Command | Result |
|---|---|
| `python -B scripts/test.py tests/quality/test_invariant_processes.py` | 0, 10 pass |
| the same for `test_gate_parts`, `test_test_gate`, `test_function_and_file_size` | 0, 7, 16 and 2 pass |
| the same for `test_quality_invariants` | 8 tests, OK |
| `test_invariant_processes.py` with `scripts/test.py` as it stood at c34fcb2a | 1, exactly the two new tests fail |
| `test_node_script_rules.py` and `test_python_script_rules.py` through `split_directory`, 2 processes | 0, 4 tests, `OK (expected failures=2)` |
| `foundation_check.py`, `check_instructions.py` | 0 errors each |

The gate was put back after the run with the old `scripts/test.py`; the last three rows of tests ran on the committed text. Not run: `npm test -- --part 1` (the orchestrator's), the full gate, GitHub.

## The rest

- **Choices:**
  - The file is named in a constant. Ordering by size was rejected, since three files of the directory are larger, so size does not tell the longest. A list of times would have to be kept. Cost: if another file becomes the longest, someone has to change the name; the report prints the time of each file.
  - No foundation entry: D-951 says nothing of the order, and the order may change freely. The guideline names it.
- **Walk:** none; nothing a player sees changes.
- **Reach beyond the dispatch:** `guidelines/testing.md`, "Test files in the gate", since the order and the last line changed.
- **Other places that state what changed:** the older run times were searched in the skill, `README.md` and `AGENTS.md` only; nothing outside "Timing" gives them. The two copies of the skill are identical. Repeats: none.
- **Defects left uncorrected:** none
- **Working copies:** no worktree; `.runs/author/` is removed.
- **Unread material:** none
- **Searches not found or unclear:** none
