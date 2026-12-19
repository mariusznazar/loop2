# Executor report — slice 6, "No mutual import in the editor, and the targets of conditions from the data"

**Status:** done

**Worktree:** `the worktree's root`, branch `task/edycja-reguly`. Pinned `.the-way` checked: `33adedc82603015eea7cce7fbf9cb005dfd78bf4`, equal to the gitlink.

## Commits

- `ac00e86b` refactor: move the pick cell types into `pick-cells.ts`, so the item pick and the program editor stop importing each other
- `a10be88c` refactor: take the conditions that name a target from the data, not from a hand-written list of kinds

## Files changed (added / removed lines)

- `src/browser/view/pick-cells.ts` — new, +24. Holds the types `PickCell` and `PickSection`, moved verbatim from `program-editor.ts` with their docstrings, plus a short header docstring.
- `src/browser/view/program-editor.ts` — ac00e86b: +1 −19 (the two type definitions removed, one `import type` from `./pick-cells.js` added); a10be88c: +9 −8 (`conditionFields` now reads `conditionTarget` from `../sim/action-targets.js`; the import list of that module gained `conditionTarget`).
- `src/browser/view/item-target-pick.ts` — +1 −1 (`PickCell` imported from `./pick-cells.js`; the import of `program-editor.js` is gone).
- `src/browser/view/rule-panel.tsx` — +1 −1 (`PickCell` imported from `./pick-cells.js`, removed from the `program-editor.js` import list).
- `src/browser/view/rule-pick.tsx` — +2 −5 (`PickSection` imported from `./pick-cells.js`; `readNumberField` and `RuleField` still from `./program-editor.js`).

## Checks (command — exit code)

Each `npm test -- <file>` also runs `npm run build` first (the test runner builds `dist/`, which the test files import).

- `npm test -- tests/view/program-editor.test.mjs` — exit 0 (66 of 66 pass)
- `npm test -- tests/view/item-at-least-editor.test.mjs` — exit 0 (10 of 10)
- `npm test -- tests/view/gear-editor.test.mjs` — exit 0 (11 of 11)
- `npm test -- tests/view/condition-window.test.mjs` — exit 0 (22 of 22)
- `npm test -- tests/view/item-verb-panel.test.mjs` — exit 0 (7 of 7)
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0 (2 tests OK; no function or file of the Change is named)
- `npx eslint src/browser/view/program-editor.ts src/browser/view/item-target-pick.ts src/browser/view/pick-cells.ts src/browser/view/rule-panel.tsx src/browser/view/rule-pick.tsx` — exit 0
- `npx prettier --check <the same five files>` — exit 0 (run after the first commit and again after the second)
- `npm run typecheck` — exit 0 (run after each commit)
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 198 errors, all of the kind "the quotation stands in no binding sentence of `D-…`" or a sentence changed by a later slice, in test files and `foundations/invariants.md`. None names a file of this slice's Change (checked by searching the output for the five source paths). Not measured on the base; the errors are in files this slice does not change, so they are later slices'.
- Not run by me: the full suite (`npm test` with no file), `check_instructions.py`, the full foundation gate. Held back for the cycle, as the handoff says.

No test failed, so no run on the base was needed.

## Own-work check (section 3)

- Requirement 1: `item-target-pick.ts` and `program-editor.ts` no longer import each other. Check: `grep` of `item-target-pick.ts` for `program-editor` finds nothing; `program-editor.ts` imports `item-target-pick.js` only, one way. Result: met.
- Requirement 2: each importer of the pick types points at `pick-cells.ts`. Check: grep of `PickCell|PickSection` imports in `src/` — the five importers are `item-target-pick.ts`, `program-editor.ts`, `rule-panel.tsx`, `rule-pick.tsx` (`PickSection`/`PickCell` only), all at `./pick-cells.js`; `program-editor.ts` does not re-export them. Result: met.
- Requirement 3: the kinds that point at a resource, an item or a place come from the data, with no change of output. Check: a node script over the built `dist/` ran `conditionFields` for each of the 12 kinds of `CONDITIONS` and compared "has a `conditionTarget` field" with the old hand list `{hereBelow, itemBelow, itemAtLeast, emptyPlace}`: 0 mismatches. The kinds with a non-`none` target in `src/browser/sim/data/conditions.ts` are exactly those four. Result: met.
- No new test was written: the change keeps behaviour, and the existing tests of `conditionFields` (`gear-editor.test.mjs` asserts the fields of `emptyPlace`, `item-at-least-editor.test.mjs` those of `itemAtLeast`, and `program-editor.test.mjs` imports it) would fail on a wrong target for those kinds. A mutation of the data's `target` for one kind is caught by them; I did not run that mutation.

## Walkthrough

The change alters no behaviour a user sees: it moves types and replaces a list of kinds by the data of the same kinds, with the output checked equal for all 12 kinds. So `walkthrough.md` is not applicable, and `ui_check.md` is not applicable (no screen changes).

## Choices made

- Types in a file of their own: `PickCell` and `PickSection` into `pick-cells.ts`, as the plan's Choice says. Rejected: keeping the types in `item-target-pick.ts` and importing them from there in `program-editor.ts`. Cost of the chosen way: one small file more; cost of the rejected way: the import would still be one-way, but the plan fixed the file.
- Condition targets: `conditionFields` tests `conditionTarget(kind) === "none"` and does not keep the hand list. Rejected: keep the list (cost: a future condition with a target would be missed by it, since the data would say otherwise).
- Left unchanged, as the plan says: the `named` list in `conditionPick` (`hereBelow`, `itemBelow`, `itemAtLeast` — conditions that point at a resource or an item alone, without `emptyPlace`); the per-kind branches of `conditionTargetPick`; the single-kind checks in `cellDescriptions` and `changedProgram` of `rule-panel.tsx`; the checks of the kind in `rule-sentence.ts`.
- Docstrings: the moved docstrings are kept verbatim; the new file's header docstring is in English, as the other docstrings of `program-editor.ts` and `item-target-pick.ts` are.

## Adaptations of section 4

None. The plan and the code agreed: `conditionTarget` from Slice 1 is in `action-targets.ts` as the plan says. I did not compare every range of the dispatch with the file; the files I read matched the names the Change gives.

## Reaches beyond the dispatch (section 1)

- Read the whole of `guidelines/styleguide-browser-view.md` (1746 lines, in three reads), `guidelines/coding.md` and `guidelines/coding-browser-module.md` as the handoff asks. Found nothing that this change must follow beyond the size rule (D-425, checked by the test above) and the file-kind table, which needs no row for a new file that no rule asks to list.
- Read `a note of the author's private notes` and `scripts.md` because a shell hook asked for them before a commit and before a shell command. Used: commit by path, English subject.

## Working copies

None made as working copies. The test logs were first written to the system temp directory by mistake; I moved them into `.runs/executor-6/logs/` and removed that directory (`rm -rf`, by its full path). Nothing is left in the temp directory or in the main checkout.

## Other places that state what changed (section 1)

- Search: `PickCell` and `PickSection` across the repository, outside `.the-way`, `node_modules`, `.runs` and `dist`: code only; the places that import them are the four listed above, all changed. No test imports them. Result: no other place names the old location.
- Search: `program-editor` in `foundations/` and `guidelines/`. Found `foundations/decisions.md:4829` (a `violates:` line: a shared control that imports `program-editor.ts`) — still true, not changed. Found `guidelines/coding-browser-module.md:69`, the table row `program-editor.ts | copy` — still true, not changed.
- The table of `guidelines/coding-browser-module.md` has no row for `pick-cells.ts` and `item-target-pick.ts` (they are not listed there). The styleguide says a file added after the table has no row and is not an exemplar; I did not add a row. Named here, not changed.

## Unread material

- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md` — not read; the method sends to them only for a change of behaviour a user sees, and this slice has none.
- `.runs/task-cycles/edycja-reguly/task-frozen.md` — only line 120 read (the To do line), as the Read of the slice names.
- `.runs/task-cycles/edycja-reguly/plan.md` — not read; the handoff names only the slice's section, which it copies.
- `project-level/technology/reserved_choices.md` — not read; the slice needs no technology choice.
- Foundation decision `D-425` (the size rule) — not read; the size test passed.
- `src/browser/view/rule-window.tsx`, `condition-field.tsx`, `condition-edits.ts`, `rule-sentence.ts` — not read; they are not in the Change, and the slice names no check of them.

## Searches not found or unclear

- None that changed the work. The search for a note on the old location of the pick types found nothing (listed under "Other places").

## Problems observed

- The foundation check exits 1 with 198 errors; none names a file of this slice. Guess, not verified: the errors come from the test lines `decision:` that later slices change. I did not measure it on the base.
