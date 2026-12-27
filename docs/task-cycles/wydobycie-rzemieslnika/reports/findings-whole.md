# Findings of the review of the whole change (cut from reports/review-whole-report.md, in the reviewer's words)

## Important (blocking)

### I1. A test file is not in Prettier's layout, so `npm test` fails

- **Place:** `tests/sim/kept-out-items.test.mjs:219` and `:230` (the statements `const names = …` and `const state = game([...])`).
- **Slice:** 30, commit `fef1e4df` (no review of its own).
- **Reasoning:** the invariant `prettier-source-format` (D-32) asks for Prettier's layout in every source file, and its test is part of the one command, which CI requires before the merge. The file was in layout at `51590dde`. It is the only changed ts, tsx, mjs, css or json file that is not.
- **Evidence:** `python -B scripts/test.py tests/quality/test_quality_invariants.py` gives exit 1: `FAIL: test_prettier_source_format … [warn] tests/sim/kept-out-items.test.mjs`, 7 of its 8 tests pass. `node node_modules/prettier/bin/prettier.cjs --check --no-config --no-editorconfig --ignore-path .gitignore tests/sim/kept-out-items.test.mjs` gives exit 1.
- **Fix:** the same command with `--write` for this one file.

## Minor

Within the task:

1. **No test holds that an extraction changes the stock of its own tile alone** (slice 11, `cc20add4`; `src/browser/sim/extraction.ts:143`, `tests/sim/extraction.test.mjs`). The code is right. With `tile === here && taken > 0` changed to `taken > 0`, so that one „Odłup” writes the stock of ore of the character's tile onto every tile of the map, all of `tests/sim`, `tests/view`, `tests/balance/extraction-stock.test.mjs` and `tests/balance/ore-mark.test.mjs` give the same result as without the change. The cases read the ore of the character's tile only (`oreHere`, line 116). This is the one real gap the mutation testing found, and `guidelines/testing.md`, "Mutation testing", asks the author for an assertion there: after a hit, a second tile with another number of ores, and one with none, keep their stock. I grade it Minor because no foundation entry states the rule in words. It is worth adding in the same fix as I1.
2. **D-956 can be read two ways, and on the real ladder the code's reading leaves the mage without ore** (slices Foundation entries and 25; `balance/extraction-stock.mjs:81-82`). A supplier that the mage measures too is dropped. The binding text fits that ("a supplier that is measured with that archetype alone too"). The entry's own *violates* line does not: "a map with ore left without a supplier, though its own measurement has one". On the real ladder „Zbocze — żleb” has the supplier Zbocze II, a map of the mage, and the gully lays no stone and no fiber, so by reading the code a program of the mage that takes a thing of ore would get none, and its stock would read as not complete. I did not run that on the real maps. Nothing measured today rests on it: no program of the mage names a thing of ore, and the task's acceptance speaks of trial maps, where it is met. Allowing that supplier would not be enough either, since a supplier is never fed (executor-29 measured 200 runs with no fiber). Settle the wording of the entry in the return step and carry the gap to task 13, the furnace, whose things meet it first.
3. **Comments made false by the maps of slice 29.** They say that no map of the game holds, lays or asks for ore: `tests/sim/extracted-here-data.test.mjs:3`, `tests/sim/extracted-here.test.mjs:3`, `tests/sim/extraction-discovery.test.mjs:2`, `tests/sim/extraction.test.mjs:4`, `tests/sim/program-closed-lists.test.mjs:96`, `tests/view/extraction-pick.test.mjs:2`, `tests/view/extraction-words.test.mjs:3`, `tests/view/extraction-chronicle.test.mjs:3` (this one written in slice 34, after the maps).
4. **`tests/view/end-window-lines.test.mjs:455`** says that Zbocze — żleb "stands last in the data". Other maps follow it; it is the last of those Zbocze opens (slice 31).
5. **`src/browser/sim/program.ts:165`, `:168`, `:196`** cite D-955, the whetstone, for the uses of the pickaxe and its breaking, which are in D-953 and D-954 (slice 16).

Remaining from the reviews of slices, all within the task:

6. Slice 3, M1: `tests/sim/simulation-randomness.test.mjs:632`. The comment says the test catches a generator that starts from something other than the seed. It does not.
7. Slice 5, M1: `src/browser/sim/skills.ts:160-165`. The comment of `pieceNumberBonusOf` says the caller asks only for numbers the row draws; this is untrue since a number may be fixed.
8. Slice 5, M2: `tests/sim/pieces.test.mjs:850`, `:868` and `tests/sim/saved-game-pieces.test.mjs:831` quote D-469 on the pickaxe and the whetstone over cases that use made-up tools.
9. Slice 8, M1: `src/browser/view/rule-sentence.ts:40-41`. The comment says „Wyczuj” takes a resource as „Zbierz” does; „Wyczuj” takes ore and „Zbierz” does not.
10. Slice 17, M1: the pickaxe in the hand departs from the drawing proposed to the human. The request should say so.
11. Slices 21, M1 and 22, M1: `foundations/environment_facts.md` has no facts for the titles of the new icons (ore, mining, stone-block, chisel, hammer-break), though `tests/view/icons.test.mjs:166` says titles come from such facts. For the return step.
12. Slice 23, M2 and M3: `scripts/drawing-variants.mjs` accepts a held variant with a single drawing and cuts it in half, and the label in `clip-rows.ts` falls back to an English id.

Fixed by later work: slice 2 M1; slice 8 M2; slice 13 M2; slice 17 I1, I2, M2; slice 23 M1. Slice 7 M1, slice 13 M1 and the other stale *Verification* sentences are the return step's, as the handoff says.

Outside the task: none.

