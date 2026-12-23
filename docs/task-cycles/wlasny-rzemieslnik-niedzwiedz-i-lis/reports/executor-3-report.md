# executor-3, slice 3

**Status:** done

## Commit and files

- `7ab65ba8` feat: draw the second craftsman, the carpenter, in parts, plain and in the kaftan (detached worktree `.runs/executor-3/wt`, not pushed)
- `assets/sprite-sources/craftsman-2/`: `body.png`, `start.png`, `kaftan.png` (binary), `parts.json` +216, `frames.json` +633
- `assets/sprite-variants/characters/craftsman/2/` and `2-kaftan/`: `idle.png`, `run.png`, `bend.png`, `death.png` (binary), `variant.json` +8 each

All files are new. The join also rewrote craftsman 1's variants, and git shows no change in them. No
obsolete output existed.

## The drawing

- The carpenter: flat moss felt cap with a short peak forward, chestnut hair at the nape, clean-shaven;
  open moss vest over a pale linen shirt with long sleeves, a belt of two lines with a brass buckle,
  umber trousers, ankle boots. The torso is 7 pixels wide inside its outline (craftsman 1: 11).
- Every material has the edge colour and three over it. The kaftan holds all 7 colours of mage 2's.
- Drawn: torso upright, leaning, stooped; head level, bowed, raised (eyes closed in `raised`); arm
  straight, slanted, bent, folded; leg straight, ahead, behind, bent. No further drawing.

## Pictures for the reviewer (ignored, in `reports/`)

- `the preview picture executor-3-hands.png, kept in the ignored record only`: every frame with both hand points, near hand magenta, far hand green; from
  the top idle, run, bend, death plain, then the same in the kaftan, frames in reading order
- `the preview picture executor-3-compare.png, kept in the ignored record only`: today's craftsman, mage 2, craftsman 1, craftsman 2, craftsman 2 in the
  kaftan, craftsman 1 in the kaftan, mage 2 in the kaftan, standing, silhouettes under them
- `executor-3-own.mjs`: the own-work check, run from the root of the worktree that holds craftsman 2

## Measured numbers of every frame

Columns and lines count from 0, both ends included. "Clear" gives the clear pixels closed in by the
figure or by the figure and the ground, then the clear pixels with a figure pixel on both sides on a
line or a column.

| Frame | Width x height | Columns | Lines | Middle | Near hand | Far hand | Clear |
|---|---|---|---|---|---|---|---|
| idle 1 | 14 x 33 | 26-39 | 31-63 | 32.5 | 28,52 | 37,52 | 7 / 9 |
| idle 2 | 14 x 33 | 26-39 | 31-63 | 32.5 | 28,53 | 37,53 | 7 / 9 |
| idle 3 | 14 x 32 | 26-39 | 32-63 | 32.5 | 28,53 | 37,53 | 7 / 9 |
| idle 4 | 14 x 32 | 26-39 | 32-63 | 32.5 | 28,52 | 37,52 | 7 / 10 |
| run 1 | 27 x 32 | 19-45 | 32-63 | 32 | 21,50 | 43,48 | 0 / 6 |
| run 2 | 20 x 33 | 26-45 | 31-63 | 35.5 | 28,52 | 43,49 | 0 / 5 |
| run 3 | 22 x 32 | 19-40 | 32-63 | 29.5 | 35,48 | 27,50 | 0 / 5 |
| run 4 | 14 x 33 | 26-39 | 31-63 | 32.5 | 35,49 | 37,52 | 0 / 5 |
| run 5 | 26 x 31 | 20-45 | 33-63 | 32.5 | 28,54 | 43,51 | 0 / 5 |
| run 6 | 28 x 31 | 19-46 | 33-63 | 32.5 | 21,51 | 44,50 | 0 / 5 |
| bend 1 | 28 x 22 | 17-44 | 42-63 | 30.5 | 33,61 | 38,60 | 27 / 8 |
| bend 2 | 28 x 21 | 17-44 | 43-63 | 30.5 | 35,59 | 37,60 | 21 / 2 |
| bend 3 | 20 x 29 | 26-45 | 35-63 | 35.5 | 35,51 | 43,51 | 15 / 5 |
| bend 4 | 14 x 33 | 26-39 | 31-63 | 32.5 | 28,52 | 37,52 | 7 / 9 |
| bend 5 | 20 x 29 | 26-45 | 35-63 | 35.5 | 35,51 | 43,51 | 15 / 5 |
| bend 6 | 28 x 23 | 17-44 | 41-63 | 30.5 | 32,61 | 39,59 | 21 / 3 |
| death 1 | 21 x 34 | 20-40 | 30-63 | 30 | 28,41 | 38,49 | 7 / 10 |
| death 2 | 25 x 31 | 18-42 | 33-63 | 30 | 30,42 | 40,48 | 0 / 5 |
| death 3 | 26 x 26 | 17-42 | 38-63 | 29.5 | 25,58 | 40,55 | 0 / 3 |
| death 4 | 29 x 22 | 17-45 | 42-63 | 31 | 33,61 | 43,58 | 21 / 2 |
| death 5 | 29 x 22 | 16-44 | 42-63 | 30 | 39,58 | 42,58 | 0 / 1 |
| death 6 | 38 x 16 | 10-47 | 48-63 | 28.5 | 42,58 | 45,55 | 0 / 0 |
| death 7 | 34 x 14 | 12-45 | 50-63 | 28.5 | 23,53 | 43,59 | 0 / 1 |
| death 8 | 34 x 13 | 12-45 | 51-63 | 28.5 | 23,54 | 43,59 | 0 / 1 |
| idle-kaftan 1 | 14 x 33 | 26-39 | 31-63 | 32.5 | 28,52 | 37,52 | 7 / 9 |
| idle-kaftan 2 | 14 x 33 | 26-39 | 31-63 | 32.5 | 28,53 | 37,53 | 7 / 9 |
| idle-kaftan 3 | 14 x 32 | 26-39 | 32-63 | 32.5 | 28,53 | 37,53 | 7 / 9 |
| idle-kaftan 4 | 14 x 32 | 26-39 | 32-63 | 32.5 | 28,52 | 37,52 | 7 / 10 |
| run-kaftan 1 | 27 x 32 | 19-45 | 32-63 | 32 | 21,50 | 43,48 | 0 / 5 |
| run-kaftan 2 | 20 x 33 | 26-45 | 31-63 | 35.5 | 28,52 | 43,49 | 3 / 8 |
| run-kaftan 3 | 22 x 32 | 19-40 | 32-63 | 29.5 | 35,48 | 27,50 | 0 / 5 |
| run-kaftan 4 | 14 x 33 | 26-39 | 31-63 | 32.5 | 35,49 | 37,52 | 0 / 3 |
| run-kaftan 5 | 26 x 31 | 20-45 | 33-63 | 32.5 | 28,54 | 43,51 | 3 / 8 |
| run-kaftan 6 | 28 x 31 | 19-46 | 33-63 | 32.5 | 21,51 | 44,50 | 0 / 6 |
| bend-kaftan 1 | 28 x 22 | 17-44 | 42-63 | 30.5 | 33,61 | 38,60 | 22 / 3 |
| bend-kaftan 2 | 28 x 21 | 17-44 | 43-63 | 30.5 | 35,59 | 37,60 | 21 / 2 |
| bend-kaftan 3 | 20 x 29 | 26-45 | 35-63 | 35.5 | 35,51 | 43,51 | 15 / 6 |
| bend-kaftan 4 | 14 x 33 | 26-39 | 31-63 | 32.5 | 28,52 | 37,52 | 7 / 9 |
| bend-kaftan 5 | 20 x 29 | 26-45 | 35-63 | 35.5 | 35,51 | 43,51 | 15 / 6 |
| bend-kaftan 6 | 28 x 23 | 17-44 | 41-63 | 30.5 | 32,61 | 39,59 | 21 / 3 |
| death-kaftan 1 | 21 x 34 | 20-40 | 30-63 | 30 | 28,41 | 38,49 | 7 / 11 |
| death-kaftan 2 | 25 x 31 | 18-42 | 33-63 | 30 | 30,42 | 40,48 | 0 / 5 |
| death-kaftan 3 | 26 x 26 | 17-42 | 38-63 | 29.5 | 25,58 | 40,55 | 0 / 3 |
| death-kaftan 4 | 29 x 22 | 17-45 | 42-63 | 31 | 33,61 | 43,58 | 21 / 3 |
| death-kaftan 5 | 29 x 22 | 16-44 | 42-63 | 30 | 39,58 | 42,58 | 0 / 1 |
| death-kaftan 6 | 38 x 16 | 10-47 | 48-63 | 28.5 | 42,58 | 45,55 | 0 / 0 |
| death-kaftan 7 | 34 x 14 | 12-45 | 50-63 | 28.5 | 23,53 | 43,59 | 0 / 1 |
| death-kaftan 8 | 34 x 13 | 12-45 | 51-63 | 28.5 | 23,54 | 43,59 | 0 / 1 |

Trousers seen under the clothes, lines in the four standing frames: plain near 9, 8, 8, 9, far 10, 9,
9, 10; in the kaftan near 8, 7, 7, 8, far 9, 8, 8, 9.

Against *Goal*: standing 32 to 33 high, 14 wide plain and in the kaftan, middle 32.5; `run` and `bend`
reach no higher than line 31, the top of the standing figure; every frame ends on line 63; `death`
stays in columns 10 to 47. Its first frame is 34 high (line 30), because the head is thrown back;
*Goal* sets no height for `death`. The one clear pixel of `death` 7 and 8 (36,52 and 36,53) is the
dent between the shoulder and the head, not a gap between limbs.

## Checks

- `node scripts/craftsman-variants.mjs` exit 0; `git status --short` listed only the files of *Change*
- `node --test --test-concurrency=3 tests/craftsman-variants.test.mjs` exit 0, 8 of 8, on the final
  files after `git add`; the handoff gives it in place of the plan's `npm test -- tests/mage-sprites.test.mjs`
- the `readDrawingVariants` command exit 0: `2` and `2-kaftan`, all 64 x 64, idle 4, run 6, bend 6, death 8
- `sheet-frames.mjs measure` on the four sheets of `2` and of `2-kaftan`, exit 0 twice; the same
  numbers as the table, right and lower edge one past
- Prettier `--check` on `parts.json` and `frames.json` exit 0, with the Prettier of the task's
  worktree, since this one has no `node_modules`
- `foundation_check.py` of the task's worktree, run in this one before the commit: 0 errors
- Previews of the sheets, plain and in the kaftan, and the comparison picture: looked at
- No test was written: the slice adds pictures, and the committed test holds them equal to their materials.
- Not run: the full `npm test` (the handoff forbids it).

**Own-work check.** The requirement most likely missed: the kaftan hides the starting clothes and the
bare torso whole. The drawing code refuses a torso or arm whose body shows beside the kaftan, the fist
apart; it did so once, for the arm `bent`, which was corrected. `executor-3-own.mjs` (exit 0) finds no
colour of the shirt, belt or buckle and no linen in any frame of `2-kaftan`. It does not look for the
vest's moss, because the cap has the same colours; for the vest the evidence is the look at the
previews. It also shows every edge pixel above line 63 in an edge colour, no half-transparent pixel,
and no pixel with the colour today's craftsman has at that place.

**Walk.** None here: the change shows only on the drawings page, whose walk slice 7 takes over
(*To do* 4 and the night of *To do* 5). No screenshot of the running page was made; unchecked here.

## Choices

- Long pale sleeves. Rejected: rolled sleeves, which are craftsman 1's. If wrong, one layer changes.
- A slanted sleeve is a little thicker than a straight one: at the thinner width it read as a stick, at the next as a club.
- The far arm and the far shin stand one pixel further out than the near ones, so that a gap shows between the shins.
- In the kaftan he stays 14 wide, so he is the leanest there too. From craftsman 1 in the kaftan (18
  wide) he differs by width, the peaked cap and longer legs.
- `run` 3 shifts the far arm back by 2, the limit, since its shoulder stood out before the chest as a
  loose pixel. Its hand lies mostly behind the torso's hem there, so a thing held in the far hand
  would be partly covered in that frame.
- `bend` 4 is the standing figure, the one rise of the loop. The frames follow craftsman 1's recipe,
  adjusted to the longer limbs, so the two move alike.

## Drawing code (ignored, kept)

`.runs/drawing-code/craftsman-2/`: `craftsman-2.mjs`, `look.sh ROOT`, `compare.mjs`, `contact.mjs`,
and `kit.mjs`, a copy of the shared kit whose one difference is that the environment variable
`CRAFTSMAN_ROOT` names the worktree written to. `shared.mjs` is imported from `craftsman/`. No shared
file was edited.

## Other places that state what changed

Not searched anew: executor-2's report found that `README.md` and the part map describe
`craftsman-<label>` in general, and this slice adds only another label.

## Reaches beyond the dispatch

- `git show 79135d51:src/browser/sim/data/figure-parts.ts`, named in *Goal*, not in *Read*
- `reports/executor-2-own.mjs`, the model of the own-work check
- the author's rules for scripts and for git, outside the repository, which his instructions require

## Working copies

None made beside the worktree given, which stays for the orchestrator.

**Unread material:** `guidelines/styleguide-browser-view.md` was read only in its section "The style of
the mage and of the wolf"; `foundations/part_map.md:3-35` with its long first paragraph cut; of
`mage-2/frames.json` the start; of `mage-2/parts.json`, `.runs/style-reference/mage-2/build.mjs` and
`parts.mjs` nothing. D-317, D-349, D-389, D-445, D-539, D-540, D-601, `mage-sprites.mjs` and the end of
the scene-art skill were read after the drawing was finished; nothing in them called for a change.

**Searches not found or unclear:** *Goal* and *Checks* name `node scripts/mage-sprites.mjs` as the
command that joins a craftsman; the handoff's note gives `craftsman-variants.mjs`, which was used.
