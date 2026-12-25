PASS 56b2e69af6d8764b6849e26faa5a7dee6dd23396

# Review of slice 7: the leather and the fur kaftan on both characters (a5aa19e4..56b2e69a)

No blocking finding. One Minor.

## Findings

### Minor

1. **The back hem of the craftsman's leather kaftan sticks out as a thin point, and in the last two frames of dying it stands up as a spike.**
   - Place: the torso drawings of `assets/sprite-sources/craftsman/leather-tunic.png` (row 3, the upright and leaning cells), and so `assets/sprites/craftsman-leather-tunic.png` and `-parts.png`.
   - What: in standing and running the skirt ends in a pointed flap that pokes out behind the near arm, past the back of the body. When the torso is turned a quarter in dying (the last two frames, the second of which stays on screen as the corpse), that flap becomes a narrow upright tongue above the hip. It reads more like a tab than a hem.
   - Why it matters: the task's acceptance criterion says no thing stands off the body. The pixels are joined to the garment and stay inside the envelope, and a flared hem is a legitimate way to give the kaftan its own silhouette (spec 8), so this is taste for the human's look in the game more than a defect.
   - Evidence: `a picture of the hem kept outside the repository` (rows: start, fibre, leather, fur; columns: standing 1, running 4, the last two frames of dying), third row.

## What was checked and held

- Both sprite scripts, run on a copy of the materials, give files byte for byte equal to the committed `mage-*.png` and `craftsman-*.png`, so nothing was edited by hand or left stale.
- Each of the four new materials fills only far arm, torso and near arm cells, in every drawing of them; pixels are opaque or clear; no torso cell of either new kaftan leaves a body pixel bare.
- No ready frame of standing, running or dying in any of the three kaftans reaches below the lowest row of the figure in its starting clothes. In some bent and folded arm cells the fur sleeve is one row below the body and start pixels of the same cell; arms have no `box` in `figures.ts` and are not the lowest thing of a figure, so this changes nothing.
- The three kaftans are told apart at 1x and 2x (idle of both characters looked at, run and death at 2x) by shape as well as shade: long plain sleeves, short sleeves with bare forearms and a belt, wide ragged outline with light trim. No kaftan is hidden by a part it should cover.
- Trust boundary `assets/sprites/**`: the eight new files hold IHDR, IDAT and IEND only, with no trailing byte; `test_sprite_file_content.py` passes.
- `fiber-tunic` materials and finished files are unchanged (not in the diff).
- The two drawings tests changed because the data gained two items: their expected lists were extended, no assertion was weakened.
- `README.md` and `PACK_OF_SPRITE` name the new files under the game's own drawings.
- Search for the other places that list the worn things (`fiber-tunic`, `fiberTunic`, "kaftan z włókna", "fibre kaftan", outside `.the-way`, `assets`, `foundations`): nothing further needs the two new names. The other hits are made-up test figures or the item's own data and tests.
- The executor's walk: its judgment (the drawings page changes, the game does not until Slice 11) agrees with the change; its cases follow from the task, and what it left unchecked has a reason. I did not repeat the walk in a browser; I judged the pictures from sheets joined with the product's own `joinFigure`.
- D-539, D-640, D-271, D-415 and the two invariants agree with what the change does.

## Declined to judge

- The walk of the two kaftans in the game: left to Slice 23 by the plan.
- The game laying the layers (D-539, second half): a later slice.
- Whether the human likes the drawings: theirs after the merge.

## Checks

| Check | Result |
|---|---|
| `npm test -- tests/view/worn-layers.test.mjs` | exit 0 |
| `npm test -- tests/view/scene-figure.test.mjs` | exit 0 |
| `npm test -- tests/mage-sprites.test.mjs` | exit 0 |
| `npm test -- tests/craftsman-sprites.test.mjs` | exit 0 |
| `npm test -- tests/view/icons.test.mjs` | exit 0 |
| `npm test -- tests/view/drawings-list.test.mjs` | exit 0 |
| `npm test -- tests/view/drawings-page.test.mjs` | exit 0 |
| `npm test -- tests/invariants/test_sprite_file_content.py` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `npx --no-install prettier --check` on `worn-things.ts` and the three changed tests | exit 0 |
| Manual: scripts re-run on a copy, cell and pixel probe, PNG chunk list, joined sheets looked at | as above |

The eight tests ran one after another through the shared queue. The full gate was not run, as `common.md` says. ESLint was not repeated. No check ran longer than 15 minutes. No walk in a browser.

## Reaches beyond the dispatch

- `scripts/mage-sprites.mjs`, the head of `scripts/mage-materials.mjs`, both `parts.json`: to join the figures and reproduce the finished files.
- Lines 240-300 of `tests/view/worn-layers.test.mjs` and the boxes of `figures.ts`: what the box check holds for arms.

## Working copies

`.runs/review-slice-7/` (copy of the materials and sprites, two probe scripts, sheets) stood in the worktree and is removed. Kept beside this report: `a picture of the hem kept outside the repository` and `review-slice-7-zoom.mjs`, the probe that made it (to run it, put it in a directory directly under `.runs/` and change `D` to that directory; run from the worktree's root).

## Unread material

- `.the-way/task-cycle/change/walkthrough.md`, `ui_check.md`, the passage of `.claude/skills/loop2-play/SKILL.md` and `src/browser/sim/data/figure-parts.ts`: not read.
- `tests/view/worn-layers.test.mjs`: the passage named above only.
- `README.md`: the diff, its longest line cut after about 5000 characters.
- Long table rows of `guidelines/testing.md` on trust boundaries were printed with cuts; the rows on sprites were read.

## Searches not found or unclear

none
