# Fix of the findings of the review of the merge 2efc9e328

**Status:** done

**Commit:** `4cddc5c7f` test: :white_check_mark: keep attackers off the walks that have to reach the camp (not pushed)

**Files:** `tests/sim/journey-practice.test.mjs` (+8 / -3), `tests/sim/saved-game-records.test.mjs` (+3 / -1). No product code changed.

**Cause of the changed tests (data side):** the lands attack on a journey since the merge of main, so the characters of these walks die before they reach the camp.

## Findings

1. **Fixed.** `nobodyAttacks(t)` is called in the three tests: "a return pays the practice ...", "the next journey takes its threshold ..." and, in `saved-game-records`, "a journey that returned to the camp ...". Check: the three failed with their "precondition: the return" / "precondition: the journey returned" before the change and pass after it.
2. **Fixed.** "one span pays as the same span minute by minute" calls `nobodyAttacks(t)` and asserts `last.journey.completion` as a precondition. Check: with the `nobodyAttacks(t)` line removed from that test for a moment, it fails with "precondition: the return"; restored.

## Checks

- `npm run build` - exit 0.
- `node --test --test-concurrency=2 tests/sim/journey-practice.test.mjs tests/sim/saved-game-records.test.mjs`
  - before the change: exit 1, the three tests of finding 1 failed;
  - after the change: exit 0, 23 of 23 pass;
  - after the rebuild that removed the temporary break below: exit 0, 23 of 23 pass.
- Invariant `journey-practice` seen failing: in the built `dist/browser/sim/journey-records.js` the return was made to pay no practice (`skills: held.skills`), then `node --test --test-concurrency=2 tests/sim/journey-practice.test.mjs` - exit 1, "a return pays the practice ..." fails on the practice compared (9 of 10 pass). `npm run build` restored the file.
- The same file with `nobodyAttacks(t)` removed from the one-span test - exit 1, that test alone fails; restored with `git checkout --`.
- `npx prettier --write` on both files - unchanged. `npx eslint` on both files - exit 0.
- `npx eslint -c tests/quality/eslint-size-rules.mjs <files>` - exit 2, my wrong invocation (that file is a script, not a config to pass to `-c`). The size run was not repeated; after the change the two files have about 345 and 280 lines, well under the file threshold of 800.
- Not run: the full set and the directories `tests/sim`, `tests/view` (the handoff rules them out). The foundation check: no `decision:` or `invariant:` line and no quoted sentence changed.
- Free memory before the runs: 9.3 GB.

**Own-work check:** requirement - the journey that has to return does return in every changed test, so that nothing passes over a journey that paid nothing. Checked by the precondition of each and by the two temporary breaks above.

**Probe:** a temporary script showed that the walks of the programs that never turn back (`AWAY`, wandering alone) now end in a death from combat at minutes 195 and 199. The tests of those two files that use them and that the findings do not name still meet their preconditions: a death is what they expect, and the walks cut at minute 60 are still going.

**Working copies:** `.runs/fix-merge/` held the probe script; removed.

**Other places that state what changed:** none - the change alters no count, name, list or path that a file states.

**Defects left uncorrected:** none

**Reaches beyond the dispatch:** `guidelines/coding.md` and `guidelines/testing.md` (AGENTS.md asks for them before changing tests); `tests/sim/journey-fixture.mjs` (the helper the findings name).

**Unread material:** none

**Searches not found or unclear:** none
