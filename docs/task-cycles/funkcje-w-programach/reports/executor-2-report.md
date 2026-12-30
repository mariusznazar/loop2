# Report: executor of Slice 2

## Status
done with concerns (one file outside the slice's *Change*: `src/browser/view/rule-picks.ts`; one foundation check error that is not from this slice, see below)

## Commits
- `2e799e9fc` refactor: :recycle: ready the program's types and the view for a use of a function (base `4bb560e8f`)

## Files changed (added / removed lines: 162 / 69 in all)
- `guidelines/coding-simulation-module.md` +1
- `src/browser/sim/program-functions.ts` +7 (new)
- `src/browser/sim/types.ts` +33
- `src/browser/view/program-editor.ts` 12, `rule-fault.tsx` 16, `rule-panel.tsx` 71, `rule-pick.tsx` 22, `rule-picks.ts` 29, `rule-row.tsx` 31, `rule-sentence.ts` 9 (lines touched)
- `src/browser/view/rule-editing.tsx`: in *Change*, needed no edit; it passes the rule's action to `actionParts`, which now takes `RuleAction`.

## Checks
All on the final tree.
- `python .runs/heavy/heavy.py -- npm run build`: exit 0
- the slice's eleven test files, `node --test --test-concurrency=2`: exit 0, 202 of 202
- `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`: exit 0
- `python -B -m unittest discover -s tests/quality -p "test_guideline_tables.py"`: exit 0
- beyond the slice: 40 further `tests/view` files that name the touched modules or their openings (`rule-picks`, `item-verb-panel`, `action-suggestion`, `thing-pick` and others): exit 0, 480 of 480
- `npx eslint` on the changed TS files: first run exit 1 (`unbound-method` on the three methods of `pickToggles`), made arrow functions, rerun exit 0; `prettier --check`: clean
- `python -B .the-way/elements/common/foundation_check.py`: 1 error, `foundations/invariants.md:267: program-functions-as-rules reads test and no test cites it`. This slice does not touch `invariants.md` and adds no test; the invariant stands at the slice's base. Not run separately on a copy of the base.
- Not run: full test suite (the cycle's run).

## Own-work check
Requirement: the view is ready for the widening of a rule's action (Slice 3), with no change of behaviour now.
Check: `ProgramRule.action` widened to `RuleAction` for a moment, `npx tsc -p <config> --noEmit` over the five `tsconfig*.json`, then `types.ts` restored (confirmed by the grep and the committed diff).
Result: no error in any view file. The errors left are all in the simulation, for Slice 3 (list in `reports/executor-2-probe.txt`): `sim/camp-pick.ts:423-424`, `sim/camp-programs.ts:173`, `sim/program-check.ts:241`, `sim/understanding.ts:649,651`, `sim/waited-things.ts:53`. These are only the places the compiler sees; code that narrows with a cast or with `"kind" in` shows no error.

## Walk in the running product
None: no rule can hold a use yet, so the change alters no behaviour a user sees. `ui_check.md` and `walkthrough.md` not read for the same reason.

## Choices, with the way rejected and the cost if wrong
- `rule-picks.ts` changed although *Change* does not list it (adaptation, small mismatch): `actionPickGroups` and `actionTargetStep` take a rule's action, and without widening them `rule-pick.tsx` would not compile after Slice 3. A use is treated there as a gone part is: no cell chosen, first group shown, no target step. Rejected: converting a use to a fake gone part in `rule-pick.tsx`. Cost if wrong: a few lines.
- `ProgramFunction.rules` is `ProgramRule[]`. Rejected: a narrower type whose action excludes a use. Cost: after Slice 3 widens `ProgramRule.action`, the type allows a use inside a function, so the program check and the saved-game reader must refuse it (D-1140).
- `actionSentence` gives `""` for a use; the row draws the empty action span with no icon and no time. Unreachable until a rule can hold a use; Slice 7 fills it.
- The part moved out of `RulePanelView` is the opening and folding of picks (`pickToggles`, same file). The function went from 195 to 176 code lines, so Slices 8 and 9 have 24 lines. Rejected: moving the commit of a picked value (`choose`, `commitNumber`). If Slices 8 or 9 add more to the body, that is the next part to move.
- No `ownAction` helper for the repeated `isGonePart(x) || isFunctionUse(x)`: in `program-functions.ts` it would import `gone-parts.ts`, which may itself need the guard in Slice 3 (import cycle).

## Note for later slices
`ruleHoldsGone` / `goneRuleReason`, `CoveringRow`, `NextRule` and the other simulation types still take `Action | GonePart`; view callers of them follow when Slice 3 changes those types.

## Reaches beyond the dispatch
- `src/browser/view/rule-picks.ts`, read whole: see the first choice.

## Working copies
`.runs/executor-2/` (edit scripts, logs, a backup of `types.ts`, a size probe): removed. The probe's output is kept as `reports/executor-2-probe.txt`. No worktree made.

## Other places that state what changed
Searched for the list of simulation modules (`program-lookup.ts` in `.md`, `.py`, `.json`): the table of `guidelines/coding-simulation-module.md` only, where the new file's row is added. Searched `openRow(` and `openAction(`: the hits outside `rule-panel.tsx` are the `acts.openRow` prop call in `condition-field.tsx` and test helpers of their own, none affected. Code taken over: none.

## Unread material
`guidelines/styleguide-browser-view.md` was read whole in two parts; `none` otherwise.

## Searches not found or unclear
none

## Problems observed
The hook `rules-on-demand` refused two Bash calls once each, to show the author's rules for scripts and for git; both calls met the rules and were repeated.
