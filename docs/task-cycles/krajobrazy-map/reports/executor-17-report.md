# Report — slice 17, the pack's ground and the clearcut

**Status:** done

**Commit:** 771f0e7173a40325b4b2b6f7c50fb34b484891e9, not pushed

## Pictures to show

Shots of the running game drawn by the graphics card, joined by a script, no pixel changed; the scene alone, no account. From the top: „Las — wataha”, II, III, „Las — wyręb”, II, each in its hour and weather.

- The character gathering sticks: ![The pack's ground and the clearcut](https://github.com/mariusznazar/screenshots/blob/dfb52dfc08c694d591e5d8143457cb4c6676f927/loop2/krajobrazy-map/slice-17-pack-and-clearcut.png?raw=true)
- A wolf's attack: ![The wolf on the pack's ground and the clearcut](https://github.com/mariusznazar/screenshots/blob/dfb52dfc08c694d591e5d8143457cb4c6676f927/loop2/krajobrazy-map/slice-17-wolf.png?raw=true)

## Files changed (347 added, 1 removed line)

- `src/browser/sim/data/landscape-pack.ts` (new, 177): kind `packGround`, „Wataha”, layouts `packGround1` to `packGround3`
- `src/browser/sim/data/landscape-clearcut.ts` (new, 157): kind `clearcut`, „Wyręb”, layouts `clearcut1`, `clearcut2`
- `src/browser/sim/data/scene-landscape.ts` (+6), `src/browser/main.ts` (+4), `README.md` (+1 −1), `guidelines/coding-content-data.md` (+2)
- `assets/sprites/pack-*.png` (13) and `assets/sprites/clearcut-*.png` (11), the two still pictures among them, drawn by `scripts/scene-stills.mjs`

No layout needs an exception; all five leave the seven places for props.

## Checks

Exit 0 each: `npm test --` with `tests/view/scene-landscape.test.mjs`, `tests/view/icons.test.mjs`, `tests/scene-stills.test.mjs`, `tests/sim/map-landscapes.test.mjs`, `tests/view/drawings-list.test.mjs`, `tests/view/scene-pictures.test.mjs`, `tests/view/map-landscape.test.mjs` (all the slice's *Checks*); beyond them `tests/view/scene-host.test.mjs`, `tests/quality/test_function_and_file_size.py`, `tests/invariants/test_sprite_file_content.py`; ESLint and Prettier on `src/browser/main.ts` and `src/browser/sim/data`; `npm run typecheck`; `python -B .the-way/elements/common/foundation_check.py` (0 errors). After these runs one comment of `landscape-clearcut.ts` changed; only Prettier was run again.

Not run: the full `npm test` (session rule), mutation tests. No test was written: the tests of the earlier slices read a new kind from the data. No check ran longer than 15 minutes.

**Exit 1, not of this slice:** `npm test -- tests/view/drawings-page.test.mjs` (1 of 13 fails) and `tests/view/drawings-unit.test.mjs` (2 of 26 fail). The failing cases are by name the three that `merge-3-report.md` gives for this slice's base f9ae2102 and leaves to slice 25a; I did not run them on the base again.

**Own-work check.** The requirement most likely missed: that the place shows everything its description names, in the weather of each map. No test holds it. It failed twice in the running game, and both were corrected and looked at again:

- A script that sorted the lists of things had dropped the last thing of each pack layout (the skull in I, the ribs in II and III). The layout rules passed, since each picture still stood in another layout. Restored; seen in the second run.
- Under the skull and the logs a block of plain snow colour, part of the picture, showed as a pale rectangle in fog and falling snow. The pictures now end at the snow on their foot.

## The walk

Windows 11, headless Chrome through Playwright CLI, `npm run local` at https://127.0.0.1:55441, 9.9 GB of memory free before it, no other CLI browser open. Renderer read from the game's own canvas on every map: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`. The clock was held by the browser tool. States were composed with the functions of the simulation. Each map in three states (minute 5, a wolf's attack, a discovery) in both widths: 30 entries.

What the user sees: the five maps show their own places instead of the forest.

| Case | By what | Verdict |
|---|---|---|
| The place is recognised, each map in its hour and weather | screenshots at 672 × 304 and 336 × 152 (page 360 px, touch) | Passed. Pack: boulder, ribs, skull, bones, tracks on trodden snow. Clearcut: stack, log, stumps, sawdust, far forest with a gap. In the blizzard of „Las — wyręb II” the far stumps and the stack are pale but readable; in the fog of „Las — wataha II” the boulder is pale and the bones faint |
| The layouts of a kind differ at a glance | same | Passed: the boulder left, middle, right; the stack left, right |
| Character, fire, props and wolf are seen | same, a wolf's attack on each map | Passed |
| „Las — wataha III”, night, 360 px: the character standing and moving, the wolf on snow | phone shots: standing at the right edge, at the sticks, running in the clearing, the attack | Passed; no light was changed |
| Nothing looks like a prop to gather | same | Passed. Logs are far thicker than the sticks, with cut faces. The nearest case is the heap of bones: ivory, wider than the sticks, behind the row of props |
| Plaques come out of a thing | shots 1080, 1200, 1350 ms after „Wznów”; 1200 seen at phone width | Passed: left from the boulder, the dead tree (II, III), the stack, the far forest; right from the dead tree, the boulder (II, III), the far forest, the stack |
| The still picture gives way without a jump on the first map | landscape pictures held back: 0 canvases and 1 still picture, then the scene and none; both shots by eye | Passed for „Las — wataha” on the final drawings; „Las — wyręb” compared by eye in the first run, before the last corrections |
| A map fetches only its own kind's pictures | requests of the page | Passed |
| Equal scale | the drawing code of `scripts/scene-stills.mjs`, all five layouts with props laid on | Passed: whole, places still recognised |
| Phone width | `innerWidth`, `scrollWidth` | Passed: 360 and 360 |
| Side observation | console | One error, a 404, as slices 16 and the merge saw; its address was not read |

**Not checked:** the running game at equal scale (a constant; the script was used); the specks and the gold of a completion on these maps, so the specks over sawdust are unseen (slice 23 measures the grounds); a real phone and other browsers.

**The frost** on the file colours of the still pictures, outer 16 pixels: outline or fill reaches 3:1 on 100 %, worst 3.22:1 (pack) and 3.34:1 (clearcut). Not measured on the lit scene.

## Choices

- **A ring of spruces, a dead tree and a few spruces on the pack's ground.** The description names none, but a clearing needs a forest around it. Cost if wrong: three pictures.
- **Bones stand as things, not as flat marks.** Drawn flat, the slant of the ground made planks of them. Cost: they lie behind the props only.
- **Two walls of forest for the clearcut,** the gap in another place in each, instead of one mirrored, since the light comes from the right. The two logs likewise. Flat patches and tracks alone are mirrored.
- **Clearcut trees at some 45 px and paler than the pack's,** so that the forest reads as far away.
- **The names „Wataha” and „Wyręb”** are those of the table under question 2 of the task.
- **The grids came from a painter script;** `grid.mjs` made each PNG, and the PNG is the only source.

## Other places that state what changed

Searched over the files git lists, without `foundations/`: "kinds of place drawn / so far", "drawn so far", `landscape-ravine`, `landscape-deep`, `landscape-edge`, "three / four kinds". Changed: the table of `guidelines/coding-content-data.md` and the sentence of `README.md`. Nothing else is made false.

Repeated code: none in the product; the two data files repeat the shape of the other kinds.

## Rest

- **Reaches beyond the dispatch:** `stage-landscape.ts` (first 230 lines: fog and strips), `landscape-edge.ts`, `landscape-words.ts`, `maps.ts` (keys, hours, weathers, resources), `tokens.css` (the frost); in the record, `executor-16-report.md`, `review-slice-16-report.md`, `executor-16-paint.mjs`, `-walk.mjs`, `-frost.mjs`, `merge-props.mjs` and `merge-3-report.md` (the form of a painter and a walk). My handoff names only the merge reports; the others I read all the same.
- **Working copies:** `.runs/executor-17/`, `.runs/screenshots/` and `.playwright-cli/` in the worktree, removed. Browser closed, local start stopped. Kept beside this report: `executor-17-paint.mjs`, `executor-17-walk.mjs`, `executor-17-props.mjs`, whose paths point at the removed directory.
- **Unread material:** `guidelines/styleguide-browser-view.md`: only its headings and "The screen of a map run"; `guidelines/coding-browser-module.md`: its first 80 lines; D-271: its first 60 lines. The change touches no style and no module of the view. `README.md` was changed by search.
- **Defects outside the slice:** none. **Searches not found or unclear:** none. **Questions:** none.
