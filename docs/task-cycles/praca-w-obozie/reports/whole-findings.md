# Findings of the review of the whole change (range 0fb06f6e..cc456451)

## Findings

### Critical

None.

### Important (blocking)

**1. The gate is red: a simulation file outside the data names the item `flint`.**

- **Place:** `src/browser/sim/camp-pick.ts:159-165`, the local `const flint = action.kind === "flintCampfire";` and its two uses.
- **Slice and commit:** slice 5, 8e4bfdea.
- **Reasoning:** the invariant `content-identifiers` (D-18) lets no TypeScript file of `src/browser/` outside the data name content. Its test scans whole words of the code, so the name of a local variable counts. The file breaks the invariant's check, and CI, which a merge requires, stops on it.
- **Evidence:** `node --test tests/sim/content-identifiers.test.mjs` at the head: exit 1, 5 of 6 pass, message `src/browser/sim/camp-pick.ts names the item flint by its identifier "flint"`. At the base 0fb06f6e the same file passes 6 of 6. No behaviour of the game is wrong; another name of the variable is enough.
- **What it hides:** Stryker's initial run fails on the same test, so Stryker can judge no mutant of this change until it is fixed.

### Minor

2. **The reader's check of a character key in canonical form has no test.** `carriedCamp`, `src/browser/sim/carried-save.ts:722`, `String(id) !== key`. The mutant to `false` survives `saved-game-camp.test.mjs`. With it, a key such as "01" in a damaged document would write over the entry of character 1. Slice 2's review already named it. Slice 2.
3. **Carrying an unreadable save loses the satiety and nature energy of a completed manual run that waits for „Zakończ”.** The character comes to the camp with the values it set out with, while closing the same run by a reset of the maps gives it the run's (`reset-scope.ts:136-139`). Probe: 12 carried where the run held 79.4. Players meet it at the next raise of the save version if a run waits then. Spans slices 2 and the reset's slice.
4. **`src/browser/sim/data/camp.ts` has no row in the table of `guidelines/coding-content-data.md`,** the only data file without one. Slice 1 (6da5d8e1).
5. **`byItem` in `src/browser/sim/saved-game.ts` repeats the loop in `chest`** (lines 447-453), which could call it. Slice 2.
6. **A comment stands over the wrong thing in `tests/view/page-saved-game.test.mjs`.** The new helper `caughtUp` was put between the comment on the click on „Pokaż podpowiedzi od nowa” and the test it describes.
7. **The `decision: D-22` line in `tests/sim/saved-game-camp.test.mjs` quotes more than its case holds:** the case does not show that no draw of a map run moved. `simulation-randomness.test.mjs` holds that.
8. **Under the notice „Przeliczam zdarzenia” the page can still be scrolled by the wheel or a finger.** `src/browser/view/catching-up.tsx` stops focus and scrolling keys only. Found by reading; not tried in a browser.
9. **The camp tests each repeat the same small helpers** (`frozen`, `flint`, `store`, `entry`, `game`).
10. **Two comments of `src/browser/sim/types.ts` (lines 98 and 100) still speak of the flint of the backpack alone,** though at the camp the flint of the chest serves too.
11. **D-250 names only the earning loops as going on through a pause;** the camp now does too. Incomplete, not false.

Outside the task: none.

