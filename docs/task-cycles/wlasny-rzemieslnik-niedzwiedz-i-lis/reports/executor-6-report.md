# Report: executor-6, slice 6 — foxes 1, 2 and 3

**Status:** done

## Files and commits

Fifteen new files, `assets/sprite-variants/creatures/fox/{1,2,3}/{idle,run,bite,death}.png` (binary) and `variant.json` (9 lines added each, 0 removed), one commit a label:

- `907dc3e521de6785f4a1c7d41054b3d5d66e6341` fox 1
- `f70039a0a623186bc3bbdf84c64cf7bd7b5566a1` fox 2
- `c2149a6a353721ded890faa562b2c917fda0f298` fox 3

The drawing code is kept at `.runs/drawing-code/fox/` of the task worktree: `kit.mjs` (shapes and fur), `fox1.mjs`, `fox2.mjs`, `fox3.mjs` (each its own body, head, legs and poses), `build.mjs`, `compare.mjs`. From that directory `node build.mjs <absolute root to write into>` writes the five files of each label and the previews `look<label>-snow.png` and `look<label>-dark.png`; `node compare.mjs <root>` writes `compare.png`. `kit.mjs` takes over the method of wolf 3's reference code (`lib.mjs`, `fur.mjs`), adapted to a 64-line frame.

## The three foxes

- 1, winter: deep body, thick white ruff under the throat, level brush with a white tip; rust red, black stockings. Runs in a short bounding gallop; bites by a leap at the height of its shoulders; falls and lies on its belly side, the legs drawn back.
- 2, slender: narrow body, clear neck, long thin legs, tall ears, tail raised in a curve with a dark tip; ochre and sand, brown stockings. Runs in long bounds; rears and snaps from above; the hind legs give way first, and it ends lying with the legs stretched out.
- 3, stalker: head under the line of the back, raised shoulder blades, bent legs, the largest tail, hanging, white-tipped; dark brown back and legs over rust. Runs low and flat; shoots forward along the ground; the fore legs fold first and it ends on its belly.

## Checks

| Check | Exit | Result |
|---|---|---|
| the slice's `readDrawingVariants` command | 0 | labels 1, 2, 3, each sink 16, frames 64 x 64, idle 1, run 4, bite 4, death 4 |
| `sheet-frames.mjs measure` for each label | 0, 0, 0 | the numbers below, all inside the bounds of *Goal* |
| `node executor-6-edges.mjs <root of the pictures>` (beside this report) | 0 | faults 0: no edge pixel outside the darkest shade (2150, 2415, 2319 edge pixels), none of those shades inside a figure, no pixel on columns 0 and 63, lowest line 47 in every frame, no half-transparent pixel, bite 0 equal to idle, no other frame repeated |
| previews on snow and dark, `compare.png` | 0 | looked at: every sheet of 1 and 3 on both grounds; fox 2 on snow in its final state and on dark in the state before it was lowered by one or two lines, with the same colours |
| `git status --short` before the commits | 0 | only `assets/sprite-variants/creatures/fox/`; clean after them |

Not run: Node tests and `npm test`, as the handoff says. No walk on the drawings page: left to slice 7.

**Own-work check.** The requirement most likely missed was that each fox reads as a fox and not as a small wolf. The first drawing of fox 3 failed it when looked at: its ears vanished in the neck and the back ran into the tail as one hump, near a bear. It was redrawn with a notch behind the ears, a slimmer body and a narrow tail root, then compared again. The first standing fox 2 was also 35 lines high against the bound of 33; it now has 33. No test pins the look; it is my judgement from the previews.

**Silhouettes.** Standing figures laid over each other on the line of feet, share of the covered pixels that only one of the two covers:

| | fox 2 | fox 3 | wolf 3 | today's fox | today's bear |
|---|---|---|---|---|---|
| fox 1 | 29% | 39% | 37% | 38% | about 75% |
| fox 2 | | 50% | 48% | 40% | about 77% |
| fox 3 | | | 36% | 45% | about 73% |

The bear column is from the build before the last small lowering of foxes 1 and 2. The new bear variants of the other slice were not compared; they are not in this worktree. No colour of any fox is among the 7 colours of today's fox (32, 33 and 30 colours of their own), and the drawing code opens no picture.

## Measured numbers

The right and lower edges are one past the last pixel.

```
fox/1/idle.png frame 0: figure 56 px wide, 31 px high (x 7-63, y 17-48 of its frame of 64 x 64)
fox/1/run.png frame 0: figure 55 px wide, 29 px high (x 8-63, y 19-48 of its frame of 64 x 64)
fox/1/run.png frame 1: figure 56 px wide, 30 px high (x 7-63, y 18-48 of its frame of 64 x 64)
fox/1/run.png frame 2: figure 56 px wide, 29 px high (x 7-63, y 19-48 of its frame of 64 x 64)
fox/1/run.png frame 3: figure 55 px wide, 29 px high (x 8-63, y 19-48 of its frame of 64 x 64)
fox/1/bite.png frame 0: figure 56 px wide, 31 px high (x 7-63, y 17-48 of its frame of 64 x 64)
fox/1/bite.png frame 1: figure 54 px wide, 29 px high (x 9-63, y 19-48 of its frame of 64 x 64)
fox/1/bite.png frame 2: figure 57 px wide, 32 px high (x 3-60, y 16-48 of its frame of 64 x 64)
fox/1/bite.png frame 3: figure 55 px wide, 26 px high (x 8-63, y 22-48 of its frame of 64 x 64)
fox/1/death.png frame 0: figure 53 px wide, 30 px high (x 10-63, y 18-48 of its frame of 64 x 64)
fox/1/death.png frame 1: figure 55 px wide, 21 px high (x 8-63, y 27-48 of its frame of 64 x 64)
fox/1/death.png frame 2: figure 55 px wide, 18 px high (x 7-62, y 30-48 of its frame of 64 x 64)
fox/1/death.png frame 3: figure 55 px wide, 14 px high (x 7-62, y 34-48 of its frame of 64 x 64)
fox/2/idle.png frame 0: figure 56 px wide, 33 px high (x 7-63, y 15-48 of its frame of 64 x 64)
fox/2/run.png frame 0: figure 54 px wide, 31 px high (x 8-62, y 17-48 of its frame of 64 x 64)
fox/2/run.png frame 1: figure 55 px wide, 32 px high (x 7-62, y 16-48 of its frame of 64 x 64)
fox/2/run.png frame 2: figure 55 px wide, 30 px high (x 7-62, y 18-48 of its frame of 64 x 64)
fox/2/run.png frame 3: figure 55 px wide, 30 px high (x 7-62, y 18-48 of its frame of 64 x 64)
fox/2/bite.png frame 0: figure 56 px wide, 33 px high (x 7-63, y 15-48 of its frame of 64 x 64)
fox/2/bite.png frame 1: figure 52 px wide, 34 px high (x 10-62, y 14-48 of its frame of 64 x 64)
fox/2/bite.png frame 2: figure 54 px wide, 36 px high (x 5-59, y 12-48 of its frame of 64 x 64)
fox/2/bite.png frame 3: figure 56 px wide, 31 px high (x 7-63, y 17-48 of its frame of 64 x 64)
fox/2/death.png frame 0: figure 53 px wide, 31 px high (x 10-63, y 17-48 of its frame of 64 x 64)
fox/2/death.png frame 1: figure 53 px wide, 25 px high (x 9-62, y 23-48 of its frame of 64 x 64)
fox/2/death.png frame 2: figure 54 px wide, 18 px high (x 8-62, y 30-48 of its frame of 64 x 64)
fox/2/death.png frame 3: figure 54 px wide, 14 px high (x 8-62, y 34-48 of its frame of 64 x 64)
fox/3/idle.png frame 0: figure 56 px wide, 27 px high (x 7-63, y 21-48 of its frame of 64 x 64)
fox/3/run.png frame 0: figure 55 px wide, 27 px high (x 8-63, y 21-48 of its frame of 64 x 64)
fox/3/run.png frame 1: figure 55 px wide, 26 px high (x 7-62, y 22-48 of its frame of 64 x 64)
fox/3/run.png frame 2: figure 56 px wide, 28 px high (x 7-63, y 20-48 of its frame of 64 x 64)
fox/3/run.png frame 3: figure 55 px wide, 26 px high (x 7-62, y 22-48 of its frame of 64 x 64)
fox/3/bite.png frame 0: figure 56 px wide, 27 px high (x 7-63, y 21-48 of its frame of 64 x 64)
fox/3/bite.png frame 1: figure 51 px wide, 23 px high (x 12-63, y 25-48 of its frame of 64 x 64)
fox/3/bite.png frame 2: figure 60 px wide, 27 px high (x 2-62, y 21-48 of its frame of 64 x 64)
fox/3/bite.png frame 3: figure 55 px wide, 25 px high (x 8-63, y 23-48 of its frame of 64 x 64)
fox/3/death.png frame 0: figure 54 px wide, 26 px high (x 9-63, y 22-48 of its frame of 64 x 64)
fox/3/death.png frame 1: figure 53 px wide, 25 px high (x 9-62, y 23-48 of its frame of 64 x 64)
fox/3/death.png frame 2: figure 55 px wide, 16 px high (x 8-63, y 32-48 of its frame of 64 x 64)
fox/3/death.png frame 3: figure 55 px wide, 14 px high (x 7-62, y 34-48 of its frame of 64 x 64)
```

## Behaviour a user sees

The change alters nothing in the game: the variants show only on the drawings page, whose walk slice 7 takes over (*To do* 4 and the night of *To do* 5).

## Choices

- The last frames lie on the belly or half on the side with the back up, not flat on the side with four legs shown; rejected: a full side pose, which at 14 lines reads less clearly. If wrong, one frame of each fox is redrawn.
- Fox 2's pouncing frame is 36 lines high and fox 3's lunge starts on column 2, outside the numbers of the standing figure, which *Goal* sets for standing alone. If wrong, two poses change.
- The picture of the fox in `bite` 1 draws back up to 5 columns before the spring, to give the leap its length.

## Other sections

**Reaches beyond the dispatch:** `.claude/skills/loop2-scene-art/image.mjs`, to write and read PNG; `assets/sprites/bear-idle.png`, to compare the silhouette; the author's rules for scripts and git, which his hook demands.

**Working copies:** the scratch files `today.png` and `m1.txt` to `m3.txt` stood in `.runs/executor-6/` and were removed. The worktree `.runs/executor-6/wt` stays for the orchestrator; `.runs/drawing-code/fox/` stays as the handoff says.

**Other places that state what changed:** none; the slice adds files and alters nothing a file states. The code taken over from the wolf's reference lies in ignored directories only.

**Unread material:** `guidelines/styleguide-browser-view.md` — read: its list of headings, part of the table of roles and the section "The style of the mage and of the wolf" whole; the rest, on screens and controls, not read. `.runs/style-reference/wolf-3/sheet.mjs` and the others named were read whole.

**Searches not found or unclear:** none.

**Problems:** `.the-way` is not populated in the slice's worktree; the method was read from the task worktree, as the handoff allows. No check of this slice needs it.
