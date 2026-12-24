# Executor report, slice 25b (the drawings page shows every landscape in its light and weather)

**Status:** done

## Commits and files

`5569e32d` feat: show each landscape in its map's light and weather on the drawings page (base 22efad7e; not pushed).

- `src/browser/drawings/drawing-unit.ts`, `drawings-list.ts`, `drawings-page.tsx`
- `tests/view/drawings-unit.test.mjs`, `drawings-list.test.mjs`, `drawings-page.test.mjs`
- 6 files, +210 / -70. `drawing-rows.tsx` of the *Change* needed no edit.

## What the page does now

- `drawnMaps` takes the landscape from `mapLandscape` (`view/map-landscape.ts`, the host's unit) and carries the map's hour `{ time, weather }`.
- Each background cell carries its own map's hour; a variant carries that of the first map of the kind (for the forest, "Las").
- The unit opens a stage with `readLook(hour)` and reopens it where the landscape or the hour changes.
- Characters, creatures and things (described movements included) take the chosen map's weather at the clock's time; they are redrawn every frame only while that weather moves. Backgrounds and reduced motion keep weather time 0.

## Choices

- "The weather moves" is read from the look (`readLook(hour).moving !== null`), once for each hour. Rejected: a list of weather words in the unit, which would repeat `scene-look.ts`. Cost if wrong: small, one function.
- Listing what is due now happens inside the unit's `try`, so a look that cannot be read gives the page's sentence and not an uncaught error.
- `drawnMaps` casts the page's partial tables to `LandscapeTables`; it takes only maps whose kind and layout are present, as before. Rejected: widening the type in `map-landscape.ts` (outside the *Change*).
- With a moving weather every cell in sight is drawn anew each frame of the page. Frame time was not measured.

## Checks

| Command | Result |
|---|---|
| `npm test -- tests/view/drawings-unit.test.mjs`, tests written first | exit 1: 3 assertion failures (look of the stage, hour of the chosen map, moving weather) |
| `npm test -- tests/view/drawings-page.test.mjs`, tests written first | exit 1: 1 failure (the map's landscape and light) |
| `npm test -- tests/view/drawings-list.test.mjs`, test written first | exit 1: 1 failure (hour of each background) |
| `drawings-unit` / `drawings-page` / `drawings-list` / `drawings-motion` after the code | exit 0: 28 / 13 / 26 / 16 passed |
| `npx eslint src/browser/drawings tests/view/drawings-*.test.mjs` | exit 0 |
| `npm run typecheck` (through the shared queue) | exit 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` (through the queue) | exit 0 |
| `node scripts/drawings.mjs --build-only` | exit 0 |

An earlier red run of the unit and page tests failed for a wrong reason too (the stand-in `readLook` threw on a missing hour); the stand-ins were made tolerant and the red runs above are the second ones.

Not run: the full gate (CI on the request), the foundation check (no `decision:` line or foundation entry changed).

**Own-work check.** Requirement most likely missed: "the weather as under reduced motion" for backgrounds together with a moving weather under the figures. Checked by the unit test with a blizzard (figure weather times 0, 40, 80; background 0 only) and in the browser with a still prop.

## Walk through the running page

Windows 11, Chromium driven by Playwright CLI 0.1.22 with `--use-angle=d3d11 --enable-gpu --ignore-gpu-blocklist`, page built by `scripts/drawings.mjs --build-only` and served on 127.0.0.1 under `/rysunki/`, clock held by `page.clock`. Widths 1440 and 390 px. One browser, closed after each run (two runs); over 6 GB free at each start.

Card: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`. It was read from a WebGL 2 context of the canvas the game's stage code draws on, on this page (noted by wrapping `getContext`), not from the canvas of a map run in the game.

| Case | By what | Verdict |
|---|---|---|
| All twelve kinds with a cell for each map | headings and labels of the page, each cell scrolled into sight and read | passed: 12 kinds, 29 maps, 32 cells with the 3 variants, none blank |
| Three forest variants beside the present forest, same light | screenshots `forest-0..3.png` | passed |
| Character on a map of night | `mage-slopeRidge3.png` (also den2, packGround3) | passed |
| Character on a map of blizzard | `mage-slopeRidge2.png` (also clearcut2) | passed |
| Character on a map of heat | `mage-deadZone.png` | passed |
| Weather moves under a still thing, not on a clear map | pixels of the stick 700 ms apart | passed: moves on ridge3, deadZone, ravine; still on packGround3 (clear) |
| Reduced motion holds the figure still | pixels 700 ms apart | passed on the six maps tried |
| Wolf on snow by night at phone width | `wolf-phone-forestPack3.png`, `wolf-phone-slopeRidge3.png` | passed: the wolf stands out; no light changed |
| Side observation | console | one "Failed to load resource: 404" in the first run; the address was not captured (guess: the favicon). No `drawings-not-drawn` line, no sentence in place of the drawings |

Not checked: the streak switch in the browser (held by the page test and by slice 25a), frame rate with a moving weather, a browser other than Chromium.

Pictures: `reports/executor-25b-shots/` (with `look.js`, the script of the first run; its server address is dead). Not published to the screenshots repository.

## Other places that state what changed

Searched the repository for "drawings page" / "strona rysunków" in its forms, "clear noon" and `drawnMaps`. Nothing found states the old behaviour as holding. Only named, outside the *Change*: `guidelines/styleguide-browser-view.md`, section "The drawings page", says the rows follow the chosen map but says nothing of its light and weather (point 20 of the task asks for that in the styleguide).

## Reaches beyond the dispatch

`scene-look.ts`, `scene-host.ts`, `stage.ts`, `shownAtRest` in `scene-timeline.ts`, `map-defs.ts`, `maps.ts`, `motion.ts`, `drawings.tsx`, `scripts/drawings.mjs`, `scene-surroundings-fixture.mjs` (how the look, the weather time and the page are made and served); `guidelines/styleguide-browser-view.md` (required for `browser-view`); `ui_check.md`, `walkthrough.md`, `slice.md` of the method.

## Working copies

`.runs/executor-25b/` (edit scripts, logs, browser scripts, screenshots): removed. In `.playwright-cli/` the settings file and the logs of my two runs: removed. Left as the tool's own output: `dist/drawings/`. The server and the browser are closed.

## Unread material

`guidelines/styleguide-browser-view.md`: read to line 897 only (the rules named for this change, "The drawings page" among them). Lines of the foundation, spec and task named by the handoff: read.

## Searches not found or unclear

The handoff asks for the card's name "read from the game's own canvas"; the drawings page puts no WebGL canvas in the document, so it was read as said above.
