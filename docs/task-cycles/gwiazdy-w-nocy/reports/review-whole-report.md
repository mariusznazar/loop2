PASS 0cbe5d399d2a48e36b78eaf08fb775564fd357b2

Range reviewed: 691d0f6f676b63a2dea87eb3e7485f4982f99273..0cbe5d399d2a48e36b78eaf08fb775564fd357b2.

## Findings

Critical: none. Important: none.

### Minor 1 — D-1300 names too little as unprotected (in the task)

Place: `foundations/decisions.md`, D-1300, *Verification*; `src/browser/view/stage.ts`, the call of `addStars`; `src/browser/view/stage-finish.ts`, `starred()`.

The entry says that no test checks only that the stars on the canvas do not change while the scene goes on. More is unchecked. The tests hold the value of the look (`scene-look.test.mjs`) and the mesh `addStars` builds (`scene-stage-stars.test.mjs`). No test holds that the stage calls `addStars`, nor that the finish puts the star's colour where the picture stayed clear, after the blur. With either removed, no star would be seen, and nothing found in the tests would say so.

Evidence: a search of `tests/` for `starred`, `uniform vec3 star` and `stage-stars` finds only the import in `scene-stage-stars.test.mjs`. This is from reading; no code was broken to prove it. Not blocking: D-554 accepts that a fault in the drawing alone passes the tests and is found in the browser, and the author looked at it there and says so in the header of the test. A wording such as "nor that the stage puts them on the canvas, sharp and behind the landscape" would close it.

### Minor 2 — helpers of the weather now serve the stars (in the task)

Place: `src/browser/view/stage-weather.ts`, `shareOf` and `boxesMesh`; `src/browser/view/stage-stars.ts`, their import.

The module of the stars depends on the module of the weather only for two general helpers. The comment inside `boxesMesh` that its corners move at every instant is no longer true of every mesh it makes. No effect on what the player sees; the function sets no wrong value for a still mesh.

## Declined to judge

- In the close view of a fight a star is 2 to 3 device pixels wide at density 2 (measured on `stars-fight.png`: 2 × 2, 2 × 3, 3 × 3), because the scene is enlarged by a fraction there. The task gives no measure for that view. Whether the uneven size is wanted is the human's eye.
- The choice of still stars is recorded in D-1300 as given in the author's name and not confirmed by him. I judge only that the entry says so.

Parts neither checked nor named: none

## Checks the product gives this review

`guidelines/testing.md`, read whole.

Run, in the copy `.runs/review-whole/head` at the head, unless said otherwise:

| Check | Result |
|---|---|
| `git submodule update --init -- .the-way`, `npm ci` through the shared queue | exit 0 |
| `npm run build` | exit 0 (a first try, before the dependencies were installed, failed for that reason alone) |
| `npm run typecheck` | exit 0 |
| `node --test --test-concurrency=2` on `tests/view/scene-look`, `scene-stage-stars`, `scene-stage-weather`, `scene-frost-contrast` `.test.mjs` | exit 0, 46 passed, 0 failed |
| `npm test -- tests/quality/test_function_and_file_size.py` through the queue | exit 0, 2 passed |
| `python -B .the-way/elements/common/foundation_check.py`, in the task's worktree | 0 errors; exit code not seen (output was piped) |
| `python -B .the-way/instruction-files/check_instructions.py`, in the task's worktree | 0 errors, 0 warnings; exit code not seen (output was piped) |
| `python -B .the-way/task-cycle/change_file_sizes.py 691d0f6f HEAD` | no file near the limit; the new one has 66 lines |

By hand, on the author's screenshots (repository of screenshots, branch `loop2/gwiazdy-w-nocy`, commit cf53739d85a08e8804b950529e77e6de328759b9) and the mockup:

- Slope, forest, tints, phone, fight and the picture of maps without stars looked at. Stars are single sharp light pixels behind the hill, the trees and the frost, and take the warmth, the gold and the cold; none in a night of dust or of a blizzard.
- Pixels read with a short script: on `stars-slope.png` 31 and on `stars-forest.png` 34 pixels of the scene hold exactly `#d6dcf0`, every one a full 2 × 2 block, so the blur does not touch them.

Not run:

- The full gate `npm test`: the handoff leaves it to CI on the pull request.
- The rest of `tests/quality` (linters and formats) and of the invariants' tests: left to the same CI run.
- A browser of my own: not opened; the look rests on the author's screenshots.
- The contrast of the frost against the stars: read in the author's report, not computed anew on the canvas. The existing test of the frost's contrast passed.
- The mutation tool: no rule of the simulation changed.

Checks over 15 minutes: none.

Reaches beyond the dispatch: read `the main checkout's .runs/refine/druga-mapa/makiety/pora_i_pogoda.png`, the mockup the task speaks of; cloned the screenshots repository to read the author's pictures.

## Working copies

- `.runs/review-whole/head`, a git worktree at the head: removed with `git worktree remove --force` and `git worktree prune`.
- `.runs/review-whole/`, with a clone of the screenshots, the index of decisions, logs and two scripts: removed whole. Nothing remains.

The reviewed worktree, its index and branch were not changed.

## Unread material

The index gave 69 decisions in full; 7 decisions were read whole at first (D-271, D-315, D-317, D-322, D-415, D-620, D-1300) and 5 more later (D-425, D-552, D-554, D-600, D-931). The other decisions were read as the index gives them, without their rationale. The 388 headings outside the chosen sections were run through only.

Of the invariants of `browser-view`, those on token values, token sources, token contrast, size, framework and the build without drawings were read whole; the rest by name only. The glossary was searched for the words sky, scene and star, not read whole.

**Searches not found or unclear:** no glossary entry for a star or the sky was found; none is needed.
