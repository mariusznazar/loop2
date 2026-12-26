# Fix report — findings of the review of the return step

**Status:** done

**Commit:** `3a3c978a` — `docs: :memo: give D-539 and D-710 back the examples of the parts no test holds` (range of the fix `55dd5d9e..3a3c978a`, not pushed).

## Findings

1. **Fixed** (D-539, "never by the build"). The violating example "a script that joins parts run by the build of the application" is back, and *Verification* names "that the build never runs the scripts" among the unchecked parts. The finding holds: the tests that carry the line run the script on a copy and compare pictures, and never look at the build. Check: `foundation_check.py` exit 0; read in the diff. No test written.
2. **Fixed** (D-710, a movement written once for every archetype). The pair of examples is back, with its lead "An agent compares a change with the decision:", and *Verification* names "that no movement of the game is written separately for one archetype" among the unchecked parts. The finding holds by the reviewer's probe (`review-return-probe-movement.py`). Check: `foundation_check.py` exit 0; read in the diff. No test written.

Neither probe was run again: the fix writes no test, so they would end as the reviewer saw them.

This supersedes points 1 and 2 of `return-report.md` under "What no longer matched and was corrected", its first item under *Choices*, and its note under "Entry marks" about removed examples: no example of D-539 or D-710 is removed by the change now. The two entries stay marked `the cycle's`.

## Parts and their checks:

The return step's list stands. Beside it:

- D-539, "run by hand before the commit and never by the build" (not written by the change): unchecked for "never by the build", now named.
- D-710, "one description moves every character, and a new character takes it with no movement written anew" (not written by the change): held in part by tests; that no movement of the game is written for one archetype alone is unchecked, now named.

## Files (added / removed lines)

`foundations/decisions.md` 7 / 3.

## Checks

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (0 errors, 0 warnings) |

No code or test changed, so no test was run. The rest of the gate is left to CI on the request.

## Reaches beyond the dispatch

none

## Working copies

`.runs\author\` (an edit script and two logs) — removed. The reviewer's probe scripts were left where they stand.

## Other places that state what changed

The unchecked parts and the pairs of D-539 and D-710 stand only in their entries; no other file states them.

## Defects left uncorrected

none

## Unread material

The reviewer's probe scripts were not read; the findings file describes what each did.

## Searches not found or unclear

none

## Choices

- Named each part as unchecked instead of writing a test that holds it. Way rejected: a test that reads the build script for the sprite scripts, and one that compares the movements of the data across archetypes. Cost if wrong: the two parts stay with review alone, as they did before the change.

## Problems observed

- The return step's rule (remove from the pair a part a test holds) was applied by the quotation on the line `decision:` and not by what the test checks, which caused both findings.
