PASS fdb1474d7d09614d206d29bf65b3cd16e46c23b4

# Review of the return step, f6bab8b31..fdb1474d7

## Findings

**Critical:** none. **Important:** none.

**Minor**

1. `src/browser/view/scene-readings.ts:2-6`: the corrected header was not reflowed, so its fourth line
   ends early ("shows. It reads no page: the clock and the setting for"). Layout of a comment only; its
   content is true of the code (`passageAfter`, `shown`). Prettier does not see it.

## What was judged

- **The new assertion** (`tests/sim/land-bounds.test.mjs:64-71`) holds the part of D-622 "the first map
  of its own kind of place". The expectation is found from the order of the map data and the kind, not by
  product code that picks `shownAs`, which is written out in `lands.ts`. It was seen to fail in four
  broken copies (below). It reads the data by place, which the testing guideline on test inputs warns
  of; here the order is the very thing the decision names, so it is no finding. The earlier assertion
  (`landOfMap`) stays, nothing was weakened.
- **The entries against the code:** D-1490 (1500 ms, started at the reading in which the tile changed, no
  pace among its inputs, at once on a start, load, return and reduced motion), D-1491 (the effect ends no
  sooner than the passage, `shown()`; the pause holds it), D-532, D-551 (the still picture is found at each
  drawing from `sceneMapOf`), D-552 (`sceneMapsOf` gives every land) and D-622 agree with the code. The
  three maps are noon and clear, noon and overcast, noon and heat, as "To do" 1 requires.
- **The parts table of the return report:** each test it names was opened and holds its part. The parts
  it calls unchecked are named in *Verification* of D-1490 and D-551. None of them had a test at the base.
- **The test list taken out of *Verification* of D-532:** both tests still stand and quote D-532
  (`tests/view/judging-cache-page.test.mjs`, `tests/view/descriptions-setting.test.mjs`).
- **The reading of row 5:** D-622 follows "To do" 1, which names the map Las; the author's account holds
  (`forestEdge` is the first map of the region Las, `forest` the first of the kind).
- **Search for other places** by `shownAs`, `scene-readings`, D-1490, D-1491, "first map of its kind/land"
  and "landscape of the land", English and Polish: no place left that contradicts the change.
- No change to behaviour, so no walk or screenshot is due. No changed invariant test, no reserved choice,
  no trust boundary, no code made for a test.

## Declined to judge

Empty.

## Checks

| Check | Result |
|---|---|
| `node --test --test-concurrency=2` on `tests/sim/land-bounds.test.mjs`, `tests/view/journey-scene-host.test.mjs`, `tests/view/journey-scene.test.mjs`, `tests/view/scene-passage.test.mjs` | exit 0, 29 passed; on the `dist/` the author had built, not rebuilt by me |
| `land-bounds` in a copy, unbroken | 7 passed |
| The same with `shownAs` of Las set to `forestCrossroads`, of Pustkowie to `wasteland2`, of Martwa strefa to `deadZone2` in the copy's `dist/browser/sim/data/lands.js`, one at a time | the changed test fails each time, the other 6 pass |
| The same with `wasteland2` moved to the front of `MAPS` in the copy's `maps.js` | the changed test fails, the other 6 pass |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| `prettier --check` and `eslint` on the two changed files | exit 0 |
| `.the-way` at the pinned commit | yes, 05c7b2724 |

Not run: the whole test set and the full gate, by the handoff. No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md`, D-322, opening part: D-1491 narrows it.
- `src/browser/sim/data/lands.ts`, `src/browser/view/map-landscape.ts`, `scene-passage.ts`, part of
  `run-entry.ts`, and the four test files: to compare the entries with the code.
- The diff of `foundations/` from the merge base 62b15e56e: to see which parts had a test before.

## Working copies

`.runs/review-return/c`, a copy of `dist/browser`
and of one test file; removed together with `review-return/`.

## Unread material

none

## Searches not found or unclear

none
