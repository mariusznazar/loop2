# executor-2, slice 2

**Status:** done

## Commit and files

- `516556c9` feat: draw the first craftsman, the smith, in parts, plain and in the kaftan (not pushed)
- `assets/sprite-sources/craftsman-1/`: `body.png`, `start.png`, `kaftan.png` (binary), `parts.json` +216, `frames.json` +632
- `assets/sprite-variants/characters/craftsman/1/` and `1-kaftan/`: `idle.png`, `run.png`, `bend.png`, `death.png` (binary), `variant.json` +8 each

All files are new; nothing made before changed, and no obsolete output existed.

## The drawing

- The smith: dark short hair, a one-line cream headband, a short beard, a rust shirt with a lighter
  rolled cuff, bare forearms one pixel wider than the wrist, a leather apron with a bib to the
  thigh, a dark tie with one brass pixel, grey-brown trousers, short dark boots.
- Every material has the edge colour and three over it. The kaftan holds all 7 colours of mage 2's.
- Drawn: torso upright, leaning, stooped; head level, bowed, raised (eyes closed in `raised`); arm
  straight, slanted, bent, folded; leg straight, ahead, behind, bent. No further drawing.

## Pictures for the reviewer (ignored, in `reports/`)

- `the preview picture executor-2-hands.png, kept in the ignored record only`: every frame with both hand points, near hand magenta, far hand green; from
  the top idle, run, bend, death plain, then the same in the kaftan, frames in reading order
- `the preview picture executor-2-compare.png, kept in the ignored record only`: today's craftsman, mage 2, craftsman 1, craftsman 1 in the kaftan, mage 2
  in the kaftan, standing, with their silhouettes under them
- `executor-2-own.mjs`: the own-work check, run from the worktree's root

## Measured numbers of every frame

Columns and lines count from 0, both ends included. "Clear" gives the clear pixels closed in by the
figure or by the figure and the ground, then the clear pixels with a figure pixel on both sides on a
line or a column.

| Frame | Width x height | Columns | Lines | Middle | Near hand | Far hand | Clear |
|---|---|---|---|---|---|---|---|
| idle 1 | 18 x 32 | 24-41 | 32-63 | 32.5 | 26,53 | 38,53 | 8 / 6 |
| idle 2 | 18 x 32 | 24-41 | 32-63 | 32.5 | 26,54 | 38,54 | 7 / 6 |
| idle 3 | 18 x 31 | 24-41 | 33-63 | 32.5 | 26,54 | 38,54 | 7 / 5 |
| idle 4 | 18 x 31 | 24-41 | 33-63 | 32.5 | 26,53 | 38,53 | 8 / 7 |
| run 1 | 30 x 31 | 17-46 | 33-63 | 31.5 | 19,52 | 44,49 | 1 / 3 |
| run 2 | 24 x 32 | 24-47 | 32-63 | 35.5 | 26,53 | 45,51 | 0 / 4 |
| run 3 | 21 x 31 | 20-40 | 33-63 | 30 | 32,49 | 31,52 | 0 / 1 |
| run 4 | 18 x 32 | 24-41 | 32-63 | 32.5 | 33,51 | 38,53 | 0 / 2 |
| run 5 | 28 x 30 | 20-47 | 34-63 | 33.5 | 26,55 | 45,53 | 0 / 0 |
| run 6 | 32 x 30 | 17-48 | 34-63 | 32.5 | 19,53 | 46,52 | 1 / 2 |
| bend 1 | 25 x 22 | 19-43 | 42-63 | 31 | 33,61 | 38,61 | 7 / 4 |
| bend 2 | 25 x 21 | 19-43 | 43-63 | 31 | 35,59 | 37,61 | 23 / 1 |
| bend 3 | 24 x 28 | 24-47 | 36-63 | 35.5 | 33,53 | 45,53 | 1 / 2 |
| bend 4 | 18 x 32 | 24-41 | 32-63 | 32.5 | 26,53 | 38,53 | 8 / 6 |
| bend 5 | 24 x 28 | 24-47 | 36-63 | 35.5 | 33,53 | 45,53 | 1 / 2 |
| bend 6 | 25 x 23 | 19-43 | 41-63 | 31 | 32,61 | 39,60 | 1 / 5 |
| death 1 | 24 x 32 | 19-42 | 32-63 | 30.5 | 26,43 | 40,51 | 8 / 9 |
| death 2 | 25 x 30 | 19-43 | 34-63 | 31 | 28,44 | 41,49 | 0 / 3 |
| death 3 | 27 x 25 | 18-44 | 39-63 | 31 | 23,59 | 42,57 | 0 / 0 |
| death 4 | 30 x 22 | 17-46 | 42-63 | 31.5 | 33,61 | 44,60 | 0 / 2 |
| death 5 | 30 x 21 | 16-45 | 43-63 | 30.5 | 39,60 | 43,61 | 50 / 1 |
| death 6 | 37 x 15 | 11-47 | 49-63 | 29 | 41,58 | 45,57 | 0 / 0 |
| death 7 | 32 x 16 | 14-45 | 48-63 | 29.5 | 24,50 | 42,61 | 0 / 2 |
| death 8 | 32 x 15 | 14-45 | 49-63 | 29.5 | 24,51 | 42,61 | 0 / 1 |
| idle-kaftan 1 | 18 x 32 | 24-41 | 32-63 | 32.5 | 26,53 | 38,53 | 8 / 6 |
| idle-kaftan 2 | 18 x 32 | 24-41 | 32-63 | 32.5 | 26,54 | 38,54 | 7 / 6 |
| idle-kaftan 3 | 18 x 31 | 24-41 | 33-63 | 32.5 | 26,54 | 38,54 | 7 / 5 |
| idle-kaftan 4 | 18 x 31 | 24-41 | 33-63 | 32.5 | 26,53 | 38,53 | 8 / 7 |
| run-kaftan 1 | 30 x 31 | 17-46 | 33-63 | 31.5 | 19,52 | 44,49 | 2 / 7 |
| run-kaftan 2 | 24 x 32 | 24-47 | 32-63 | 35.5 | 26,53 | 45,51 | 0 / 4 |
| run-kaftan 3 | 21 x 31 | 20-40 | 33-63 | 30 | 32,49 | 31,52 | 0 / 4 |
| run-kaftan 4 | 18 x 32 | 24-41 | 32-63 | 32.5 | 33,51 | 38,53 | 0 / 2 |
| run-kaftan 5 | 28 x 30 | 20-47 | 34-63 | 33.5 | 26,55 | 45,53 | 0 / 0 |
| run-kaftan 6 | 32 x 30 | 17-48 | 34-63 | 32.5 | 19,53 | 46,52 | 2 / 5 |
| bend-kaftan 1 | 25 x 22 | 19-43 | 42-63 | 31 | 33,61 | 38,61 | 8 / 4 |
| bend-kaftan 2 | 25 x 21 | 19-43 | 43-63 | 31 | 35,59 | 37,61 | 26 / 1 |
| bend-kaftan 3 | 24 x 28 | 24-47 | 36-63 | 35.5 | 33,53 | 45,53 | 1 / 3 |
| bend-kaftan 4 | 18 x 32 | 24-41 | 32-63 | 32.5 | 26,53 | 38,53 | 8 / 6 |
| bend-kaftan 5 | 24 x 28 | 24-47 | 36-63 | 35.5 | 33,53 | 45,53 | 1 / 3 |
| bend-kaftan 6 | 25 x 23 | 19-43 | 41-63 | 31 | 32,61 | 39,60 | 1 / 6 |
| death-kaftan 1 | 24 x 32 | 19-42 | 32-63 | 30.5 | 26,43 | 40,51 | 8 / 10 |
| death-kaftan 2 | 25 x 30 | 19-43 | 34-63 | 31 | 28,44 | 41,49 | 0 / 4 |
| death-kaftan 3 | 27 x 25 | 18-44 | 39-63 | 31 | 23,59 | 42,57 | 0 / 1 |
| death-kaftan 4 | 30 x 22 | 17-46 | 42-63 | 31.5 | 33,61 | 44,60 | 0 / 2 |
| death-kaftan 5 | 30 x 21 | 16-45 | 43-63 | 30.5 | 39,60 | 43,61 | 51 / 0 |
| death-kaftan 6 | 37 x 15 | 11-47 | 49-63 | 29 | 41,58 | 45,57 | 0 / 0 |
| death-kaftan 7 | 32 x 16 | 14-45 | 48-63 | 29.5 | 24,50 | 42,61 | 0 / 2 |
| death-kaftan 8 | 32 x 15 | 14-45 | 49-63 | 29.5 | 24,51 | 42,61 | 0 / 1 |

Trousers seen under the clothes, lines of each of the four standing frames: plain near 6, 5, 5, 6 and
far 7, 6, 6, 7; in the kaftan near and far 6, 5, 5, 6.

Against *Goal*: standing 31 to 32 high and 18 wide, plain and in the kaftan, middle 32.5; `run` and
`bend` reach no higher than line 32; every frame ends on line 63; `death` stays in columns 11 to 47.
Frames 7 and 8 of `death` have no gap between limbs: the one or two clear pixels of the last column
are a dent in the outline between the hair and the shoulder and the notch between the soles.

## Checks

- `node scripts/craftsman-variants.mjs` exit 0; `git status --short` listed only the files of *Change*
- `npm test -- tests/craftsman-variants.test.mjs` exit 0, 8 of 8, run on the final files
- the `readDrawingVariants` command exit 0: `1` and `1-kaftan`, all 64 x 64, idle 4, run 6, bend 6, death 8
- `sheet-frames.mjs measure` on the four sheets of `1` and of `1-kaftan`, exit 0 twice; the same
  numbers as the table, right and lower edge one past
- `npx prettier --check` on `parts.json` and `frames.json`: first exit 1 (the list `order` in
  `parts.json` over several lines); the drawing code now writes it on one line; exit 0
- `python -B .the-way/elements/common/foundation_check.py` exit 0, 0 errors
- Previews of all eight sheets and the comparison with mage 2 and today's craftsman: looked at
- No test was written: the slice adds pictures, and the committed test already holds them equal to
  their materials.
- Not run: the full `npm test` (the handoff forbids it).

**Own-work check.** The requirement most likely missed: the kaftan hides the starting clothes and the
bare torso whole. The drawing code refuses a torso or arm whose body shows beside the kaftan, the fist
apart; `node .runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/executor-2-own.mjs` finds
no colour of the shirt, the apron or the linen under them in any frame of `1-kaftan`. It also shows
every edge pixel above line 63 in an edge colour, no half-transparent pixel, and no pixel with the
colour today's craftsman has at that place. Exit 0.

**Walk.** None here: the change shows only on the drawings page, whose walk slice 7 takes over
(*To do* 4 and the night of *To do* 5), as the slice says. No screenshot of the running page was made
for the same reason; that is unchecked here.

## For the next two craftsmen

`.runs/drawing-code/craftsman/` (ignored, kept):

- `kit.mjs`: general; shapes, shading and outline, writing of the materials, bounds, previews
- `shared.mjs`: the colours of the kaftan, the skin, the linen, the eyes
- `craftsman-1.mjs`: what is this craftsman's alone: colours, drawings, points, frames
- `look.sh <label>`: draws, joins and compares one craftsman; `compare.mjs` does the comparison

Two agents side by side: `craftsman-variants.mjs` joins every craftsman directory at once, so in one
worktree a run of one agent also writes the other's half-made variants or refuses because of them.

## Choices

- Shade by the place in the run of a material on its line (dark behind, light in front), by code, as
  the mage's light falls. Rejected: every shade by hand, slower and uneven between frames. If wrong,
  one function changes.
- Legs apart by one column in standing. Rejected: legs together, which made the figure one block.
- The kaftan's sleeves are as wide as the arms, so the standing figure stays 18 wide, not 21.
- In `leaning` the hips stand closer than in `upright`, so both halves of the step are equally long.
- Lying on the front, the near arm along the back. Rejected: the arm slanted back, which stood up as a lump.
- `bend` 4 is the standing figure, the one rise of the loop.

## Other places that state what changed

None. `README.md` and the part map already describe `craftsman-<label>` in general, since slice 1;
searched `sprite-variants`, `sprite-sources` and `craftsman-1` in `README.md`, `foundations/part_map.md`
and `assets/sprite-variants/README.md`.

## Reaches beyond the dispatch

- `git show 79135d51:src/browser/sim/data/figure-parts.ts`, named in *Goal* but not in *Read*
- `.runs/style-reference/mages/lib.mjs`, `view.mjs`, `own.mjs`; `reports/executor-1-report.md`, start, for the command

## Working copies

`.runs/executor-2/` held helper scripts and enlarged previews; removed. No worktree was made.

**Unread material:** `guidelines/styleguide-browser-view.md` was read only in its section "The style of
the mage and of the wolf"; `foundations/part_map.md:3-35` and every named decision and invariant were
read. `mage-2/parts.json` and `frames.json` were read at their start only.

**Searches not found or unclear:** `.runs/style-reference/mage-2/parts.mjs` and `heads.mjs` import
`../mage-1/shapes.mjs` and `../../mage-drafts/mage-2/drawing.mjs`, which the copy does not hold, so
that code can be read but not run.

## Correction: the arm of the fallen figure

- Commit `ebc661ab` fix: lay the arm of the fallen first craftsman down on his back. Changed:
  `assets/sprite-sources/craftsman-1/frames.json`, `death.png` of `1` and of `1-kaftan`; nothing of craftsmen 2 and 3.
- The remark: in `death` frames 6 and 7 (from 0) an arm lay as a square block about 5 rows over the
  torso. It is the near arm in the materials, not the far one; the far arm lies under the head.
- The arm is 2 and 1 rows lower, both now at the limit of 2 rows of shift: its top edge is level
  with the torso's own top edge, one row over the hair and two over the legs, which the near leg one
  row higher helps. It is moved 2 and 1 columns to the head, and in these two frames the head is drawn
  over the arm, so the square end of the shoulder is covered.
- These numbers replace those of the table above, plain and in the kaftan alike:

| Frame | Width x height | Columns | Lines | Middle | Near hand | Far hand | Clear |
|---|---|---|---|---|---|---|---|
| death 7 | 32 x 14 | 14-45 | 50-63 | 29.5 | 26,52 | 42,61 | 0 / 2 |
| death 8 | 32 x 14 | 14-45 | 50-63 | 29.5 | 25,52 | 42,61 | 0 / 1 |
| death-kaftan 7 | 32 x 14 | 14-45 | 50-63 | 29.5 | 26,52 | 42,61 | 0 / 2 |
| death-kaftan 8 | 32 x 14 | 14-45 | 50-63 | 29.5 | 25,52 | 42,61 | 0 / 1 |

- `node scripts/craftsman-variants.mjs` exit 0; `git status --short` listed only the three files
- `node --test --test-concurrency=3 tests/craftsman-variants.test.mjs` exit 0, 8 of 8
- `npx prettier --check` on both JSON files exit 0; the own-work check exit 0, no fault in `death`
- Both sheets looked at enlarged; `the preview picture executor-2-hands.png, kept in the ignored record only` made anew. Not looked at on the drawings page.
- **Defects left uncorrected:** none. **Other places that state what changed:** none.
- `.runs/executor-2/` was made again for the helpers and removed.
