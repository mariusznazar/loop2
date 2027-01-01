PASS 1930389dbee7eb0660f9851facf0edc74b2019fd

# Review of the fix, range fefebd3df..1930389db

## Findings of the findings file

| Finding | Result | Evidence |
|---|---|---|
| I1, D-142 says of every attack what holds for maps alone | fixed | `foundations/decisions.md:8071` now says "An attack of a map run uses …" and "two continuing map runs on one seed …". `git grep` finds neither old wording in a tracked file; the `decision:` lines of the three test files follow. The probe still shows journeys differ (minute 121 on tile 0, 81 on tile 20), which the entry no longer denies. |
| I2, "The fight shows no words of that distance" unchecked | fixed | Both journey cases cite the sentence and compare the whole text with the same fight on a map. I added "{n} kafelków od obozu" to the paragraph and to the creature's name in a copy of the build: `combat-line.test.mjs` 1 of 20 fails, `opponent-row.test.mjs` 1 of 4 fails, each in its journey case. Unbroken: 24 of 24 pass. |
| M1, the load does not compare the two records of one fight | fixed for the distance, which the finding names | `journeyOf` in `src/browser/sim/saved-game.ts` refuses it; the probe prints "distance loaded: false". With the check off in the copy, the refusal test fails on "another distance than that of the fight going on"; unbroken it passes. |
| M2, a test's comment and name tell the history | fixed | `tests/sim/journey-attacks.test.mjs:303-305`: both state the rule only. |

## New findings in the fix diff

- Critical: none.
- Important: none.
- Minor: none.

Note, outside the fix and blocking nothing: a crafted save whose two records name different creatures or minutes still loads ("creature loaded: true"), as on the base. The author's report says so. Comparing the whole record would change what the load refuses for map runs too.

## Declined to judge

none

## Checks run

- `git rev-parse HEAD`: the sha above; the working tree was clean before the review.
- CI run 53138397040: success on this sha. Its event is `workflow_dispatch`, a run started by hand.
- `dist/` holds the new load check, so the probe and the copies ran on the build of the fix.
- `reports/review-whole-probe.mjs`: exit 0.
- `combat-line.test.mjs` and `opponent-row.test.mjs`: 24 of 24. The one refusal test of `saved-game-journey.test.mjs`: 1 of 1.
- The three breaks in the table: each made its test fail.
- `foundation_check.py`: 0 errors. `check_instructions.py`: 0 errors, 0 warnings.

## Checks held back

- The whole suite, the whole of `tests/sim` and `tests/view`, and the full gate: not run here, by the handoff's rule; CI ran them.
- `encounters`, `data`, `map-card` and `journey-attacks` test files: not run here. The fix changes only their comments and one test's name; the author's run and CI cover them.
- Build, ESLint and Prettier: not run here; CI ran them.
- Mutation testing: not run in the review of a fix, by `guidelines/testing.md`.
- No browser, by the handoff's rule.

## Checks over 15 minutes

none

## Reaches beyond the dispatch

none

## Working copies

`.runs/review-whole/` (the copy of the build, sources and tests with the breaks): removed.

## Unread material

none

## Searches not found or unclear

none
