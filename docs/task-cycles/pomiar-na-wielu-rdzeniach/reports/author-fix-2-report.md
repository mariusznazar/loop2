# Report of the fix 2 — task `pomiar-na-wielu-rdzeniach`

**Status:** `done`

## Commit (from the reviewed head `02c95a8c8130e5a49ca81a7661633791afee0add`)

- `4f548578` fix: the help of `--jobs` and the docstring of `threadPlan` give the default as the
  parallelism Node.js estimates for a program, with no claim that it is the logical processors.

## Files changed

| File | + | − |
|---|---|---|
| `balance/cli.mjs` | 2 | 2 |
| `balance/threads.mjs` | 1 | 1 |

## Finding 1 (Important) — fixed

- `balance/cli.mjs`, the help of `--jobs`, read "the parallelism Node.js estimates (the logical
  processors) less one". It now reads "the parallelism Node.js estimates for a program on the
  computer less one", the words of D-483's binding sentence, with the parenthesis dropped.
- `balance/threads.mjs`, the docstring of `threadPlan`, read "the parallelism Node.js estimates for it
  (its logical processors)". It now reads "the parallelism Node.js estimates for a program on it".
- Check: `node balance/cli.mjs help` prints the new wording.

## Checks run

| Command | Exit |
|---|---|
| `npm test -- tests/balance/threads.test.mjs` | 0 |
| `npm test -- tests/balance/cli.test.mjs` | 0 |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 |
| `npm test -- tests/invariants/test_balance_instrument_repeatability.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `npx eslint balance` and Prettier on the two files | 0 |

Not run, as the handoff binds: the full suite and any run on many threads.

## Other places that state what changed

I searched `balance/`, `tests/balance/` and both copies of the skill for "logical", with
`git grep -i`. Two places remain, both left as they are:

- `.claude/skills/loop2-balance/SKILL.md:335` and its copy say "(`os.availableParallelism()`, here
  its 20 logical processors)". This is qualified to this computer, as the finding allows.
- `:371` and its copy describe this computer's processor in "Timing".

The test's comments say "a parallelism of 20". Nothing else states the old wording.

## Defects left uncorrected

none

## Working copies

None made.

## Unread material

`reports/review-return-report.md`: I read only the findings file cut from it.

## Searches not found or unclear

none
