# Slice 3 — report

- **Status:** done
- **Commit:** 683e8791 `feat: :sparkles: draw the mage's arms and its bodies without them`
- **Files:** README.md +1 −1 · assets/sprites/mage-arms.png new, 660 B, 512 × 64 · assets/sprites/mage-bodies.png new, 1386 B, 448 × 64 · src/browser/sim/data/figures.ts +184 −1 · tests/view/icons.test.mjs +2

The branch holds no own mage of task 4 (`SCENE_MAGES.elementalMage` is still the pack's), so the slice went on.

## Pictures

Bodies, cells 0–6: `upright`, `leaning`, `stooped`, then `leaning` for near/far legs ahead/behind, straight/bent, behind/ahead, bent/straight. Arms, cells 0–7: near `straight`, `slanted`, `bent`, `folded`, then the same four far.

Looked at enlarged with Read, composed by the game's own `figureLayers` beside the idle frame:
`the author's picture of the mage's bodies (not kept)` (7 bodies, no arms), `the author's picture of the mage's arms over the bodies (not kept)` (idle frame first, then nine postures, some arms turned), `the author's picture of the mage walking (not kept)` (idle frame first, then the four walk cells), all in this directory.
Judged: the mage stays recognisable, the painted sleeve is not seen a second time, the far arm reads darker. Weak spots: in `leaning` with the near arm across the chest a few white pixels of the beard stay between two outlines; the straight far arm shows only as a narrow strip at the front of the body.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/scene-figure.test.mjs`, data in, pictures moved away | failed as expected: "mage-bodies.png is in assets/sprites/" (26 pass, 1 fail) |
| the same, `neck` of `upright` moved to an empty pixel | 1, "mage-bodies.png 0 neck" |
| the same, `box.top` of `upright` off by one | 1, "mage-bodies.png" |
| the same, picture and data agree | 0 (27 pass) |
| `npm test -- tests/view/icons.test.mjs` | 0 (51 pass) |
| `npm test -- tests/view/drawings-list.test.mjs` (lists sprites, beyond the plan) | 0 failures (15 pass) |
| colours outside the mage's four sheets (`slice-3-colours.mjs`) | 0 — bodies 13 colours, 0 outside; arms 8, 0 outside; it also stops at a partly transparent pixel |
| `npm run build` | 0 |
| `npm run typecheck` | 0 |
| `npx eslint` / `npx prettier --check` on figures.ts and icons.test.mjs | 0 / 0 |
| `git diff --cached --stat` before the commit | the five files above, no sheet of today |
| `python -B .the-way/elements/common/foundation_check.py` (beyond the plan) | 1 error, not of this slice: `drawings-server-access` has no citing test; the invariant stands on 6176eba4 and `git grep` finds no citation there either |

Not run: the full suite (CI's), and any browser (the handoff rules it out).

**Own-work check.** The requirement most at risk: no movement of the common names has a gap on the mage, and each walk posture gets its own cell. `slice-3-lack.mjs` ran every torso × near arm × far arm × leg pair, 768 images: 0 lacking, and only the four walk pairs of `leaning` take cells 3–6. It leaves out quarter turns of the legs, which fall to the cell for any legs.

**Walk through the product:** none; nothing the player sees changes, since no play uses a described movement. The look in motion is left to Slice 13, with item 2 of To do and the second acceptance criterion.

## Choices

- The run sheet gives the walk: its frames 0, 2, 3 and 5 for the legs, with the `leaning` upper body laid on them, so the upper body does not change between steps. Rejected: the run frames' own upper body, which is upright. Cost if wrong: redraw of four cells.
- `leaning` is `upright` slanted row by row, head three pixels ahead. `stooped` is a new drawing after a tilted cut of the idle head: the bending sheet only lowers the figure and does not bend its back, as the name asks.
- The far hand is `#b56c30`, the boot colour of the run sheet, since the near hand's colour would read as near.
- The far shoulder lies on the front outline of the body, so that a hanging far arm is seen at all; the idle frame shows its far sleeve there too.
- Hand 9 px below the shoulder in `straight`, 7 and 7 in `slanted`: whole pixels leave the slanted arm about one pixel longer.
- Bodies and arms were drafted by a one-time script and finished as text, then written by `grid.mjs`. The texts are kept as `slice-3-bodies.txt` and `slice-3-arms.txt`. The skill's warning that the arms do not reach the last row is expected.

## Reaches beyond the dispatch

`src/browser/view/scene-figure.ts` and `src/browser/sim/data/movements.ts` (how cells are composed), D-711 whole, `src/browser/AGENTS.md`, `the task's note in the author's backlog` and `git.md` (the user's hook).

## Other places that state what changed

Searched the tracked files for `mage-bend`, `ARCHETYPE_FIGURES` and `sprites`: the lists of sprite files are README.md and `tests/view/icons.test.mjs`, both changed. `tests/view/scene-pictures.test.mjs` lists the pictures the scene loads, which stay the same. No code was taken over.

## Unread material

- `guidelines/testing.md`: read "When to read", "Levels" and lines 84–154 (expected values, inputs, changing a test); the rest not.
- `tests/view/icons.test.mjs`: read around the sprite table (lines 715–828), not whole.
- README.md: point 2 and the lines around it.

## Working copies

All stood in `.runs\executor-3`, removed. Kept beside this report as `slice-3-*`: the texts, the pictures and the scripts `look`, `make`, `fig`, `colours`, `lack`; to run again they go back to `.runs/executor-3/` under their names without the prefix.

**Searches not found or unclear:** none
**Problems:** none beyond the foundation error above.
