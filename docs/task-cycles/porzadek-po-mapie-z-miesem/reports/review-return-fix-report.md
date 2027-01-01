PASS 61ae411d1857feacffcb10c179ddfa8af4af70a7

Range: `a6243cade..61ae411d1`, one commit, `tests/view/send-lines.test.mjs` alone. HEAD is the given head.

## Findings of the findings file

1. D-1331 loses its pair for "follows what the character can do", while the card's warning has no check of it: **fixed**. The new case at `tests/view/send-lines.test.mjs:257-275` swaps the predisposition "dressing" between the mage and the cook and asks `cannotMakeSentence`, the function the card reads its warning from (`src/browser/view/send-card.tsx:246`). It carries a verbatim line `decision: D-1331`. With the card's sentence naming the mage and the craftsman, as in the probe of the finding, this case fails; on the real code it passes. The *Verification* of D-1331, which names only "sending stays allowed" as unchecked, is now true.

## New findings in the fix

- Critical: none
- Important: none
- Minor: none

The case restores the shared data in `finally`, at the same place of the list. No product source changed, so no code was written to make a test pass, and no walk is due.

## Declined to judge

none. Minor finding 2 of the earlier review (where the `byDishEffect` rule stands) is not in the findings file and stays as it was; it blocks nothing.

## Checks

| Command | Result |
| --- | --- |
| `node --test` on `tests/view/send-lines`, `tests/sim/fed`, `tests/view/order-maker-warning` | 42 pass, 0 fail |
| `reports/review-return-probe.sh` (the same three with the card naming archetypes) | exit 1, 41 pass, 1 fails: the new case, as it should |
| `npx prettier --check` and `npx eslint` on `tests/view/send-lines.test.mjs` | clean, exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |

Not run: the full gate and the whole directories of tests (CI on the request), and the `sweep` comparison, which stays with the orchestrator. `dist/` was used as it stood, since no product source changed. No command ran longer than 15 minutes.

## Reaches beyond the dispatch

none

## Working copies

`.runs/review-return-fix/` (a copy of `dist`, `src`, `assets`, `tests`, no git worktree): removed.

## Unread material

none

## Searches not found or unclear

none
