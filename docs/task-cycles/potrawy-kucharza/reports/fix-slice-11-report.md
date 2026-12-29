# Fix report — slice 11, findings of the review

**Status:** `done`

## Findings

- **I1 (blocking): fixed.** `tests/sim/dish-condition.test.mjs` had four bad `decision:` quotations (lines 32, 71, 80, 88 at the head `8e66784b6`).
  - Line 32 (D-290): now quotes the whole sentence from „Ugotuj” ("„Ugotuj” and „Ugotuj garnek” stand in this order right after „Zjedz” in Żywność, and the condition „Działanie potrawy” right after „Miejsce wyposażenia” in Ciało.").
  - Line 71 (was D-1023, the words are in D-376): now cites D-376 "Every character has „Działanie potrawy”: 0 to 240 game minutes in steps of 1, 1 at first, on the minutes left to the working dish (D-1023), 0 where none works."
  - Line 80 (D-376, middle of a sentence): now quotes the sentence it sits in, "A condition that takes a number holds in one of two directions, „poniżej” below the number or „co najmniej” from the number up."
  - Line 88 (D-376, with an ellipsis): now quotes the whole sentence without „…".
- Only the four comment lines changed; no assertion changed.

## Why my earlier report said "0 errors"

The earlier foundation check run was made while `tests/sim/dish-condition.test.mjs` was still untracked; the check reads only the files git tracks, so it did not see the file. My report repeated that result as if it covered the file. I ran the check again after the file was committed and before the fix, and it printed the four errors (`fc-before-fix.txt`, exit 1). The method asks for a run after `git add` of every new file; I did not do that for this file before reporting.

## Checks after the fix (exit codes as printed)

- `python -B .the-way/elements/common/foundation_check.py`: exit 0, `0 errors` (`fc-after-fix.txt`). Before the fix, at `8e66784b6`: exit 1, `4 errors` (`fc-before-fix.txt`).
- `npx prettier --check tests/sim/dish-condition.test.mjs`: exit 0 ("All matched files use Prettier code style!").
- `npx eslint tests/sim/dish-condition.test.mjs`: exit 0.
- `node --test --test-concurrency=2 tests/sim/dish-condition.test.mjs`: exit 0, 6 pass, 0 fail.

Not rerun: the wider focused list and `tests/sim` run from the slice. The fix changes only comments, so their results from the slice stand; the wider list was not repeated.

## Commit

- `fb6428419` `fix: :bug: quote the decisions of the dish test from their whole sentences`, committed by path.

## Other places that state what changed

None: the change is four comment lines in one test file.

## Defects left uncorrected

None found in the fix's scope.

## Unread material

None.

## Searches not found or unclear

None.

## Working copies

None made by this fix. Logs are in `.runs/executor-11/` (ignored).
