PASS 4e51316c4cc2d040d54ef7c00c042aba64983dff

# Review of the fix (32239d86..4e51316c)

## The findings of the findings file

| # | Grade | Verdict | Evidence |
|---|---|---|---|
| 1 | Important | **fixed** | All nine files stand in `tap.testFiles` of `stryker.config.json`. `test_mutation_test_selection.py` still exits 1, but names only `flint.test.mjs` and `mending.test.mjs`, which task 5 left out before this change began. |
| 2 | Minor | **fixed** | `guidelines/coding-saved-game.md` names the optional key `madeHere` and the bounds of `madeHereCounts`. Compared with `runPiece` and `madeHereCounts` of `saved-game.ts`: it agrees, and `madeHere` is the only optional key of the load. |
| 3 | Minor | **fixed** | The comment speaks of "that older version" and holds for 26 and 27. |
| 4 | Minor | **remains**, blocks nothing | Left on purpose: the finding asks for no fix, since the plan asks for the check. |
| 5 | Minor | **fixed** | The last test of `made-here-reset.test.mjs` uses `withLaidMap`; the same steps and the same assertion stand in it. |
| 6 | Minor | **fixed** | `src/browser/view/trip-warnings.tsx` draws the lines once. The markup is the same as before in the card, the header and the end-of-run window. |
| 7 | Minor | **fixed** | `tests/sim/order-fixture.mjs` holds `hatchets`, `KIT` and `laidRun`, loads no jsdom, and no file re-exports them. |
| 8 | Minor | **fixed** | The doubled space in D-187 is gone. |
| 9 | Minor | **fixed** | D-311, D-368 and D-515 say "the warnings of D-188" in their binding sentences and in *Verification*, and the test quotations of D-311 and D-515 follow. |
| 10 | Minor | **fixed** | The comment of `dropped` is shorter, evenly wrapped and gives the reason. It is true to the code. |

## New findings in the fix

Critical: none. Important: none.

### Minor

1. `foundations/decisions.md`, D-368, the sentence "The window scrolls in itself while its buttons — „Restart” with the warnings of D-188 (D-188)" — the entry is named twice in a row; the old reference in brackets stayed beside the new words. The meaning is right. (4e51316c.) Contradiction: no.

## What the fix could have broken

- **Tests:** no expectation was weakened and no case dropped. The counts of cases are the same as before the fix in every changed file (`made-here` 9, `made-here-kept` 12, `made-here-reset` 6, `order-run` 10, `entry-warnings` 16, `order-header` 4, `order-page` 7, `order-maker-warning` 7, `rule-editing` 21).
- **The third argument of `runWith` in `made-here.test.mjs`** changed its meaning, from fields of the character to what `laidRun` takes. The one call that gives it names `backpackPieces`, which both forms know, and the count of the piece given by hand still stands.
- **Other places that state what the fix altered:** "the warning of a cut trip plan" remains in the *Rejected* of D-311 and D-515, in the sample of the kitchen-sink page, and in tests of that one warning. Each is still true. D-329 names each sentence and needs no change.
- **Size:** `end-window.tsx` 309→301, `run-header.tsx` 282→274, `send-card.tsx` 425→422; `trip-warnings.tsx` new with 33 lines. No threshold of D-425 is crossed.

## Outside the task

The gate stays red on three failures of task 5, unchanged by the fix: `flint.test.mjs` and `mending.test.mjs` missing in `stryker.config.json`; `tests/sim/flint.test.mjs:32` importing from browser-view; `craftsman-first-maps` (`foundations/invariants.md:1551`) with no test that cites it.

## Declined to judge

None.

## Checks

One at a time, on the head 4e51316c.

| Check | Result |
|---|---|
| `npm test -- tests/quality/test_mutation_test_selection.py` | **exit 1**, `flint` and `mending` alone |
| `npm test -- tests/invariants/test_cross_part_imports.py` | **exit 1**, `flint.test.mjs:32` alone |
| `python -B .the-way/elements/common/foundation_check.py` | **exit 1**, `craftsman-first-maps` alone |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| `python -B .the-way/task-cycle/change_file_sizes.py 32239d86 4e51316c` | exit 0 |
| `npm test -- <file>`: `test_function_and_file_size`, `test_quality_invariants`, `test_browser_view_framework`, `test_simulation_type_check` | exit 0 each |
| `npm test -- <file>`, `tests/sim/`: `drop`, `made-here`, `made-here-kept`, `made-here-reset`, `order-run`, `carried-fields` | exit 0 each |
| `npm test -- <file>`, `tests/view/`: `entry-warnings`, `order-header`, `order-page`, `order-maker-warning`, `rule-editing`, `run-header`, `run-header-phone`, `map-page`, `end-window`, `send-card` | exit 0 each |

Not run:

- The full `npm test`: the limits of the handoff forbid it.
- StrykerJS: the only change in `src/browser/sim` is a comment, so there is no logic to alter, and no test was weakened.
- A browser: the drawn elements are the same.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

None.

## Working copies

None made. `.runs/fix-review` held test logs alone and was removed.

## Unread material

The decisions and guidelines of the review of the whole change were not read again. For this range I read the changed entries of D-187, D-311, D-368 and D-515 in the diff, not each entry whole.

## Searches not found or unclear

None.
