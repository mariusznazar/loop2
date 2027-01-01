# Report: executor of slice 9

**Status:** done

**Commit:** a6ba9472c on `task/kolejne-mapy-kucharza-s9`, one commit, tests alone.

## Files changed (added / removed)

- `tests/sim/action-targets.test.mjs` 2 / 0 (not in *Change*; taken in by the Goal's sentence on further broken lists)
- `tests/sim/catalog-maps.test.mjs` 10 / 3
- `tests/sim/content-identifiers.test.mjs` 4 / 0
- `tests/sim/data.test.mjs` 38 / 7
- `tests/sim/fed-map.test.mjs` 5 / 3
- `tests/sim/former-names.test.mjs` 4 / 0
- `tests/sim/kept-out-items.test.mjs` 40 / 2
- `tests/sim/land-bounds.test.mjs` 2 / 0
- `tests/sim/map-run-tiles.test.mjs` 9 / 0

Of *Change*, `program-closed-lists.test.mjs` and `places.test.mjs` are unchanged: both pass on the base, and neither holds a list of maps or dishes that lacks the new ones.

## Checks

On the base (bfafbbdaf, before any edit), `node scripts/build.mjs`, then `node scripts/test-node-file.mjs <file>`, two at a time:

| File under `tests/sim/` | Base | After, `npm test -- <file>` |
| --- | --- | --- |
| `data.test.mjs` | exit 1, 7 cases | exit 0 |
| `content-identifiers.test.mjs` (invariant) | exit 1, the tripwire | exit 0 |
| `former-names.test.mjs` (invariant) | exit 1, the register | exit 0 |
| `map-run-tiles.test.mjs` (invariant) | exit 1, the tripwire | exit 0 |
| `kept-out-items.test.mjs` | exit 1, 3 cases | exit 0 |
| `land-bounds.test.mjs` | exit 0 | exit 0 |
| `catalog-maps.test.mjs` | exit 1, 1 case | exit 0 |
| `program-closed-lists.test.mjs` | exit 0 | exit 0 |
| `places.test.mjs` | exit 0 | exit 0 |
| `fed-map.test.mjs` | exit 1, 2 cases | exit 0 |
| `action-targets.test.mjs` | exit 1, 1 case („Nakarm”) | exit 0 |

- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `npx eslint` and `npx prettier --check` on the nine files: exit 0.
- No check ran longer than 15 minutes. Not run: the full suite, `tests/quality`, `tests/view`, as the handoff forbids or leaves to others.

To find further lists that Slices 5 and 7 broke, I chose by search the files of `tests/sim` that read all maps or things of the data, or name neighbouring maps and dishes, and ran each by its file name. The handoff's *Checks* do not name them; the Goal needs the measure. All exit 0 but `action-targets`, which is repaired: discovery, order-data, unusable-rules, map-card, ore-maps, furnace-map, furnace-maps-two, archetype-meeting, carcass-discovery, fed, feed, layout-kept, traits, drop, pieces, camp-cooking, catalog-loot-weapons, condition-contradictions, conditions, cooking-run, cooking-start, cooking-tree, dish-effect, dishes-data, extraction, free-places, furnace-long-slope, gear-state, hints, hut-and-wreck-maps, item-at-least, map-attackers, map-landscapes, mending, ore-mark, pieces-transfer, reforge, rule-faults-reference, rule-faults, rules, sword, trip, uprooted-map, waited-things, world, fed-program-kept, map-recipe, mushrooms-with-berries, layout. The other files of `tests/sim` were not run, those of the saved game among them, which later slices own.

## Own-work check

Requirement most likely unmet: the dishes let onto the wasteland, since no case of *Change* failed for it. I added „Pustkowie — rozbity wóz” to the lists of `kept-out-items`, then changed `foodFromChest: "dishesOnly"` to `"none"` in the built `dist/browser/sim/data/map-rows-cook.js` and ran `node scripts/test-node-file.mjs tests/sim/kept-out-items.test.mjs`: the case of that map failed. Restored, exit 0.

Walk: none. The change alters tests alone, so nothing a user sees.

## Changed expectations, each with its cause

- `data.test.mjs`, „Las — rozstaje … opens nothing”: now expects exactly `["slopeHut"]` among the maps it opens, and the title says so. Cause: D-1351. The old assertion was that no map is opened; the new one is an equality of the whole list.
- `fed-map.test.mjs`, the place: `slopeHut` after `forestCrossroads` in place of `forestGlade`. Cause: D-1351, quoted beside D-466.
- `fed-map.test.mjs`, the starts of every other map: „Las — rozstaje” is among the solved maps in both readings, so that the hut is open. The comparison is unchanged.
- `catalog-maps.test.mjs`: `slopeHut` is among the maps with mushrooms and herbs, and its resources are written out in order. Cause: To do, 1.
- `map-run-tiles.test.mjs`: `forestCrossroads` and `slopeHut` are added to the solved maps, which open the two new ones.

## Choices

- `data.test.mjs`, „each item stands under its one kind”, left without the two dishes: its comment says a thing added later is not listed there, and `stew` is not. Rejected: adding them; cost if wrong, a dish under another kind shows in no such case.
- `kept-out-items.test.mjs`: the case of the wasteland quotes the exception of D-1092 as `hut-and-wreck-maps.test.mjs` does. Rejected: leaving it to that file; the Goal names it for this slice.

## Reaches beyond the dispatch

- `src/browser/sim/data/lands.ts`, the land `wasteland`, for the bounds and the land of the wreck.
- `tests/sim/hut-and-wreck-maps.test.mjs`, passages, to see what Slice 7 already holds.

**Working copies:** scripts, logs and a backup of one built file stood in `.runs/wt-9/.runs/executor-9`; removed.

**Other places that state what changed:** searched outside `tests/sim` for „opens nothing”, „no map is opened”, „holds a mushroom” and the mushroom with the herb, with any whitespace between words: no place states the old thing of these maps. Named only, outside my *Change*:

- `foundations/decisions.md`, D-1351, *Verification*: „No invariant and no test checks any part of this decision” no longer holds; `data.test.mjs`, `fed-map.test.mjs` and, since Slice 7, `hut-and-wreck-maps.test.mjs` check its order and its openers.
- `foundations/decisions.md`, D-1092, *Verification*: „No invariant and no test checks … what „Pustkowie — rozbity wóz” lets in” no longer holds, for `kept-out-items.test.mjs` and, since Slice 7, `hut-and-wreck-maps.test.mjs`.

No code was taken over.

**Problems observed:** `data.test.mjs`, the table `ROWS` of revealing events, has no row for the recipe of `stew`. It stood so before this slice, and I left it.

**Unread material:** `tests/sim/data.test.mjs` and `tests/sim/action-targets.test.mjs` read by the passages my changes touch, not whole; the handoff gives this for the first only.

**Searches not found or unclear:** none
