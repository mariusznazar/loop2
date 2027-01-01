PASS b4e85b812898ffe7c20b376c18a078340dd4c846

Review of the return step, range 2e7396ff3..b4e85b812: one commit, one file, `tests/view/broth-and-pemmican.test.mjs` (+11 -2).

## Findings

- **Critical:** none
- **Important:** none
- **Minor:** none

## What was judged

- The changed test now moves, in turn, the base return of health and the percent of the broth in the data, and compares the explanation with what one played game minute gives. The expected numbers come from `stepMinute`, not from the function that the sentence uses, and the data are put back in `finally`.
- The gap the author names is real and is closed: with the view holding the percent 400 as its own number, the test of 2e7396ff3 passes and the test of the head fails (probe below).
- The test refuses no correct code: with the rule of the return rewritten to an equivalent form it passes.
- The test matches the quoted sentence of D-1027, whose text is unchanged, and the task's criterion that a change of the rule in one place changes both the game and the explanation, held by a test. No expectation was weakened.
- Foundation: the range changes no entry. D-376 (0 to 480), D-387, D-450, D-1023, D-1027 and D-1352 agree with the code and with the tests the author's report names. I opened `tests/sim/dish-condition.test.mjs`, `tests/view/program-editor.test.mjs` (the pick of conditions) and `tests/balance/meat-stock.test.mjs` (the suppressed dressing), and they hold the parts given for them, as read.
- Repeated search by „Działanie potrawy”, „0,2 na minutę” and `healthRegain` in `foundations`, `guidelines`, `src`, `tests`, `balance` and the skills: no place states the old range or a second rule of the return.
- Comments, format and lint of the changed file follow `guidelines/coding.md` and `guidelines/testing.md`.
- No reserved choice, no trust boundary, no change of an invariant test, no product code, no screenshot in the commits. The author's report does not say whether a walk through the running product was due; the range alters a test only, so no user sees a difference.

## Declined to judge

none

## Checks

- `node <compiler of the worktree> -p tsconfig.browser.json` in the working copy: exit 0.
- `node --test tests/view/broth-and-pemmican.test.mjs`, on the head and on deliberately broken compiled files, beside the same test file of 2e7396ff3:

| Code | Test of the head | Test of 2e7396ff3 |
| --- | --- | --- |
| head | 6 passed, exit 0 | 6 passed, exit 0 |
| view: `added = BALANCE.body.healthRegain * 4` | fails, exit 1 | passes, exit 0 |
| view: `added = 0.2` | fails, exit 1 | fails, exit 1 |
| view: the base rate held as 0.05 | fails, exit 1 | fails, exit 1 |
| rules: `base * (1 + haste / 100)`, equivalent | 6 passed, exit 0 | 6 passed, exit 0 |

  Each failure is the test „the explanation of health names the numbers a game minute gives, the dish's own apart”.
- `npx prettier --check` and `npx eslint` on the file: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `.the-way` stands on the pinned commit; `git rev-parse HEAD` is the head of the range.
- `node scripts/build.mjs` in the working copy: failed, because it looks for the compiler in the copy's own `node_modules`, which the copy did not have. The compiler was run directly instead; the test needs only its output.
- Not run: the whole test set (forbidden by the handoff; CI runs it on the request). The tests in `tests/sim`, `tests/balance` and `tests/view/program-editor.test.mjs` named above were read, not run, since the range does not touch them or their code.
- No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-376, D-387, D-450, D-1023, D-1027, D-1352, to compare the author's claims; the handoff named no entries.
- `src/browser/sim/body.ts`, `src/browser/view/body-row.ts`, `src/browser/sim/data/item-rows-dishes.ts`, passages: the rule and the sentence the test holds.

## Working copies

- `.runs/review-return/wt`, a worktree of b4e85b812, and the output files beside it in `.runs/review-return/`: removed, with `git worktree prune`.

## Unread material

- The decisions of the reaches above were read in part: D-1027 and D-1352 whole; D-376, D-450 without the ends of their longest lines; D-387, D-1023 only in the sentences on the broth. The handoff, the task, the author's report and both guideline files were read whole.

## Searches not found or unclear

none
