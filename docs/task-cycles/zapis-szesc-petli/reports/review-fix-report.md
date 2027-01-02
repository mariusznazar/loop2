PASS 97fea38db10137459de1ed226c6bd59e1c47c05b

Range reviewed: `774fc2376..97fea38db`, the fix of the six findings of `review-whole-findings.md`.

## The findings of the findings file

1. **Fixed.** `diff -r .claude/skills .agents/skills` shows nothing, and `tests/agent_workflow/test_loop2_deploy_skill.py` passes.
2. **Fixed**, as its required outcome stood. The session check stands after the checks of the headers and before `express.json` (`src/server/transport.ts:97`, `src/server/saved-game-routes.ts:104-113`).
   - My probe of the first review, run again on the new build: 200, 500 and 1000 unfinished requests with no session are all answered, memory 84 to 111 MB (697 MB before the fix).
   - The new test holds it: in a copy with the session check moved behind the reading of the body it fails with "no answer while the body is unfinished"; with the built file put back it passes.
   - The remainder is larger than the fix report says; see "For the request to name" below.
3. **Fixed** in the part map and both copies of the deploy skill. **The part on D-109 is withdrawn.** Its third paragraph says what a visitor may report and that the route needs no session. It does not say that nothing else is reported, it names D-356 in its *Relations*, and D-356 states the second kind of report. Both kinds pass the same guards and the same limit, so no reader would act wrongly on it. I do not rest this on the author's reason that the correction would cost much.
4. **Fixed.** D-425 no longer calls `accountRoutes` the one function that registers the routes. The two exceptions, their files and the thresholds are as they were. A binding sentence changed, so a human has to see it at the merge, as the fix report says.
5. **Fixed**, all four places.
6. **Fixed.** The new paragraph of `guidelines/coding-browser-module.md` agrees with `app.ts`, `last-resort.ts` and `plain-save-fallback.ts`.

## Critical

none

## Important

none

## Minor

### 7. Two comments still name only the error no code handled

- **Place:** `src/server/account-routes.ts:350` and `src/server/log-line.ts:58`.
- **What is wrong:** both describe the browser's report as one "of a failure no code of the game handled (D-356)". D-356 now has a second kind. The fix report names them and leaves them as "the same reading as D-109", but they describe what is sent and grant nothing, like the sentence of the part map that the fix did change.
- **Why it matters:** little. The code beneath them takes any three words of the allowed form.

### 8. D-425 does not say that one part of its first paragraph is unchecked

- **Place:** `foundations/decisions.md`, D-425, *Verification*; `tests/quality/test_function_and_file_size.py:213`.
- **What is wrong:** the new *Verification* names two unchecked parts, so a reader takes the rest as held. The first paragraph also says that the limit on a function covers "the two root configuration files". The control tree of the test holds no file in the root, so the line `decision:` added there claims more than the case shows. The description that the fix removed did not claim the root files.
- **Why it matters:** the script takes its files from `eslint.config.mjs`, so they are measured today; only a later narrowing would pass unseen. The sentence is not one the fix altered, so this does not block.

### 9. The order comment says more of the second session check than it does

- **Place:** `src/server/saved-game-routes.ts:130-132`, "the session as it stands once the body has come".
- **What is wrong:** the session is loaded once, in `app.ts`, before the routes. The second check reads anew only whether the account exists and is blocked. A logout or an expiry while the body arrives is not seen there, and was not before the change.

## Out of scope

none

## For the request to name

The fix report names as remaining that a signed-in player can hold the server's memory, and adds that an account is needed and that the operator can block it. Measured, that barrier is low, and I did not say so in finding 2:

- `reports/review-fix-hold-one-account.mjs` registers one account over HTTP. The answer is 201 with a session, its address never confirmed.
- With that one session and 857 bytes sent for each request, memory of the server process: 86 MB at the start, 210 MB at 200 requests, 393 MB at 500, 704 MB at 1000. None is answered or refused. The container has 512 MB.
- The same with plain bodies of 64 KiB, the most before the change: 106, 135 and 177 MB.

So anyone who registers can still pass the container's limit with under 1 MB sent. My required outcome allowed the change to bound this or to name it as accepted, so it is no blocking finding. Accepting it is a choice for the human at the request, with these numbers and not with "an account is needed". A bound that would close it: a small number of unfinished saves for one account, the next one refused. What number, and what the page does with that refusal, is settled nowhere. Whether Cloudflare holds back a body that has not ended stays unverified, as in finding 2.

## Parts of the altered binding sentences

D-425, the sentence on the two exceptions: held by the control case of `tests/quality/test_function_and_file_size.py`, which I opened. It gives both exceptions over the threshold, a second function in the same file, and a function named `accountRoutes` in another file. "Adding an exception takes a human-accepted change" is named unchecked in *Verification*. No other binding sentence is altered and no invariant is taken away.

## Declined to judge

- A save with no session and a broken or too large body now gets 401 where it got 400 or 413 ("Choices" 2 of the fix report): this follows from the required outcome of finding 2, and the invariants `account-session-authorization` and `account-mutation-request-guards` stay true.

## Checks run

- `git rev-parse HEAD`: `97fea38db`; `git status --short`: clean before and after; `.the-way` at the pinned commit.
- `npm test -- <file>`, each exit 0: `tests/http.test.mjs` (105 pass), `tests/transport.test.mjs` (13), `tests/owner-routes.test.mjs` (13), `tests/agent_workflow/test_loop2_deploy_skill.py` (5), `tests/quality/test_function_and_file_size.py` (2), `tests/quality/test_guideline_tables.py` (2).
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors. `python -B .the-way/instruction-files/check_instructions.py`: 0 error, 0 warn.
- The new test against the moved session check: fails as it has to (finding 2).
- `node .runs/task-cycles/zapis-szesc-petli/reports/review-whole-hold-anonymous.mjs` and `node .runs/task-cycles/zapis-szesc-petli/reports/review-fix-hold-one-account.mjs`: the numbers above, on a local server only.

Not run: the whole set (CI runs it at the request); a real browser. One call of `npm test` with several files was refused by the script and repeated file by file.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-104, D-109, D-356 and D-425 whole, the first paragraphs of D-112; `foundations/invariants.md`: the invariants of the account routes and of the browser's report. They state the order and the reports the fix touches.
- `tests/quality/eslint-size-rules.mjs`, for the parts of D-425; `src/server/app.ts` and `src/server/account-routes.ts` (registration), for the session and the remainder of finding 2.

## Working copies

- `.runs/review-whole-2/`: a copy of `dist/`, `tests/`, `src/`, `balance/`, `scripts/` and `assets/` for the moved check, and logs. Removed.
- The probe stays in `reports/`. Two small working files that I had put directly under `.runs/` (`review2.log`, `mk.py`) were removed.

## Unread material

none

## Searches not found or unclear

none
