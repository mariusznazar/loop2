# Report: executor of slice 13

## Status

done

## Changes and commit

Commit `dcd946fc73493e7d6ff941aa92a54777c2ceb2ea` (branch `task/kolejne-mapy-kucharza-s13`): `test(view): :white_check_mark: list pemmican and the herb broth in the suggested dishes and in the picks of things`.

| File | Added | Removed |
| --- | --- | --- |
| `tests/view/action-suggestion.test.mjs` | 17 | 2 |
| `tests/view/program-editor.test.mjs` | 6 | 0 |
| `tests/view/thing-pick.test.mjs` | 2 | 0 |

- `action-suggestion`: `pemmican` and `herbBroth` in the two expected „Żywność” lists and in the loop of the dishes whose „Zapas” below N opens „Żywność”. The removed lines are the two one-line lists, now written over several lines.
- `program-editor`: „Pemikan” and „Polewka ziołowa” in the pick of the thing of „Zapas”, and with their prices in the two picks of the target of „Zjedz”.
- `thing-pick`: both names in the things of the kind „Jedzenie”.
- `tests/view/maps-who.test.mjs` is not changed: it passed 13 of 13 on the slice's base. Its counts of the maps of Las already read 25, and the two maps of the slice's Goal lie in Zbocze and Pustkowie, which none of its cases counts.

No assertion is weakened; every change adds expected entries.

## Checks

Each of the four commands of *Checks* was run before and after the change, one file at a time, after a wait for at least 5 GB of memory. `npm ci` ran first through the shared queue: exit 0.

| Command | Before (slice base) | After |
| --- | --- | --- |
| `npm test -- tests/view/program-editor.test.mjs` | exit 1, 2 cases failed (the greyed resources case; the pick of the target of „Zjedz”) | exit 0, 61 of 61 |
| `npm test -- tests/view/action-suggestion.test.mjs` | exit 1, 1 case failed („Zapas” writes the gathering) | exit 0, 15 of 15 |
| `npm test -- tests/view/thing-pick.test.mjs` | exit 1, 1 case failed (a click on the name of a kind) | exit 0, 12 of 12 |
| `npm test -- tests/view/maps-who.test.mjs` | exit 0 | exit 0, 13 of 13 |

- `npx prettier --write` and `npx eslint` on the three changed files: eslint exit 0.
- No test was written first: the failing cases were the ones Slices 5 and 7 left.
- No check ran longer than 15 minutes. No long measurement is left to the orchestrator.
- Not run: any other test file, the directory `tests/view`, the full suite, the foundation check (no `decision:` line and no foundation file changed).

## Own-work check

Requirement most likely not met: the Goal's sentence that a list of `tests/view` which Slices 5 and 7 broke and which stands in no slice belongs here too.

Check: a search of `tests/view` for the names and identifiers of the earlier dishes („Gulasz”, „stew”, `mushroomsWithBerries`, `mossBrew`, „wywar”), since a list of all dishes or of all things of „Jedzenie” holds them. Lists of that kind are in the three changed files and in `map-lines.test.mjs` (the list of things not taken onto a map), which the plan gives to another slice. `stew-dish.test.mjs` speaks of the stew alone. A search for counts of maps in all („{m} z {n}”) found them in `map-catalog`, `maps-screen`, `region-strips` (named by the plan) and `maps-who`. No further list was found. This is a result of reading: other files of `tests/view` were not run, so a failure of another kind there would not show.

## Walk

The slice alters no behaviour a user sees in the running product: it changes expected values of tests alone.

## Choices

- The order of the two new names follows the order of the items' data (after „Gulasz”), which the picks show; the task gives no order.
- The loop of `action-suggestion.test.mjs` over single dishes left out `stew` before this slice. It is still left out, since the first assertion of the file already holds „Zapas” below N of the stew. Adding it would cost one line.

## Reaches beyond the dispatch

- `plan.md`, searched only for names of `tests/view` files: to see which lists already stand in another slice.
- `src/browser/sim/data/item-rows-dishes.ts` (whole) and searches of `map-rows-cook.ts`: the names, the order of the two dishes and the regions of the two maps.
- `git log` and `git diff main...HEAD` over `tests/view`: why `maps-who` already passes.

## Working copies

`.runs/executor-13/` in the worktree `.runs/wt-13` held the edit script, the test runner script and the logs of the test runs; it is removed. No other worktree or clone was made.

## Other places that state what changed

none

## Unread material

none

## Searches not found or unclear

- The handoff's heading "Foundation entries of your Read, ranges as they stand now" has no entry under it; the slice's *Read* names none but the part map, so nothing was missing.
- The Goal asks for a list "which stands in no slice", up to ten files, while the method lets an executor run only the test files it names or changes, so such a list can be found by reading alone.
