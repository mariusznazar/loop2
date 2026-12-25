# Report: slice 7, the leather and the fur kaftan on both characters

**Status:** done

## Commit and files


Commit `56b2e69a`. Lines added and removed, "-" for a PNG:

```
2	2	README.md
-	-	assets/sprite-sources/craftsman/fur-tunic.png
-	-	assets/sprite-sources/craftsman/leather-tunic.png
1	1	assets/sprite-sources/craftsman/parts.json
-	-	assets/sprite-sources/mage/fur-tunic.png
-	-	assets/sprite-sources/mage/leather-tunic.png
1	1	assets/sprite-sources/mage/parts.json
-	-	assets/sprites/craftsman-fur-tunic-parts.png
-	-	assets/sprites/craftsman-fur-tunic.png
-	-	assets/sprites/craftsman-leather-tunic-parts.png
-	-	assets/sprites/craftsman-leather-tunic.png
-	-	assets/sprites/mage-fur-tunic-parts.png
-	-	assets/sprites/mage-fur-tunic.png
-	-	assets/sprites/mage-leather-tunic-parts.png
-	-	assets/sprites/mage-leather-tunic.png
5	1	src/browser/sim/data/worn-things.ts
13	10	tests/view/drawings-list.test.mjs
9	1	tests/view/drawings-page.test.mjs
8	0	tests/view/icons.test.mjs
```

## The drawings

- **Leather** (`leather-tunic`): orange-brown; short sleeves that end above the elbow in a light seam, the forearm bare; a laced front, a dark belt with a buckle, a skirt with a slit. The mage's skirt ends two rows below the fibre kaftan's.
- **Fur** (`fur-tunic`): grey-brown; wider body and sleeves with a ragged outline; light fur at the collar, the front edge, the cuffs and the ragged hem.
- The fibre one is unchanged: its material and its finished files show no difference in git.
- Each drawing was written pixel by pixel as rows of letters. For the mage, in each item: four near arms, a straight far arm and three torsos. For the craftsman: four near arms and three torsos, and in fur a straight far arm too. Every other far arm is the near one with its shades darker. The letters were made PNG with `grid.mjs to-png`.
- `to-png` warned of no stray pixel. Its one warning, "the lowest pixel is not on the last row", is expected, since the last rows of the picture are the empty bottom of the arm cells.

First frame of standing, whole figure with the starting hat and trousers. "Outline" counts the pixels filled in one and empty in the other:

| Pair | Mage: outline / all differing pixels | Craftsman |
|---|---|---|
| fibre and leather | 14 / 140 | 12 / 130 |
| fibre and fur | 26 / 150 | 22 / 154 |
| leather and fur | 20 / 158 | 28 / 154 |

Boxes in that frame: the mage x 21-42, y 30-63 in every kaftan, as in the starting clothes; the craftsman x 26-39, y 35-63, in fur x 25-40.

## Checks

| Command | Exit code |
|---|---|
| `npm test -- tests/view/worn-layers.test.mjs` | 0, also in a second run on the final files |
| `npm test -- tests/view/scene-figure.test.mjs` | 0 |
| `npm test -- tests/mage-sprites.test.mjs` | 0 |
| `npm test -- tests/craftsman-sprites.test.mjs` | 0 |
| `npm test -- tests/view/icons.test.mjs` | 0 |
| `npm test -- tests/view/drawings-list.test.mjs` | 1, then 0 after its list of layers was brought to the data |
| `npm test -- tests/view/drawings-page.test.mjs` | 1, then 0 after its list of outfits was brought to the data |
| `npm test -- tests/view/drawings-unit.test.mjs` and `tests/view/drawings-motion.test.mjs` | 0 and 0 |
| `npm test -- tests/invariants/test_sprite_file_content.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py`, through the queue | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| Prettier on `worn-things.ts` and the changed tests; ESLint on `worn-things.ts` and the two drawings tests | 0 and 0 |

The two failing tests were not run on the base: the cause is this slice's own data, as "Choices and adaptations" says.

Not run: the full gate, as `common.md` says. No test was written first: the existing tests read the new items from the data. No check ran longer than 15 minutes.

## Own-work check

The requirement most at risk: a wider kaftan leaves the frame or the standing envelope. The joining refused twice while I drew (the mage's fur torso in frame 6 of dying, the craftsman's fur far arm in frame 7), and I redrew both. `worn-layers.test.mjs` then passed; it holds columns 20-44 and rows 30-63 in standing, the lowest row of the box, and the parts and depths of the place. A temporary script also found no pixel of the bare torso uncovered from row 22 of the cell down.

## The walk

The drawings page built by `npm run drawings -- --build-only` and served from `dist/drawings` at `http://127.0.0.1:53977/rysunki/`; headless browser of Playwright CLI 0.1.22, Windows 11. At 2x each row was sampled 24 times, at least 170 ms apart, and I looked at up to five of the most different frames of the figure facing right. Beside that I looked at one frame of each row with both facings: at 2x for both items on both characters, at 1x for the mage in fur and the craftsman in leather.

| Case | By what | Verdict |
|---|---|---|
| The page offers "kaftan ze skóry", "kaftan z futra" and a full outfit for each kaftan | the options read from the page | pass |
| Every movement but the bend, 58 rows a character, is drawn in each item on both characters | canvases read from the page: none blank at 1x or 2x, each of the 58 changes over time | pass |
| No kaftan is hidden by a part it should cover, nor stands off the body | the frames above, by eye | pass |
| Dying is grey in both items and reaches the lying frame | the frames above | pass |
| The three kaftans are told apart at 1x and 2x | all frames of the four sheets joined by the script, on a light and a dark ground, by eye, and the numbers above | pass |
| Side observation | the console | only a 404 of `favicon.ico`, which my temporary server did not have |

What I did not check: frames that fell between the samples; the mage in leather and the craftsman in fur by eye at 1x in the browser (their canvases were read there, and I saw them at 1x in the joined sheets); the fibre kaftan in the browser (unchanged); the phone layout; another browser. The bend row stays in the starting clothes by design.

Left to Slice 23: the walk of these two items in the game (`task.md` line 70).

No screenshot was kept or published.

## Reaches beyond the dispatch

- `scripts/mage-sprites.mjs`, `scripts/craftsman-sprites.mjs`, `grid.mjs`: the form of the materials and what the commands refuse.
- `src/browser/sim/data/items.ts`, the rows of the three kaftans: their names and what they are made of.
- `scripts/drawings.mjs`, `tests/view/drawings-list.test.mjs`, `tests/view/drawings-page.test.mjs`: the walk and the two failing tests.
- The end of `executor-6-report.md`, to see how the previous walk was made. `common.md` allows only the files of the record the handoff names, and mine does not name this one, so I should not have opened it. Nothing in this slice rests on it.

## Choices and adaptations

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| Leather with short sleeves and a belt, fur wide and ragged with light trim | long sleeves in all three, differing by the hem alone | redraw the materials and run the two scripts |
| The far arm takes the near arm's shape in darker shades, save the straight one where it needs a shape of its own | every far arm drawn anew | redraw one cell |

- **Changed outside my *Change*:** `tests/view/drawings-list.test.mjs` and `tests/view/drawings-page.test.mjs`. Both write out the layers or the outfits of the data, and the *Goal* asks that the page offer the new items. The plan names the first under *Checks* only and does not name the second. The layers now stand in one constant, `LAYERS`, in `drawings-list.test.mjs`.
- **For the later slices:** each one that adds a worn item has to extend `LAYERS`, and the list of outfits in `drawings-page.test.mjs`.

## Working copies

`.runs/executor-7/` (grids, scripts, sheets, the server) is removed, as is `.playwright-cli/`; the browser session is closed and the server stopped. The grids are not kept: `grid.mjs to-grid` makes them again from the PNG materials.

## Other places that state what changed

Searched the tracked files outside `.the-way` and `assets/` for `fiber-tunic`, `fiberTunic`, "kaftan z włókna", "fibre kaftan", "worn layer" and "the three kaftans".

- Changed: `README.md`, point 2 of the list and the section on the mage made of parts; `PACK_OF_SPRITE` in `tests/view/icons.test.mjs`; the two tests above (outside my *Change*).
- Left as it is: `scripts/mage-materials.mjs:8` names `fiber-tunic.png` as an example only. The other hits are made-up test figures or the item's own data.
- The scripts name the eight old files (`idle`, `run`, `death` and `parts` of both characters) as obsolete; they stay for Slice 21. They named no other.

No code was taken over.

## Unread material

- `README.md` and `tests/view/icons.test.mjs`, which I changed, were read in the passages I changed and not whole.
- A few lines were cut from the printed output of long ranges, such as the *Scope* line of D-271 and part of the table of kinds in `guidelines/coding.md`.

## Searches not found or unclear

none
