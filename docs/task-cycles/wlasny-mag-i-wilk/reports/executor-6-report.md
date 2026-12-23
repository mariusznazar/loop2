# Executor of slice 6 — mage 2 in parts, plain and in the kaftan

**Status:** done

**Commit:** 2f6c9cd8, on base 2244c2fe. Not pushed.

## Files (all new)

| File | Added / removed |
|---|---|
| `assets/sprite-sources/mage-2/frames.json` | 522 / 0 |
| `assets/sprite-sources/mage-2/parts.json` | 216 / 0 |
| `assets/sprite-sources/mage-2/body.png`, `start.png`, `kaftan.png` | binary |
| `assets/sprite-variants/characters/elementalMage/2/variant.json`, `2-kaftan/variant.json` | 8 / 0 each |
| `assets/sprite-variants/characters/elementalMage/2/` and `2-kaftan/`: `idle.png`, `run.png`, `bend.png`, `death.png` | binary |

22 drawings: torso upright, leaning, stooped; head level, bowed, raised; each arm straight, slanted, bent, folded; each leg straight, ahead, behind, bent. All names are those of 79135d51; none was missing. The far arm's `folded` is drawn but no frame of the four sheets uses it, so it shows in no sheet.

## Checks

| Command | Exit code | Result |
|---|---|---|
| `node scripts/mage-sprites.mjs`, then `git status --short` before the commit | 0 | only the three new directories of *Change*; mage 1 unchanged. Run again after the commit: a clean tree |
| `npm test -- tests/mage-sprites.test.mjs` | 0 | 31 passed, 0 failed |
| the `readDrawingVariants` command of the slice's *Checks*, word for word | 0 | `2` and `2-kaftan`: 64 × 64, idle 4, run 6, bend 4, death 6 |
| `node .claude/skills/loop2-scene-art/sheet-frames.mjs measure` on the four sheets of `2`, as in *Checks* | 0 | table below |
| the same on `2-kaftan` | 0 | table below |
| `npx prettier --check` on the four new JSON files | 0 | formatted |
| `node docs/task-cycles/wlasny-mag-i-wilk/reports/executor-6-edge.mjs` | 0 | 4163 edge pixels, none outside the outline colours |
| `node .runs/drawing-code/mage-2/build.mjs` | 0 | its checks of room, bounds, line of feet and rows of legs found no fault. It rewrites the materials, `parts.json` unformatted: run Prettier on it afterwards |
| `python -B .the-way/elements/common/foundation_check.py` (not in *Checks*) | 1 | 2 errors: `application-build-drawings` and `drawings-server-access` are cited by no test. The base 2244c2fe gives the same 2 errors and exit code 1, so they are not this slice's |

Not run: the full test set and a browser, as the handoff says. No check ran longer than 15 minutes. No test was written: the slice adds pictures and data only, and the existing test compares the committed sheets with what the script makes.

## Measured numbers

`x` and `y` are the first and last visible column and row, both inclusive. Hands are the points in the frame.

```
idle rows of the nearLeg seen: 9,8,8,9
idle rows of the farLeg seen: 11,10,10,11
idle 1: 22 x 34, x 21-42, y 30-63, middle 32, hands near 27,55 far 37,55
idle 2: 22 x 34, x 21-42, y 30-63, middle 32, hands near 27,56 far 37,56
idle 3: 22 x 33, x 21-42, y 31-63, middle 32, hands near 27,56 far 37,56
idle 4: 22 x 33, x 21-42, y 31-63, middle 32, hands near 27,55 far 37,55
run 1: 28 x 33, x 16-43, y 31-63, middle 30, hands near 23,53 far 41,52
run 2: 28 x 34, x 16-43, y 30-63, middle 30, hands near 27,55 far 41,52
run 3: 28 x 33, x 16-43, y 31-63, middle 30, hands near 35,52 far 29,53
run 4: 28 x 34, x 16-43, y 30-63, middle 30, hands near 35,52 far 37,55
run 5: 28 x 33, x 16-43, y 31-63, middle 30, hands near 27,56 far 41,53
run 6: 29 x 33, x 16-44, y 31-63, middle 30.5, hands near 23,53 far 42,52
bend 1: 32 x 30, x 16-47, y 34-63, middle 32, hands near 33,61 far 39,61
bend 2: 29 x 35, x 17-45, y 29-63, middle 31.5, hands near 36,54 far 42,54
bend 3: 22 x 34, x 21-42, y 30-63, middle 32, hands near 27,55 far 37,55
bend 4: 29 x 35, x 17-45, y 29-63, middle 31.5, hands near 36,54 far 42,54
death 1: 25 x 38, x 16-40, y 26-63, middle 28.5, hands near 31,46 far 38,52
death 2: 29 x 36, x 15-43, y 28-63, middle 29.5, hands near 33,47 far 40,52
death 3: 29 x 32, x 15-43, y 32-63, middle 29.5, hands near 26,60 far 40,57
death 4: 32 x 29, x 17-48, y 35-63, middle 33, hands near 40,59 far 43,60
death 5: 43 x 23, x 13-55, y 41-63, middle 34.5, hands near 43,58 far 46,55
death 6: 40 x 22, x 15-54, y 42-63, middle 35, hands near 28,60 far 43,58
idle-kaftan rows of the nearLeg seen: 9,8,8,9
idle-kaftan rows of the farLeg seen: 9,8,8,9
idle-kaftan 1: 22 x 34, x 21-42, y 30-63, middle 32, hands near 27,55 far 37,55
idle-kaftan 2: 22 x 34, x 21-42, y 30-63, middle 32, hands near 27,56 far 37,56
idle-kaftan 3: 22 x 33, x 21-42, y 31-63, middle 32, hands near 27,56 far 37,56
idle-kaftan 4: 22 x 33, x 21-42, y 31-63, middle 32, hands near 27,55 far 37,55
run-kaftan 1: 24 x 33, x 20-43, y 31-63, middle 32, hands near 23,53 far 41,52
run-kaftan 2: 22 x 34, x 22-43, y 30-63, middle 33, hands near 27,55 far 41,52
run-kaftan 3: 26 x 33, x 18-43, y 31-63, middle 31, hands near 35,52 far 29,53
run-kaftan 4: 22 x 34, x 22-43, y 30-63, middle 33, hands near 35,52 far 37,55
run-kaftan 5: 24 x 33, x 20-43, y 31-63, middle 32, hands near 27,56 far 41,53
run-kaftan 6: 25 x 33, x 20-44, y 31-63, middle 32.5, hands near 23,53 far 42,52
bend-kaftan 1: 28 x 30, x 20-47, y 34-63, middle 34, hands near 33,61 far 39,61
bend-kaftan 2: 21 x 35, x 25-45, y 29-63, middle 35.5, hands near 36,54 far 42,54
bend-kaftan 3: 22 x 34, x 21-42, y 30-63, middle 32, hands near 27,55 far 37,55
bend-kaftan 4: 21 x 35, x 25-45, y 29-63, middle 35.5, hands near 36,54 far 42,54
death-kaftan 1: 25 x 38, x 16-40, y 26-63, middle 28.5, hands near 31,46 far 38,52
death-kaftan 2: 23 x 36, x 21-43, y 28-63, middle 32.5, hands near 33,47 far 40,52
death-kaftan 3: 25 x 32, x 19-43, y 32-63, middle 31.5, hands near 26,60 far 40,57
death-kaftan 4: 30 x 29, x 19-48, y 35-63, middle 34, hands near 40,59 far 43,60
death-kaftan 5: 43 x 23, x 13-55, y 41-63, middle 34.5, hands near 43,58 far 46,55
death-kaftan 6: 40 x 22, x 15-54, y 42-63, middle 35, hands near 28,60 far 43,58
```

Against spec decision 6 and the coordinator's note:

- Standing: 22 wide, 33–34 high, columns 21–42, rows 30–63, middle 32, plain and in the kaftan.
- Running and bending: highest row 29 (the half bend); every frame's lowest pixel is on row 63.
- Rows of each leg seen in all four standing frames: at least 8 plain and at least 8 in the kaftan. The count is of rows in which any pixel of the leg is seen; the far leg's 10–11 plain include up to 2 rows seen beside the coat.
- `bend`: full bend (kneeling, both hands at the ground), half bend, standing, half bend. `death` falls to the right, lies inside columns 15–54, eyes closed in the last frame.
- `run`: frames 1 to 4 are near leg ahead, passing, far leg ahead, passing; 5 and 6 lead back to 1.
- Room: at least 4 pixels around every bare head and 8 behind every bare torso in the cell.

Picture for the reviewer: `a picture of the frames, kept only in the working record`, near hand magenta, far hand green; from the top idle, run, bend, death plain, then the same in the kaftan. A far hand behind the body is marked over what covers it.

## Own-work check

The requirement most at risk was how the figure reads and moves. I looked at all eight sheets enlarged, at a strip on the forest and at silhouettes, and corrected: the cape reached below the feet in kneeling frames and lifted the figure off the ground; the feet hung above the ground in the full bend; a clasp under the beard flashed in one standing frame only; the lying hat looked like two horns, so its back brim is shorter; the cord of the kaftan was hidden by the beard. The outline rule was then checked by `executor-6-edge.mjs`.

By eye, what I would look at first: the back brim of the hat still stands up in the last two frames of the fall, and frames 1 and 6 of the run are close to each other.

**Walk:** none. The change is visible only on the drawings page, which does not work on this branch yet.

## Choices

- Full bend is a kneel on the far knee, not a stoop on straight legs: with this mage's long legs the hands would not reach the ground. Rejected: straight legs. If wrong: a change of one frame in `frames.json`.
- The cape has a shape of its own at a lean and in the stoop, streaming back, instead of hanging: it otherwise touched the ground when kneeling. If wrong: redraw two cells of `start.png`.
- Two departures from the draft: the clasp stands left of the beard, two rows lower; the cord of the kaftan stands one row lower. Both so that they stay in sight. If wrong: a few pixels.
- The eyes are closed in the whole `raised` drawing, so also in the first frame of the fall, since a head has at most three drawings.
- The bowed and raised heads were begun by turning the draft's own letter grid in the drawing code and then written by hand; no picture of a pack was read.

## Working copies

- `.runs/executor-6/`: previews, logs, helper scripts, and in it `base/`, a worktree of 2244c2fe for the foundation check. The worktree was removed with `git worktree remove --force` and pruned, the directory removed. `base/` had no `.the-way` of its own; the script of the task's worktree was run in it.
- Kept: drawing code and previews in `.runs/drawing-code/mage-2/`; it imports `.runs/drawing-code/mage-1/shapes.mjs`, `.runs/drawing-code/mages/lib.mjs` and the draft `.runs/mage-drafts/mage-2/drawing.mjs`.
- Early on I ran `.runs/drawing-code/mage-1/build.mjs` to see its previews. It rewrote `assets/sprite-sources/mage-1/parts.json` without Prettier's format; I restored the file with `git checkout`, and it is unchanged.

**Reaches beyond the dispatch:** `.runs/drawing-code/mages/` and `mage-1/`, named by the handoff's notes; `scripts/mage-sprites.mjs`, to know the turns; `assets/sprite-variants/README.md`, its end, while looking at the form.

**Other places that state what changed:** none. The change alters nothing a file states. No product code was taken over.

**Unread material:** `guidelines/styleguide-browser-view.md` (about 215 KB): only its opening and a search for `sprite`, which gave no hit; the slice changes no style. Of `foundations/decisions.md`: of D-317 and D-319 the decision text only, not the verification and rationale to their ends, and read after the commit (nothing in them changes the slice); D-271 read except the end of its *Rejected*. `guidelines/coding.md` and `guidelines/testing.md` were not opened: no code or test changed.

**Searches not found or unclear:** none
