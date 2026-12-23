PASS 7fc95db432d6f6c83ef365b2ea3a268a68d6a72e

# reviewer-fix: the fix of the findings of the review of the whole change

Range `ebc661ab..7fc95db4`: the merge `977b3bb6` and ten commits. HEAD of the reviewed worktree is the
given head. Findings are numbered as in `reviewer-whole-report.md`.

## The findings

| Finding | Verdict | Evidence |
|---|---|---|
| Important 1, three warnings of the instruction check | fixed | `check_instructions.py`: 0 error, 0 warn; the directory `mage/` came with the merge |
| Minor 1, craftsman 3's raised arm | fixed | `death` 8: the arm starts at line 52, below the top of the torso at 50, with the head over its shoulder end |
| Minor 2, code repeated from `mage-sprites.mjs` | remains in part, accepted | after the merge the walk over labels and the writing of variants stand once; the rest is for phase 2 |
| Minor 3, comment of `mage-materials.mjs` | fixed | it names both figures and both scripts |
| Minor 4, width of the table | fixed | Prettier passes; ignoring spaces only the separator row differs |
| Minor 5, cuff over the hand point | fixed | craftsmen 1 to 3, every arm drawing: body opaque, `start` and `kaftan` clear at the point |
| Minor 6, trouser pixels in `bend` 3 and 5 | fixed | seen enlarged, plain and in the kaftan |
| Minor 7, jump of the arm in `death` 6 to 7 | fixed for the arm, remains for the torso | the arm now crosses the body low in frame 7 and lies back in frame 8. The torso still turns in one frame; I accept the reason, a new torso drawing for each craftsman |
| Minor 8, craftsman 3 about three heads high | remains; contested, kept as Minor | *Goal* asks for about four. No action needed: the three agree, and none looks childish |
| Minor 9, little of the near trouser leg | withdrawn | the five lines asked for are there, and mage 2 shows fewer |
| Minor 10, teeth on a closed muzzle | fixed | all five named frames: a line of the mouth, or in bear 2 `death` 1 an open mouth |
| Minor 11, merged legs in `run` 1 | fixed | bears 1 and 3: the forepaw stands clear of the hind paws |
| Minor 12, one order of phases in the gallops | withdrawn | it is the order of a gallop, and "own gait" is met by stride, lift and back |
| Minor 13, blunt tail tips | fixed | foxes 2 and 3 end in a point in the named frames |
| Minor 14, fox 1's weak jaw | fixed | `bite` 3: the lower jaw stands out in the outline; still a small mouth |
| Minor 15, clear dots in the foxes | fixed in the body | dots between the lower legs stay, with a sound reason |

Frames in this table are counted from 1.

## The merge `977b3bb6`

- The three resolutions are right. Against `a41535c3`, `README.md`, `foundations/part_map.md` and
  `guidelines/testing.md` add only this task's texts on the craftsman, and nothing of the other branch is lost.
- Against an automatic merge of the two parents only those three files differ, so nothing else was slipped in.
- The texts are true on the merged tree: the mage is joined into the game's files, the craftsman into variants.
- The change still holds: the joining command reproduces the committed variants with the other branch's
  rewritten script, the tests pass, and the drawings page builds with the twelve variants of this task alone.

## New in the fix

**Critical:** none. **Important:** none.

**Minor**

1. **Bear 3, `death` 1: teeth partly loose on the muzzle**, as in finding 10, which did not name this frame. The
   fixer reports it. `assets/sprite-variants/creatures/bear/3/death.png`. It blocks nothing; the frame is short and
   the mouth is partly open.
2. **Foxes 1 to 3, some frames of `bite` and `death`: a single red or white dot in place of a mouth.** The fixer
   reports this too. It was there before the fix.

The fix changed only frames the findings name or that clear dots reach (compared frame by frame with `ebc661ab`). No
frame leaves its bounds, no pixel is partly transparent, and the first `bite` frame of every bear and fox still equals
its `idle`. No clothes or bare torso show under the kaftan. No test was changed by the fix commits.

## Declined to judge

- The content of `task/wlasny-mag-i-wilk`: another task's.
- D-539 names `craftsman/` and `mage/` but not `craftsman-<label>/`: phase 2 changes the entry.
- `SCENE_GLOWS` is fitted to today's craftsman: phase 2, as the fixer says.

## Checks

- `check_instructions.py`: 0 error, 0 warn. `foundation_check.py`: 0 errors.
- `node --test --test-concurrency=3`, one file at a time: `craftsman-variants` 8 of 8, `drawing-variants` 16 of 16,
  `mage-sprites` 33 of 33, `craftsman-sprites` 18 of 18.
- `test_node_script_rules.py`: OK with its one expected failure. `test_sprite_file_content.py`: OK.
- ESLint on `scripts/*.mjs` and the craftsman's test: exit 0. Prettier on the changed text files and the materials: exit 0.
- In a worktree of the head: `craftsman-variants.mjs` and `mage-sprites.mjs`, exit 0, then `git status --short`: nothing.
- In a worktree of the head with a copy of `node_modules`: `node scripts/drawings.mjs --build-only`, exit 0. A first try
  without the copy ended with 1, since the script looks for the compiler in its own root; no fault of the change.
- Own comparison of every frame with `ebc661ab`, and the check by layer of hand points and kaftan.
- Every changed frame looked at before and after, enlarged, on a snow colour.
- Not run: the full `npm test` and any product gate, by the handoff; the page in a browser; the motions playing; dark
  ground and night.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-539 on the merged tree, its binding sentences: whether the new texts agree with it.
- `scripts/drawings.mjs`, its compile step: why the first build failed.

## Working copies

`.runs/reviewer-fix/` held scripts, pictures and two worktrees, one after the other. All removed. The fixer's
`.runs/fix-whole/` still stands.

## Unread material

None of the findings file and the fix report. The guidelines were not read again for this review.

## Searches not found or unclear

None.
