**Status:** done

## Commit (branch task/zapis-szesc-petli, compared range 7978253b1..97fea38db, not pushed)

- `b51c68369` docs: :memo: name the unchecked parts of D-209 and tie the packed storage case to D-1700

## What was compared and what changed

Compared with the code: D-104, D-204, D-207, D-208, D-356, D-425, D-1700 and the invariant `account-mutation-request-guards` (written or changed by the request); D-07, D-112, D-117, D-206, D-230, D-323, D-399 (named by the task); D-109, D-209, D-210, D-253 (found by the decision lines of the changed test cases and by search); the part map of account-server, browser-view and build-tools. All match the code.

Two corrections:

- **D-209, *Verification*.** The change altered what a case that holds its first sentence checks (`tests/http.test.mjs`, the stored text of a game), so the description `tests:` is replaced by the part no test holds. Binding sentences, *Rationale*, *Rejected* and the pair of examples are as they were. No mark: the entry changes only in this.
- **D-1700.** The case of the packed form (the marker and the limit of 65 536 bytes) held its sentence with no line `decision:`; the line stands there now.

No new entry, no environment fact (what the change rests on outside the product is held by `fetch-keepalive-body-quota`; whether Cloudflare hands on a compressed body is not rested on, since the plain way covers a refusal), no glossary term.

## Settlements

| Row | Place |
|---|---|
| 1 | sentence of D-104 |
| 2 | new paragraph of D-207 |
| 3 | new paragraph of D-204 |
| 4 | new decision D-1700, section "Saving the game state and the previous save" |
| 5 | new paragraph of D-356 |

**Findings taken over:** none

## Parts and their checks

- D-104, first sentence: 512 KiB after unpacking, plain or gzip, other compressions and compressed bodies on other routes refused: invariant `account-mutation-request-guards`, cases of `tests/http.test.mjs` and `tests/transport.test.mjs`. 64 KiB stored, previous save included: cases of `tests/http.test.mjs` and `tests/account-storage.test.mjs`.
- D-204, new paragraph: cases of `tests/http.test.mjs` and `tests/view/save-compression.test.mjs`.
- D-207, new paragraph: gzip in the step that sends, the two limits of the page, the plain way after 400 or 415 and its limit of 64 KiB: cases of `tests/view/save-compression.test.mjs` and `tests/account-api.test.mjs`; the page's use of the plain way: `tests/view/uncaught-failure.test.mjs`.
- D-356, new paragraph: `tests/view/uncaught-failure.test.mjs`.
- D-425, the sentence on the two exceptions: the control case of `tests/quality/test_function_and_file_size.py`; "adding an exception takes a human-accepted change" is unchecked and named so.
- D-1700: the two storage cases of `tests/http.test.mjs`. That older code starts on the database is held only as far as the schema version stays 6; the start of the older build was tried once (author report, rollback trial).
- Invariant `account-mutation-request-guards`: cases of `tests/http.test.mjs` and `tests/transport.test.mjs`. No invariant is taken away.

## For the request's list (not fixed, as the handoff says)

Minor findings 7, 8 and 9 of the review of the fix: the two comments in `src/server/account-routes.ts` and `src/server/log-line.ts`; the part "two root configuration files" of D-425 that the control case does not show; the comment on the second session check in `src/server/saved-game-routes.ts`.

## Checks (command, exit code)

- `npm test -- tests/http.test.mjs` 0 (105 pass); `npm test -- tests/quality/test_quality_invariants.py` 0 (8); `npx prettier --check tests/http.test.mjs` clean.
- `python -B .the-way/elements/common/foundation_check.py` 0 errors; `python -B .the-way/instruction-files/check_instructions.py` 0 error, 0 warn.
- The whole set was not run, and no CI has run on the commits after `774fc2376`.

## Working copies

No worktree made. `.runs/return/` held two helper scripts and logs, emptied.

## Defects left uncorrected

none

## Unread material

none

## Searches not found or unclear

none
