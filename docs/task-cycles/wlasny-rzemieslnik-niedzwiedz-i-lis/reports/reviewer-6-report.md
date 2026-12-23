PASS c2149a6a353721ded890faa562b2c917fda0f298

Review of slice 6, foxes 1, 2 and 3; range `2b5ba7a0..c2149a6a`, three commits, 15 new files.

## Findings

**Critical:** none. **Important:** none.

**Minor**

1. *Blunt tail tips in motion, foxes 2 and 3.* `assets/sprite-variants/creatures/fox/2/run.png` frames 0, 1 and 3, `fox/2/death.png` frame 3, and `fox/3/run.png` frames 1 and 3. The tail ends in a straight vertical edge 6 to 8 pixels high on column 61, where the standing figure ends in a point. Enlarged, the tail looks sawn off, most clearly the dark tip of fox 2. Nothing is lost at the frame's edge: a rebuild prints no warning of a cut. It comes from the shape, a thick last joint about 4 pixels from a thin end point, so the wide part already reaches column 61. At the scene's double size the tail still reads as a tail, and the accepted wolf 3 has edges of the same height (4 to 9 pixels), so it does not block. Evidence: `reports/reviewer-6-tails.mjs`, column `run`.
2. *The open jaw of fox 1 is weak.* `fox/1/bite.png` frame 2. The mouth is a small red patch under the nose, and the white lower jaw merges with the white ruff, so no open jaw is seen in outline; foxes 2 and 3 show theirs more clearly. The leap still makes the bite read. Evidence: the frame enlarged 8 times.
3. *Single clear pixels inside the figures.* For example `fox/3/idle.png` at (35, 24) in the back, `fox/2/run.png` frame 2 at (32, 26), and `fox/1/idle.png` at (22, 40). The ground shows through as a dot. Wolf 3 has the same, so it is within the style. Evidence: `reports/reviewer-6-tails.mjs`, column `holes`.

## Judgement the handoff asks for

- **Not traced.** Fox 1, 2 and 3 were laid beside and over today's fox and wolf 3. Heads, muzzles, ears, legs and tails do not follow today's outline; only the mass of the trunk is common, as in any fox of that size. Each of the 39 frames was compared with every frame of today's fox, wolf and bear, shifted up to 8 columns and by -4 to 34 lines: the best overlap (common pixels over all covered) is 0.71, so no frame is a copy or a moved copy. No colour is shared with those sheets or with wolf 3. The drawing code opens no picture, and its rebuild is byte for byte the committed output.
- **Silhouettes.** They differ from each other: 1 by the ruff and the level tail, 2 by the tall ears, thin legs and raised tail, 3 by the low head and the large hanging tail. All differ from today's fox and today's bear. The nearest pair with another animal is fox 3 and wolf 3, both with a hanging tail and a raised shoulder; the head below the back, the thin muzzle and the larger tail separate them. In colour fox 3 reads as a fox at once.
- **Reads as a fox, not childish.** Yes for all three, on snow and on dark, enlarged and at double size: thin pointed muzzle, large pointed ears, thin legs, long tail, small eyes, small head.
- **Motions.** `run`: gathered, reaching, landing, drawing the hind legs in, then gathered again; it closes, and the tail swings without a jump. `bite`: starts on the `idle` frame, crouches, springs with the jaws open, draws back. `death`: a fall of its own in each, no frame turned upside down, eyes closed, the last frame lying. Judged from the frames in order, not from a playing animation.
- **Style.** No separate outline, every edge pixel in the darkest shade of its material, four or more shades of fur, darker far legs, moving tufts. This agrees with "The style of the mage and of the wolf".
- **Bounds of *Goal*.** All met; standing figures 56 x 31, 56 x 33 and 56 x 27, nose on column 7, lowest line 47 in every frame, columns 0 and 63 empty.
- **Author's own-work check and walk.** The requirement named (a fox, not a small wolf) is the right weakest point, and I judged it again independently. That the game does not change agrees with the range, which touches only `assets/sprite-variants/`.

## Declined to judge

- The look in motion on the drawings page and at night: a later slice's.
- The silhouettes against the new bear variants: they are not in this range.

## Checks

| Check | Exit | Result |
|---|---|---|
| `git rev-parse HEAD`, `git status --short` in the reviewed worktree | 0 | head as given, clean |
| `git diff --stat 2b5ba7a0..c2149a6a` | 0 | 15 files, all of *Change* |
| the slice's `readDrawingVariants` command | 0 | 1, 2, 3; sink 16; 64 x 64; idle 1, run 4, bite 4, death 4 |
| `sheet-frames.mjs measure` on the three `idle.png`; own measure of all 39 frames | 0 | equal to the author's numbers |
| `executor-6-edges.mjs <root>` | 0 | faults 0; how the drawing code chooses an edge colour was read too, and it takes shade 0 of the pixel's own material |
| rebuild with a copy of the drawing code, `diff -r` with the committed files | 0 | identical |
| own overlap and colour comparison with today's fox, wolf, bear | 0 | best overlap 0.71, shared colours 0 |
| trust boundary: chunks of the 12 PNG files | 0 | IHDR, IDAT, IEND only, no trailing bytes |
| trust boundary: `checkPng` on a fox picture with a tEXt chunk, and with bytes after IEND | 0 | both refused |
| `reviewer-6-tails.mjs <root>` | 0 | findings 1 and 3 |
| own previews: standing figures on snow and dark, silhouettes, overlays, each motion enlarged 8 times, all frames at double size | manual | looked at, as above |

Not run: `npm test` and the product's gates, as the handoff says. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `scripts/png-check.mjs` and `.claude/skills/loop2-scene-art/image.mjs`: to test crafted input and read pictures.
- `assets/sprites/{fox,wolf,bear}-*.png`: to compare for tracing.
- `.runs/drawing-code/fox/`: to rebuild and to see that no picture is read.

## Working copies

The scripts, the copy of the drawing code, its rebuild and the previews stood in `.runs/reviewer-6/`; the directory was removed. No worktree was made. `reviewer-6-tails.mjs` stays beside this report.

## Unread material

- `guidelines/styleguide-browser-view.md`: read its headings and the section "The style of the mage and of the wolf"; the other sections, on screens and controls, not read.
- `foundations/decisions.md`: D-271, D-273, D-349 and D-601 read whole; of D-315 only the opening; D-316, D-317 and D-322 not read.
- `foundations/part_map.md:3-35` and `.runs/style-reference/wolf-3/*.mjs`: not read; wolf 3 was judged from its pictures.

## Searches not found or unclear

- *Goal* asks for paler paws as part of the shared style and also for black, brown and dark stockings on the same foxes. I took the stockings, named for each fox, as holding.
- The handoff file was missing at the first read and was there after the orchestrator's message.
