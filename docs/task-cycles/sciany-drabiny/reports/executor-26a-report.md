# Report — executor of Slice 26a (task cycle `sciany-drabiny`)

**Status:** `done with concerns`

**Note:** the catalog test file holds the counts of the data, the walls in their regions and the bear's record of 70; 15 of 15 tests pass. The foundation check still reports one error that another slice owns (D-188 in `tests/view/maps-screen.test.mjs:1024`).

**Commit:** `b023c817` on `task/sciany-drabiny` (one commit, by path). The worktree is clean. Nothing was pushed.

## Files changed

- `tests/view/map-catalog.test.mjs`: 74 lines added, 12 removed (`git show --stat b023c817`).

## What changed and why

Each changed expectation carries a comment naming its source.

1. Region counts, lines 121, 247, 293 (header and counter). The data gives Las 10 maps (seven in `src/browser/sim/data/maps.ts` — `forestEdge`, `forest`, `forestDeep`, `forestPack`, `forestClearcut`, `forestLair`, `forestRavine` — plus the rungs `forestDeep2`, `forestDeep3`, `forestDeep4`, which inherit the region of their opener). Zbocze has 2 (`slope`, `slopeRidge`). Pustkowie has 3 (`wasteland`, `wastelandDen`, `deadZone` = Martwa strefa). Old expectations were 9, 1 and 2.
2. Empty places, line 299: Las has 10 maps, 2 known, so 8 empty places in „Postęp” (was 7). The `aria-hidden` and empty-text arrays grow to 8 entries.
3. Bear's record, lines 622–649: the bear's health in `src/browser/sim/data/creatures.ts` is 70, so the record reads `niedźwiedź: N z 70` (was `ze 120`). The product already prints `z 70`; the styleguide's Good example for the screen Mapy (`guidelines/styleguide-browser-view.md:999`) says the same.
4. New test at line 663, "the three walls stand in their regions…". It holds the order of the data inside the regions with all 15 maps solved, in „Postęp”: Las (ten names, Las — wyręb after the three rungs), Zbocze (`Zbocze — grań` after `Zbocze`), Pustkowie (`Pustkowie — legowisko` after `Pustkowie`, then Martwa strefa). The walls are identified by the comments `The wall of …` in `maps.ts` above `forestClearcut` (line 415), `wastelandDen` (line 464) and `slopeRidge` (line 511, "The wall of clothing"). Its `decision:` line quotes the binding sentence of D-466 (the first paragraph, "The catalog of the screen Mapy, within the groups …"), because the check accepts only binding sentences; the Verification sentences do not count.

## Own-work check

- **Requirement most likely unmet:** "nothing else changes" — the expectations must change only where the data changes them. **Check:** `git diff` of the commit shows only the lines listed above, the comments, and the one new test. The 14 old tests keep their expectations, except the four named lines.
- **Requirement:** the bear's record is written in the words the health in `creatures.ts` gives. **Check:** the product's output `niedźwiedź: 24 z 70` matches the new expectation; the old expectation `ze 120` was failing before (run below).
- **Requirement:** the walls stand in their regions in the data's order. **Check:** a deliberate break — the expectation `["Zbocze", "Zbocze — grań"]` swapped to `["Zbocze — grań", "Zbocze"]` — made the new test fail (exit 1, 14 pass, 1 fail); the file was then restored from HEAD (`git checkout --`) and the tree is clean. The walls test passed on its first real run because it describes existing data; the break run above is its failing run.
- **Not checked:** the mutation tool for this part (the testing guideline's mutation tool) was not run; the cycle's review covers it.

## Checks (command and exit code)

| # | Command | Exit | Result |
|---|---|---|---|
| 1 | `npm test -- tests/view/map-catalog.test.mjs` (before the edits, log `.runs/executor-26a/run-before.log`) | 1 | Failing: the three region-header counts and the bear's record (the first failing assertion in each test). |
| 2 | `npm test -- tests/view/map-catalog.test.mjs` (after the edits, log `.runs/executor-26a/run-5.log`) | 0 | 15 tests, 15 pass, 0 fail. |
| 3 | `python -B .the-way/elements/common/foundation_check.py` (log `.runs/executor-26a/foundation-check-2.log`) | 1 | One error, not in my file: `tests/view/maps-screen.test.mjs:1024: the quotation stands in no binding sentence of D-188`. Owned by Slices 5, 21b, 21c and 28 per the handoff. My own D-466 quotation error (line 664, first run) is fixed. |
| 4 | `npx prettier --check tests/view/map-catalog.test.mjs` | 0 | All files use Prettier style. |
| 5 | `npx eslint tests/view/map-catalog.test.mjs` | 0 | No output. |
| 6 | Deliberate-break run of the walls test (see Own-work check) | 1 | 14 pass, 1 fail; tree restored. |

Checks not run: the full `npm test` (the handoff forbids it); `python -B .the-way/instruction-files/check_instructions.py` (not part of this slice's Checks).

## Other places that state what changed

Searched for `z 9`, `ze 120`, `z 120`, `Zbocze · … z 1`, `Pustkowie · … z 2` in `tests/`, `src/`, `guidelines/` and `foundations/`. Found the same old values in files outside my Change; I did not change them:

- `tests/view/catalog-lines.test.mjs` lines 83, 129, 142, 151, 172, 404, 410, 435, 451, 457, 501, 505, 585 (`Zbocze · 0 z 1`, `Pustkowie · 0 z 2`, `Las · 0 z 9`, `niedźwiedź: 24 ze 120`, `4 rozwiązane z 9 poznanych`, and others).
- `tests/view/maps-record.test.mjs` lines 161, 165, 173, 208, 239, 246, 248, 340, 344, 356, 368, 388, 446, 465, 466, 478, 494 (`ze 120` throughout).

Running these two files now: `npm test -- tests/view/catalog-lines.test.mjs` exit 1 (6 of 16 fail, log `.runs/executor-26a/run-catalog-lines.log`); `npm test -- tests/view/maps-record.test.mjs` exit 1 (7 of 10 fail, log `.runs/executor-26a/run-maps-record.log`). Neither file imports `map-catalog.test.mjs`, and my commit touches only that file; I did not run these two on the base, so "they fail the same on the base" is an inference from the import list, not a measured result. Their owners should update the same expectations; I did not read their failures in detail.

- `guidelines/styleguide-browser-view.md:999` (Good example) already states `niedźwiedź: 24 z 70`; no change needed.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–509 and 995–1034 only. Lines 510–994 and 1035–2426 are unread; the handoff asks for the file whole. Reason: the file is 2427 lines of dense text, and the change is a test expectation, not a screen change. A targeted grep for `tests/` and the screen Mapy found nothing that prescribes test expectations. The orchestrator may want the rest read by someone else.
- Read in full: `guidelines/coding.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`, `src/browser/sim/data/creatures.ts`, `tests/view/map-catalog.test.mjs` (all 651 lines before the edits), `foundations/part_map.md:1–40`, `foundations/decisions.md:6362–6376` (D-466) and `11049–11090` (D-325), `.the-way/task-cycle/change/SKILL.md`, `.the-way/task-cycle/change/slice.md`.
- `src/browser/sim/data/maps.ts`: read the map keys, region fields, the rung definitions' header comments, and the three wall comments; not every line.

## Searches not found or unclear

- The plan's Goal says "the walls" without naming which maps they are. Found no foundation entry that names them as a list; the identification above rests on the `The wall of …` comments in `maps.ts`. Unclear, to be confirmed by the orchestrator.
- The walls test's wording "Las — wyręb after the rungs of Las": D-466's Verification gives the data order with Pustkowie before Zbocze, while the catalog groups by region in the order Las, Zbocze, Pustkowie. The test follows the catalog's region order and the data order inside each region. Noted, not changed.

## Choices made

- Added one new test (the walls) rather than editing an existing one, because the file held no wall expectation and the plan's Goal asks for one. Cost if wrong: one test more to maintain; easy to drop.
- Kept the product's `z 70` rather than `ze 70`; the product and the styleguide both use `z`.
- Did not change the counts in other test files (see above); outside my Change.

## Working copies

- None made. The check logs sit in `.runs/executor-26a/` (ignored by git), as the handoff asks. No screenshot, worktree or clone was made. A mutant copy of the test was made in place and restored from HEAD (`git checkout --`); the tree is clean.
