# Slice 19 fix report

**Status:** done

## Findings of the review, as fixed

### 1. Important — the new row says the test of D-273 stays deferred

**Fixed.** `guidelines/testing.md:247`: the clause "więc test z D-273 zostaje odroczony" is removed. The last sentence of the row now reads: the join script is not a build that takes the files of `assets/sprites/`, so D-273 asks no check of the script itself; what it writes is checked by `sprite-file-content` when a build takes that file.

Check of the new claim: `tests/invariants/test_sprite_file_content.py` holds `sprite-file-content` for the game build and the drawings page build (`test_the_build_refuses_...` and `test_the_drawings_page_refuses_...`, both with `# invariant: sprite-file-content` and `decision: D-273`). The row two lines above (`guidelines/testing.md:245`) already says the same of those builds, so the table no longer contradicts itself. The deferral wording appears nowhere else in `guidelines/testing.md` (`git grep -n "odroczon\|odroczony"` prints nothing).

The reviewer's note that the deferral premise came from the task and plan is not part of this fix; the orchestrator reports it.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 0 | `0 errors` |
| Focused test | `LOOP2_INVARIANT_PROCESSES=2 npm test -- tests/craftsman-sprites.test.mjs` | 0 | 7 tests, 7 pass, 0 fail |

The focused test and the foundation check are the same commands as in the slice report. Log of the rerun: `.runs/slice-19/craftsman-fix.txt` and `.runs/slice-19/fc-fix.txt` in the worktree (ignored by git).

## Parts and their checks

none — the fix writes no sentence of a decision; the row is a description of what a test and a build hold, and the claims in it are held by the invariant and the tests named above.

## Files changed

- `guidelines/testing.md`: one line changed (one insertion, one deletion), in the same commit as this report.

## Working copies

No working copy was made in this fix. `.runs/slice-19/` holds only logs.

## Defects left uncorrected

- The premise "the test of D-273 stays deferred" comes from `task.md:38` and the plan's *Goal* of slice 19; it is out of date, since D-273 now holds a permanent test (`foundations/decisions.md:5891`, invariant `sprite-file-content`, `foundations/invariants.md:1248`). It is not corrected here; the orchestrator should report it to the request.

## Unread material

none

## Searches not found or unclear

none
