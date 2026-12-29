# Report: fix of the red CI

Status: fixed. Head before 7b044020b, commit 31eb1c4ab.

## Finding 1 (part 1, `test_no_other_deployment_route`)

- `tests/invariants/test_account_server_typecheck.py`: `.github/workflows/measure-progression.yml` is named in `NOT_ROUTES` by its full path (`MEASUREMENT_WORKFLOW`), with its justification in the docstring. The search for route files and its patterns are unchanged, so a later workflow is still reported.
- `tests/agent_workflow/test_measure_workflow.py`: new test `test_it_ships_nothing_to_a_server`. It holds the list of `run` steps and of actions, the absence of `environment`, `container` and `services`, and the imports, `os` uses, `subprocess` calls and the two commands of the step's script. No secret and a token that only reads were already held by `test_the_token_reads_no_secret_is_named_and_no_script_holds_an_expression`.
- The test reads the file as text: it holds the form of the workflow, not what `npm ci`, the instrument or the three actions do.

## Other tests that list `.github/workflows`

The only listing is `deployment_files` of `tests/invariants/loop2_invariant_support.py` (patterns `.github/workflows/*.yml|yaml`), read by the check above and by `test_deployment_files_name_only_node_24` of `test_account_server_runtime.py`, which passes. The other tests under `tests/` name their workflow file one by one.

## Checks (Windows, on the content of 31eb1c4ab)

- `npm test -- --part 1` through the queue, 2 invariant processes: exit 0, 212 tests, 2 expected failures.
- `python -B -m unittest discover -s tests/quality` through the queue: exit 0, 127 tests.
- `test_measure_workflow.py`: 13 tests OK. With an added `run: scp ...` step the new test failed; the file was restored.
- `ruff check` and `ruff format --check` on the two files: passed. `foundation_check.py`: 0 errors.
- Not run: the full gate, parts 2 to 4 as such (Node tests, browser tests, the other Python directories), `check_instructions.py` (no instruction file changed), anything on Linux.

## Working copies

`.runs/author/` of the worktree held only the two test logs and was removed.
