# Slice 3 report

**Status:** done

## Commits and files
- `49da3e8c` feat: reset the camp by part and set what the camp leaves in the chest
  - `src/browser/sim/chest-leave.ts` (+33, new), `src/browser/sim/reset-scope.ts` (+9), `tests/sim/chest-leave.test.mjs` (+82, new), `tests/sim/reset-scope.test.mjs` (+54)
- `fc871607` test: carry version 35 of the saved game and name 36 as the current one
  - `tests/sim/carried-versions.test.mjs` (+25 -3), `tests/sim/saved-game-pieces.test.mjs` (+2 -2), `tests/sim/saved-game-spells.test.mjs` (+13 -3), `tests/sim/saved-game.test.mjs` (+12 -4)

## Checks
First runs, before the code (stub act, unchanged reset):
- `npm test -- tests/sim/chest-leave.test.mjs`: exit 1 (2 of 3 fail). The "very state" case passes on a stub. The expedition case failed on the first run only because it expected an empty chest where the game keeps `{berry: 0}`; its assertion was corrected to "0 berries". It holds behaviour the code already has, so it was never seen red for its own reason.
- `npm test -- tests/sim/reset-scope.test.mjs`: exit 1 (the new camp case fails at the reset of the chest).
- `npm test -- tests/sim/carried-versions.test.mjs`: exit 0. The case of `DOCUMENT_OF_35` passed at once, since slices 1 and 2 built the behaviour.

After the code, `npm test -- <file>`, each exit 0:
- chest-leave 3/3, reset-scope 10/10, carried-versions 50/50, saved-game-pieces 27/27, saved-game-spells 16/16, saved-game 89/89, saved-game-camp 11/11 (extra).

Other checks:
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors".
- `npm run typecheck`: exit 0.
- `npx eslint` on the two source files and three of the test files: exit 0. Prettier was run on the changed files.

Not run: the full gate (human's limit), `tests/quality`, Stryker (the reviewer's run). `saved-game-pieces` and `saved-game-spells` were not run before their edit; they asserted `SAVED_GAME_VERSION` 35 against a constant of 36, as the plan announced.

No check command ran over 15 minutes.

## Own-work check
The requirement most at risk was "the campfire burns on through every reset of a part", with each field emptied only by its own part. The permanent case ticks one field at a time. A one-off script ran the 29 combinations of the five fields that are not the whole game and compared `camp` with hand-written expectations: all 29 passed (exit 0).

## Walk
The slice alters no behaviour a user sees in the running product: no view file reads `camp` yet, and `setLeaveAtLeast` has no caller. No walk was made.

## Foundation entries, row 7 (D-1008)
No entry changed. One part that *Verification* calls unchecked is now held by a test: "That number binds the camp alone, and map runs and earning loops take from the chest without it" (`tests/sim/chest-leave.test.mjs`, the expedition case, with its `decision:` line). The first sentence, what work at the camp takes and leaves, is held by no case here; it belongs to the camp's work.

## Choices
- `setLeaveAtLeast` returns `GameResult` with no events, like `chest-discard.ts`. The other way was to return the bare state. The cost if wrong is a signature change before a view calls it.
- A reset leaves the camp's `current` and `stop` of characters that stay, under every scope, because the slice names no such change. So a reset of „Skrzynka” or „Programy” keeps an action under way. The cost if wrong is a few lines in `reset-scope.ts`.
- `reset-scope.test.mjs` got one new case rather than camp assertions inside the every-combination case.

## Other places that state what changed
Searched in `tests`, `src`, `guidelines`, `foundations/part_map.md` and `.claude` for "24 to 34", "30 to 34", "34 is the current", "current version 34/35", "SAVED_GAME_VERSION, 35" and "versions 24 to". Changed: the header of `carried-versions.test.mjs` and the comments in `saved-game.test.mjs` and `saved-game-spells.test.mjs`. No other place found that needed a change.

Named only, outside my *Change*: the table "Files of this kind" in `guidelines/coding-simulation-module.md` lists neither `chest-leave.ts` nor `camp-state.ts` (nor the existing `chest-discard.ts`). The foundation check passes without them.

No code was taken over from elsewhere.

## Reach beyond the dispatch
Read, to write the act and its tests: `tests/sim/reset-scope.test.mjs`, the start of `carried-versions.test.mjs`, parts of `saved-game-camp.test.mjs`, the `Camp` types, `src/browser/sim/camp-state.ts`, `carriedCamp` in `carried-save.ts`, `data/camp-programs.ts`, `trip.ts`, `pieces.ts` and `body.ts`.

## Working copies
`.runs/executor-3/` held two edit scripts, the 29-scope script and test logs; removed.

## Unread material
`tests/sim/saved-game.test.mjs` was read only in the two ranges named and by search.

## Searches not found or unclear
none
