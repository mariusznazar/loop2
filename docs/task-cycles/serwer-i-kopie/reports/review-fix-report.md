PASS f6d51cf582f44769a60b38ef3d0a5152efa3417c

Review of the fix, range `bd4caae37eca345159bcba826e20adc3720b0763..f6d51cf582f44769a60b38ef3d0a5152efa3417c`, one commit. The commit changes three test files and D-157, and no product code.

## The findings of the file

| Finding | Verdict | Evidence |
|---|---|---|
| I-1 (Important) | fixed | The refused request now stands 30 minutes after the five, and one hour after the five the address must get exactly five again. With a refused request counted, the case fails; at the first review the same mutant passed. |
| M-1 | fixed | The account is confirmed for one resend, which gets 409, before the five. With that branch counting, the case fails. |
| M-2 | fixed | The case requires no new console line at the refused resend. With a `console.error` there, it fails. |
| M-3 | fixed | A new case walks the save before „Przywróć poprzedni zapis”: new game, its sentence, no fetch of the previous save, no save. With the restore let through after a refused save, it fails and the nine others pass. |
| M-4 | fixed | D-157 says that the sentence of a limit of D-105 also stands after a „Wyślij ponownie” that the limit of D-223 refuses. |
| M-5 | remains, accepted | Nothing was changed, and nothing had to be: the file is below the threshold and holds no defect. The next addition to `src/server/account-routes.ts` begins with a split. It blocks nothing. |

## What the fix itself changed

- **The new binding sentence of D-157** agrees with the code: the server answers `limited` at the refusal (`src/server/account-routes.ts`), and the view shows that outcome as „Za dużo wiadomości. Spróbuj ponownie za godzinę.” (`src/browser/view/email-status.ts:39`). It agrees with D-223, which says the same from its side and derives from D-157. The older sentence is unchanged, so the test lines that quote it stay true.
- **Other places that state it:** searched for "limit of D-105", "limits of D-105" and „Za dużo wiadomości” in the foundation, the guidelines, `src` and the skills. None contradicts the new sentence.
- **Tests:** no expectation was weakened. The five requests after the hour are now asked of the policy and not sent through the route, which checks the count more strictly; the route's own refusal is still walked above it. No code of the product was made for a test.

## Critical

None.

## Important

None.

## Minor

- **N-1. No test line names the new sentence of D-157.** `foundations/decisions.md:3579`. Its two halves are held apart: `tests/http.test.mjs` holds the answer `limited` above the limit of D-223, and `tests/view/menu-bar.test.mjs` and `tests/view/email-status.test.mjs` hold the sentence for `limited`. A `decision:` line on the server case would let a later reader find the link. New in the fix, within the task, blocks nothing.

## Declined to judge

Nothing set aside.

## Checks

Run in a worktree of the head with a copy of the built `dist/`, at most three processes; free memory before the set: 9.4 GB.

| Command | Result |
|---|---|
| `node --test --test-concurrency=3 tests/http.test.mjs tests/view/reset-unknown.test.mjs tests/view/previous-save.test.mjs` | exit 0, 133 of 133 |
| the two limit cases of `tests/http.test.mjs`, mutant of I-1 | exit 1, 1 of 2 fails, the case of I-1 |
| the same two cases, mutant of M-1 | exit 1, 1 of 2 fails, the case of „Wyślij ponownie” |
| the same two cases, mutant of M-2 | exit 1, 1 of 2 fails, the case of „Wyślij ponownie” |
| `tests/view/reset-unknown.test.mjs`, mutant of M-3 | exit 1, 1 of 10 fails, the new case |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `npx eslint` on the three changed test files | exit 0 |
| `npx prettier --check` on the same files | all formatted |

The I-1 to M-2 mutants are those of the first review. The M-3 mutant adds `&& control === "reset"` to the condition `save.kind !== "saved"` in `dist/browser/view/page-swap-acts.js`.

Not run: the whole gate, by the handoff. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- WAY-419 in `.the-way/foundations/decisions.md`, to grade N-1.
- `src/browser/view/email-status.ts`, one line, for the sentence of `limited`.

## Working copies

`.runs/review-fix/` held a detached worktree of the head with a copy of `dist/`, the run script and the outputs. The worktree was removed with `git worktree remove --force` and `git worktree prune`, then the directory. Nothing remains.

## Unread material

none

## Searches not found or unclear

none

## Reading of the decision index, completed

Range `80866e7caeca983353a15b8686414ff88d9f0a3f..f6d51cf582f44769a60b38ef3d0a5152efa3417c`. This section replaces the counts of decisions under *Unread material* in `review-whole-report.md`.

- **Listed in full by my index:** 89 decisions; 346 more by heading alone.
- **Whole index read:** yes. The part cut off before ran from D-528 on: D-528, D-529, D-530, D-536, D-660 and D-661.
- **Read whole:** 30 decisions.
  - 17 of the 89: D-10, D-102, D-103, D-105, D-111, D-114, D-137, D-155, D-157, D-209, D-211, D-222, D-223, D-228, D-230, D-402, D-425. They include every decision of the 89 that the change edits.
  - 13 of those listed by heading alone, opened because their question bears on the change: D-07, D-96, D-97, D-100, D-116, D-281, D-286, D-323, D-514, D-529, D-532, D-660, D-661.
- **Findings:** one Minor, none blocking. The verdict stays PASS.

**N-2 (Minor, within the task). The example of D-114 reads against the split.** `foundations/decisions.md`, D-114, *Verification*, *complies*: "keep SQL and connection ownership together". The change puts the SQL of the saved game in `src/server/saved-game-access.ts`, while the connection stays in `src/server/database.ts`. The binding sentences still hold: the two files make one class, `AccountDatabase`, which alone owns the connection, the schema and the transactions, and the task orders the split and keeps D-114. A later reviewer could still take the example as forbidding the second file. A few words in the example, naming the base class, would settle it.

The remaining decisions agree with the change. In particular, after an error nothing handled (D-323) a reset found to have happened still builds no game; the longer wait keeps the control disabled under its own name (D-514); a refused save before a logout lets the logout go on (D-97); and the new sentence stays readable and closable beside the tutorial (D-529).
