# Findings of the review of Slice 13 (the reviewer's words; blocking only)


### Important

1. **Three tests of `tests/sim/spells-data.test.mjs` fail** (within the task; not introduced by this range).
   - Place: `tests/sim/spells-data.test.mjs`, the tests starting at lines 156 ("the group Czary is the sixth ..."), 173 ("the combat spells stand in Żywność i walka ...") and 194 ("the seven spell trees after „Płomyk” ...").
   - What is wrong: they still expect the state before this task. Czary expects `wrap, sense, renew`, the data holds `summon` and `greatRenewal` too. Żywność i walka lacks `throwWeapon` and `kickPaw`. The thresholds of the Wyczucie tree lack 500 and 710, those of the Odnowa tree 220 and 325. The third test also asserts `SKILLS.renewSpell.grownBy` as `[renew]` further down (lines near 225); compare it with D-773 ("one finished „Wielka odnowa” gives one practice") when updating, since the first failing assertion hides the later ones.
   - Why it matters: the task cannot be merged with a red gate, and the slice's Checks list this file. The new expectations are settled by the second paragraph of D-290 and by D-770/D-772/D-773 and D-495, so the data is right and the tests are stale.
   - Evidence: the focused run below, 70 tests, 67 pass, 3 fail; output in `reports/review-13-failing-tests.log`. The slice changes only `icon`, `iconTitle` and comments in `actions.ts`, and only adds one test to this file, so it cannot cause these failures. I did not run the base myself; the executor reports the same three failing there.
   - Contradiction: no

### Minor

None.

