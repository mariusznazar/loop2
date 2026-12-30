FAIL 836e76cd2c806ce51ec385d4e56f3e5973921d0f

# Review of the fix of the return step, 973915da7..836e76cd2

## The findings of the file

**Important 1, the row of a rule with a function against D-500: fixed.** D-1147 names the exception to D-500, its *Relations* hold `narrows D-500`, and a new test holds the click. The test presses the action, the number and the cover beside the collapser (each opens the rule, none unfolds) and the collapser (unfolds, opens nothing). The fix wrote the exception too broadly, which is the new finding below.

Minor 2 and 3 of the first review were not to be fixed and stand as they were; they block nothing.

## New in the fix

### Important (blocking)

**A. The new sentence of D-1147 is untrue of the mark „!”.**

- Place: `foundations/decisions.md:10647`: "Only the collapser folds and unfolds that row, and a click elsewhere on it opens the editing of the rule (D-288)".
- What is wrong: the folded row can also hold the mark of D-305, as the paragraph above in the same decision says. A click on that mark unfolds the function and opens no editing. So both halves of the sentence are false for it: the collapser is not the only thing that unfolds the row, and a click elsewhere does not always open the editing.
- Evidence: `src/browser/view/function-rows.tsx:107` gives the mark `openUseFault`, which in `src/browser/view/rule-list.tsx:358-363` calls `unfoldUses`. The test "the mark of a rule of a function stands on the folded row too and unfolds it with its explanation" in `tests/view/function-rows.test.mjs` passes and stands directly above the new test, which quotes the sentence as held. The new test draws no mark, so it does not meet the case.
- Why it matters: the entry forbids what the code does (WAY-263). An author who follows it would take the unfolding from the mark, and the explanation would then have no row to stand under. For a rule group the same case is written out: D-295 says a click on the mark "opens no editing and unfolds the group, as otherwise only the collapser of the header does (D-500)".
- My first report proposed this wording without the mark, so the gap comes from there. The code is right and needs no change.
- A fix that would do: "A click on the mark of D-305 on the folded row opens no editing and unfolds the row with the explanation; otherwise only the collapser folds and unfolds that row, and a click elsewhere on it opens the editing of the rule (D-288), an exception to D-500, …", with the `decision:` line of the new test and that of the test of the mark set to the new words.

### Minor

None.

## The rest of the fix diff

- `guidelines/styleguide-browser-view.md`, the touch target of the collapser: agrees with the code, whose collapser in this row takes `ownTouchField`.
- *Rejected* of D-1147 names what was weighed about the click as unknown: right, no source gives it.
- No product code changed; no code made for a test.

## Declined to judge

- „Pokaż obie reguły” and the mark of a folded group header also unfold a function (`showBoth`, `openGroupFault`). They are clicks outside this row, so I read the sentence as not speaking of them.

## Checks

- `heavy.py -- node --test --test-concurrency=2 tests/view/function-rows.test.mjs`: exit 0, 14 of 14.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors. `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- `git diff --check` on the range: clean. HEAD is the head given.
- Not repeated: the author's probe of the new test by breaking the built file; the test was judged by reading. Not run: the full gate.

## Reaches

- `src/browser/view/rule-list.tsx` and `function-rows.tsx`: every place that unfolds a use, to check "only". D-295 and D-288 by search, for how the mark is written there.

## Working copies

None made.

## Unread material

None of the findings file, the fix report and the diff.

## Searches not found or unclear

None.

# Review of the correction of the D-1147 sentence, commit 8c89c0d4d

FAIL 8c89c0d4d9d298c213f07083e1762e4e7baa59d2

Range: 836e76cd2..8c89c0d4d. The branch stands at 0e6bf2ec6, a merge of `main` made after it, which is not reviewed here; the merge changes nothing in `tests/view` or `src/browser/view`.

## Finding A: fixed

The sentence now excepts the mark and is true of the code: `openUseFault` unfolds the function and its explanation and opens no editing, and `faultedRule` takes the first rule from the top that has a fault. The `decision:` lines of both tests quote the new words exactly.

## New in the correction

**B. Important (blocking): two parts of the new sentence have no test and are not named as unchecked (WAY-419).**

- Place: `foundations/decisions.md:10647` and the *Verification* of D-1147; `tests/view/function-rows.test.mjs`, "the mark of a rule of a function stands on the folded row too and unfolds it with its explanation".
- The parts: a click on the mark "opens no editing", and the explanation is that "of the first rule from the top that has the mark". The test gives one fault alone and passes an `onOpen` that records nothing, yet its new `decision:` line quotes both parts as held. *Verification* names only the row after the end of a map run.
- Evidence, probes on a copy of the built files, with `function-rows`, `function-editing`, `function-make`, `function-words`, `rule-fault-both` and `rule-fault` (62 tests):
  - `.find(` changed to `.findLast(` in `faultedRule` of `dist/browser/view/rule-row.js`, so the last faulty rule is explained: 62 of 62 pass;
  - the mark's `onToggle` in `dist/browser/view/function-rows.js` also calling `parts.onOpen({ groupId, ruleId: user })`: 62 of 62 pass;
  - control, the mark no longer calling `openUseFault`: the test of the mark fails, so the copy's files are the ones tested.
- Why it matters: either behaviour can break with every test green, and a later review reads the `decision:` line as proof that it is held. The same two parts of D-295, for the mark of a rule group, are tested in `rule-fault-both.test.mjs`.
- A fix that would do, in the test of the mark alone: give two faults, such as at rules 2 and 3, and check that rule 2 is explained and rule 3 is not; pass an `onOpen` that records and check that it stays empty. No change of the sentence or of product code.

## Outside this correction

- D-306 (`foundations/decisions.md:12318`) says a click on the mark "is the one click on a rule's row that opens no editing". The collapser of the row of a function is another such click. The contradiction came with the row itself, not with this commit, so it blocks nothing here.

## Checks

- `heavy.py -- node --test --test-concurrency=2 tests/view/function-rows.test.mjs`: 14 of 14. `foundation_check.py`: 0 errors. `check_instructions.py`: 0 errors, 0 warnings. All three on 0e6bf2ec6.
- Not run: the full gate.

## Working copies

`.runs/review-return/` (copies of `dist`, `src` and tests for the probes): removed.

# Review of the two assertions of the mark's test, commit e018eef60

PASS e018eef6003787e96be9b611423463726695829c

Reviewed: this commit alone, which changes `tests/view/function-rows.test.mjs`.

**Finding B: fixed.** The test gives faults at rules 2 and 3 of the function, checks that rule 2 is explained and rule 3 is not, and checks that the click on the mark opens no editing. No earlier assertion was lost. New findings: none. Declined to judge: none.

## Checks

- On a copy of the built files, `heavy.py -- node --test --test-concurrency=2` on the test file: 14 of 14.
- The two probes of finding B, repeated: `.find(` changed to `.findLast(` in `faultedRule` fails this test ("expected ["true","false"], got ["false","true"]"); the mark also calling `parts.onOpen` fails it ("the mark opens no editing"). Each passed before this commit.
- `prettier --check` on the file: clean. HEAD is the commit reviewed.
- Not run: the full gate; the merge 0e6bf2ec6 below this commit is not reviewed here.

## Working copies

`.runs/review-return/` (copies of `dist`, `src` and tests for the probes): removed.
