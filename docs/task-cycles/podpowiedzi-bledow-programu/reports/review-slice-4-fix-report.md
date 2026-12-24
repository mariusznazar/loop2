FAIL 4135f18fecaa6a7d1a5cd8b03090bcb04046d6fd

# Review of the fix of slice 4, range 59e81cea..4135f18f

## Findings of the findings file

- **I1 — fixed.** With `run: null` a mark at 15 000 with its outing loads: `reports/review-slice-4-probe.mjs` gives "headquarters, run null, mark with outing -> loads" and "send + end, mark with outing -> loads". The new assertion on the headquarters document holds it.
- **I2 — fixed.** The probe gives "refused: shape" for an ended run with an outing of another map and of another character, and the run's own outing loads. With either comparison removed the crafted test fails, so both cases hold their check.
- **I3 — fixed.** The case clears `ruleFaults`; with the discovery check removed the crafted test fails again.
- **I4 — fixed.** The Prettier command of the invariant exits 0 on both files of the range; the other five files are untouched since they passed.

None is contested.

## Critical

None.

## Important

### F1. The fix leaves two refusals of the outing without a test (new, broken by the fix of I2)

- **Place:** `tests/sim/saved-game.test.mjs`, the crafted cases "an outing of a map the data lack" and "an outing of a character the team lacks"; the checks they stand for are in `outingOf`, `src/browser/sim/saved-game.ts:511-521`
- **What is wrong:** both cases use an ended run that still stands in the document. Since the fix, an outing of the map "nowhere" or of the character 9 is refused there because it differs from the run's, whatever the checks of the data and of the team do. It is the defect of I3 again, on two other checks.
- **Why it matters:** those two checks are now the only ones that act where `run` is null, the state after „Zakończ” that I1 opened. There a crafted map name or a character the team lacks would reach the later slices, which look the map up in the data. The slice's Goal names both refusals and asks for a failing refusal test for each, and the file is a trust boundary (`guidelines/testing.md`, "Trust boundaries": a direct refusal test).
- **Evidence:** `reports/review-slice-4-fix-mutations.mjs`: with `characters.has(character)` removed, and separately with `oneOf(read.map, MAPS)` replaced by the raw value, `saved-game.test.mjs` passes whole, exit 0. The first of these two mutations was killed on 59e81cea by the same test; the second was not run there. No other test file crafts an outing.
- **Fix:** make the two cases from the headquarters document (`run: null`, `countsProgram` set, a mark at 15 000), for example as two `assertRefused` calls beside the new assertion of I1. The product's code needs no change.

Contradiction: no

## Minor

- **F2.** `tests/sim/saved-game.test.mjs:629`: the name "… and one with a fault and no map run is refused as shape" is no longer true of the test, which now also asserts that a mark with no map run loads with its outing.

Counts: 1 blocking, 1 Minor, 0 out of scope. The Minor findings M1-M4 of the first review stay as they were and block nothing.

## Declined to judge

none

## Checks

| Check | Result |
|---|---|
| Prettier with the flags of the invariant's test, on `saved-game.ts` and `saved-game.test.mjs` | exit 0 |
| `npx eslint` on the same two files | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `node .runs/task-cycles/podpowiedzi-bledow-programu/reports/review-slice-4-probe.mjs` | exit 0, results above; the hostile values still refused as `shape`, none throwing |
| `node --test` on `saved-game.test.mjs`, unchanged copy (control of the mutations) | exit 0 |
| Five mutations of the built load, in copies | killed: discovery without a run, map not compared with the run, character not compared with the run; survived: the two of F1 |

`dist` was built after the last change of `saved-game.ts` (04:52:52 against 04:52:39) and holds the fix.

Not run: the build, the typecheck and the other seven files of the slice's batch; the fix report gives them as passing (212 of 212), unverified here. StrykerJS belongs to the review of the whole change, `npm test` to CI. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

none

## Working copies

`.runs/review-slice-4/` (six copies of `dist/browser/sim` and `tests/sim`, and the script). Removed; the script is kept beside this report and makes its copies there again when run.

## Unread material

none

## Searches not found or unclear

none
