PASS f1462047b77e0056a76e1664d15d7f74b22f8d10

# Review — slice 19, Pustkowie and the den (28d3b3e4..f1462047)

## Findings

Critical: none. Important: none.

### Minor

1. **The plaques of a discovery in „Pustkowie — legowisko” were not looked at on the final layout.** `src/browser/sim/data/landscape-den.ts`, `den1`, `plaques` (96,34 and 290,72). The slice asks for a look at each layout. The author's report says that the ledge and both points moved after the only look. The rule test passes (each point is on an opaque pixel in the upper half of a thing, on its own side, at both scales), so the risk is only of appearance. One shot at the walk of the whole change closes it.
2. **The ribs and the low rock of `den1` nearly vanish in the dust of that map.** `landscape-den.ts`, `things` of `den1`, ribs at line 111 and slab at line 108. In `executor-19-look-pc.png` (`wastelandDen-walk-350`) both have almost the colour of the haze behind them; the report calls them "pale but readable". The place is still recognised by the ledge, the dark cave and the near bones, so no requirement is missed. Moving the ribs nearer, as was done for the broad tree of `wasteland3`, would help.
3. **The right limb of the broad tree is shaded from below.** `assets/sprites/wasteland-tree-broad.png`: the upper side of the limb is dark and its lower side light, while the trunks and rocks are lit from the right and the ledge from above. Seen at four times the size; hardly noticed at the size of the scene.

## Declined to judge

- The dust of a missed gathering nearly lost over the bush: the slice asks only that it be reported for Slice 23, and it is.
- A guard against a picture traced from a pack: no pack sheet is in the repository, so it cannot be compared; the scripts that painted the grids lie in `reports/`.

## Trust boundary, `assets/sprites/**`

- All 19 new files parsed chunk by chunk with `review-slice-19-png.py`: only IHDR, IDAT and IEND, every CRC right, no byte after IEND, alpha only 0 or 255, 4 to 29 colours; sizes equal those in the data; each file named once in README.
- Crafted input: `test_sprite_file_content.py` puts a PNG with a text chunk and a non-PNG with the extension `.PNG` into a copy of the tree; both builds refuse them by name. It passes at this head. The slice changes neither the check nor the build.

## Against the task, foundation and guidelines

- Kinds, names and content agree with the table of question 2: empty flat horizon with three single dry trees; ledge, dark cave mouth, bones; rusty earth with hoarfrost and no snow. The dried puddle is an addition beyond the table, named by the author; harmless.
- D-622: elements hold no size; each layout belongs to one map; no room exception; layouts of one kind differ at a glance. D-314, D-271 (own drawings, frost measured by the author at 3.09 or more) and D-415 (numbers and pictures shown) are kept. I did not repeat the measure of the frost.
- No test was changed. No code made for a test, no reserved choice, no screenshot among the commits.
- The tables in `main.ts`, `scene-landscape.ts`, README and `coding-content-data.md` all hold both kinds. The author's judgment that the change alters what a user sees agrees with it, and each case left unchecked has a reason or is named.

## Checks

| Command or method | Result |
|---|---|
| `npm test -- tests/view/scene-landscape.test.mjs` | exit 0, 26 pass |
| `npm test -- tests/view/icons.test.mjs` | exit 0, 53 pass |
| `npm test -- tests/scene-stills.test.mjs` (redraws the stills and compares pixels) | exit 0, 12 pass |
| `npm test -- tests/sim/map-landscapes.test.mjs` | exit 0, 7 pass |
| `npm test -- tests/view/drawings-list.test.mjs` | exit 0, 25 pass |
| `npm test -- tests/view/scene-pictures.test.mjs` | exit 0, 13 pass |
| `npm test -- tests/view/map-landscape.test.mjs` | exit 0, 6 pass |
| `npm test -- tests/invariants/test_sprite_file_content.py` | exit 0, 6 tests |
| `python -B png.py` | exit 0, as above |
| `python -B sheet.py`, the standing drawings at four times the size, and mean light of left and right halves | right half lighter in all six measured |
| The author's three picture sheets, looked at | the five maps recognised; character, bear and bush seen at both widths, by night too |

Not run by me: the game in a browser (I judged the author's shots, so the look rests on them); lint, types and file size (the author's results); the full suite, which is CI's. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

`tests/view/layout-rules.mjs`, the start of `tests/scene-stills.test.mjs` and of `test_sprite_file_content.py`, to see what they hold; the rows of these maps in `maps.ts`; the author's `executor-19-layout.mjs` and picture sheets.

## Working copies

`.runs/review-slice-19/` held two scripts, their picture and a test output; removed. The scripts are kept here as `review-slice-19-png.py` and `review-slice-19-sheet.py`; the paths they write to point at the removed directory. No worktree was made.

## Unread material

`guidelines/styleguide-browser-view.md` (searched for the scene only), `guidelines/coding-browser-module.md`, the ranges of `loop2-scene-art/SKILL.md` (searched for light only) and `loop2-play/SKILL.md`, `scene-depth.ts`, `scene.ts`; the first part of `guidelines/coding.md`, its table of kinds, in part. The slice adds only data, pictures and two imports to `main.ts`.

## Searches not found or unclear

none
