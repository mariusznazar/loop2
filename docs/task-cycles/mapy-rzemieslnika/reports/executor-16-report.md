# Report: executor-16 (Slice 16 — The tests of the simulation hold the rungs)

**Status:** done

## Commits and files

- `5e1df159` test: hold the four order rungs in the tests of the simulation

| File | Added | Removed |
|---|---|---|
| `tests/sim/content-identifiers.test.mjs` | 4 | 0 |
| `tests/sim/data.test.mjs` | 25 | 3 |
| `tests/sim/former-names.test.mjs` | 4 | 0 |
| `tests/sim/map-run-tiles.test.mjs` | 25 | 0 |
| `tests/sim/order-data.test.mjs` | 23 | 10 |

What changed: the four rungs (`forestGlade2`, `slopeScree2`, `slopePass2`, `forestWolfTrail2`) stand in the lists of identifiers and names, regions, order of the maps, openers, rung names and completion texts, the list of rungs that holds "sentences of its own", the register of former identifiers, `MAP_RESOURCES` and `SOLVED_MAPS` (the four base order maps, which the sends to the rungs need). In `order-data.test.mjs` one list `ORDER_MAP_IDS` of eight maps serves the ingredients test, and `orderMaps()` checks that each named map is among the order maps of the data, so both tests of the mage read every rung; the floor of rungs read went from 17 to 21. No product code changed.

## Checks

On the slice base (before any edit):

- `npm test -- tests/sim/data.test.mjs` — exit 1 (3 failing: regions, order, openers)
- `npm test -- tests/sim/order-data.test.mjs` — exit 0
- `npm test -- tests/sim/content-identifiers.test.mjs` — exit 1 (invariant `content-identifiers`: "tripwire: every data entry is written out")
- `npm test -- tests/sim/former-names.test.mjs` — exit 1 (invariant `former-identifiers`: "the register, the data and the former names agree")
- `npm test -- tests/sim/map-run-tiles.test.mjs` — exit 1 (invariant `map-run-tiles`: "every game map of the data ... is written out in MAP_RESOURCES")

After the change:

- `npm test -- tests/sim/data.test.mjs` — exit 0 (76 pass)
- `npm test -- tests/sim/order-data.test.mjs` — exit 0 (11 pass)
- `npm test -- tests/sim/content-identifiers.test.mjs` — exit 0 (6 pass)
- `npm test -- tests/sim/former-names.test.mjs` — exit 0 (17 pass)
- `npm test -- tests/sim/map-run-tiles.test.mjs` — exit 0 (6 pass)
- `python -B .the-way/elements/common/foundation_check.py` — exit 0 (0 errors)
- `npx prettier --check` on the five files — exit 0
- `npx eslint` on the five files — exit 0

The full suite was not run (not the slice's, and not run on this computer). No check ran longer than 15 minutes. No measurement was run.

## Own-work check

Requirement most likely unmet: no sentence of a rung repeats its opener's (task item 2). Probe: in `src/browser/sim/data/map-rows-orders.ts`, give `slopePass2` the `goalText` of `slopePass` (`sed -i 's/"Cztery godziny na mrozie bez jednej zmiany programu i komplet ubrań z włókna zrobiony na miejscu\."/"Cztery godziny bez jednej zmiany programu i komplet ubrań z włókna zrobiony na miejscu."/'`), then `npm test -- tests/sim/data.test.mjs` — exit 1, 75 pass, 1 fail: `slopePass2 goalText`. Restored with `git checkout -- <file>`; the test then ran again — exit 0, which also rebuilt `dist` from the restored data.

## Walk

The change alters no behaviour a user sees: it changes tests only.

## Reaches beyond the dispatch

- `git show 36df5fc3` and `git show a9de6ca5` — to see which lists Slice 10 brought to the base maps and what Slice 14 left in the data; the handoff names them only as "the lists that Slice 10 brought".
- `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-simulation-module.md` and the five files were read whole.

## Working copies

No worktree or clone. Logs of the test runs stood in `.runs/executor-16/`; the directory was removed. The one temporary edit of `map-rows-orders.ts` (the probe above) was restored; `git status --short` is empty.

## Other places that state what changed

Searched (files outside `.the-way`, `.runs`, `dist`, `node_modules`, multiline) for `rungs >= `, `17\s+rungs`, `seventeen`, `siedemnaście`, `WHOLE_MATERIAL_MAPS`, `MAP_RESOURCES`, `four\s+order\s+maps`. Within my files each place is up to date. Named only, outside my *Change*; they state counts that the data of Slice 14 moved, not anything this slice altered, and by the count of the order of the data Las now holds 19 maps, not 17:

- `tests/view/catalog-lines.test.mjs:126` "seventeen maps of Las, eight of Zbocze and eight of Pustkowie"
- `tests/view/map-catalog.test.mjs:362` and `:379` "Las holds seventeen maps", "Las two of its seventeen known"
- `tests/view/maps-screen.test.mjs:87` "Las holds seventeen maps of the game's data, the rungs counted"
- `tests/view/region-strips.test.mjs:209` and `:1296` "three of seventeen of the bar", "seventeen of them"

Whether these tests fail or stand on made-up sets was not checked; they belong to the tests of the screens. Code taken over: none.

## Unread material

none

## Searches not found or unclear

- The *Goal* says "and so does the one that the mage does not solve an order"; two tests of `order-data.test.mjs` fit (no order is a thing the mage makes; a mage with ready pieces does not solve). Both read their maps from the data, so they covered the rungs already; the precondition that names each rung was put in the helper they share. Cost if wrong: none beyond one precondition read by both.

## Choices

- `orderMaps()` still walks every order map of the data and only checks that the eight named ones are among them; rejected: walking the named list alone, which would pass over an order map added later.
