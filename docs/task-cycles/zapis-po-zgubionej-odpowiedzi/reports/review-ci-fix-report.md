PASS c0637a5d9213239d6f6f8c5dc59fbacbc36d2a46

Review of the fix of the red CI, range `0525e0fa..c0637a5d`, one commit, three files. `git rev-parse HEAD` is the head given.

## Finding of the findings file

**`tests/http.test.mjs` imports files of the part `simulation`: fixed.** I repeated the failure on `0525e0fa` (`tests/invariants/test_cross_part_imports.py`, exit 1, the message CI gave); on the head the same test gives exit 0, 10 tests. `tests/http.test.mjs` equals its version at the base `c7bb6455`. The test now stands in `tests/view/own-save-server.test.mjs`, which the part map gives to `browser-view` (`tests/view/**`), and that part depends on both `simulation` and `account-server`. The part map is untouched, which is right: letting `account-server` depend on the simulation would open the whole server to it for one test (D-07).

## Does the moved test still assert what point 8 asks?

Point 8 asks that a full game document that went through the real server and database and came back is recognised as own, and one with another save time is not. **Yes.**

- The path is real: the runtime opened on a temporary SQLite file, the application on a loopback port, `PUT` and `GET /api/saved-game` with a session from a real registration. Only the browser's HTTP client is replaced by the case, as before.
- Every assertion of the old test stands. Two of them read the revision by `GET /api/saved-game` instead of from the table; that road reads the same row, so nothing is lost. One is added: a refusal has to carry `save-conflict`, where the old test took any status but 200 for a conflict.
- The document is a whole game with a map run going on, and the browser's own load admits what came back.
- I saw it fail on each of four faults put in a working copy: the recognition switched off; every save taken for an own one; the server rounding the save time to a second; the server renaming the field. The first covers the half "is recognised", the second the half "is not", the last two the road through the server.

## Findings

### Critical

none

### Important

none

### Minor

1. **`guidelines/testing.md:415`: the new file is counted at two levels.** The list of the integration test now names `tests/view/own-save-server.test.mjs`, but the list of the unit test still takes every `*.test.mjs` of `tests/view/` except five files it names, and the new one is not among them. So the guide calls it a unit test too, though it uses the network and files (D-81). The exception's reason, „które uruchamiają procesy”, does not fit it either: it starts no process. Fix: name the file among the exceptions and widen the reason, for example „które uruchamiają procesy albo używają sieci i plików”.

### Out of scope

none

## Declined to judge

Whether about 100 lines of fixture that repeat part of `tests/http.test.mjs` should be shared through a helper: the author names the cost and the reason, and no rule read forbids it.

## Checks run

On the head, in a working copy, each exit 0:

- `npm test -- <file>`: `tests/view/own-save-server.test.mjs` (1 test), `tests/http.test.mjs` (97), `tests/view/own-save-page.test.mjs` (6), `tests/invariants/test_cross_part_imports.py` (10), `tests/quality/test_node_test_selection.py`, `tests/quality/test_function_and_file_size.py`.
- `eslint` on the two test files, `prettier --check` on the three changed files, `foundation_check.py` (0 errors), `check_instructions.py` (0 errors, 0 warnings).
- No directory `loop2-own-save-*` was left in the system's temporary directory, also after the four failing runs.

Not run: `npm test` whole, as told, and the rest of `tests/invariants/`. `gh run list` showed no CI run for this head when I looked, so CI on it is still to be seen green.

## Working copies

`.runs/review-whole/head`, a worktree with `.the-way` and `npm ci`: the head, then the four faults, each taken back, then `0525e0fa` for the failure before the fix. Removed with `git worktree remove --force`, and `.runs/review-whole/` with its logs. The reviewed worktree is clean.

## Unread material

none: the findings, the fix report, the diff whole, point 8 of the task and the part map's dependencies were read; the guidelines and decisions it touches were read in the turn before.

## Searches not found or unclear

none
