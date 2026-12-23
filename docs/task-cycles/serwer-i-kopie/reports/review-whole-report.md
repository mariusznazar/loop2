FAIL bd4caae37eca345159bcba826e20adc3720b0763

Range `80866e7caeca983353a15b8686414ff88d9f0a3f..bd4caae37eca345159bcba826e20adc3720b0763`, four commits, whole change. No spec, no plan, no slices.

The product code does what the task asks on every item I checked. One finding blocks, and it is in a test: a clause of the new limit is named as tested and is not.

## Critical

None.

## Important

### I-1. No test holds "a request that this limit refuses takes no place", though D-223 and the test say one does

- **Place:** `tests/http.test.mjs:3355-3405`, the case "one client address has five requests for a link in an hour, and the sixth gets the same answer with no work on the account"; `foundations/decisions.md`, D-223, *Verification* ("a refused request taking no place").
- **What is wrong:** the case lists "a refused request taking a place" among its faults, and its comment says that "the refused request of the same hour held no place". The refused request is made at the same clock time as the five admitted ones, and the clock then moves a full hour. All six leave the window together, whether or not the refused one was counted. The table case at `tests/http.test.mjs:3440` has the same shape.
- **Why it matters:** the clause is an item of the task (To do 4: "prośba odmówiona przez ten limit nie zajmuje miejsca") and a binding sentence of D-223. If it broke, each further try of a refused player would prolong the refusal, on a route where the player always reads the same answer and cannot see why no message comes. The gate would stay green and D-223 would go on saying a test holds it. The code is right today.
- **Evidence:** I added one line to the built `dist/server/account-policy.js`, `byAddress.messageRequests.push(now);` before the `return false;` of the limit. `node --test --test-concurrency=3 tests/http.test.mjs` then gave exit 0, 101 of 101. The probe `reports/review-whole-probe.mjs`, which puts 30 minutes between the five and the refused request, prints 5 on the reviewed code and 4 on that mutant.
- **What would close it:** move the clock between the fifth request and the refused one, by 30 minutes for example, and again to one hour after the first five, then require five admitted and the sixth refused.

Contradiction: yes — D-223, whose *Verification* names a test of this clause that the change does not hold

## Minor

### M-1. The case of „Wyślij ponownie” names a fault it cannot show

`tests/http.test.mjs:3408-3437` lists "a resend of a confirmed address counted" among its faults, but no account in it is confirmed. With `policy.admitMessageRequest(...)` added to the branch that answers 409 `email-already-confirmed`, the whole file still passes, 101 of 101. D-223 says that only a „Wyślij ponownie” of an unconfirmed address counts. Its *Verification* does not claim this part, so only the comment is untrue. Within the task.

### M-2. No test for the silence of the log at a refused „Wyślij ponownie”

D-223 says a refusal by this limit writes no line. The test holds that for a request for a link only. With a `console.error` line added to the refusal in the confirmation route, `tests/http.test.mjs` still passes, 101 of 101. The code writes no line there. Within the task.

### M-3. D-661 names two repeated acts, and the tests hold one

D-661 says that after the save before a repeated „Zacznij od nowa” or „Przywróć poprzedni zapis” the act is not carried out. `tests/view/reset-unknown.test.mjs` quotes the whole sentence and walks only the repeated reset. Both go through `holdPresentGame` in `src/browser/view/page-swap-acts.ts`, and the author walked the restore in a browser, so the risk is small. Within the task.

### M-4. D-157 still ties its sentence to D-105 alone

D-157 (`foundations/decisions.md:3575`) says „Za dużo wiadomości. Spróbuj ponownie za godzinę.” stands "above a limit of D-105". It now stands above the limit of D-223 too, as the task notes under D-157. D-222 got the added reference and D-157 did not. D-223 states the link from its side, so a reader who starts at D-157 misses one cause and is told nothing false about the sentence. Within the task.

### M-5. `src/server/account-routes.ts` stands close to the size limit

The author's report gives 792 of 800 counted lines; the file grew from 938 to 950 raw lines in this change. It is below the threshold, and the next addition has to begin with a split. The change adds only the two calls it needs. Within the task.

## Declined to judge

- `GET /main.js` with an unsatisfiable `Range` or a false `If-Match` answers 500 and writes a failure line: out of scope, since the error handler in `src/server/app.ts` that maps it is unchanged. The answer keeps `no-store`, as D-660 asks.
- A person who changes addresses inside one IPv6 prefix gets a new count for each: out of scope, since the task orders the same address path as the registration limit, and D-223 accepts an attack from many addresses.
- No invariant for the new limit: out of scope, since the task asks for a decision only, and `account-attempt-limits` and `account-message-limits` stay true.
- The acceptance of the owner-panel risk by the day advisor: out of scope, settled in Q6 and by the handoff.
- The public address behind Cloudflare: out of scope, left to the advisor by the handoff.

## What I checked against the task

- **1, log commands:** both `case` patterns match the crash line that `writeFailure("uncaught", …)` writes; `installLastResort` is given the same names. "is not appended" is gone.
- **2, 3, 5, 6, 7, 14, entries:** the numbers follow the task's arithmetic; the sentences of D-228, D-111, D-10 and D-137 say what the task gives. The `loopback-proxy` refusal stands in the startup test that now names D-111's sentence. Both environment facts agree with their sources: the curl output shows a TCP connection and nothing more, and the quote of the HTML Standard says "spans multiple windows".
- **4, limit:** same address path as registration, counted before any await, one answer for a request for a link, no work after a refusal, full table refused. No way around it found apart from the address change above, and no difference in status, headers or body that tells of an account.
- **8, 9, 15, skills:** the three mentions of looking for 03:17 in the log carry the UTC hours; the previous saves are named in both files; the copies in `.agents/skills/` are identical.
- **10:** sentence compared with the author's measurement only; not measured again.
- **11, reset:** I followed each path through `resetWhole`, `halt`, `reloadAfterConflict`, `loadGame` and `enter`. A retry after a failed load keeps the memory; another browser's save, an accepted save and a sign-out clear it. The sentence stands by the rule of D-286.
- **12, cache:** `/`, `/index.html`, `//index.html`, `/%69ndex.html`, `/./index.html`, `/?x=1` and HEAD `/` stay `no-store`, as do the 301 of a directory, the 404 and the API answers.
- **13, split:** the moved code is the same text; only `private` became `protected` for the connection and the transaction. The part moved changes on its own, as `### Splitting a file along its parts` asks.
- **Author's own-work check:** it fits item 12 and would catch it unmet. The weaker place was the limit's tests (I-1).
- **Author's walk:** agrees with the change, its cases follow from the task, and each unchecked case is named. No screenshot file is in the range.
- **Search for other places:** repeated for `no-store`, `385`, `database.ts`, "container connectivity", "when it passes", "five accounts", `03:17`, `D-223`. Only M-4 came out of the reading.
- **Reserved choices, code made for a test, changed invariant tests:** none. The test "no SQL outside database.ts" now allows the new file, which the split requires.

## Checks

| Command or method | Result |
|---|---|
| `node --test --test-concurrency=3 tests/http.test.mjs`, unchanged copy | exit 0, 101 of 101 |
| the same with a refused request counted | exit 0, 101 of 101: mutant survives (I-1) |
| the same with a confirmed resend counted | exit 0, 101 of 101: mutant survives (M-1) |
| the same with a log line at a refused resend | exit 0, 101 of 101: mutant survives (M-2) |
| `node reports/review-whole-probe.mjs`, reviewed build and mutant | exit 0 each; 5 and 4 |
| header probe through the fixture of `tests/http.test.mjs` | as in item 12 above |
| `node --test --test-concurrency=3 tests/view/reset-unknown.test.mjs tests/view/previous-save.test.mjs` | exit 0, 31 of 31 |
| `reset-unknown.test.mjs` with the kept outcome dropped at a new sign-in | exit 1, 1 of 9 fails, as it should |
| `reset-unknown.test.mjs` with the outcome never cleared by an accepted save | exit 1, 1 of 9 fails, as it should |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| `node tests/quality/eslint-size-rules.mjs` on the head | exit 0, 0 over a threshold |
| `python -B .the-way/task-cycle/change_file_sizes.py 80866e7c… bd4caae3` | run; `database.ts` 1011 to 856, `saved-game-access.ts` 170, `app.ts` of the view 606 to 636 |
| `npx eslint` and `npx prettier --check` on changed source and test files (not every one) | exit 0; all matched files formatted |
| the pinned commit of `.the-way` against its gitlink | equal, `49639a42…` |

Not run:

- The whole gate, by the handoff.
- The size test on the base: the head names nothing over a threshold, so the change pushed nothing over.
- A browser: no browser check of mine; the walk is judged from the author's report.
- `tests/startup.test.mjs`, `tests/transport.test.mjs`, `tests/account-backup.test.mjs`: read in the diff only.

No check command ran longer than 15 minutes.

## Reaches beyond the dispatch

- The rule files of the user's setup on git and on scripts, which a hook showed before the first such command.
- `src/server/transport.ts` and `src/server/log-line.ts`, for the address path and the crash line.

## Working copies

`.runs/review-whole/` held a detached worktree of the head (`head/`, with a copy of `dist/`), the mutation script, the outputs and the decision index. The worktree was removed with `git worktree remove --force` and `git worktree prune`, then the directory. Nothing remains. The probe is kept as `reports/review-whole-probe.mjs`.

## Unread material

Of the 89 decisions my index lists in full, 5 were read whole: D-155, D-223, D-286, D-660, D-661. Of the others the change edits (D-10, D-105, D-111, D-137, D-222, D-228, D-230, D-402) I read the binding sentences and every changed line, not the whole entry. D-102, D-103, D-157 and D-209 were read in their binding sentences. The end of the index, which lists by heading alone the decisions outside the chosen sections, was cut off at about D-528.

Guideline files not read whole:

- `guidelines/styleguide-browser-view.md`: searched only, for the notices, D-286 and „Zacznij od nowa”.
- `guidelines/testing.md`: read with long table rows cut, and not to its end.
- `guidelines/coding-browser-module.md`: its beginning and its end.
- `guidelines/coding-account-policy.md`: all but its middle, lines 45-59.
- `coding-browser-api-client.md`, `coding-mail-sending.md`, `coding-password-hashing.md` and `coding-session-store.md`: not opened, since the change touches no file of those kinds.

The glossary was searched by headings only. The invariants `account-attempt-limits`, `account-attempt-tracking` and `account-message-limits` were read whole; the other invariants of the parts were not. WAY-365 was read in its binding sentences.

## Searches not found or unclear

none
