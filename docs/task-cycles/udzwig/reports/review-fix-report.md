PASS 88582d11c39ffc535f0a3249acfab73ca58d394f

Review of the fix `b9c62cf1a2c420191cb790f55123a7da457d6314..88582d11c39ffc535f0a3249acfab73ca58d394f`: one commit, `tests/sim/strong-back.test.mjs` +26, no product code. New findings: Critical 0, Important 0, Minor 0.

## Findings of the findings file

1. **No test holds the height of the backpack at „Restart” after a death that took the ranks** (Minor) — **fixed.** The new case, `tests/sim/strong-back.test.mjs:220-242`, sends a character with two ranks and 16 berries, lets it die with no use of the resurrection left, settles the death through the game's own function and asks that „Restart” starts with the 15 berries the chest holds.
   - It fails when the behaviour breaks: with the condition of `teamAndHolderAtRestart` replaced by `false`, and with its literal replaced by an empty string, this case alone failed (9 of 10 passed each time). These are the two mutants that had survived.
   - The other half is held too: with the condition replaced by `true`, the older case of a restart from a pause alone failed.
   - The death is the game's own and not laid by hand, and the case checks first that it took the progress (`progressLost`), so it cannot pass on another kind of death. The expected 15 and 16 are written out and follow D-64 and D-200.

## What the fix itself broke

nothing found. The line `decision: D-200` quotes a sentence the decision holds, which the foundation check confirms, and the fix leaves no other place that states what it altered.

## Declined to judge

none

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD`; `git status --short` of the reviewed worktree | the given head; clean before and after |
| `tsc -p tsconfig.browser.json` into my own directory | exit 0 |
| `node --test --test-concurrency=2 tests/sim/strong-back.test.mjs` on that output | 10 of 10 |
| The same file with each of the three broken conditions above, in the compiled `game.js` of my copy | one failing case each, as described |
| `npx eslint` and `npx prettier --check` on the changed file | exit 0; clean |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |

**Not run:** the full `npm test`, by the handoff (CI runs it on the request); the mutation tool, which `guidelines/testing.md` keeps out of the review of a fix; other test files, since only this one changed.

**Checks over 15 minutes:** none.

## Reaches beyond the dispatch

`tests/sim/death.test.mjs:79-96`, to compare how a death with no use left is set up: the new case does it the same way.

## Working copies

`.runs/review-whole/`, with the compiled output and a copy of `tests/sim`: removed.

## Unread material

none

## Searches not found or unclear

none
