# Executor of slice 7 — mage 3 in parts, plain and in the kaftan

**Status:** done

**Commit:** 6aa75d70, on base 8853bbae. Not pushed.

## Files (all new)

| File | Added / removed |
|---|---|
| `assets/sprite-sources/mage-3/frames.json` | 526 / 0 |
| `assets/sprite-sources/mage-3/parts.json` | 216 / 0 |
| `assets/sprite-sources/mage-3/body.png`, `start.png`, `kaftan.png` | binary |
| `assets/sprite-variants/characters/elementalMage/3/variant.json`, `3-kaftan/variant.json` | 8 / 0 each |
| `assets/sprite-variants/characters/elementalMage/3/` and `3-kaftan/`: `idle.png`, `run.png`, `bend.png`, `death.png` | binary |

22 drawings: torso upright, leaning, stooped; head level, bowed, raised; each arm straight, slanted, bent, folded; each leg straight, ahead, behind, bent. All names are those of 79135d51; none was missing. The far arm's `folded` is drawn but no frame uses it, so it shows in no sheet.

## Checks

| Command | Exit code | Result |
|---|---|---|
| `node scripts/mage-sprites.mjs`, then `git status --short` | 0 | only the files of *Change*; mages 1 and 2 unchanged; no obsolete output. Run again after the commit: a clean tree |
| `npm test -- tests/mage-sprites.test.mjs` | 0 | 31 passed, 0 failed |
| the `readDrawingVariants` command of the slice's *Checks*, word for word | 0 | `3` and `3-kaftan`: 64 × 64, idle 4, run 6, bend 4, death 6 |
| `node .claude/skills/loop2-scene-art/sheet-frames.mjs measure` with the four files of `3`, each `#64`, as in *Checks* | 0 | agrees with the table below |
| the same with the four files of `3-kaftan` | 0 | agrees with the table below |
| `npx prettier --check assets/sprite-sources/mage-3/parts.json assets/sprite-sources/mage-3/frames.json assets/sprite-variants/characters/elementalMage/3/variant.json assets/sprite-variants/characters/elementalMage/3-kaftan/variant.json` | 0 | formatted |
| `node docs/task-cycles/wlasny-mag-i-wilk/reports/executor-7-edge.mjs` | 0 | 4322 edge pixels, each the darkest shade of a material (spec 7) |
| `node .runs/drawing-code/mage-3/build.mjs .runs/executor-7` | 0 | its checks of room, bounds, line of feet and rows of legs found no fault. It rewrites the materials, with `parts.json` unformatted: run Prettier on it afterwards |
| `python -B .the-way/elements/common/foundation_check.py` (not in *Checks*) | 1 | 2 errors: no test cites `application-build-drawings` and `drawings-server-access`. The base 8853bbae, measured in a worktree, gives the same 2 and exit code 1, so they are not this slice's |

Each output went to a file or the console, not through a pipe. Earlier runs of `build.mjs` ended with 1, "line of feet": the last frame of the fall hung one row above the ground in the kaftan. The far leg now lies on the bottom row in both variants.

Not run: the full test set and a browser, as the handoff says. No check ran longer than 15 minutes. No test was written: the slice adds pictures and data only, and the existing test compares the committed sheets with what the script makes.

## Measured numbers

`x` and `y` are the first and last visible column and row, both inclusive. Hands are the hand points in the frame.

```
idle rows of the nearLeg seen: 7,7,7,7
idle rows of the farLeg seen: 7,7,7,7
idle 1: 22 x 33, x 21-42, y 31-63, middle 32, hands near 25,56 far 39,56
idle 2: 22 x 33, x 21-42, y 31-63, middle 32, hands near 25,57 far 39,57
idle 3: 22 x 32, x 21-42, y 32-63, middle 32, hands near 25,57 far 39,57
idle 4: 22 x 32, x 21-42, y 32-63, middle 32, hands near 25,56 far 39,56
run 1: 25 x 33, x 21-45, y 31-63, middle 33.5, hands near 23,54 far 44,53
run 2: 23 x 34, x 23-45, y 30-63, middle 34.5, hands near 26,55 far 43,53
run 3: 25 x 33, x 19-43, y 31-63, middle 31.5, hands near 34,53 far 33,54
run 4: 22 x 34, x 22-43, y 30-63, middle 33, hands near 33,53 far 40,55
run 5: 24 x 34, x 22-45, y 30-63, middle 34, hands near 26,55 far 43,53
run 6: 26 x 33, x 21-46, y 31-63, middle 34, hands near 23,54 far 44,53
bend 1: 27 x 28, x 21-47, y 36-63, middle 34.5, hands near 33,61 far 40,61
bend 2: 22 x 31, x 24-45, y 33-63, middle 35, hands near 33,56 far 43,56
bend 3: 22 x 33, x 21-42, y 31-63, middle 32, hands near 25,56 far 39,56
bend 4: 22 x 31, x 24-45, y 33-63, middle 35, hands near 33,56 far 43,56
death 1: 27 x 33, x 16-42, y 31-63, middle 29.5, hands near 30,48 far 40,54
death 2: 28 x 33, x 16-43, y 31-63, middle 30, hands near 31,48 far 42,53
death 3: 25 x 31, x 19-43, y 33-63, middle 31.5, hands near 24,58 far 41,56
death 4: 29 x 28, x 19-47, y 36-63, middle 33.5, hands near 38,58 far 42,59
death 5: 38 x 24, x 15-52, y 40-63, middle 34, hands near 40,58 far 44,55
death 6: 35 x 22, x 18-52, y 42-63, middle 35.5, hands near 29,54 far 41,56
idle-kaftan rows of the nearLeg seen: 7,7,7,7
idle-kaftan rows of the farLeg seen: 7,7,7,7
idle-kaftan 1: 21 x 33, x 21-41, y 31-63, middle 31.5, hands near 25,56 far 39,56
idle-kaftan 2: 21 x 33, x 21-41, y 31-63, middle 31.5, hands near 25,57 far 39,57
idle-kaftan 3: 21 x 32, x 21-41, y 32-63, middle 31.5, hands near 25,57 far 39,57
idle-kaftan 4: 21 x 32, x 21-41, y 32-63, middle 31.5, hands near 25,56 far 39,56
run-kaftan 1: 25 x 33, x 21-45, y 31-63, middle 33.5, hands near 23,54 far 44,53
run-kaftan 2: 23 x 34, x 23-45, y 30-63, middle 34.5, hands near 26,55 far 43,53
run-kaftan 3: 25 x 33, x 19-43, y 31-63, middle 31.5, hands near 34,53 far 33,54
run-kaftan 4: 21 x 34, x 22-42, y 30-63, middle 32.5, hands near 33,53 far 40,55
run-kaftan 5: 24 x 34, x 22-45, y 30-63, middle 34, hands near 26,55 far 43,53
run-kaftan 6: 26 x 33, x 21-46, y 31-63, middle 34, hands near 23,54 far 44,53
bend-kaftan 1: 27 x 28, x 21-47, y 36-63, middle 34.5, hands near 33,61 far 40,61
bend-kaftan 2: 21 x 31, x 25-45, y 33-63, middle 35.5, hands near 33,56 far 43,56
bend-kaftan 3: 21 x 33, x 21-41, y 31-63, middle 31.5, hands near 25,56 far 39,56
bend-kaftan 4: 21 x 31, x 25-45, y 33-63, middle 35.5, hands near 33,56 far 43,56
death-kaftan 1: 27 x 33, x 16-42, y 31-63, middle 29.5, hands near 30,48 far 40,54
death-kaftan 2: 28 x 33, x 16-43, y 31-63, middle 30, hands near 31,48 far 42,53
death-kaftan 3: 25 x 31, x 19-43, y 33-63, middle 31.5, hands near 24,58 far 41,56
death-kaftan 4: 29 x 28, x 19-47, y 36-63, middle 33.5, hands near 38,58 far 42,59
death-kaftan 5: 38 x 24, x 15-52, y 40-63, middle 34, hands near 40,58 far 44,55
death-kaftan 6: 35 x 22, x 18-52, y 42-63, middle 35.5, hands near 29,54 far 41,56
```

Against spec decision 6 and the handoff's note:

- Standing: 22 wide plain, 21 in the kaftan, the least allowed; 32–33 high, columns 21–42, rows 31–63, middle 32 and 31.5.
- Running and bending: highest row 30. The lowest pixel of every frame of every sheet is on row 63.
- Rows of each leg seen in all four standing frames, plain and in the kaftan: 7. Two of them are trousers, and they do not blink, since the hem and the legs stand still while the mage breathes.
- `bend`: full bend (kneeling on the far knee, hands at the ground), half bend, standing, half bend. `death` falls to the right, lies inside columns 18–52, eyes closed in the last frame.
- `run`: near leg ahead, far knee up, far leg ahead, near shin back; frames 5 and 6 lead back to 1.
- Room: at least 4 pixels around every bare head and 8 behind every bare torso in its cell.

Picture for the reviewer: `a picture of the frames, kept only in the working record`, near hand magenta, far hand green; from the top idle, run, bend, death plain, then the same in the kaftan. A far hand behind the body is marked over what covers it. Previews without marks: `.runs/drawing-code/mage-3/preview-plain.png` and `preview-kaftan.png`.

## Own-work check

The requirement most at risk was that standing, running, bending and falling read well. I looked at all eight sheets enlarged, at the run and the fall as strips on the forest, and at silhouettes beside the craftsman, today's mage and mages 1 and 2. Corrected after looking:

- stray pixels and open-looking eyes in the bowed and the raised head;
- the raised near boot stood on top of the other in run frame 4;
- uneven steps: the feet spread 6 pixels wider in one contact frame of the run than in the other, now less;
- kneeling lifted the figure off the ground;
- a dark strip of trousers lay over the far sleeve of the kaftan while standing, and showed beside its hem in the half bend.

I also read the colour under every hand point: a skin shade in all eight arm drawings, covered by no sleeve.

By eye, what I would look at first: in the last frame of the fall the head rests propped on the beard, so the hood stands well above the body; in run frame 1 the feet are still a little closer together than in frame 3, because the near hip lies behind the far one.

**Walk:** none. The change is visible only on the drawings page, which does not work on this branch yet.

## Choices

- Departure from the draft: the legs are one row longer and the robe one row shorter. In the draft the robe hid the trousers. Rejected: the draft's lengths. If wrong: two rows of the grids.
- The figure breathes by lowering the arms, then the head, by one row, as mage 1 does since its fix; the torso stays, so that the trousers do not blink. If wrong: `frames.json` alone.
- The full bend is a kneel, as mage 2's; a stoop on straight legs would keep the hands off the ground. If wrong: one frame of `frames.json`.
- The eyes are closed in the whole `raised` drawing, so also in the first frame of the fall, since a head has at most three drawings.
- The bowed and raised heads began as the draft's own letter grid turned in the drawing code, and were then written by hand; no picture of a pack was read as a source.

## Working copies

- `.runs/executor-7/`: previews, logs, helper scripts, and in it `base/`, a worktree of 8853bbae for the foundation check, without a `.the-way` of its own: the script of the task's worktree was run in it. The worktree was removed with `git worktree remove --force` and pruned, the directory removed.
- Kept: drawing code, previews and `numbers.txt` in `.runs/drawing-code/mage-3/`. The code imports `.runs/drawing-code/mage-1/shapes.mjs`, `.runs/drawing-code/mages/lib.mjs` and the draft `.runs/mage-drafts/mage-3/drawing.mjs`.

**Reaches beyond the dispatch:** `scripts/mage-sprites.mjs`, to know the turns; `executor-6-report.md`, `review-5-findings.md` and `executor-6-edge.mjs` in `reports/`, for the form of the report and what failed in review; `executor-7-edge.mjs` is the last one fitted to this mage.

**Other places that state what changed:** none. The change alters nothing a file states. No product code was taken over.

**Unread material:** `guidelines/styleguide-browser-view.md`: read lines 1–861 and the sections "A picture of a character and the dot before its line name no one" and "The screen of a map run"; the rest, on layouts, controls and other screens, not. `guidelines/coding.md` and `guidelines/testing.md` were not opened: no code or test changed.

**Searches not found or unclear:** none
