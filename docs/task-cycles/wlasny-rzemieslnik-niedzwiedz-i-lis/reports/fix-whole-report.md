# fix-whole: the fix of the findings of the review of the whole change

**Status:** done with concerns. The blocking finding is fixed. Of the 15 Minor findings 10 are fixed, 1 is fixed in part (7), 4 are left with reasons (2, 8, 9, 12).

Head: `7fc95db4`. Base of the fix: `ebc661ab`. Nothing pushed, nothing rewritten.

## Findings

| # | Result | How, and the check |
|---|---|---|
| Important 1 | fixed | Merge commit `977b3bb6` joins `a41535c3`. Conflicts in `README.md`, `foundations/part_map.md`, `guidelines/testing.md`: the newer text of the mage's branch stands, with this branch's sentence on the craftsman after it. `check_instructions.py`: 0 error, 0 warn; `foundation_check.py`: 0 errors. |
| Minor 1 | fixed | `96f30f46`. Craftsman 3, `death` 8: the arm lies along his side, 2 lines lower, the head drawn over its shoulder end. Frame 7: see 7. |
| Minor 2 | left, phase 2 | The merge settles most of it: `mage-sprites.mjs` no longer walks labels, so `labelsOf`, `VARIANTS`, `makeVariants` and the write loop now stand once. What both files still hold is `REPOSITORY`, `FRAME`, `UsageError`, `readArguments` and the command's block at the end, about 30 lines, by a line diff. Phase 2 decides what becomes of the variants' command. |
| Minor 3 | fixed | `73ef4575`, only the first comment of `scripts/mage-materials.mjs`. |
| Minor 4 | fixed | `94c26d4c`, the table realigned by Prettier; ignoring whitespace only the separator row changes. |
| Minor 5 | fixed | `6b165eca`, `372cf12c`. The folded kaftan sleeve of craftsmen 1 and 2 ends before the fist. Own script over all arm drawings of the three: at every hand point the body is opaque, `start` and `kaftan` are clear. |
| Minor 6 | fixed | `372cf12c`. Craftsman 2, `bend` 3 and 5: near leg one pixel forward. The figure's left edge there is now column 26 in the clothes, no trouser pixel beside them. |
| Minor 7 | fixed for the arm, left for the torso | `6b165eca`, `372cf12c`, `96f30f46`. In `death` 7 the near arm now lies across the body on its way back, so the hand goes 41,58 to 26,59 to 25,52 (craftsman 1), 42,58 to 26,60 to 23,54 (2), 40,59 to 26,60 to 25,54 (3). It still travels 14 to 16 columns from 6 to 7, but low along the ground instead of flipping over the body. The torso still turns between 6 and 7: that needs a new torso drawing in each craftsman, more than the finding asks. |
| Minor 8 | contested, left | Changing the height in heads redraws the figures the human chooses between. The review itself says the three agree and none reads as a child. |
| Minor 9 | contested, left | The five trouser lines asked for are there; mage 2, the chosen style, shows one or two on that leg (reviewer-4-report, Minor 2). The fist covers the leg, so showing more means other proportions of arm or leg in every standing frame. |
| Minor 10 | fixed | `1a2e9390`. Where the jaw is hardly open, the line of the mouth is drawn and no teeth: `bite` 1 of bears 1 to 3, `death` 1 of bears 1 and 2. Bear 2, `death` 0: the jaw opens wider, so teeth stand on an open mouth. |
| Minor 11 | fixed | `e0c202f5`. Bears 1 and 3, `run` 0: the forepaws reach clear of the hind paws; four legs can be told apart. |
| Minor 12 | contested, left | Gathered, reaching, stretched, landing, swinging in is the order of any gallop. Reviewer 5 holds *Goal*'s "own gait" met by stride, lift and back. A different order would be a new `run` sheet for two bears. |
| Minor 13 | fixed | `832e40a5` (fox 2: `run` 0 to 3, `death` 0 and 3), `7fc95db4` (fox 3: `run` 1 and 3, `death` 2 and 3). The tails end in a point. |
| Minor 14 | fixed | `fe8855b9`. Fox 1, `bite` 2: head raised a little, lip higher, ruff drawn back; the lower jaw now stands out in the outline. It is still a small mouth, smaller than fox 2's. |
| Minor 15 | fixed in the body, kept between the legs | `fe8855b9`, `832e40a5`, `7fc95db4`. A single clear pixel closed in by the figure is filled. One with two sides on the dark lower legs stays: filling those was tried and melted the legs together in `run` of foxes 1 and 3. |

## Did the merge change data of craftsman, bear or fox?

No motion, frame count, sheet, `sink` or `gap` of them changed in `src/browser/sim/data/scene.ts`; no picture of them in `assets/sprites/` changed. New there: `SCENE_GLOWS`, the boxes of the glow of Otulina for each archetype. The craftsman's are fitted to today's craftsman, so **phase 2 has to refit them to a chosen own craftsman**. The other changes are comments.

## Files

- Merge `977b3bb6`: 90 files, +381 -1921 against `ebc661ab`, almost all of the other branch.
- `6b165eca` 4 files +2 -2; `372cf12c` 6 files +3 -3; `96f30f46` 3 files +7 -6; `94c26d4c` 1 file +16 -16; `73ef4575` 1 file +5 -3.
- `1a2e9390` 5 pictures; `e0c202f5` 2; `fe8855b9` 3; `832e40a5` 2; `7fc95db4` 4.
- Drawing code changed under `.runs/drawing-code/` (untracked): the three craftsmen, the three bears, the three foxes and the foxes' `kit.mjs`.

## Checks

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn; run after the merge and on the head |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors; after the merge and on the head |
| `node --test --test-concurrency=3 tests/craftsman-variants.test.mjs` | 0 | 8 of 8 |
| the same, `tests/drawing-variants.test.mjs` | 0 | 16 of 16 |
| the same, `tests/mage-sprites.test.mjs` | 0 | 33 of 33 |
| the same, `tests/craftsman-sprites.test.mjs` | 0 | 18 of 18 |
| `python -B -m unittest tests/invariants/test_node_script_rules.py`, and `test_sprite_file_content.py`, from the root | 1 | not run at all: `ModuleNotFoundError: loop2_invariant_support`, my wrong way of starting them |
| `python -B test_node_script_rules.py` in `tests/invariants/` | 0 | OK, 2 cases, one expected failure |
| `python -B test_sprite_file_content.py` in `tests/invariants/` | 0 | OK, 4 cases |
| `eslint scripts/mage-materials.mjs` | 0 | — |
| `prettier --check` on the materials, that script, `README.md`, `coding-node-script.md` | — | all match; its exit code was not recorded |
| `readDrawingVariants` over `assets/sprite-variants` | 0 | all variants accepted |
| drawing code run before any change, then `git status --short` | 0 | nothing listed: it reproduces the committed files |
| own comparison with the files before, per frame | 0 | only the frames named above changed; lowest line 63, 59 and 47 as before, columns 1 to 62 |

Own-work check: the likeliest failure was a change reaching a frame or a figure no finding names. The per-frame comparison shows none; `idle` changed only in fox 3 (4 pixels: one filled dot and its neighbours), and so did frame 0 of its `bite`, which is the same drawing.
All changed motions were looked at enlarged 5 to 10 times, on snow colour only.

Not run: the full `npm test` and the drawings page in a browser, by the handoff; the look on a dark ground, at night and in motion.
No check ran longer than 15 minutes.

## Other places that state what changed

- Searched `mage-materials` in `README.md`, `guidelines/`, `foundations/`, `scripts/`, `tests/`: no other place says whom the module serves in a way now wrong.
- Searched `mage-1`, `mage-3`, `sprite-variants` after the merge: only `README.md` named the old `mage-<label>` directories; settled in the conflict.
- Code taken over: none.

## Defects left uncorrected

- Bear 3, `death` 0 (`assets/sprite-variants/creatures/bear/3/death.png`): jaw a third open, teeth partly loose on the muzzle, as in finding 10, which does not name this frame.
- Foxes 1 to 3, some frames of `bite` and `death` with the jaw at .16 to .3: a single red or white dot at the front of the muzzle instead of a mouth.

## Choices

- `death` 7 of the craftsmen shows the arm on its way back. Rejected: leaving the arm ahead in 7 and 8, which hides the near hand under the head on the frame that stays. Cost if wrong: one frame number in each `frames.json`.
- Craftsman 1's `death` 8, corrected in `ebc661ab`, is untouched; his frame 7 is redrawn.

**Reaches beyond the dispatch:** reports of reviewers 2 to 6, for the exact places of the carried findings; `cycle.md`, its end; part of `scene.ts`.

**Working copies:** none made. `.runs/fix-whole/` keeps the scripts and previews; the copies of the old files in it were removed.

**Unread material:** `plan.md`: not read. `task.md`: its second part read, of the first only the opening lines. `guidelines/testing.md`, `guidelines/coding-node-script.md`, `guidelines/styleguide-browser-view.md`: only the passages touched or named, the section on the style of the mage and the wolf whole. `guidelines/coding.md`, that style section, the rest of `style.md` and the skill `loop2-scene-art` were read after the fixes were made; checked against them, nothing had to change. `src/browser/AGENTS.md`: not read, no file there was edited by hand.

**Searches not found or unclear:** none.
