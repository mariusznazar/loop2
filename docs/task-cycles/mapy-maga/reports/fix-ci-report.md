# Report — fix of the red CI run, task mapy-maga

## Status

`done`

## Commits and files

- Range: `9f0f3aa0..449f0e7d`, one commit on `task/mapy-maga`:
  `449f0e7d` test: the way-on buttons of the end-of-run window expect Pustkowie after Las and Martwa strefa after Las — jar.
- `tests/view/end-window-lines.test.mjs` +8 −2
- `tests/view/end-window.test.mjs` +1 −0
- No product code, no foundation entry, no boundary file touched. Nothing pushed.

## Findings of `ci-findings.md`

Both are fixed. Cause on the requirement side, for both: the task makes Las open Pustkowie (*To do* 1, Q1) and Las — jar open Martwa strefa (*To do* 2, Q1); the data holds this (`opensAfter` in `src/browser/sim/data/maps.ts`), and the window shows one „Otwarte: {mapa} →” per opened map, in the data's order (D-132, D-466). The tests still expected the older data.

1. `tests/view/end-window-lines.test.mjs`, the way-on buttons after a completion of Las — **fixed**.
   - The expectation after Las is now Las — głębiej, then Pustkowie, exact equality as before.
   - A second stale expectation stood behind the failing assertion, which CI could not show: `forestRavine` stood in the loop „opens no map”. It now has its own exact assertion, one button „Otwarte: Martwa strefa →” (`deadZone`). `wasteland` and `deadZone` joined the loop of maps that open none. No assertion weakened, no case removed.
   - The test's title says „name the maps it opens” in place of „name the map it opens” (no tracked `.md` file held the title, searched).
2. `tests/view/end-window.test.mjs`, the buttons after the scrolling part — **fixed**: „Otwarte: Pustkowie →” added after „Otwarte: Las — głębiej →” in the exact list of buttons.

## Checks

Before the fix, on my base `9f0f3aa0`:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/end-window-lines.test.mjs` | 1 | 12 tests, 11 pass, 1 fail (finding 1) |
| `npm test -- tests/view/end-window.test.mjs` | 1 | 14 tests, 13 pass, 1 fail (finding 2) |

After the fix:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/end-window-lines.test.mjs` | 0 | 12 pass, 0 fail, 0 skipped |
| `npm test -- tests/view/end-window.test.mjs` | 0 | 14 pass, 0 fail, 0 skipped |
| `node node_modules/prettier/bin/prettier.cjs --check` on the two files | 0 | formatted |
| `npm test -- <file>` for each of 80 Python test files, one at a time, on `449f0e7d` | 0 each | 459 tests, no failure, no log with a skip; per file exit code and seconds in `reports/fix-ci-python-results.tsv` |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 120 info |

The 80 files and the two repository checks are the coordinator's addition to the handoff (allowed, as its message says, by the day's advisor for this cycle). No Python failure, so no run on `0f1152a8` was needed.

Not run:

- The whole `npm test` and any whole directory in one command: forbidden by the handoff. The node stage ran in CI on `9f0f3aa0` (4002 tests, these 2 failed); only the two files above changed since, and both pass here.
- The-way's runner of the Python directories at the same time (`.the-way/gate/run_tests.py`): the files ran one at a time instead, so behaviour that only shows with directories side by side is unchecked.
- All 16 files under `tests/deploy/`, left out by the addition: `test_account_backup_stream.py`, `test_account_storage.py`, `test_loop2_image_icons.py`, `test_loop2_tunnel_image.py`, `test_restore_trial.py` (each calls `docker_gate.require_daemon`), and `test_check_address_workflow.py`, `test_deploy_workflow.py`, `test_loop2_backup.py`, `test_loop2_deploy_build.py`, `test_loop2_deploy_commit.py`, `test_loop2_deploy_dump.py`, `test_loop2_deploy_input.py`, `test_loop2_deploy_switch.py`, `test_loop2_log_storage.py`, `test_loop2_watch.py`, `test_loop2_watch_message.py` (left out with their directory).
- `tests/invariants/test_loop2_container_icons.py`, `tests/invariants/test_loop2_container_sprites.py`, `tests/invariants/test_loop2_one_serving_process_container.py`: they call `docker_gate.require_daemon` and start real containers.

Run although a search for `docker` finds them, because their `docker` is a stand-in: `tests/quality/test_docker_gate.py` (every case puts `docker_standin.py` first on PATH, or an empty PATH; read before the run) and the invariant files that run the deployment and backup scripts with stubs (`test_account_save_backup_encrypted.py`, `test_account_save_backup_failure_notice.py`, `test_loop2_deploy_keeps_running.py`, `test_loop2_deploy_trigger_input.py`). No Docker process was running on the computer at the check during the fifth batch or at the check after the last one.

## Other tests with the same stale expectation

Searched `tests/**/*.py` for the map names and ids, `Otwarte`, `opensAfter`, `MAPS`, `REGIONS`, and `tests/` for `Otwarte`. The Python files that list maps (`test_content_identifiers.py`, `test_map_run_tiles.py`) already carry Pustkowie and Martwa strefa; no Python file holds a button text „Otwarte: …”. All Python files of that search outside `tests/deploy/` passed. The other node files that name „Otwarte: …” passed in CI's node stage and I did not change them.

## Own-work check

- Requirement: each end-of-run window expectation matches both new openings (task *To do* 1 and 2), including the one CI could not reach — a test stops at its first failing assertion, so a fix of the shown line alone would most likely leave `forestRavine` red.
- Check: read `opensAfter` of every map in `maps.ts`, then run both files whole.
- Showed: `forestRavine` opens `deadZone`; the new exact assertion and the rest of both files pass.

No walk: a fix reports none. No screen changes: the commit holds tests only. No mutation run: no file of `simulation` changed.

## Choices

- Positive assertion for `forestRavine` and the two new maps in the „opens none” loop. Rejected: only dropping `forestRavine` from the loop, which removes a case. Cost if wrong: a later map opened by one of the three changes this test.
- Renamed the one test title. Rejected: keeping it, which names one map where two are asserted. Cost if wrong: the title differs from the one in the CI log.
- Left the comment above the test of `end-window.test.mjs` („a completion of the map it opens”) as it was; the findings do not ask for it.

## Reaches beyond the dispatch

- `src/browser/sim/data/maps.ts` (lines 320–539 and its diff from `0f1152a8`): which map opens which.
- The two failing test files, around the failing tests.
- `scripts/test.py`, `scripts/docker_gate.py`, `tests/quality/test_docker_gate.py`, `tests/quality/docker_standin.py`, and searches in the support files of `tests/deploy/` and `tests/invariants/`: to find which files use real Docker.
- Searches in `.the-way/task-cycle/remarks_check.py`: the layout of the section of searches.

## Working copies

One directory, `.runs/fix-ci/` (an edit script, a runner script of the Python files, logs); removed before the return. Kept beside this report: `fix-ci-python-results.tsv`. The runner took the tracked `tests/**/test_*.py`, left out `tests/deploy/` and the three container files named above, ran `npm test -- <file>` for each and wrote file, exit code and seconds. No background work is left running.

## Unread material

none

## Searches not found or unclear

- Whether `tests/quality/test_docker_gate.py`, which a search for `docker_gate` finds, counts as a test file that uses Docker in the coordinator's addition: unclear from its words; I read it and its stand-in, found no call of the real `docker`, and ran it.

## Problems observed

none
