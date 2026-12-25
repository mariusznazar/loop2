# Slice 16 — The characters of the picture band wear their gear

- **Status:** done with concerns (comments outside my *Change* now state the old mechanism; `tests/view/page-document.mjs` changed outside my *Change*; full gate not run)
- **Commit:** `6f35a320` feat: :sparkles: dress the characters of the picture band in their gear

## Files (added / removed)

| File | + | - |
|---|---|---|
| src/browser/view/camp-picture.ts | 18 | 4 |
| src/browser/view/camp.tsx | 21 | 7 |
| src/browser/view/scene-thing.ts | 2 | 1 |
| src/browser/view/tutorial-picture.tsx | 2 | 2 |
| tests/view/camp-picture.test.mjs | 27 | 0 |
| tests/view/headquarters-screen.test.mjs | 51 | 4 |
| tests/view/tutorial-picture.test.mjs | 34 | 1 |
| tests/view/page-document.mjs (outside *Change*) | 37 | 0 |

## What was made

- `campDrawing(state, { startingClothes })`: each member carries `archetypeId` and `gear` (`null` for the starting clothes). `idle` stays.
- `Camp({ state, startingClothes })` draws `StandingFigure ... moving` in the box of the same size and place. `TutorialPicture` asks for the starting clothes. `headquarters.tsx` is unchanged.
- `SceneFigure` declares `grey: boolean` on its own, so no `"grey"` literal remains; the token-values check passes.
- `page-document.mjs`: a jsdom window now holds back every picture `decode` and gives a 2D context that draws nothing; the new export `drawnPictures(window)` lets the pictures come and returns, per canvas, the files drawn. Slices 17-19 can use it. A decode that never settles does not work: the page's one store keeps an archetype as asked for, so the held ones are released by `drawnPictures`.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/camp-picture.test.mjs`, the new case before the code | not 0: assertion `[[undefined, undefined], ...]` against `[["elementalMage", null], ["elementalMage", "fiberCap"]]` (the shell's exit code was piped through `tail`) |
| the same after the code | 0 (8/8) |
| `npm test -- tests/view/tutorial-picture.test.mjs` | 1 while the helper was being built (nothing drawn, decode never released), then 0 (5/5) |
| `npm test -- tests/view/headquarters-screen.test.mjs` | 1 while the helper was being built (decode never released; then jsdom's "Not implemented: getContext" in 7 cases), then 0 (67/67) |
| `npm test -- tests/view/scene-picture.test.mjs` | 0 (88/88) |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 (4 tests) |
| `npm run typecheck`, `npm run build` | 0, 0 |
| `node --test --test-concurrency=2 "tests/view/*.test.mjs"` through the queue | 0 (4090/4090) |
| `npx eslint src/browser/view tests/view`, `npx prettier --check tests/view`, `node tests/quality/eslint-size-rules.mjs` | 0, 0, 0 |
| `foundation_check.py` | first run 2 errors (my two quotations of D-540 did not begin a sentence), corrected, then 0 errors |
| `check_instructions.py` | 0 errors |

The new cases of the tutorial's window and of Siedziba were written before the code but first run after it. Not run: the full gate (`npm test`), by the limits of this computer.

## Own-work check

Requirement judged most likely missed: a change of gear made by the player shows on the band without a reload. Walked: „Zdejmij” of the cap on Postać, then „← Siedziba”; the band's dress changed from `mage-fiber-cap` to `mage-start-head`. The headquarters test holds the same through `screen.update`.

## Walk

Local start of this worktree, `https://127.0.0.1:64730`, Chromium headless by `playwright-cli`, session `slice16`, Windows 11. Worn items were set by writing the saved game through `PUT /api/saved-game` of the test account. A first try without `gearPieces` was refused by the game (`saved-game-rescue ... kind=shape`), an error of my input.

| Case | By what | Verdict |
|---|---|---|
| computer layout 1280, no worn items: starting clothes, box 128 x 128 in a band 96 px, `scene-frames` 0.64s steps(4), pixelated | DOM, computed style, screenshot | passes |
| computer layout, cap, coat, leggings, shield, carrier: the band draws all five, the cap over the hat's place | canvas `data-dress`, screenshot | passes |
| phone layout 360 x 740 with touch, with and without worn items; `phone-measure.js` | DOM, measure (all lists empty), screenshots | passes |
| reduced motion: no animation, first frame; back with the setting off | `emulateMedia`, `getAnimations()` | passes |
| the tutorial's window „Nowe · Umiejętności” with a dressed character: starting clothes, moving | DOM, screenshot | passes |
| the player takes the cap off and returns to Siedziba | clicks, DOM | passes |
| side observation | console | no error of the game; only the ordinary 401 before sign-in |

What I did not check: the craftsman in the band (same component, not unlocked in the walk); several characters and the cropping of the row (CSS unchanged); Firefox and a real phone.

Left to later slices: the card, the tile of „Wyślij na wyprawę”, the header and the tab of Postać still show the old pictures.

Screenshots (computer and phone, bare and dressed), pushed to `mariusznazar/screenshots`, branch `loop2/ubrania-na-postaci`, commit `8de5df0ef69c75f717389450cdafb0d762fdf681` (D-418, D-419):
`loop2/ubrania-na-postaci/band-desktop-bare.png`, `band-desktop-dressed.png`, `band-phone-bare.png`, `band-phone-dressed.png`.

## Other places that state what changed

Searched the tracked sources, guidelines, foundations and skills for `idle sheet`, `idle sheets` and `camp-member`. All outside my *Change*, named only:

- `src/browser/headquarters.css:6`: says `.camp-member img` is animated by a rule of `styles.css`; no `img` stands in a member now.
- `src/browser/styles.css:12` and `:2185-2200`: the same of the characters' idle sheet; the selector `.camp-member img` stays until Slice 22, as the *Goal* says.
- `src/browser/sim/data/scene.ts:451`, `:475`: a character of the band stands in its idle sheet; the frames are still the idle ones, now laid in layers.
- `src/browser/view/character-figure.tsx:3` and `src/browser/character-screen.css:274`: Postać shows the band's picture at twice its size, from the idle sheet; this differs for a dressed character until Postać moves to the shared part.
- `foundations/decisions.md:12596` (D-389, "the frames of its idle sheet") and D-445: still name the frames; not changed.

Repeats: none taken over. The canvas double in `page-document.mjs` and `watchDrawing` in `tests/view/standing-figure.test.mjs` both stub `getContext`; the latter also asserts the source rectangles and order, so it was left apart.

## Reach beyond the dispatch

- `standing-strip.ts`, `scene-pictures.ts:158-164`, `scene-sheet.tsx`, `worn-layers.ts`: how the figure loads and draws.
- `sim/types.ts`, `sim/data/items.ts`, `sim/carried-team.ts`, `sim/pieces.ts`, `server/account-routes.ts`, `sim/data/hints.ts`, `tutorial-layer.tsx`: for the walk (gear, save, which window holds the picture).
- D-418, D-419: where the screenshots go.

## Choices

- The choice of gear or starting clothes is made in `campDrawing`, not in the view. Rejected: the view passing `null` itself, which no test of the data could hold. Cost if wrong: one option of the function.
- The jsdom doubles stand in `page-document.mjs`. Rejected: `standing-not-drawn` added to `PRODUCT_LINE`, which would let a real failure pass in every screen test; a stub in each of the many files that mount Siedziba. Cost if wrong: a test that needs jsdom's missing 2D context has to set it itself.

## Working copies

`.runs/executor-16/` (walk scripts, screenshots, the clone `shots` of the screenshot repository) and `.runs/executor-16-*.log`: removed. The browser session `slice16` is closed and the local start stopped.

## Unread material

none. `guidelines/styleguide-browser-view.md`, `guidelines/coding-browser-module.md` and `src/browser/AGENTS.md` were read whole only after the commit; nothing in them asked for a change. The rule "A stylesheet of its own for each screen and each shared part" of the styleguide still names the frames of the band's pictures in `styles.css`, true until Slice 22.

## Searches not found or unclear

none
