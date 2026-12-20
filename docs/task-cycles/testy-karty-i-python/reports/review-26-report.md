FAIL 53280645a01cf48c1b65249acc2c64e4d86e4a7d

# Review of Slice 26 — the checks of the account routes in one place

Range: b65a3d9e..53280645 (one commit, `src/server/account-routes.ts`, +77 / -81). `git rev-parse HEAD` in the reviewed worktree is 53280645a01cf48c1b65249acc2c64e4d86e4a7d, the head given. `.the-way` stands on fad4c659, the commit the gitlink records.

## Findings

### Important

1. **`src/server/account-routes.ts:63-65` — the comment gives the wrong count of routes the limit covers (task point 10 unmet).**
   The comment now reads "The body limit of the nine small routes and of the save route". `accountBodyLimit` is exported and covers thirteen routes today, not nine: the nine `POST` routes of the guard list in `accountRoutes` (`src/server/account-routes.ts:451-464`) and the four `POST` routes of the owner panel, which import it and pass it to `mutationGuards` (`src/server/owner-routes.ts:5` and `src/server/owner-routes.ts:126-134`: block, unblock, grant-previous-save, revoke-previous-save). Point 10 of the task (`.runs/task-cycles/testy-karty-i-python/task.md:39`) asks that this comment "mówi, ile tras dziś obejmuje" (say how many routes it covers today). The slice swapped one wrong count for another. A reader trusts the count when they add or move a route, and that is exactly the drift the point was meant to remove. The executor's report says it searched only `src/server` and the tests for the old names, and counted "the nine POSTs of the guard list". So it missed the importer in `src/server/owner-routes.ts`.
   Evidence: `rg -n accountBodyLimit src tests` finds `src/server/account-routes.ts:65`, `src/server/account-routes.ts:463`, `src/server/owner-routes.ts:5` and `src/server/owner-routes.ts:133`. Possible fix: "The body limit of the thirteen small routes — the nine here and the four `POST` routes of the owner panel — and of the save route, …", or the same with counts and names that are easy to keep up to date.
   Contradiction: no

### Minor

2. **`src/server/account-routes.ts:68-70` — the comment of `LinkMessageOutcome` says the password reset's sending "reads" the outcome.** `sendResetMessage` (`src/server/account-routes.ts:410-422`) awaits `sendLinkMessage(..., "reset")` and throws the value away. Its own comment says "the outcome is ignored". The new name does what point 10 asks, since the type serves both kinds of link message. Only the comment's verb is wrong. Better: "…as the confirmation routes report it; the reset's sending produces it too and ignores it."
3. **`src/server/account-routes.ts:107-109` — "as each such route has always answered" tells history.** The rule `### Comments` of `guidelines/coding.md` asks a comment to say why the code is as it is, not to tell the story of its changes. The reason is that the body is checked before the session, so a request with a field gets 400 whatever its session. That reason can be given without "always".

## Checked and found right

- **Same answers at the trust boundary (step-4 answer).** I built base b65a3d9e and head 53280645 in separate worktrees. Each had `.the-way` initialised at fad4c659, `npm ci` and `npm run build`. I ran the same 275 crafted requests against both. The seven session routes were each sent with five sessions: none, forged signature, signed but unknown id, a session of a blocked account, and a valid one. The three body routes and the save `PUT` also got 13 kinds of body each: `{}`, a field, `[]`, `null`, a zero-length body, malformed JSON, `text/plain`, no content type, JSON with charset, a 70 KiB body, a foreign Origin, a valid save and an invalid save. Logout with a bad body is among them. I recorded the status, content type, `Cache-Control`, the set or cleared cookie and the body for each. Account ids were replaced, since each run makes its own. Result: 0 of 275 differ. A field with no session still answers 400 `invalid-request` before 401 on reset, confirmation-message and logout (12 such requests per route). The save `PUT` still checks fields before the session. Logout with a bad body gives the same 400 `invalid-request` "Nieprawidłowe żądanie." as the hand-written refusal did. Probe and summary: `.runs/task-cycles/testy-karty-i-python/reports/review-26-probe/probe.mjs`, `.runs/task-cycles/testy-karty-i-python/reports/review-26-probe/compare.mjs`, `.runs/task-cycles/testy-karty-i-python/reports/review-26-probe/summary.txt`.
- `emptyBodyOnly` reads `Object.keys(request.body)`. The guards of `mutationGuards` (`src/server/transport.ts:93-100`) have already refused anything but a non-null, non-array object, so the middleware cannot throw where the inline check did not. It runs after the guards registered earlier on the same paths, in the same place as the inline check.
- `signedInAccount` answers 401 itself and returns null. Each of the seven callers returns at once on null. The "blocked" outcomes after a write still call `unauthenticated` directly, as before.
- D-425: `accountRoutes` shrank from 511 to 481 raw lines, the file from 927 to 923, and no exception was added. `tests/quality/test_function_and_file_size.py` passes.
- D-109, D-104 and the invariants account-session-authorization, account-mutation-request-guards and blocked-account-access: no route answers differently (probe above). The existing tests in `tests/http.test.mjs` refuse a field in the bodies of logout, reset and confirmation-message, so a later removal of `emptyBodyOnly` from any of the three would fail a test. No test was changed and none was added; adding none fits a change that keeps behaviour.
- Point 9's "w jednym miejscu, jak `ownerOnly`" is met: one middleware for the empty body, one function for the session. A function rather than a middleware for the session is justified, because the save `PUT` checks fields before the session.
- `registrationAndResetProblems` names what it serves (point 10). The old names remain only in `src/browser/**` and `tests/view/**`, which are another part and outside "of that file".
- No reserved choice, no test-shaped code, no screenshot.

## Declined to judge

- `ConfirmationMessage` in `src/browser/account-api.ts` and `registrationProblems` in `src/browser/view/account-rules.ts` keep their names: they belong to browser-view, and point 10 names the type and map "of that file".

## Checks run

From the worktree of the head, `.runs/review-26/head`:
- `npm test -- tests/http.test.mjs`: exit 0, 97 pass, 0 fail
- `npm test -- tests/owner-routes.test.mjs`: exit 0, 0 fail
- `npm test -- tests/transport.test.mjs`: exit 0, 0 fail
- `npm test -- tests/invariants/test_account_server_typecheck.py`: exit 0 (Ran 9, OK)
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0 (Ran 2, OK)
- `npm test -- tests/quality/test_quality_invariants.py`: exit 0 (Ran 8, OK)
- `git ls-files -z -- ':!.the-way' src/server | xargs -0 rg -nU 'The\s+body\s+limit\s+of\s+the\s+six\s+small\s+routes'`: no match. xargs exit 123 means rg exit 1, no match.
- The crafted-request comparison of base and head: `node probe.mjs base base.json`, `node probe.mjs head head.json`, `node compare.mjs base.json head.json summary.txt`. All exited 0, with 0 of 275 differing.
- Manual check of the number of routes that use `accountBodyLimit`: `rg -n accountBodyLimit src tests` found 4 lines in 2 files. This is the basis of finding 1.

The product's gate was not run, by the handoff (D-77). No check ran longer than 15 minutes; the longest took about 1 minute.

## Reaches beyond the dispatch

- `src/server/transport.ts:61-102` (`mutationGuards`): to know what `request.body` can be when `emptyBodyOnly` runs.
- `tests/http.test.mjs` (fixture, around lines 233-400, and the confirmation-message case, around lines 2400-2440): to build the probe the way the tests build the app, and to see which body refusals the tests already hold.
- `src/server/owner-routes.ts:120-134`: to count the routes of `accountBodyLimit` (finding 1).
- `git log -S"six small routes"`: to find where the old count came from.
- `.the-way/task-cycle/review/SKILL.md` was read whole, as the handoff names it.

## Working copies

`.runs/review-26/base` (worktree of b65a3d9e) and `.runs/review-26/head` (worktree of 53280645), each with `.the-way`, `node_modules` and `dist`, plus the probe's temporary databases and logs. All of them are removed: `git worktree remove --force` on both, `rm -rf .runs/review-26` and `git worktree prune`. What remains is the probe evidence I kept on purpose, in `.runs/task-cycles/testy-karty-i-python/reports/review-26-probe/` (`probe.mjs`, `compare.mjs`, `summary.txt`).

## Unread material

`.runs/task-cycles/testy-karty-i-python/task.md`: I read lines 36-40 and 68-76, the passages the dispatch names, and nothing else of it. The handoff's span `foundations/part_map.md:70-92` does not hold account-server: it falls on the end of that entry and on build-tools. I read the account-server entry whole, at `foundations/part_map.md:47-69`. The other spans (D-425, D-104, D-109 and the three invariants) I read whole at the lines given. All three guideline files I read whole: `guidelines/coding.md`, `guidelines/testing.md` and `guidelines/coding-http-application.md`.

## Searches not found or unclear

- The handoff gives `foundations/part_map.md:70-92` as the account-server entry. The entry stands at 47-69, so the span the handoff gives is out of date.
