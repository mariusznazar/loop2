# Report — fix of the red CI run (task `czary-maga`)

**Status:** done

**Base:** `fe0d4a4fc488eebb3cfa9b137e500d6e7e14dd88` (confirmed with `git rev-parse HEAD`). Not pushed.

## Commits
- `5031eac8` test: :white_check_mark: the first chill reveals Wędruj and Otul, so the view tests that pin the first chill expect both (D-121, To do 9)

## Files changed (+7 / -6)
- `tests/view/discovery-rule.test.mjs` (+4 -3): the precondition `chilled.discovery.actions` of the case at line 153 is `["wander", "wrap"]`; the comment names „Otul” and says the rule takes the first action, „Wędruj”. The assertions on the added rule (`WANDER`) are unchanged.
- `tests/view/program-panel.test.mjs` (+2 -2): the precondition of the case at line 1152 is `["wander", "wrap"]`; the comment of `firstChill()` names „Otul”.
- `tests/view/run-screen.test.mjs` (+1 -1): the precondition inside the helper `firstChill()` is `["wander", "wrap"]`.

## The failing cases and how each is resolved (cause: the requirement, *To do* 9 and row 15 — the first chill reveals „Otul” with its tree besides „Wędruj”; D-121)
| Case | Resolution |
|---|---|
| `discovery-rule.test.mjs:153` | the expected discovery actions are `["wander","wrap"]` |
| `program-panel.test.mjs:1152` | the same precondition in the case |
| `run-screen.test.mjs:273`, `:294`, `:441`, `:502`, `:1122` | all five call the helper `firstChill()`, whose precondition was the only failing assertion; one edit repairs the five |

No other assertion changed. Rule added by „Dodaj regułę z tym” is still „Zawsze → Wędruj” (the first action of the discovery), as the cases assert.

## Checks (command and exit code)
- `npm run build` — exit 0.
- `node scripts/test-node-file.mjs tests/view/discovery-rule.test.mjs` — exit 0; `.../program-panel.test.mjs` — exit 0; `.../run-screen.test.mjs` — exit 0 (after the edits; the failing state is the CI run's, with the message `expected ["wander"], got ["wander","wrap"]`).
- Every node test file one at a time, `node scripts/test-node-file.mjs <file>` over all 190 `tests/**/*.test.mjs`: 189 exit 0, one (`tests/account-storage.test.mjs`) exit 1 with code 3221225794 (0xC0000142, a child process killed) in a run I disturbed myself by stopping a task of my own (`TaskStop`) while its child processes were running; rerun alone `node scripts/test-node-file.mjs tests/account-storage.test.mjs` — exit 0, 95 pass, 0 fail. The list is in `reports/fix-ci-node-files.txt`. The CI log of the pushed head (`ℹ tests 3929, pass 3922, fail 7`) also shows these seven were the only node failures.
- `python -B .the-way/gate/run_tests.py` (the stage with all Python directories): exit 1 in the run in which I ran the node test files at the same time. `tests/agent_workflow` 89 OK, `tests/deploy` 254 OK, `tests/invariants` 278 OK; `tests/quality` 97 tests, 1 failure: `test_docker_gate.ProcessesAtOnce.test_a_wait_for_a_start_that_never_lets_go_ends_in_the_limit_with_the_gap` (a time limit of 3 seconds measured while the machine was loaded by my parallel node run). Rerun: `python -B -m unittest discover -s tests/quality -p test_docker_gate.py` — exit 0 (20 OK); `python -B .the-way/gate/run_tests.py tests/quality` — exit 0 (97 OK, 110 s). Not caused by the task's change (the task touches no file of the Docker gate: `git diff --stat 6ee55e7e HEAD -- scripts/docker_gate.py tests/quality` empty); I did not check the base `6ee55e7e` in a worktree, because the test passes alone on the head. It is timing-sensitive under load; `tests/flaky-tests.md` is not changed by me.
- `python -B .the-way/elements/common/foundation_check.py` — exit 0 (`0 errors`).
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0 (`0 error, 0 warn, 118 info`).
- Not run: `npm test` (not allowed by the handoff); the final gate stays the CI run on the request. The stages after the node stage ran here, not in CI, so CI is the first run of them on a clean machine.

## Own-work check
Requirement most likely not met: "no other assertion changes" and the cases still protect behaviour — a fix that only widened a precondition could hide that the rule added by the button changed. The cases still assert `[ALWAYS_EXPLORE, ALWAYS_WANDER]` after the button and the focus on „Wędruj”; all three files pass, so the first action of the discovery is still „Wędruj”. Searched the tests for other pins of the old discovery (`grep -rn '\["wander"\]' tests`): only two fixtures built by hand (`discovery-rule.test.mjs:276`, `status-row.test.mjs:231`), which do not depend on the data; both pass.

## Reaches beyond the dispatch
none beyond the named reads (`guidelines/testing.md` and `guidelines/coding.md` read whole; `git show 32ea4a97`, `git show c0dd2ea6` read; `fix.md` and `SKILL.md` read whole). I did not read `foundations/decisions.md` D-121/D-143 or `task.md` (To do 9, row 15): the findings file gives the cause and the earlier commits' messages name D-121 and row 15.

## Working copies
No worktree or clone made. Logs of my checks stand in `.runs/fix-ci/` (ignored directory; kept, no removal needed); the list of node files with exit codes is kept in `reports/fix-ci-node-files.txt`.

## Problems as observed
- Running the node files and the Python stage at the same time made a 3-second timing test fail; evidence: it passes alone (exit 0 twice). Cause marked as a guess: load.
- `TaskStop` on my own background loop did not stop it, and killed a child of `tests/account-storage.test.mjs` (exit code 0xC0000142); the rerun passed.

**Unread material:** `foundations/decisions.md` D-121 and D-143 (not read; the cause is given by the findings and the earlier repair commits), `.runs/task-cycles/czary-maga/task.md` (*To do* 9, row 15; not read), the Python quality tests other than `test_docker_gate.py` (only their result read). Read of `guidelines/testing.md`: whole.

**Searches not found or unclear:** none
