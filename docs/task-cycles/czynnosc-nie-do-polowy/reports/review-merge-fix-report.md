PASS fd04ddbb9f0022e0f2fa8c682b9cc6427157869f

Review of the fix, range `c19b10fa1..fd04ddbb9`: one commit, one file, `tests/invariants/test_new_mechanic_entries.py`.
Blocking 0, new Minor 0, out of scope 0.

## Findings of the file

- **I-1: fixed.** The made-up action rows hold `plate`, no `iconTitle`, and name an icon that exists (`assets/icons/explore.svg`). The test asserts that the compiler reports no error in the four files that receive the made-up shapes and rows, before it looks at the listed places. The break that the merged test let through (`takenBy` with a row read as `ActionDef` before the `switch` and a `default`) now fails the test, at `waited-things.ts`, `takenBy`, alone.
- **M-1:** left unfixed by the dispatch, to the request's list. It blocks nothing.

## The fix diff

- No assertion was dropped or loosened. This is a changed invariant test (`new-mechanic-entries`): it asks for more than before.
- The new assertion takes its files from `ADDED`, so a file added there later is covered. Its message says what to correct.
- The header's new line under "Covers" states what the assertion does.
- D-1070, the invariant and the guideline say nothing of the made-up rows, so no other place needed the change.
- No code of the product changed, so no walk through the running game was due, as the author says.

## Declined to judge

- none

## Checks

- `python -B .runs/task-cycles/czynnosc-nie-do-polowy/reports/review-merge-fix-probe.py`, exit 0; it runs the fixed test on temporary copies:
  - as it stands: passes
  - with the old action rows: fails at the new assertion
  - with broken condition rows: fails at the new assertion. The break leaves a syntax error, so it shows that `data/conditions.ts` is watched, not that a missing field of a condition is reported.
  - with `takenBy` silenced: fails at `takenBy` only
- Ruff `check --ignore-noqa` and `format --check` with `ruff.toml` on the file: clean.
- Not run: the full suite, which CI runs. No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- none

## Working copies

- Temporary copies of the tree under `.runs/review-merge/`, removed with the directory. The probe stays in `reports/`.

## Unread material

- none

## Searches not found or unclear

- none
