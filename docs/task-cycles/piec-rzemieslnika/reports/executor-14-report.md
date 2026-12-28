# Report: executor of slice 14 — the sword is made only at a burning furnace

**Status:** done

## Commits and files

- `418ec0b6` feat: :sparkles: make the sword only at a furnace that burns long enough (base `3cdfad09`)

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/sim/furnace.ts` | 16 | 0 |
| `src/browser/sim/landing.ts` | 4 | 1 |
| `src/browser/sim/program.ts` | 19 | 1 |
| `tests/sim/forge.test.mjs` (new) | 166 | 0 |
| `tests/sim/rule-faults.test.mjs` | 19 | 0 |

`rule-faults.ts` is unchanged: its sight of a threshold goes through `judgeProgram`, so a thing of
the furnace follows the new refusal; the new test in `rule-faults.test.mjs` holds that.

## Checks

Written first, before the code:

- `npm test -- tests/sim/forge.test.mjs` — exit 1, 5 of 7 failing on assertions (the two cases the
  section only holds, `madeHere` and the mage's reason, passed already).
- `npm test -- tests/sim/rule-faults.test.mjs` — exit 1, the new case alone failing on its assertion.

After the code, each exit 0:

- `npm test -- tests/sim/forge.test.mjs` (7 pass)
- `npm test -- tests/sim/rule-faults.test.mjs` (58 pass)
- `npm test -- tests/sim/craft-and-tend.test.mjs` (36 pass)
- `npm test -- tests/sim/made-here.test.mjs` (14 pass)
- `npm test -- tests/sim/order-making.test.mjs` (4 pass)
- `npm test -- tests/sim/sword.test.mjs`, `furnace-fire`, `furnace-tree`, `furnace-walk` (7, 10, 7, 4 pass)
- `npx eslint src/browser/sim tests/sim/forge.test.mjs tests/sim/rule-faults.test.mjs`
- `node tests/quality/eslint-size-rules.mjs` (0 over a threshold)
- `python -B .the-way/elements/common/foundation_check.py` — first run exit 1 (`forge.test.mjs:94: the
  quotation does not begin a sentence of D-994`); the quotation was extended to the start of its
  sentence; second run exit 0.

One call of `npm test` with two files named exited 2 (the script takes one file); it was run again
file by file. Not run: the full gate, left to the cycle.

## Own-work check

Requirement most at risk: "a work that ends in the very minute the furnace goes out is done", with
the minutes compared being those the action really lasts. The first test of `forge.test.mjs` starts
the sword with 40 minutes through `pickActivity`, steps it with `stepMinute` to its end and finds 40
minutes of action, the furnace at 0 and the sword in the backpack; with 39 it does not start. The same
with „Wprawne kucie” at 36 and 35. Passed.

## Walk through the running product

None: no map of the data holds a furnace yet, so nothing a player sees changes before the map comes;
the walk is left to slice 27.

## Choices

- At the end of the work only the tile is checked (`landing.ts`), not the fire: in the last minute the
  furnace is already out, so the fire is asked at the start alone. Rejected: no check at the end (the
  plan names `landing.ts`, and every other action there makes nothing where what it needs is gone);
  asking the embers to tell "just gone out" from "cold" (ties the landing to the embers' numbers).
  Cost if wrong: one line. No path of the game is known to reach it, since the character does not move
  during an action and a fight drops the action.
- `furnaceWorkRefusal` builds on `feedFurnaceRefusal`, which already gives „nie ma tu pieca” and „piec
  jest zimny”. Slice 15 („Przekuj”) can call it with its own minutes.
- The minutes are read with `skillsOn(skills, mapId)`, so a map that suppresses a skill suppresses its
  shortening in the refusal as in the action. No test holds this case: no map with a furnace
  suppresses a skill.

## Reach beyond the dispatch

- `foundations/decisions.md` D-994 whole and D-425: the order and the rule of the minutes, and the
  thresholds of size (`program.ts` grows; the size run is clean).
- `src/browser/sim/data/items.ts` (sword row, `workplace`), `data/furnace.ts`,
  `data/branches-of-furnace.ts`, `skills.ts` `actionMinutes`, `understanding.ts` `outsideReason`,
  `rule-faults.ts`: to find where the recipe names the furnace and who asks for the refusal.
- Tests read for their fixtures: `furnace-fire`, `furnace-tree`, `made-here`, `order-fixture.mjs`,
  `understanding-fixture.mjs`, `archetype-reason`.

## Working copies

`.runs/executor-14/` held only test logs; removed. No other copy.

## Other places that state what changed

Searched the files git lists, `.the-way` left out, for `piec zgaśnie`, `workplace` and
`furnaceWorkRefusal`. Found: D-380 (states the order as built), the `workplace` comment in
`data/items.ts` (holds), `sword.test.mjs` (holds). Nothing to change.

## Unread material

- `guidelines/coding.md`: lines 1-420 read; the linter examples after them not read.
- `guidelines/testing.md`: read whole, but only after the commit; the tests were compared with it then
  and needed no change.
- `task.md`: lines 30, 31 and 71 read, as named. `made-here.ts` read whole; of `run.ts` the pick and
  the landing.

## Searches not found or unclear

none
