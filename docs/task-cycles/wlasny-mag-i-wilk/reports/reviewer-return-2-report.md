FAIL 2d096a25306809d5c2169aa7ae07c6b1306d620e

Range reviewed: the one commit 2d096a25, parent 6954717c. It changes two comments and no code. The merge 48d55fcd came on top while I read; it changes only `tests/png-check.test.mjs` and is not judged.

## Findings

### Critical

none

### Important

**I1. The comment of the wolf's file test still says that the wolf is a pack's pixels.** `tests/view/scene-picture.test.mjs:1746-1752`, in a file this commit corrects for the same defect in the mage's test.

- What is wrong: the comment says the wolf's pixels are "(the pack's own)" and "Where the pixels come from is not tested: they are the pack's own pixels moved unchanged into frames of 64 × 32, which only the source sheet can show." The sentence dates from 2f144fdb, when the sheets were cut from LPC Wolf. 5761feb9 replaced them with the game's own drawing: the pixels of `wolf-idle.png` and `wolf-death.png` differ before and after it.
- Why it matters: it says the opposite of D-271, which the change writes ("the game's own drawings … traced from no picture of a pack"; LPC Wolf is not among the packs in use). A reader would take the files for work of a licensed pack whose credit the game no longer gives, and would look for a source sheet that does not exist. The change must leave no place saying the old thing (WAY-420), and the author's report says the only places left still hold. Its search by "pack's sheet" could not find this wording.
- Evidence: the lines above; a search for "pack's own|moved unchanged|source sheet" over src, tests, scripts, guidelines and .claude/skills finds this as the only such place on the mage or the wolf.
- Fix: drop "(the pack's own)" and say that the frames are the game's own drawing (D-271, D-640). No code changes. The similar comment at 1789-1794, on the clearing and the chest, is still true and stays.
- Contradiction: yes — D-271
- My two earlier reviews of this phase missed this place too.

### Minor

none

## The two comments of the commit

- `src/browser/sim/data/scene.ts`, `CHARACTER_FIGURE`: true. Measured idle frames: the mage in columns 21-42, from row 30 in frames 1-2 and row 31 in frames 3-4, to row 63; the craftsman in columns 25-39, from rows 34-36 to 63.
- `tests/view/scene-picture.test.mjs`, the death sheet: true. The test "the committed sheets of the mage are what the script makes of the committed materials" in `tests/mage-sprites.test.mjs` compares `mage-death.png` in size and in every pixel. D-539 is the right entry and stands beside an explanation.
- The commit writes no foundation entry. I found nothing in D-271, D-539 or D-640 that contradicts the code in the places read.

## Declined to judge

none

## Checks

- `node --test --test-concurrency=3 tests/view/scene-picture.test.mjs`: exit 0, 83 passed (at 48d55fcd, where this file is the same)
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors (at 48d55fcd)
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings (at 48d55fcd)
- prettier on both files as committed, output compared with the input: no difference
- `git diff --check 2d096a25^ 2d096a25`: exit 0
- Not run: typecheck (only comments changed; the author reports exit 0), `tests/mage-sprites.test.mjs` (read, not run again), the full gate and the browser (forbidden by the handoff).

No check ran longer than 15 minutes.

## Reach beyond the dispatch

- The pixels of the wolf's sheets before and after 5761feb9, and the history of the wolf's comment: needed to show I1.

## Working copies

none

## Unread material

- D-539 and the end of D-271 were not read again whole for this commit; D-640 was. Of the task's other entries none was read again.
- The author's report was read whole.

## Searches not found or unclear

none

# Review of the fix: PASS 1fd85b618b539f4a339d69a0ced4a59b5da5db3d

Range: the one commit 1fd85b61, parent 48d55fcd. It changes comments in three files and no code. The first line of this file stays the result for 2d096a25.

## The finding

- **I1: fixed.** The comment of the wolf's file test no longer names a pack and says the frames are the game's own drawing (D-271, D-640). The search for "pack's own|moved unchanged|source sheet|new sheet of the pack" over src, tests, scripts and guidelines now finds only the bear and the fox (`credits.ts:50`) and the clearing and the chest (`scene-picture.test.mjs:1791-1793`), which are still pack pictures.

## New findings

Critical: none. Important: none. Minor: none.

The three other comments it changes are true: `scene-archetype.ts` and `scene-timeline-effects.test.mjs` now call `mageFigure` the envelope, as the data's own comment does, and "a new sheet" in the creature test holds for the wolf and the bear alike.

## Declined to judge

none

## Checks

- `node --test --test-concurrency=3 tests/view/scene-picture.test.mjs`: 83 passed, 0 failed
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors
- prettier on the three files as committed: no difference; `git diff --check 1fd85b61^ 1fd85b61`: exit 0
- Not run: typecheck and `tests/view/scene-timeline-effects.test.mjs` (only comments changed), the full gate and the browser (forbidden by the handoff).

## Reach beyond the dispatch, working copies

none

## Unread material

none: the commit was read whole; no separate fix report was named.

## Searches not found or unclear

none
