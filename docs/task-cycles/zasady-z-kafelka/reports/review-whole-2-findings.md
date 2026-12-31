# Findings for the fix — review of the whole change after its completed reading (FAIL 68c9f7d20)

The blocking finding, in the reviewer's words. The three Minor findings were fixed in 74547aedb; finding 4 is outside the task's scope.

### Important

1. **D-58 and D-120 do not say that nothing checks the step onto another tile.** Within the task; blocking on this head.
   - Place: `foundations/decisions.md`, *Verification* of D-120 (`none`) and of D-58 (names the furnace alone).
   - What is wrong: the change writes "On a journey the body is cooled by the temperature of the tile on which the character stands" and "On a journey the skills of the land in which the character stands are suppressed". The tests in `tests/sim/surroundings.test.mjs` hold what one given tile answers. No invariant and no test holds that a run going on follows the character to the next tile, and neither entry says so.
   - Why it matters: *Questions to settle*, question 3, rightly puts that test in plan task 2, but until then a reader of D-120 takes the whole sentence as checked. WAY-419 grades a part with no invariant, no test and no such mention as Important. A mention in *Verification* is enough; no test is due now.
   - Evidence: the probe below. With the recompute by place taken out of `passMinutes`, 31 of 40 spells started where they are suppressed, against the sentence of D-120. The mutants at that recompute (`game.ts:796`) and at its like in `fault-marks.ts` survived the tests. The only test that stands a character on a tile of a journey is `surroundings.test.mjs`, and it steps nowhere.
   - My earlier error: I had listed this gap under *Declined to judge* as deferred by the task, and wrote `none` under *Parts neither checked nor named*.

## Fix

Commit 73dd123c6, made by the return step before this finding was raised (reports/author-return-report.md); range 74547aedb..73dd123c6.
