PASS b1ae16e08b382495ce2ea47c13adeacfb91de839

Review of the fix, range `2aab6609d51aae47005dddd026db4a07da6a4f24..b1ae16e08`, against `review-whole-findings.md`.

## Findings of the file

1. **Fixed** (blocking). `ConditionPickView` in `rule-panel.tsx` has the key `opened.replaced`, a count that grows when an edit of the list leaves another condition at the open row, by the identity of the row's object. My probe, 1 of 3 before the fix, passes 3 of 3: after a clicked kind and after a typed text the pick of the spear shows an empty field and „Broń”. The new case of `thing-pick.test.mjs` holds the deletion and the move of a neighbour row onto the open place; with the key removed it fails (expected `["Broń"]`, got `["Leczenie"]`). A pick of a thing in the same condition and the deletion of another row keep the text, each with an assertion.
2. **Fixed.** The case names the held item and the expected kind, „Materiały i opał”, in both halves.
3. **Fixed.** `IconMask` takes an optional `className`, and `search-field.tsx` draws the glass through it with the same classes as before.
4. **Fixed.** The credit reads „szukanie mapy, zasobu albo rzeczy”, and the expected texts of `icons.test.mjs` follow. The remaining „szukaj mapy albo zasobu” is the hint of the field of the screen Mapy and stays true.

## New findings in the fix

None. I followed each caller of `onPlaceRow` (move, wrap, unwrap, remove): edits keep the objects of rows they do not touch, so the pick starts anew only when the condition differs. No code was made for a test's input. No test was weakened. No other place states what the fix altered.

## Declined to judge

- The older copies of `IconMask` in `map-catalog.tsx` and `region-strips.tsx`, and the reported crash of „Idź”: out of scope, as in the first report.

## Checks

In a worktree of the head, `.the-way` at the pinned commit:

- `npm run build`: exit 0.
- `node --test --test-concurrency=2` on `probe-deleted-condition.test.mjs`: exit 0, 3 pass.
- `node --test --test-concurrency=2`, through the queue, on `tests/view/` thing-pick, icons, map-catalog, region-strips, rule-pick-view, gear-rule-panel, item-verb-panel, action-suggestion, `condition*`, `program-panel*`, `rule-panel*`: exit 0, 293 pass, 0 fail.
- The same on thing-pick with the line `key={opened.replaced}` removed: exit 1, 11 pass, the new case fails.
- `node tests/quality/eslint-size-rules.mjs`: exit 0, 0 functions and files over a threshold.

In the reviewed worktree:

- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- `python -B .the-way/task-cycle/change_file_sizes.py 2aab6609d b1ae16e08`: 7 files, +80 lines.

Not run: the full suite (left to CI by the user's limits) and a real browser (the fix alters no look). No check ran longer than 15 minutes.

## Reaches beyond the dispatch

`fieldActs` and `useOpenField` whole, and `rowAt` of `condition-edits.ts`, to judge when the pick starts anew.

## Working copies

`.runs/review-fix`, with a worktree of the head: removed and pruned.

**Unread material:** none.

**Searches not found or unclear:** none.
