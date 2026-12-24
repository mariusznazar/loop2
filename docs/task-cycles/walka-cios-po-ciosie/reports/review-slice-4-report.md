PASS a5e7c46a741fb975d9103932ab74210b5f9f33f5

Review of slice 4, range `072606f8..a5e7c46a` (one commit, five files). HEAD is the head given, and `git status` is clean before and after.

## Findings

Blocking: none.

### Minor

1. **The first half of the loss of balance looks like the held-off bite.** `src/browser/sim/data/creature-movements.ts:152-159`, frame 9 of `wolf-poses.png` against frames 2 and 3.
   - What: both show the head thrown up, the jaws open or the muzzle raised, and the weight on the haunches. The forelegs in the air are the main difference. Measured as the smallest difference of outline over shifts of up to 8 px across and 4 px up, frames 9 and 2 differ by 26% and 9 and 3 by 28%; between two different poses of the new sheet no pair is closer. Frame 9 stands for two of the row's four beats (200 of 400 ms), and longer rows only shrink in a short turn.
   - Why it matters: the poses are to be told apart at 1x without reading.
   - Why it does not block: the row goes on to frame 10 (chin down, rump up), at least 40% away from every other new pose and 48% from the bite and idle frames. That frame is also the row's still picture, and in the game „Podmuch” brings its own spell effect. The executor names this pair openly.
   - Possible remedy: one beat of frame 9 and two of frame 10, with no new drawing. Judge it in motion in Slice 24.

### Out of scope

None.

## What was checked and holds

- **Trust boundary.** The committed file is IHDR, one IDAT and IEND, with nothing after IEND or after the pixel stream; the raw data is exactly 90144 bytes, as the header asks. Alpha is only 0 or 255, no transparent pixel hides a colour, and every colour is one of the wolf's other four sheets. The product's `checkPng` accepts it. It refuses seven crafted variants of it: a text chunk, bytes after IEND, bytes after the zlib stream, an extra row, a flipped byte, a cut file, and an SVG under this name.
- **The poses.** I looked at the sheet, `poses-4x.png`, `scene-1x.png`, `scene-2x.png`, `rows.png` and `layers.png`. The threat has the head down, teeth bared and a sway of two images. The held-off bite has the muzzle knocked up, against the level strike of the bite (28% apart in outline). The crouch and leap, the hunched hurt, the sitting lost turn and the chin-down tumble read as different outlines at 1x. No existing wolf sheet is in the diff (D-415).
- **Size and feet.** 704 x 32 px, 11 frames of 64 x 32. Every frame has paws or belly on the bottom row, as the idle frame has. The leap touches it with a hind paw alone and is lifted by its shift.
- **The data.** The sheet is described in `CREATURE_POSES`, not in `SCENE_CREATURES`, as the plan asks. Nothing in `src` reads it yet, so the claim that no behaviour a user sees changes is right, and leaving the walk to Slice 24 is justified. D-834 is met: own frames, whole-pixel shifts, no parts. The bear and the fox keep their stand-in rows for Slice 5.
- **The tests.** Six broken versions of the data and one shifted picture each fail the matching test (below). The expected values are not computed by the code under test. No code exists only to pass a test. No invariant test changed.
- **README.md** point 2 and `PACK_OF_SPRITE` name the file as the game's own drawing.
- **Other places that state what changed.** Search repeated for `CREATURE_POSES`, `creature-movements`, `wolf-poses`, `wolf-idle`, `wolf-bite` and "four sheets" over src, scripts, tests, guidelines, foundations, the skills and README: no stale place found from this slice.
- **Guidelines.** No rule of coding, content-data or testing is broken by the change.
- **Reserved choice.** None taken.

## Declined to judge

- Showing the movement in motion in the request (D-415): it belongs to the request and Slice 24, not to this slice.
- The dust cloud over the end of the muzzle in the low poses: the game does not show the poses yet, and the cloud in a fight is another slice's subject.
- `CREATURE_FIGURES` still named in `loop2-scene-art/SKILL.md:271`: from slice 3, and already reported there.

## Checks run

- `node .runs/review-slice-4/probe.mjs` (chunks, palette, bottom rows, outline differences): exit 0. Kept as `review-slice-4-probe.mjs`.
- `node .runs/review-slice-4/gate.mjs` (the product's check on the file and seven crafted variants): one accepted, seven refused. Kept as `review-slice-4-gate.mjs`.
- `node .runs/review-slice-4/mut.mjs` (the test file on a copy of `dist/browser` and `assets/sprites`): freshly compiled source, exit 0. Each of these gives exit 1:
  - the held-off contact on the bite's strike;
  - the loss of balance on the held-off frames;
  - a frame outside the sheet;
  - one frame too few in the description;
  - the bear on a sheet it has not;
  - the hurt frame one row up.
  Kept as `review-slice-4-mut.mjs`.
  To run any of the three again, put it in a directory directly under `.runs/`; `mut.mjs` writes to `.runs/review-slice-4/box/`.
- `node --test --test-concurrency=2 tests/view/creature-movements.test.mjs tests/view/icons.test.mjs`: exit 0, 60 of 60, on the `dist` already there. The same movement tests also pass on the freshly compiled table.
- `npm run typecheck`: exit 0.
- `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py`: exit 0, 2 tests.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `npx eslint` and `npx prettier --check` on the three code files: exit 0.

Not run:
- `tests/invariants/test_sprite_file_content.py` and `npm run build`: left out to spare memory and time. The check the build calls ran directly on the file and on crafted ones. The executor reports both green.
- A browser: no screen reads the poses yet.
- The full `npm test`: ruled out by the handoff.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-830 to D-834, whole: what the poses have to tell and the form of the data.
- `scripts/png-check.mjs`, `tests/invariants/test_sprite_file_content.py`, `tests/view/png-pixels.mjs`: the boundary's check and the test's reader.
- `reports/executor-4-wolf/`: the pictures and scripts the executor's report names.

## Working copies

`.runs/review-slice-4/` in the worktree (three scripts and a copy of `dist/browser` and `assets/sprites`): removed.

## Unread material

- `foundations/decisions.md` D-833: its rationale and rejected lines were cut off in the output. The rule, scope, relations and verification were read.
- `contrast.txt` of the executor: only its first part.

Everything the dispatch names was read whole.

## Searches not found or unclear

none
