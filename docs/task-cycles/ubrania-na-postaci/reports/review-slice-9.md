PASS fe772223dc571410aeda765c1db216631b3046d1

# Review of slice 9 (range f1d55bdc..fe772223, a planned slice)

Blocking: 0. Minor: 4. Out of scope: 0.

## Findings

### Critical

None.

### Important

None.

### Minor

**1. The dead craftsman lies with no shield to be seen.**
- Place: `assets/sprite-sources/craftsman/hide-shield.png`, in the dying frames of `assets/sprite-sources/craftsman/frames.json`.
- What: frames 7 and 8 of the craftsman's dying show 0 pixels of the shield under every torso layer, and frame 6 shows 1 to 3. The mage's frame 5 shows 1 pixel.
- Why it matters: task To do 3 says worn things are seen in dying, and To do 4 that a dead character lies in what it had. The pose that stays on the screen does not say that the craftsman carried a shield. The shield is seen in frames 1 to 5.
- Why Minor: it follows from the order the task and the plan give (behind the arm, at that arm's depth, so the body lies over it), and no drawing inside this slice's limits shows it. In frames 7 and 8, of the offsets probed (0 to 14 px ahead of the pivot, -2 to 14 below it), the only one seen and still inside the standing column 44 is 7 ahead and 10 below, which is off the forearm.
- What it needs: the human should be told in the request. Showing the shield there takes another arm pose or another dying frame.
- Evidence: `reports/review-slice-9-probe.mjs` (run from `reports/`: `node review-slice-9-probe.mjs`) and `reports/executor-9-seen.mjs`.

**2. The shield is not centred across the forearm.**
- Place: `assets/sprite-sources/craftsman/hide-shield.png`, the straight drawing; the other drawings are up to about 1 px off.
- What: the craftsman's straight shield has its middle about 2.5 px ahead of the arm's axis. The plan and spec section 7 say "centred on the forearm". Along the forearm it sits on the forearm and not on the hand.
- Why it matters: it departs from a sentence of the plan. I saw no consequence for the player: standing, the shield reads as held on that arm.
- Why it stays: the script accepts at most 3 px behind the pivot at forearm height for both characters, and refuses 4 as leaving the frame in dying. So a shield that reaches far enough ahead to be seen cannot reach as far behind.
- Evidence: `reports/review-slice-9-behind.mjs` (run from `reports/`).

**3. The coverage test does not catch a character that names another character's pictures.**
- Place: `tests/view/worn-coverage.test.mjs:195-212` (files and pixels are compared within one archetype only).
- What: with the craftsman's `hideShield` set to the mage's pictures, all 6 tests of `worn-coverage` pass. `worn-layers` fails 3 tests and names the file `mage-hide-shield.png` and the craftsman, so the gate does stop it.
- Why it matters: task To do 6 wants each item to have its own layer for each character, with a message that names both. Today `layersOf` builds both characters the same way, so only a hand-written override could cause this. The invariant's words ("that no other of them names") speak of items, and the plan asks for the comparison within an archetype.
- Evidence: `reports/review-slice-9-borrow.mjs` (from `reports/`: `node --import ./review-slice-9-borrow.mjs ../../../../tests/view/worn-coverage.test.mjs`).

**4. The executor's walk gives no reason for the cases it left unchecked.**
- Place: `reports/executor-9-report.md`, "What I did not check".
- What: not every frame in the browser, each item alone at 1x, the fur and fibre outfits at 2x, other maps and the phone-sized window are listed with no reason. The plan asks for every movement in both items and the three full outfits, and the report's stills are samples.
- Why it matters: the movements put together from parts were judged by samples only, and I did not repeat the walk in a browser. The walk in the game is left to Slice 23 with its reason.

## What was verified and held

- Running both scripts in a worktree of the head leaves `git status` empty, so the committed pictures are what the materials give. Each script names only the four obsolete files of its character that Slice 21 removes.
- Joined ready frames of standing, running and dying, looked at for each item alone and in the leather full outfit, both characters: the shield is behind the arm and hand and past the torso's front edge standing; the carrier is over the coat and the cape, below the head and the near arm, past the back's edge, with no gap to the body.
- The four drawings of the far arm and the three of the torso, with the new item laid under or over them: the shield follows the arm's drawing, the carrier the back. Turned drawings in described movements were not rendered.
- New materials: alpha 0 or 255 only; 6 colours in each shield and 10 in each carrier.
- Trust boundary (`assets/sprites/`): the range adds 8 PNG files and no code that reads files. `test_sprite_file_content.py`, which holds that a sprite carries pixels alone, passes.
- D-539 and D-720 agree with what the files do. The range changes no foundation entry and takes no invariant away. No reserved choice is taken.
- README lists the eight new files and both materials, and "seven" agrees with the two `parts.json`.
- No screenshot file is in the range.

## Declined to judge

- The walk of the two items in the game: the plan leaves it to Slice 23, and the game shows no worn item before Slice 11.
- Instructions on adding a worn item in the skill `loop2-scene-art` (task To do 8): not in this slice's section.

## Checks

| Check | Result |
|---|---|
| `npm test -- tests/view/worn-coverage.test.mjs` | exit 0 |
| `npm test -- tests/view/worn-layers.test.mjs` | exit 0 |
| `npm test -- tests/view/scene-figure.test.mjs` | exit 0 |
| `npm test -- tests/view/icons.test.mjs` | exit 0 |
| `npm test -- tests/view/drawings-list.test.mjs` | exit 0 |
| `npm test -- tests/view/drawings-page.test.mjs` | exit 0 |
| `npm test -- tests/mage-sprites.test.mjs` | exit 0, 48 pass |
| `npm test -- tests/craftsman-sprites.test.mjs` | exit 0, 7 pass |
| `npm test -- tests/invariants/test_sprite_file_content.py` | exit 0, 6 tests |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0 |
| `npx eslint` on the new test and `worn-things.ts` | exit 0 |
| `npx prettier --check` on the changed `.ts`, `.mjs` and `parts.json` | exit 0 |
| `node scripts/mage-sprites.mjs`, `node scripts/craftsman-sprites.mjs` in the working copy | wrote all files, no difference |
| `node .runs/task-cycles/ubrania-na-postaci/reports/executor-9-seen.mjs` | ran; its counts agree with the executor's report |

Not run: the full `npm test` and `tests/quality` (left to CI by `common.md`); a browser walk; the failing run of the new test before the drawings (the executor's claim, not repeated). No check ran longer than 15 minutes. 23 GB of memory was free.

## Reaches beyond the dispatch

- `scripts/mage-sprites.mjs`, `scripts/mage-materials.mjs` (passages), `.claude/skills/loop2-scene-art/image.mjs` (exports): to join frames and probe the limits.
- `assets/sprite-sources/*/frames.json` and `parts.json`: the dying frames and the arm's points.
- `tests/view/png-pixels.mjs`, `tests/view/worn-layers.test.mjs` (passages): what the new test reads and what else holds the envelope.
- D-425 and `tests/quality/eslint-size-rules.mjs`: two changed test files are over 800 lines; the file limit does not apply under `tests/`.

## Working copies

`.runs/review-slice-9/` held the worktree `wt` of the head, the render and probe scripts, logs and previews. The worktree was removed with `git worktree remove --force` and pruned, and the directory removed. The probe scripts are kept beside this report as `review-slice-9-{probe,behind,borrow,cells,render}.mjs`, with their paths adjusted to `reports/`. `dist/` was rebuilt by the test command and is ignored by git.

## Unread material

- `.runs/task-cycles/ubrania-na-postaci/task.md` and `spec.md`: the passages around the slice's ranges, not the whole files.
- `.the-way/task-cycle/change/walkthrough.md`, `ui_check.md` and `.claude/skills/loop2-play/SKILL.md:70-115`: not read, since I ran no browser walk.
- `tests/view/fight-coverage.test.mjs`: not read.
- `src/browser/sim/data/figure-parts.ts`, `worn-things.ts`: read whole. `guidelines/coding.md`, `coding-content-data.md`: read whole. `guidelines/testing.md` and the style guide: the ranges the plan names.

## Searches not found or unclear

none
