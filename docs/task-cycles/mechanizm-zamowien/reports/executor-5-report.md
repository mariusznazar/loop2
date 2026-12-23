# Report: executor of slice 5

- **Status:** done

## Files and commits

Commit `f200aad6` (base `f78dae27`):

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/sim/made-here.ts` (new) | 75 | 0 |
| `src/browser/sim/landing.ts` | 29 | 6 |
| `src/browser/sim/run.ts` | 5 | 1 |
| `guidelines/coding-simulation-module.md` | 1 | 0 |
| `tests/sim/made-here.test.mjs` (new) | 210 | 0 |

`made-here.ts` exports `askedItems(map)`, `countMadeHere(character, counts, item)`, `countsAfterPiecesWent(counts, backpack)` and `madeOnOrder(backpackPieces, counts, item, asked)`. `finishUse(state, action, skills, asked)` has a new last argument, `Landing` holds `madeHereCounts`, and `minuteBeforePick` passes `askedItems(map)`.

## Checks

- Failing run first, on stubs: `npm test -- tests/sim/made-here.test.mjs`, exit 1; 6 cases failed at their assertions. The 3 cases that assert that nothing is marked passed on the stubs, as they must.
- After the code: `npm test -- tests/sim/made-here.test.mjs`, exit 0 (9 of 9).
- `npm test -- tests/sim/craft-and-tend.test.mjs`, exit 0 (36).
- `npm test -- tests/sim/mending.test.mjs`, exit 0 (24).
- `npm test -- tests/sim/flint.test.mjs`, exit 0 (22).
- `npm test -- tests/sim/simulation-inputs.test.mjs`, exit 0 (2).
- `npm test -- tests/sim/content-identifiers.test.mjs`, exit 0 (6).
- `npm test -- tests/quality/test_function_and_file_size.py`, exit 0.
- `python -B .the-way/elements/common/foundation_check.py`, exit 1. One error stands: `foundations/invariants.md:1551: craftsman-first-maps reads test and no test cites it`. The same single error, exit 1, on a worktree of the base `f78dae27`, so it is not this slice's. An earlier run also showed my own error (a `decision:` quotation of D-469 that did not begin a sentence); corrected before the commit.
- ESLint and `prettier --check` on the changed files, exit 0.
- Not run: the full gate, `progression` and a browser, as the handoff says.

## Own-work check

- Requirement: "the rule of the counts is applied once, where the end of an action lands, so that every action that takes the item obeys it".
- What it showed: the cords case as first written would not catch a rule that „Wyrzuć” skips, because the recipe of the club after it empties the backpack and lowers the count anyway. I added an assertion of the count right after „Wyrzuć”.
- With `landing.ts` broken for a moment (no rule on `drop`): `npm test -- tests/sim/made-here.test.mjs`, exit 1 (1 case failed). Restored: exit 0.
- A search of the simulation for places that take pieces out of the backpack found `landing.ts`, `mending.ts`, `program.ts` (`repaired`) and `pieces.ts` (`putOn`); all are reached through `finishUse`. Combat takes pocket items only, and the cord fits no slot.

## Walk in the running product

The slice alters no behaviour a user sees: no map of the data holds an order, so on every map of the game `askedItems` is empty, no piece gets the mark and the counts stay empty.

## Choices

- `madeOnOrder` lives in `made-here.ts` and not in the `craft` case of `landUse`: `landUse` stays short and the mark has one home. Rejected: written inline in `landing.ts`. Cost if wrong: low.
- The craft adds its one before `finishUse` applies the rule of the counts, not after it as the *Goal* words the order. The result is the same: `min(n + 1, left + 1) = min(n, left) + 1`, where `left` is what the backpack holds after the recipe. Rejected: a second application of the rule inside the craft, or a flag to add after it. Cost if wrong: none while a made item is put in the backpack as one piece.
- The test passes made-up map objects and does not use `tests/sim/laid-map.mjs`: the landing gets the map from its caller and looks none up, so nothing has to be laid on `MAPS`. Cost if wrong: none for the product.
- The maps of the test carry `streak: 100000`, since `solving.ts` does not yet read `madeHere` and a condition of `madeHere` alone would be met at once. A later slice (the one that solves an order) makes the pieces part of the condition; these cases stay unsolved by their streak.
- „Wyrzuć” of a kind kept piece by piece still takes the first piece, marked or not: D-474's order is slice 6 of the plan.

## Other places that state what changed

Searched over the files git tracks, `.the-way` left out, for `nothing\s+sets`, `sets\s+either`, `madeHereCounts` near "empty", `finishUse` and `made-here`. The hits are the code and the test of this slice, the new table row, and comments on `finishUse` in `run.ts` (the one above `sensedHere`) and at the head of `landing.ts`, which stay true. Nothing else to change. The *Verification* of D-136, D-469 and D-484 belongs to the plan's *Foundation entries*, outside my *Change*, and was not touched. No code was taken over.

## Reaches beyond the dispatch

- `docs/task-cycles/mechanizm-zamowien/plan.md`: searched for the slice headings and `Wyrzuć`, to see which slice owns D-474's order.
- `src/browser/sim/solving.ts`, `data/items.ts`, `data/maps.ts`, `data/gear.ts`, `tests/sim/laid-map.mjs`, `tests/sim/order-data.test.mjs` (head), `tests/quality/eslint-size-rules.mjs`: how a map's condition is read, the recipes the cases use, and the thresholds of size.

## Working copies

A worktree of the base at `.runs/executor-5/base` (for the foundation check), a throwaway edit script and logs in `.runs/` and `.runs/executor-5/`. All removed; `git worktree prune` run.

## Unread material

`src/browser/sim/run.ts`, a file I changed: I read lines 1-60 and 240-764, not 61-239.

## Searches not found or unclear

none
