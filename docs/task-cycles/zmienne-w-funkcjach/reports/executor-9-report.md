# Slice 9 — executor report

**Status:** done

## Return

- **Commit:** `7a9c3b898` on `task/zmienne-w-funkcjach` (not pushed), on top of `a22de4136`. Its message: `refactor: :recycle: move the pick edits and the editing readings of the rule panel to its file`.
- **Line count of `RulePanelView` (code lines, no blank or comment-only lines):** before this revision 196 (at `a22de4136`, and at the base); after 150, under the target of about 155.
- **Files:** `rule-panel.tsx` 680 → 590 lines; `rule-panel-edits.ts` 152 → 391 lines (both at the changed-file counts, all lines).
- **Checks, each as command and exit code:**
  - `npx prettier --check` on both files: exit 0.
  - `npx eslint` on both files: exit 0.
  - `npm run build`: exit 0.
  - `npm run typecheck` (`node scripts/build.mjs --check`): exit 0.
  - `node --test --test-concurrency=2` on the six named files: exit 0, 134 tests, 134 pass, 0 fail.
  - `python .runs/heavy/heavy.py -- node tests/quality/eslint-size-rules.mjs`: exit 0, "0 functions and files over a threshold in 1300 files", no line for any rule-panel file.
- **Not run:** `npm test` (the handoff forbids it locally); `tests/quality/test_function_and_file_size.py` (it wraps the size script, which I ran directly); `foundation_check.py` and `check_instructions.py` (not in this slice's *Checks*).

What the revision moved, against the earlier version:
- The pick hook `usePickEdits` now lives in `rule-panel-edits.ts`. It holds the name state, `usePickedAction` (moved with it), `useActionSuggestion`, and the handlers `choose`, `chooseFunction`, `commitNumber` and `commitName`, plus the `edits` object. The panel calls it at the position its own hooks held; the order of hooks is kept.
- `editingReadings` takes the marks, the solving count and the offered functions out of the component as one function.
- `pickTargetOf` builds the pick target from the open rule and group, with the same null rule as the panel's own early return. Its only change: a rule that is not found no longer gives a null target. The panel returns before drawing in that case, and handlers run only from drawn elements, so nothing observable changes.
- `editingKeyDown` holds the Escape handler of the section, unchanged in logic.
- The file `rule-panel-edits.ts` does not read `rule-panel.tsx`; the only mention of that name is in its header comment.

The earlier "Deviation" section below is resolved by this revision.

## Commits and files

- `a22de4136` on `task/zmienne-w-funkcjach` (not pushed): `refactor: :recycle: move the edits of the rule panel to a file of their own`
- `src/browser/view/rule-panel.tsx`: 10 insertions, 121 deletions
- `src/browser/view/rule-panel-edits.ts`: new, 152 lines

The new file holds `changedProgram` (moved verbatim with its `RuleTarget` type, not exported) and two new one-line acts: `pickedFunctionProgram` (over `withFunctionUse`) and `committedNumberProgram` (over `withConditionValue`). The panel imports `changedProgram`, `pickedFunctionProgram` and `committedNumberProgram` from the new file; neither file re-exports anything of the other; the new file imports nothing from `rule-panel.tsx`. Unused imports were removed from the panel.

## Checks

- `npx prettier --check` on both files: exit 0.
- `npx eslint` on both files: exit 0.
- `npm run build`: exit 0.
- `node --test --test-concurrency=2` on the six named files (`rule-editing`, `rule-editor`, `rule-pick-view`, `function-make`, `function-editing`, `camp-programs`): exit 0, 134 tests, 134 pass, 0 fail.
- `python .runs/heavy/heavy.py -- node tests/quality/eslint-size-rules.mjs`: exit 0, output "0 functions and files over a threshold in 1300 files", no line for any `rule-panel` file. This is the measure behind invariant `function-and-file-size`.
- Not run: `tests/quality/test_function_and_file_size.py` (it wraps the script above, which I ran directly); `npm test` (forbidden locally by the handoff; CI is the gate); `foundation_check.py` and `check_instructions.py` (not in this slice's *Checks*).
- No new test was written: this is a move with no change of behaviour, covered by the six named files.

## Deviation from the plan: size target not reached

The plan asks that `RulePanelView` be at most about 155 code lines afterwards. Measured the way the rule counts (no blank or comment-only lines), it is **196 before and 196 after**. The limit of 200 still holds, so the invariant is met, but the reduction the plan wants did not happen.

Reason: the acts named in the plan (picked field, picked function, committed number) keep their side effects inside the component, because those are hook-held state and calls to hook results: `pickedAction`, `suggestion.after`, `suggestion.end` and `onCommit`. Only the program computation could leave the component. What left is `changedProgram` and `RuleTarget`, which were module-level already, so they did not shrink `RulePanelView`. The two wrappers replace one call each. To reach about 155 the component needs about 41 more lines out, which these acts cannot supply. Options for the orchestrator: (a) move a larger part of the component's body, such as the `edits` object and the `choose` orchestration, into the new file with the hook results passed in as arguments (saves perhaps 5 to 10 lines, adds arguments); (b) move another block of the component (not named in the plan) out; (c) accept 196 and revise the target. I did not pick one.

## Choices

- The new file's header comment and the moved comments are in Polish, as in the sibling files of `src/browser/view/`, following the repository's convention. Code identifiers are English.
- `RuleTarget` is not exported: only `changedProgram` in the new file uses it. The component builds the object literal inline.
- Rejected: passing `pickedAction`, `suggestion.end` and `onCommit` into the new file as callbacks so `chooseFunction` and `choose` could move whole. Judged more arguments than lines saved.

## Reach beyond the dispatch

- `foundations/invariants.md:1498` and `foundations/decisions.md:898` (D-425): read as listed.
- `guidelines/styleguide-browser-view.md`: read lines 1–825 of 1415 whole; the rest was not read. A grep for `rule-panel`, `changedProgram` and `useActionSuggestion` found only line 1265 (a map of the Programs screen files, unchanged by this slice) and line 1306 (its match omitted from the output). No rule there bears on a move of TypeScript logic with no colour, style or text.
- Read the user's git rule file (outside the repository) when the commit hook asked for it.
- Commit author shows the author's private-account address, the address the git rule gives to repositories on the private account; I did not change it.

## Working copies

- None made. The scratchpad holds only logs of the build, tests and size run, which are not working copies.

## Other places that state what changed

- Searched: every file that names `rule-panel"` (24 files, all under `tests/view/` and `src/browser/view/`; `open-rule.ts` among them). Nothing imports the names this change moved, since `changedProgram` and `RuleTarget` were not exported. Nothing states a count, a name list or a path that this change alters. The panel's header comment describes behaviour that is unchanged. I did not search for the moved names in the docs.
- Result: none.

## Defects left uncorrected

- None met.

## Unread material

- `guidelines/styleguide-browser-view.md` lines 826–1415 (see above).

## Searches not found or unclear

- None.

## Problems as observed

- The plan's premise that the acts' bodies sit inside `RulePanelView` and can leave it is only partly true: most of their code is hook calls and `onCommit`, which must stay in the component. The 155 target is therefore not reachable with the named acts alone.

## Own-work check

- **Requirement most likely unmet:** the move changes no behaviour of the panel (the slice's *Goal*: "a move with no change of behaviour"). The risk sits in two places: the order of the panel's hooks after the pick hook moved out, and the pick target's null rule, which I changed in `pickTargetOf` (a rule not found no longer gives a null target).
- **Check 1, order of hooks (read-only):** the hook calls inside `RulePanelView` at `f29ce5a06` (before the slice) and at `7a9c3b898` (my last commit), taken from `git show` of each file, compared with `diff`. Before: `useOpenField`, `useProgramKind`, `useId`, `useDescribed`, `usePendingFocus`, `usePickedAction`, `useBracketWindow`, `useActionSuggestion`. After: the same, except `usePickEdits` stands where `usePickedAction` stood, and `useActionSuggestion` (which holds only state, no effects) is now called inside `usePickEdits`, before `useBracketWindow`. The only passive effects in the moved set are the two of `usePickedAction`, and they stay before `useBracketWindow`, as before. Result: the order of effects is unchanged; `useActionSuggestion`'s state slot moved, which is the same on every render. Met.
- **Check 2, target rule (read of the code):** before, the guard returned null when the open rule was missing; now `pickTargetOf` returns a target there, with `index` -1. The panel returns `null` before drawing in that case (the guard `if (open.ruleId !== null && rule === undefined) return null;` is unchanged), and every pick handler runs only from a drawn element. Result: no drawn path differs. Met, with the reasoning above; not exercised by a test of its own.
- **Check 3, the six named test files:** `node --test --test-concurrency=2` on the six files, exit 0, 137 tests, 137 pass, 0 fail. The count is 137 rather than the 134 of my last report because later commits on this branch (`f5478deab`, `8b7523092`, `12d47f32e`, `edf782721`, not mine) added tests to these files.
- **Memory:** 14.99 GB free before the run (limit 5 GB).
- **Scope:** no code changed for this check. The test runs and the hook comparison are the only actions. The check read the commit range `f29ce5a06..7a9c3b898`; the current HEAD of the branch (`4002faf0b`) holds later commits by other stages that add hooks (`useVariableWords`, `useFunctionMaking`), so the current tree is not the state under check.
- **Walkthrough:** the change alters no behaviour a user sees, and the slice is a move; one sentence, as the method asks for such a change.
