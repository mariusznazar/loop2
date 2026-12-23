# Report — executor of slice 8

**Status:** done

**Commit:** 706b2019de6e45b29ae32bb249e58824e780f186 — feat: draw the cells of the drawings page with the stage of the scene

**Files:** `src/browser/drawings/drawing-unit.ts` +462 −0 · `tests/view/drawings-unit.test.mjs` +645 −0. No file of `src/browser/view/` changed.

## What the page (Slice 13) calls

- `createDrawingUnit(deps, { landscape, tint })`. `deps` = `drawingSurroundings(window)` + `createCanvas`, `openStage`, `pictures` (every picture already loaded, under its `href`; a picture that does not load is the page's to tell of) and `tell`.
- `unit.add(canvas, { row, cell, crop, scale })` returns the end of it. `cell` must be the same object as in `row.cells`. The unit sets the canvas' count of pixels; its CSS size (crop × scale) is the page's.
- `unit.choose({ landscape, tint })` for the map and the streak; `unit.dispose()`.
- `tell` gets `{kind:"lost"}`, `{kind:"regained"}`, `{kind:"failed", error}`, each once per change. After `failed` a new try is a new unit. The unit writes no console line: the page, which handles the failure, writes it (D-252).

## Checks

| Command | Exit code |
|---|---|
| `npm test -- tests/view/drawings-unit.test.mjs` on an empty unit, before the code | 1 — 23 of 23 failed. The first such run failed on a `TypeError` of the bench; the bench was corrected and run again: 17 failed at an assertion, 6 on reading the drawing, context or stage that the empty unit had not made |
| the same, on the finished code | 0 — 23 passed |
| `npx eslint src/browser tests/view/drawings-unit.test.mjs` | 0 |
| `npx prettier --check` over both files | 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 — nothing over a threshold |
| `python -B .the-way/elements/common/foundation_check.py` | 1 — two errors: no test cites `application-build-drawings` and `drawings-server-access`. Neither concerns a file of this slice, which writes no `invariant:` line; not run on the base |

After the code first passed, four assertions were added to the tests (which canvases are watched, no drawing of what stood in sight already) and the order of the backgrounds was changed; these were seen passing only.

Not run: the full `npm test`, as the handoff gives. No command ran near 15 minutes.

## Own-work check

The requirement most likely unmet: that the real stage, two canvases kept open and one given back, gives the copied picture and survives a loss — the stand-ins hold no picture. Probe: the real unit, stage and data in Chromium through Playwright CLI (NVIDIA RTX 3070 Ti, density 1), with a plain page around them; inputs kept as `executor-8-probe.ts` and `executor-8-probe-serve.mjs` beside this report (they ran as `.runs/executor-8/probe.ts` and `serve.mjs`, started from the root with `node .runs/executor-8/serve.mjs`).

- 15 canvases in sight drawn, the rest untouched, two contexts; crops 160 × 104 and 320 × 208, characters on the forest with shadows, a death grey.
- Scrolled to the end: both backgrounds drawn (336 × 152 and 672 × 304), three contexts made, two standing. Another streak: a new round, two standing.
- `loseContext` on both: `lost` once, drawing stopped. One restored: nothing told. Both restored: `regained` once, all in sight drawn and moving again.
- `dispose`: no context standing, nothing told.

Not checked in a browser: another map (there is one landscape), a density other than 1, a hidden tab, a loss during a round; the tests hold these with stand-ins.

**Walk:** the change alters nothing a user sees, since nothing shows the unit yet. Items 6 and 7 of the task are left to Slice 13.

## Choices

- **A round of backgrounds holds those in sight that are due.** Spec decision 1 lists when a round comes and also says that a drawing is drawn only in sight; read together, a background scrolled to for the first time makes a round of its own. Rejected: all backgrounds in each round. Cost if wrong: one condition in `dueNow`.
- **One observer for all canvases, `watchSight`, in place of the scene's `watchPlace`.** With an observer for each canvas, every background coming into sight would open a round of its own. Exported ready as `drawingSurroundings`. Cost if wrong: one more small contract.
- **A canvas counts as out of sight until the browser tells otherwise**, unlike the scene, so that opening the page does not draw all of it. Cost if wrong: nothing shows in a browser without `IntersectionObserver`.
- **One tint for figures and backgrounds.** `tintOf` in `scene-picture.ts` gives the same tint at the required streak of every map that asks for one. A map that asks for none stays at 0; if one comes, a background needs a tint of its own.
- **At a density that is no whole number** the edges of the crop go to the nearest pixel of the screen; the canvas can then differ from its CSS size by under a pixel. Rejected: a fractional source, which would blend pixels.
- **`pictures` come loaded**; loading is not in the slice's goal. Rejected: the unit loading them. Cost if wrong: a loader beside the unit.

## Other

- **Each reach beyond the dispatch:** `stage-things.ts`, `stage-light.ts`, `stage-overlay.ts`, `stage-landscape.ts` (start), `scene-pictures.ts` — what the stage takes from a thing and a picture; `scene-picture.ts` (`tintOf`, by search) — the tint; `scene-landscape.ts` (start) — the shape of a landscape; D-425 — the size rule; `drawings-modules.mjs`, `scene-surroundings-fixture.mjs`, and the starts of `scene-view-fixture.mjs`, `scene-host.test.mjs` and `drawings-motion.test.mjs` — the test bench; `loop2-play/SKILL.md` (start) — Playwright CLI.
- **Working copies:** `.runs/executor-8/` (probe, its server and screenshots) and `.playwright-cli/` (its log); both removed, the server stopped and the browser closed.
- **Other places that state what changed:** none — the files are new. Similar code, not merged because `scene-host.ts` is outside the *Change*: `createFrames` (one asked frame at a time), `createGuard` (an error inside a call acted on after it) and the `listen` of `createDrawing` (canvas heard while no stage stands). The unit's forms differ: a frame is asked anew at each drawing, and a loss waits for the end of the calls too.
- **Unread material:** `guidelines/testing.md` — the rows of the table of trust boundaries and the long lines of *Recipes* were read cut at 900 characters, the last boundary rows not at all; `guidelines/coding-browser-module.md` — the first lines of *Files of this kind*. The slice touches no trust boundary.
- **Searches not found or unclear:** none.
- **Observed problem, outside the slice:** after a loss and a return of the context, Chromium wrote warnings `WebGL: INVALID_OPERATION: delete: object does not belong to this context`, seen in the console after the probe's `dispose`. A guess: three.js deletes objects of the lost context when the stage is released, which the scene of the game would do as well. Drawing was right after the return.
