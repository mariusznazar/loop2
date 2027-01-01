# Fix of the review of Slice 15

**Status:** done

## Finding

**I1 — fixed** in `tests/sim/saved-game-fixture.mjs` (commit `a3ac6e7eb`, +11 −11). In `DOCUMENT`, rules 17 and 18 of the program "Trzy czasowniki" now stand before rule 15, and `"stew"` stands before `"stone"` in `understanding.items`. No test was edited and no entry was added or removed; only the order changed.

Shown by: `tests/sim/carried-versions.test.mjs` passes whole (the case of the dish, the actions and the condition of those fed among them); in `tests/sim/saved-game.test.mjs` the case of the counts of blows passes. The reviewed head showed both failing (the review's run); I did not repeat that run.

## Checks

Run from the worktree's root, one file per `npm test -- tests/sim/<file>.test.mjs`, in one script through the shared queue (`heavy.py`, no wait). The whole batch ran from 05:05:49 to 05:16:30; no command ran longer than 15 minutes. At least 17 GB of memory was free before the start.

| File | Exit |
|---|---|
| `carried-versions` | 0 |
| `saved-game` | 1 (108 of 109; the one failure is the known one below) |
| `carried-fields-50` | 0 |
| `carried-fields-versions` | 0 |
| `carried-fields` | 0 |
| `saved-game-dish` | 0 |
| `saved-game-fed` | 0 |
| `saved-game-camp` | 0 |
| `saved-game-extracted-here` | 0 |
| `saved-game-fight` | 1 (one failure, the known one below) |
| `saved-game-functions` | 0 |
| `saved-game-made-here` | 0 |
| `saved-game-meal` | 0 |
| `enchanted-piece` | 0 |
| `furnace-walk` | 0 |
| `carried-version-groups` | 0 |
| `carried-fields-49` | 0 |
| `saved-game-journey` | 0 |
| `carried-journey` | 0 |

- `npx --no-install prettier --check tests/sim/saved-game-fixture.mjs`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`, after `git add`: exit 0, 0 errors.
- Not run: the other test files that import the fixture (the sweeps, the fields files of versions before 49, `carried-save`, `saved-game-pieces`, `saved-game-spells`), ESLint, typecheck, `npm test` whole. The review's run of 56 files was on the old order.

**Own-work check.** Requirement: the slice leaves failing only tests that name the current version by its number (and the case the handoff names). Check: the 19 files above. The two failures are `saved-game-fight`, "the document of the current version loads with the rounds of its fights" (`actual: 51, expected: 50`), and `saved-game`, "a document at the edges of what the gear admits loads" (the helper without the stew, M1 of the review).

## Defects left uncorrected

- `tests/sim/saved-game.test.mjs` near line 3775 (helper `withCatalogItems`, near line 62): the helper gives no `stew`, so the case fails. The plan gives it to Slice 16.
- `tests/sim/saved-game-fight.test.mjs:148`: asserts 50 as the current version. The plan gives it to Slice 21.

## Other places that state what changed

none — the fix changed the order of entries in the fixture, and no text states that order.

## Reaches beyond the dispatch

- `plan.md`, the section of Slice 15 (and, printed with it, the sections of Slices 16, 21 and 17 and the start of the coverage table): the handoff names the 17 test files of its *Checks* without listing them.
- `reports/review-slice-15-reorder.mjs`: to see the order the reviewer tried.
- `scripts/test.py`, its head: how to run one file.

## Working copies

`.runs/fix-slice-15/` held the run script and its logs only; removed.

## Unread material

`tests/sim/saved-game-fixture.mjs` was read at lines 1-900 of 3329 before the change; the two places changed lie there. The file I changed was therefore not read whole. Of `guidelines/testing.md` only lines 150-229 were read.

## Searches not found or unclear

none

## Choices

- Order: the rules 17 and 18 before rule 15 (the ids no longer rise along the list), as the review proposed. Rejected: editing the two tests, which would change assertions and files outside the fix. Cost if wrong: low, order of test data only.
