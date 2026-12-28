# Fix report: the blocking finding of the review of slice 2

- **Status:** done
- **Commit:** 49b0885f "fix: :bug: load an action under way at the camp that the camp's lists do not hold"
- **Files (added / removed):** `src/browser/sim/saved-game.ts` 3+ lines of comment and check, `tests/sim/saved-game-camp.test.mjs`; together 20/5.

## Finding 1 (Important): the load refused an action under way that is off the camp's list

Fixed, way (a) as the orchestrator chose.

- `campAction` in `saved-game.ts` no longer asks `programTakesAction`; it keeps `action()`. The import is gone, and the comment says why the list is not compared (D-213).
- The test row "an action of no camp program" is gone from `REFUSED`. The new case "an action under way that no camp program may hold loads as it stands" holds `invariant: save-version` and the `decision: D-213` sentence.
- The new case run before the change of the code: `npm test -- tests/sim/saved-game-camp.test.mjs` exit 1 (10 passed, this one failed). After it: exit 0 (11 of 11).

**For the later slices:** the camp's work must bear an entry whose action under way no camp program may hold (any well-formed action, a combat one such as „Uderz” included), with no throw. This is no work of slice 2, which changes nothing in the camp.

## Checks

- `npm test -- tests/sim/<file>.test.mjs` exit 0: saved-game-camp (11), saved-game (89), carried-save (52), carried-fields (2).
- `npm run typecheck` exit 0; `foundation_check.py` 0 errors; ESLint and Prettier on the two files exit 0.
- Not run again: the other tests of the first report; the three version 35 tests of `saved-game-pieces` and `saved-game-spells` stay for slice 3. Not run: the full gate, `tests/quality`, `tests/browser`, Stryker.

## Other places that state what changed

Searched: `programTakesAction`, "action under way", "czynność w toku", "outside the closed list". No other place states that the load refuses such an action under way; the two guidelines already say the load compares nothing else with the data. Nothing else changed. Named: the plan's slice 2 text ("an action outside the closed list of a camp program") is in the cycle's record, which I do not change.

## Defects left uncorrected

none

## Working copies

`.runs/executor-2/` (logs and two edit scripts) under the worktree: removed.

## Unread material

none (the findings file and `change/fix.md` read whole).

## Searches not found or unclear

none
