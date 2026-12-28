PASS cc739032e7ff0f6fe97bdfaa5e93be44ca8f3f74

Review of the fix of the return step's blocking findings, range 98437be2..cc739032.

## Findings of the findings file

1. **D-994, lighting and feeding a campfire on the furnace's tile: fixed.** `tests/sim/furnace-fire.test.mjs:229` now makes the campfire there, lights it with the flint (60 minutes) and feeds it a stick (75 minutes: 60, less the 5 of the feeding, more the 20 of the stick), and asks that `lightCampfire` is not refused. In a copy of the build I refused `craftCampfire`, `lightCampfire`, `flintCampfire` and `feedCampfire` on that tile, one at a time. Each break failed this test alone (95 pass, 1 fail); without a break 96 of 96 passed.
2. **The two comments against D-998: fixed.** `tests/sim/data.test.mjs:843` and `:2561` now say that the two actions come with their tree, which agrees with D-998 and with the expected rows. A search of `tests`, `src`, `balance`, `guidelines` and `.claude` for the old words found none.

Findings 3 to 6 (Minor) remain, as allowed; they block nothing.

## New findings in the fix diff

- Critical: none. Important: none.
- Minor: `tests/sim/furnace-fire.test.mjs:240-243` puts `natureEnergy: 10` on the character, but the field belongs to the map run (`src/browser/sim/types.ts:541`, `run.ts:314`), so the line sets nothing and the check runs on the run's own starting energy. The check still fails when the lighting is refused at the furnace, so it holds what it is there for; the object `mage` can go, or the field can move to the run.
- The mage's lighting is held by its refusal alone and not carried out, as the fixer says. The three verbs of the sentence are each carried out, so this is enough.
- The assertions of D-58 in the same test are unchanged. No product code changed, so nothing was made to fit a test.

## Declined to judge

None.

## Checks

- `node --test` on `furnace-fire.test.mjs` and `data.test.mjs` with the existing build: 96/96, exit 0; with each of the four breaks: exit 1.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `npx prettier --check` on the two files: clean.
- `git rev-parse HEAD`: cc739032, tree clean.
- Not repeated by me: all of `tests/sim`. The fixer reports 3200 of 3200 to the end, so the one failure I saw in my own unfinished run did not recur. I never identified it; it remains unexplained, and the cycle's full run is the next check on it.
- Not run: the full gate, `tests/view`, `tests/balance` (no file of theirs changed).

## Reaches beyond the dispatch

`src/browser/sim/program.ts` (`lackingTool`), `types.ts` and `run.ts`, to see what the check of the mage's lighting reads.

## Working copies

`.runs/review-return/` held a copy of the build and of `tests/sim`; removed.

## Unread material

None.

## Searches not found or unclear

None.
