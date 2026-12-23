# Report — executor of slice 13

**Status:** done

## Commits and files

- `305ce37a` — the coordinator's added work: no colour word in a string literal. `src/browser/view/stage.ts` +6 −2, `src/browser/drawings/drawings-list.ts` +3 −2. Types only.
- `3f86c583` — the page. `drawing-rows.tsx` +150 (new), `drawings-page.tsx` +201 (new), `drawings.css` +127 −1, `drawings.tsx` +31 −6, all in `src/browser/drawings/`. `index.html` needed no change.

- `ed85ae6e` — one loader of a picture for the game and the page, asked for after the first report. `src/browser/view/app.ts` +2 −6, `src/browser/view/scene-pictures.ts` +8, `src/browser/drawings/drawings.tsx` +2 −6. **`app.ts` and `scene-pictures.ts` are outside my *Change*.**

The page went in after `305ce37a`. No change of `stage-landscape.ts`, `scene-host.ts`, `stage-light.ts` or `scene-landscape.ts`. **For the cycle `krajobrazy-map`:** `StageLandscape` in `stage.ts` is now written out as `{ trees: readonly SceneTree[]; snow: ScenePicture }` in place of `Pick<SceneLandscape, "trees" | "snow">`. It is the same type today, but a field added to it must now be typed there.

## The added work: colour words

`snow`, `grey` and `mark` were names of fields, not colours. The types now name them without strings: `StageLandscape` written out, `LandscapeDrawing` taking `StageLandscape`, and `Omit<Stands, "middle" | "line">` in the row of the fire. The test file is untouched, so it is as strict as before.

- Before: `npm test -- tests/invariants/test_browser_view_token_values.py` — exit 1, the four findings, all in `drawings-list.ts` and `stage.ts`, none in the page's new files. I did not measure the base myself; those two files were then unchanged from the base, and the coordinator reports the failure at 39330401.
- After: exit 0.

Whole of `tests/invariants`, `cd tests/invariants && python -B -m unittest -v`, 11.3 GB free: 198 tests, 1062 s, exit not 0, 3 errors, 2 expected failures.

- **Did not run, for CI:** `test_loop2_container_icons.py`, `test_loop2_container_sprites.py`, `test_loop2_one_serving_process_container.py`. They stopped at import (`No module named 'tests'`), since this way of running does not put the repository root on the path as `scripts/test.py` does. I did not run them through `scripts/test.py`, as they start containers.
- The Docker daemon was already running. I started nothing in it and ran the suite with `DOCKER_HOST=tcp://127.0.0.1:1`, so no test could reach it.
- It took 17.7 minutes in one process. The files run one after another; the full gate runs directories side by side. I saw no switch of `unittest` for parallel files. `test_local_start_access` took about six minutes of it.

## Checks

| Command | Exit |
|---|---|
| `npm run drawings -- --build-only` (types too), at the final commit | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 1 before `305ce37a`, 0 after |
| `npm test -- tests/invariants/test_browser_view_focus_outline.py` | 0 |
| `npm test -- tests/invariants/test_application_build_drawings.py` | 0 |
| `npx eslint src/browser` | 0 |
| `npx prettier --check` over `src/browser/drawings/*` and `stage.ts` | 0 |
| `tsc --noEmit` with `tsconfig.browser.json` and `tsconfig.drawings.json` | 0 |
| `tests/view/drawings-list`, `drawings-motion`, `drawings-unit` (15, 12, 23 tests) | 0 |
| `python -B .the-way/elements/common/foundation_check.py`, before the commits | 0 errors |

After `ed85ae6e`: `npm run build`, `npm run drawings -- --build-only`, `eslint` and `prettier --check` over the three files, and the test of the token values — exit 0; `node --test --test-concurrency=3` over `tests/view/scene-*`, `page-*`, `drawings-*` and `uncaught-failure` — exit 0, 590 of 590. The page opened in Chromium loaded its 33 pictures and drew. I did not open the scene of the game in a browser; `tests/invariants` whole was not run again.

Not run: `npm test` whole, by the handoff. No test of the page was written; Slice 15 has them.

## Own-work check

Most likely unmet: nothing scrolls the page sideways at 360 px while a background with variants stands in full. The background's group reaches past the padding of its card there, and my first rule for it (`max-width: none`) looked able to widen the page, so I replaced it before the first run. With a five-cell row and a three-cell background, `scrollWidth` equals the window at 360 px, and the background stands from 11 to 347 px, whole.

## The walk

The change alters what a user sees. Chromium of `playwright-cli` on Windows 11, `http://127.0.0.1:65021/rysunki/`, served by `serveDrawings` of `scripts/drawings.mjs` rather than the bare command, which opens the default browser. One browser at a time, 10.7–11.3 GB free. Trial variants stood in `assets/sprite-variants/` only during a build: a wolf with one full variant and three without `idle`, a fire without `low`, a forest of other trees and one missing five trees.

| Case | By what | Verdict |
|---|---|---|
| Drawings loaded and moving at 1280 px | pixels of the canvases in sight, read over 1 s | right: 7 of 7 moved |
| Both sizes at once, one under the other | canvas sizes: 160 × 104 and 320 × 208 | right |
| Every group and state with its label | labels read from the page: 2 characters, 3 creatures, 3 props, fire in 3 states, dust, forest | right |
| Variants in one row with the present drawing | page | right; copies of the present wolf had equal pixels in one reading |
| Gap | page: same size, label, "Brakuje: idle.png" | right |
| Streak | click at 1280, tap at 360: wolf and backgrounds change, "0" pressed at the start | right |
| Map | a second landscape added to the data for one build only: "Próba" appears in the choice and as a background; props change, the forest background does not | right |
| Background at two times only from 1280 px | 672 px at 1280; `display: none` at 1279 and 360 | right |
| Row scrolls within itself, by keyboard | Tab reaches only rows that scroll, with the focus outline; arrows moved it 458 px, to its end | right |
| Less motion | emulated setting | right: 0 of 10 canvases changed, 8 of 10 without it |
| 360 px, touch | `phone-measure.js` | page does not scroll sideways; no control under 48 px; the lists name only the scrolling rows and their cells, and the group of the forest, 6 px wider than its box by design |
| A picture that does not load | one request refused | one line in the console: `drawings-not-drawn kind=EncodingError code=pictures-missing …` |
| Side observation | — | `favicon.ico` answers 404, one error in the console of the browser |

**Corrected on the way:** the choices took two lines at 360 px (120 px of a bar that stays in sight), so the switch now reads "wymagana" in place of "z warunku mapy" and the bar is 64 px. A row reached backwards by keyboard could stop under that bar; it now stops 16 px below it. Both are layout, which jsdom does not apply, so no test holds them.

**Speed while scrolling** (NVIDIA RTX 3070 Ti Laptop, headless, 40 px a frame from top to bottom, with the trial variants):

- 1280 px: median 6.1 ms a frame, 95 % under 8.3 ms, and a longest frame of 126 and 142 ms in two passes. My guess, not verified, is the opening of the stage for the backgrounds.
- 360 px: median 6.1 ms, longest 18.3 and 7.7 ms.
- Standing still at 1280 px with drawings moving: longest 8.2 ms.

This says nothing of a real phone or a weak graphics card.

**What I did not check:** Firefox (its build for this `playwright-cli` is not installed; I did not install it) and Edge; a real phone; a screen of a density other than 1; a lost WebGL context, so I did not look for the warnings slice 8 saw.

**Left to Slice 14:** the sentence in place of the drawings, and the credits. Until then a failure leaves empty places or the last picture and a line in the console.

**Screenshots:** I looked at seven, at both widths. None is kept or pushed for the human.

## Choices, with the way rejected

- **No `tabIndex` on a row.** Chromium lets the keyboard into a scrolling box with no control in it, seen in the walk. I expect the same of Firefox but did not check it. Rejected: `tabIndex={0}` on every row, about 28 stops, most of them doing nothing. If wrong: a browser that lacks this cannot scroll rows by keyboard; the fix is one attribute.
- **The choices stay at the top while the page scrolls.** Rejected: a bar that scrolls away, so a drawing far down could not be watched as the streak changes. Cost: 56–64 px of height.
- **Words:** "Mapa", "Passa", "0" / "wymagana", "Brakuje: {file}", sections "Postacie", "Zwierzęta", "Rzeczy", "Tła". The gap names the file, since that is what has to be added.
- **A row with the name of its group shows it once** (props, dust, backgrounds).
- **`variants.json` is read by the entry**, before the page is drawn, and given to it as an argument. If it cannot be read, the page stays blank with the browser's own error in the console. Slice 14 may want its sentence there too.
- **A lost context writes a console line too**, beside `failed` and a missing picture.

## Reaches beyond the dispatch

`src/browser/styles.css`, `tokens.css`, `view/app.ts`, `scene-host.ts`, `scene-pictures.ts`, `scene-look.ts`, `scene-sprite.ts`, `stage.ts`, `last-resort.ts`, `sim/data/scene.ts` and `scene-landscape.ts`, `scripts/drawings.mjs`, `scripts/drawing-variants.mjs`, `scripts/test.py`, `assets/sprite-variants/README.md`: the classes, types and functions the page stands on. For the added work, the test of the token values.

## Working copies

`.runs/executor-13/` held scripts, logs, screenshots and a copy of the styleguide with its spaces squeezed. Removed, with the browser closed and the server stopped. The trial variants and the trial landscape were removed after each build; `git status` is clean. `dist/drawings/` was rebuilt without them. No worktree was made. The directory was made again for the check of the merged loader and removed after it.

## Other places that state what changed

Searched, over the tracked files outside `.the-way`: "drawings page", "strona przeglądu rysunków", `drawings.tsx`, `npm run drawings`, `StageLandscape`. No file found states something the page made untrue.

Named only: `guidelines/styleguide-browser-view.md`, rule "Nothing scrolls to the side in the phone layout", counts two exceptions for screens of the game. The rows of this page scroll within themselves by the spec, and the rule does not mention the page.

**Code taken over, merged in `ed85ae6e`:** `loadPicture` of `drawings.tsx` repeated four lines of `pageSceneHost` in `src/browser/view/app.ts`, with no difference but the name of the argument. It is now one exported function in `src/browser/view/scene-pictures.ts`, which the game and the page both take. A search of `src`, `tests`, `scripts` and `balance` for `createElement("img")` and `new Image(` had found no third place. **`app.ts` and `scene-pictures.ts` were changed outside my *Change*, because the orchestrator sent me back to the repeat.**

## Unread material

- `guidelines/coding.md`: the first 24 lines only in part (some rows of its table of kinds).
- `.claude/skills/loop2-play/SKILL.md:62-241`: a few lines about 90–100 not seen whole.

## Searches not found or unclear

none
