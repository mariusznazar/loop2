# Blocking findings of the review of the return step, range 6a2ed802..77a273e2 (FAIL)

## Important

### 1. D-546: its new *Verification* names one unchecked part, but two more parts are held by nothing, and one of them is in the sentence this range rewrites

Place: `foundations/decisions.md:4602` and `:4607` (D-546); `tests/sim/reset-scope.test.mjs:197-224`.

The range rewrites „its program stays untouched, it is assigned to no character” and replaces the description of the tests with one unchecked part: the changes of a run that ended in a death. A reader now takes every other part as checked. Two are not:

- **„it is assigned to no character”, at a reset.** The paragraph covers a run closed by a carrying and one closed by a reset, and these are two code paths (`carried-save.ts`, `reset-scope.ts`). Only the carrying is held, by `tests/sim/carried-versions.test.mjs`. With `resetByScope` changed so that a reset of „Mapy” assigns the kept program to character 1, all 88 tests of the eight reset files pass (probe B). The author's table gives this part as held, with `carried-versions` alone.
- **„A reset with „Mapy” or „Postacie” keeps such a copy too”, for „Postacie”.** With `resetByScope` changed so that a reset of „Postacie” drops the unsaved copy, all 88 tests pass (probe A). This sentence is older than the range, but the range puts a new line `decision:` that quotes it on a test that resets only „Mapy” and „Mapy” with „Programy”. The window test that got the same line does not reset anything, and it ticks no „Postacie”.

Why it matters: a break of the second part loses the player's work on a program without a word, while the window has just promised to keep it. *Verification* exists to tell the next agent and reviewer which part no gate run checks (WAY-12, WAY-419), and here it tells them these are covered. The product code itself is right today.

Fix: in the test „the unsaved changes of a closed run's copy are kept…” of `tests/sim/reset-scope.test.mjs`, assert that `mapPrograms` and `campPrograms` do not name the kept program after a reset of „Mapy”, and add the case `only("characters")`, which must keep the copy. Naming the two parts in *Verification* is the weaker way, since both tests are a line or two.

Evidence: `reports/review-return-probe.py` and `reports/review-return-probe.log`, runs A and B, beside the unchanged run Z.

