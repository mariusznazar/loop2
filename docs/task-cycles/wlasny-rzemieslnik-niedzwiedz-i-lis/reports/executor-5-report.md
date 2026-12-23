# Report: executor-5, slice 5 — bears 1, 2 and 3

**Status:** done

## Commits and files

On the detached worktree `.runs/executor-5/wt`, base 2b5ba7a0; the worktree is left for the orchestrator.

- 885679b3 bear 1, the high-shouldered one
- a63c4fd0 bear 2, the heavy one
- f281e812 bear 3, the rangy one

Each commit adds `assets/sprite-variants/creatures/bear/<label>/` with `idle.png`, `run.png`, `bite.png`,
`death.png` (binary) and `variant.json` (+9, −0). Nothing else is changed; `git status --short` is empty after the commits
and listed only these 15 files before them.

The drawing code is kept in `.runs/drawing-code/bear/` of the task worktree: `kit.mjs` (tools), `bear1.mjs`,
`bear2.mjs`, `bear3.mjs` (one drawing each: own body, head, legs, poses), `build.mjs`. The one command, from the task
worktree's root: `node .runs/drawing-code/bear/build.mjs <directory …/creatures/bear>`. It writes all fifteen files and removes
any other file in the three directories. The committed files are its last output. It opens no picture;
only `compare.mjs` and `sheet.mjs` (previews) read pictures.

## Checks

- The reader command of *Checks*: exit 0; labels 1, 2, 3, each sink 4, frames 64 × 64, idle 1, run 5, bite 3, death 4.
- `sheet-frames.mjs measure` for 1, 2, 3: exit 0 each; every frame's lower edge reads 60. Compared by hand with
  the bounds of *Goal*: all inside. Same numbers as the table below.
- `node .runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/executor-5-check.mjs .runs/executor-5/wt/assets/sprite-variants/creatures/bear`
  (from the task worktree's root): exit 0, `nothing wrong`. It checks: each edge pixel is a darkest shade; no such
  shade stands inside a figure; columns 0 and 63 are empty; the lowest pixel is on line 59; pixels are opaque or clear;
  each figure is one piece; the standing size; `bite` frame 0 equals `idle`; the sink. An earlier run exited 1 on bear 2, `run` frame 0
  (tail on column 63); the pose was corrected in the code.
  Its limit: a finished PNG does not say which material a pixel is, so the script accepts the darkest shade of any material of that
  bear. That it is the pixel's own material follows from `finish` in `kit.mjs`, not from the script.
- Previews of all twelve sheets on snow (`#c8d4e0`) and of the bears on a dark colour (`#1e2436`), and the comparison of the standing figures: looked at.
  The dark preview was taken before the last correction (claws no longer drawn over the muzzle and the near paws); after it the sheets were looked at on snow, and the standing bears on both.
- Not run: `npm test` and every Node test file, as the handoff says. No walk on the drawings page: slice 7 takes it.

## Measured numbers of every frame

Columns and lines from 0, inclusive.

```
1 idle 0: columns 2-61 (60 wide), lines 8-59 (52 high), 2017 pixels, 1 piece(s)
1 run 0: columns 6-62 (57 wide), lines 9-59 (51 high), 1744 pixels, 1 piece(s)
1 run 1: columns 3-61 (59 wide), lines 8-59 (52 high), 1877 pixels, 1 piece(s)
1 run 2: columns 2-60 (59 wide), lines 7-59 (53 high), 2039 pixels, 1 piece(s)
1 run 3: columns 2-60 (59 wide), lines 10-59 (50 high), 1897 pixels, 1 piece(s)
1 run 4: columns 4-61 (58 wide), lines 10-59 (50 high), 1821 pixels, 1 piece(s)
1 bite 0: columns 2-61 (60 wide), lines 8-59 (52 high), 2017 pixels, 1 piece(s)
1 bite 1: columns 6-62 (57 wide), lines 11-59 (49 high), 1852 pixels, 1 piece(s)
1 bite 2: columns 1-60 (60 wide), lines 6-59 (54 high), 2081 pixels, 1 piece(s)
1 death 0: columns 4-62 (59 wide), lines 8-59 (52 high), 2012 pixels, 1 piece(s)
1 death 1: columns 3-60 (58 wide), lines 17-59 (43 high), 1764 pixels, 1 piece(s)
1 death 2: columns 3-61 (59 wide), lines 22-59 (38 high), 1476 pixels, 1 piece(s)
1 death 3: columns 3-61 (59 wide), lines 27-59 (33 high), 1219 pixels, 1 piece(s)
1: 2679 edge pixels, 36 colours
2 idle 0: columns 2-61 (60 wide), lines 11-59 (49 high), 2240 pixels, 1 piece(s)
2 run 0: columns 4-62 (59 wide), lines 10-59 (50 high), 2049 pixels, 1 piece(s)
2 run 1: columns 3-62 (60 wide), lines 10-59 (50 high), 2124 pixels, 1 piece(s)
2 run 2: columns 1-61 (61 wide), lines 12-59 (48 high), 2242 pixels, 1 piece(s)
2 run 3: columns 2-60 (59 wide), lines 13-59 (47 high), 2073 pixels, 1 piece(s)
2 run 4: columns 4-61 (58 wide), lines 12-59 (48 high), 1966 pixels, 1 piece(s)
2 bite 0: columns 2-61 (60 wide), lines 11-59 (49 high), 2240 pixels, 1 piece(s)
2 bite 1: columns 6-62 (57 wide), lines 14-59 (46 high), 1996 pixels, 1 piece(s)
2 bite 2: columns 2-61 (60 wide), lines 9-59 (51 high), 2299 pixels, 1 piece(s)
2 death 0: columns 4-62 (59 wide), lines 14-59 (46 high), 2126 pixels, 1 piece(s)
2 death 1: columns 4-62 (59 wide), lines 16-59 (44 high), 1927 pixels, 1 piece(s)
2 death 2: columns 2-61 (60 wide), lines 22-59 (38 high), 1684 pixels, 1 piece(s)
2 death 3: columns 2-61 (60 wide), lines 28-59 (32 high), 1371 pixels, 1 piece(s)
2: 2471 edge pixels, 38 colours
3 idle 0: columns 2-60 (59 wide), lines 6-59 (54 high), 1992 pixels, 1 piece(s)
3 run 0: columns 4-62 (59 wide), lines 12-59 (48 high), 1625 pixels, 1 piece(s)
3 run 1: columns 2-61 (60 wide), lines 8-59 (52 high), 1810 pixels, 1 piece(s)
3 run 2: columns 1-61 (61 wide), lines 11-59 (49 high), 1927 pixels, 1 piece(s)
3 run 3: columns 2-60 (59 wide), lines 14-59 (46 high), 1775 pixels, 1 piece(s)
3 run 4: columns 3-61 (59 wide), lines 12-59 (48 high), 1700 pixels, 1 piece(s)
3 bite 0: columns 2-60 (59 wide), lines 6-59 (54 high), 1992 pixels, 1 piece(s)
3 bite 1: columns 7-61 (55 wide), lines 11-59 (49 high), 1810 pixels, 1 piece(s)
3 bite 2: columns 1-60 (60 wide), lines 13-59 (47 high), 1931 pixels, 1 piece(s)
3 death 0: columns 3-61 (59 wide), lines 16-59 (44 high), 1922 pixels, 1 piece(s)
3 death 1: columns 1-60 (60 wide), lines 24-59 (36 high), 1588 pixels, 1 piece(s)
3 death 2: columns 2-60 (59 wide), lines 28-59 (32 high), 1390 pixels, 1 piece(s)
3 death 3: columns 2-60 (59 wide), lines 34-59 (26 high), 1121 pixels, 1 piece(s)
3: 2719 edge pixels, 39 colours
nothing wrong
```

## Silhouettes

`reports/the preview picture executor-5-compare.png, kept in the ignored record only`: bears 1, 2, 3, wolf 3, today's bear, today's fox, with silhouettes, on snow and on dark, feet on one line.
Share of the area covered by only one of the two standing figures:

```
1 / 2: covered by either 2320, by one only 383 (17 %)
1 / 3: covered by either 2299, by one only 589 (26 %)
1 / wolf3: covered by either 2253, by one only 1372 (61 %)
1 / today: covered by either 2455, by one only 877 (36 %)
1 / fox: covered by either 2122, by one only 1463 (69 %)
2 / 3: covered by either 2412, by one only 592 (25 %)
2 / wolf3: covered by either 2442, by one only 1527 (63 %)
2 / today: covered by either 2489, by one only 722 (29 %)
2 / fox: covered by either 2298, by one only 1592 (69 %)
3 / wolf3: covered by either 2328, by one only 1547 (66 %)
3 / today: covered by either 2305, by one only 602 (26 %)
3 / fox: covered by either 2198, by one only 1640 (75 %)
wolf3 / today: covered by either 2430, by one only 1727 (71 %)
wolf3 / fox: covered by either 1206, by one only 531 (44 %)
today / fox: covered by either 2265, by one only 1750 (77 %)
```

Bears 1 and 2 are the closest pair (17 %). By eye they differ in the line of the back (hump and fall against level), the height of
the head (nose about line 33 against 28) and the gap under the belly. The new fox variants of the parallel slice were not
there to compare with; only today's fox was.

## Own-work check

Most likely to fail: "each reads as a bear at a glance, unlike the wolf". The first bear 3 failed it on the preview: a thin long muzzle, a cream chest and a white
back made it wolf-like. Redrawn with a shorter, deeper muzzle, a steep forehead, thicker legs, browner fur, fewer silver tips and a tan
chest. The first bear 2 had a round head with large ears, near to childish; its muzzle was lengthened and its ears made smaller.
This is the maker's own judgement; an independent look is worth having.

## Behaviour a user sees

None in the game. The drawings page alone shows the change; its walk (*To do* 4, the night of *To do* 5) is left to slice 7.

## Choices

- Each strike also lifts the near forepaw. Rejected: a strike of the head alone, which reads weaker. Cost if wrong: one frame per bear.
- Bear 1 has dark claws, bears 2 and 3 pale ones, so that they stand out from the paw. Cost if wrong: one palette line.
- All three lie on the belly at the end of `death`, with different falls. Rejected: bear 3 on its side.
- The crescent of bear 2 is left out in the last two frames of `death`, where the head covers most of it and left loose pale pixels.
- Three commits were made together at the end, not each as its label was finished, because the shared tools (claws, stray hairs) changed all three until the end.

## The rest

- **Reach beyond the dispatch:** `assets/sprite-variants/README.md` (form of a variant), `slice.md`, the start of `walkthrough.md`; `assets/sprites/fox-*.png` measured and compared, because *Goal* asks for a difference from a fox.
- **Working copies:** none beside `wt`. Kept on purpose: `.runs/drawing-code/bear/` with its previews.
- **Other places that state what changed:** none; no file states the bears' variants.
- **Unread material:** read in part: `guidelines/styleguide-browser-view.md` (the start, and the section on the mage's and the wolf's style whole), D-271 (the ends of some long lines of *Rationale* and *Rejected* cut), the part map's browser-view (its description cut). D-316's end, D-317, D-322 and D-349 were read only after the drawings were committed; nothing in them asks for a change of the files.
- **Searches not found or unclear:** none
- **Problems:** none
