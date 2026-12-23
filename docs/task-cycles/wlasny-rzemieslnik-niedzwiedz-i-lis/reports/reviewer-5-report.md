PASS f281e8129bc02f8b9627ba7dad3846d376964fd6

Slice 5, range 2b5ba7a0..f281e812: three commits, 15 added files, only those of *Change*.

## Findings

### Critical
None.

### Important
None.

### Minor

1. **Teeth are scattered over a closed muzzle in the gathering frame.** `bite.png` frame 1 of bears 1, 2 and 3, and also `death.png` frame 1 of bear 1 and frames 0 and 1 of bear 2.
   - Wrong: with the jaw open only slightly (`jaw` .12) the drawing code draws the teeth but not the line of the mouth, and the jaw lies over the inside of the mouth. What is left is four to six single white pixels on the pale muzzle, with no mouth. In bear 2's `death` 0 and 1 (`jaw` .3 and .36) a little red shows at the front, and the teeth are still loose dots.
   - Why it matters: enlarged, they read as specks or frost, not as bared teeth, and the mouth line blinks out between `bite` 0 and 1. The motion still reads, because frame 2 has clearly open jaws.
   - Evidence: `reports/reviewer-5-heads.png` (`bite` 1 of 1, 2, 3, then `death` 1 of 1). Code: the condition `if(p.jaw>.05)` near the end of `draw` in `.runs/drawing-code/bear/bear1.mjs`, `bear2.mjs` and `bear3.mjs`. A fix would keep the mouth line and leave out the teeth at a small `jaw`.
2. **The legs merge in the gathered frame of the gallop.** `run.png` frame 0 of bears 1 and 3.
   - Wrong: the near forepaw lies directly on the far hind paw and the legs form one block, so for one frame of five the bear stands on one pillar. Bear 2 keeps its forepaw clear.
   - Why it matters: the frame alone is hard to read. In the sequence it reads as the gathered phase, so the gallop holds.
   - Evidence: `reports/reviewer-5-gather.png`.
3. **The three gallops share one order of phases.** `run.png` of 1, 2 and 3 all go gathered, forelegs reaching, stretched, landing on the forelegs, hind legs swinging in.
   - The stride, lift and bend of the back differ (bear 2 short and low, bear 3 long with a bending back), so *Goal*'s "own gait" is met, but the difference is smaller in motion than in the standing figures. For the look in motion on the drawings page, a later slice.

## Judgement of the points of the handoff

- **Not traced.** Over today's bear, standing: about 28 %, 23 % and 22 % of the joint area belongs to one figure only at the best alignment (shift up to 6 px, mirrored too). Every one of the 39 frames was set against all 13 frames of today's bear: the closest is 17 % (bear 3, `death` 2, against today's last frame, both a lying heap). No pixel has the same colour in the same place, and no colour is shared. Head, back, belly and feet run elsewhere (`reports/reviewer-5-over.png`, upper row; red new only, blue today only). The code that draws opens no picture, and running it again gives the committed files byte for byte.
- **Bears 1 and 2, the closest pair.** 16 % at the best alignment, 17 % as they stand, which agrees with the author. The silhouettes alone still tell them apart: 1 is a peak over the shoulders with a falling back and the muzzle low, 2 is a level block with a higher blunt muzzle and almost no gap under the belly. Colour and the crescent add to it. Not a finding. 1/3 is 24 %, 2/3 is 25 %.
- **Against the other animals.** Wolf 3: 53 to 60 %. New foxes 1, 2 and 3 of the task branch, and today's fox: 59 to 71 %. The bears are about twice as tall in the body, with short tails and round ears; none can be taken for a wolf or a fox.
- **Reads as a bear at a glance.** Yes, all three, at two times the size on snow and enlarged on dark. Bear 1's bare silhouette, with its hump and low head, leans a little towards a boar; the muzzle, round near ear and clawed paws settle it as a brown bear.
- **Not childish.** Small eyes under a dark brow, long muzzles, heads in proportion, ragged outlines.
- **Style.** As wolf 3: tufts in five shades, darker far legs (four shades), pale muzzle and paws, a pale chest (the crescent on 2), no separate line. Bear 2's edge is very dark because its fur is; it is still the darkest shade of its own materials.
- **Motions.** `run` closes from frame 4 to 0. `bite` 0 is `idle`, 1 draws back, 2 strikes with open jaws and a raised paw. `death` sinks in every frame and ends lying with the eyes closed.
- **Bounds of *Goal*.** All met: standing 60 × 52, 60 × 49 and 59 × 54, nose on column 2, lowest pixel on line 59 in all 39 frames, columns 0 and 63 empty.
- **Trust boundary.** The twelve pictures pass `checkPng`. A copy with a text chunk, with bytes after IEND, with an extra SVG file, or with a sink of 64 is refused by name.
- **The author's own-work check** names the right weak point (bear against wolf), and an independent look confirms the result. Its statement that no player-visible behaviour changes agrees with the change.

## Declined to judge

- The look in motion, at night and in the scene on the drawings page: a later slice's, by the handoff.
- Which of the three is best: the human's choice.

## Checks

- `git log`, `git diff --stat 2b5ba7a0..f281e812`, `git rev-parse HEAD`, `git status --short` in `wt`: head as given, clean, 15 files, all mode 100644.
- The reader command of *Checks*: labels 1, 2, 3, sink 4, 64 × 64, idle 1, run 5, bite 3, death 4.
- `sheet-frames.mjs measure` for 1, 2, 3 and today's bear: every number agrees with the author's table.
- `node .runs/drawing-code/bear/build.mjs .runs/reviewer-5/build`, then `diff -r` with the committed directory: no difference.
- `executor-5-check.mjs`: `nothing wrong`. Its limit, that a PNG does not say which material a pixel is, was closed by reading `finish` in `kit.mjs`: an edge pixel takes shade 0 of its own material. My own list of edge colours holds only shade 0 colours.
- `node .runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/reviewer-5-probe.mjs` from the task worktree's root (needs an existing `.runs/reviewer-5/`): exit 0; alignment, shared colours, edge colours, previews. All 39 frames looked at on snow, the standing figures on dark too.
- `node .runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/reviewer-5-hostile.mjs`: the untouched copy accepted, four crafted ones refused.
- Not run: `npm test` and any product gate, as the handoff says. The frames were judged as still sequences, not played as an animation.

## Reaches beyond the dispatch

- `scripts/png-check.mjs`: what the boundary checks.
- `.runs/drawing-code/bear/`: tracing, and the material of the edge pixels.
- `assets/sprites/` (today's bear and fox), and wolf 1 and foxes 1 to 3 under `assets/sprite-variants/creatures/`: comparison.

## Working copies

`.runs/reviewer-5/` of the task worktree held the scripts, previews, a rebuilt copy of the bears and the crafted copies; no worktree was made. Removed. Kept in `reports/`: `reviewer-5-probe.mjs`, `reviewer-5-hostile.mjs`, `reviewer-5-heads.png`, `reviewer-5-gather.png`, `reviewer-5-over.png`.

## Unread material

- `guidelines/styleguide-browser-view.md`: only the section on the style of the mage and the wolf, whole; not the rest of the file.
- `.runs/style-reference/wolf-3/`: only `own.mjs`; not `fur.mjs`, `lib.mjs`, `wolf3.mjs`, `build.mjs`, `sheet.mjs`.
- `foundations/part_map.md`, browser-view: its description, files and trust boundary read.

## Searches not found or unclear

none
