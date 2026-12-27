FAIL 87b85348961dd8eee96d70b0cdf18845088a4379

Range `0040daa6..87b85348`: `83e3fc5a` (the findings) and `87b85348` (the craftsman's dying frames 14 and 15).

## The findings of the findings file

| Finding | Verdict | Evidence |
| --- | --- | --- |
| I1 | fixed | The new case in `region-strips.test.mjs` gives the fifth circle of Las a figure and writes out the scroll, 430. Each of the four earlier probes now fails a test: scroll always 0; no bust in the sign; badge at the bottom; sign at the bottom. The case puts the changed data back in `finally`. |
| I2 | fixed | The departure of `edge-sign` with its reason stands in the styleguide, the kind in the list of `coding-browser-module.md`, a case in `shared-controls.test.mjs`. |
| M1 | fixed | The pickaxe of the standing mage lies at 27,46 in all four frames, bare and dressed. |
| M2 | fixed | `elementalMage` in the six files named. |
| M3 | fixed | The sentence stands behind "Their sources lie in…". |
| M4 | fixed | The comment cites D-986. |
| M5 | fixed | D-541 and D-986 on the *Decision* line, D-331 in the row `text-strong`. |

None contested.

## New findings in the fix diff

### Critical

None.

### Important (blocking)

**F1. The change makes a test of the gate fail: the two copies of the skill `loop2-scene-art` differ.**
Place: `.agents/skills/loop2-scene-art/SKILL.md`, not changed; `.claude/skills/loop2-scene-art/SKILL.md:347`, changed by `87b85348`.
`tests/agent_workflow/test_loop2_scene_art_skill.py`, `test_both_copies_are_byte_identical`, requires the two directories to be equal byte for byte. `87b85348` adds the words on `behindHead` to the copy in `.claude/` alone. The divergence began with `4139884d` of the first range, which added the sentence on `own` to that copy alone; my review of the whole change missed it and did not run that test.
Why it matters: `npm test`, and with it CI on the request, ends red, and an agent that reads the copy in `.agents/` is told of neither `own` on an image nor `behindHead`.
Evidence: `python -B -m unittest discover -s tests/agent_workflow`: 89 tests, 1 failure, this one, exit 1. With the file of `.claude/` copied over that of `.agents/` the test passes. At `0e9d3ced` both copies are the same blob, `23de1042`.
Fix: copy `.claude/skills/loop2-scene-art/SKILL.md` over `.agents/skills/loop2-scene-art/SKILL.md`.

### Minor

**F2.** `src/browser/view/worn-layers.ts`, the comment over `readyFrame`: it still says that the weapon stands "at the depth of the near arm", which is no longer so for a pose with `behindHead`. The comment inside the function gives the exception.

## The attempt on frames 14 and 15

Taken rightly. The pickaxe stays at the back in frames 13 to 16 with no jump to the front, no longer hangs by the tip of its head, covers no pixel of the face, does not go under the ground and lies on the hand, bare and in every dress of the test, so D-832 and D-540 hold with their tests unchanged. 58 of its 95 pixels show in frame 15 (55 dressed), so it is still read. Facing left the order of the layers is the same. The test that guards the face fails when `behindHead` is ignored, so the field is not there for show, and the new test keeps it to frames where the head is right under the near arm. No other weapon and no other frame changes. This settles the choice of the cycle that the review of the whole change declined to judge.

## Declined to judge

- The older places the author lists as left: `"mage"` in `completed-understanding.test.mjs`, „Otwarta” in the styleguide, the kinds with no case in `shared-controls.test.mjs`. Outside the findings.

## Checks run

In the reviewed worktree: `check_instructions.py`: 0 errors, 0 warnings; `foundation_check.py`: 0 errors.

In a worktree of the head, after `npm ci` and `npm run build` (both exit 0):
- `node --test` on 16 files (strips, pages of Mapy, shared controls, hands, layers and figures of the scene, meeting of an archetype): 397 pass, 0 fail, exit 0.
- The four probes of I1 and the one of `behindHead`, each made in the built files or the stylesheet and taken back: each makes a test fail, exit 1.
- `python -B -m unittest discover -s tests/agent_workflow`: exit 1, F1.
- `tests/quality/test_guideline_tables.py`, `test_function_and_file_size.py`: exit 0. `npx eslint` on five changed files: exit 0.
- By eye: the author's new sheet of poses, frames 13 to 16 and the mage's standing frames.

Not run: `npm test` whole (left to CI), the game in a browser. No mutation run: in `src/browser/sim/` the fix changes data alone. No check ran over 15 minutes.

## Reaches beyond the dispatch

- `tests/agent_workflow/`, both copies of the scene-art skill at three commits, and the author's sheet of poses, to check what the diff of the skill touches and how the frames look.

## Working copies

`.runs/review-whole/` of this worktree, with the worktree of the head in `head/`: removed, `git worktree prune` run.

## Unread material:

none

## Searches not found or unclear:

none

# Review of the fix of F1

PASS bc1af3da3b2668bbf5e0ec39152428b3f2004b03

Range `87b85348..bc1af3da`, one commit, one file. This verdict replaces the one in the first line of this report, which stands for `87b85348`.

- **F1: fixed.** `.agents/skills/loop2-scene-art/SKILL.md` is the same blob as the copy in `.claude/` (`b5719334`), and so is each of the other 11 files of the two directories.
- **F2 (Minor): remains.** The comment over `readyFrame` in `src/browser/view/worn-layers.ts` still says that the weapon stands at the depth of the near arm, with no word on `behindHead`. It blocks nothing.
- New findings: none.

**Declined to judge:** nothing.

**Checks**, in the reviewed worktree, left clean: `python -B -m unittest discover -s tests/agent_workflow`: 89 tests, exit 0; `check_instructions.py`: 0 errors, 0 warnings; `foundation_check.py`: 0 errors. The commit changes no code, so the tests of the code were not run again and their results at `87b85348` stand. Not run: `npm test` whole, left to CI.

**Reaches beyond the dispatch:** none. **Working copies:** none; one log under `.runs/` removed. **Unread material:** none. **Searches not found or unclear:** none.
