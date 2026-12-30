# Fix report — udzwig, review of the whole change

**Status:** done

**Commit:** 88582d11c39ffc535f0a3249acfab73ca58d394f (from b9c62cf1a2c420191cb790f55123a7da457d6314), not pushed. `tests/sim/strong-back.test.mjs` +26 −0.

## Finding 1 (Minor): no test held the height at „Restart” after a death that took the ranks

Fixed by a new case in `tests/sim/strong-back.test.mjs`: two ranks, „Zabierz” 16 berries with „Czekaj na komplet”, a death with no use of the resurrection left, 15 berries in the chest; „Restart” starts a new map run with 15. It carries a `decision: D-200` line quoting the sentence that covers both halves. No product code changed; the code was already right.

## Checks

| Command | Exit | Note |
|---|---|---|
| `npm run build`; `node --test --test-concurrency=2 --test-name-pattern=took.the.ranks tests/sim/strong-back.test.mjs` | 0, 0 | new case passes |
| mutation with the condition of `game.ts` replaced by `false`, then `npm run build` | 1 | the build refused this form, so the test run beside it says nothing |
| mutation with the condition `(run.deathSettlement?.kind as string) === ""`, build, same test | 0, non-zero | the case fails as meant: „Restart” gives no `mapRunEnded` |
| `game.ts` restored, `npm run build` | 0 | no diff under `src/` |
| `node --test --test-concurrency=2 tests/sim/strong-back.test.mjs` (heavy queue) | 0 | 10 of 10 |
| `npx eslint tests/sim/strong-back.test.mjs` | 0 | |
| `npx prettier --check tests/sim/strong-back.test.mjs` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

**Not run:** other test files (only this one changed), `tests/quality`, the full `npm test` (CI). No walk: the fix of a review's findings repeats none.

## Working copies

`.runs/author/` (a copy of `game.ts` for the mutation) in the worktree: removed.

## Reaches beyond the dispatch

`tests/sim/death.test.mjs`, lines 81–97 and 470–540, to see how a death with no use of the resurrection is set up.

## Other places that state what changed

none

## Unread material

none

## Searches not found or unclear

none

## Defects left uncorrected

none

## Choices

The death is reached through `advanceMinutes` with a program of no rules and the resurrection marked spent by hand (rejected: a hand-made `deathSettlement`, which would skip the game's own loss of ranks). Cost if wrong: the case depends on a character with no rules dying within 10 000 minutes.

## Problems observed

none beyond the refused first form of the mutation, above.
