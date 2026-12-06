# Executor report — Slice 19, tests of the tile „Plecy” on the screen Postać

**Status:** done
**Note:** tests written first; the file fails for the missing ninth tile „Plecy” (7 of 15 fail, 8 pass as before); Slice 20 makes it pass.
**Commit:** `5c2596b7` on `task/sciany-drabiny` (base `6826528b`). No push.
**Check result:** `npm test -- tests/view/character-gear.test.mjs` exit 1 (7 failing, expected for the tile „Plecy”); `foundation_check.py` exit 1 with 5 errors, none in this file (D-188 quotations in other slices' files, see below).
**Worktree:** clean after the commit.

## Files changed

- `tests/view/character-gear.test.mjs`: +152 / −18, one commit.

## Choices made

- The ninth slot is `back` (already in `GEAR_SLOTS` of `src/browser/sim/data/gear.ts`, name „Plecy”). The hand-built `NOTHING` gear now holds `back: null`; `clubInHand` and the other gears spread it, so every hand-built gear holds the ninth slot.
- The worn item is `hideCarrier` (name „nosidło ze skóry”, icon `knapsack`, from `src/browser/sim/data/items.ts`). It is a counted item, so the chest holds it as a count (`team.chest.pieces`).
- Four new tests, placed after the first test, before the icon test:
  1. The tile „Plecy” on the right under „Druga ręka”: empty with the pale name; worn with the icon `knapsack`, the reader's name „Plecy: nosidło ze skóry”, no text.
  2. A counted item on „Plecy” gives no line of wear; beside a club in the hand the club keeps its one line.
  3. The pick of „Plecy”: empty shows heading „Plecy: nic”, only the chest's fitting item „2 × nosidło ze skóry” (the stick in the chest stays out), and no „Zdejmij”; worn shows the same cell plus „Zdejmij” with no icon.
  4. The first test now expects nine tiles in order (left 3, right 3 with „Plecy” third, pockets 3).
- Index shifts in the touch test: pockets are now 6, 7, 8; `NONE` has nine entries.
- Explicit precondition assertions on the `right[2]` tile were added to the pick test, the no-line test and the „Plecy” tile test, so that they fail on a readable assertion, not inside the `press` helper.
- Header comment: "eight" changed to "nine", the decision list gained D-456, and the sentence "The pick under a chosen tile is the next slice's." was replaced because the pick cells already exist and the new tests read them.
- Decision lines quoted exactly from `foundations/decisions.md`: D-456 (two sentences), D-461 (first sentence), D-467 (the sentence already used by the file). Rejected: quoting D-467 from the new "no line" test with a different sentence, since the existing one is exact.
- Prettier reflowed one of my lines (`withChest(...)` call) before the commit.

## Own-work check (section 3)

Requirement that my work most likely misses: a test that passes on today's code is no failing check. The line test of „Plecy” (no line of wear) passes on the base except for its precondition, which I added so that it fails now. The pick test's cell structure is modelled on `tests/view/character-gear-pick.test.mjs` and `src/browser/view/character-gear.tsx`; it cannot be shown passing until Slice 20 exists.

Check run: `npm test -- tests/view/character-gear.test.mjs`. Result: 15 tests, 8 pass, 7 fail. Each failure is an assertion on the missing „Plecy” tile or on a count of nine:
- test 1 (nine tiles): `expected ["Ręka główna","Druga ręka","Plecy"], got ["Ręka główna","Druga ręka"]`
- the „Plecy” tile test: same
- the no-line test: precondition `expected "Plecy: nosidło ze skóry", got undefined`
- the pick test: precondition `expected "Plecy", got undefined`
- the icon test and the „beside another character” test: the list of tiles and `expected 9, got 8`
- the touch test: `expected ["false" ×9]`, got eight

Mutation check in my head: an empty „Plecy” showing a count or „Zdejmij”, a line of wear for the counted item, a worn tile named without the item, the stick offered at „Plecy”, and a tile order with „Plecy” under the pockets — each is caught by an assertion above. No mutation tool is adopted for browser-view in the testing guidelines; none was run.

## Checks

| Command | Exit | Note |
|---|---|---|
| `npm test -- tests/view/character-gear.test.mjs` (run 1, before preconditions) | 1 | 7 fail, pick test failed inside the `press` helper; log `.runs/executor-19/character-gear-run1.log` |
| `npm test -- tests/view/character-gear.test.mjs` (run 2, before Prettier) | 1 | 8 pass, 7 fail; log `.runs/executor-19/character-gear-run2.log` |
| `npm test -- tests/view/character-gear.test.mjs` (run 3, final, committed file) | 1 | 8 pass, 7 fail; log `.runs/executor-19/character-gear-run3-final.log` |
| `npx prettier --check tests/view/character-gear.test.mjs` | 0 | after one reflow; base file was clean |
| `npx eslint tests/view/character-gear.test.mjs` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 5 errors, all `the quotation stands in no binding sentence of D-188`: `tests/view/end-window.test.mjs:634`, `tests/view/maps-screen.test.mjs:976`, `tests/view/run-header.test.mjs:383`, `tests/view/trip.test.mjs:157` and `:158`. None in `character-gear.test.mjs`. They match the handoff's "D-188 to Slices 5, 21b, 21c and 28", except that the handoff's note on `trip-transfer` says a listed line is no error, and I did not check whether `trip.test.mjs:157-158` is that line. Log `.runs/executor-19/foundation-check.log`. |

Not run: the full `npm test` (forbidden by the handoff); `python -B .the-way/instruction-files/check_instructions.py` (not in the slice's checks).

Long checks: none; the focused run took about 3 seconds.

## Other places that state what changed

- `src/browser/view/character-gear.tsx:4`: the module header says "the tiles of the eight slots of its gear". It belongs to Slice 20 (the view), outside this slice's Change, and I did not change it. It becomes wrong when Slice 20 adds „Plecy”.
- `tests/sim/saved-game.test.mjs:1049`, `:1523`, `:2066`, `:2690`: they mention "eight slots" for the gear of versions 11–18 and the current gear with „Plecy” as the ninth; these are the records of earlier versions and were not touched.
- `tests/view/character-gear-pick.test.mjs`: not changed, not read beyond the cell helper (lines 78–92).

## Unread material

- `guidelines/styleguide-browser-view.md`: read in part only. Read: lines 1–509 (roles, rules through "Every value with its source") and lines 1228–1400 (the rule "The screen Postać", read whole). Unread: lines 510–1227 and 1401–2427. The handoff asks for the whole file; the rest is 1900 lines, and I did not read it because of context. The orchestrator should decide whether a reader reads it.
- `.runs/task-cycles/sciany-drabiny/task.md:29`: not opened; the passage was taken from the handoff, which copies it word for word.
- `foundations/decisions.md`: read the named ranges D-461 (13753–13767), D-454 (13634–13652), D-456 (13670–13690); D-467 read by grep only (its first sentence), in the form the existing test uses.
- `foundations/invariants.md:1198-1207` and `foundations/part_map.md:3-33`: read as named.
- `guidelines/coding.md` and `guidelines/testing.md`: read whole (testing in four parts).

## Searches not found or unclear

- The icon of „Plecy” in `assets/icons/`: none searched for, because the item's icon is `knapsack` (found: `assets/icons/knapsack.svg`).
- Whether the pick's cell structure after Slice 20 matches my expected cells: unverifiable until Slice 20 exists.
- Whether `foundation_check` `trip.test.mjs:157-158` is the handoff's `trip-transfer` line: not determined.

## Reaches beyond the dispatch

- `src/browser/sim/data/gear.ts` (the slot list, to confirm `back` and its name), `src/browser/sim/data/items.ts` (the item `hideCarrier`, icon `knapsack`), `src/browser/sim/types.ts` (the chest type `{ pieces }`), `src/browser/view/character-gear.tsx` (the pick cells and `slotLine`), `tests/view/character-gear-pick.test.mjs` (lines 78–92, the cell helper), and `foundations/decisions.md:13798` (D-467, one line by grep). Reason: the test's expected strings, cell structure and the chest shape.

## Working copies

- `.runs/executor-19/`: the run logs listed above and the foundation and eslint logs. These are check outputs kept for the report, not working copies; they stay under the ignored `.runs/`.
- Two scratch copies (base test file and pre-Prettier copy) were made in `.runs/executor-19/` and removed before the commit and before this report.
- No worktree or clone was made.

## Process notes

- Commit author was the repo's configured identity (`mariusznn@gmail.com`), per the repository's git rules for the `mariusznazar` remote.
- The commit message is in English, with the Polish names of the decisions as they appear in the product's text.
