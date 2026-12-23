# Findings of the review of the whole change (head bd4caae37eca345159bcba826e20adc3720b0763)

Report of the reviewer: reports/review-whole-report.md. The reviewer's words follow.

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
