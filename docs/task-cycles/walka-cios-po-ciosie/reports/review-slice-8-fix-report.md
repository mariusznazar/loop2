PASS 1e867923e69eb41c39aebd910e3c2a50cc3f6001

Review of the fix, range `0c5e7040..1e867923`, against `review-slice-8-findings.md`. No blocking finding, one new Minor.

## The findings

### 1. „Załóż” covers the face, and the test leaves it out - fixed

- I drew all three images of `putOn` from the built data, with the belt in both hands, for the mage and the craftsman: the eyes, nose and mouth are free in each. What an arm or the belt still covers of the head layer is hair at the back and, in the last image, the lowest tip of the beard.
- `FIGHT` is read from the data by `combat` or `alsoInCombat`, so the tests of the face and of a movement of its own reach „Załóż”. In a copy, the first image put back to its old pose made the face test fail at `elementalMage, putOn, image 0`.
- `PUTS_ON`, the row `belt` and `held-belt.png` hold the values of the head of task 8's branch, `35fbbad6` (the three pictures are the same blobs). This also settles Minor 3 of the first review.

### 2. D-720 says what the code does not do - fixed

- The paragraph now describes „Załóż” as the code shows it, and „Ucisk” falls under the general sentence. *Verification*, *Rationale* and *Rejected* agree with it.
- The new sentence, one movement and one belt whatever is put on, is held by a test over every item.
- D-832 lost its pointer to D-720 and kept its rule; both quotations in the tests follow. A search of the files git tracks finds no place with the old sentences.
- The entry gives the exception a new meaning that no human has confirmed. The fix report says so; the orchestrator has to carry it to the human at the merge.

## New in the fix

**Critical, Important:** none. No code made for a test's input; no check was weakened. The test of „Załóż” holds more than before.

**Minor:** the face test counts only skin pixels (`tests/view/fight-movements.test.mjs`, `SKIN`). With the near arm of the new first image raised to `LEVEL` and the belt left in the far hand, all six tests pass, although the arm then lies over the mage's beard and mouth. Nothing shown today is wrong; a later movement could cover the mouth of a bearded figure unnoticed.

Minor 4 of the first review is settled in part: the movement of „Załóż” is now held to be its own, its length is not. Minor 5 (the skill `loop2-scene-art`) stands. Neither was ordered.

## Declined to judge

None.

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD` is the head given | yes |
| `npm run typecheck`, `npm run build` | 0 |
| `node --test --test-concurrency=2`, twelve view test files | 0, 233 pass |
| `heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `prettier --check`, `eslint` on the changed code files | clean; `eslint` not run on `scene-movement.test.mjs`, where one comment changed |
| `held-belt.png`, the trust boundary: only `IHDR`, `IDAT`, `IEND`, right checksums, exact length, nothing after the stream, no colour under transparent pixels | holds |

Not run: the drawings page in a real browser and the game, the full gate, Stryker. The movement was judged from still images drawn from the built data.

## Reaches beyond the dispatch

`task/ruchy-pozostalych-czynnosci` at its head: `PUTS_ON`, the row `belt` and the three pictures, to check that they are the same.

## Working copies

`.runs/review-slice-8/` (a copy of `dist`, `tests/view` and `assets/sprites`, scripts, one picture, logs): removed.

## Unread material

none

## Searches not found or unclear

- `review-slice-8-face-probe.mjs` gives the belt to the near hand alone, so on the new movement it leaves out the belt of the first image. I ran it with both hands filled; no skin is covered either way.
