PASS b512061fa829b928b41ab3d1e03d0d28b94a4333

Range f1462047..b512061f, slice 20. HEAD was the given head.

## Findings

### Critical, Important

None.

### Minor

1. **On „Zbocze — grań II" the drop is hardly told from the rock under it.** `src/browser/sim/data/landscape-ridge.ts`, layout `ridge2`, with `assets/sprites/ridge-edge-right.png`. In the blizzard the rock of the edge takes the tone of the sky, so near the middle only the rim of snow shows where the ridge breaks off. Measured on the author's final picture at 1280 px, mean relative luminance down one stripe of 8 px: sky of the drop 0.40 to 0.43, rim 0.57, rock below it 0.43 to 0.45. On „Zbocze — grań" the same stripe gives 0.37 against 0.15 to 0.20. Point 4 of *To do* wants what the table puts far away to stay visible. It does, by the rim, the peaks and the darker shoulder on the right, so the place is recognised and this does not block. The author names the faint edge too. A darker shade of the rock near the rim would help; no threshold applies (D-415).

### Out of scope

None.

## What was checked against the task

- **Trust boundary.** All 26 PNG files parsed by a parser of my own: chunks IHDR, IDAT, IEND only, right checksums, nothing after IEND or after the pixel stream, mode 100644, size equal to the size in the data, alpha 0 or 255 only, one colour under transparent pixels (no hidden picture). 4 to 16 colours a drawing, 34 in each still. The build's check refuses a crafted copy of `slope-pine.png` with a text chunk, with bytes after IEND, cut short, with a false width, and HTML named as PNG.
- **Traced from no pack.** The author's drawing scripts in `reports/` (`brush`, `rock`, `slope`, `ridge`) import no picture library and open no picture; shapes come from code. The drawings, looked at enlarged, resemble no picture of a pack in `assets/sprites/`.
- **Content.** Zbocze: rising slope, rocks, dwarf pines, snow with flat rock. Ridge: broken edge, sky, peaks, no tree, on rock, ice and snow. Large things stand elsewhere in each of the three layouts of a kind.
- **No likeness to a prop.** Standing rocks are brown on Zbocze and clearly taller than the bush; the other rock lies flat. The grey stone stays distinct in all three maps.
- **Rules of layouts.** No fault in all 29 layouts at both scales, no exception listed. Four layouts I broke on purpose are refused under rules 1, 2, 3, 4 and 5. Every standing thing has its foot at line 117 or farther.
- **Light.** The sun stands on the right (`src/browser/view/stage-light.ts:36`); right-hand faces are the lighter ones and nothing is mirrored.
- **Night.** On „Zbocze — grań III" at 360 px the mage standing, bending and beside the wolf is readable on the author's pictures.
- **Other texts.** README names all 26 files and the guideline lists both data files. My own search for the old wording finds only `src/browser/view/map-landscape.ts:19-31` and `tests/view/drawings-page.test.mjs:429`. The first is Slice 21's by the plan; the second is still a true comment on what the test catches.
- **Guidelines, reserved choices, code made for a test.** No departure, none taken, none found. No test and no foundation entry changed; no screenshot committed.
- **The author's walk.** Its cases follow from the slice and unchecked ones are named. The author states that a browser once ran beside another session's: a breach of the session's rule, not a defect of the change.

## Declined to judge

- `STAND_IN_UNTIL_THE_LAST_KIND` and the types `Partial` that are no longer needed: the plan gives them to Slice 21.
- The dust of a missed gathering hardly seen on two maps: the author passes it to Slice 23.

## Checks run

| Check | Result |
|---|---|
| `npm test --` each of `tests/view/scene-landscape.test.mjs`, `tests/view/icons.test.mjs`, `tests/scene-stills.test.mjs`, `tests/sim/map-landscapes.test.mjs`, `tests/view/drawings-list.test.mjs`, `tests/view/scene-pictures.test.mjs`, `tests/view/map-landscape.test.mjs` | exit 0 each |
| `npm test -- tests/invariants/test_sprite_file_content.py` | exit 0, 6 tests |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `node .runs/task-cycles/krajobrazy-map/reports/review-slice-20-probe.mjs` | exit 0; crafted files and broken layouts refused |
| My PNG parser over the 26 files | all clean |
| Look at the drawings enlarged and at the author's three pictures, parts enlarged | as above |

**Not run, so unverified by me:**

- The running game in a browser. The look rests on the author's pictures, which I judged myself; the name of the graphics card, the held clock, the frost measures and the contrast of the mage are the author's word.
- The wolf on „Zbocze" I and the craftsman played as the character, which the author left unchecked too.
- Typecheck, ESLint, Prettier and the test of sizes: the author's word, and CI's to repeat. The full `npm test`: CI is the gate.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `tests/view/layout-rules.mjs` and `scripts/png-check.mjs`: what the tests and the build really hold.
- `src/browser/view/stage-light.ts`, the lines on the sun: the side of the light.
- The author's scripts and pictures `executor-20-*` in `reports/`: evidence for his claims.
- The plan's sections of slices 21 and 22a: who removes the stand-in and who changes the styleguide.

## Working copies

`.runs/review-slice-20/` in the worktree held a parser script, enlarged pictures and a test log; removed. The probe is kept as `reports/review-slice-20-probe.mjs`. No worktree was made.

## Unread material

- `guidelines/styleguide-browser-view.md`: read whole only the section "The screen of a map run".
- `guidelines/coding-browser-module.md`: only the start and a part of its table of files.
- `src/browser/view/scene-depth.ts`, `src/browser/sim/data/scene.ts:1-66` and `README.md` outside the diff: not opened; the layout rules that import the first two were run.

## Searches not found or unclear

None.
