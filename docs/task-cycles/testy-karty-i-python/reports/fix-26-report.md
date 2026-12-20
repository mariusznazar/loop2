# Report of the fix of Slice 26

Status: done.

Count by reading: `accountBodyLimit` covers the nine POST routes of `src/server/account-routes.ts:451-463` (accounts, session, logout, emailConfirmation, confirmationMessage, passwordResetMessage, passwordReset, savedGameReset, browserFailure) and the four POST routes of `src/server/owner-routes.ts:126-133` (block, unblock, grantPreviousSave, revokePreviousSave): thirteen. The save route (PUT savedGame) has its own `savedGameLimit` (64 KiB).
Change: the comment at `src/server/account-routes.ts:63` now says thirteen and names the split. No other place states a count (search of `src/server` and `tests` for "small routes", "nine routes", "six small").

Checks: `tests/http.test.mjs` 97/97 pass; `tests/owner-routes.test.mjs` 13/13 pass; `tests/quality/test_quality_invariants.py` 8 OK; search for `The body limit of the six small routes` in `src/server` finds nothing.

**Defects left uncorrected**: none (the reviewer's Minor findings were not in scope).
**Unread material**: the reviewer's full report (not needed).
**Searches not found or unclear**: none.
Working copies: none made.
