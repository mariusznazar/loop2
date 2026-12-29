# Findings of the review of the whole change (range aa9dd939f..3aea79d59)

### Minor

1. **`tests/sim/judging-whole-take.test.mjs:146-161`: the new judging test can lose its power without a sign.** (within the task, point 5.4)
   - What: the test asserts only that two judgings are equal (one flint in the chest, no flint in the chest). It has no precondition that these runs notice an extra flint. The two neighbouring cases of the file that compare runs both carry one (`assert.notDeepEqual(…, "precondition")`).
   - Why it matters: the equality catches `count - moved` broken into `count + moved` only while the character reaches the lighting with the third flint. Once a change of the game's data or of the lighting rules stops that, the test stays green on broken code. The author's report says its first version was in exactly that state.
   - Evidence: on a copy of the built game with `count + moved` in `judging.js`, the test fails as it should. With the take list of the test changed from `entry("stick", 10)` to `entry("stick", 1)` and the same broken code, all 5 tests of the file pass.
   - A repair: one more judging with three flints on the list, asserted different from the one with two, marked "precondition".
