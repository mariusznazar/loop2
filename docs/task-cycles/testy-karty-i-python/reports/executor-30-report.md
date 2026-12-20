# Report — executor of Slice 30

**Status:** done with concerns

The concern: the new branch of `kill_tree` has no permanent test, because the file such a test belongs in, `tests/quality/test_invariant_support.py`, is outside this slice's *Change*. I checked the branch with a one-off script, ran it against a mutation and saw it fail. The test I recommend is given under "Concerns" below.

## Cause, named with a measurement

On Windows, `kill_tree` in `tests/invariants/loop2_invariant_support.py` started PowerShell with `Get-CimInstance Win32_Process` (`_windows_descendants`) after **every** command. `support.run` calls `kill_tree` in its `finally`, so the query ran even when the command had already ended and left nothing behind. On Linux, which CI uses, `kill_tree` is one `os.killpg`, with no process started.

Measured on this computer (Windows 11, Python 3.14.3, nothing else heavy running; script `.runs/executor-30/measure_steps.py`, results in `.runs/executor-30/steps.txt` and `.runs/executor-30/steps-copy.log`):

| Step | Time |
|---|---|
| `_windows_descendants` (PowerShell + CIM), 5 runs | mean 0.767 s (0.739–0.805) |
| `powershell -Command exit 0` alone, 5 runs | mean 0.356 s |
| `node --version` through `subprocess.run`, 10 runs | mean 0.029 s |
| `node --version` through `support.run`, before the change, 10 runs | mean 0.799 s |
| `npm --version`, 3 runs | mean 0.359 s |
| `TreeCopy()` (974 files) in `%TEMP%` / under `.runs/executor-30/tmp` in the repository | 1.09 s / 1.20 s |
| `npm run build` in the copy, `%TEMP%` (first, second) / repository (first, second) | 3.73, 3.40 s / 3.39, 3.37 s |
| removing a copy, `%TEMP%` / repository | 0.29 s / 0.28 s |

The copy, its build and its removal take about the same time in the system's temporary directory as inside the repository. So where the copy stands makes no measurable difference on this computer (see the note on Defender below). The build is 3.4–3.7 s and the copy about 1.1 s; neither is where the time goes.

Steps of the two largest files, with every call of the support module timed (`.runs/executor-30/instrumented_run.py`, results in `.runs/executor-30/steps-files.txt`):

| File | Before: whole / process query | After: whole / process query |
|---|---|---|
| `test_application_build_output.py` (7 tests) | 228.1 s / 181.4 s in 241 calls (80%) | 52.4 s / 0 calls; all 241 `kill_tree` calls together 3.0 s |
| `test_local_start_access.py` (22 tests) | 262.4 s / 36.2 s in 46 calls | 245.7 s / 12.4 s in 16 calls (the 30 calls for processes that had exited with no child no longer query) |

In `test_application_build_output.py`, the case `test_build_emits_every_source_file_of_both_configurations` runs `node --check` through `support.run` on each of about 240 emitted files. That is 240 × ~0.77 s, which matches the 191 s the orchestrator measured for that case at HEAD. What remains in `test_local_start_access.py` is the product's own start and stop work. Over its 22 tests that is: tree copies 23–26 s, `npm run local:stop` and `node scripts/local-start.mjs` 78–90 s, and starts that build and wait. It also still queries 16 live processes, because those must be found and killed. None of that is the support module's overhead.

## The change

`tests/invariants/loop2_invariant_support.py` gets one new function and one new check:

- **`_windows_child_running(parent_pid)`:** takes one snapshot of the process list through `CreateToolhelp32Snapshot` and starts no process. It returns True if a running process names `parent_pid` as its parent, and also True whenever the snapshot cannot be read to its end.
- **The check at the top of `kill_tree` on Windows:** where the process **has already exited** and no running process names it as parent, `kill_tree` returns without the PowerShell query.

The query finds nothing in that case anyway: it walks down from the live children created since the start, and there are none. Python's `Popen` keeps the process handle open, so the PID cannot be reused while the check runs.

Two cases keep the old path, query and `taskkill`, unchanged: a live process, and an exited process with a running child. Every existing test of `_windows_descendants` and of `kill_tree` therefore keeps its meaning.

`scripts/test.py` is unchanged: nothing of the cause lies there. The change touches neither D-405 nor D-406: the order of the stages and the directories running at the same time stay as they are.

Commit: `18942b7f` test: :zap: let kill_tree pass by the PowerShell query of descendants on Windows for a process that has exited with no running child, which took most of a second after each command of the invariant checks

Files changed: `tests/invariants/loop2_invariant_support.py` +50 −0.

## Timings of the slice's checks, before and after, on this computer

| Command | Before (base `683e0404`) | After (`18942b7f`) |
|---|---|---|
| `npm test -- tests/invariants/test_simulation_isolation.py` | 21 s wall, unittest 19.7 s (exit 0) | 9 s wall, unittest 6.8 s (exit 0) |
| `npm test -- tests/invariants/test_application_build_output.py` | orchestrator at HEAD: 227.2 s; my instrumented run: 228.1 s (exit 0) | 51 s wall, unittest 49.9 s (exit 0) |

I measured "before" for the isolation test with the base version of the support file put back for that one run (`git show HEAD:…`) and restored afterwards; `git diff --stat` was empty during the run. "Before" for the build-output test is the instrumented run on the base file.

From these files, the directory `tests/invariants` should lose at least 176 + 13 + 17 s ≈ 200 s of its 824 s. Each other `support.run` of a command that leaves no child saves about 0.77 s: the `docker` commands of the container tests, `npm run typecheck` and the builds of the copies. I did not run the whole directory (not allowed); the orchestrator measures the final tree. **A consequence for the gate:** with `tests/invariants` shorter, `tests/deploy` (893 s on the base) may become the directory that sets the length of the Python stage, since the directories run at the same time (D-406).

## Checks run

| Command | Exit code |
|---|---|
| `npm test -- tests/quality/test_test_gate.py` | 0 (12 tests, 18.1 s) |
| `npm test -- tests/invariants/test_simulation_isolation.py` (before, base support file) | 0 |
| `npm test -- tests/invariants/test_simulation_isolation.py` (after) | 0 |
| `npm test -- tests/invariants/test_application_build_output.py` (after) | 0 |
| `npm test -- tests/quality/test_quality_invariants.py` (Ruff lint and format among them) | 0 (8 tests, 42.6 s) |
| `npm test -- tests/quality/test_invariant_support.py` (tests of the touched code) | 0 (13 tests) |
| `npm test -- tests/quality/test_process_observation.py` (tests of the touched code) | 0 (11 tests) |
| `python -B .runs/executor-30/instrumented_run.py tests/invariants/test_application_build_output.py before` / `after` | 0 / 0 |
| `python -B .runs/executor-30/instrumented_run.py tests/invariants/test_local_start_access.py before` / `after` | 0 / 0 |
| `python -B .runs/executor-30/check_orphan.py` (one-off check of the new branch) | 0 |
| the same with the mutation `th32ParentProcessID` → `th32ProcessID` | 1 (cases "the snapshot sees the running child" and "kill_tree killed the child its exited parent left running" FAIL), code restored afterwards |

Not run: the full gate and the whole of `tests/invariants`, which the handoff forbids; the orchestrator runs them. The foundation check was not run: I changed no `decision:` line and no decision. No check ran longer than 15 minutes.

## Own-work check (WAY-164)

The requirement this work was most likely to miss is that the shortening keeps what `kill_tree` promises: "Kill a started process and everything it started, also when it has already exited and left a child running". A wrong answer from the new snapshot check would leave such a child alive.

The check, `.runs/executor-30/check_orphan.py`, covers three cases:

1. A parent starts a sleeping child with no handle of the parent's pipes and exits. The child runs after its parent has exited (precondition), the snapshot sees it, and `kill_tree` on the exited parent kills it.
2. `support.run` of a childless process makes no query: 0.051 s.
3. A live process is still queried once and killed.

Result: PASS on all three, exit 0. With the mutation that compares the process's own id in place of its parent's, case 1 failed, exit 1. So the check catches a wrong snapshot reading.

## Walk

The change alters no behaviour a user sees in the running product: it changes only how a test helper ends the processes it started.

## Reaches beyond the dispatch

- `tests/quality/test_invariant_support.py` and `tests/quality/test_process_observation.py`, read whole: they test `kill_tree` and `_windows_descendants`, and the change had to keep their meaning.
- `tests/invariants/test_local_start_access.py`, its classes `Start`, `LocalStartBoundary` and `LocalStart` and its calls of `support.run`, and `tests/invariants/test_application_build_output.py`, lines 160–260: to see where the copies and the commands are made.
- `package.json` scripts: whether `npm run local` builds. It does: `npm run build && node scripts/local-start.mjs`.
- `tests/deploy/backup_script_support.py` around line 380: whether `tests/deploy` uses `kill_tree` on every run. It does so only on a timeout, so `tests/deploy` gains nothing from this change.
- The orchestrator's measurement files `.runs/measure/head-invariants-per-file.txt`, `.runs/measure/base-invariants-per-file.txt` and `.runs/measure/head-invariants.out`.

## Working copies

All stood under `.runs\executor-30\`.

- Removed: the tree copies made by `measure_steps.py` (removed by `TreeCopy.remove`), the folder `tmp`, and the saved versions of the support file `support.keep` and `support.new`.
- Kept, as the record of the measurements, for the orchestrator to read or run again:
  - scripts: `measure_steps.py`, `instrumented_run.py`, `check_orphan.py`
  - results: `steps.txt`, `steps-copy.log`, `steps-files.txt`
  - logs: `instr-build-before.log`, `instr-build-after.log`, `instr-local-before.log`, `instr-local-after.log`, `iso-before.log`, `iso-after.log`, `build-after.log`, `check-*.log`
- The child of the mutation run of `check_orphan.py` was left running by design of that run and ended by itself after its 120-second sleep.

## Settings of the computer (read, not changed)

- **Defender, read with `Get-MpComputerStatus` and `Get-MpPreference`:** real-time protection on, `PerformanceModeStatus` 1. The exclusions cannot be read without administrator rights: "N/A: Must be an administrator to view exclusions". `%TEMP%` is `the user's temporary folder`, on the same NTFS volume C: as the repository; there is no Dev Drive.
- **What the measurement shows:** the copy and the build take the same time in `%TEMP%` as inside the repository. So I name no cause outside the repository: the measured cause is in the repository and is shortened.
- **What stays unmeasured:** whether Defender adds to the cost of every process start, PowerShell's 0.36 s among them. That would be a cause outside the repository. *Guess, not verified:* part of PowerShell's start is the scan of its script. If Mariusz wants it decided after the merge, the commands are below.
  - Read the exclusions, as administrator: `Get-MpPreference | Select-Object -ExpandProperty ExclusionPath`
  - Measure, as administrator: `New-MpPerformanceRecording -RecordTo .runs\defender.etl`, then in another window `npm test -- tests/invariants/test_local_start_access.py`, then Enter in the first window, then `Get-MpPerformanceReport -Path .runs\defender.etl -TopProcesses 10 -TopFiles 10 -TopExtensions 10`
  - Only if that report puts the copies in `%TEMP%` or `node.exe` at the top: `Add-MpPreference -ExclusionPath "%TEMP%\loop2-invariant-*"` (a wildcard path exclusion), then measure again with the same `npm test -- tests/invariants/test_local_start_access.py` and compare with the 245.7 s above. This is a change to the computer's security, which Mariusz weighs himself (task, question 5).

## Concerns

- **No permanent test of the new branch.** The recommended test belongs in `tests/quality/test_invariant_support.py`, class `WindowsProcessCleanup`, skipped off Windows: "an exited process that left a running child gets that child killed". A parent starts `sys.executable -c "import time; time.sleep(120)"` with DEVNULL stdio and `close_fds=True` and prints its pid. After `communicate()`, assert the child runs (precondition), call `support.kill_tree(parent)`, and assert the child is gone within 10 s. The break it catches is a wrong field or a False answer from `_windows_child_running`, which leaves orphans running. That file is outside this slice's *Change*, so I did not write it; I recommend the orchestrator send it back to a slice or the fix stage.
- `test_loop2_container_icons.py` took 115.8 s at HEAD against 16.1 s on the base, in the orchestrator's measurement. I did not measure it. *Guess, not verified:* the wait for Docker or an uncached image build now falls to it. It is the third-largest file at HEAD and worth a look by the orchestrator's final measurement.

## Choices

- **A fast pre-check in `kill_tree`, falling back to the old query,** rather than replacing `_windows_descendants` with the snapshot. Replacing it would break `tests/quality/test_invariant_support.py` and `tests/quality/test_process_observation.py`, which fake and assert the PowerShell query; both are outside the *Change*. Cost if wrong: none to correctness, since every doubt falls back to the old path. What remains is 16 queries of live processes in `test_local_start_access.py` (12.4 s).
- **The pre-check only for a process that has already exited,** not for a live one. A live tree must be read before `taskkill /T`, and the existing test `test_failed_descendant_query_still_terminates_known_main_process` holds that a failed query on a live process raises.
- **The pre-check counts any running process whose recorded parent is the root, regardless of creation time.** That is more inclusive than the first level of the old query, so a false positive only costs the old query's time.
- **A Windows job object, rejected:** it would also find grandchildren, but it needs assigning at start, with a race between process creation and assignment, and a larger change of `popen`.

## Other places that state what changed

I searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg -n -U "kill_tree|Get-CimInstance|_windows_descendants|process\s+query|ParentProcessId|Toolhelp"`.

- **What it found:** the callers of `kill_tree` (`tests/deploy/backup_script_support.py:383`, `tests/deploy/watch_script_support.py:391`, `tests/invariants/test_account_server_default_address.py:93`, `tests/invariants/test_local_start_access.py:288,492,659`), the tests of the query in `tests/quality/test_invariant_support.py` and `tests/quality/test_process_observation.py`, and a separate PowerShell process reader in `tests/invariants/test_loop2_one_serving_process.py:36,68-79`.
- **What it means:** no file states the cost of the query or that `kill_tree` always queries, so nothing needed changing. The reader in `test_loop2_one_serving_process.py` reads process names for an assertion: a deliberately different code, not a repeat of the new function.
- **Repeats:** there is no other process snapshot through `ctypes` in the repository, so nothing was taken over and nothing needed merging.

## Unread material

- `.runs/task-cycles/testy-karty-i-python/task.md`: read whole, more than the passages named.
- `tests/invariants/loop2_invariant_support.py`, `scripts/test.py`, `.the-way/gate/run_tests.py`, `tests/quality/test_test_gate.py`, `guidelines/testing.md`, `guidelines/coding.md`, D-405, D-406 and D-77: read whole.
- The orchestrator's `.runs/measure/head-invariants.out`: read only up to its slowest-test list.

## Searches not found or unclear

- The Defender exclusions on this computer: not readable without administrator rights ("N/A: Must be an administrator to view exclusions").
