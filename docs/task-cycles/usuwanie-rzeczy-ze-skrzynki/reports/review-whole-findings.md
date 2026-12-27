# Findings of the review of the whole change (reviewer's words), range 3ee3e2ce..5bbcecf1

### Important (blocking)

**1. The new simulation test file is not in the StrykerJS configuration, so a required test fails.**
- Place: `stryker.config.json`, list `tap.testFiles` (not changed by the range); new file `tests/sim/chest-discard.test.mjs`.
- Reason: the invariant `mutation-test-selection` says the configuration lists every `tests/sim/*.test.mjs` file except `rules.test.mjs`. The change adds such a file and leaves the list as it was.
- Why it matters: this test is part of `npm test`, so CI on the pull request will be red. Mutation testing with the committed configuration would also run without the only tests of the new functions.
- Evidence: `python -B tests/quality/test_mutation_test_selection.py` exits 1 with "Items in the second set but not the first: 'tests/sim/chest-discard.test.mjs'". The author's report lists the other quality tests as not run.
- Fix: add `"tests/sim/chest-discard.test.mjs"` to the list.

**2. Keyboard focus falls to the page when the chest changes by itself while focus stands in the new controls.**
- Place: `src/browser/view/chest-grid.tsx`, the two `useLayoutEffect` blocks (lines 155–181): `focused` remembers only an element inside the grid of tiles, and `discardedFrom` is set only by a throwing out.
- What the player sees: an earning loop takes the last stick while the player types a number, or takes the club while the question „Ta sztuka przepadnie na zawsze.” stands with focus on „Wróć”. The details close and focus is on the page's body, so a keyboard player starts the screen from the top.
- Reason: this breaks the styleguide rule "Focus does not fall to the page" and its line for Siedziba, „Gdy kafla, który otworzył szczegóły, już nie ma, fokus bierze zakładka „Skrzynka””. Before the change only „✕” in the details could hold focus. Now the number field, „Wszystkie”, „Wyrzuć” and „Wróć” hold it in ordinary use, and the question puts focus there by itself.
- Evidence: `reports/review-whole-focus-probe.test.mjs`, two cases, both fail with `expected "BUTTON", got "BODY"`. To repeat: put the file in a directory two levels below the worktree's root (it stood in `.runs/review-whole/`), with `dist/` built, and run `node --test .runs/review-whole/focus-probe.test.mjs`. This is jsdom evidence; I did not repeat it in a real browser.
- Fix: also send focus to the tab where the closed details held it and their tile is gone, with a test for both cases.

### Minor

**3. No test holds the case of one piece, which is the field's default.**
- Place: `tests/sim/chest-discard.test.mjs`; guards in `src/browser/sim/chest-discard.ts` lines 34–35.
- Reason: with `count < 1` changed to `count <= 1`, or `held < 1` to `held <= 1`, every test passes. „Wyrzuć 1”, the button as the details open, would then do nothing, and the last piece of an item could not be thrown out. The test "things leave the chest while a manual map run goes on" calls `discardCounted(state, "stick", 1)`, but asserts nothing about the sticks after it.
- Evidence: both mutants survive in StrykerJS, and both survive `tests/view/chest-discard.test.mjs` with `tests/view/headquarters-screen.test.mjs` too (77 pass each time). The code itself is correct.
- Fix: in that test assert the number of sticks left, and add a case of a chest that holds one piece.

**4. A comment now stands over the wrong test.**
- Place: `tests/view/shared-controls.test.mjs`, lines 3284–3288.
- Reason: the new test was put between the existing comment "Breaks: a field that clamps to its own range…" and the test it describes ("a number field commits what the rule the screen gives it reads…"). The new test carries two "Breaks" comments, one of them not its own, and the old test has none.
- Fix: move the first comment back over its test.

**5. The rebuilt functions of the gear have no measurement, which a skill of the product asks for.**
- Place: `src/browser/sim/gear.ts`, `placeOfPiece` and `putOnPiece`, rebuilt on the new `placeOfEqualPiece` and `withoutCounted`; both are used by the balance instrument.
- Reason: `.claude/skills/loop2-balance/SKILL.md`, "Changes that need a measurement before the merge", says that a rebuilt function of the simulation shows by a full `progression` before and after that it changes no play. The task says the change needs no `progression` measurement, and the author's report does not name the conflict.
- Why only Minor: by reading, old and new are equivalent. The old code compared `listed.kind === item` and `samePiece`; the new one compares `chosen.piece.kind === item` and `samePiece`, which itself requires equal kinds. All 3007 tests of `tests/sim` pass. No play is shown to change.
- What is needed: one sentence in the request for the merge saying that the measurement was left out and why. I did not run one.

