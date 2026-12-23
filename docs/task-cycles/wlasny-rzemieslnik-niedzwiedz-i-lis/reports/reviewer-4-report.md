PASS 0f4dbabac6f56c7c402d710a3c6b1abb744ef1b3

# reviewer-4, slice 4: craftsman 3, plain and in the kaftan

Range `3a34c0f8..0f4dbaba`, one commit, 15 new files; HEAD of the reviewed worktree is the given head.

## Findings

**Critical:** none. **Important:** none.

**Minor 1. The figure stands about three heads high, where *Goal* and `style.md` ask for about four.**
- Place: `assets/sprite-sources/craftsman-3/body.png`, cell `head`/`level`; seen in `idle` of both variants.
- What: the head, crown to chin, takes lines 35 to 44, 10 of 29 lines (2.9 heads).
- Why it matters: the human rejected a figure for looking infantile, and this one has the shortest body of
  the three. Not blocking: the head is as small in pixels as the capped head of craftsman 2 (11 lines each
  as a drawing; craftsman 1 has 12), the eyes are one pixel each, and the thin limbs, moustache and
  receding hair read as an old man, not a child.
- Evidence: `reviewer-4-extra.mjs`; the first row of `reviewer-4-three.png`.
- Remedy, if wanted: one line less of head. The author names the same line as the one to change.

**Minor 2. Little of the near trouser leg shows while standing.**
- Place: `idle` 1 to 4, plain and kaftan, near leg, lines 56 to 60.
- What: the five required lines are there only when the trousers' edge colour `#33241b` is counted. On line
  56 it is a sliver beside the fist, and line 60 is the edge above the shoe. Lighter trouser colour shows on
  three lines (57 to 59); the far leg has four or five.
- Why it matters: leggings put on later show on the near leg mostly in three lines. Not blocking: the
  requirement says "trouser colour", the styleguide counts the edge colour as a colour of the material, and
  mage 2 shows only one or two such lines on that leg. The author says that the count includes the outline.
- Evidence: `reviewer-4-extra.mjs` ("any/lighter than edge").

**Minor 3. Between frames 6 and 7 of `death` the near arm jumps.**
- Place: `frames.json`, `death` 6 and 7 (`nearArm` turns 1, then 3; torso `stooped`, then `upright` turned).
- What: the near hand goes from 40,59, ahead under the face, to 24,52, along the body, in one frame.
- Why it matters: the end of the fall reads as a small flip, not a settling. Craftsman 1 has the same, since
  the recipe started from his. Not blocking: the fall to the right reads and the lying shape is clear.
- Evidence: hand positions from `reviewer-4-probe.mjs`; judged on stills, not in motion.

Out of scope: none.

## What the handoff asked to judge

All of it holds for `3` and `3-kaftan` alike unless said.

- **Not traced.** Laid over today's craftsman and mage 2 (`reviewer-4-over.png`; grey shared, blue craftsman
  3, red the other). Best overlap of silhouettes at any shift within 6 columns and 4 lines: 0.42 to 0.78 with
  today's, 0.50 to 0.70 with mage 2. The 0.78 is `idle`, two compact standing figures of like size; head,
  back, hands and feet have other outlines there. No overlapping pixel has the colour of today's; at most 17
  a frame match mage 2. The part of the drawing code I read builds the shapes from text rows and strokes, and
  finished pictures are opened only by its comparison and preview steps.
- **Places for gear, in standing, running, bending and dying.**
  - Cap: gear place `head`. It hides the tie of the hair (`start` of `head`) and lies on bare hair, whole in
    `level`, `bowed` and `raised`; the tail stays out behind it. At least 19 clear lines above the head.
  - Leggings: gear place `legs`, over all four leg drawings; they hide the trousers. Shoes belong to the body.
    Kneeling and lying frames show little of the far leg. See Minor 2 for standing.
  - Carrier: behind the `torso`, turning with it; at least 14 clear columns behind the torso in each cell.
    The hair's tail is drawn after the torso, so it would lie over the carrier's top.
  - Shield: the `hand` point of `farArm`, or of `nearArm` for a shield in front.
  - Weapon: the `hand` point of either arm, just behind that arm. In `run` 3 the far hand is behind the body,
    so a thing there shows only where it reaches past it; in `death` 7 and 8 the far hand is under the head
    and the near one is free along the body.
- **Hand points.** In all 48 frames each lies on a skin pixel of its own fist in the body layer, and no sleeve
  covers it in any arm drawing (craftsman 1's folded sleeve did). Where the marked pixel shows something
  else, another part passes in front: the far hand in the four standing frames and `bend` 4 (hem or leg; six
  pixels of the fist show beside it), `run` 3 (hidden whole), `run` 4 and `bend` 2 (the near fist), `death` 6
  to 8 (the head). Picture: `the preview picture reviewer-4-hands.png, kept in the ignored record only`.
- **Kaftan.** By layer, in all 24 frames: no visible pixel of torso or arms comes from the starting clothes,
  none from the bare torso, and only the fists are bare. This also covers the tan belt and cuffs, which the
  author's check by colour could not tell from the hair tie. The tie and trousers stay. Hem, long sleeves,
  cord and all 7 colours are those of mage 2's kaftan.
- **Silhouettes.** No brim, pointed hat, robe or cape: unlike mage 2. A narrow head with a tail behind it and
  a rounded back: unlike today's large round head. Among the three, in the kaftan too: craftsman 1 has a
  broad square body, 2 is tall with a peaked cap and a clear neck, 3 is short with the slope from crown over
  tail to back. Best overlap while standing: 0.74 with 1, 0.80 to 0.83 with 2 (`reviewer-4-three.png`).
- **Shortest.** 29 lines against 32 of craftsman 1 and 33 of craftsman 2: three and four lines. The four is
  one over "two or three" against the tallest; he is three under the next one, so I raise no finding.
- **Not childish; motions read and close.** `run` 1 to 4 is a whole step (contact, passing, opposite contact,
  passing), and 6 leads into 1. `bend` 1 is the full bend with both hands at the ground; the loop works low
  and rises once, at 4. `death` falls to the right; 7 and 8 lie with eyes closed, with no one-pixel gap.
- **Style and bounds.** Every edge pixel above the ground line is in an edge colour of its material, each
  material has three shades over it, no pixel is partly transparent. All bounds of *Goal* hold; my
  measurement of every frame equals the author's table.
- **Character.** Tied grey hair, moustache with a bare chin between its ends, belted coat with stitching. At
  normal size the moustache is close to a short white beard; enlarged, the chin is plain.

## Own-work check and walk of the author

The requirement named, the kaftan hiding everything, fits; its check has the gap the author states, and my
check by layer closes it. Leaving the walk to slice 7 agrees with the slice: the change shows only on the
drawings page.

## Declined to judge

- The look in motion on the drawings page and at night: a later slice's.

## Checks

In a detached worktree of `0f4dbaba` with `.the-way` populated at its pinned commit:

- `node scripts/craftsman-variants.mjs` and `node scripts/mage-sprites.mjs`, exit 0, then `git status
  --short`: nothing listed, so the output equals the materials and everything earlier is unchanged.
- `node --test --test-concurrency=3 tests/craftsman-variants.test.mjs`: 8 of 8 passed.
- `readDrawingVariants`: `3` and `3-kaftan`, 64 x 64, idle 4, run 6, bend 6, death 8.
- `sheet-frames.mjs measure` on all eight sheets: equal to the author's table.
- Prettier `--check` on `parts.json` and `frames.json`, with the task worktree's binary: passed.
- PNG chunks of all 11 pictures: IHDR, IDAT, IEND, nothing after the end.
- Crafted input at the trust boundary: a foreign `.html` in the variant's directory and a picture with bytes
  after its end were each refused by `readDrawingVariants`, naming the file. Both undone.
- `node reviewer-4-probe.mjs <pictures>` from the worktree's root, with the five material files of craftsman 2
  (`git show 7ab65ba8:assets/sprite-sources/craftsman-2/<file>`) in `../c2`: owner of each visible pixel, hand
  points, room in cells, overlaps, enlarged pictures. All sheets looked at, and the bare body.
- `node reviewer-4-extra.mjs <pictures> <craftsman 2's materials>`: heads, trouser lines, overlay.
- `executor-4-own.mjs`: the author's result repeated.
- Not run: the full `npm test` and any product gate, as the handoff says.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `scripts/drawing-variants.mjs`: the reader at the trust boundary.
- `scripts/craftsman-variants.mjs`, `tests/craftsman-variants.test.mjs` (start): the command that joins.
- `figure-parts.ts` at `79135d51`, first 120 lines: the meaning of the drawing names.
- `.runs/drawing-code/craftsman-3/craftsman-3.mjs`, first 140 lines: for the question of tracing.
- `reviewer-2-report.md`, `reviewer-2-probe.mjs`, `reviewer-2-folded.mjs`: the probes were adapted; the first
  finding there was checked here and does not recur.
- `the preview picture executor-3-compare.png, kept in the ignored record only`: craftsman 2 beside the others.

## Working copies

`.runs/reviewer-4/` held the detached worktree `wt`, scripts, craftsman 2's materials and pictures. The
worktree was removed with `git worktree remove --force` and pruned, and the directory was removed. Kept in
`reports/`: `reviewer-4-probe.mjs`, `reviewer-4-extra.mjs`, `the preview picture reviewer-4-hands.png, kept in the ignored record only`, `reviewer-4-three.png`,
`reviewer-4-over.png`.

## Unread material

- `guidelines/styleguide-browser-view.md`: only its section on the style of the mage and the wolf.
- `foundations/decisions.md`: D-539 and D-601 read, the start of D-271; D-273, D-315, D-317, D-349, D-389,
  D-445, D-540, `foundations/part_map.md:3-35` and the invariant sprite-file-content not read. Their
  requirements on a picture were taken from *Goal* and the spec's Constraints.
- `.runs/style-reference/mage-2/*.mjs`: not read. Mage 2's `parts.json` and `frames.json` were used through
  the script, not read as text.

## Searches not found or unclear

None.
