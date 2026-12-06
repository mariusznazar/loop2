# Report — fix of the findings of the review of Slice 6 (task cycle `sciany-drabiny`)

**Status:** done

**Note:** I-1 is fixed by one kept case in `tests/sim/trip.test.mjs`; it passes on the head's code and fails against the former line of `loop.ts`.

## Commits and files

- `d162ce56` test: the first map run of an earning loop takes in up to the height of the backpack the item worn on „Plecy” raises (D-64, trip-transfer). On `task/sciany-drabiny`, base `6c1e79cb`, head `d162ce5693b387d60c3093d62f7ce86f3f341724`, not pushed, worktree clean.
- `tests/sim/trip.test.mjs`: 22 lines added, 2 removed. No product code changed.

## Findings

### I-1. The start of an earning loop's map run packing up to the raised height is held by no kept test — fixed

- **How:** a new case, "the first map run of an earning loop takes in up to the height of the backpack the item worn on „Plecy” raises, and no more", between the send's case and the completion's. A character wearing `hideCarrier`, with a take list of 40 berries and a chest of 40, starts an earning loop on the solved map `forest` (`startLoop`). The case asserts that the first map run's backpack holds `15 + ITEMS.hideCarrier.carries.pieces` berries and nothing else, and that the chest keeps the rest. It is marked `invariant: trip-transfer` and quotes the two sentences of D-64 its neighbours quote. With it: the import of `startLoop`, the comment over the cases of the height (it now names the start of an earning loop) and the doc of the helper `carryingBerries` ("before any map run starts" in place of "before the send").
- **Check that shows it, and the invariant's test seen failing once:** line 83 of `src/browser/sim/loop.ts` was set back for a moment in the worktree to `character.traits.carryingCapacity,`, and restored with `git checkout -- src/browser/sim/loop.ts` before the commit.
  - former line: `npm test -- tests/sim/trip.test.mjs` exit 1, 26 of 27; the one failure is the new case, `berry: 15` where `berry: 20` is expected.
  - head's line, after the restore: the same command exit 0, 27 of 27.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/sim/trip.test.mjs` with the new case, head's code, before the mutation | 0 (27 of 27) |
| the same with the former line of `loop.ts` | 1 (26 of 27, as above) |
| the same after the restore, the test file staged | 0 (27 of 27) |
| `node node_modules/prettier/bin/prettier.cjs --check tests/sim/trip.test.mjs` | 0 |
| `node node_modules/eslint/bin/eslint.js tests/sim/trip.test.mjs` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1: the same 10 quotation errors left to other slices (D-468 twice, D-438, D-439, D-456, D-188 five times); none in `tests/sim/trip.test.mjs` |

Not run: the full gate and the other test files, by the handoff; no product code changed, so the other *Checks* of the slice were not run again. No check ran longer than 15 minutes.

## Own-work check

- **Requirement:** the finding asks that a regression of `src/browser/sim/loop.ts:83` be caught by a kept test (To do 1; trip-transfer, "At each map-run start").
- **Check:** the mutation of that very line, run against the new case.
- **Showed:** the case fails for the expected reason (15 berries packed in place of 20) and passes once the line is restored; the other 26 cases of the file pass in both runs, so only the new case holds this line there.

## Other places that state what changed

Changed, in `tests/sim/trip.test.mjs`: the comment over the cases of the height and the doc of `carryingBerries`. What my fix alters is which paths a kept test holds; no other place states that for the start of an earning loop by name. The broader sentences of *Verification* that call the raise held by no test stand under "Defects left uncorrected", since they were already so before this fix.

## Defects left uncorrected

- `foundations/decisions.md`, sentences of *Verification* that say no test holds what tests of this branch now hold in part: D-64 (about `:6903-6905`, the height raised by the item), D-187 (about `:9490-9491`, the same), D-439 (about `:13474-13476`, the same, which `tests/sim/judging.test.mjs` holds for the packing), D-455 (about `:13669`, the item's name), D-456 (about `:13690`, the slot „Plecy” and its item), D-479 (about `:8039-8040`, the making growing toolmaking), D-481 (about `:13853-13854`, in part: the data test holds that the item has no wear in its row), D-121 (about `:8233-8236`, the hide carrier brought by a beaten wolf).
- `src/browser/view/maps-screen.tsx:262` (used at `:333`): the card of a map previews „Wejdzie” by the carrying capacity, while the send packs by the height (left to Slice 21, as `reports/executor-6-report.md` gives).
- `src/browser/sim/saved-game.ts:127`: `SAVED_GAME_VERSION` is 18 though the shape changed in this slice (read as Slice 7's; not confirmed).

## Unread material

- `reports/review-6-findings.md`, `reports/fix-6-handoff.md`, `task-cycle/change/fix.md`: read whole. `reports/review-6-report.md`: not named, not read.
- `tests/sim/trip.test.mjs`: read whole before the change.
- `task-cycle/change/SKILL.md`, the guideline files and the foundation entries of `reports/executor-6-handoff.md`: read as executor of the slice, not read again; what that report lists as unread stays so.

## Searches not found or unclear

none

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| One case, worn only; no bare loop beside it | a second assertion for a character wearing nothing | none for this finding: the former line would be right for a bare character, so such an assertion catches nothing of it |
| The whole backpack compared, and the chest | the count of berries alone | a later change of what a loop's start puts in the backpack besides the take list would fail this case |

## Working copies

No copy of the repository was made. The mutation stood in the task's worktree for one run and was restored as above. `.runs/executor-6/` held the logs of the checks and the commit message; removed.
