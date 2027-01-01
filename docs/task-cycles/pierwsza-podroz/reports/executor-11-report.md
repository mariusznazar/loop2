# Report — slice 11 (executor)

- **Status:** done with concerns
- **Commits** (branch of the worktree `.runs/slice-11`, not pushed): `fdb20bee9` (feature and tests), `5b4f89862` (colour of each land held by a test, comment reflow), `b46482df5` (the repeat of `BESIDE` merged, on the orchestrator's word).
- **Concerns:** the journey drawing was not seen in a browser; one sentence of D-41 "Verification" and two sentences on the large window are now stale, outside *Change*.

## Files changed (from `55c95576e`)

| File | added/removed (lines touched) |
|---|---|
| `src/browser/journey-map.css` | 47 |
| `src/browser/view/map-card.tsx` | 25 |
| `src/browser/view/status-row.ts` | 8 |
| `src/browser/view/terrain-drawing.tsx` | 81 |
| `src/browser/view/terrain-picture.ts` | 280 |
| `src/browser/view/tile-list.ts` | 195 |
| `src/browser/view/tile-table.tsx` | 64 |
| `src/browser/view/trip-lines.ts` | 22 |
| `src/browser/view/world-area.tsx` | 13 |
| `tests/view/journey-terrain.test.mjs` | new, about 320 |

Total of `git diff --stat` after the first commit: 857 insertions, 180 deletions (the second commit changed the test and a comment after it).

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/journey-terrain.test.mjs` (final) | 0, 10 pass |
| the same, with the picture cache removed and one land rule of the stylesheet broken on purpose (on `fdb20bee9`, then restored) | 1, 2 fail: "draws anew only the tiles it changed", "takes the colour of its land" |
| `npm test -- tests/view/terrain-picture.test.mjs` | 0, 22 pass |
| `npm test -- tests/view/terrain-drawing-numbers.test.mjs` | 0, 3 pass |
| `npm test -- tests/view/tile-list.test.mjs` | 0, 15 pass |
| `npm test -- tests/view/map-window.test.mjs` | 0, 13 pass |
| `npm test -- tests/view/world-area.test.mjs` | 0, 20 pass |
| `npm test -- tests/sim/content-identifiers.test.mjs` | 0, 7 pass |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npm test -- tests/invariants/test_browser_view_framework.py` | 0 |
| `npm run typecheck` | 0 |
| `npx eslint` on the changed TypeScript and the new test; `npx prettier` on the changed files | 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 functions and files over a threshold |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |

Not run: `tests/quality` as a pack, the whole suite (CI's), a browser.

The new tests were written together with the code, not seen failing before it; the mutation run above is the evidence that the two least obvious ones catch their break.

## Own-work check

- **Requirement most likely unmet:** a journey of 1800 minutes keeps up at "2×" (500 ms a game minute).
- **Check:** a one-off probe on jsdom with 1800 revealed tiles (more than 1800 minutes are likely to reveal), `MapCard` and `TileTable` rendered together.
- **Result:** first render 1515 ms; a later minute that reveals nothing 92–171 ms; a minute with a reveal 91 ms; `terrainPicture` 52 ms first and 8 ms afterwards; `tileList` 3 ms. This is jsdom with development React and no layout or paint: it says nothing certain about a browser, and Slice 25 has to measure it there, with "Powiększ" open too.

## Walk and screenshot

The slice alters what a user will see on a journey and nothing on a map. By the plan the whole walk is left to Slice 25: the requirements of "To do 5" and the acceptance criterion on 1800 minutes. No screen of a journey draws these parts yet, so there is nothing to walk. Screenshot: unchecked, for that reason and because the handoff asks for no browser.

Points for Slice 25 to look at, none checked:
- the table at a page area of 360 px with six resource columns (a map has at most six too) and labels with negative numbers such as "(-12, -30)" in the 8ch column;
- the drawing of a young journey (7 tiles) stretched to the card's width in the phone layout and in "Powiększ";
- the legend in the narrow drawing card of the computer layout.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| Tile labels of a journey are offset column and row counted from the camp, so "(0, 0)" is the camp and numbers may be negative | Axial q, r: differs from how a map labels | One function (`placed`) |
| The table and the line have a column for every resource of the three lands, always | Only resources lying on a revealed tile: columns would appear as the journey goes | One function (`resourceOrder`) |
| The camp tile shows the one large campfire also when the character lit a campfire there; the table still gives that fire in words | A second, small icon beside the large one, against "one large icon" | One function (`campTile`) |
| The line of the marked tile stays under the drawing, after the legend (the mockup of question 2 shows no such line; task To do 4 keeps the screen as a map's) | Dropping the line on a journey | Two lines of `map-card.tsx` |
| A journey's drawing is placed around the camp, with `left`/`top` on `TerrainPicture`, so tiles do not move as the world grows | Shifting all to start at 0,0 as on a map: every tile redrawn at a reveal westward or northward | The viewBox and the caches |
| Tiles, pictures and table rows are kept between minutes (`WeakMap`s in `tile-list.ts` and `terrain-picture.ts`, `memo` on the drawn tile and the row) | Reckoning all each minute: ruled out by the slice's Goal | Added code; a stale tile if a new input of a tile is left out of `standingOn` |
| `memo` of the table row compares with `sameData`; cells are keyed by index | A comparator of its own | none to the player |

Adaptation: none of the plan's shape.

## Other places that state what changed

Searched: "resource of the map", "column per resource", "drawing ... journey", "colour a known tile", "between the heading and the line of a tile".

Changed: the header comments of `terrain-drawing.tsx`, `tile-table.tsx`, `map-card.tsx`, and the doc comments of `tile-list.ts` and `terrain-picture.ts`.

Only named, outside *Change*:
- `foundations/decisions.md:5499`, D-41 "Verification": "No invariant and no test checks the colour a known tile of a journey takes." It is no longer true: `tests/view/journey-terrain.test.mjs` checks it and carries the `decision:` line of D-41.
- `guidelines/styleguide-browser-view.md`, section "The screen of a map run", the rule on the window of the large map: the drawing takes all the room between the heading and the line of a tile. On a journey the legend stands between them too.
- `src/browser/run-screen.css`, comment over `.over-screen-middle.map-window`: the same sentence.

Repeat, merged after the orchestrator sent me back to it (`b46482df5`): the six steps from a hex to its neighbours, `BESIDE`, now stand once, exported from `src/browser/sim/journey-paths.ts`, and `src/browser/view/tile-list.ts` imports them.

- `src/browser/sim/journey-paths.ts`: **changed outside my Change** (the `export` of `BESIDE`).
- `src/browser/view/tile-list.ts`: inside my Change (the copy removed).

Checks after the merge, each exit 0: `npm test --` on `tests/sim/journey-paths.test.mjs`, `tests/view/journey-terrain.test.mjs`, `tile-list.test.mjs`, `terrain-picture.test.mjs`, `terrain-drawing-numbers.test.mjs`, `map-window.test.mjs`, `world-area.test.mjs`; `npm run typecheck`; `npx eslint` and `npx prettier --check` on the two files.

## Reaches beyond the dispatch

- `task.md` lines 1–100 and on into "Questions to settle" (more than the named ranges), for the context of To do 5.
- `plan.md`: searched for "Choices", journey words and the Goals of neighbouring slices, to see which parts of the world area belong to other slices.
- Mockups `pierwsza-podroz-2.png` and `pierwsza-podroz-6.png` in the folder the task names, for the look of the legend and the camp.
- `sim/outing.ts`, `journey-world.ts`, `journey-paths.ts`, `trip.ts`, `surroundings.ts`, `data/lands.ts`, `tests/sim/journey-fixture.mjs`: the interfaces the code uses.

## Left to other slices

`WorldArea` still hands a journey to the body row, the opponent and fed rows and `standingOf` of the scene, which this slice does not change (slices 12–14 by the plan). The tests here draw `WorldGoods`, `MapCard` and `TileTable`, not `WorldArea`, for a journey.

## Working copies

`.runs/slice-11/.runs/executor-11/` held edit scripts, the probe and logs; removed. No other copy.

## Unread material

- `guidelines/styleguide-browser-view.md` (about 150 000 characters): the roles table, the general rules up to the contrast, states, values and stylesheet rules, the rules on sideways scrolling, both layouts, section headings and "The screen of a map run"; the rest not read.
- `guidelines/coding.md`: lines 30–200 and 289–345; the rest not read.
- `guidelines/coding-browser-module.md`: the table of files and the rules up to the first example, in parts; examples not read.
- `guidelines/testing.md`: the first 120 lines; the rest not read.
- `guidelines/coding-simulation-module.md`: not named, not read.

## Searches not found or unclear

- The handoff and plan name `outing.ts` without its directory; it is `src/browser/sim/outing.ts`.
