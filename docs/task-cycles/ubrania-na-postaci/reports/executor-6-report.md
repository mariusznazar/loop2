# Executor report: slice 6, the drawings page shows the characters in a chosen outfit

**Status:** done with concerns

Concerns: (1) one sentence of the plan's *Goal* about `tests/view/drawings-motion.test.mjs` does not match the code; (2) the styleguide still names two choices on the page; (3) three existing test expectations changed because the requirement changed them. Details below.

## Commit and files

`a5aa19e4` on `task/ubrania-na-postaci`.

| File | Added | Removed |
|---|---|---|
| `src/browser/drawings/drawing-unit.ts` | 46 | 10 |
| `src/browser/drawings/drawings-list.ts` | 178 | 27 |
| `src/browser/drawings/drawings-page.tsx` | 52 | 18 |
| `src/browser/drawings/motion.ts` | 4 | 1 |
| `src/browser/drawings/movement-rows.ts` | 45 | 3 |
| `tests/view/drawings-list.test.mjs` | 118 | 5 |
| `tests/view/drawings-motion.test.mjs` | 17 | 0 |
| `tests/view/drawings-page.test.mjs` | 52 | 1 |
| `tests/view/drawings-unit.test.mjs` | 98 | 0 |

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/drawings-list.test.mjs`, new cases before the code | 1 (assertion failures; `outfitsOf` first failed as "not a function") |
| the same with an empty `outfitsOf` stub, then restored | 1 (assertion `[]` against the expected outfits) |
| `npm test -- tests/view/drawings-list.test.mjs` | 0 (32 of 32) |
| `npm test -- tests/view/drawings-page.test.mjs` | 0 (13 of 13) |
| `npm test -- tests/view/drawings-unit.test.mjs` | 0 (30 of 30) |
| `npm test -- tests/view/drawings-motion.test.mjs` | 0 (18 of 18) |
| `npm test -- tests/drawings-server.test.mjs` | 0 (6 of 6) |
| `npm test -- tests/sim/content-identifiers.test.mjs` | 0 (6 of 6) |
| `npm run typecheck` | 0 |
| `npx eslint src/browser/drawings tests/view/drawings-*.mjs` | 1 (an unused name in a new test), then 0 after the fix |
| `npx prettier --check` on the same files | 0 |
| `heavy.py -- python -B -m unittest tests.quality.test_function_and_file_size` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |

- The new cases of the page, unit and motion tests were written after the code, so no failing run of them was seen before it. Their first runs failed on faults of the tests themselves (a layer's picture is read by `file`, not `href`) and on the old map-list selector (page exit 1, unit exit 1; both 0 after the fix).
- A first try at `npx eslint -c tests/quality/eslint-size-rules.mjs <paths>` exited 2 ("no files matching"): that file is a script, not a configuration. The size test above is the check.
- Not run: the full gate (forbidden on this computer). Nothing ran longer than 15 minutes.

## Own-work check

Requirement judged most at risk: "All layers load with the page", with "an item added later appears by itself". Checks: the list test names every layer file a ready cell loads; the described-movement case names every parts file; the outfit test feeds made-up items and layers to `outfitsOf`. All pass. In the browser, switching the outfit redrew at once with no console error.

## Walk

The change alters what a user of `npm run drawings` sees. Checked on Windows 11 with headless `playwright-cli` 0.1.22, on the built page (`node scripts/drawings.mjs --build-only`) served by `serveDrawings` at `http://127.0.0.1:58931/rysunki/`, under reduced motion, at 1400 x 900. `npm run drawings` itself was not used, as it opens a window in the default browser.

| Case | By what | Verdict |
|---|---|---|
| A third choice "Ubranie" holds "ubranie startowe", "kaftan z włókna", "komplet: kaftan z włókna" and opens on the first | the page's DOM | pass |
| Choosing the coat redraws standing, running, dying, "Wędruj" and "Załóż" of both characters | pixels of each cell's 1x canvas | pass |
| The full outfit equals the coat alone (there is one item) | pixels | pass |
| Back to the starting clothes gives the same pixels as at the start | pixels | pass |
| The bend and the wolf ignore the choice | pixels | pass |
| Death stays grey in the coat; the coat is seen on described movements | screenshots | pass |
| The choices fit a 390 px wide window | screenshot, `scrollWidth - innerWidth = 0` | pass |
| Side observation | console errors | none |

Not checked: the movements in motion (frames were compared at rest; the frame clock is covered by the unit and motion tests); variant cells in the browser (covered by the list tests); other described movements than "Wędruj" and "Załóż" by pixels (some seen in screenshots). No screenshot was kept or published.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| Outfits offer the items that have layers (`ARCHETYPE_LAYERS[...].worn`) and fit a worn place; today that is the coat alone | every item of `ITEMS` that fits a worn place, which would offer options that look like the starting clothes | one filter in `outfitsOf` |
| Labels: "ubranie startowe", the item's name, "komplet: {name of the torso item}" under the list name "Ubranie" | other words | words only |
| `GAME_DRAWINGS.characters` takes standing, running and dying as columns from `SCENE_LAYER_SHEETS` and only the bend from `SCENE_MAGES` | reading the sheets from `SCENE_MAGES`, which decision 3 of the spec turns into columns | none seen |
| A character with no figure or no layers (only made-up test data) gets the gap "Brakuje: warstwy" | letting `dressOf` throw | two lines |
| A described-movement cell keeps loading the figure's own parts pictures (`mage-parts.png`) beside the layers, since the scene's set still holds them | loading the layers alone | one extra picture loaded until the figures name the body's parts picture |

## Adaptations and changed tests

- Plan against code: the *Goal* says `tests/view/drawings-motion.test.mjs` "no longer reads a standing, running or dying sheet from `SCENE_MAGES`", but that file reads nothing from `SCENE_MAGES`, here or before. I added one case for the new ready cells to it.
- `movement-rows.ts` holds `Wardrobe`, `wardrobeOf` and `layersOfWardrobe`, so that the list and the described movements share them.
- Changed expectations, cause in the requirement:
  - "two variants ... present drawing first": the present cell of running is a figure of layers, not the sheet `mage-run.png`.
  - "a movement added to the data ...": its loads now include the layers' parts pictures.
  - Both "every picture the scene loads is on the list" cases leave out the six standing, running and dying sheets: the page shows those motions from layers, while the scene's set in `src/browser/view/scene-pictures.ts` still holds the sheets. Once the scene no longer loads them, the `LAYERED_SHEETS` filter in `tests/view/drawings-list.test.mjs` excludes nothing and can go.
  - "the maps to choose from ...": it reads the first list of the page, since there are now two.
  - "the page lists the groups and rows ...": the made-up character now also gets a figure and layers.

## Reaches beyond the dispatch

- `.claude/skills/loop2-play/SKILL.md`, `scripts/drawings.mjs`: how the page is built and served, for the walk.
- `src/browser/view/scene-figure.ts`, `stage-things.ts`, `scene-sprite.ts`, `scene-pictures.ts`, `sim/data/scene.ts`, `gear.ts`, `items.ts` (the `fits` lines), `figures.ts`: shapes the page's code and tests use.
- `foundations/decisions.md` D-425: the thresholds of size.
- `clip-rows.ts` (`ClipData`), parts of `tests/view/drawings-list.test.mjs`.

## Working copies

`.runs/executor-6/` (edit scripts, logs, the server and walk scripts, screenshots) and `.runs/executor-6-edit-tests.py` (never written; the hook stopped that call): removed. The headless browser session `executor6` is closed and the server stopped.

## Other places that state what changed

Searched the tracked files outside `.the-way` and `assets/` for the page's choices ("wybór mapy", "przełącznik passy", "choice of the map", "map and the streak") and for "npm run drawings", "drawings page", "strona rysunków".

- Changed (in my *Change*): the header comment of `src/browser/drawings/drawings-page.tsx`.
- Only named, outside my *Change*: `guidelines/styleguide-browser-view.md`, section "The drawings page": the **Good** line (line 854) and the first bullet of the list of what the page shows (line 861) name the choice of the map and the switch of the streak, and not the choice of the outfit.
- The other hits state how the page is built, served or guarded, which did not change. The two `loop2-scene-art` skills are task item 8, not this slice.

No code was taken over: the two lists of the page now share `ListChoice`, and the variants' cells are split out of `cellsOf` as `variantCells`.

## Unread material

`spec.md` was read from line 80, which covers the named ranges 90-104 and 186-191. `task.md` was read whole. `tests/view/drawings-list.test.mjs` was read in parts (changed by search). Nothing else named was left unread.

## Searches not found or unclear

none
