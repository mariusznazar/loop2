# Executor report — slice 30, "The tests of the picks point at the new picks"

**Status:** done with concerns

**Commit:** `4f93a453` on branch `task/edycja-reguly` (six files, by path).

**One-line check result:** all six focused test files pass (`npm test -- <file>`, exit 0 each); the foundation check lists no failure in any file of this slice (12 errors remain, all in files this slice does not change).

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/view/gear-editor.test.mjs` | 35 | 28 |
| `tests/view/item-at-least-editor.test.mjs` | 24 | 33 |
| `tests/view/spells-pick.test.mjs` | 29 | 25 |
| `tests/view/pressure-pick.test.mjs` | 23 | 14 |
| `tests/view/repair-pick.test.mjs` | 26 | 20 |
| `tests/view/suppressed-pick.test.mjs` | 3 | 3 |

What changed, in short: each name is imported from the module that defines it (`program-editor.js`, `condition-edits.js`, `rule-sentence.js`, `rule-picks.js`); the picks of an action and of a condition are read through `actionPickGroups` and `conditionPickGroups` (group `.label` replaces the old section `.name`); the targets of an action are read through a local `targetCells` helper over `actionTargetStep` (the same shape the slice 29 commit used); `conditionTargetPick` comes from `rule-picks.ts`. The D-288 and D-290 quotations are brought to their current wording. Two test cases are dropped (see Concerns). `npx prettier --write` was applied to three files and the check passes on all six.

## Checks

Run in the worktree `the worktree's root`:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/gear-editor.test.mjs` | 0 | 10 of 10 pass |
| `npm test -- tests/view/item-at-least-editor.test.mjs` | 0 | 9 of 9 pass |
| `npm test -- tests/view/spells-pick.test.mjs` | 0 | 10 of 10 pass |
| `npm test -- tests/view/pressure-pick.test.mjs` | 0 | 7 of 7 pass |
| `npm test -- tests/view/repair-pick.test.mjs` | 0 | 5 of 5 pass |
| `npm test -- tests/view/suppressed-pick.test.mjs` | 0 | 5 of 5 pass |
| `python -B .the-way/elements/common/foundation_check.py` (before the change) | 1 | 19 errors: 7 in the six files of this slice, 7 in `guidelines/styleguide-browser-view.md` (`D-511` withdrawn), 5 in `tests/sim/condition-marks.test.mjs` |
| same, after the change | 1 | 12 errors: the 7 styleguide and 5 condition-marks ones; none in the six files |
| `npx prettier --check` on the six files | 0 | all pass (after `--write` on three of them) |

Base run (the failing state the slice repairs): the committed versions of the six files were run on the same build with `node --test`, each in a temporary copy, which was removed afterwards. All six exit 1 at import, with `SyntaxError: The requested module '../../dist/browser/view/program-editor.js' does not provide an export named 'actionPick'` (five files) and `... 'conditionFields'` (item-at-least). Logs: `.runs/executor-30/base-*.log`. No new test was written, so no test was seen failing for an assertion; the import failures are the base state.

Logs of the passing runs: `.runs/executor-30/*.log`; foundation check outputs: `.runs/executor-30/fc-base.txt` and `fc-after.txt`.

## Own-work check

- Requirement most likely unmet: the slice's Goal says "keeping every requirement they check". Check: diff each assertion against the base file. Result: every assertion on the spells with their prices, the targets of „Ucisk”, „Napraw”, „Uderz” and „Wyczuj”, the greyed reasons of a suppressed skill and the order of the groups is kept and passes. Two cases are not kept (Concerns, first item).
- The assertion "„Mam co najmniej” stands in the pick right after „Zapas poniżej”" changed shape: the old assertion read one section of five cells; the current D-290 puts „Zapas poniżej” and „Mam co najmniej” in the group Plecak and the rest in Teren. The new assertion checks the group Plecak with its two cells, in that order. The requirement is kept; the expression is what the current decision says.
- Run 2 of the foundation check after the change: no citation failure in the six files.

## Concerns

1. **Two cases dropped.** `conditionFields` was removed by slice 28 (commit `fcbfb6e9`, "the fields of a condition", a function with no caller). Its two cases were dropped: „„Puste” has a target field, and the field order follows it” (gear-editor) and „„Mam co najmniej” has a number and a target in its fields, as „Zapas poniżej” has” (item-at-least). Cost if wrong: the order of a condition's fields (condition, number, target) has no test; a grep of `tests/view` for `conditionTarget`, "field order" and "fields of" found no other check of it, though the search is not exhaustive. The precedent is slice 29's commit, which dropped the same kind of case. If the human wants the requirement kept, a rule-panel test is the place, which this slice does not make.
2. **Behaviour of the tests changed in one assertion** (see Own-work check): the Plecak-group assertion above.

## Choices

- `targetCells` returns null where `actionTargetStep` reports `takesTarget: false`, as the earlier slice's helper does. Rejected: reading `actionTargetPick`, which `rule-picks.ts` does not export (the rule is the slice's own shape). Cost if wrong: none seen; all six files pass.
- Quotations of D-290 use the current sentences: "The pick of an action sets the actions in six named groups …" (with „Wyrzuć” in Zbieranie, as the current text has it), and "The pick of a condition sets the conditions in four named groups …". D-288 is quoted as "A rule's row reads as a sentence".

## Reach beyond the dispatch

- Read `foundations/decisions.md` D-288 only in its first three paragraphs (lines 10582 to about 10590), to check the quotation "A rule's row reads as a sentence". The D-288 entry is not in my Read list; the rest of it is unread.
- Read `src/browser/view/rule-picks.ts`, `program-editor.ts` exports, the signatures in `condition-edits.ts`, `rule-sentence.ts` exports, and the previous slice's commit `4612a128` as a template for the same change. All in the reading the slice names or for the names it uses.

## Working copies

- Temporary copies `tests/view/zz-base-<name>.test.mjs` (six files, committed versions) were made for the base run and removed; `ls tests/view | grep -c zz-base` gives 0.
- `.runs/executor-30/` holds logs and foundation-check outputs; these are outputs, not copies of a checkout, and remain for reading.

## Other places that state what changed

- Search: the tracked files (`git ls-files … | xargs -0 rg -U`) for "sets the conditions in two columns", "The pick of the rule panel sets the actions", `conditionFields`, `ruleFields`. Result: no other match. Nothing outside the six files states the old quotations or the removed names.
- Nothing else changed; no product code, no foundation entry, no guideline.

## Unread material

- `foundations/decisions.md` D-288 (lines 10582 onward): only the first three paragraphs read, see Reach.
- `walkthrough.md` and `ui_check.md`: not read. The change alters no behaviour a user sees (tests only), so no walk applies.
- The frozen task and the plan: not read; not named by the slice's *Read*.
- `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `foundations/decisions.md` D-290 (11008–11048) and D-306 (11122–11140): read whole.

## Searches not found or unclear

- A definition of `conditionFields`, `ruleFields` or `fieldAfter` in `src/browser`: not found (removed by slice 28).
- A test of the field order of a condition's pick: not found in `tests/view` by the terms above.
- The foundation check's 12 remaining errors (styleguide `D-511`, condition-marks `D-300` and `D-491`) belong to later slices; not investigated.
