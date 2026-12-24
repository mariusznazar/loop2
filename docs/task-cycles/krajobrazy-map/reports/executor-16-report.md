# Report — slice 16, the edge of the forest and the deeper forest

**Status:** done

**Commit:** 5cd6e968601724116ae8eca342ae098abe770f55 (the slice) and 36c29613d1dbecebf6ae8ddb862dd7370607cfd8 and cc7d8fc906602b9eef05a753286ecebf9ebfc390 (the fix after the review, last section); not pushed

## Pictures to show

- The three landscapes side by side (the ravine, the edge of the forest, the deeper forest), each a shot of the running game drawn by the graphics card, with the props, at 672 × 304:
  - on this disk: `.runs/show/three-landscapes.png` (kept on purpose)
  - ![The ravine, the edge of the forest and the deeper forest in the running game](https://github.com/mariusznazar/screenshots/blob/0888298d675cf5fdc8211256ffc40f993c3285d9/loop2/krajobrazy-map/slice-16-three-landscapes.png?raw=true)
- The four maps of the deeper forest with a wolf, each in its hour and weather, from the top I, II, III, IV:
  - ![The four maps of the deeper forest](https://github.com/mariusznazar/screenshots/blob/0888298d675cf5fdc8211256ffc40f993c3285d9/loop2/krajobrazy-map/slice-16-deeper-forest.png?raw=true)

Both show the scene alone, with no account. The composed strips were joined by a script; no pixel of a shot was changed.

## Files changed (267 added, 1 removed line)

- `src/browser/sim/data/landscape-edge.ts` (new, 115): kind `forestEdge`, „Skraj lasu”, layout `forestEdge1`
- `src/browser/sim/data/landscape-deep.ts` (new, 139): kind `deepForest`, „Głębszy las”, layouts `deepForest1` to `deepForest4`
- `src/browser/sim/data/scene-landscape.ts` (+6): both joined to the two tables
- `src/browser/main.ts` (+4): the two still pictures
- `assets/sprites/edge-*.png` (10) and `assets/sprites/deep-*.png` (8), the still pictures among them, drawn by `scripts/scene-stills.mjs`
- `README.md` (+1 −1), the sentence of the own drawings; `guidelines/coding-content-data.md` (+2), two rows

No layout needs an exception; all five leave the seven places for props.

## Checks

Each on the committed content, exit 0 (passed tests in brackets):

- `npm test -- tests/view/scene-landscape.test.mjs` (26) · `tests/view/icons.test.mjs` (53) · `tests/scene-stills.test.mjs` (12) · `tests/sim/map-landscapes.test.mjs` (7) · `tests/view/drawings-list.test.mjs` (17) · `tests/view/scene-pictures.test.mjs` (11) · `tests/view/map-landscape.test.mjs` (6): all the slice's *Checks*
- beyond them: `tests/view/scene-picture`, `scene-stage-landscape`, `scene-stage-weather`, `scene-host`, `scene-host-page`, `scene-host-failures`, `scene-view`, `end-window-game`, `run-screen` (`.test.mjs`), `tests/quality/test_function_and_file_size.py`, `tests/invariants/test_application_build_output.py`
- ESLint and Prettier on `src/browser/main.ts` and `src/browser/sim/data/*.ts`; `python -B .the-way/elements/common/foundation_check.py` (0 errors)

**Exit 1, not of this slice:** `npm test -- tests/view/drawings-page.test.mjs`, the case "the map reaches every row but the backgrounds, and the streak reaches all of them" ("the streak starts at 0: expected 0, got undefined"). The same case, alone, fails on the base 5002e816, run in a worktree of it. The plan leaves it to slice 25a.

Not run: the full `npm test` (session rule), mutation tests (the reviewer's). A wider run over every view test that says "still" I stopped, as most had no bearing; those it finished passed. No test was written: the tests of the earlier slices read a new kind from the data. No check ran longer than 15 minutes.

**Own-work check.** The requirement most likely missed: what stands farther away reads as farther. No test holds it. In the running game it failed once: spruces and trunks at lines 96 to 105 took the fog and stood paler than the dark wall behind them, which has no fog. I moved every standing thing to line 106 or nearer, made the spruces smaller and the wall a little paler, and looked again: it passed.

## The walk

Windows 11, headless Chrome through Playwright CLI, `npm run local` at https://127.0.0.1:56203. Renderer read from the game's own canvas on every map: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`. The clock was held by the browser tool. No other session's browser was open; 10.5 to 10.9 GB of memory was free. States were composed with the functions of the simulation.

What the user sees: „Skraj lasu” and the four maps of „Las — głębiej” show their own places instead of the forest.

| Case | By what | Verdict |
|---|---|---|
| The place is recognised, all five maps, in the hour and weather of each | screenshots at 672 × 304 and at 336 × 152 (page 360 px, touch) | Passed: thin birches and oaks on the left, meadow, low far forest, snow on dry grass; thick trunks cut by the upper edge before a wall of spruces. In the fog, at sunset and at dusk the wall is seen as silhouettes |
| The four layouts of the deeper forest differ at a glance | same | Passed |
| Character, fire, props and wolf are seen | screenshots, a wolf's attack on each deep map | Passed, the wolf at dusk on the phone too. The edge has no attacker |
| Nothing looks like a prop to gather | same | Passed: no loose stick, stone or tuft; the dry grass stands only at the feet of trees, and the edge holds no fibre |
| Plaques come out of a thing of the landscape | shots 1080, 1200, 1350 and 2100 ms after „Wznów”, all five maps; I opened 1080 for four maps (not II), and 1200 for the edge, I and II | Passed: the left one from a birch or a trunk, the right one from the far forest or a trunk |
| The still picture stands first and gives way without a jump on the first map | landscape pictures held back: 0 canvases and 1 still picture, then the scene and no still picture; the two shots of `forestEdge` and `forestDeep` side by side, by eye | Passed: things stand at the same places |
| A map fetches only the pictures of its own kind | requests of the page | Passed |
| Equal scale | `scripts/scene-stills.mjs --equal`, all five | Passed: whole, trunks reach the upper edge |
| Phone width | `innerWidth` and `scrollWidth` | Passed: 360 and 360 |
| Side observation | console | One error, a 404 of a resource whose address I did not record; not established whether it comes from the game or from my script |

**Not checked:** the running game at equal scale (a constant; the script was used); the specks and the gold of a completion on these maps, so also the specks over the dry grass, a new ground (slice 23 measures the ground of every map; the layout rule holds the paths); a real phone and other browsers.

**The frost** on the file colours of the still pictures, outer 16 pixels: outline alone reaches 3:1 on 95.3 % (edge) and 66.1 % (deeper forest); outline or fill on 100 %, worst 3.16:1 and 3.74:1. Not measured on the lit scene; there it was seen. `tests/view/scene-frost-contrast.test.mjs` does not know these grounds.

## Choices

- **For the next kinds: in clear weather keep standing things at line 106 or nearer** where a dark strip stands behind them. Cost: less depth between the nearest and the farthest thing.
- **The wall of spruces is one strip on all four maps.** Rejected: a strip for each map. Cost if wrong: the same tops seen on four maps, on three of them in haze.
- **An oak that keeps its dry leaves** among the bare birches, for a colour the other forests lack. The description does not name a species.
- **Snow is laid as marks, not in the tile,** so that it does not repeat every 32 pixels; it lies under the fire and the sticks.
- **No tree is mirrored,** since all are lit from the right; only patches of snow are.
- **The grids came from a painter script;** `grid.mjs` made each PNG, and the PNG is the only source. The script stays beside this report as `executor-16-paint.mjs`, no product code.

## Other places that state what changed

Searched over the files git lists, without `foundations/`: "kinds of place" counted, "kinds drawn so far", "poza lasem", "forest and the ravine", "every map shows/draws the forest", `landscape-ravine`. Changed: the table of `guidelines/coding-content-data.md` and `README.md`. No other place is made false. The places slice 10 named, which speak of the forest's still picture alone, I did not search again.

Repeated code: none in the product; the two data files repeat the shape of `landscape-ravine.ts`.

## Rest

- **Reaches beyond the dispatch:** `stage-landscape.ts` (fog and strips); `landscape-words.ts`, `maps.ts` (keys, hours, weathers); `scene-picture.ts`, `scene-fight.ts`, `types.ts`, `game.ts` (composing states); the reports and scripts of slices 10, 12b and 14 (the form of a painter and a walk; my handoff says other files of the record are not mine to read, and I read these all the same); `loop2-play` on the phone, composed states and screenshots.
- **Working copies:** `.runs/executor-16/` with the worktree of the base, `.playwright-cli/` and `.runs/screenshots/`, all in the worktree, removed. Browser closed, local start stopped. Kept: `.runs/show/three-landscapes.png`, and beside this report `executor-16-paint.mjs`, `executor-16-walk.mjs` and `executor-16-frost.mjs`, whose paths point at the removed directory.
- **Unread material:** `guidelines/styleguide-browser-view.md`: the table of roles, "The style of the mage and of the wolf" and "The screen of a map run"; `guidelines/coding.md`: all but a few lines of "A command of the operator on the server"; `guidelines/coding-browser-module.md`: its beginning. The change touches no style and no module of the view. D-271 I read after the commit, all but the end of its *Rationale*; nothing in it asks for a change.
- **Searches not found or unclear:** none.

# The fix after the review

Findings of `review-slice-16-report.md`; commits 36c29613d1dbecebf6ae8ddb862dd7370607cfd8 (113 added, 38 removed lines) and cc7d8fc906602b9eef05a753286ecebf9ebfc390 (one test). The pictures at the head of this report are renewed at the same paths. The address of the published ones holds the new commit, since a link there names a commit; the old address still shows the old picture.

1. **Fixed (Important): the band of plain sky under a far strip in clear weather.** In `src/browser/view/stage-landscape.ts` one number, `footHazeOf`, now gives both the haze at the very foot of a strip and the most of the sky's colour that the ground and its marks take, so the two meet in one haze. In clear air it is 0.35, and in a weather it is four times the weather's haze up to 1, as the foot had before. It holds for every layout with a far strip, by the stage and not by data, so the kinds still to be drawn get it with nothing to do. A layout with no strip, such as the forest, is unchanged.
   - **Test:** `tests/view/scene-stage-landscape.test.mjs`, "in any weather the ground and its marks take no more of the sky than the foot of a far strip, …" on a made-up layout, for haze 0, 0.05, 0.2 and 0.5. Before the fix: exit 1, "made-snow.png at haze 0: 1, not 0.35"; after it: exit 0. A second test holds that the fog stays whole where there is no strip. They read the shader's text and its value, as Node draws nothing; that the ground is then seen is what the picture shows.
   - **In the running game,** on the graphics card (the same renderer), the reviewer's probe on the new picture: deeper forest, column 1572, lines 81 to 96 are `#c7b7b6`, snow in haze, not the sky `#cbb59c`; edge, column 1100, lines 81 to 93 are grass and snow, not `#b4bfd4`. By eye at 672 × 304 on all five maps and the first map of the ravine, and at 336 × 152 on the edge and deeper forest I: the ground reaches the strip.
   - **Rejected:** ending the ground nearer (`groundEnd`), which each layout would have to repeat and which would shorten the meadow; fading the foot alone, which leaves the band.
   - **Cost:** in clear weather the far ground is hazed less than a tree standing on it.
   - `stage-landscape.ts` and its test lie outside the slice's *Change*; the handoff of the fix asks for a mend that holds for every kind.
2. **Fixed (Minor): mirrored pictures lit from the left.** Every tree of both kinds stands unmirrored, and the wall of spruces of II and IV too, which the finding did not name but which had the same fault. Patches of snow and the far treeline's data are as they were. The still pictures were drawn anew.
3. **Fixed (Minor): the comment on the snow** over `forestEdge1` names the fire and the sticks alone; this report too.

**Checks**, each exit 0 on the commit: `npm test --` with `tests/view/` `scene-stage-landscape`, `scene-stage-shader`, `scene-stage-weather`, `scene-landscape`, `icons`, `scene-pictures`, `map-landscape`, `drawings-list`, `scene-host`, `scene-host-page`, `scene-host-failures`, `scene-picture`, `scene-view` (`.test.mjs`), `tests/scene-stills.test.mjs`, `tests/sim/map-landscapes.test.mjs`, `tests/quality/test_function_and_file_size.py`; ESLint and Prettier on the changed files; the foundation check. Not run: the full `npm test`, mutation tests.

**Changed tests, not only added:** `tests/view/scene-stage-weather.test.mjs` failed after the first commit: its case "in mist the foot of a far strip is lost in the sky, and in clear air no strip changes" held the very behaviour that finding 1 calls the fault. Its name and its last assertion now say that what stands on the ground has no such haze in any weather; the mist part is the same, and the clear part is held by the new test. In `scene-stage-landscape.test.mjs` "every upright picture takes the light of the ground under it" now hands the material a whole shader of the library, since a strip changes its fragment shader in clear weather too; its assertion is the same.

**Other places that state what changed:** the comments of `stage-landscape.ts`, changed. `spec.md`, "Far strips and fog", says what a strip takes and nothing of the ground; it stays true.

**For the slices to come:** the ravine's strip in clear weather, if a map ever has it, and every new kind now show the far ground, so its tile and its marks are seen up to the horizon.

**Defects left uncorrected:** none. **Working copies:** `.runs/executor-16/`, `.playwright-cli/`, `.runs/screenshots/`, removed; browser and local start closed.
