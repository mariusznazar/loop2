PASS 7a0ef11ccea605e3752cc3095be6a788a120d434

# Review of the whole change: krainy-na-mapach

Range: `41339c38bb9069d641334a831165bf981af6c45c..7a0ef11ccea605e3752cc3095be6a788a120d434`, one commit, no slices.
Blocking: 0. Minor: 1. Out of scope: 0.

## Findings

### Critical

None.

### Important

None.

### Minor

1. `tests/view/region-strips.test.mjs:8` — the header says "The expected values are written out by hand from the data of Las, Zbocze and Pustkowie".
   - Reasoning: since this change the expected values of the same file (lines 149, 162, 181-196, 220-223) also come from the data of Martwa strefa, so the sentence names three regions where the test holds four. No test turns on it; a reader looking for where the numbers come from is told one region too few.
   - Evidence: the diff of the file changes those expectations and leaves the header.
   - Slice: none.

## What was judged and holds

- The region is data alone. `deadZone` in `src/browser/sim/data/maps.ts` takes the region "Martwa strefa" and its two rungs inherit it; `REGIONS` and `REGION_PICTURES` in `map-defs.ts` name it. The view reads both everywhere, so no view module had to change. The land of a map does not change: `landOfMap` takes the kind of place before the region, and Martwa strefa's land goes by the kind `deadZone`.
- The new test in `tests/sim/land-bounds.test.mjs` catches a later map. I added to a copy of the built data one map of kind `deadZone` with the region Zbocze, and one map of Zbocze with the region Martwa strefa: the test failed and named exactly those two. Its expected words are written by hand and it requires a word for every land.
- The picture `assets/sprites/region-martwa-strefa.png` as untrusted input: only the chunks IHDR, one IDAT and IEND, right CRCs, nothing after IEND, 672 x 100, 26 colours, fully opaque. It holds pixels alone.
- The picture as a picture: cracked earth, charred trunks, no snow, violet sky, as the scene of the kind and as the version "z niebem" the human chose. The seam where it repeats differs by 26.4 a pixel (sum over the three channels) against a mean of 33.1 between neighbouring columns, and no break is seen by eye.
- Text on the picture, by D-42 judged by eye, with numbers from the author's four previews. The condition "? · po: Martwa strefa II": 5.15:1 (computer) and 5.34:1 (phone) against the median pixel behind it, 4.72:1 and 4.76:1 against the upper quartile. "✓ rozwiązana" at the top of the page: 5.61:1 and 5.14:1 against the median, 3.72:1 and 3.37:1 against the upper quartile, that is at the upper edge of the letters. All are readable by eye. At the height where labels stand the picture is darker than the three the game already has, so it makes no label harder to read than they do.
- D-271 as changed says what the change does, names what no test holds, and gives a case on each side. `README.md`, the credits test and the test of origins agree with it. None of the other decisions opened states three regions of the maps or puts Martwa strefa in Pustkowie as a rule in force.
- Sizes: product code grows by one line; the largest growth is a test file (+39 lines). No growth of concern.

## Declined to judge

- The balance short check of `deadZone`: the orchestrator runs it in CI; on this commit it was still in progress when I looked.
- The rule that every map of a land carries that land's region as a sentence of a decision: it belongs to task 7 of the plan. The test holds it already.
- `src/browser/tokens.css:377-378` ("the three regions") and `foundations/decisions.md:14857`: records of a look and of a rejected way at their time, not statements about the present.
- D-314 Rejected ("a landscape for each of the three regions"): a way weighed when there were three.

## Parts neither checked nor named

None.

## Checks the product gives this review

- Tests against the rules of `guidelines/testing.md`: done by reading. Expected values are by hand, controls stand beside the new test, and `decision:` lines name the sentences they hold.
- Mutation run by the reviewer of the whole change: not run. The change is data alone, which `testing.md` exempts.
- `guidelines/styleguide-browser-view.md`: read whole; no component, token or stylesheet changes. The strip and the top of the page were judged by eye on the previews.
- Author's walk of the changed behaviour: follows from the requirements. It leaves the open page of Martwa strefa III unseen and gives the reason; it draws from the same region data as the page that was seen.

## Checks run

| Check | Result |
|---|---|
| `git rev-parse HEAD`; `.the-way` HEAD against the gitlink | equal to the head under review; equal (`05c7b2724b8d246d007518ad38d3e955c977fef8`) |
| `python -B .the-way/task-cycle/change_file_sizes.py 41339c38b 7a0ef11cc` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings, 154 infos |
| `node --test --test-concurrency=2 tests/sim/land-bounds.test.mjs`, on a copy with the built game | 6 pass, 0 fail |
| The same file, `--test-name-pattern="names that land"`, two wrong maps appended to the copied `dist/browser/sim/data/maps.js` (`MAPS.laterMap = { ...MAPS.deadZone, region: "Zbocze" }; MAPS.laterSlope = { ...MAPS.slope, region: "Martwa strefa" };`) | fails as it should, naming `laterMap` and `laterSlope` |
| PNG structure, seam and contrast probes in Python | as given above |

The build under `dist/` was the author's; it holds the new region and the new file name.

## Checks not run

- The full `npm test` and `tests/quality`, the size rule of functions and files among them: held back by the handoff, CI runs them. When I looked, CI had no run of the workflow `tests` for this head and no pull request existed yet, so their result is open.
- The balance short check: by the handoff, in CI.
- The author's 17 test files (322 pass by the author's report): not repeated, no judgment turned on them.
- The game in a browser: not opened, the author's previews were judged instead.

Commands that ran longer than 15 minutes: none.

## Reaches beyond the dispatch

- Read the lists of CI runs and pull requests with `gh`. They show that `main` has moved to `47a900b300084106fb8af9a567b4b2f085d8f628`, past the base of this range. I did not judge the change against it.

## Working copies

- `.runs/review-whole` (the decision index, two images, the copy of `dist/browser` and one test): removed.
- One temporary text file in `reports/` with binding sentences: removed.
- `git status --short` is clean. No worktree was made.

## Unread material

Decisions of the index read whole: 14 (D-24, D-42, D-149, D-271, D-272, D-273, D-314, D-325, D-327, D-331, D-415, D-466, D-1029, D-1161).

- Bearing decisions not read whole: none known; the rest of the index was read as binding sentences or headings.
- Guidelines not read whole: `guidelines/coding-browser-module.md`, not selected, since no view module changed.

## Searches not found or unclear

- The glossary has no entry `region`; the word stands only in the "Not" line of `land`. The change does not need one.
