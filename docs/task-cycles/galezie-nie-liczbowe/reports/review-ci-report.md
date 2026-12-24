PASS 4811edff

# Review of the fix of the red CI run (range f50e8bf1..4811edff)

## Finding

**Fixed.** `tests/sim/attack-possible.test.mjs` imported the view (part browser-view). On 4811edff the file imports only `sim` modules and its own fixture, and `test_cross_part_imports` passes (11 tests).

No assertion is weakened or lost. The case "a rule switched to the condition starts with 40, and it stands last in „Inne”" stands in `tests/view/condition-edits.test.mjs` with the same setup and both assertions. The only change is that `within(40)` is written out as `{ kind: "attackPossibleWithin", value: 40 }`, the same object, and the expected value stays written by hand. `ALWAYS`, `programFromRules` and `withConditionKind` are those the view file already had or imported, and `CONDITIONS` is newly imported. The range changes these two test files only.

## Findings by grade

- Critical: none.
- Important: none.
- Minor: none.

The fix report notes that the moved case left the mutation file set of `stryker.config.json`, which holds `tests/sim/` only. I see no loss worth a finding: `tests/sim/data.test.mjs:758-760` still asserts the group and the default value 40 of the condition, and lines 952-963 assert places in the group.

## Declined to judge

none

## Checks

| Command | Result |
|---|---|
| `node --test --test-concurrency=2 tests/sim/attack-possible.test.mjs tests/view/condition-edits.test.mjs` (current `dist/`) | exit 0, 32 pass, 0 fail |
| `python -B -m unittest test_cross_part_imports` in `tests/invariants/` | exit 0, 11 tests |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `node node_modules/eslint/bin/eslint.js` on the two files | exit 0 |
| `node node_modules/prettier/bin/prettier.cjs --check` on the two files | exit 0 |
| Search for `attack-possible` and `attackPossibleWithin` in `foundations/`, `guidelines/`, `stryker.config.json`, and for the latter in `tests/` and `src/browser/sim/` | no place states where the moved case lies; `stryker.config.json:24` names a file that still exists |
| `git rev-parse HEAD`, `git status --short` | 4811edff, clean |

Not run: `npm run build` (forbidden while the measurement runs), `npm test` (CI is the gate).

No check ran longer than 15 minutes. Free memory before the runs: 15 GB.

## Reach beyond the dispatch

- `stryker.config.json` and a grep of `tests/`: to judge the note of the fix report on the mutation file set.

## Working copies

none

## Unread material

none

## Searches not found or unclear

none
