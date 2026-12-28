PASS db450362a2c7b8a753c5a626e3c142b6bb145d69

# Review of the fix of the findings of slice 4

Range `6f82141d..db450362` (one commit, `db450362`); HEAD confirmed. Counts: 0 blocking, 0 new Minor, 0 out of scope.

## Findings

### I-1. The strict load compares embers with a number of the balance data — fixed

- `src/browser/sim/saved-game.ts:1540`: the check is now `if (minutesLeft > 0 && emberMinutesLeft > 0) refuse();`. The import of `FURNACE` is gone. The JSDoc gives the reason (D-386).
- `guidelines/coding-saved-game.md`: the clause about the upper bound of the embers is removed; the clause "embers only in a furnace that does not burn", among the agreements of fields of one document, stays and matches the code.
- Probe `reports/review-4-probe.mjs` on the new head: 61 ember minutes load; a save with 60 loads after `emberMinutes` is retuned to 45 (before the fix `shape`). Its line `carried:` calls the reader directly, whatever the load answers, so it says nothing about the load.
- A second probe: embers beside a burning furnace, negative embers, negative minutes and half a minute of embers are still `shape`; `Number.MAX_SAFE_INTEGER` ember minutes and a burning furnace with no embers load.

## What the fix diff could break

Nothing found. `count()` still holds both numbers to whole numbers from zero up. An arbitrarily large number of embers is what D-386 asks the simulation to bear: the step of a game minute only counts it down (`world.ts`, `furnaceMinute`). No code or test exists for the sake of an input of a test. A search of the product for the removed rule (`FURNACE.emberMinutes`, "embers at most", "embers over", "no longer than a furnace", "minut żaru pieca") finds only `world.ts:53`, where the game sets the embers, which is unchanged behaviour. The plan's sentence of slice 27 no longer asks for a refusal of embers over their bound.

M-1 of the first review (the furnace's tile is compared with the map's data) was not in the findings file, stays as it was and blocks nothing.

## Declined to judge

- None.

## Checks

| Check | Result |
| --- | --- |
| `npm test -- tests/sim/carried-versions.test.mjs` (through the queue, builds the game) | exit 0, 51 pass |
| `node --test --test-concurrency=2` on `tests/sim/`: `furnace`, `saved-game`, `saved-game-pieces`, `saved-game-spells`, `carried-save` | exit 0, 191 pass |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0 |
| ESLint and `prettier --check` on `src/browser/sim/saved-game.ts` | exit 0 |
| `node tests/quality/eslint-size-rules.mjs` | exit 0, 0 over a threshold |
| The two probes | as above |

Not run: `tests/sim/carried-fields.test.mjs` — the changed lines are reached only on a map with a furnace, which no map of the data holds, and the probe set one only in memory. The full suite is the cycle's run.

## Reach beyond the dispatch

None beyond the plan's slice 27 sentence, searched to confirm the change of it.

## Working copies

`.runs/review-4/` (the two probes, two test logs): removed.

## Unread material

None.

## Searches not found or unclear

None.
