# Fix of the findings of the review of the whole change

**Status:** done with concerns (one own choice in D-546, see M9).

**Commit:** `219366eed` on `task/rekordy-i-wprawa`, from `a0564dd5c`. Not pushed.

## Findings

- **I1, fixed.** `src/browser/view/character-trees.tsx`, `BranchTile`: the focus goes to the other button while it stands, otherwise to the collapser of the tile's tree; comment updated. The styleguide sentence of „The screen Postać” gets the case. New test in `tests/browser/journey.test.mjs`, „the last point spent on a journey leaves the focus on the collapser of the tree”: failed before the fix ("the focus stands on the collapser", exit 1), passes after (7/7, exit 0).
- **I2, fixed.** Both copies of `loop2-play` say that a death that takes all the practice zeroes „Najdalej z powrotem” and leaves „Najdalej”.
- **M1, fixed.** Same skill: an ended journey loads only where the fields of its end agree.
- **M2, fixed.** Same skill: practice is also paid at the carrying (D-206); „Kup” is refused while a manual map run goes on (D-200).
- **M3, fixed.** The doubled `/**` in `src/browser/sim/types.ts` is gone.
- **M4, fixed.** D-201 *Verification* names only the unchecked part (the line of a map run staying after a completion), with its former pair. Lines `decision:` quoting the journey sentence of D-201 added to three tests of `tests/view/journey-practice-line.test.mjs`. D-200 *Verification* is back to its form on `main`.
- **M5, fixed.** `buyBranch` runs `rejudgedAfterBranch` for a travelling character too, then judges the journey. New test in `tests/sim/fault-marks-kept.test.mjs`; with the former `branch-ranks.ts` it fails (the stale `outing` stays), with the fix it passes.
- **M6, fixed.** The passage of `guidelines/coding-browser-module.md` rewritten with no repetition and wrapped.
- **M7, fixed.** The three doubled blank lines of the styleguide removed.
- **M8, fixed.** The test of `closed-outings.test.mjs` says "at a reset" and quotes the reset sentence of D-1530.
- **M9, fixed, with a choice.** The exception stands as a new sentence of D-1530: „A journey whose saved game state holds no distance of it raises no record.”, held by a `decision:` line in `carried-journey.test.mjs`. D-546 could not take it: its binding sentences were already at the limit of 600 words (with the clause, the foundation check reported 614). So D-546 now reads „with records raised (D-1530)” in place of „with both records raised”, which sends the reader to D-1530; the five quotations in tests follow. Rejected way: a new decision split off D-546, too large for a Minor finding. Cost if wrong: a reader of D-546 alone does not see the exception. D-546 is among the edits the human accepts at the merge.
- **M10, fixed.** New test in `carried-journey.test.mjs` with the character also on the manual run; with `gone?.character.id` in place of `journey.run?.characterId` in `carried-closing.ts` it fails (`0 !== 4`).
- **M11, fixed.** The D-1531 line removed from `carried-versions.test.mjs`; `carried-team.test.mjs` still holds the sentence.
- **M12, fixed.** The built fight has `tilesToCamp: 2`; the span test calls `nobodyAttacks(t)`.

Also, because the fix altered a binding sentence of D-1530, the record method had its *Verification* lose the description of tests: it now names `journey-practice` and the two sentences no test quotes (the return by the camp tile; the cost of „Zakończ” and „Restart”), with the former pair.

## Checks

- `npm test -- tests/browser/journey.test.mjs`: before the fix exit 1 (the new test alone), after exit 0 (7/7).
- `node scripts/build.mjs`, then `heavy.py -- node --test --test-concurrency=2` on carried-journey, fault-marks-kept, closed-outings, carried-versions, journey-practice, saved-game-records, journey-purchases, take-back, fault-marks, character-screen, journey-skills-tab, journey-practice-line: exit 1, 303/304. The one failure was the M10 test run on a stale `dist` that still held the deliberate break (no rebuild after restoring the source). After a rebuild, carried-journey, carried-versions, fault-marks-kept and fault-marks: exit 0 (186/186); after the last edit, carried-journey and carried-versions: exit 0 (149/149).
- An earlier run of the first eleven of these files: exit 1, 284/286, both failures in the two new tests (M10 expectation on a `dist` of that moment and M5 fixture with journeys not open); both tests corrected.
- `foundation_check.py`: final exit 0, 0 errors. Earlier runs exit 1 on the word limit of D-546.
- `check_instructions.py`: exit 0.
- Prettier `--check` and ESLint on the changed TS and MJS files: exit 0 (a first Prettier run reported `branch-ranks.ts`, then formatted).
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0. `npm test -- tests/quality/test_quality_invariants.py`: exit 0 (both run before the last edits of `decisions.md` and of test comments).
- Not run: the full set and the whole directories (limits of the handoff).

## Own-work check

I1 asks for a focus that does not fall to the page in the usual case, which only a real browser shows: the browser test above, seen failing and passing.

## Other places that state what changed

- Focus hand-over („drugi przycisk”, „other button”, „hands the focus”): the styleguide sentence and the comment of `BranchTile`, both changed. `region-strips.tsx` states a different rule for its arrows.
- „both records raised”, „both its records”, „both records”, „from before the records”: D-546 and D-1530 changed, with the test quotations. D-1531 says a journey ended by a new version is among those that count for „Najdalej z powrotem”; not changed, it states no number and stays true of a journey that holds a distance. The comments of `closed-outings.ts` (lines 137 and 236) say both records are raised; named, not changed.
- The two copies of `loop2-play` were changed alike.
- No code was repeated by the fix.

## Defects left uncorrected

- `foundations/decisions.md`: the *Verification* of D-447 (about line 5298), D-1470 (about line 17896) and D-1531 (about line 18132) describes tests by their paths, which the record template of the-way does not allow; the findings do not name them.

## Working copies

`.runs/fix-whole/` (edit scripts, logs, two source copies): removed.

## Reaches beyond the dispatch

The record method's `skill/SKILL.md`, `template.md`, `read.md`, `decide_entry.md`; entries D-1530 and D-1531, for M9 and M4.

## Unread material

The styleguide was read only in its passages on focus and the screens around Postać, as the handoff allows. D-447 and D-1470 were not read whole. One search for the tests of D-200, D-201 and D-546 gave more output than was shown; I read what I needed by narrower searches.

## Searches not found or unclear

none
