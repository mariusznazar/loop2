PASS 31eb1c4ab673571c8a53821cc2775a65a59256ee

Review of the fix of the red CI, range 7b044020b..31eb1c4ab, against `reports/ci-red-findings.md`.

## Finding of the file

- **1 (`test_no_other_deployment_route`): fixed.** The test passes on the new head. The log of CI run 52530433536 shows this as the only failing test, in part 1; parts 2, 3 and 4 passed. The green run of CI on the new head has not taken place yet.
- **Other tests that list the workflows:** the search repeated. `deployment_files` in `tests/invariants/loop2_invariant_support.py` is the only listing; its second reader, `test_account_server_runtime.py`, passes. The other tests under `tests/` name their file.

## Changed invariant test: `account-server-typecheck`

The sentence of the invariant, the search for route files and its patterns are unchanged. The exception does not weaken the check for a later workflow that deploys:

- It is one full path, compared for equality. Four copies of the workflow planted in a worktree (`ship.yml`, `ship.yaml`, `measure-progression.yaml`, `measure-progression-2.yml`) were each reported by `test_no_other_deployment_route`.
- It follows the form of the two workflows already excepted, `check-address.yml` and `tests.yml`: a named file, its reason in the docstring and a test that holds the reason.
- The excepted file itself cannot turn into a deployment in ordinary spelling. A step with `scp`, a foreign action, a second job, a reusable workflow, an `environment`, `os.system`, `subprocess.run`, a new import and a secret were each caught by a test of `test_measure_workflow.py`. Two gaps are left, Minor 1 and 2. Neither lets a deployment to the server through by itself: that needs the server's key, and the word `secrets` is refused anywhere in the file outside comments.

## Critical

none

## Important

none

## Minor

1. **The new test does not see a `run` step in three rarer spellings** — `tests/agent_workflow/test_measure_workflow.py`, `test_it_ships_nothing_to_a_server`. A step `- "run": scp ...`, `- { run: scp ... }` or `- run : scp ...` passes all 13 tests. `guidelines/testing.md` lists these same spellings for the reviewer in the row of `deploy.yml`; the row of `measure-progression.yml` does not. Either compare the number of steps (`(?m)^      - ` gives 5), which catches all three, or name the spellings in that row. Within the task.
2. **A further permission of the token passes** — the same file, `test_the_token_reads_no_secret_is_named_and_no_script_holds_an_expression`. With `packages: write` added under `contents: read` every test passes, since the pattern ends at the line of `contents`. The docstring of the exception and the comment of the new test both rest on this test for "its token only reads". The gap is older than this fix and I missed it in the review of the whole change. Requiring that no other line follow in the block closes it. Within the task.

## Declined to judge

none

## Checks run

| Check | Result |
|---|---|
| `python -B -m unittest tests/agent_workflow/test_measure_workflow.py`, worktree of the head | exit 0 |
| `python -B -m unittest test_account_server_typecheck.ServingImageBuiltOnlyAfterTypecheck test_account_server_runtime`, in `tests/invariants` | exit 0, 12 tests |
| the same with each of the four planted workflows | `test_no_other_deployment_route` fails each time |
| `reports/review-ci-fix-probe.py`, thirteen breaks of the workflow, run from the root of a worktree of the head | nine caught, four pass (Minor 1 and 2) |
| `ruff check` and `ruff format --check` on the two files | passed |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |
| `gh run view 52530433536`, its jobs and the failed log | part 1 alone failed, on this one test |

Not run: the class of `test_account_server_typecheck.py` that builds copies of the tree (unchanged by the fix; the author's part 1 ran it), the full gate (CI runs it), anything on Linux.

## Reaches beyond the dispatch

- `tests/invariants/loop2_invariant_support.py`, the search for deployment files: how a later workflow is found.
- The CI run on GitHub: whether anything else had failed.

## Working copies

- `.runs/review-whole/head`, a worktree of the head: removed and pruned, with its directory. The probe is kept as `reports/review-ci-fix-probe.py`.

## Unread material

none

## Searches not found or unclear

none
