# Fix of the red CI run of request #261 (head f50e8bf1)

- **Status:** done
- **Commit:** 4811edff (not pushed)

## Fix

- Finding: `tests/sim/attack-possible.test.mjs` (part simulation) imported `dist/browser/view/condition-edits.js` (part browser-view), which invariant `cross-part-imports` refuses.
- The one case that needed the view, "a rule switched to the condition starts with 40, and it stands last in „Inne”", moved to `tests/view/condition-edits.test.mjs` with both assertions. The literal `{ kind: "attackPossibleWithin", value: 40 }` stands where the local helper `within(40)` stood. The part map is unchanged, and nothing under `src/`, `balance/` or `dist/` changed.
- The two imports that became unused in the simulation test (`CONDITIONS`, `withConditionKind`) are removed.
- Files: `tests/sim/attack-possible.test.mjs` (+0 -24), `tests/view/condition-edits.test.mjs` (+26 -0).

## Checks

| Command | Exit |
|---|---|
| `node --test --test-concurrency=2 tests/sim/attack-possible.test.mjs tests/view/condition-edits.test.mjs` (against the current `dist/`; 32 tests, 32 pass) | 0 |
| `python -B -m unittest test_cross_part_imports` in `tests/invariants/` (11 tests) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (0 errors) | 0 |
| `node node_modules/eslint/bin/eslint.js` on the two files | 0 |
| `node node_modules/prettier/bin/prettier.cjs --check` on the two files, before `--write` of the view test | non-zero (line length of the moved assertion); fixed with `--write`; `--check` run again after the commit passes (exit 0) |

- Not run: `npm run build` (forbidden while the measurement runs), `npm test` (CI is the gate), the failing run of the invariant test before the fix (the red CI run is that run).
- Free memory before the runs: 14.5 GB or more.

## Own-work check

Requirement: no assertion lost or weakened. The diff shows the case removed from one file and added to the other with the same two assertions, and both files pass together.

## Choices

- Moved the case into the existing `tests/view/condition-edits.test.mjs`, the test of the module it calls. Rejected: a new file, which would repeat the setup for one case.
- The moved case leaves the file set of `stryker.config.json` (which holds only `tests/sim/`). Its assertion on the order of `CONDITIONS` in the group "other" (`src/browser/sim/data/conditions.ts`) therefore no longer takes part in mutation runs. `CONDITIONS` is data without logic, so the cost if wrong is small.

## Reach beyond the dispatch

`tests/invariants/test_cross_part_imports.py` (to read how the check reads imports).

## Working copies

None made.

## Other places that state what changed

Searched `attack-possible` and `attackPossibleWithin` in `tests/`, `foundations/`, `guidelines/` and `stryker.config.json`. `stryker.config.json:24` lists `tests/sim/attack-possible.test.mjs`, which still exists, so nothing there changes. No foundation entry or guideline names the moved case or its file.

## Defects left uncorrected

none

## Unread material

none

## Searches not found or unclear

none
