# Executor report — Slice 2

**Status:** done

## Commit and files
c56834c7a refactor: :recycle: work out the food a map keeps out of the chest from the data of the things (base 46358e34e)

Added/removed lines:
- guidelines/coding-content-data.md +1 -0 (outside *Change*: row of the new data file)
- src/browser/sim/data/map-food.ts +32 (new file, outside *Change*)
- src/browser/sim/data/maps.ts +4 -2 (outside *Change*)
- src/browser/sim/data/map-checks.ts +6 -1
- src/browser/sim/data/map-defs.ts +9 -2
- src/browser/sim/data/map-rows-cook.ts +1 -8
- src/browser/sim/data/map-rows-orders.ts +2 -1
- src/browser/sim/data/map-rows-ore.ts +2 -1
- tests/sim/fed-goal.test.mjs +1 (outside *Change*)
- tests/sim/fed-map.test.mjs +15 -1
- tests/sim/kept-out-items.test.mjs +40 -1
- tests/sim/order-data.test.mjs: in *Change*, not changed (nothing needed there)

## Checks
Tests written first, run on the code without the change:
- `npm test -- tests/sim/kept-out-items.test.mjs`: exit 1 (only the new case "a food added to the data ..." failed, on its assertion)
- `npm test -- tests/sim/fed-map.test.mjs`: exit 1 (the new refusal case, and the data case that now expects `foodFromChest: "none"`)
After the change, each `npm test -- <file>`, exit 0: tests/sim/kept-out-items (21), tests/sim/fed-map (7), tests/sim/fed-goal (8), tests/sim/order-data (11), tests/sim/data (93), tests/view/map-lines (27), tests/balance/dishes (11). kept-out-items and fed-map were run again after Prettier: exit 0.
- `npx eslint` on src/browser/sim/data and the three changed tests: exit 0
- `npx prettier --check`: two files reported, rewritten with `--write`
- `node tests/quality/eslint-size-rules.mjs`: 0 files over a threshold
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors, also after the commit
- Not run: the full suite (the cycle's run); tests/sim/import-cycles and tests/balance fingerprint tests (not named in *Checks*). By reading: map-food.ts imports items.js at run time and map-defs as types only, and neither imports maps.
- Free memory before the first test run: about 12 GB.

## Own-work check
Requirement most likely missed: the three maps show the same list in the same order. The cases of tests/sim/kept-out-items that compare `MAPS[id].keepsOut` with written lists (forestSaplings, slopeAlp, forestCrossroads) by deepEqual pass unchanged.

## Walk
The slice alters no behaviour a user sees: the composed lists of the three maps are identical.

## Choices
- The computation stands in a new file `data/map-food.ts`, not in maps.ts. Rejected: inside maps.ts, which by my count of non-blank, non-comment lines had 775 of the 800 of D-425; the function would bring it to about 797 and Slice 9 adds to the rule. No code was moved. Cost if wrong: one small file to fold back.
- `composeMaps` completes the list on whole-map rows only; a rung takes the composed list of its opener, and `RungRow` refuses the mark.
- "Every ingredient of a recipe of a food that is no dish" is taken literally, also under `dishesOnly`. No dish is such an ingredient today.
- The refusal keys on `solving.fedStreak`, which is the map that asks for the feeding of others.

## Adaptations (small mismatches)
- The plan's *Change* omits maps.ts, where the maps are composed; changed there.
- tests/sim/fed-goal.test.mjs composes a trial map that asks for those fed; the new refusal requires the mark in its fixture, so `foodFromChest: "none"` was added. No expectation changed.
- tests/sim/fed-map.test.mjs: the written-out data of Las — rozstaje gained `foodFromChest: "none"` (cause: the task's new mark).

## Other places that state what changed
Searched: `keepsOut`, `map-checks`, "whole-piece", "by hand" / "ręcznie" near `keepsOut` or food.
- Changed: comment of `carryIn` and of `keepsOut` in map-defs.ts; comment of `composeMaps` in maps.ts; comment of `checkFed`; the file table of guidelines/coding-content-data.md (outside *Change*).
- Changed outside *Change*, because the orchestrator sent me back: foundations/decisions.md, the *Verification* fields of D-1092 (line 11374) and D-1290 (line 11389). They no longer say that no test checks that the list comes from the data; D-1092 also drops the second fed map, which the refusal and the computation now cover, with the examples of the held parts. Both name as unchecked that a row names no food by hand, which no test would catch in full. The tests already carried their `decision:` lines, so no test changed.
- Repeats of code taken over: none.

## Reaches beyond the dispatch
- balance/fingerprint.mjs, parts around the maps' file: whether composing in code is compatible with the instrument (composed values are read from MAPS).
- tests/sim/fed-goal.test.mjs, tests/sim/laid-map.mjs, tests/quality/eslint-size-rules.mjs: fixtures the refusal or the size rule touches.

## Working copies
None. Test logs stood in .runs/executor-2/ (two of them first beside it, then moved in); the directory was removed.

## Unread material
Read in part: guidelines/coding.md (to the section on deferred kinds of code), guidelines/testing.md (the first part, to the permission table), the task and plan only as copied in the handoff. D-64, D-136, D-464, first-map-balance, content-identifiers and part_map `simulation` were not read in full (their output was cut off); nothing in the slice turned on them.

## Searches not found or unclear
none

## Return after the report
Second commit: 3b7b6b2ff docs(foundations): :memo: say what a test now holds of the food kept out of the chest (foundations/decisions.md +4 -4). `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
