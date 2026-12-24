FAIL 2b028da74a38da018c77a76a1c84dcf5f8865aef

# Review of the fix, range 85bbb507..2b028da7

W1, the blocking finding of the last review, is fixed. The fix brings three new Important findings, two of them small. Counts: 3 blocking, 3 Minor, 0 out of scope.

## Important, new in the fix

### F1. The step of the common condition now says something untrue of the group it stands at

- **Place:** `src/browser/view/tutorial-shared.ts`, `nextShared`, with `src/browser/view/program-panel.tsx:408` and `:423-434`. Fix of m2, cc175d1a.
- **What is wrong:** the held advice, which gives the step its text, now stays with the first group. The mark `sharedRule`, which says where the step stands, still follows `advisedGroup(content.program, folded)`: the first unfolded fitting group of the program shown. The two no longer agree, so the text of one group stands at a rule of another.
- **Evidence:** `reports/review-whole-fix-held.test.mjs`, in Chromium in both layouts. Program 1 has group 1 with three rules under „Temperatura poniżej 36,5 °C” and group 2 with three under „Temperatura poniżej 35 °C”.
  - An ordinary way: close an editing, „Rozumiem”, fold group 1, „Pokaż podpowiedzi od nowa”. The step lights rule 2.1, „Temperatura poniżej 35 °C”, and says „Trzy pierwsze reguły tej grupy mają ten sam warunek: „Temperatura poniżej 36,5 °C””.
  - With the step standing, going to `#/programy/2` puts the same text at a rule of program 2 under „Temperatura poniżej 34 °C”. Folding group 1 while the step stands gives the first result again.
- **Why it matters:** before the fix the step moved to the other group with that group's own, true text. Now it teaches a beginner something visibly false, which is worse than the Minor m2 it answers. The fix report says the step "may wait hidden on another program"; it does not wait, it stands there.
- **A second case, from the code, not run:** a held advice stays while its group merely stands. A drag that takes one of the three rules out leaves the group in place, so its advice is kept though it no longer fits, if another group of the program fits. The plan has the moment last while the program holds that *fitting* group.
- **Tests:** `tests/view/tutorial-shared-held.test.mjs` checks `nextShared` alone and asserts the held advice stays; no test compares the text with the marked rule.
- **Fix:** give text and mark one source. Either mark the rule of the held advice, only where its program is shown and its group still fits and is unfolded, so that the step waits hidden otherwise; or take back the change of `nextShared`, which leaves m2 as the Minor it was. The second is the smaller and is enough for this review. Whichever is chosen, add a case that compares the condition in the text with that of the marked rule.

Contradiction: yes — D-810 ("The step stands at the first of these rules").

### F2. ESLint fails on the changed layout test, so the gate would stop

- **Place:** `tests/browser/screen-layout.test.mjs:27` (`programOf` is imported and never used) and `:295` (`document` is not defined; the file's other page code reads it otherwise). Commits b36fc1ec, 2b028da7.
- **Evidence:** `npx eslint tests/browser/screen-layout.test.mjs`: exit 1, `no-unused-vars` and `no-undef`. At 85bbb507 ESLint passed on every changed file. The fix report names Prettier and no ESLint.
- **Why it matters:** the invariant `eslint-source-rules` is a check of the gate, so CI on the request would fail.
- **Fix:** drop the import, and read the page through the element (`row.ownerDocument`).

Contradiction: yes — D-29.

### F3. The new sentence in the Rationale of D-93 says more than D-305 gives

- **Place:** `foundations/decisions.md`, Rationale of D-93. Fix of m7, 9b08537d.
- **What is wrong:** it reads "one standing too low is caught by one above it and stays silent for a whole map run, and the mark of its fault with the explanation under it is the one sign of it (D-305)". By D-305 only a rule covered by one „Wędruj” gets the mark; one covered by a rule of another action, or by several together, gets none. The same sentence begins with "The count is the sign that a program rule is dead", so it also contradicts itself.
- **Why it matters:** a changed entry states another entry more broadly than it stands, which the method grades Important (WAY-263). A reader would take the count as needless, or a covered rule without a mark as a defect.
- **Fix:** for example "…stays silent for a whole map run, and only where D-305 is certain of the cause does a mark say why".

Contradiction: yes — D-305.

## The findings of the file

| Finding | Verdict | Evidence |
|---|---|---|
| W1 | **fixed** | the probe of the last review, run again at 360 x 740: with three rules between, where the cause was under the bar, it now stands at 335-404 px in sight; the pair with two between stands at 84-708 px, both in sight; all seven programs in both layouts show the cause. Also with the cause below, a threshold with 0-5 rules between: both rows in sight. The new browser test looks at the middle of the cause's row in both layouts |
| m1 | fixed | the clause is gone |
| m2 | the jump is gone, replaced by F1 | above |
| m3 | fixed | `joinedSentence`, with its test |
| m4 | fixed | the table names every kind; without a noun the label of the action is the subject |
| m5 | fixed | |
| m6 | fixed | `KeptRuleFault` |
| m7 | the untrue clause is gone, replaced by F3 | above |
| m8 | fixed | |
| m9 | **remains**, Minor | the line was cut from the test "a document of another version is refused as version, whatever its game holds"; that test (`tests/sim/saved-game.test.mjs:694`) still has none. The fix removed the doubled lines of the new tests instead |
| m10 | fixed in three places, **remains** in a fourth, Minor | `tests/sim/saved-game.test.mjs:696-699` still says "28 is the current version" and its list ends at 27; `DOCUMENT_OF_VERSION` ends at 28. Version 29 is now refused directly in three tests, so the gap of coverage is closed |
| m11 | fixed | |
| m12 | fixed | |
| m13 | fixed | version 29 stands in the loop of 27 and 28 |
| m14 | fixed | the comments are; the unused exports stay, as the plan mandates the copy |

## Minor, new in the fix

- **f1.** `tests/browser/screen-layout.test.mjs`, the new test and the comment over `far`: they cite D-811 for the cause staying in sight, while D-811 speaks only of the outline; the same wrong citation the fix took out of `rule-list.tsx`.

## Declined to judge

None.

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD`, `git status --short` | 2b028da7, clean, before and after |
| `npx eslint` on every changed code file | **exit 1**, F2 |
| `npx prettier --check` on the same | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors; exit code hidden by a pipe |
| `node tests/quality/eslint-size-rules.mjs` | nothing over a threshold, 866 files; exit code hidden by a pipe |
| `node --test --test-concurrency=3` on 11 files: saved game (3), carried versions, faults (3), shared advice (2), advice of the panel, tracker | exit 0, 210 pass, 98 s |
| `reports/review-whole-probe.test.mjs`, Chromium headless, 1280 x 720 and 360 x 740 | W1 fixed |
| `reports/review-whole-fix-held.test.mjs`, the same | F1 |
| A probe of a threshold with its cause below, 360 x 740 | both rows in sight |

All ran on the existing `dist`, built by the fix. Not run: `npm test` (limit of the cycle), typecheck, `npm run build`, `tests/quality` and `tests/invariants` as wholes, and `tests/browser/screen-layout.test.mjs` itself, whose new case my probe repeats and extends. No `progression` after the change stands in `reports/`. No check command ran longer than 15 minutes.

Changed invariant tests: `tests/sim/saved-game.test.mjs`, which cites `save-version` (m9, m10).

## Reaches beyond the dispatch

None.

## Working copies

The probes, logs and screenshots in `.runs/review-whole-fix`; removed. The probe of F1 is kept beside this report; to run it, copy it to `.runs/review-whole-fix/`.

## Unread material

none; the findings file, the fix report and the diff were read whole.

## Searches not found or unclear

None.
