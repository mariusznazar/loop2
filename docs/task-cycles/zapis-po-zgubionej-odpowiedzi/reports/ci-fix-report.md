# Report of the fix — red CI

- **Status:** done
- **Commit:** `c0637a5d` (range from `0525e0fafd8edc1c1f30a661d402202bee7e5338`)

- `guidelines/testing.md`: +1 -1
- `tests/http.test.mjs`: +0 -91
- `tests/view/own-save-server.test.mjs`: +207 -0

## Finding

**`tests/http.test.mjs` imports files of the part `simulation` — fixed.** The part `account-server`, which holds that file, does not depend on `simulation`; `browser-view` depends on both `simulation` and `account-server`. The test of the own save over the real server now stands in `tests/view/own-save-server.test.mjs`, a file of `browser-view`, and `tests/http.test.mjs` is again what it was at the base `c7bb6455`. The three imports CI named are gone, and so is the fourth, of `game-saver.js`.

The test asserts what it did before. Its server is a small fixture in the file: the real runtime, a temporary database, a loopback port, limits on each wait, and clean-up in `finally`. The account comes from a real registration instead of a row written into the database, and what the server holds is read by `GET /api/saved-game` instead of from the table.

- Before: CI's run, `tests/invariants/test_cross_part_imports.py` failing on three imports. I did not repeat that failure locally.
- After: `npm test -- tests/invariants/test_cross_part_imports.py`, exit 0, 10 tests.
- The moved test seen failing: with the recognition switched off in `game-saver.ts`, `npm test -- tests/view/own-save-server.test.mjs` exits 1; restored, exit 0.

Why it was missed: the focused checks of the change left out this invariant's test, which reads every import of the repository.

## Choice

Rejected: adding `simulation` to *Depends on* of `account-server`. One test would open the whole server to the simulation, against the server computing nothing of the game (D-07). Rejected too: sharing the fixture of `tests/http.test.mjs` through a helper file, a larger change than the finding asks; the cost is about 100 lines of fixture that repeat part of it.

## Checks

Exit 0, each as `npm test -- <file>`:

- `tests/view/own-save-server.test.mjs`, `tests/http.test.mjs`, `tests/view/memory-limit.test.mjs`
- `tests/invariants/`: `test_cross_part_imports`, `test_node_script_rules`, `test_browser_view_framework`, `test_browser_view_token_values`, `test_simulation_isolation`, `test_application_build_output`, `test_application_package_layout`, `test_loop2_one_serving_process`, `test_local_start_access`, `test_account_server_default_address`, `test_account_save_sqlite_upgrade`, `test_loop2_container_sprites` (`.py`)
- `tests/quality/test_node_test_selection.py`, `tests/quality/test_function_and_file_size.py`

`test_local_start_access.py` was first cut by my own limit of 240 s (exit 124), then run without it: exit 0, 22 tests in 232 s. No process of it was left.

Also exit 0: `npx eslint tests`, `npx prettier --check` on the files changed, `python -B .the-way/elements/common/foundation_check.py` (0 errors), `python -B .the-way/instruction-files/check_instructions.py` (0 errors).

Not run: the full `npm test`, by the handoff, and the other files of `tests/invariants/`, which do not read the files changed as far as a search for the way they list files shows, the two of the balance instrument included. CI runs them all.

## Other

- **Other places that state what changed:** `guidelines/testing.md`, the list of integration test files, now names the new file. The earlier reports of this cycle name `tests/http.test.mjs` as the place of the test and stay as they are; if the request's description names it, it needs the new path. No foundation entry names the test's file, and the part map's `tests/view/**` takes it in.
- **Defects left uncorrected:** none
- **Working copies:** `.runs/author/`, removed.
- **Unread material:** none
- **Searches not found or unclear:** none
