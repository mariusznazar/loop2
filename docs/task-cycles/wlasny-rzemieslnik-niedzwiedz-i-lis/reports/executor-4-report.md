# executor-4, slice 4

**Status:** done

## Commit and files

- `0f4dbaba` feat: draw the third craftsman, the old leatherworker, in parts, plain and in the kaftan
  (detached worktree `.runs/executor-4/wt`, on 3a34c0f8, not pushed)
- `assets/sprite-sources/craftsman-3/`: `body.png`, `start.png`, `kaftan.png` (binary), `parts.json` +216, `frames.json` +639
- `assets/sprite-variants/characters/craftsman/3/` and `3-kaftan/`: `idle.png`, `run.png`, `bend.png`,
  `death.png` (binary), `variant.json` +8 each

All files are new; nothing made before changed, and no obsolete output existed.

## The drawing

- The old leatherworker: grey hair combed back into a tail tied with leather at the nape, a pale
  moustache hanging past a bare chin, a slate blue coat to the hip with a raised leather collar, leather
  belt and cuffs and a line of stitching, brown leather trousers, low dark shoes. Rounded back behind
  the near arm, the head two columns ahead of the hips.
- Every material has the edge colour and three over it. The kaftan holds all 7 colours of mage 2's.
- Drawn: torso upright, leaning, stooped; head level, bowed, raised (eyes closed in `raised`); arm
  straight, slanted, bent, folded; leg straight, ahead, behind, bent. No further drawing.

## Pictures for the reviewer (ignored, in `reports/`)

- `the preview picture executor-4-hands.png, kept in the ignored record only`: every frame with both hand points, near hand magenta, far hand green; plain
  on the left, in the kaftan on the right; from the top idle, run, bend, death, frames in reading order
- `the preview picture executor-4-compare.png, kept in the ignored record only`: today's craftsman, mage 2, craftsman 1, craftsman 3, craftsman 3 in the
  kaftan, craftsman 1 in the kaftan, mage 2 in the kaftan, standing, with silhouettes under them
- `executor-4-own.mjs`: the own-work check, run from the root of a worktree that holds craftsman 3

## Measured numbers of every frame

Columns and lines count from 0, both ends included. "Clear" gives the clear pixels closed in by the
figure or by the figure and the ground, then the clear pixels with a figure pixel on both sides on a
line or a column.

| Frame | Width x height | Columns | Lines | Middle | Near hand | Far hand | Clear |
|---|---|---|---|---|---|---|---|
| idle 1 | 14 x 29 | 26-39 | 35-63 | 32.5 | 30,54 | 37,54 | 5 / 5 |
| idle 2 | 14 x 29 | 26-39 | 35-63 | 32.5 | 30,54 | 37,54 | 6 / 7 |
| idle 3 | 14 x 28 | 26-39 | 36-63 | 32.5 | 30,54 | 37,54 | 5 / 5 |
| idle 4 | 14 x 28 | 26-39 | 36-63 | 32.5 | 30,54 | 37,54 | 5 / 6 |
| run 1 | 25 x 28 | 20-44 | 36-63 | 32 | 23,53 | 42,51 | 0 / 6 |
| run 2 | 21 x 29 | 24-44 | 35-63 | 34 | 29,54 | 42,52 | 0 / 7 |
| run 3 | 20 x 28 | 20-39 | 36-63 | 29.5 | 35,51 | 30,53 | 0 / 5 |
| run 4 | 16 x 29 | 24-39 | 35-63 | 31.5 | 35,52 | 36,54 | 0 / 3 |
| run 5 | 25 x 27 | 20-44 | 37-63 | 32 | 29,56 | 42,54 | 0 / 6 |
| run 6 | 26 x 27 | 20-45 | 37-63 | 32.5 | 23,54 | 43,53 | 0 / 4 |
| bend 1 | 24 x 19 | 20-43 | 45-63 | 31.5 | 33,61 | 37,61 | 10 / 8 |
| bend 2 | 24 x 18 | 20-43 | 46-63 | 31.5 | 35,59 | 36,61 | 26 / 2 |
| bend 3 | 21 x 25 | 25-45 | 39-63 | 35 | 36,54 | 43,54 | 7 / 8 |
| bend 4 | 14 x 29 | 26-39 | 35-63 | 32.5 | 30,54 | 37,54 | 5 / 5 |
| bend 5 | 21 x 25 | 25-45 | 39-63 | 35 | 36,54 | 43,54 | 7 / 8 |
| bend 6 | 24 x 20 | 20-43 | 44-63 | 31.5 | 32,61 | 38,60 | 3 / 8 |
| death 1 | 20 x 30 | 21-40 | 34-63 | 30.5 | 30,45 | 38,52 | 5 / 7 |
| death 2 | 23 x 27 | 20-42 | 37-63 | 31 | 32,46 | 40,51 | 0 / 5 |
| death 3 | 24 x 22 | 19-42 | 42-63 | 30.5 | 27,60 | 40,58 | 0 / 2 |
| death 4 | 27 x 19 | 18-44 | 45-63 | 31 | 33,61 | 42,60 | 0 / 3 |
| death 5 | 27 x 18 | 17-43 | 46-63 | 30 | 38,60 | 41,61 | 46 / 2 |
| death 6 | 34 x 15 | 12-45 | 49-63 | 28.5 | 40,59 | 43,58 | 8 / 3 |
| death 7 | 30 x 14 | 15-44 | 50-63 | 29.5 | 24,52 | 40,60 | 0 / 0 |
| death 8 | 30 x 14 | 15-44 | 50-63 | 29.5 | 24,52 | 40,60 | 0 / 0 |
| idle-kaftan 1 | 14 x 29 | 26-39 | 35-63 | 32.5 | 30,54 | 37,54 | 5 / 5 |
| idle-kaftan 2 | 14 x 29 | 26-39 | 35-63 | 32.5 | 30,54 | 37,54 | 8 / 9 |
| idle-kaftan 3 | 14 x 28 | 26-39 | 36-63 | 32.5 | 30,54 | 37,54 | 5 / 5 |
| idle-kaftan 4 | 14 x 28 | 26-39 | 36-63 | 32.5 | 30,54 | 37,54 | 5 / 6 |
| run-kaftan 1 | 25 x 28 | 20-44 | 36-63 | 32 | 23,53 | 42,51 | 0 / 6 |
| run-kaftan 2 | 21 x 29 | 24-44 | 35-63 | 34 | 29,54 | 42,52 | 0 / 7 |
| run-kaftan 3 | 20 x 28 | 20-39 | 36-63 | 29.5 | 35,51 | 30,53 | 0 / 5 |
| run-kaftan 4 | 16 x 29 | 24-39 | 35-63 | 31.5 | 35,52 | 36,54 | 0 / 3 |
| run-kaftan 5 | 25 x 27 | 20-44 | 37-63 | 32 | 29,56 | 42,54 | 0 / 6 |
| run-kaftan 6 | 26 x 27 | 20-45 | 37-63 | 32.5 | 23,54 | 43,53 | 0 / 4 |
| bend-kaftan 1 | 24 x 19 | 20-43 | 45-63 | 31.5 | 33,61 | 37,61 | 10 / 8 |
| bend-kaftan 2 | 24 x 18 | 20-43 | 46-63 | 31.5 | 35,59 | 36,61 | 26 / 2 |
| bend-kaftan 3 | 21 x 25 | 25-45 | 39-63 | 35 | 36,54 | 43,54 | 7 / 8 |
| bend-kaftan 4 | 14 x 29 | 26-39 | 35-63 | 32.5 | 30,54 | 37,54 | 5 / 5 |
| bend-kaftan 5 | 21 x 25 | 25-45 | 39-63 | 35 | 36,54 | 43,54 | 7 / 8 |
| bend-kaftan 6 | 24 x 20 | 20-43 | 44-63 | 31.5 | 32,61 | 38,60 | 3 / 8 |
| death-kaftan 1 | 20 x 30 | 21-40 | 34-63 | 30.5 | 30,45 | 38,52 | 5 / 8 |
| death-kaftan 2 | 23 x 27 | 20-42 | 37-63 | 31 | 32,46 | 40,51 | 0 / 5 |
| death-kaftan 3 | 24 x 22 | 19-42 | 42-63 | 30.5 | 27,60 | 40,58 | 0 / 2 |
| death-kaftan 4 | 27 x 19 | 18-44 | 45-63 | 31 | 33,61 | 42,60 | 0 / 3 |
| death-kaftan 5 | 27 x 18 | 17-43 | 46-63 | 30 | 38,60 | 41,61 | 46 / 2 |
| death-kaftan 6 | 34 x 15 | 12-45 | 49-63 | 28.5 | 40,59 | 43,58 | 8 / 4 |
| death-kaftan 7 | 30 x 14 | 15-44 | 50-63 | 29.5 | 24,52 | 40,60 | 0 / 0 |
| death-kaftan 8 | 30 x 14 | 15-44 | 50-63 | 29.5 | 24,52 | 40,60 | 0 / 0 |

Trousers seen under the clothes, lines of each of the four standing frames, plain and in the kaftan
alike: near 5, 5, 5, 5 and far 7, 6, 6, 7. The count takes in the outline of the trousers.

Against *Goal*: standing 28 to 29 high and 14 wide, middle 32.5, three lines lower than craftsman 1
(31 to 32); `run` and `bend` reach no higher than line 35, and no frame of `bend` is higher than the
standing figure; every frame ends on line 63; `death` stays in columns 12 to 45. Frames 7 and 8 of
`death` have no closed gap and no gap of one pixel.

## Checks

- `node scripts/craftsman-variants.mjs` exit 0; `git status --short` listed only the files of *Change*
- `node --test --test-concurrency=3 tests/craftsman-variants.test.mjs` exit 0, 8 of 8
- the `readDrawingVariants` command exit 0: `3` and `3-kaftan`, all 64 x 64, idle 4, run 6, bend 6, death 8
- `sheet-frames.mjs measure` on the four sheets of `3` and of `3-kaftan`, exit 0 twice; same numbers as the table
- Prettier `--check` on `parts.json` and `frames.json`, exit 0, with the binary of the task's worktree
- `foundation_check.py` of the task's worktree, run from this worktree's root after `git add`: exit 0, 0 errors
- Previews of all eight sheets and the comparison picture: looked at
- No test was written: the slice adds pictures, and the committed test already holds them equal to
  their materials.
- **Not run:** the full `npm test` (the handoff forbids it); the comparison with craftsman 2, which
  another agent draws at the same time and which my worktree does not hold. It stays open: that the
  three differ, in the kaftan too, and that craftsman 2 is the taller by the right number of lines.

**Own-work check.** The requirement most likely missed: the kaftan hides the starting clothes and the
bare torso whole. The drawing code refuses a torso or arm whose body shows beside the kaftan, the fist
apart; it reported no fault. `node <reports>/executor-4-own.mjs`, exit 0, finds no colour of the coat
and none of the linen in any frame of `3-kaftan`. It does not look for the tan of the belt and cuffs,
since the tie of the hair, which stays, has the same colours. It also shows every edge pixel above line
63 in an edge colour, no half-transparent pixel, and no pixel with the colour today's craftsman has at
that place.

**Walk.** None here: the change shows only on the drawings page, whose walk slice 7 takes over
(*To do* 4 and the night of *To do* 5). No screenshot of the running page was made; unchecked here.

## Choices

- 29 lines high, not 30. A first draft at 30 had one more line of forehead and a larger head. If
  craftsman 2 stands 33 high, the distance to him is four lines; one line of the head is then the change.
- In standing frames 2 and 3 the arms rise by one pixel with the legs, so the hands stay still while the
  chest sinks. Rejected: arms sinking with the torso, which left 4 lines of the near trousers in sight.
- Both garments end one line higher than the smith's, for the same five lines on shorter legs.
- The sleeves of the kaftan are as wide as those of the coat, so the figure stays 14 wide in it.
- Trousers of dark brown leather, not light tan, so that they stand apart from the straw kaftan.
- Lying, frames 7 and 8 differ only by one line of the legs, which settle.
- The recipe of the frames starts from craftsman 1's own frames; the drawings are new.

## Drawing code

`.runs/drawing-code/craftsman-3/` (ignored, kept): `craftsman-3.mjs`, `board.mjs`, `look.sh ROOT`, and
`kit.mjs` and `compare.mjs`, copies of the shared ones. `kit.mjs` differs in one thing: it writes into
the worktree the variable `CRAFTSMAN_ROOT` names. The colours of the kaftan come from `craftsman/shared.mjs`.

## Other places that state what changed

None: `README.md` and the part map describe `craftsman-<label>` in general, as executor-2 reports; I did
not repeat that search.

## Reaches beyond the dispatch

- `git show 79135d51:src/browser/sim/data/figure-parts.ts`, named in *Goal* but not in *Read*
- `reports/executor-2-own.mjs`, `the preview picture executor-2-compare.png, kept in the ignored record only`, `the preview picture executor-2-hands.png, kept in the ignored record only`: the model of my own checks and pictures

## Working copies

Three small edit scripts in `.runs/executor-4/`; removed. The worktree `.runs/executor-4/wt` stays for
the orchestrator, as the handoff says.

**Unread material:** `guidelines/styleguide-browser-view.md` was read only in its section "The style of
the mage and of the wolf", without the last rows of the wolf's palette; `mage-2/parts.json` and
`mage-2/frames.json` were not opened, their form being given by `mage-materials.mjs`.

**Searches not found or unclear:** none
