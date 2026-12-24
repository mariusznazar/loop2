# Report — slice 10, the ravine

**Status:** done

**Commit:** e884a555be226681361328aa0090a0cb54e2b60e (not pushed)

**Screenshot** (the first map of the ravine in the running game, minute 113, a fox's attack, clock held, 672 × 304):
![The ravine: walls of bare earth with hanging roots, the frozen stream, the mage, the fire and a fox](https://github.com/mariusznazar/screenshots/blob/231d519ab72742d2fe7eaee34c9428763249f412/loop2/krajobrazy-map/slice-10-ravine.png?raw=true)
Branch `loop2/krajobrazy-map` of `mariusznazar/screenshots`, commit 231d519ab72742d2fe7eaee34c9428763249f412, file `loop2/krajobrazy-map/slice-10-ravine.png`. It shows the scene alone, with no account.

## Files changed (164 added, 2 removed lines)

- `src/browser/sim/data/landscape-ravine.ts` (new, 156): pictures, kind „Jar”, layouts `ravine1`–`ravine3`
- `src/browser/sim/data/scene-landscape.ts` (+3): the kind and the layouts joined to the two tables
- `src/browser/main.ts` (+2): the still picture imported
- `assets/sprites/ravine-*.png` (11 new): six walls, the far bend, the stream, the slide of earth, the tile of snow, and the still picture drawn by `scripts/scene-stills.mjs`
- `README.md` (+2 −2): the sentence "The own drawings of the game are …" naming all 11; point 1 no longer says that only the forest's still picture is in `main.js`
- `guidelines/coding-content-data.md` (+1): the row of the new data file
- `tests/view/layout-rules.mjs`: **not changed**. No ravine layout needs an exception; all three leave seven places for props.

## Faults in the shape (tables, sizes, check, stage)

None that stops the next kinds. For their makers:

1. **A far strip carries no fog, so its colours must be paler than the fogged walls before it.** My first bend stood out more than the nearer walls. Repainted towards `--scene-sky`, it lies behind them. No test can see this; only the running game shows it.
2. **`mayLeave` is empty for the ravine.** The spec lets its walls leave by the side edges, but `wallBox` puts a wall's outer edge on the frame's, so a wall never leaves it.
3. **Mirroring flips the light.** The ravine has a wall picture for each side, so `mirrored` is always false on walls. The slide, the stream and the bend are mirrored, as the forest's trees are.
4. **A mark's rows are spread by depth.** From line 91 to 150 the near part takes about a seventh of the picture's height, so a mark needs a tall picture (the stream is 190 rows) and a tapered far end.
5. **The frost, for the slice that measures it.** On the still picture, in the outer 16 pixels, the outline `#234756` alone reaches 3:1 on 62.7 % of pixels (forest: 90.9 %), since the brown walls are dark. Outline or fill reaches 3:1 on 100 %, the worst at 3.16:1. This is measured on file colours, not on the lit scene. In the running game the frost was visible on the walls. `tests/view/scene-frost-contrast.test.mjs` does not know these walls.

## Checks

Run after `git add`, on the committed content; each exit 0:

- `npm test -- tests/view/scene-landscape.test.mjs` (25 pass)
- `npm test -- tests/view/icons.test.mjs` (53)
- `npm test -- tests/scene-stills.test.mjs` (12)
- `npm test -- tests/sim/map-landscapes.test.mjs` (7)
- `npm test -- tests/view/drawings-list.test.mjs` (16)
- `npm test -- tests/view/scene-pictures.test.mjs` (11)
- `npm test -- tests/view/map-landscape.test.mjs` (4)
- `npm test -- tests/view/scene-picture.test.mjs` (83), `tests/view/scene-stage-landscape.test.mjs` (16)
- ESLint and Prettier on the changed TypeScript

Run before the last repainting of the bend and the still picture (no TypeScript changed after them), each exit 0: `tests/view/end-window-game.test.mjs` (28), `tests/view/scene-host.test.mjs` (54), `tests/quality/test_function_and_file_size.py`, `tests/quality/test_quality_invariants.py`, `tests/invariants/test_application_build_output.py`.

`python -B .the-way/elements/common/foundation_check.py`, not among my *Checks*: **18 errors**. None names a file of this slice, D-314 or D-622. I did not run it on the base, so I do not claim they were there before. Output: `executor-10-foundation-check.txt` beside this report.

Not run: the full `npm test` (session rule, CI is the gate); `tests/invariants/test_browser_view_token_values.py` (your handoff names it as failing on the base); mutation tests (the reviewer's). No test was written: the tests of slices 3 to 9 read the new kind from the data. No check ran longer than 15 minutes.

**Own-work check.** The requirement most likely missed was "a far strip is seen as far away". The check was the running game, and it failed once (fault 1), then passed.

## The walk

Windows 11, headless Chrome through Playwright CLI, `npm run local` at https://127.0.0.1:55931. Renderer read from the game's own canvas at both widths: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`. Clock held (two readings of `performance.now()` 400 ms apart were equal in every run). I waited about 13 minutes for another session's browser to close. 12.9–13.5 GB of memory was free.

What the user sees: the three maps of the ravine show a ravine instead of the forest.

| Case | By what | Verdict |
|---|---|---|
| First entry to a ravine after the forest fetches the ravine's pictures and no others | network list | Passed: exactly the 10 `ravine-*` pictures, no `forest-*` |
| The ravine's still picture stands before its scene | page state, the ravine's pictures delayed by 2 s | Passed: no canvas and the still picture, then the canvas and no still picture |
| The still gives way without a jump on the first map | the two screenshots side by side, by eye | Passed: the walls, stream and slides stand in the same places; light, fog and props are added |
| A forest run after the ravine: its scene stands at once | page state right after the click; network list | Passed: canvas, no still picture, no request |
| The place is recognised, on each of three maps | screenshots at 672 × 304 and 336 × 152 | Passed: walls, roots, strip of sky, frozen stream, snow |
| The layouts differ at a glance | same | Passed: the gap stands in the middle, left and right, the stream and overhang move with it |
| Mage, fire, sticks, bush, moss and fox are seen | screenshots with a burning fire and with a fox's attack, each map | Passed; on the second map the sticks lie on the stream and stand clear of it |
| Nothing looks like a prop to gather | same | Passed: the slides are wider than the props, snow-capped and at the foot of the walls. The stones are small and set in the walls |
| Plaques come out of a thing of the landscape | frames 120 and 240 ms after a discovery, maps 1 and 3 looked at | Passed for the left source (the hanging roots, the far wall). The right source was not seen in motion; the test of the layouts holds its place |
| Far things are smaller by the one rule | the slides of one picture at two lines; `scene-stills.mjs` drawing | Passed: the farther slide is smaller |
| At equal scale nothing disappears | the drawing function of `scripts/scene-stills.mjs` with `farScale: "equal"`, all three | Passed: all elements whole and seen |
| Phone layout | page area 360 px, touch | Passed: scene 336 × 152, page no wider than 360 |
| Side observation | console | No error at either width in the sessions read |

**Not checked:** the running game at equal scale (the setting is a constant; the script was used); the specks after a completion (the layout rule holds their paths); the discovery's flight on map 2, whose screenshots I took and did not open; other browsers and a real phone. Weather and times of day are of later slices, so all three maps still have the same light.

The states were composed with the simulation's own functions, by the skill's way.

## Choices

- **Three wall pictures for each side, stacked at different lines,** so the fog separates them. Rejected: one tall wall for each side, which has no depth. Cost if wrong: six files of 3–5 KB.
- **A slide of earth as the one standing thing.** The description does not name it; it is earth fallen from the walls, and it shows the rule of size. Cost if wrong: one picture and six rows.
- **The snow keeps the three colours of the forest's tile in its own pattern,** so the measures of frost and specks against snow still apply.
- **The grids came from a small painter script, not letter by letter;** `grid.mjs` turned each into its PNG. The PNG is the only source. The painter stays as `executor-10-paint.mjs` beside this report because it may help the makers of the next kinds; it is not product code, and its paths point at my removed directory.

## Other places that state what changed

Searched: "still picture of the forest", "obrazek lasu", `forest-scene`, "ravine". Changed: `README.md` point 1. Named only, outside my *Change*; each still speaks of the forest's still picture alone:

- `src/browser/view/scene-view.tsx:5` and `:38`
- `src/browser/run-screen.css:1208`
- `guidelines/styleguide-browser-view.md:1736`
- `.claude/skills/loop2-play/SKILL.md:259` and `:488`, with the same lines in `.agents/skills/loop2-play/SKILL.md`
- `tests/invariants/test_application_build_output.py:40` (a description)

No code was taken over.

## Rest

- **Reaches beyond the dispatch:** `stage-landscape.ts`, `stage-light.ts`, `stage.ts`, `scene-look.ts` (what fog and shadow do to a wall); `scene-pictures.ts`, `map-landscape.ts` (the walk); `landscape-words.ts`, `maps.ts` (the ravine's keys); `tokens.css` (sky and frost colours); `loop2-play` sections on composing a state, the phone and screenshots; `tests/sim/understanding-fixture.mjs` and `tests/sim/reference-programs.mjs` (composing states).
- **Working copies, all removed:** `.runs/executor-10/`, `.playwright-cli/`, `.runs/screenshots/`. The browser and the local start are closed.
- **Unread material:** `guidelines/styleguide-browser-view.md` — only the section "The screen of a map run" and the list of headings; `guidelines/coding-browser-module.md` — its beginning, rules and most examples, cut at the length of the output. The change touches no module of the view and no style.
- **Searches not found or unclear:** the walk of `loop2-play` does not say that the hints of the tutorial cover the screen until `hints.shown` holds them, nor that a character on a map run must end it before it is sent to another map.
