PASS e7e1809acda48940bfde903039b187caeb05107c

# Review of the fix — nowe-mapy-maga

Range `fa0839a37d1b5df0e0a09bda1d18fe6391765ad3..e7e1809acda48940bfde903039b187caeb05107c`; HEAD confirmed. The author contests no finding.

## The findings of the review of the whole change

- **I1 — fixed.** *Verification* of D-1340 (`foundations/decisions.md`) names the part about a journey as held by no invariant and no test, with an example that complies and one that violates. The sentence itself is unchanged. The two `decision: D-1340` lines in `tests/sim/land-bounds.test.mjs` now quote only what each test holds; the first ends at "which neither its land", which my mutation in the first review showed to be held.
- **M1 — fixed.** Both copies of the skill `loop2-scene-art` are the same, name `slope12`, the pair `dusk` with `blizzard` and `map-rows-mage.ts`. I printed layout, time and weather of every map of the kind `slope` from the built data: the twelve layouts and the twelve pairs agree with the text.
- **M2 — fixed.** The comment reads "a weapon, whose strike costs less, does", which agrees with the data: 4 for a strike, 10 for „Iskra”.
- **M3 — fixed.** The untrue reason is gone. The new sentence on the dodge agrees with the numbers I got in the first review (94 % against 91 %, and 94 % against 89 %).
- **M4 — fixed.** The author reports the text read in the running game on all five maps in both layouts, equal to the texts in the data. I read the script `reports/probes/endtexts.mjs`: it waits for the exact text on the screen, opens the window and prints its text. I did not run it again.

## New findings in the fix

- **Critical:** none.
- **Important:** none.
- **Minor:** none.

The fix changes no line of code in `src/` and `tests/`, only comments, so no number, program or test assertion moved. The author's statement that the measurement running on fa0839a37 stays valid for this head holds for its results. No other place in the repository still holds the old wordings of M1, M2 and M3.

## Declined to judge

None.

## Checks run

- `npm test -- <file>`, exit 0 each: `tests/sim/land-bounds.test.mjs`, `tests/sim/map-landscapes.test.mjs`, `tests/sim/rule-faults-reference.test.mjs`.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- `diff -r` of the two copies of `loop2-scene-art`: the same.
- The diff of `src` and `tests` filtered for lines that are no comment: none.
- `git grep` for the old wordings: no hit.

Not run: the full gate and `tests/browser/` (the cycle's own run); a browser; the measurement of all maps. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

None.

## Working copies

None made.

## Unread material

None of the findings file, the fix report and the diff.

## Searches not found or unclear

None.
