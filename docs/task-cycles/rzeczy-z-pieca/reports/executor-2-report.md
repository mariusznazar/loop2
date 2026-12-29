# Report — executor of slice 2

**Status:** done

## Change and commit
Commit `264e2a9c` `feat: :sparkles: keep a map's resource away from its furnace` (not pushed).

- `src/browser/sim/data/map-defs.ts` +2 -0: `MapResourceDef.minFurnaceDistance?: number`.
- `src/browser/sim/layout.ts` +17 -7: a tile nearer the furnace takes its draw and gets none of the resource; the fallback picks among allowed tiles only; the draw-order comment says so.
- `tests/sim/furnace-distance.test.mjs` +84 -0: 3 tests on made-up maps.

## Checks
- Test first: `npm test -- tests/sim/furnace-distance.test.mjs` before the code: exit 1, on assertions (near tiles held ore).
- After: the same command: exit 0 (3 pass).
- `npm test -- tests/sim/layout.test.mjs`: exit 0 (11 pass).
- `npm test -- tests/sim/map-run-layout.test.mjs`: exit 0 (3 pass).
- `npm run typecheck`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- Not run: the full gate (CI runs it) and Stryker (the reviewer's run).

No invariant's test was added or changed.

## Own-work check
Requirement: every map of today, which gives no distance, draws the same tiles as before. Check: a probe transpiled `layout.ts` of the slice's base and compared `drawLayout` of base and new, tiles and entrance, on all 40 maps and seeds 0-500. Result: 20040 draws, 0 differ.

## Walk
The slice alters no behaviour a user sees: no map gives the distance yet.

## Choices
- Field name `minFurnaceDistance`, in tiles by `hexDistance`; a tile at exactly that distance is allowed (D-24 "nearer than which").
- On a map without a furnace the field does nothing. Rejected: refusing it as a data error. Cost if wrong: a distance written on such a map is silently ignored.
- A distance that leaves no allowed tile is not guarded: where the fallback is reached, the draw throws a TypeError. Rejected: placing nothing, which would hide a data error. Cost if wrong: an unclear message for a wrong map row.
- The type of a rung's resource row (`RungResourceRow`) is a partial of `MapResourceDef`, so a rung may give its own distance. Left so: it is one of the numbers that differ.

## Reaches beyond the dispatch
- `.the-way/elements/decisions/template.md`, the passage on `decision:` lines, by search, for the form of the line.

## Working copies
`.runs/executor-2/` held the probe (`same.mjs`, `base-layout.mjs`); removed. Check logs `.runs/executor-2-*.log` removed. The probe's method is in "Own-work check".

## Other places that state what changed
Searched (whole repository without `.the-way`): `drawLayout`, "distance of ore", "ore lies", "resource draws", "one draw picks the tile", "odległość rudy".

- Named only, outside my Change: `foundations/decisions.md:6240`, D-24 *Verification*: "No invariant and no test checks that ..., or the distance of ore from a furnace." This is now stale for the ore distance: `tests/sim/furnace-distance.test.mjs` holds that sentence with two `decision:` lines. The other parts of the sentence (attack frequency, the furnace with its tile) are not affected by this slice.
- `src/browser/sim/data/map-rows-furnace.ts:10` (the first furnace map has ore near its furnace): still true, unchanged.
- No code taken over.

## Unread material
`.runs/task-cycles/rzeczy-z-pieca/task.md` and the plan were not opened; their named passages stood word for word in the handoff. `foundations/part_map.md:37-54`, the D-22, D-24, D-993 entries, both invariants and the guidelines were read.

## Searches not found or unclear
none
