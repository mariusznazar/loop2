PASS 4fff76bfe28da369d9e8079316a52b8f4bf3a5d5

Review of the fix of the whole review's Minor findings, range `6aa75d70..4fff76bf` (78906e05, 4fff76bf), against `whole-review-findings.md`. HEAD was the head given and the tree was clean.

## Findings of the file

| # | Verdict | Evidence |
|---|---|---|
| 1. Tail of wolf 3 cut by the frame | **fixed** | 0 rows on column 63 in all 15 frames. Every tail now ends in a closed, rounded edge, also in `bite` frame 2, where it was a square stump. Looked at enlarged, before beside after |
| 2. Mage 2 taller in the half bend | **fixed** | top rows 34, 30, 30, 30, plain and in the kaftan; the hat no longer rises above the standing one. The bend still reads |
| 3. Bare pixel below the kaftan of mage 3 | **fixed** | the wear probe shows bare torso in no frame of any mage. Two pixels of the cell changed: the new edge pixel at 18,32 and the old edge pixel above it, now an inner shade |
| 4. Unequal steps of mage 1 | **fixed** | run frame 3 is 27 columns wide (was 29), frame 1 is 26. Opposite arms and legs remain |
| 5. Shallow full bend of mage 1 | **fixed** | hat top on row 35 against 33 standing (was 34). The change is one row, as much as the drawings allow: with two, by the fix report, the far hand goes under the head |
| 6. Bare `bowed` head of mage 2 barely tilted | **fixed** | redrawn: crown forward, eyes and nose lower. Beside `level` the bow is plain without the hat. Only that cell of `body.png` changed |
| 7. Head of mage 3 above the body in the last frame of the fall | **contested; I withdraw it** | see below |
| 8. Label that is another mage's kaftan variant | **fixed** | the script refuses `mage-1-kaftan` beside `mage-1`, names the directory and writes nothing. With the script of 6aa75d70 the new case fails and the other 31 pass |

**Finding 7.** The contest holds. The figure is 22 rows high, no more than mage 2 and less than mage 1, so the finding measured nothing out of line with the others. I looked at the four ways tried in `a picture of the frames, kept only in the working record`: the `leaning` torso gives one row, `stooped` and `bowed` stand higher, and the lowest, the `level` head, leaves the dead mage with open eyes, which is worse than what it cures. The frame meets spec decision 6: it lies, fell to the right and stays inside the frame. A redraw of the `raised` head is not worth it.

## What the fix itself could have broken

No new finding, Critical, Important or Minor.

- **Changed frames** are only those the fixes need: mage 1 `run` 3 and `bend` 1; mage 2 `bend` 1, 2, 4 and `death` 2, 3, 4; mage 3 in the kaftan `bend` 1 and `death` 4, 5; wolf 3 all of `run` and `death`, `bite` 2, 4, 5. No `idle` sheet changed.
- **Bounds of spec decision 6** hold in each of them: lowest pixel on the bottom row, running and bending no higher than row 30, counts unchanged, each frame one connected figure. Wolf 3 `bite` frame 1 still equals `idle`.
- **Styles and origin:** the edge of wolf 3 is still only the darkest shades of its materials, alpha is 0 or 255, and no colour of any variant is in a picture of `assets/sprites/`.
- **Mages:** shifts stay within 2 and the first standing frame shifts nothing. The near hand is seen in every frame, and what covers the far hand did not change. The room round mage 2's new head is at least 11 pixels.
- **Script:** the refusal takes only the colliding pair, stands before anything is read or written, and has no special case for a test. The size rule still passes.
- **Other places that state what changed:** searched `README.md`, `guidelines/` and `foundations/` for `mage-sprites` and `kaftan`; none states a changed value or lists the refusals.

## Declined to judge

- The two errors of `foundation_check.py` without `--skip-test-citations`: out of scope, task 2's invariants name tests not written yet, as the first handoff gives.
- The look in motion on the drawings page: slice 8.

## Checks

| Check | Result |
|---|---|
| `python -B docs/task-cycles/wlasny-mag-i-wilk/reports/reviewer-2-tail-probe.py` | wolf 3 zero everywhere |
| `node docs/task-cycles/wlasny-mag-i-wilk/reports/reviewer-whole-wear-probe.mjs` | exit 0; no "shows" line |
| `reports/reviewer-whole-fix-probe.py`, against the files of 6aa75d70 in `.runs/review-whole/old/` | exit 0; changed frames, boxes, connected pieces, edges, colours, pictures before and after |
| `node --test --test-concurrency=3 tests/mage-sprites.test.mjs tests/drawing-variants.test.mjs` | 48 pass, 0 fail; the committed mages equal what the script makes |
| The same mage test over the old script, in a copy | only the new case fails |
| `npm test -- tests/quality/test_function_and_file_size.py` | OK |
| `npx eslint`, `npx prettier --check` on the script, the test and the materials' JSON | exit 0 both |
| `readDrawingVariants` on the committed variants | accepted, 9 variants, so each picture holds pixels alone |
| `foundation_check.py --skip-test-citations`; `git diff --check` | 0 errors; exit 0 |

Not run, as before: the full gate and any browser. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

`fix-whole-head-probe.mjs` and its picture: the evidence for finding 7.

## Working copies

`.runs/review-whole/` held extracts of both commits, scripts and pictures (no git worktree). Removed. Kept: `reports/reviewer-whole-fix-probe.py`.

A remainder that is not mine: the empty directories `.runs/assets/sprite-variants/creatures/wolf/3/`, made at 16:38. No command of mine writes there. They fit the wolf's drawing code run while its paths were one level short, as the fix report describes. They hold no file and git ignores them; I left them.

## Unread material

none

## Searches not found or unclear

none
