# Fix of G1 — report

- **Status:** done
- **Commit:** 9d5f56ba (`test: :white_check_mark: hold the three rules of the threshold explanation the mutation run found open`)
- **Files:** `tests/sim/rule-faults.test.mjs`, +28 -6. No product code.

## G1, by part

1. **Line 99, a rule that cannot be used.**
   - „of a branch not bought”: the program now asks for 20 sticks (`campfire(atLeast(20))` beside the unbought patrol).
   - „of a rule with a reason of its own”: the unbought patrol now gathers moss, so it asks for 6 sticks without being a stick gathering. A sub-test „of the same rule once its branch is bought” shows the threshold appear.
   - New sub-test „an unbought patrol does not raise the bound” (the probe's second „99” case).
2. **Line 122.** New row „„Mam co najmniej” is no number” in the table „the numbers of a gathering rule and of its group bound it together”.
3. **Line 373.** New sub-test „another lacking item is still gathered” in „a threshold is in sight once no rule gathers the item and only those pieces lack”.

The cases are fitted into the file's existing tables and tests rather than copied as the probe's standalone tests. The programs for „122” and „373” are the probe's; „122” asserts rule 2 has no fault, where the probe asserted the whole result is empty. Way rejected: appending the probe's tests as they stand, which would duplicate setup and leave the two empty cases in place. Cost if wrong: only the layout of the tests.

## Evidence that each case fails with its part taken out

Command: `python -B .runs/fix-g1/mutate.py`, after `npm run build`. It copied `dist/` and the two test files into one directory per variant and changed only the copy's `rule-faults.js`. Kept: `reports/fix-g1-mutate.py` and `reports/fix-g1-mutate-result.txt` (the script locates the root by its place two levels under `.runs/`, so run it from `.runs/fix-g1/`).

| Variant | Change in the copy | Exit | Pass / fail | Failing cases |
|---|---|---|---|---|
| head | none | 0 | 55 / 0 | — |
| 99 | `!judged(...)` check replaced by `if (false)` | 1 | 50 / 5 | „of a branch not bought”, „an unbought patrol does not raise the bound”, „of a rule with a reason of its own” (and their 2 parents) |
| 122 | `itemAtLeast` read as a limit too | 1 | 53 / 2 | „„Mam co najmniej” is no number” (and parent) |
| 373 | `lacks.all.every` to `some` | 1 | 53 / 2 | „another lacking item is still gathered” (and parent) |

## Checks

- `npm run build` (through the heavy queue): exit 0.
- `node --test tests/sim/rule-faults.test.mjs`: exit 0, 55 pass, 0 fail.
- `npx eslint tests/sim/rule-faults.test.mjs`: exit 0.
- `npx prettier --check tests/sim/rule-faults.test.mjs`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- Not run: the full gate and the other test files (handoff limits); the mutation tool of D-94 (the reviewer's run).

## Own-work check

Requirement: the two cases named in the finding must fail without the check, each on its own and not only through the newly added cases. The mutant 99 run lists both by name as failing.

## Other

- **Walk:** none, a fix; no behaviour changes.
- **Working copies:** `.runs/fix-g1/` (script, result and four variant directories); removed. `.runs/measure/` not touched.
- **Reach beyond the dispatch:** `.the-way/task-cycle/review/fix.md` and the change skill, as the method names them; `reports/review-correction-1-fix-gaps.test.mjs`, as the handoff names it.
- **Other places that state what changed:** none; only test cases were added or given other programs.
- **Defects left uncorrected:** none.
- **Unread material:** `guidelines/testing.md` beyond line 200 (the handoff names lines 1-200).
- **Searches not found or unclear:** none.
