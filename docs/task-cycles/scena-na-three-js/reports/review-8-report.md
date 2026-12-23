PASS 770f3d86486343160e10bc345e15e6f60be48a3e

Slice 8, range c53aa48a..770f3d86. `git rev-parse HEAD` is the head of the range; the worktree was clean.

## Critical

None.

## Important

None.

## Minor

1. **`scripts/forest-scene.mjs:79-83` — at equal scale a rounding error repeats some columns of a tree and drops their neighbours.** `across` is divided by the drawn width and then multiplied by the picture's width. At equal scale both are 45 for the low pines, the pixel centre falls exactly on a source column, and `(13 / 45) * 45` comes out just under 13. All four low pines (234,110 · 183,111 · 139,112 · 60,114) then draw source columns 12 and 25 twice and never draw 13 and 26, where the scale is 1 and each column should appear once. The committed picture is in perspective, where such an exact hit is a tie between two equally near pixels, so it is not wrong. The case matters only for the screenshot at equal scale that the request shows. The executor's own-work check saw only that this picture "differs" from the committed one. A way out: compute the source column from `(x + 0.5 - left) * picture.width / size.width`, multiplying first, and redraw the file. Evidence: `reports/review-8-probe-equal-scale.mjs`, which repeats the script's formula.

2. **`tests/forest-scene.test.mjs:46-58` — no test holds that the committed file has pixels alone.** The test compares decoded pixels, and `decodePng` accepts any chunk. A `forest-scene.png` with an added `tEXt` chunk decodes to the same pixels, so all four cases would pass. D-271 says a sprite file holds pixels alone, this is the slice's trust boundary, and the tests of the fire, the mage's death, the wolf and the picture band do assert the chunk list `IHDR, IDAT, IEND` (`tests/view/scene-picture.test.mjs:942`, `:1428`, `:1773`, `:1807`). The committed file is clean today, and `encodePng` writes only those three, so this is missing coverage and not a present fault; `guidelines/testing.md` (Trust boundaries, D-273) accepts review in place of a standing test at this boundary. Evidence: `reports/review-8-probe-text-chunk.mjs`.

3. **`src/browser/tokens.css:218` — the source of `--scene-sky` cannot be found by a reader.** The comment names "the pictures of the forest shown with the design of this task", with no file or address; those pictures lie in the ignored `.runs/`. The styleguide's rule "Every value with its source" asks an agent's choice for the place the value was read from. The value itself is right: the designer's still picture has rgb 189, 172, 194. Slices 30 and 33 may replace the value, and its source with it.

## Declined to judge

- Contrast of the frost on the new sky, out of scope of this slice. `--scene-frost-outline` has 2.49:1 and `--scene-frost-fill` 2.04:1 against `#bdacc2`, before any tint; on the old picture the outline had 3.02:1 or more at the two points sampled. So between this slice and the later ones, the old scene shows frost at the top edge below the 3:1 of D-271. To do 10 of the task and Slice 33 of the plan measure it again, against the sky too, and change the tokens. It must not reach a merge as it stands.
- The places and number of the trees: data of Slice 7.
- `README.md:32` does not name `scripts/forest-scene.mjs`; what it says stays true, and the file is outside this slice's *Change*.
- The 8 errors of `foundation_check.py`: quotations of D-271 and D-315 in the old scene's tests, files this slice does not touch.

## What the review compared

- **The picture against the data.** I composed the picture again with a formula of my own (front to back, first opaque pixel wins). 67 of 51,072 pixels differ. The two formulas differ in the order of their arithmetic, and the probe counts exact ties between source pixels in perspective too; I did not trace each of the 67 to a tie. Size 336 × 152, 29 colours, chunks IHDR, IDAT, IEND, no bytes after the end.
- **Light, shadow, fog, tint, props, fire:** none in the picture, by eye and by the colour test.
- **Hostile input at `assets/sprites/**`:** the script reads with `decodePng`, which checks checksums, chunk lengths, a pixel limit and the inflated size, and refuses with a message; read in the code, not exercised here. A changed pixel of the committed file fails the first case. A source tree of another size than the data fails `tests/view/scene-landscape.test.mjs`. All six trees have alpha 0 or 255 alone. The script takes one argument, an existing directory, and writes one fixed name into it.
- **D-551, D-553, D-271:** the same trees from the same data and the same far scale; the sky's colour is read from the token file and stands in no game data; pictures moved with no new colour.
- **node-script rules:** the built game is imported inside a function, so an import does nothing; the refusal gives `usage:` and code 2. The rule's test is an expected failure and would hide a break by this file, so I judged this from the code.
- **Code made to pass a test:** none found. **Reserved choice:** none. **Screenshot in the commits:** none. **Changed invariant test:** none.
- **Author's walk:** its judgment that the change alters what a user sees is right. I did not repeat the walk in a browser.
- **Other places that state what changed:** searched `forest-scene` and `scene-sky` over tracked files; nothing false found.

## Checks

- `npm test -- tests/forest-scene.test.mjs`: exit 0, 4 pass
- `npm test -- tests/invariants/test_design_token_sources.py`: exit 0
- `npm test -- tests/invariants/test_node_script_rules.py`: exit 0, "OK (expected failures=1)"
- `npm test -- tests/invariants/test_cross_part_imports.py`: exit 0
- `npm test -- tests/view/icons.test.mjs`: exit 0, 51 pass
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 8 errors, none names a file of this slice
- Beyond the section: `npm test -- tests/craftsman-sprites.test.mjs` 18 pass, `npm test -- tests/view/scene-landscape.test.mjs` 11 pass, `npm test -- tests/invariants/test_application_build_output.py` "OK", 9 tests in 55 s (read from their output; exit codes not recorded)
- Probes, run from the worktree's root after `npm run build`: `node .runs/task-cycles/scena-na-three-js/reports/review-8-probe-equal-scale.mjs`, `...-text-chunk.mjs`, `...-recompose.mjs`: ran to the end
- Not run: the full gate and `progression` (handoff); the game in a browser, which the executor walked; the failure of the new test before the script existed, taken from the executor's report.
- No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/sim/data/scene-landscape.ts`, `src/browser/view/scene-depth.ts`, `tests/view/scene-landscape.test.mjs`: the data and scale the script draws from.
- `.claude/skills/loop2-scene-art/image.mjs`, `png.mjs`: the reader and writer at the trust boundary.
- `tests/view/scene-frost-contrast.test.mjs`; greps for frost and sky in `task.md` and `spec.md`, and for frost in `plan.md`: who owns the frost's contrast on the sky. `plan.md` is a file of the record directory the handoff does not name; I read only the grep's lines.
- `reports/(a screenshot, designer-forest-wall-still-336x152, not kept in the record)`: whether the token has the designer's colour.
- `scripts/test.py`, `scripts/test-node-file.mjs`, the head of `tests/invariants/test_node_script_rules.py`, `README.md:32`, the old `forest-scene.png` of c53aa48a.

## Working copies

`.runs/review-8/` held probe scripts, a log and the old picture; removed. No worktree was made. The three probes named above stay in `reports/`.

## Unread material

Read in part: `guidelines/styleguide-browser-view.md` (the rule on sources of values, and a search for the lines on the scene and on pictures), `guidelines/coding-browser-module.md` (lines 1-80; the slice changes no module of the view), `guidelines/testing.md` (from the start into the table of permissions under Trust boundaries, and the changed lists), `src/browser/tokens.css` (the head and the tokens of the scene, the ranges the section names), and the middle of `tests/craftsman-sprites.test.mjs` and `scripts/craftsman-sprites.mjs`, which the output cut. `guidelines/coding.md`, `guidelines/coding-node-script.md`, `.claude/skills/loop2-scene-art/SKILL.md` and the part-map skill: whole.

## Searches not found or unclear

none
