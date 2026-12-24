# Report — slice 15, the frost starts at two pixels

- **Status:** done with concerns
- **Commits** (branch task/krajobrazy-map, base 32e163fb, not pushed):
  - `0fd4830e` feat: start the frost at two pixels, its outline with its fill
  - `777fbd0b` test: quote the whole sentence of D-372 for the first frost

## Concerns

1. The slice's check `git grep -n "SCENE_TINT" -- src tests: nothing` is not met and cannot be: the same slice's *Goal* says `SCENE_TINT` stays until Slice 25. It stands in `src/browser/drawings/drawings-page.tsx:10,49`, `src/browser/sim/data/scene.ts:262`, `tests/view/drawings-page.test.mjs:29,375`. I followed the Goal.
2. `foundations/decisions.md`, D-271 *Verification* (about line 5595), says the tests hold "the outline of the frost, and after a death of cold its outline or its fill" at 3:1. The contrast test now asks "outline or fill" for every measured colour. Not changed: outside my *Change*; it needs a foundation step (or a later slice's).

## Files changed (`git diff --stat 32e163fb HEAD`, 113 added, 72 removed)

- `src/browser/view/scene-picture.ts`: `frostOf` gives 0 where it gave 0, otherwise at least `SCENE_FROST.first`.
- `src/browser/sim/data/scene.ts`: `SCENE_FROST.first: 2`; `SceneSpeckShade`, the field `shade` and its 24 values removed.
- `src/browser/view/scene-timeline.ts`: `shade` removed from `SceneSpeckShown` and `specksAt`.
- `tests/view/scene-picture.test.mjs`, `tests/view/scene-timeline-moments.test.mjs`, `tests/view/scene-frost-contrast.test.mjs`.
- `src/browser/view/stage-overlay.ts`, listed in *Change*, is **not** changed: at a depth of 2 its existing geometry already paints both colours (fill on the frame's edge, outline inside it). The new test and the pixel count below show it.

## Changed existing tests (cause in the requirement: D-372 as it now stands)

- "the frost's outline alone stands out ... at the edge of the frame" no longer asks the outline alone: the frost is never one pixel, so never the outline alone. It and the death-of-cold test are one test over all measured colours asking for the better of the two. The measured colours are unchanged (Slice 23 gives new ones). New test: outline or fill keeps 3:1 over luminance 0 to 1 in 1001 steps.
- Specks: `shade` dropped from the expected objects.

## Checks

| Check | Result |
|---|---|
| `npm test -- tests/view/scene-picture.test.mjs`, tests written first | failed: 81 pass, 2 fail (frost 1 where 2 expected; overlay painted the outline only) |
| `npm test -- tests/view/scene-timeline-moments.test.mjs`, first | failed: 24 pass, 2 fail (frost at 36.93; the speck objects still had `shade`) |
| `npm test -- tests/view/scene-picture.test.mjs`, after | exit 0, 83 pass |
| `npm test -- tests/view/scene-timeline-moments.test.mjs`, after | exit 0, 26 pass |
| `npm test -- tests/view/scene-frost-contrast.test.mjs` | exit 0, 3 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | OK |
| `npx --no-install eslint` on the six changed files | exit 0 |
| `prettier --write` / `--check` on the changed files | no change needed |
| `python -B .the-way/elements/common/foundation_check.py` after `0fd4830e` | exit 1: `tests/view/scene-picture.test.mjs:1118: the quotation does not begin a sentence of D-372` (my new `decision:` line) |
| same, after quoting the whole sentence | exit 0, 0 errors; `scene-picture.test.mjs` run again: exit 0, 83 pass |
| `git grep -n "SCENE_TINT" -- src tests` | 5 hits, concern 1 |

The full `npm test` was not run (handoff). The contrast range test passed from its first run: the tokens already meet it.

**Own-work check.** Requirement most likely missed: "at the body temperature at which it has one today". The test asserts 0 at 36.94 °C and 2 at 36.93 °C; the failing run showed 1 at 36.93 before the change, and the old rounding gives 0 at 36.94.

## Walk through the running game

The change alters what a player sees: the first frost on the frame's edges. Run by `npm run local`, Playwright CLI, Chromium with `d3d11` on Windows 11, 1280 px wide layout, clock held. Renderer from the game's canvas: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`; the still picture was not in place (`still: false`). Free physical memory 10.8 to 11.4 GB; one browser, closed after each use.

State: a saved game built by the simulation's functions and put by the game's own request (body 36.9 °C, shown as „36,9 °C” before and after), then „Wznów” and 400 ms of the held clock. Light map `forestEdge`, dark map `forestPack3` (night). Script: `reports/executor-15-saves.mjs` (it ran from `.runs/executor-15/`; its relative imports assume that depth).

Pixel count of the two frost colours in the scene screenshots (2 screenshot px = 1 scene px):

| Picture | outline `#234756` | fill `#f3fbff` | depth from the edge |
|---|---|---|---|
| before, light and dark | 1128 | 0 | 2 screenshot px = 1 scene px |
| after, light and dark | 2692 | 1128 | 4 screenshot px = 2 scene px |

| Case | By what | Verdict |
|---|---|---|
| First frost on a day map is 2 px, outline with fill | screen, pixel count | passed |
| First frost on a night map is 2 px, outline with fill | screen, pixel count | passed; by eye the broken light line is clearly seen, the old outline was barely visible |
| Side observation | screen | nothing |

Not checked in the browser: the phone layout, 37 °C with no frost, growth to 8 and 16 px and the warming back (all held by the two test files), the specks of a completion (only an unread field removed).

## Screenshots for the request (D-418, D-419)

Pushed to `mariusznazar/screenshots`, branch `loop2/krajobrazy-map` (the task's own branch of loop2 was not pushed). Each link is by its commit:

- light before: `https://github.com/mariusznazar/screenshots/blob/ea200bec3c9b13f4b7293f6274e9ae8f88094fdb/loop2/krajobrazy-map/slice-15-frost-before-light.png?raw=true`
- light after: `https://github.com/mariusznazar/screenshots/blob/228919164ff6b8c1de1708dba52435f14d019109/loop2/krajobrazy-map/slice-15-frost-after-light.png?raw=true`
- dark before: `https://github.com/mariusznazar/screenshots/blob/414de39bd2d58a8330d5828b5e62f7030acba77a/loop2/krajobrazy-map/slice-15-frost-before-dark.png?raw=true`
- dark after: `https://github.com/mariusznazar/screenshots/blob/51040b8e5ba1be3b49acfd49014e1bee54aac9bf/loop2/krajobrazy-map/slice-15-frost-after-dark.png?raw=true`

## Other places that state what changed

Searched the tracked files (without `.the-way`, `assets`, the decision log) for `szron`, `frost … pixel/piksel`, `SceneSpeckShade`, `bright … faint`, `shade of a speck`, `one pixel … outline`, `obrys`; the decision log for `frost|szron|speck|drobin`; `src` and `tests` for `frost|shade`.

- Changed: the comments of `frostOf` and `SCENE_FROST`, the test titles and comments.
- Still true, left: `guidelines/styleguide-browser-view.md` lines 180 and 1858; `src/browser/view/stage-overlay.ts` comments; D-372 (already states the new start).
- Named only, outside my *Change*: D-271 *Verification*, concern 2.
- No code was taken over.

## Other

- **Choices:** the start is a value in the data (`SCENE_FROST.first`), not a literal in `frostOf` (rejected; cost if wrong: one line). The overlay test draws into a stand-in renderer and reads the texture, so it needs no graphics card.
- **Reaches beyond the handoff:** `tests/browser/known-game.mjs`, `tests/browser/local-game.mjs`, `tests/view/png-pixels.mjs` (to build the state and count pixels); D-418 in `foundations/decisions.md` and the D-271 passages about the frost (screenshot place, stale sentence).
- **Working copies:** `.runs/executor-15/` (scripts, pictures) removed; my files in `.playwright-cli/` (run scripts, pictures, browser config) removed, the CLI's own logs stay there; two one-off edit scripts lie in the session's scratch directory, outside the repository; the local game was stopped with `npm run local:stop`.
- **Unread material:** the named ranges were read; none left unread.
- **Searches not found or unclear:** the `SCENE_TINT` check against the Goal (concern 1).
