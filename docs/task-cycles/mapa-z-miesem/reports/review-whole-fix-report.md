PASS 35a2a7c4b78ca13b73c6a982e9db4899d1768722

Reviewed: the fix `c59f9109f..35a2a7c4b` (4 commits, 12 files), against `review-whole-report.md` and `fix-whole-report.md`.

## The findings

| Finding | Result | Evidence |
|---|---|---|
| Blocking 1, two cut *Rejected* fields (Foundation entries, 2b1479352) | **fixed** | I compared each *Rejected* field with its text before 2b1479352 by script. D-133 (1247 characters) and D-19 (848) agree up to the last full stop; the only difference is the new clause at the end of the field. |
| Minor 1, `guidelines/testing.md` on journeys | **fixed** | The sentence now covers version 50. It is true: the reader compares a version only with 24, 27, 47 and the versions of `LIST_SINCE` in `carried-save.ts`, and nowhere separates the journey of version 50 from the current one. The two comments in the tests that said the same were changed too. |
| Minor 2, no full document with a stew on its way to the chest | **fixed** | My probe carried each full document with a stew in the run's backpack through `carriedSave`: three documents, each read as carried, chest stew 2 before and 3 after, nothing lost. |
| Minor 3, two new icon colours | contested, **withdrawn** | The human chose the icons, colours included. |
| Minor 4, shares of Las — rozstaje in `loop2-balance` | **fixed** | The result file of run 53080730621 gives 84 %, the opener's best share 68 % and 29 % with the opener's character, for seeds 1-100. Both copies of the skill are the same. No other place gives the old figures. |
| Minor 5, long comment lines | **fixed but for one line** | One line of the comment rewrapped in `src/browser/view/catalog-lines.ts` ("and the pieces to make on the map, … the pieces to extract there,") is still longer than its neighbours. Form only, blocks nothing. |
| Minor 6, "the log first" | **fixed** | `src/browser/view/scene-timeline.ts:249` now says "in the order of the drawing", which is what the code does. |

## New findings in the fix

None. The product code changed in comments only. No assertion was changed or weakened.

**Declined to judge:** none.

## Checks

| Command | Result |
|---|---|
| `npm ci`, `npm run build` in the working copy | exit 0 |
| `node --test --test-concurrency=2` on `tests/sim/carried-*.test.mjs`, `saved-game*.test.mjs`, `journey-size.test.mjs`, through the shared queue | 676 pass, 0 fail, 562 s |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0 |
| `git diff --no-index` of the two copies of `loop2-balance` | no difference |
| `git diff --check c59f9109f 35a2a7c4b` | exit 0 |

Not run: the view tests, Prettier and ESLint, which the fix report gives as passed, and the full set with `tests/quality`. The fix report says that 35a2a7c4b is not pushed, so the green CI run on c59f9109f does not cover it; CI on the new head has to give the full run before the merge.

**Checks over 15 minutes:** none.
**Reaches beyond the dispatch:** the artifact `progression` of run 53080730621, downloaded to confirm the figures of Minor 4.

## Working copies

`.runs/review-whole-fix/head`, a detached worktree at 35a2a7c4b, and its folder `.runs/review-whole-fix` with the logs, the probe and the artifact: both removed.

**Unread material:** none.
**Searches not found or unclear:** none.
