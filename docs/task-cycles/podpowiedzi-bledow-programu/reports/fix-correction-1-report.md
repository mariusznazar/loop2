# Report: fix of the findings of the review of correction 1

- **Status:** done

## Findings

- **C1, fixed.** `.rule-list-row.rule-apart` draws its line with `box-shadow: inset 0 0 0 var(--frame-width) var(--warning)` and declares no `outline` property. No state of a row uses `box-shadow` (the bar is `border-left`; `.scan-light` is a child of its own). D-811 is reworded from "outline" to "line" in its binding sentences, *Verification* and *Rationale*, by the record-decision method; its meaning, heading and relations are unchanged. No relation to D-47 was added: with the word gone, nothing in D-811 asks for the property D-47 reserves.
- **C2, fixed.** The seven files are in `tap.testFiles` of `stryker.config.json`.
- **C3, fixed.** `HINTS.sharedCondition` holds `numberWords`, `ruleWords` (start and end, three forms each) and the whole-group text written out in full. `sharedConditionAdvice` takes that object and only picks the form by the count. The expected sentences in the tests are unchanged.

## Files and commits

Commits: 89759c40 (C1), 4c1be499 (C2), 3bf801ed (C3), de25cf8a (the `decision:` line of D-482 on the new test of C3).

| File | Added | Removed |
|---|---|---|
| foundations/decisions.md | 9 | 9 |
| src/browser/program-panel.css | 4 | 4 |
| src/browser/sim/data/hints.ts | 23 | 3 |
| src/browser/view/shared-condition-words.ts | 20 | 42 |
| src/browser/view/tutorial-layer.tsx | 1 | 1 |
| stryker.config.json | 7 | 0 |
| tests/view/program-panel-advice.test.mjs | 1 | 1 |
| tests/view/rule-fault-both.test.mjs | 1 | 1 |
| tests/view/shared-condition-words.test.mjs | 33 | 19 |

## Checks

- `python -B -m unittest discover -s tests/quality -p 'test_*.py'` (through the queue): exit 0, 103 tests, OK.
- `python -B -m unittest discover -s tests/invariants -p 'test_*.py'` (through the queue): exit 0, 209 tests in 1399 s, OK (2 expected failures).
- Both ran on the content of 3bf801ed (run after the three commits). The failing runs of the two gate checks of C1 and C2 are the reviewer's, in the findings file; they were not repeated before the fix. de25cf8a came after them and adds one comment line; after it `node --test tests/view/shared-condition-words.test.mjs` (7 of 7), `prettier --check` on the file and the foundation check: exit 0.
- `npm run build` (through the queue): exit 0.
- `node --test --test-concurrency=3` on `tests/view/shared-condition-words`, `program-panel-advice`, `tutorial-shared-condition`, `rule-fault-both` and `tests/sim/hints`: first run exit 1, 46 pass, 1 fail. The failing test was "the condition fills the placeholder as the row of a rule writes it", which overrode the whole-group text in the old shape of the argument (and with `{reguły}`, which that text no longer holds). I changed its override and its expected string to „Warunek: „Zawsze”.”; it still checks the same thing, the condition written as the row writes it. Then `node --test tests/view/shared-condition-words.test.mjs`: exit 0, 7 of 7.
- `eslint` and `prettier --write` on the changed TS and test files: exit 0, nothing rewritten.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- Full `npm test`: not run (limit of the cycle).
- The new test "the sentence follows the words it is given" (C3) was not seen failing: the old function took another argument shape, so it could not have reached the assertion.

## Own-work check

Requirement most at risk: the row kept apart keeps its focus ring and stays visibly apart (D-47, D-811), with the background and bar of a winning rule in sight (D-308). Check: `reports/fix-correction-1-focus.test.mjs` (the reviewer's probe, extended with the shadow, bar and background; run from a directory two levels under the worktree, `node --test <copy>`), Chromium, computer layout: exit 0. The focused row of rule 2, set apart, had `outline 2px solid rgb(251, 244, 234)`, offset 2px, `box-shadow rgb(254, 154, 0) 0px 0px 0px 1px inset`, bar `rgb(0, 188, 125)`. The screenshot showed both rows with the amber line, the white ring round rule 2, and the winning row with its background and bar. The phone layout was not looked at.

- **Long check:** the invariants run above, 1399 s (about 23 minutes). I saw nothing of whether it can run in parallel; it builds production images with Docker.
- **Walk:** a fix reports none.
- **Reach beyond the dispatch:** D-47 and D-811 (C1); for C3, D-482 as the finding and the `decision:` line of `tests/sim/hints.test.mjs` quote it; `.the-way/elements/decisions/skill/SKILL.md` and the "Changing a decision" section of its template (C1); `guidelines/testing.md`, `guidelines/coding-browser-module.md` and three rules of the styleguide (No value in place of a design token, Visible focus, A stylesheet of its own), which the repository requires and which I read after the commits of the three fixes.
- **Working copy:** `.runs/fix-correction-1/` (logs, probe, screenshot), removed. The probe is kept in `reports/`. Two temporary scripts in the session's scratch directory, against the rule on working copies, removed.

## Other places that state what changed

Searched tracked files outside `.the-way` for "rules' phrase", `{reguły}`, "outline in/of/inside", `AdviceTexts`, "words of the advice", "obrys ... warning".

- Changed: the comment of `.rule-apart` in `program-panel.css`; the header comment of `tests/view/rule-fault-both.test.mjs`; the comment of `HintAdvice` in `hints.ts`; the header of `shared-condition-words.test.mjs`.
- Left: `guidelines/styleguide-browser-view.md:1604` says „obrysem w `warning`". It names the look and no CSS property, and the finding says the styleguide keeps its meaning.

## Choices

- Each form in `ruleWords` is the whole phrase after the number ("pierwsze reguły tej grupy mają"), and the number is joined in front by the view. Rejected: separate tables of ordinals, noun and verb (the data would not read as sentences), and a `{liczba}` placeholder (a new placeholder, which the D-530 test's list would have to admit). Cost if wrong: a change of data shape in one file.
- The `one` forms are never shown (the advice needs at least three rules); they stand because `countedName` takes three forms.
- A box shadow is not drawn in a forced-colours mode of the browser, unlike an outline; no decision asks for it. Cost if wrong: the two rows are not set apart there.

- **Defects left uncorrected:** none.
- **Unread material:** of what the handoff names, none; of `foundations/invariants.md` I read `mutation-test-selection` only. Of the decision method, `read.md`, `decide_entry.md`, `template.md` (but its "Changing a decision") and `way_of_working.md` were printed cut off and I did not read them whole. Of `guidelines/styleguide-browser-view.md` only the rules above and the lines that name D-811.
- **Searches not found or unclear:** the handoff gives the reviewer's probe as `reports/review-correction-1-focus.test.mjs`, whose relative imports work only from a directory two levels under the worktree, so it had to be copied there to run.
