# Author report — the fix of the review's findings

**Status:** `done`

**Commit:** `b4b324df0ade2d4c68861030ad857c5c0d925b20` (fix range from `2ee776727979001bf7e9d2792ded284b97f84b6d`). `src/` has no diff.

| File | + | - |
|---|---|---|
| guidelines/testing.md | 3 | 2 |
| scripts/test.py | 3 | 3 |
| tests/sim/carried-version-groups.test.mjs | 44 | 10 |

## Findings

1. **The search for thresholds passes over a computed number — fixed**, by the reviewer's mend. `numbersIn` takes a number written out, a constant of the reader's text, an entry of a table of that text and `??` between these; any other expression fails, an imported constant beside one of them included. Beyond the mend, for the second half of the finding: the key `"version"` may be read from a document only into the `version` the test follows. The control test got six cases, one of them the reader's own form, which passes.
   - Check: the reviewer's `review-probes.py` on the head's tests. D (`ANNOUNCED_MOVES_FROM - 7`) and E (the version read again) now end with exit 1, each naming the expression; both ended with 0 before. A, B, C, F and G fail as before, with the same fields named.
2. **The comment on `PARTS` says more than the division does — fixed.** It now says that the sum of a part's work is evened out, not the number of the longest files in it. The table is unchanged.
3. **One sentence of the testing guidelines fits no longer — fixed.** The passage on places taken out speaks again of the file of an older version alone, and the sentence on the groups says that their test takes one place of each field, many fields at once, and compares the result.

None contested.

## Checks

Output in `reports/fix-probes.log`; run through the queue.

- `node --test tests/sim/carried-version-groups.test.mjs` — 4 pass.
- `python -B review-probes.py` and `python -B breaks.py 3 7 9 10` on copies of the base's and the fixed tests — every break caught before the change is caught after it, with the same field named.
- `python -B scripts/test.py` with tests/quality/test_quality_invariants.py, test_function_and_file_size.py, test_gate_parts.py — exit 0 each.
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors.
- Not run: the full gate (CI's); `carried-fields-*` on the unbroken reader, whose files and fixture this fix does not touch. No check ran longer than 15 minutes.

The number of tests stays as the first report gives it: the new cases stand inside an existing test.

**Correction of the first report:** its table of choices is unaffected, but its part A gave no warning that part 3 holds six of the ten longest Node files; finding 2 is right about that.

**Other places that state what changed:** the comment above `thresholdsOf` was extended with the second reading. Step 5 of the author's list in `guidelines/coding-saved-game.md` ("porównuje … zmienną `version` z liczbą") already asks for the form the test accepts. No other place states it.

**Defects left uncorrected:** none met.

**Working copies:** `old/` and `new/` in `.runs/author/` of the worktree, removed with the directory.

**Reach beyond the handoff:** none.

**Unread material:** none.

**Searches not found or unclear:** none.
