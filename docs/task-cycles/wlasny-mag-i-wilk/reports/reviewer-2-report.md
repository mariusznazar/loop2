PASS 30ab62b6b3d3ea711afb9d161276a0c9f2dddfda

# Review of slice 2, wolf 3 (84ad7d09..30ab62b6)

The range is one commit with five new files, all in `assets/sprite-variants/creatures/wolf/3/`. HEAD was the head commit at the start and at the end of the review. At the end two untracked files of another agent stood in the worktree (`scripts/mage-sprites.mjs`, `tests/mage-sprites.test.mjs`); they are outside this range and I did not read them.

## Findings

### Critical

None.

### Important

None.

### Minor

1. **The tail is cut off by the right edge of the frame in 12 of the 15 frames** (`run.png` frames 0-4, `bite.png` frames 1, 3 and 4, `death.png` frames 0-3; all but `idle`, its copy in `bite` 0, and `bite` 2).
   - What is wrong: 4 to 8 rows of the tail stand on column 63, so the tail ends in a straight vertical line. It is plainest in `bite` frame 1: 8 rows, the tail is a square stump and its dark tip is gone. The tip is also missing in `run` 3 and `bite` 3, so the tail seems to change length and marking from frame to frame.
   - Why it matters: the full tail is a named feature of style 3, and in the bite loop the human who chooses sees it squared for 160 ms at a time. The figure still reads as the same wolf, and no bound of spec decision 6 is broken (they allow 64 columns), so it does not block.
   - Cause: the tail points in the drawing code (`.runs/drawing-code/wolf-3/wolf3.mjs`) reach x 62-62.5 with a half-width of several pixels. Moving them left by about 3-4 columns in those poses would cure it.
   - Evidence: `python -B docs/task-cycles/wlasny-mag-i-wilk/reports/reviewer-2-tail-probe.py` prints for wolf 3 `run` 6, 7, 6, 5, 7 rows, `bite` 0, 8, 0, 5, 5, `death` 4, 6, 6, 8; wolf 1 has 0 everywhere and wolf 2 at most 2. Picture: `a picture of the frames, kept only in the working record`, second, fourth and sixth row.
   - The executor's report does not mention it; its table shows only that the box ends at 64.

### Out of scope

None.

## Against the plan, the spec and the task

- **Set of motions, frames, bounds:** met. 64 x 32 frames, counts 1, 5, 5, 4; the bottom row is reached in all 15 frames; standing 62 x 32 (allowed 57-64 x 27-32); the nose starts at column 0 or 1 in `idle` and `bite`; `bite` 0 equals `idle` byte for byte after decoding; `sink` left out; the wolf faces left. The executor's table agrees with my run.
- **Style 3:** met. Proportions between 1 and 2, broadened by mane, chest fur and tail. No outline: of 2885 edge pixels, 2827 hold the darkest shade of fur, mane, pale fur or far legs, and 58 the darkest shade of the nose (47) or mouth (11), as the executor says. Fur, mane and pale fur use five shades each. The far legs use four, the lightest on 2 pixels only, so to the eye they have three; they are the same fur in shade, so this is no finding.
- **Differs from 1 and 2 at first sight:** met in proportions, outline and detail, also on the forest.
- **Silhouette against today's wolf, the bear and the fox:** differs. Best overlap over small shifts (intersection over union): today's wolf 0.76, fox 0.58, bear 0.34. Today's wolf is closest, as another wolf is bound to be; the mane, ragged belly and hanging tail tell them apart. The task asks for a silhouette difference from the bear and the fox.
- **Not traced:** nothing found against it. No colour of wolf 3 occurs in any picture of `assets/sprites/`, the poses differ from today's frame by frame, and the drawing code reads no picture. This cannot be proved from the pixels alone.
- **No ground shadow, glow or time of day:** met; alpha is only 0 or 255, and each frame is one connected figure with no loose pixel.
- **Foundation:** D-271, D-273 and `sprite-file-content` (chunks IHDR, IDAT and IEND only), D-315 (no light in the file), D-349 (whole pixels), D-415 and D-601 (the variant waits outside `assets/sprites/`, today's wolf untouched): no departure. D-316, D-317 and D-322 govern how the scene shows the wolf, which this slice does not touch.
- **Style guide:** read whole, since the executor had not read "The screen of a map run". Its rules on creatures concern the code of the scene and `SCENE_FIGHT.sink`; the wolf stands on the bottom row and needs no sink. No rule is broken.
- **Reserved choice, special case for a test, changed test:** none. No test was due: the slice adds pictures and no behaviour.
- **Executor's own-work check and walk:** the named requirement (no outline) fits, and its numbers repeat. Its judgement that the game's behaviour does not change is right: `assets/sprite-variants/` is not in the game's build.

## Declined to judge

- Whether the human will like the look: that is the human's choice (D-415).
- How the variant looks on the drawings page: the page is task 2's and does not run on this branch yet.

## Checks

| Check | Result |
|---|---|
| `git diff --stat`, `git diff --check`, `git log` on the range | exit 0; five files, no whitespace fault |
| The plan's `readDrawingVariants` command | exit 0; labels 1, 2, 3; the last 64 x 32 with idle 1, run 5, bite 5, death 4 |
| `sheet-frames.mjs measure` on the four files taken from the commit | exit 0; as in the executor's table |
| `python -B probe.py`, kept as `reports/reviewer-2-figure-probe.py` (own reading with Pillow) | exit 0; chunks, alpha, connected figure, shared colours, overlap of silhouettes, as above |
| `node edge.mjs`, kept as `reports/reviewer-2-edge-and-input-probe.mjs` | exit 0; edge and shade counts as above |
| Crafted input at the trust boundary, same script, on copies of the label's folder | the clean copy is accepted; a text chunk, bytes after IEND, an extra `notes.txt`, HTML named `bite.png` and a wrong frame count are each refused by name |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | exit 0; 0 errors; test citations left unchecked, as the handoff gives |
| Looked at: all frames at 7x, three own wolves beside today's wolf, bear and fox in colour and as silhouettes, every motion beside today's, and the three wolves and the mage on the forest | as above |

Not run, by the handoff: the full test gate, any Node test (the executor's run of `tests/drawing-variants.test.mjs` stands), any browser. No check ran longer than 15 minutes.

The two kept scripts `reviewer-2-figure-probe.py` and `reviewer-2-edge-and-input-probe.mjs` expect to stand in `.runs/reviewer-2/` with the pictures of the commit under `v/<label>/`.

## Reaches beyond the dispatch

- `scripts/drawing-variants.mjs` and `scripts/png-check.mjs`: the code of the trust boundary, to choose the crafted input.
- `.runs/drawing-code/wolf-3/*.mjs`: whether the drawing reads a picture, and the cause of finding 1.

## Working copies

`.runs/reviewer-2/` in the worktree (pictures of the commit, probes, previews, crafted folder): removed. No worktree or clone was made.

## Unread material

none

## Searches not found or unclear

none
