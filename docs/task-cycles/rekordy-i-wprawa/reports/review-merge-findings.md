# Findings of the review of the merge 2efc9e328, in the reviewer's words

### Important

**1. Three tests of the task branch fail after the merge, the test of the invariant `journey-practice` among them. Blocking.**

- `tests/sim/journey-practice.test.mjs:137` „a return pays the practice of the actions farther from the camp than the threshold, once” (`invariant: journey-practice`), fails with „precondition: the return”.
- `tests/sim/journey-practice.test.mjs:252` „the next journey takes its threshold from the record the return raised, „Restart” included”, fails with „precondition: the return”.
- `tests/sim/saved-game-records.test.mjs:172` „a journey that returned to the camp leaves „Najdalej” and saves with it”, fails with „precondition: the journey returned”.

Cause: main gave the lands attackers (D-1161), and the characters of these walks now die in a fight before they reach the camp. Main brought `nobodyAttacks(t)` in `tests/sim/journey-fixture.mjs` for its own tests of this kind (`tests/sim/journey-run.test.mjs`). The merge did not apply it to the task's tests, which main did not have.

Why it matters: the change cannot pass the full run, and the payment of a return, the next threshold and a saved returned journey are not held by any of these tests now.

Evidence: run of 18 files of `tests/sim`, 469 tests, 466 pass, 3 fail. A probe in a scratch copy of `dist/` and `tests/sim` logged an attack and `death.cause` „combat” in these walks. In the same copy, with every land's `attackers` emptied in `journey-fixture.mjs`, `journey-practice` and `saved-game-records` pass 23 of 23.

Fix: call `nobodyAttacks(t)` in these tests (and in the one of finding 2).

**2. `tests/sim/journey-practice.test.mjs:274` „one span pays as the same span minute by minute” passes without any payment. Blocking.**

The journey it builds (`THERE_AND_BACK`, threshold 2) now ends in a death from combat. So it compares one span with minute by minute over a journey that never returns and pays nothing. It has no precondition on `completion`, so it stays green.

Why it matters: a return that paid differently within one span than minute by minute would not be seen, which is the only thing the test is named for.

Evidence: the probe logged „attacked” and `combat` for the calls of this test (the walk by `toItsEnd` and the one span).

Fix: `nobodyAttacks(t)`, and assert `last.journey.completion` as a precondition.

