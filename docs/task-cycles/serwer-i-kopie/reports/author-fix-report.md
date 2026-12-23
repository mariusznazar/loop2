# Fix of the findings of the review of the whole change, task serwer-i-kopie

**Status:** done.

Range: `bd4caae37eca345159bcba826e20adc3720b0763..f6d51cf582f44769a60b38ef3d0a5152efa3417c`, one commit, not pushed. No product code changed.

## Files (+added / -removed)

`foundations/decisions.md` 2/0, `tests/http.test.mjs` 24/6, `tests/view/reset-page.mjs` 1/0, `tests/view/reset-unknown.test.mjs` 15/0.

## Findings

| Finding | Outcome | How, and the check that shows it |
|---|---|---|
| I-1 (Important) | fixed | The route case asks the refused request 30 minutes after the five, then one hour after the five requires five admitted and a sixth refused. With the refused request counted in `dist/`, the probe prints 4 and the case fails. |
| M-1 | fixed | The case of „Wyślij ponownie” now resends once while the address is confirmed (409) before the five. With that branch counting, the case fails. |
| M-2 | fixed | The same case requires no new console line at the refused resend. With a `console.error` there, it fails. |
| M-3 | fixed | A case of its own for the save before „Przywróć poprzedni zapis”: new game, its sentence, no fetch of the previous save. With the restore let through after a refused save, it fails. The test client of `reset-page.mjs` gained `loadPreviousSavedGame`. |
| M-4 | fixed | D-157 gained one binding sentence in a paragraph of its own: "The sentence of a limit of D-105 also stands after a „Wyślij ponownie” that the limit of D-223 refuses." The existing sentence is left as it is, because about fifteen `decision:` lines of tests quote it. |
| M-5 | no change | A state to know, with no defect to fix: `account-routes.ts` is below the threshold, and the rule of size moves nothing ahead of it without an addition to make. This fix does not add to the file. |

## Checks

- `npm run build`: exit 0.
- `node --test --test-concurrency=3 tests/http.test.mjs tests/view/reset-unknown.test.mjs tests/view/previous-save.test.mjs`: 133 of 133, exit 0 (the exit code of `node`, read from the pipeline). Free memory before it: 8.8 GB.
- `npx eslint tests/http.test.mjs tests/view/reset-page.mjs tests/view/reset-unknown.test.mjs`: exit 0.
- `npx prettier --check` of the same three files: exit 0.
- `node tests/quality/eslint-size-rules.mjs`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings.

Failing runs, each with one mutant in `dist/` and `npm run build` after it:

- I-1, the refused request pushed into the count in `dist/server/account-policy.js`: `node .runs/task-cycles/serwer-i-kopie/reports/review-whole-probe.mjs` printed 4; `node --test --test-concurrency=3 --test-name-pattern="five requests for a link" tests/http.test.mjs`: exit 1, 0 of 1.
- M-1, `admitMessageRequest` in the `email-already-confirmed` branch of `dist/server/account-routes.js`: `node --test --test-concurrency=3 --test-name-pattern="five requests for a link|shares the limit of its client address" tests/http.test.mjs`: exit 1, 1 of 2 failed.
- M-2, `console.error` before the `limited` answer there: the same command: exit 1, 1 of 2 failed.
- M-3, `control === "reset"` added to the failed-save condition in `dist/browser/view/page-swap-acts.js`: `node --test --test-concurrency=3 --test-name-pattern="Przywróć poprzedni zapis” brings" tests/view/reset-unknown.test.mjs`: exit 1, 0 of 1.

Not run: the whole gate and the rest of the Node test set (this fix changes tests and one decision only). Nothing run on the server, no browser opened.

## Own-work check

The requirement most likely still unmet: I-1, that the new case really fails when a refused request takes a place. Shown by the mutant run above (exit 1) against the passing run on the built tree (exit 0).

## Reaches beyond the dispatch

`.the-way/task-cycle/change/fix.md`, which the method names for a fix.

**Other places that state what changed:** searched foundations, guidelines, the skills and `src` for "limit of D-105", "limits of D-105", "progiem D-105", "granicach D-105" and „Wyślij ponownie” beside D-105, because the fix altered D-157. D-222, D-223 and the two rows of `guidelines/testing.md` already name both limits; D-105 and D-161 speak of D-105's own limits and stay true; the comment at `src/server/account-routes.ts:676` names D-223. Nothing else changed. The fix added no repeated code beyond the shape of the neighbouring test cases.

**Defects left uncorrected:** none

**Unread material:** none of what this dispatch names; `review-whole-report.md` was not named as reading and was not read.

**Searches not found or unclear:** none

## Choices and the cost if wrong

- M-1: the confirmed resend is tested, not only struck from the comment's list of faults. Rejected: deleting the phrase, which would leave a binding clause of D-223 unheld. Cost if wrong: six more lines of test.
- M-4: a new sentence, not an edit of the quoted one. Rejected: rewording the sentence and every quote of it. Cost if wrong: D-157 says the limit in two places.

## Working copies

One temporary edit script, `fix.py.tmp`, stood at the root of the worktree and not in a directory under `.runs/` as the rule on working copies gives; it was removed after its run and never staged. The mutants were in the ignored `dist/`, rebuilt after each.
