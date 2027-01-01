PASS 42e9505170998371ebd6cbd0a714ee77b24d24db

# Review of the second fix, `9a905815f..42e950517`

FI-1 is fixed, and the fix brings no new fault that I found.

## New findings in the fix diff

### Critical

none

### Important

none

### Minor

none

## The finding of the file

| Finding | Verdict | Evidence |
|---|---|---|
| FI-1, the step of a later moment | fixed | The test has a case for it. With the scroll taken from a later step in the built file, `tutorial-step.test.mjs` now fails, 1 test, the one meant for it. On `9a905815f` the same broken version passed |
| FI-1, "or leaves" | fixed | The words are gone from the question, the binding sentence and *Rejected* of D-1551, and from the head comment of `react-tutorial-step.tsx`. The test's `decision:` line quotes the new sentence |

*Verification* of D-1551 still says `none`; that is no fault now, since the test quotes the decision and holds both kinds of step.

The code still scrolls also where the row leaves, and its inner comment says so ("came or left"). That is more than D-1551 binds, it does not contradict it, and the finding allowed the code to stay. No test holds it. D-1472 and `tutorial-reach.ts` still say "comes or leaves", of the row and the place of the frame, and that stays true.

## Declined to judge

none

## Checks I ran

| Check | Result |
|---|---|
| `git rev-parse HEAD`, `git status --short` | `42e9505170998371ebd6cbd0a714ee77b24d24db`, clean before and after |
| `node --test --test-concurrency=2` on `tutorial-step`, `tutorial-step-place`, `tutorial-step-reach` in `tests/view/` | exit 0, 78 pass, 0 fail |
| The same on a copy, `tutorial-step` and `tutorial-step-place`, unchanged | exit 0, 55 pass |
| The same on the copy with the later step broken | exit 1, 54 pass, 1 fail, the test named for D-1551 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |

The tests ran on the `dist/` that stood in the worktree; I did not build it. Its `react-tutorial-step.js` carries the new comment of this head.

Not run: every other test, the instruction check, the build, as the dispatch limits this round. I have not seen the result of CI. The change was not looked at in a browser.

Checks longer than 15 minutes: none

## Reaches beyond the dispatch

none

## Working copies

`.runs/review-fix2/`, a copy of the head; removed.

## Unread material

none

## Searches not found or unclear

none
