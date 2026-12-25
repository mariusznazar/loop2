PASS d9c925ae1d73d31e4645b1edc82d43eb4676c94e

# Review of the fix of slice 21 (4090ab05..d9c925ae)

## Findings of the earlier review

**1 (Important, blocking), the how-to misses `LAYERS` of `standing-figure.test.mjs`: fixed.**

- All five places name `standing-figure` in step 7: `README.md`, both copies of the skill `loop2-scene-art` (byte-equal), and the head comments of `scripts/mage-sprites.mjs` and `scripts/craftsman-sprites.mjs`.
- Shown by following the steps. The earlier probe was run on a copy of the head, then both sprite scripts and all of `tests/view/*.test.mjs`.
  - Probe alone: 29 failures, `standing-figure` 4 and `scene-pictures` 10 among them.
  - With `probe-cap` added to the four hand lists that step 7 names, and to `PACK_OF_SPRITE` (step 5): 4077 pass, 17 fail. `standing-figure` and `scene-pictures` pass.
- The 17 that remain follow from what the probe leaves out, so they show no other missing list.
  - `worn-coverage` 4 and `worn-layers` 6: the steps name both as the tests that report what is missing.
  - `icons` 2: the probe did not do the `README.md` half of step 5.
  - `drawings-list` 4: the drawings page offers only the outfits of items (`outfitsOf`, `src/browser/drawings/drawings-list.ts:748-756`), and the probe has a layer with no item.
  - `drawings-page` 1: the same cause. With no item to offer, the label I added to the expected outfits has nothing to match.

Finding 2 is out of scope (handoff) and was not judged.

## New findings in the fix diff

None. The diff is prose and comments only. No other place states the hand lists of a new worn thing: a search for `scene-pictures`, `worn-coverage` and the `LAYERS` names over the files git lists, without `.the-way` and `foundations/`, found only the five changed places for this.

## Declined to judge

none

## Checks

| Command or method | Result |
|---|---|
| `review-slice-21-probe.py`, `node scripts/mage-sprites.mjs`, `node scripts/craftsman-sprites.mjs` in the copy | the probe's layer files were written |
| `node --test --test-concurrency=2 "tests/view/*.test.mjs"` through `heavy.py`, probe alone | 4005 tests, 3976 pass, 29 fail (the four `drawings-*` files did not load, with no `node_modules` in the copy) |
| the same with a junction to `node_modules`, the hand lists and `PACK_OF_SPRITE` extended | exit 1, 4094 tests, 4077 pass, 17 fail, accounted for above |
| `cmp` of the two skill copies | exit 0 |
| `npx prettier --check README.md scripts/mage-sprites.mjs scripts/craftsman-sprites.mjs` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 2 warnings |

Not run: the full gate and `tests/quality` (common.md, CI on the pull request). The sprite script tests and `tests/agent_workflow/` were not repeated here: the fix changes only prose and comments, and the fix report gives them as passing (a claim I did not verify). No walk is due: nothing a user sees changes.

No check ran longer than 15 minutes; the view tests took about 3 minutes with 2 processes.

## Reaches beyond the dispatch

- `reports/review-slice-21-probe.py`, to repeat the probe.
- `tests/view/standing-figure.test.mjs`, `scene-pictures.test.mjs`, `drawings-list.test.mjs`, `drawings-page.test.mjs`, `icons.test.mjs` (the list passages) and `src/browser/drawings/drawings-list.ts` (`outfitsOf`): to tell whether the listed steps are complete.

## Working copies

`.runs/review-slice-21-2/` under the task's worktree, with the worktree `head` (its `.the-way` populated, `dist` copied in, a junction to `node_modules`). The junction was removed first, then the worktree and the directory; `node_modules` is intact and `git status` of the reviewed worktree is clean.

## Unread material

The plan's section and Read list in `executor-21-handoff.md` were read as the section only; the files its Read line names were not opened, since the findings file bounds this review.

## Searches not found or unclear

none
