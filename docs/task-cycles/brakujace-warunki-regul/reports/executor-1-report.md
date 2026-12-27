# Slice 1 — room in `program.ts` and an editor that reads the data

**Status:** done

## Files and commits

Commit `b16fb645` `refactor: :recycle: move the places of the gear out of the program and make conditions from their data` (not pushed).

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/gear-places.ts` (new) | 35 | 0 |
| `src/browser/sim/program.ts` | 2 | 30 |
| `src/browser/sim/program-check.ts` (import only) | 2 | 1 |
| `src/browser/view/condition-edits.ts` | 33 | 44 |
| `src/browser/view/rule-picks.ts` | 4 | 5 |
| `guidelines/coding-simulation-module.md` | 1 | 0 |

- `fittedPlaces` and `placeHasEmptySlot` (now exported) stand in `gear-places.ts` with their comments. `program.ts` re-exports neither, and the new file takes nothing from `program.ts`.
- `newCondition` is made from `conditionTarget` and `conditionNumber`; no kind is named in it. `withConditionResource`, `withConditionPlace`, `withConditionItem` and `conditionTargetPick` go by the field the condition holds (`resource`, `place`, `item`).

## Checks

Each test as `python ../../heavy/heavy.py -- npm test -- <file>`, run after `git add` of the new file, in one background script, one file after another.

| Command or file | Exit | Result |
|---|---|---|
| `heavy.py -- npm run typecheck` | 0 | |
| `tests/sim/gear-condition.test.mjs` | 0 | 5 pass |
| `tests/sim/program-closed-lists.test.mjs` | 0 | 5 pass |
| `tests/view/gear-editor.test.mjs` | 0 | 10 pass |
| `tests/view/program-editor.test.mjs` | 0 | 61 pass |
| `tests/view/condition-edits.test.mjs` | 0 | 23 pass |
| `tests/view/item-at-least-editor.test.mjs` | 0 | 9 pass |
| `tests/view/gone-part-edits.test.mjs` | 0 | 13 pass |
| `tests/view/extraction-pick.test.mjs` | 0 | 6 pass |
| `tests/view/rule-picks.test.mjs` | 0 | 15 pass |
| `tests/view/rule-panel-descriptions.test.mjs` | 0 | 4 pass |
| `tests/sim/simulation-inputs.test.mjs` | 0 | 2 pass |
| `tests/quality/test_function_and_file_size.py` | 0 | 2 tests |
| `tests/quality/test_guideline_tables.py` | 0 | 2 tests |
| `tests/invariants/test_simulation_isolation.py` | 0 | 6 tests |
| `tests/invariants/test_cross_part_imports.py` | 0 | 11 tests |
| `npx eslint` on the five TypeScript files | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 121 errors, the same lines on the slice's base |

The foundation check was compared with a run in a worktree of the base (commit `142c371a`, `.the-way` at `bc3ad67e`): the sorted outputs are identical, exit 1 on both. The lines read are "the quotation stands in no binding sentence of `D-…`" in test files. It is not a failure of this slice.

No test was written first: the slice changes no behaviour. Not run: the full gate (CI's), and the Prettier check of the quality tests (`prettier --write` was run on the five files).

## Own-work check

- Requirement most likely not met: the editor makes every kind of today's data as before, and a kind added to the data alone gets its condition.
- Check: a probe on the built `dist` calling `withConditionKind` for each of the 12 kinds other than `always`, compared as JSON text (key order included) with literals written from the old cases; `itemBelow` with `["berry"]` and with `[]`; two kinds added to `CONDITIONS` in the probe (no target with a number, item target with a number and no `defaultItem`).
- Result: exit 0, all equal; the added kinds gave `{kind, value: 7}` and `{kind, item: "berry", value: 2}`.

## Walk

The change alters no behaviour a user sees: it moves two functions and rewrites how the editor builds and edits a condition, with the same result for every kind of today's data.

## Choices

1. A kind with no target and no number gives `{kind}`, and one with a number gives `{kind, value}`, from the data alone. Before, a kind the editor did not name gave no condition. Rejected: keeping the list of kinds, which the goal removes. Cost if wrong: a kind added to the data and not to the program check would be made by the editor and then refused by the check.
2. `newCondition` uses `as Condition`, so the compiler no longer checks the shape of each kind there. **For the later slices:** a kind, or a new field such as a direction, that needs more than `kind`, `value`, `resource`, `item` or `place` would be built without it and typecheck would say nothing. Rejected: a case per kind, which keeps the check and keeps the kinds named.
3. The edits test the field the condition holds (`"item" in previous`) instead of `conditionTarget(previous.kind)`, because the field narrows the type. Cost if wrong: small; the two agree for every kind of the data.

## Reaches beyond the dispatch

- `src/browser/sim/data/conditions.ts` (whole), `conditionTarget` in `src/browser/sim/action-targets.ts`, `Condition` in `src/browser/sim/types.ts`: the data the editor now reads.
- Head of `tests/sim/simulation-inputs.test.mjs` and of `tests/view/gear-editor.test.mjs`: whether a newly exported function or a kind is listed by name.
- End of `scripts/test.py`: how the one command takes a file.
- A search hit on the title of D-423 (not read further).

## Working copies

`.runs/executor-1/` held the base worktree (`base`), the probe, the check script and its log; the worktree was removed with `git worktree remove --force` and `git worktree prune`, then the directory was removed. One edit script stood at `.runs/executor-1-edit.py` and was removed. No remainder.

## Other places that state what changed

- Searched (repository without `.the-way`, across line breaks): `newCondition`, `fittedPlaces`, `placeHasEmptySlot`, `condition-edits.ts`, "the editor names it", "before the editor". Found no other place that states where the two functions lie or how the editor makes a condition; `src/browser/view/condition-field.tsx:18` names `condition-edits.ts` for its paths only, which stays true.
- Named only, outside the *Change*: these places of the view still name kinds of condition one by one, so a later slice that removes or renames a kind will meet them: `src/browser/view/rule-panel.tsx` (about lines 170 and 178), `src/browser/view/rule-pick.tsx:265`, `src/browser/view/rule-sentence.ts` (lines 75, 85, 92), `src/browser/view/combat-line.ts` (lines 92-96).
- Repeats taken over: none.

**Unread material:** none. The section's *Read* names no passage of the task, so `task.md` was not opened.

**Searches not found or unclear:** none
