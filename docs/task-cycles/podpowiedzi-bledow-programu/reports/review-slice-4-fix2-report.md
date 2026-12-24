PASS 508473b3bf0fddb9b918860800fa672c07421123

# Review of the fix of F1, range 4135f18f..508473b3

- **F1 — fixed.** The two cases now stand on the headquarters document (`run: null`, `countsProgram` set, a mark at 15 000), where nothing but the check of the data or of the team refuses them. In a copy of the built load:
  - with `characters.has(character)` removed, the test fails with "an outing of a character the team lacks, with no map run";
  - with `oneOf(read.map, MAPS)` replaced by the raw value, it fails with "an outing of a map the data lack, with no map run";
  - with the load unchanged, it passes.
- **Only tests touched:** yes. The one commit changes `tests/sim/saved-game.test.mjs` alone (25 lines added, 14 removed). The two crafted cases it removes are the masked ones, replaced by the new assertions, so no refusal lost its test.

Critical: none. Important: none. New Minor findings: none. F2 (the name of this test does not say that a mark with its outing loads) stays from the previous round and blocks nothing.

Counts: 0 blocking, 0 new Minor, 0 out of scope.

## Declined to judge

none

## Checks

| Check | Result |
|---|---|
| `node .runs/task-cycles/podpowiedzi-bledow-programu/reports/review-slice-4-fix2-mutations.mjs` (the changed test alone, by its name) | control exit 0; each of the two mutations exit 1, on the message of its own case |
| `node --test tests/sim/saved-game.test.mjs` | 85 pass, 0 fail, 2 min 12 s |
| Prettier with the flags of the invariant's test, on the file | exit 0 |
| `npx eslint tests/sim/saved-game.test.mjs` | exit 0 |

`dist` was built from the present `saved-game.ts`, which this commit leaves as it was. Not run: the other files of the batch, the build and the typecheck, since no product code changed; `npm test` belongs to CI.

## Reaches beyond the dispatch

none

## Working copies

`.runs/review-slice-4/`, with three copies of the built load and the tests. Removed; the script is kept beside this report and makes its copies there again when run.

## Unread material

none

## Searches not found or unclear

none
