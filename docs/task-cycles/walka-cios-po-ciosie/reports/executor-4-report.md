# Report - executor of slice 4

**Status:** done

## Commit and files
Commit `a5e7c46a` "feat: :sparkles: draw the poses the wolf lacks in a fight":
- `assets/sprites/wolf-poses.png` (new, 5942 bytes)
- `src/browser/sim/data/creature-movements.ts` (+145 / -96)
- `tests/view/creature-movements.test.mjs` (+73 / -2)
- `tests/view/icons.test.mjs` (+1)
- `README.md` (+1 / -1)

The sheet is 704 x 32 px, 11 frames of 64 x 32: 0-1 threat, 2-3 bite held off, 4-5 dodge (crouch, leap), 6 hurt, 7-8 lost turn (sitting, head hanging), 9-10 loss of balance (reared up, then down on the chin). No existing drawing changed.

## Checks
- Test first, with an empty `CREATURE_POSES`: `npm run build` exit 0, then `node --test --test-concurrency=2 tests/view/creature-movements.test.mjs` exit 1. Two assertions failed, "bite in biteHeldOff" and "the wolf has a sheet of poses"; the 5 earlier tests passed.
- `npm run typecheck`: exit 0. `npm run build`: exit 0. Both ran outside the queue, as the handoff says.
- `node --test --test-concurrency=2 tests/view/creature-movements.test.mjs tests/view/icons.test.mjs`: exit 0 (60 of 60)
- `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_sprite_file_content.py`: exit 0 (6 tests)
- `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py`: exit 0 (2 tests)
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors
- `npx eslint` on the three changed code files: exit 0. Prettier leaves all three as they are.
- One-off comparison of the built table with that of `072606f8`: the bear's and the fox's rows are equal; of the wolf's only the six rows of the new poses differ.
- Not run: the full `npm test` (the handoff rules it out) and a browser (no screen changes).
- The tests of `sprite-credits` were not seen failing in this slice: only one row of their table was added.

## The three checks of the skill
Pictures and numbers are in `reports/executor-4-wolf/`.
1. **Scale** (`sheet-frames.mjs measure`). The idle wolf is 62 x 32 px, the mage 22 x 34. The poses by frame: 63x29, 63x27, 63x30, 59x30, 62x26, 62x30, 47x28 (hurt, hunched), 62x30, 62x30, 63x30, 62x30. Every frame ends on the bottom row, as the idle one does.
2. **Colour** (`contrast.mjs`, `contrast.txt`). All 26 colours of the sheet are colours of the wolf's other sheets, so against the snow (#bccae5) it reads as the wolf already does: grey rims 6.3:1 to 8.7:1, cream rim 2.78:1, cream fur 1.1:1 to 1.7:1, mouth reds 2.6:1 to 7.7:1. The styleguide forbids darkening the wolf for the snow.
3. **What covers it** (`layers.png`, eight frames beside the mage in their places, before any shift of the row). The dust cloud, which stands over the gap today, hides the end of the muzzle in the low poses (threat, crouch, lost turn, chin down) and some front teeth of the threat. The outline that tells each pose stays in view, and the held-off bite is clear of the cloud. If a later slice keeps the cloud in a fight, look at the threat again.

Other pictures: `poses-4x.png`; `scene-1x.png` and `scene-2x.png` (the 11 poses, then idle and bite frames 1 and 2 for comparison); `rows.png` (the seven rows, image by image, with their shifts). These are stills. D-415 asks the request to show the movement in motion, which is still to be made, for example in Slice 24.

## Own-work check
Requirement most likely missed: the poses are told apart at 1x without reading. In `scene-1x.png` the outlines differ: threat (head low, white teeth, raised hackles and tail), held-off bite (muzzle up, forelegs braced), hurt (hunched, head tucked), lost turn (sitting), leap, chin down with the rump up. The nearest pair is the held-off bite and frame 9 (reared up), which differ by the forelegs in the air. The loss of balance therefore goes on to the chin-down frame, which is also its still picture. This is my own look, not a player's. The test holds less: no row shows another row's still picture.

## Walk
The change alters no behaviour a user sees: the game reads no row yet. The walk for To do 4 is left to Slice 24.

## Choices (way rejected, cost if wrong)
- `CREATURE_POSES` in `creature-movements.ts`, partial by creature; an image names the sheet `"poses"`. Rejected: a fifth key of `SceneCreatureSheets`, which the Goal rules out. Cost: a row on `poses` for an animal with no such sheet compiles, and only the test of the frames catches it. Slice 5 can make the table complete.
- `rowsOf` is split into `sheetRows` (bite, fall, runs, blown off), `POSED_ROWS` (on the poses sheet) and `unposedRows` (the stand-ins of the bear and the fox). If slice 5 keeps the wolf's order of frames, it reuses `POSED_ROWS` and deletes `unposedRows`. Rejected: overriding stand-in rows of the wolf that nobody reads.
- `WIND_UP` and `STRIKE` became constants, since all three animals named the same two frames.
- `blownOff` stays on the death frames: the Goal does not list it as missing.
- Beats are as in slice 3 (400 ms, the threat 200 ms an image). The still of the held-off bite is now its first contact, and the still of the loss of balance the chin-down frame.
- The poses were made by scripts that move columns of the wolf's own frames by whole pixels and add legs, jaws and a tail in its palette. `art.py`, `lib.py`, `poses.py` and `strip.mjs` are kept in `reports/executor-4-wolf/` and run from `.runs/executor-4/`. They are not committed, as the wolf's other sheets have no sources in the repository either.

## For later slices
`src/browser/view/scene-pictures.ts` loads only the sheets of `SCENE_CREATURES`, so the slice that shows the poses has to add `CREATURE_POSES`.

## Other places that state what changed
Searched `CREATURE_FIGURES`, `four\s+sheets`, `wolf-\*` and `SceneCreatureSheets` over the git files without `.the-way`, and `wolf-idle`, `wolf-bite` and `creature-movements` in src, scripts, tests, skills, guidelines and foundations.
- Changed: point 2 of `README.md`, `PACK_OF_SPRITE` in `tests/view/icons.test.mjs`.
- Named only, already reported by slice 3: `.claude/skills/loop2-scene-art/SKILL.md:271` and `.agents/skills/loop2-scene-art/SKILL.md:271` still name `CREATURE_FIGURES`.
- No code taken over.

## Reaches beyond the dispatch
- `foundations/decisions.md` D-830 to D-834: what each pose has to tell.
- `reports/executor-3-report.md`, first 9000 characters: the frames slice 3 had chosen. The handoff does not name this file of the record directory, so this went past its limit on what is mine to read.
- `loop2-scene-art/SKILL.md` past line 195, `src/browser/AGENTS.md`, `tests/view/png-pixels.mjs`: for the sheet and its test.

## Working copies
`.runs/executor-4/` in the worktree (scripts, previews, logs): removed.

## Unread material
none of what the dispatch names. `README.md` was read whole only after its one line was changed, and the last 100 lines of `tests/view/icons.test.mjs` likewise.

## Searches not found or unclear
none
