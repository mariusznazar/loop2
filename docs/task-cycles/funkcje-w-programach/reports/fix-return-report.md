# Report: the fix of the review of the return step

**Status:** done

**Commit:** `836e76cd2` (on 973915da7, not pushed).

**Files** (added, removed): `foundations/decisions.md` 3, 3 · `guidelines/styleguide-browser-view.md` 3, 2 · `tests/view/function-rows.test.mjs` 19, 0. No product code.

## Finding

**Important 1, the row of a rule with a function against D-500: fixed.**

- D-1147, second paragraph, gains: "Only the collapser folds and unfolds that row, and a click elsewhere on it opens the editing of the rule (D-288), an exception to D-500, by which the whole row of a collapser folds and unfolds." *Relations* gains `narrows D-500`; *Rejected* gains "the click beside its collapser" among what was weighed and is unknown.
- The part has a test under a `decision:` line, "the collapser alone unfolds a row with a function, and a click elsewhere on the row opens its rule", so *Verification* names nothing new as unchecked and takes no pair.
- For the request (D-1147, `the cycle's`). EN: only the collapser folds the row of a rule with a function; a click elsewhere opens the rule. PL: wiersz reguły z funkcją zwija tylko zwijak; kliknięcie w inne miejsce otwiera edycję reguły.

**Minor 2 and 3:** left, as told; neither contested.

## Other places that state what changed

Searched "whole row", "only the collapser", "cover behind" in `src/browser` and `foundations`, „cały wiersz” and „nagłówku grupy reguł” in the styleguide.

- Changed: the styleguide rule on the touch target of the collapser, which named the header of a rule group as the only row whose other places do not fold; it now names the row of a rule with a function too.
- Left, still true: the comments of `rule-row.tsx`, `styles.css` (of the class `collapser-row`, which this row does not take), `control-samples.tsx`.

## Checks

- `heavy.py -- node --test --test-concurrency=2 tests/view/function-rows.test.mjs`: exit 0, 14 of 14.
- The new test seen failing: with the row's click in `dist/browser/view/rule-row.js` calling the collapser's toggle, exit 1 ("expected 3, got 2"); the file restored, 14 of 14. A first probe did not change the file and passed; it shows nothing.
- `foundation_check.py`: 0 errors. `check_instructions.py`: 0 errors, 0 warnings. `test_styleguide_length.py`: OK. ESLint on the test, `prettier --check tests/view guidelines`: clean.
- No build: no source of the product changed; the test ran on the `dist` standing in the worktree.
- Not run: the full gate and every other test.

**Own-work check.** Requirement: the new sentence holds in the code both ways. The test presses the action, the number and the cover beside the collapser (each opens, none unfolds) and the collapser (unfolds, opens nothing). The keyboard is not in it.

**Defects left uncorrected:** none beside the two Minor findings. **Unread material:** none. **Searches not found or unclear:** none. **Working copies:** `.runs/fix-return/` (edit script, logs, the saved built file), removed.

## Second fix: finding A of the review of this fix

**Status:** done with concerns

**Commits** (not pushed, nothing fetched): `8c89c0d4d` the sentence; `0e6bf2ec6` the merge of `origin/main` (98dace9c4), with no conflict.

**Finding A, the mark „!”: fixed.** The sentence of D-1147 now reads: "A click on the mark of D-305 on the folded row opens no editing and unfolds the row, with the explanation of the first rule from the top that has the mark; otherwise only the collapser folds and unfolds that row, and a click elsewhere on it opens the editing of the rule (D-288), an exception to D-500, by which the whole row of a collapser folds and unfolds." The `decision:` line of the collapser test is set to it, and the test of the mark gains one. Nothing else changed, as told.

- For the request (D-1147, `the cycle's`). EN: a click on the mark on the folded row unfolds it with the explanation and opens no editing; otherwise only the collapser folds it. PL: kliknięcie znaku „!” na zwiniętym wierszu rozwija go z wyjaśnieniem i nie otwiera edycji; poza tym zwija go tylko zwijak, a kliknięcie obok otwiera edycję reguły.

**Concern.** Two parts of the sentence are held by the code (`faultedRule`, `openUseFault`) and by no assertion: that the click on the mark opens no editing (the test of the mark leaves `onOpen` unobserved), and that the explanation is that of the first marked rule from the top (the test marks one rule). *Verification* does not name them, since only the sentence and the lines were to change. Closing it takes one assertion and one more fault in that test.

**Checks after the merge**

- `heavy.py -- npm run build`: exit 0.
- `heavy.py -- node --test --test-concurrency=2 tests/view/function-rows.test.mjs`: exit 0, 14 of 14.
- `foundation_check.py`: 0 errors. `check_instructions.py`: 0 errors, 0 warnings.
- Not run: the full gate, the tests that came with main, and every other test.

**Working copies:** `.runs/fix-return/`, removed.

## Third fix: finding B of the review of the correction

**Status:** done

**Commit:** `e018eef60` (on 0e6bf2ec6, not pushed). `tests/view/function-rows.test.mjs` alone.

**Finding B: fixed.** The test of the mark gives two faulty rules (2 and 3 of the function), checks that rule 2 is explained and rule 3 is not, and passes an `onOpen` that records, checked to stay empty. The two parts named in the concern above are now held; the concern is closed.

**Checks**

- `heavy.py -- node --test --test-concurrency=2 tests/view/function-rows.test.mjs`: exit 0, 14 of 14.
- Seen failing on broken copies of the built files, one break at a time, each restored:
  - `faultedRule` taking the last marked rule (`findLast`): exit 1, "expected [\"true\",\"false\"], got [\"false\",\"true\"]";
  - the click on the mark also calling `onOpen`: exit 1, "the mark opens no editing: expected [], got [{\"groupId\":1,\"ruleId\":1}]";
  - restored: exit 0, 14 of 14.
- `foundation_check.py`: 0 errors. ESLint and Prettier on the file: clean.
- Not run: the full gate and every other test.

**Working copies:** `.runs/fix-return/` (edit script, logs, the saved built files), removed.
