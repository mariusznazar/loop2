PASS cc74f136a7695672660abf8d5d401695d6e35b2c

Review of the fix `git diff ff1822fa3 cc74f136a` (5 commits, 13 files, +250/-279), which answers the nine Minor findings of the review of the whole change. All nine are fixed; no new finding.

## The findings of the findings file

1. **Fixed.** The *Rationale* of D-959 has the sentence "Accepted with it too: …", which names the map, the branch, the maker and about 50 against about 49 of 100. The figures agree with my measurements. The binding sentences are unchanged.
2. **Fixed.** The *Verification* of D-959 names what stays unchecked, and I compared it with the tests: the iron pickaxe with „Bogata żyła” against no sharpening is held on the three older maps; both pickaxes without a branch of „Wydobycie” on „Zbocze — długi stok”. The *Verification* of D-995 leaves only the numbers of the data unchecked. The pair of examples taken away belonged to a part that `tests/sim/furnace-tree.test.mjs:50` holds, „Wytrzymałe narzędzia” (`sturdyTools`) included, so no part lost its check (WAY-419).
3. **Fixed.** Two tests in `tests/sim/furnace-long-slope.test.mjs`, 60 named seeds, hold the comparison with no sharpening, with new pickaxes in as many places of the backpack, and with the program of the first furnace map.
   - The replacement of the sword's number finds all three goals of that program, so its 0 of 60 does not come from a pattern that missed.
   - Nor does it come from the single rope: with two ropes it also solves 0 of 60, with either pickaxe.
   - The comparison with new pickaxes is with one program that remakes them; a better one is not ruled out. The author's report says so.
4. **Fixed.** The sentence is gone from the comment of `SAVED_GAME_VERSION`. The code of the trust boundary is unchanged.
5. **Fixed.** `src/browser/sim/extraction.ts`, comment of `toolInHand`.
6. **Fixed, in another way than I proposed, and the way holds.** `KnownKeys` in `src/browser/sim/data/items.ts` checks the spread rows. On a copy of the source outside the tracked files, an unknown key in each of four places gave one TS1360 and exit 1: at the top of a row, in `clothing`, in an element of `recipe.uses`, and in `drawn.insulation`. The untouched copy gave none. The reason against the import (each file would use the other's definitions) is sound. The error stands at the spread and not at the misspelled row, a small cost of this way.
7. **Fixed.** `tests/sim/furnace-fixture.mjs` holds the set-up for the four files; practice, gear, branches and solved maps of each are as before. In `furnace-program.test.mjs` the gear is now set and not put on through the game, which is not what that test holds.
8. **Fixed.** The description names the iron pickaxe, and the number is right (`wear: 20` in both rows). A search for the old text over the repository finds no other place.
9. **Fixed.** I repeated the break for the tests of slice 18 and of finding 3: with `wear: 1` for both pickaxes in the built data, 7 of the 9 cases of `iron-pickaxe-ore.test.mjs` and all 4 tests of `furnace-long-slope.test.mjs` failed on their assertions. The break for `scene-prop-changes.test.mjs` I took from the author's report and did not repeat.

## New findings in the fix

none

What I looked at besides: the reference programs exported before the fix are equal, by value, to those after it, so the rebuilt `longSlopeSwords` changes no measurement; `slopeLongNewPickaxes` is the only new export.

## Declined to judge

none

## Checks run

| Check | Exit | Result |
|---|---|---|
| `git rev-parse HEAD`; `git status --short` | 0 | cc74f136a; clean |
| `npm run typecheck`; `npm run build` | 0; 0 | |
| `node --test --test-concurrency=2` on the 13 files the fix report names, through heavy.py | 0 | 314 pass, 0 fail, 2 min 15 s |
| `tests/sim/iron-pickaxe-ore` and `furnace-long-slope` on built data broken on purpose | - | 11 fail, 2 pass, as finding 9 gives; built anew after |
| type check of a copy with an unknown key, four places | 1 each | one error each; 0 on the untouched copy |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |
| `python -B scripts/test.py tests/quality/test_function_and_file_size.py` | 0 | 2 pass |
| `npx prettier --check`, `npx eslint` on the changed code and test files | 0; 0 | |

**Not run:** the full gate and the rest of `tests/quality` (CI on the request is the final gate), and mutation testing again, since the fix changes no behaviour of the simulation: only a type, comments and one text.

No command ran longer than 15 minutes; the two new tests of finding 3 take about 48 s each.

## Reaches beyond the dispatch

none

## Working copies

`.runs/review-fix/` (probes and a copy of the source): removed. No command of mine is left queued or running.

**Unread material:** none

**Searches not found or unclear:** none
