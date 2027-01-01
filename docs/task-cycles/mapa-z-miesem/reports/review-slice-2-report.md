PASS f180135f696d31f7490198216dab112f2d42a1ce

# Review of Slice 2 (range 4c1995800..f180135f6)

No blocking finding. 0 Critical, 0 Important, 1 Minor, 0 out of scope.

## Findings

### Minor

1. `assets/icons/lynx.svg` and `assets/icons/stew.svg` bring two colours that no icon file held before: `#f2c14e` (eyes of the lynx) and `#6f9a3c` (green in the stew).
   - Why it matters: the section "Icons" of `.claude/skills/loop2-scene-art/SKILL.md` says "the colours are those the icon files already hold".
   - No effect on the player: both icons read at 96, 32 and 16 px. The task (To do 9) and the Goal ask for the grids the human chose, which hold these colours, so recolouring would depart from the sketch. Recommendation: keep as is.
   - Evidence: every other SVG of `assets/icons/` was searched for the two values; neither is there. The executor names this under Concerns.

## What was verified

- Animals: the sketch's own `group("A", …)`, run with a stub of its helper module, against the game frames laid at columns 210 and 192 on one ground line: the fed and the hungry composites are byte-identical (44 x 28 and 44 x 15). So pixels, palettes, the offset between mother and kitten (20 columns fed, 18 hungry, as the sketch) and the one-row difference of the feet agree.
- Icons: the grids STEW_A, LYNX and WALK against the three SVG files: identical. The action icon `walk-to-wanderers` and the lynx head have no drawn pixel on their edge other than `#17110d`; the stew is a thing and needs no edge.
- Sheets: both of two frames of one size (54 x 28 and 32 x 17); rows under the feet 1 and 0, the same in both frames of each sheet; alpha only 0 or 255; no log.
- Trust boundary: each PNG holds the chunks IHDR, IDAT and IEND and no byte after IEND; each SVG holds only `svg` and `path` with the attributes `xmlns`, `viewBox`, `shape-rendering`, `fill` and `d`, with LF endings. The tests of both invariants pass.
- `README.md` lists both sheets among the own drawings; `PACK_OF_SPRITE` holds both.
- The only failing case is the one the Goal names, and it differs by `stew` alone.
- Looked at (`.runs/review-slice-2/preview.png`, removed with the directory): both states on `lair-scene.png` beside the standing mage at column 144, at 1x and 2x, and the icons at 64, 32 and 16 px; the walk one on `#47702a`. Nothing covers anything. Scale against the mage: fed lynx 0.79 of its height, fed kitten 0.50. No light, weather or landscape of the new map, which does not exist yet.
- No reserved choice. No decision or invariant is written or changed by the range. No branch or value made for a test.
- The walk of the executor: one visible change (the icon of the action), left unchecked with a reason (no composed game yet; Slice 17). It agrees with the diff. No screenshot file is among the commits.

## Declined to judge

- The comment of `SCENE_FED` (`src/browser/sim/data/scene.ts`) still says "a log and, sitting on it": it is true of the current data, and the data of the lynxes are Slice 3's.
- The rule "The screen of a map run" of the styleguide names the layer "pień z wędrowcami": the lynxes reach the scene from Slice 3 on.
- Columns 210 and 192 against the props of the new map: Slice 3 writes them and the map is Slice 5's; not checked here.
- The running game with the new action icon: left to Slice 17, as the executor proposes.

## Checks

Free memory before the runs: 16.9 GB. `LOOP2_INVARIANT_PROCESSES=2`.

| Check | Exit | Result |
|---|---|---|
| `npm test -- tests/view/icons.test.mjs` | 1 | 46 of 47; the failing case is "each icon the data and the interface name exists as a file, and each file is named by one of them", for `stew` alone |
| `npm test -- tests/invariants/test_icon_file_content.py` | 0 | 2 tests |
| `npm test -- tests/invariants/test_sprite_file_content.py` | 0 | 6 tests, 76 s |
| `npm test -- tests/png-check.test.mjs` | 0 | 8 pass |
| `npm test -- tests/view/icon-credits.test.mjs` | 0 | 3 pass |
| `npm test -- tests/view/scene-pictures.test.mjs` | 0 | 14 pass |
| `npm test -- tests/view/fed-pictures.test.mjs` | 0 | 4 pass |
| `npm test -- tests/view/scene-figure.test.mjs` | 0 | 29 pass |
| `npm test -- tests/view/forest-variants.test.mjs` | 0 | 7 pass |
| `npx prettier --check` and `npx eslint` on `tests/view/icons.test.mjs` | 0, 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .runs/review-slice-2/layout.py` (kept as `reports/review-slice-2-probe.py`) | 0 | the two comparisons above; its inputs were copies of `zwierzeta.py` and `ikony.py` in `.runs/review-slice-2/` and the mage from `node scripts/mage-sprites.mjs --standing .runs/review-slice-2/mage.png` |
| `node .claude/skills/loop2-scene-art/sheet-frames.mjs measure` (mage and both sheets) | 0 | the sizes above |

Not run: the full set of tests (the rules of this computer; CI's run), and no browser.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `tests/view/scene-pictures.test.mjs`, `fed-pictures.test.mjs`, `scene-figure.test.mjs`, `forest-variants.test.mjs`: run, because they read `assets/sprites/` and new files there could break them.
- `.runs/project-refinement/pierwsza-mapa-kucharza/wedrowcy.py`, `put` and `high` only, read only: how the sketch lays a grid.
- The bounding boxes of `fed-old-man.png`, `fed-girl.png` and `fed-log.png`: the form the new sheets have to follow.

## Working copies

`.runs/review-slice-2/` (scripts, copies of the two sketch files, the standing mage, the preview, test logs): removed. The probe script stays beside this report; to run it again, make that directory with the two sketch files and the mage.

## Unread material

none

## Searches not found or unclear

none
