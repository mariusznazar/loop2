# Report: executor of Slice 8

## Status
done with concerns

Concerns: nothing of this was seen in a browser (no player can have a function before Slice 9), so the two layouts of the new CSS are unchecked; two guideline files were read in part (Unread material).

## Commits and files
- `10fec54e1` feat: :sparkles: change the rules of a function in its unfolded rows
- `08668e5bb` test: :white_check_mark: name the decisions the change of a function holds

Added / removed lines from `d7fbb3bc6`:
- `src/browser/view/function-editing.tsx` 271/0 (new)
- `tests/view/function-editing.test.mjs` 360/0 (new)
- `src/browser/view/rule-row.tsx` 49/37
- `src/browser/view/program-panel.tsx` 30/6
- `src/browser/sim/program-functions.ts` 17/0
- `src/browser/program-functions.css` 16/10
- `src/browser/view/rule-panel.tsx` 16/3
- `src/browser/view/rule-list.tsx` 15/14
- `src/browser/view/rule-drag.ts` 14/6
- `src/browser/view/program-panel-acts.ts` 12/0
- `src/browser/sim/gone-parts.ts` 9/0
- `src/browser/view/open-rule.ts` 9/5
- `src/browser/view/rule-editing.tsx` 9/4
- `src/browser/view/program-panel-parts.ts` 8/1
- `src/browser/sim/function-acts.ts` 6/5
- `src/browser/view/function-rows.tsx` 5/21
- `src/browser/view/program-editor.ts` 1/9

Outside the slice's *Change*: `program-functions.ts`, `gone-parts.ts`, `rule-drag.ts`, `rule-editing.tsx`, `rule-list.tsx`, `rule-panel.tsx`, `rule-row.tsx`. Reasons are under Choices.

## Checks
- Test written first: `heavy.py -- node --test --test-concurrency=2 tests/view/function-editing.test.mjs` against stubs of `usersSentence` and `ownMark`: 8 of 11 failed on assertions, 3 passed (exit code hidden by the pipe to grep). The 3: no sentence on the copy, and two cases of the outer drag. The two drag cases were then rewritten, and each was seen failing under a probe.
- Probes in `rule-drag.ts`: without `:scope >` the case "takes no place inside it" fails; without the `.rule-inner` step the case "end of a group" fails. Probe in `rule-panel.tsx`: without `ownMark` the marks case fails. All restored.
- The case "a program of the list shown beside a map run" was added after the code and not seen failing.
- `heavy.py -- npm run build`: exit 0.
- The slice's eight view test files through `heavy.py -- node --test --test-concurrency=2 ...`: 236 pass, 0 fail.
- 15 further test files of the touched code (`program-editor`, `program-panel-advice`, `rule-signs`, `rule-plaques`, `rule-fault`, `rule-fault-both`, `rule-pick-view`, `rule-panel-descriptions`, `gear-rule-panel`, `condition-lines`, `page-programs`; sim `function-acts`, `function-copy`, `gone-parts`, `program-functions`): 205 pass, 0 fail.
- `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`: OK.
- `test_quality_invariants.py` through `heavy.py`: 8 tests OK.
- `npx eslint src/browser tests/view/function-editing.test.mjs`: exit 0 (one unused import found first and removed).
- `npx prettier --check src tests`: clean.
- `foundation_check.py`: 0 errors (first run after adding the `decision:` lines: 3 errors, quotations not starting a sentence; fixed).
- `check_instructions.py`: 0 errors, 0 warnings.
- After the second commit's comment-only lines: the new test file 13 pass (run before the quotation fix), prettier and foundation check after it.
- Not run: the full gate and whole `tests/view` or `tests/sim` (machine limits).

## Own-work check
Requirement most at risk: one editor serves two owners, and a change must not reach the wrong one. Check: cases for the copy (list untouched), for Programy (list changed, program not written), and for a saved program shown on the run screen while a map run goes (list changed, copy untouched). All pass. That zeroed progress and "acts from the next choice" come from `editFunctionInCopy` of Slice 5, not re-tested here; the view test asserts only the unsaved change.

## Walk and screenshot
Not performed. The slice's *Goal* leaves the walk of To do, items 8 and 18, to Slice 9, and no screen a player can reach shows anything new. Screenshot and both-layout check: unchecked for the same reason (the saved game holds no function before Slice 13). Slice 9 should look at: indentation of the inner rows and „+ reguła”, the sentence „Używają jej” and its wrapping, the drag inside a function, in both layouts.

## Choices (way rejected; cost if wrong)
- The function as a program bears the composed numbers of the use (`innerRuleId`) as rule ids, turned back to inner numbers on commit. Rejected: inner numbers with translation in the drag, marks, focus and signs. Cost: one added rule bears a plain number until converted.
- Its group id is `-user`, unique per use. Rejected: a constant id, which would not tell two uses apart and would meet group 1 of the program.
- `RulePanelView` takes `within` (number and condition of the use). **Slice 9: `within !== undefined` is where the pick must leave out the group „Funkcje”**; the prop is not yet passed to `ActionPickView`, since no such group exists.
- `ownMark` in `program-functions.ts`: the marks beside conditions are judged on the joined condition, so the editing takes the function's own part. Without it the marks stand beside the wrong conditions.
- The sentence „Używają jej” stands wherever a saved program is shown, also on the run screen beside a map run, since a change there goes to the list. Rejected: Programy only.
- Wording not given by the task: one program „Używa jej: A (reguła 1.1). Zmiana działa w tym programie.”; three or more „… we wszystkich.”; several uses in one program „(reguły 1.1, 1.2 i 1.3)”.
- `groupHoldsGone` moved to `gone-parts.ts`, used by the view and by `makeRefusal`. Rejected: the view importing it from `function-acts.ts`.
- `DropLine` moved to `rule-row.tsx`; the `inner` prop of `RuleRow` is gone, so every row opens.
- `rule-drag.ts`: rows of a group are read with `:scope >`, an inner list is its own only group (`data-rules-of`), and the end of a group lies under an unfolded function standing last (without it the line stood between the use row and its rules, a gap left by Slice 7).
- The move hint of a drag inside a function goes to `editFunctionInCopy`'s act with the composed id of the use it was moved in. The chronicle writes nothing for a function change until Slice 12 (the program compares equal; it does not fail on the hint, as read in `copyChangeTexts`).

## Adaptations
- The *Goal* names `function-copy.ts` for the act of the copy; the act is `editFunctionInCopy` in `function-acts.ts`.

## Reaches beyond the dispatch
- `plan.md`: searched for "chronicle" and the slice headings, to see whether the chronicle is this slice's (answer 2 and D-292); it is Slice 12's.
- `.the-way/task-cycle/change/slice.md`, `ui_check.md`, `walkthrough.md`, as the method requires.

## Working copies
- `.runs/executor-8/` held one edit script; removed, with the directory.
- Against the rule, an edit script and two backups for the probes first stood in the session's scratch directory (`edit.py`, `rule-drag.keep`, `rule-panel.keep` under `a directory of the session outside the repository`); removed.

## Other places that state what changed
- Changed: the header of `function-rows.tsx` ("rules of a function are only read here"), the comments of `program-functions.css`, `rule-row.tsx`, `rule-list.tsx`, `rule-drag.ts`, `editingCrumb`.
- Searched: `only (be )?read here`, `only read:`, `are only read`, `groupHoldsGone` over the files git lists without `.the-way`. No other place states the old behaviour (`balance/overlay.mjs:4` matches the words about another thing).
- Repeats: `function-editing.tsx` builds a one-group program as `asProgram` in `src/browser/sim/program-check.ts` does, and `contentOf` mirrors the one there. Left apart: that pair reads unchecked input and keeps inner ids under an empty name; the view's bears composed ids and the function's name.

## Unread material
- `guidelines/styleguide-browser-view.md`: read in part (Roles; rules from the start to "Every value with its source", in part of that one; "A stylesheet of its own", both layout rules, "Nothing scrolls to the side", "touch target", "A change is checked in both layouts", "A name typed by the player", "Focus does not fall", "Program editor", "The screen Programy").
- `guidelines/testing.md`: read in part ("Choosing the level" to "Behaviour, not implementation", "Tests on a document imitation", start of "Test files in the gate").
- `src/browser/view/rule-row.tsx` (imports) and `src/browser/sim/gone-parts.ts` were not read whole before the change.
- `coding.md`, `coding-browser-module.md`, `src/browser/AGENTS.md`: whole.

## Searches not found or unclear
none

## Problems observed
- One of my own commands (`cat >` with no input) hung and was stopped; it left an empty `.runs/executor-8-lines.py`, removed.
