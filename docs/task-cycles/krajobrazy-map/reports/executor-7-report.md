# Report — executor of slice 7, task krajobrazy-map

- **Status:** done
- **Commit:** 2cecebc3e3ebc2264ae6ab841d147f50849562f0 (base cf88ad1f), not pushed.

## Files (added / removed)

`git show --stat`, lines changed per file:
- `src/browser/view/scene-host.ts` — 89
- `src/browser/view/scene-pictures.ts` — 108
- `tests/view/scene-host.test.mjs` — 222
- `tests/view/scene-pictures.test.mjs` — 119
- `tests/view/scene-host-failures.test.mjs` — 9 (outside the slice's *Change*, in its *Checks*; see "Changed tests")
- total: 446 insertions, 101 deletions
- `tests/view/scene-host-page.test.mjs` (in *Change*) needed no edit.

## What was made

- Loader: `load(kind)`, `of(kind)` (the loaded pictures once the common set and the kind's are all there, else null), `onLoaded(kind)`, `onFailed(kind)`. One try per kind, with the 3 s retry; requests on their way are shared, so the common set is asked once. `SCENE_PICTURES` is still exported: common set plus every kind of `SCENE_KINDS`.
- Host: takes the map of the run from each reading (`mapLandscape`), releases the stage of another map and opens a new one on the same context; the same map keeps the stage. What ends for a kind the player has left changes nothing.

## Checks

- Test first: `npm test -- tests/view/scene-pictures.test.mjs` on the old loader: exit 1, 11 of 11 failing (the first case on its deep-equal assertion of the hrefs asked; some others on `loader.of is not a function`). After the change: exit 0, 11 pass.
- `npm test -- tests/view/scene-host.test.mjs` — exit 0, 54 pass.
- `npm test -- tests/view/scene-host-page.test.mjs` — exit 0, 10 pass.
- `npm test -- tests/view/scene-host-failures.test.mjs` — exit 0, 36 pass.
- `npm test -- tests/view/drawings-list.test.mjs` — exit 0, 16 pass.
- Other users of the host: `end-window-game` (28), `run-screen` (27), `scene-view` (10) tests — exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0. `npm run typecheck` — exit 0. `prettier --check` and `eslint` on the changed files — exit 0.
- Earlier runs that failed and then passed, all because of the code or test being written then: `scene-pictures` exit 1 (type errors in `scene-host.ts` before the host was changed); `scene-host` exit 1 with 30 cases and `scene-host-failures` exit 1 with 25 cases right after the host change (the helpers answered the requests before the reading that now asks for them); `scene-host-failures` exit 1 with 4 cases after the helper was fixed (same order in single cases); `scene-host` exit 1 with 1 case (my new test did not wait after firing the retry timer).
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 21 errors. A first run had 23: two were my own `decision:` lines quoting the *Verification* of D-550, which I removed. I did not run the check on the base; the remaining errors in my files are one line that stood there before (`scene-host.test.mjs:736`, D-316, shifted by my insertions), the rest are in files I did not change.
- Not run: the full `npm test` (the session forbids it; CI is the gate).
- No command ran longer than 15 minutes.

## Own-work check

Requirement most likely unmet: "A set that arrives after the player has left for another map is kept and opens nothing", with its failing twin (a failed set of the map left must not take the scene from the new one). Checks: the cases "pictures that come after the player has left for another map open nothing and are kept" and "a set that fails after the player has left for another map takes nothing from that one" in `scene-host.test.mjs`; both pass.

## Walk

The change alters what the user sees in one way: which pictures are asked for and when the stage is made anew. Left to Slice 10, as the slice's *Goal* says: fetching one kind only and the change of landscape between runs, with the criterion „Wejście na mapę pobiera rysunki jej krajobrazu, a nie wszystkich dwunastu.”

Where: Windows 11, Chromium through `playwright-cli` 0.1.22 (headless), 1280 × 720, local start `https://127.0.0.1:53749`.

| Case | By what | Verdict |
|---|---|---|
| First map run (Skraj lasu, a kind not drawn yet) shows the forest scene, no still picture, no sentence | DOM and resource entries, one screenshot | ok: one canvas, 0 still, no note, the 7 forest files loaded |
| „Restart” keeps the scene | DOM, a mark on the canvas | ok: canvas there, no new sprite request |
| Leave to Mapy and return | the same | ok: scene there, no new request |
| „Zakończ” and a new run on the same map | the same | ok: scene there, no new request |
| Reload of the page | the same | ok: scene drawn |
| Side observation | console errors | 0 errors, 0 warnings |

The DOM cannot tell whether the stage (as opposed to the canvas) was kept; the host test „Restart” and a load holds that. What I did not check: the phone layout, a slow connection, a broken picture in the browser, a run on a second map (needs a solved map; left to Slice 10).

## Changed tests

- Cause, in the requirement: the pictures are those of the map of the run, so the host cannot ask for them before a reading names the map. In `scene-host.test.mjs` (`standing`) and `scene-host-failures.test.mjs` (`standing`, two single cases, three makers of `UNSEEN`) the reading now comes before the requests are answered. No assertion was changed or removed.
- One existing test title in `scene-host.test.mjs`: "the whole set of pictures" became "the pictures of its map".
- In `scene-pictures.test.mjs` the set written out is now the common set plus a made-up kind (the trees and the snow left the literal list); the expectations of the retry cases are the same.

## Choices (way rejected; cost if wrong)

- One try per kind with shared requests, not one try per set: the retry and the failure stay one for what a map needs. Rejected: two independent set loaders joined by the host, with two timers. Cost: the loader alone.
- A change of map drops the `pictures-missing` cause and the new kind is asked for at once when the player is on the screen, without waiting for another entry. Rejected: keep the cause until the next entry, which would let one kind's broken picture take the scene from another. Cost: one line in `follow`.
- A map read while the player is off the screen asks for nothing until the next entry ("Entering a map asks").
- `SceneHostDeps.landscapes?` added so tests give made-up kinds; the page leaves it out. Rejected: injecting a whole `landscapeOf` function. Cost: one optional field.
- The first pictures of a page are asked for at the first reading rather than at `enter()`; in the app the two follow each other in one step. Where `enter()` comes while the last reading is still of another map, that map's kind may be asked for too, if it was not loaded.

## Other places that state what changed

Searched `whole set`, `one set of pictures`, `set of pictures`, `does not yet find`, `same on every map` in `src`, `guidelines`, `README.md`, `foundations/part_map.md`, `.claude`, `scripts`, `tests/view`.
- Changed: the header of `scene-pictures.ts`, the header of `scene-host.ts`, the comment of `createDrawing`.
- Named only, outside my *Change*: `src/browser/view/stage.ts:29` — "The whole set of pictures of the scene, each under the `href` of its sprite." The stage now gets at least the common set and that of its kind (the loader's map also holds kinds loaded before), not every picture of the scene.

## Reaches beyond the dispatch

- `src/browser/view/map-landscape.ts` (Slice 6's unit, named in the *Goal*), `run-entry.ts` and `scene-view.tsx` (order of `enter` and `read`), `src/browser/sim/data/maps.ts` (kinds and layouts of maps for the tests), `tests/view/scene-surroundings-fixture.mjs`, `.the-way/task-cycle/change/walkthrough.md`, `.claude/skills/loop2-play/SKILL.md`.

## Working copies

`.runs/executor-7/` (edit scripts, check logs, the screenshot, the walk scripts, the log of the local start) — removed. The two files `playwright-cli` left in `.playwright-cli/` — removed. Browser closed, local start stopped. `.runs/local-start/` is the product's own.

## Unread material

`foundations/decisions.md` and `invariants.md` only at the named ranges; `spec.md` and `task.md` only at the named lines.

## Searches not found or unclear

none
