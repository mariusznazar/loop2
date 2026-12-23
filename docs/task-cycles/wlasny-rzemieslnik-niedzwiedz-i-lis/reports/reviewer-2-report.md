PASS 516556c9e12db32af94d31e4dcfe7fea543bc5cd

# reviewer-2, slice 2: craftsman 1, plain and in the kaftan

Range `80e97552..516556c9`, one commit, confirmed by the orchestrator after my question (the reviewed
worktree stands on later fox commits). Checks ran in a detached worktree of `516556c9`.

## Findings

**Critical:** none. **Important:** none.

**Minor 1. In the kaftan, the sleeve of the folded arm covers the near hand point.**
- Place: `assets/sprite-sources/craftsman-1/kaftan.png` with the cell `nearArm`/`folded` of
  `parts.json`, hand 29,19 (`farArm`/`folded` is the same); seen in frames 1 and 2 of
  `1-kaftan/death.png`, at 26,43 and 28,44.
- What: the point is on the fist in the body layer, but the kaftan's cuff is drawn over that pixel, so
  the marker falls on straw cloth at the edge of the fist. Mage 2's folded sleeve ends before the point.
  The other three arm drawings are clear.
- Why it matters: a held thing would seem to come out of the sleeve by about a pixel, and `folded` is
  also the pose for later movements (the mouth, a wound). Not blocking: the point is on the hand of
  the body as the materials require, most of the fist shows beside it, and no variant holds a thing yet.
- Evidence: `reviewer-2-folded.mjs`, `the preview picture reviewer-2-hands.png, kept in the ignored record only` (fifth row, first two figures). The
  author's report does not mention it.
- Remedy: end the kaftan's folded sleeve one or two pixels earlier; the body under it is then the wrist.

**Minor 2. Between frames 6 and 7 of `death` the near arm jumps.**
- Place: `frames.json`, `death` 6 and 7 (`nearArm` turns 1, then 3; torso `stooped`, then `upright`).
- What: the near hand goes from 41,58, ahead of the head, to 24,50, along the back, in one frame, while
  the shirt's back becomes the apron's front.
- Why it matters: the end of the fall reads as a small flip rather than a settling. Not blocking: the
  fall to the right reads, and the lying figure is one clear shape with closed eyes.
- Evidence: hand positions from `reviewer-2-probe.mjs`; seen on the enlarged frames. Judged on stills,
  not in motion.

Out of scope: none.

## What the handoff asked to judge

- **Not traced.** Laid over today's craftsman and mage 2 in every frame at the best shift within 6
  columns and 4 lines: the silhouettes share 0.40 to 0.68 of their joint area with today's craftsman and
  0.57 to 0.71 with mage 2. No overlapping pixel has the same colour as today's; at most 19 a frame
  match mage 2. The part of the drawing code I read builds shapes from text rows and strokes, and a
  search of the code found the finished sheets opened only by the comparison and preview steps.
- **Places for gear, in all four motions.**
  - Cap: gear place `head`; it hides the headband (`start` of `head`) and lies on the bare hair, which is
    whole in `level`, `bowed` and `raised`. The cell leaves 18 clear lines above the head.
  - Leggings: gear place `legs`, over all four leg drawings; they hide the trousers. The boots belong to
    the body, as on mage 2. Kneeling and lying frames show little of the far leg.
  - Carrier: behind the `torso`, turning with it; 14 clear columns behind the torso in each drawing's cell.
  - Shield: the `hand` point of `farArm`, or of `nearArm` for a shield in front.
  - Weapon: the `hand` point of either arm, just behind that arm. In `run` 3 the far hand is hidden behind
    the torso, so a thing there shows only where it reaches past the body. In lying frames 7 and 8 the far
    hand is under the head; the near one is free along the back.
- **Hand points.** Every point is on a body pixel of its fist, in all 48 frames. Where the marked pixel
  shows something else, another part passes in front: far hand in `run` 3, in `death` 6 to 8, and in the
  kaftan's standing frames, where the hem covers the point but part of the fist shows. The exception is
  Minor 1.
- **Kaftan.** No visible pixel of the torso or arms comes from the starting clothes, and none of the
  bare torso shows, in all 24 frames; only fists are bare. Headband and trousers stay. Cut, hem, cord
  and all 7 colours are those of mage 2's kaftan.
- **Silhouette.** Bare round head and square shoulders over two separate legs: unlike mage 2's brim and
  pointed hat, and unlike today's large head on a small body.
- **Not childish; motions read.** Small head, broad build, small eyes. `run` 1 to 4 is a whole step
  (contact, passing, opposite contact, passing) and 6 leads into 1. `bend` 1 is the full bend with both
  hands at the ground, and the loop rises once, at 4. `death` falls to the right.
- **Style and bounds.** Every edge pixel above the ground line is in an edge colour, with no partly
  transparent pixel. All numbers of *Goal* hold. The 5 trouser lines in standing frames 2 and 3 include
  one line in the trousers' darkest shade, which the styleguide counts as a colour of the material.

## Own-work check and walk of the author

The requirement the author named, the kaftan hiding everything, fits, and its check would catch a
failure; my check by layer agrees. Leaving the walk to slice 7 agrees with the slice: the change shows
only on the drawings page.

## Declined to judge

- The look in motion on the drawings page and at night: a later slice's.
- D-271 still describes the craftsman as the pack's base character: these are variants outside
  `assets/sprites/`, and today's craftsman stays in the game.

## Checks

In the detached worktree of `516556c9`, unless said otherwise:

- `node --test --test-concurrency=3 tests/craftsman-variants.test.mjs`: 8 of 8 passed.
- `node scripts/craftsman-variants.mjs` and `node scripts/mage-sprites.mjs`, then `git status --short`:
  nothing listed, so the committed output equals the materials and the mages are unchanged.
- `readDrawingVariants`: `1` and `1-kaftan`, 64 x 64, idle 4, run 6, bend 6, death 8.
- `sheet-frames.mjs measure` on all eight sheets: equal to the author's table.
- `npx prettier --check` on `parts.json` and `frames.json`: passed.
- PNG chunks of all 11 pictures: IHDR, IDAT, IEND, nothing after the end.
- Crafted input at the trust boundary: a picture with a text chunk, one with bytes after its end, and a
  foreign `.html` file in the variant's directory were each refused by `readDrawingVariants`, naming the
  file. Restored afterwards.
- `reviewer-2-probe.mjs <directory for pictures>`, run from a worktree's root: owner of each visible
  pixel, hand points, room in the cells, overlaps, enlarged pictures. All looked at, plus the bare body.
- `executor-2-own.mjs`: the author's result repeated.
- Not run: the full `npm test` and any product gate, as the handoff says.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `scripts/drawing-variants.mjs`: the reader at the trust boundary.
- `.claude/skills/loop2-scene-art/image.mjs`: used by the probe.
- `figure-parts.ts` at `79135d51`: named in *Goal*, for the meaning of the drawing names.
- `.runs/drawing-code/craftsman/craftsman-1.mjs`: for the question of tracing.

## Working copies

`.runs/reviewer-2/` held the detached worktree `wt`, scripts and pictures. The worktree was removed with
`git worktree remove --force` and pruned, and the directory was removed. Kept in `reports/`:
`reviewer-2-probe.mjs`, `reviewer-2-folded.mjs`, `the preview picture reviewer-2-hands.png, kept in the ignored record only`.

## Unread material

- `guidelines/styleguide-browser-view.md`: only its section on the style of the mage and the wolf, and
  the headings, were read.
- `.runs/style-reference/mage-2/*.mjs`: not read. Mage 2's `parts.json` and `frames.json` were used
  through the script, not read as text.
- `craftsman-1.mjs`: its first 150 lines; `kit.mjs`, `shared.mjs`, `compare.mjs` and `look.sh`: searched
  for the pictures they open, not read.

## Searches not found or unclear

None.
