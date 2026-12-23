PASS 7ab65ba8c4356482c0bc8fbb7a93b8b1d500b620

# reviewer-3, slice 3: craftsman 2, plain and in the kaftan

Range `3a34c0f8..7ab65ba8`, one commit; the head of the reviewed worktree matches.

## Findings

**Critical:** none. **Important:** none.

**Minor 1. In the kaftan, the sleeve of the folded arm covers the near hand point.**
- Place: `assets/sprite-sources/craftsman-2/kaftan.png`, cell `nearArm`/`folded` of `parts.json`, hand
  29,19 (`farArm`/`folded` is the same); seen in `2-kaftan/death.png`, frames 1 and 2, at 28,41 and 30,42.
- What: the point is on the fist in the body layer, but one pixel of the cuff is drawn over it. Mage 2's
  folded sleeve ends before the point. The other three arm drawings are clear.
- Why it matters: a held thing would seem to come out of the cuff by about a pixel, and later movements
  may use `folded`. Not blocking: the point lies on the hand of the body, as the materials require, most
  of the fist shows beside it, and no variant holds a thing yet. Craftsman 1 has the same fault.
- Evidence: `reviewer-3-folded.mjs`, `the preview picture reviewer-3-hands.png, kept in the ignored record only` (fifth row, first two figures). The author's
  report does not mention it.
- Remedy: end the folded kaftan sleeve a pixel or two earlier.

**Minor 2. Two trouser pixels stick out beside the clothes at the waist in `bend` 3 and 5.**
- Place: `frames.json`, `bend` 3 and 5, `nearLeg` shift `[-1, -2]`; pixels 26,48 and 26,49 of the frame, 4 to 5
  lines above the hem, in both variants.
- What: the top of the near leg passes the back of the leaning torso. In the plain variant the dark
  pixels merge with the vest's dark edge; in the kaftan they stand as a dark speck on the straw back.
- Why it matters: a small flaw seen twice in each loop of `bend`, in the variant shown for the worn
  thing. Not blocking: two pixels, the garment still reads, and they are leg clothes, not clothes of the
  torso or the arms.
- Evidence: `reviewer-3-legs-and-input.mjs` (lines "legs behind the torso above its hem"),
  `the preview picture reviewer-3-hands.png, kept in the ignored record only` (fourth row, first and third figure).
- Remedy: move the near leg a pixel forward, or lower, in these two frames.

**Minor 3. Between frames 6 and 7 of `death` the near arm jumps.**
- Place: `frames.json`, `death` 6 and 7 (`nearArm` turns 1, then 3; torso `stooped`, then `upright`).
- What: the near hand goes from 42,58, by the head, to 23,53, along the hip, in one frame, while the
  vest's back becomes its open front.
- Why it matters: the end of the fall reads as a small flip, not a settling. Not blocking: the fall to
  the right reads and the lying figure is one clear shape. Craftsman 1 uses the same recipe. Judged on
  stills, not in motion.

Out of scope: none.

## What the handoff asked to judge

- **Not traced.** Laid over today's craftsman and mage 2 at the best shift within 6 columns and 4 lines,
  the silhouettes share 0.40 to 0.77 of their joint area with today's craftsman and 0.51 to 0.71 with
  mage 2. The highest values are the standing frames, where any two upright figures of this size overlap
  much; head, shoulders, hands and legs do not line up there. No overlapping pixel has the colour of
  today's craftsman; at most 25 a frame match mage 2, whose skin colours he shares. The drawing code I
  read builds shapes from text rows and strokes; the code opens pictures only to preview and compare.
- **Places for gear, in all four motions.**
  - Cap: gear place `head`. It hides the felt cap (`start` of `head`) and lies on bare hair, which is
    whole in `level`, `bowed` and `raised` (`the preview picture reviewer-3-bare.png, kept in the ignored record only`). 19 clear lines above the bare head.
  - Leggings: gear place `legs`, over all four leg drawings, in place of the trousers. The boots belong
    to the body, as on mage 2. Kneeling and lying frames show little of the far leg.
  - Carrier: behind the `torso`, turning with it; 16 clear columns behind the torso in its cell.
  - Shield: the `hand` point of `farArm`, or of `nearArm` for a shield in front.
  - Weapon: the `hand` point of either arm, just behind that arm. In `run` 3 the far hand is mostly
    behind the torso, so a thing there shows only where it reaches past the body. In `death` 6 to 8 the
    far hand is under the head; the near one is free.
- **Hand points.** Every point is on a body pixel of its fist in all 48 frames. Where the marked pixel
  shows something else, another part passes in front: the far hand in `run` 3, `run` 4 (near thigh),
  `bend` 2 (near fist) and `death` 6 to 8. The one exception is Minor 1.
- **Kaftan.** By owner of each visible pixel, nothing of the starting clothes of torso and arms and
  nothing of the bare torso shows in any of the 24 frames; only fists are bare. Felt cap and trousers
  stay. It has the cut, hem and cord of mage 2's kaftan and exactly the same colours.
- **Silhouettes.** Flat cap with a short peak, narrow shoulders and long separate legs: no brim, no
  pointed hat, no robe. Unlike today's large round head on a small body. From craftsman 1 he differs in
  width (14 columns against 18), in the peak and in the longer, thinner legs, in the kaftan too.
- **Not childish; motions read and close.** Bare head 10 x 11 in a figure of 33 lines, long limbs, small
  eyes. `run` 1 to 4 is a whole step (contact, passing, opposite contact, passing); 6 leads into 1.
  `bend` 1 is the full bend with both hands at the ground; the loop rises once, at 4. `death` falls
  right; 7 and 8 lie with closed eyes.
- **Style and bounds.** Four colours a material, the edge in the dark shade of its own material, few
  accents, no partly transparent pixel. All numbers of *Goal* hold; fists closed and empty, no tool or
  bag. Exactly the drawings of the common names are present.

## Own-work check and walk of the author

The requirement the author named, the kaftan hiding everything, fits. His colour check could not see the
vest, as he says; my check by layer covers that and agrees. Leaving the walk to slice 7 agrees with the
slice: the change shows only on the drawings page.

## Declined to judge

- The look in motion on the drawings page and at night: a later slice's.
- D-271 still describes the craftsman as the pack's base character in colours of the packs: these are
  variants waiting outside `assets/sprites/` (D-601), and today's craftsman stays in the game.

## Checks

In a detached worktree of `7ab65ba8`, unless said otherwise:

- `node --test --test-concurrency=3 tests/craftsman-variants.test.mjs`: 8 of 8 passed.
- `node scripts/craftsman-variants.mjs` and `node scripts/mage-sprites.mjs`, then `git status --short`:
  nothing listed, so the committed output equals the materials and mages and craftsman 1 are unchanged.
- `readDrawingVariants` command of the slice: `2` and `2-kaftan`, 64 x 64, idle 4, run 6, bend 6, death 8.
- `sheet-frames.mjs measure` on the eight sheets: equal to the author's table.
- `npx prettier --check` on `parts.json` and `frames.json`, with the task worktree's Prettier: passed.
- PNG chunks of all 11 pictures: IHDR, IDAT, IEND, nothing after the end.
- Crafted input at the trust boundary: a picture with a text chunk, one with bytes after its end, an SVG
  named `.png` and a foreign `.html` file were each refused by `readDrawingVariants`, naming the file.
- `reviewer-3-probe.mjs <directory for pictures>`, `reviewer-3-folded.mjs`, `reviewer-3-owners.mjs`,
  `reviewer-3-legs-and-input.mjs` (writes `../pics/bare.png`), each run from a worktree's root: exit 0,
  pictures looked at.
- `executor-3-own.mjs`: the author's result repeated.
- Not run: the full `npm test` and any product gate, as the handoff says.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `reviewer-2-report.md`, `reviewer-2-probe.mjs`, `reviewer-2-folded.mjs`: the probes reused here and the
  comparison with craftsman 1.
- `scripts/craftsman-variants.mjs`: the join; `scripts/drawing-variants.mjs`: run, not read.
- `figure-parts.ts` at `79135d51`, first 90 lines: named in *Goal*, the meaning of the drawing names.
- `.runs/drawing-code/craftsman-2/craftsman-2.mjs`: for the question of tracing.

## Working copies

`.runs/reviewer-3/` held the detached worktree `wt`, scripts and pictures. The worktree was removed with
`git worktree remove --force` and pruned, and the directory was removed. Kept in `reports/`: the four
scripts named above, `the preview picture reviewer-3-hands.png, kept in the ignored record only`, `the preview picture reviewer-3-bare.png, kept in the ignored record only`.

## Unread material

- `guidelines/styleguide-browser-view.md`: only the section on the style of the mage and the wolf read.
- `foundations/part_map.md:3-35`: only its first lines read. The decisions and the invariant of the
  slice's *Read* were read whole.
- `.runs/style-reference/mage-2/*.mjs`: not read. Mage 2's
  `parts.json` and `frames.json` were used through the script, not read as text.
- `craftsman-2.mjs`: its first 60 lines; the other drawing code searched for the pictures it opens.

## Searches not found or unclear

None.
