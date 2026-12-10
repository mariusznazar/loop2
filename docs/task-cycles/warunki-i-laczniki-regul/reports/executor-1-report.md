# Executor 1 report: slice 1, the editor's two longest files moved apart

**Status:** done

**Commit:** `7dd290d5` on `task/warunki-i-laczniki-regul`, on top of the base `be8dff7a`. Not pushed.

## Files changed

| File | Change | Lines after |
|---|---|---|
| `src/browser/view/program-editor.ts` | -297 net (moved code out, imports and re-exports in) | 761 |
| `src/browser/view/rule-panel.tsx` | -282 net (moved code out, import of `rule-pick.js`) | 612 |
| `src/browser/view/condition-edits.ts` | new, 194 lines | 194 |
| `src/browser/view/rule-sentence.ts` | new, 123 lines | 123 |
| `src/browser/view/rule-pick.tsx` | new, 283 lines | 283 |

Totals of the commit: 629 insertions, 550 deletions. Prettier reflowed a few moved lines (for example the signature of `takesResource`); the moved text is otherwise identical to the base, checked by comparing the base's lines with the new files' lines.

## Where things went

- `condition-edits.ts`: `newCondition`, `conditionAt`, `replaceCondition`, `withConditionKind`, `withConditionResource`, `withConditionPlace`, `withConditionItem`, `withConditionValue`. Also `replaceRules` and `replaceRule` (exported), because `program-editor.ts` needs them too (addRule, removeRule, moveRule, dropRule, withActionKind, withActionResource, withActionItem).
- `rule-sentence.ts`: `conditionSentence`, `actionSentence`, `ruleSentence`, `countText`, `groupSummary`. Also `ResourceAction`, `takesResource`, `namesResource` (exported), because both `program-editor.ts` and the sentences need them.
- `rule-pick.tsx`: `columnsOf`, `drawnColumns`, `cellAfterKey`, `PickGrid`, `NumberRow`. Also `cellsOf`, `FIELD_LABELS` and the type `FieldPick`, which `rule-panel.tsx` uses as well as the moved grid, so they are exported from `rule-pick.tsx`.
- `program-editor.ts` re-exports every name it exported before (the eight withCondition/condition functions and the five sentence functions) from the new files, so no importer changed. No import runs both ways: the new files import nothing from `program-editor.ts` or `rule-panel.tsx`, except `rule-pick.tsx` importing types and `readNumberField` from `program-editor.ts`, which `program-editor.ts` does not import back.

## Checks

- `npm run typecheck` (`node scripts/build.mjs --check`): exit 0.
- `npx eslint` on the five files: exit 0.
- `npx prettier --check` on the five files: exit 0.
- `npm test -- tests/view/program-editor.test.mjs`: 66 pass, 0 fail.
- `npm test -- tests/view/rule-editor.test.mjs`: 87 pass, 0 fail.
- `npm test -- tests/view/rule-window.test.mjs`: 11 pass, 0 fail.
- `npm test -- tests/view/program-panel.test.mjs`: 62 pass, 0 fail.
- `npm test -- tests/view/chronicle-entries.test.mjs`: 16 pass, 0 fail.
- `npm test -- tests/view/end-window-lines.test.mjs`: 12 pass, 0 fail.
- `npm test -- tests/view/now-lines.test.mjs`: 13 pass, 0 fail.
- `npm test -- tests/view/gear-editor.test.mjs`: 11 pass, 0 fail.
- `npm test -- tests/view/item-verb-panel.test.mjs`: 7 pass, 0 fail.
- `npm test -- tests/quality/test_function_and_file_size.py`: 2 tests, OK.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- Not run: the full `npm test` gate (forbidden by the handoff's limits), `instruction-files/check_instructions.py`, the `progression` measurement (forbidden). No walk: the slice changes no behaviour a user sees.

No test was written or changed, and no test file was touched; no invariant test was seen failing, since the slice adds no invariant.

## Choices

- Shared helpers moved to the new file that defines their use, and the old file imports them: `replaceRule`/`replaceRules` into `condition-edits.ts`, `namesResource`/`takesResource` into `rule-sentence.ts`, `cellsOf`/`FIELD_LABELS`/`FieldPick` into `rule-pick.tsx`. Way rejected: a third neutral file for shared helpers. Cost if wrong: none now; a later slice that needs a neutral file can move them.
- The new files' header comments are in Polish, matching the other files of `src/browser/view/`. The moved code keeps its comments unchanged.

## Other places that state what changed

Search: the moved names and both old file names, in every git-tracked file outside `.the-way`, with `rg`.

- `guidelines/styleguide-browser-view.md:1541`: "(`drawnColumns` w `src/browser/view/rule-panel.tsx`)". Now `drawnColumns` is in `src/browser/view/rule-pick.tsx`. Named, not changed: outside this slice's *Change*.
- `src/browser/program-panel.css:427` names `columnsOf` in `rule-panel.tsx`; `columnsOf` is now in `rule-pick.tsx`. Named, not changed.
- `src/browser/program-panel.css:595` names `rule-panel.tsx` for the columns; the claim still holds through `rule-pick.tsx` but the place is not exact. Named, not changed.
- `guidelines/coding-browser-module.md:69,75` list `program-editor.ts` and `rule-panel.tsx` with status `copy`; both files still exist. The three new files are not in its table of files; the table is the guideline's and was not changed (the slice's *Change* does not name it).
- `foundations/decisions.md:4804`, `src/browser/view/rule-window.tsx:10`, `src/browser/view/rule-list.tsx:48` and the `program-editor.js` importers: still true (the files exist and re-export what they use).
- `foundations/part_map.md`: `src/browser/view/**` already covers the new files; the foundation check reports 0 errors.

## Own-work check

- **Requirement most likely missed:** the moved code keeps its behaviour and its exports. The risk is a line changed or dropped while moving, or an export the importers need that did not get re-exported.
- **Check made:** I compared every line of the base versions of `program-editor.ts` and `rule-panel.tsx` (with `export ` stripped) against the five files of the commit (with `export ` stripped), using `sort` and `comm -23` to list base lines absent from the new files.
- **What it showed:** one line only, `function takesResource(kind: ActionKind): kind is ResourceAction["kind"] {`, which Prettier had wrapped over three lines in `rule-sentence.ts`. Every other moved line is present verbatim. The check does not prove order or placement, which the test runs cover.
- **Not checked by this method:** whether a name lost its export. The listed view tests import the re-exported names, and they pass, which is the evidence for it.

## Searches not found or unclear

- Searched for a file-list table in the tests that would need rows for the three new files. Found none. Unclear whether `guidelines/coding-browser-module.md` (its table "Files of this kind") should list `condition-edits.ts`, `rule-sentence.ts` and `rule-pick.tsx`; I did not change it.
- Searched for the stale-reference phrases in the git-tracked files outside `.the-way`, with `rg` over the moved names and both old file names. Found the places listed in "Other places that state what changed". Did not run the search with the whitespace-tolerant `\s+` pattern that the method prescribes for prose phrases; the names searched were single identifiers, so line breaks could hide a match in prose.
- Did not find a foundation entry naming the new files; the part map covers them through `src/browser/view/**`.

## Defects left uncorrected

None observed in the moved code.

## Unread material

- `foundations/decisions.md:865-882` (D-425) and `foundations/invariants.md:1428-1436`: read the entries via the copy in the handoff and by the entry text in `guidelines/coding.md` ("Size of a function and a file"); the full decision text at lines 865-883 was read in part (the Rationale and Verification of D-425 and the invariant `function-and-file-size`).
- `guidelines/styleguide-browser-view.md:1463-1643`: read whole.
- `guidelines/coding-browser-module.md`: read whole.
- `guidelines/coding.md`, `src/browser/AGENTS.md`, `.the-way/task-cycle/change/SKILL.md`, `slice.md`: read whole.
- `task.md` and `plan.md` of the cycle: not read; the handoff's copy of the slice was used as the spec.
- `walkthrough.md`, `ui_check.md`: not read; not needed, since the slice alters no behaviour a user sees.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/SKILL.md` and `slice.md` (the method, as the handoff names).
- `scripts.md` from the user's rules folder, before writing the split script.
- `git.md` from the user's rules folder, before the commit.

## Working copies

- `.runs/executor-1/` (the split script, its logs and copies of the two base files) stood in the worktree's ignored `.runs/`. Removed with `rm -rf` on its full path after the checks. Nothing it held is needed by this report: the commands and results are above.
- No worktree or clone was made.
