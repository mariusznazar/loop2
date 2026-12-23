PASS 279722af55a1c419ad27e14f0c186c1b9dcc132a

# Review of the fix: tury-walki-z-gory

Range 20ffda4f..279722af, one commit, one added line in `stryker.config.json`.

## Findings of the findings file

1. **The new test file is missing from `stryker.config.json`: fixed.** `"tests/sim/encounter-turns.test.mjs"` stands in `tap.testFiles`, before `encounters.test.mjs`. `npm test -- tests/quality/test_mutation_test_selection.py`, which ended with exit 1 on 20ffda4f, ends with exit 0 on 279722af. Not contested.

## New findings in the fix

- **Critical:** none
- **Important:** none
- **Minor:** none

The diff changes nothing but the list. The author's search for other lists of test files was repeated with `git grep` for `encounters.test.mjs`: the other three mentions name that file alone, so no other place needs the new name.

## Declined to judge

- The out-of-scope finding of the review of the whole change, a hand-edited save with a distant `resolveMinute`: it is not in the findings file, and the fix does not touch it.

## Checks

| Check | Result |
| --- | --- |
| `npm test -- tests/quality/test_mutation_test_selection.py` | exit 0 |
| `npm test -- tests/quality/test_node_test_selection.py` | exit 0 |
| `npm test -- tests/sim/encounter-turns.test.mjs` | exit 0 |
| `npx prettier --check stryker.config.json` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors (exit code not captured) |

Not run:

- StrykerJS with the repository's configuration. On 20ffda4f its initial test run timed out, before this line was added, and it was not repeated, so a complete run on this configuration is unverified. The new test file ran under Stryker's runner in the review of the whole change, with 13 of 13 mutants killed, and neither it nor the source has changed since.
- The full gate and `progression`: the dispatch excludes them.

No check ran longer than 15 minutes.

## Reach beyond the dispatch

none

## Working copies

none made

## Unread material

none

## Searches not found or unclear

none
