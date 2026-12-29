# Report of the fix of the review's findings: krotsze-testy-zapisu

**Status:** done with concerns: the times on GitHub are still estimates.

**Commits** (from 751a24f61): 57a7c176b reverts 751a24f61; 69ffc6e80 is the fix of I1, M1 and M3.

```
1	1	AGENTS.md
2	1	guidelines/testing.md
3	19	tests/sim/carried-fields-fixture.mjs
47	12	tests/sim/carried-reading.mjs
```

## Findings

- **I1, fixed.** The filter `firstHeld` is gone: every later place the reader looks at is taken out in every document. The reviewer's `death-reads-missing-generation` is detected again and names `game.team.characters.*.generation`. The true part of the finding about my first report: that saving was not named there. `guidelines/testing.md` now states what is done and what is not.
- **I2, fixed by its second way.** A revert commit takes 751a24f61 out; `AGENTS.md` equals the base (diff of 0 lines). No agent of the cycle was shown the human's own "yes", so the request reports the gap.
- **M1, fixed as measured by the reviewer.** No carrying takes out two places of one field. `one-of-two-missing` is detected and names the field. What remains: a throw at one place that the absence of *another* field, taken out in the same carrying, prevents. It is stated in the doc of `carriesWithoutEach` and in `guidelines/testing.md`, and the request should name it.
- **M2, void.** The sentence it concerns is no longer in the change. If the human adds a sentence, the finding's wording, "no full run on your own computer is needed", fits D-77.
- **M3, fixed.** Both comments say what a grouped carrying shows and what it does not.

## How the time was paid for

`withoutPlaces` cloned the whole document for each reading; it now copies only the objects that lead to the places taken out. That is safe only while the reader writes nothing to its document, so `watchedCarrying` asserts that for each full document and each frozen one. The full walk of the current version gets faster by it too.

## Breakages (`reports/breakages.mjs`, now 25)

| Breakage, version 33 | Before the change | Before this fix | After this fix |
|---|---|---|---|
| death-reads-missing-generation | detected, "breakage" | NOT detected | detected, `game.team.characters.*.generation` |
| one-of-two-missing | detected, "breakage" | NOT detected | detected, `game.team.characters.*.generation` |
| death-reads-missing-uses | NOT detected | NOT detected | NOT detected |

The third is the reviewer's own probe too; the old test does not catch it either, so it is no loss. The other 22 were run again after the fix: the same 21 are detected with the same names as in my first report, and `skipped-read-beside-38` stays undetected as before the change. Results: `breakages-before.json`, `breakages-before-review.json` (the three, base), `breakages-before-fix-review.json` (the three, before this fix), `breakages-after.json` (all, after it).

## Seconds per version, here, one at a time, the two states in turn

| Version | Before this fix | After |
|---|---|---|
| 26 | 9.2 | 12.4 |
| 27 | 9.0 | 12.3 |
| 28 | 9.0 | 12.2 |
| 29 | 9.0 | 12.0 |
| 30 | 8.8 | 11.8 |
| 31 | 8.7 | 11.9 |
| 32 | 8.8 | 11.7 |
| 33 | 8.8 | 12.3 |
| 34 | 8.7 | 11.6 |
| 35 | 8.8 | 11.8 |
| 36 | 8.8 | 11.9 |
| 37 | 8.4 | 10.0 |
| 38 | 7.6 | 10.4 |
| 39 | 8.1 | 10.4 |
| 40 | 8.8 | 10.0 |
| mean | 8.7 | 11.5 |

Before the whole change version 40 took about 69 s here alone and 78.7 s on GitHub. By that ratio I expect 11 to 14 s a version on GitHub, under the goal of 15 s with little room, and about 475 s for all `carried-*`, under 500 s. Neither is measured. With two processes here a version took 16.0 to 19.1 s. The current version's fields took 32.5 s alone (44 to 59 s before). `PARTS` is not weighed anew: the shift is some seconds a part.

## Checks

| Command | Exit |
|---|---|
| `node --test --test-concurrency=2 tests/sim/carried-*.test.mjs`: 267 pass, 0 fail, 298 s | 0 |
| `node breakages.mjs` as above | 0, results in the files |
| `npm test -- tests/quality/test_function_and_file_size.py` and `test_quality_invariants.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py`: 0 errors | 0 |
| ESLint and Prettier on the two changed test files | 0 |

Not run: the full gate, by the handoff. The first try at the seconds per version lost the numbers to my own output filter, so the measurement ran twice. No walk: a fix of findings makes none.

**Other places that state what changed:** searched `firstHeld` and `withoutPlaces` in `tests/sim`: no other use. Changed `guidelines/testing.md` (the paragraph on versions); `guidelines/coding-saved-game.md` stays true.

**Working copies:** `.runs/author/` (`old`, `prefix`, `fixed`) removed. **Unread material:** none. **Searches not found or unclear:** none.

**Choices:** two places of one field never together, over every place alone: the reviewer measured 33.8 s here for the latter, over the goal.
