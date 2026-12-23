PASS 84ad7d0929db5d69ebc3bd385439ed72b80829cd

# Review of slice 1, wolves 1 and 2 (706b2019..84ad7d09)

One commit, ten new files, all in the slice's *Change*. HEAD was the given head when the review started.

## Findings

- **Critical:** none
- **Important:** none
- **Minor:** none

## What was verified, claim by claim

- **Bounds of spec decision 6.** Measured with a script of my own from the committed files: every one of the 30 frames is 64 x 32 with its lowest visible pixel on row 31. Counts are 1, 5, 5, 4. Both `idle` frames are 63 columns x 32 rows (allowed 57-64 x 27-32). In `idle` and `bite` the left edge of the figure is at column 0-2, and in the pictures that is the nose. `bite` frame 0 equals `idle` pixel for pixel; no other two frames of a wolf are equal. All table rows of the executor agree with my numbers. Both wolves face left.
- **Style 1.** Every pixel of the figure that touches transparency is `#15161d`, in all 15 frames, so the outline is full and near black. Fur and pale fur have two shades each. Large head, thick neck, short legs, plain areas.
- **Style 2.** Every pixel that touches transparency is one of the dark shades of its own material (`#45312a` fur, `#6b5442` pale fur, `#30221f` back, `#34251f` far legs, `#571f2b` mouth) or of the dark nose. Fur and pale fur have three shades. Long thin legs, narrow muzzle, a few accents.
- **Not traced.** I ran the kept drawing code in a copy: it imports only its own shape code and writes through `grid.mjs`; the ten files it wrote are byte-identical to the commit. No colour of either wolf occurs in any of today's four wolf files.
- **Silhouettes.** My own comparison (standing figures, feet on one line, best overlap over sideways shifts; 1.00 is the same outline): 1 to 2 0.66, 1 to today's wolf 0.74, 2 to today's wolf 0.76, each to the fox 0.57, 1 to the bear 0.29, 2 to the bear 0.28. For scale, today's wolf to the fox is 0.61. Seen as filled shapes, they differ in head, belly line, legs and tail, not only in size.
- **Motions.** Looked at enlarged six times, all frames: the run reads as a gallop, the bite as crouch, lunge, snap, recovery, the death ends lying. Each frame is one connected figure with no stray pixel. No shadow on the ground, glow or time of day.
- **Trust boundary.** All eight PNG files pass `checkPng` (pixels alone); alpha is only 0 or 255. Crafted inputs put in place of wolf 1's files were each refused with the file's name: a tEXt chunk, bytes after IEND, an SVG named `.png`, a damaged byte, a stray `notes.txt`, a wrong frame count, an unknown key in `variant.json`. The untouched copy was accepted.
- **Styleguide** (`guidelines/styleguide-browser-view.md`, read whole, since the executor read it in part): its rules on roles, tokens, controls and layouts do not reach picture files. The scene rules that touch a creature (sheet and `sink` from the data, no pixel drawn on by the view) are kept: `sink` is left out, as the spec asks, because the paws stand on the bottom row.
- **Executor's report.** Its statement that no user sees a change agrees with the commit: nothing outside `assets/sprite-variants/` changed, and the game takes no file from there (D-601). Its own-work check, on the bounds and on `bite` starting at `idle`, fits the weakest point. Its inference that the two foundation errors are older agrees with the handoff. No screenshot is in the commit, no test or invariant changed, no reserved choice was taken.
- **Other places that state what changed.** Searched `sprite-variants` in the tracked files outside the foundation: one script and two tests, none of which states that no variant exists.

## Declined to judge

- `assets/sprite-variants/README.md` is wrong in two points: out of scope, the spec gives the correction to task 2.
- D-271 names packs as the source of the scene's pictures, and these wolves come from none: out of scope here, since they are variants outside the game (D-415, D-601); it matters when a chosen wolf enters the game.
- Whether the human likes the look, and which wolf is better: the human's choice.

## Checks

| Check | Result |
|---|---|
| `git diff --stat` and `git diff --check 706b2019..84ad7d09` | exit 0, ten files |
| The slice's `readDrawingVariants` command, on the files of the commit | exit 0; `1` and `2`, four files each, 64 x 32, 1/5/5/4 |
| My probe: `checkPng`, bounds, edge colours, connected parts, equal frames, colours shared with today's wolf | exit 0, as above |
| The drawing code run again, then `diff -r` with the commit | exit 0, identical |
| My silhouette comparison | exit 0, as above |
| My crafted inputs against `readDrawingVariants` | seven refused, untouched accepted |
| `node --test tests/drawing-variants.test.mjs` | 16 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | exit 0, 0 errors; run in the task's worktree, clean and at the head commit at that moment |
| Previews looked at: the executor's `scene-idle.png`, `scene-run.png`, `scene-death.png`, `sil.png`, and my own enlargement of all 30 frames | as above |

Not run, as the handoff rules: the full tests and any browser. So the two wolves on the drawings page itself are unverified. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `scripts/drawing-variants.mjs`, `scripts/png-check.mjs`: the reader at the trust boundary.
- `assets/sprite-variants/README.md`: the contract of the place.
- `src/browser/sim/data/scene.ts`, the lines of the bear and the fox: their frames, for the comparison.

## Working copies

`.runs/reviewer-1/` held files extracted from the commit with `git archive` (no git worktree), my scripts, two enlargements and the crafted inputs. Removed.

## Unread material

none

## Searches not found or unclear

none
