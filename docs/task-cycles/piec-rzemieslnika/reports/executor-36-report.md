# Executor of slice 36 — one place for the refusal of a furnace on a map without one

**Status:** done

## Files and commits

- `tests/sim/saved-game.test.mjs`: +20 / -1
- `tests/sim/furnace.test.mjs`: +0 / -23
- Commit `caf00d7bfe6a686ecc3840092ec022eb043cb369` (base `a15fa97235d991f3ed720cae9fbe38c4b23d49a1`)

The test „a saved map run with a furnace on a map without one is refused” and its now unused imports are removed from `furnace.test.mjs`. In `saved-game.test.mjs`:

- the table `CRAFTED` gains „the furnace as 0” and „the furnace as an empty object” (map run of `DOCUMENT`);
- a new test under `// invariant: save-version` refuses a furnace object, `0` and `{}` in the map run of the earning loop of `HEADQUARTERS`.

## Checks

- `npm test -- tests/sim/saved-game.test.mjs`: exit 0, 92 of 92
- `npm test -- tests/sim/furnace.test.mjs`: exit 0, 7 of 7
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors
- `npx prettier --check` and `npx eslint` on both files: exit 0
- Invariant test seen failing: with `if (value !== null) refuse();` in `furnace()` of `src/browser/sim/saved-game.ts` replaced for a moment by `void value;`, `npm test -- tests/sim/saved-game.test.mjs` exited 1 (90 pass, 2 fail: the crafted-documents test and the new one). Restored with `git checkout --`; the passing run above followed. In each of the two, the run stopped at its first case (the furnace object), so `0` and `{}` were not each seen failing.
- Not run: the full gate (forbidden locally by the handoff).

## Own-work check

Requirement: every value and run that only the removed test held is still asserted. Check: compared the removed cross product (object, `0`, `{}`) x (map run of `DOCUMENT`, loop 1 of `HEADQUARTERS`) with the result. `DOCUMENT`: the object is held by the existing „a furnace on a map without one” (at q 1, r 1 instead of 0, 0), `0` and `{}` by the two new entries. `HEADQUARTERS`: all three values are in the new test.

## Walk

The change alters no behaviour a user sees: it changes two test files only.

## Choices

- `HEADQUARTERS` cases stand in a test of their own, not in `CRAFTED`, which changes `DOCUMENT` only. Rejected: a second document column in the table. Cost if wrong: a few lines to move.
- The object value is kept for `HEADQUARTERS` too, since the plan moves "the run of `HEADQUARTERS`".
- The comment above the `CRAFTED` furnace entries said "No map of the data places a furnace", which is false on this branch (`map-rows-furnace.ts` places one). Since the new entries stand under it, it now speaks of the maps of these documents.

## Other places that state what changed

Searched for the removed test's name and for the statements about maps with a furnace beside it (`git ls-files` without `.the-way`, `rg -U`). No other place names the removed test.

Named only, not changed: comments that say no map holds or places a furnace. They predate this slice and are false since the branch's row with a furnace; my change did not alter what they state.

- `tests/sim/saved-game.test.mjs:105-106` (in my *Change*)
- `tests/sim/furnace.test.mjs:2` (in my *Change*)
- outside my *Change*: `tests/sim/furnace-conditions.test.mjs:11`, `tests/sim/reforge.test.mjs:21`, `tests/sim/forge.test.mjs:24`, `tests/sim/furnace-fire.test.mjs:18`, `tests/sim/furnace-embers.test.mjs:17`, `tests/sim/furnace-discovery.test.mjs:3`, `tests/balance/trace.test.mjs:123`, `tests/view/furnace-status.test.mjs:2`, `tests/view/furnace-pick.test.mjs:3`

No repeated code was taken over.

## Reaches beyond the dispatch

- `furnace()` in `src/browser/sim/saved-game.ts` (lines 1518-1535), to see the invariant test fail.
- A search of `src/browser/sim/data` for `furnace`, to check the comment about maps.

## Working copies

None made. The directory `.runs/executor-36/` was not created. One temporary log, `.runs/executor-36-run.log`, stood directly under `.runs/` and was removed.

## Unread material

None of the dispatch's material. `tests/sim/saved-game.test.mjs` was read by ranges and search, not whole; the change is two table entries, a comment and one test.

## Searches not found or unclear

none
