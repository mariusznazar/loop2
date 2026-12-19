# Executor report — slice 25, "The rows move out of the rule list"

**Status:** done with concerns

## Commits

- `81c4bdcb` refactor: move the row of a rule and the header of a group out of `rule-list.tsx` into `rule-row.tsx` with no change of behaviour (branch `task/edycja-reguly`, worktree `the worktree's root`).

## Files changed

- `src/browser/view/rule-row.tsx` — new file, 621 lines, +621. Holds `RuleRow`, `GroupHeader`, `GroupSection` (exported), `DropLine` (exported), `RowText`, `Gap`, `ConditionLines`, `RuleLines`, `INDENTED_LISTS`, `ruleCountText`, `asksToOpen`, `clickedBody`, `clickedBare`, and the types `RuleListTarget`, `PlaqueRules`, `ListEdits`, `ListParts` (all exported), plus `RowProps` and `GroupProps` (internal). It imports nothing from `rule-list.tsx`.
- `src/browser/view/rule-list.tsx` — −610 / +4 lines (381 lines now). Keeps `RuleListProps`, `RuleListHandlers`, `FocusTarget`, `focusAfterRemove`, `keysOf`, `plaqueRules`, `ListTop`, `RuleListView`. Imports from `./rule-row.js`.
- `src/browser/view/open-rule.ts` — 1 line: `import type { RuleListTarget }` now from `./rule-row.js` instead of `./rule-list.js`. This file is outside the slice's *Change*; I changed it because the *Goal* requires every import to point at the new places and `rule-list.tsx` no longer exports `RuleListTarget`. The orchestrator should note this as changed outside the *Change*.

## Choices

- `RuleListTarget` (used by `open-rule.ts` and by both files) moved to `rule-row.tsx`, since `rule-list.tsx` must not be imported by the new file; the list imports it from there. Rejected: a third file for shared types, which would add a file for four type declarations. Cost if wrong: none found; typecheck passes.
- `ListParts` referred to `RuleListProps["open"]` and `RuleListHandlers["onOpen"]`; both would be imports from `rule-list.tsx`, which the Goal forbids. I wrote the two shapes inline in `ListParts`: `open: { groupId: GroupId; ruleId: number | null } | null` and `onOpen: (target: RuleListTarget) => void`. The shape of `open` is now written in two places (`RuleListProps.open` and `ListParts.open`). Cost if they drift: a type error at the `RuleListView` assignment, which typecheck would show.
- The top-of-file comment of `rule-list.tsx` is unchanged; `rule-row.tsx` got a short Polish header in the file's language, as the repo's other browser-view files do.
- No behaviour change: the code was moved by line ranges and only `export` keywords and the two inline types were edited.

## Checks

Each command was run in the worktree, exit code shown.

- `npm run typecheck` — exit 0.
- `npm test -- tests/view/condition-window.test.mjs` — exit 0 (23 pass, 0 fail).
- `npm test -- tests/view/item-verb-panel.test.mjs` — exit 0 (7 pass, 0 fail).
- `npm test -- tests/view/rule-signs.test.mjs` — exit 0 (6 pass, 0 fail).
- `npm test -- tests/view/rule-editing.test.mjs` — exit 0 (19 pass, 0 fail).
- `npm test -- tests/view/run-screen.test.mjs` — exit 0 (25 pass, 0 fail).
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0 (2 tests OK; no function or file of the *Change* is over the thresholds).
- `npx eslint src/browser/view/rule-list.tsx src/browser/view/rule-row.tsx` — exit 0.
- `npx prettier --check src/browser/view/rule-list.tsx src/browser/view/rule-row.tsx` — exit 0 (after `prettier --write` on both files; `open-rule.ts` also checked, exit 0).
- `python -B .the-way/elements/common/foundation_check.py` — exit 1. None of the reported lines is in a file I changed (`rule-row.tsx`, `rule-list.tsx`, `open-rule.ts`). The failures are in `guidelines/styleguide-browser-view.md` (`D-511` withdrawn, lines 30, 58, 211, 1234, 1256, 1502, 1513) and in tests `tests/sim/condition-marks.test.mjs`, `tests/view/item-at-least-editor.test.mjs`, `tests/view/pressure-pick.test.mjs`, `tests/view/program-editor.test.mjs`. These are not this slice's; they are left for later slices. Log: `.runs/executor-25-foundation.log`.
- Extra check (own-work, not in the *Checks* list): `npm test -- tests/view/rule-drag.test.mjs` — exit 1 (9 pass, 46 fail). `npm test -- tests/view/program-panel.test.mjs` — exit 1 (37 pass, 25 fail). I measured both on the base commit `055b027a` (`HEAD~1`) in a working copy: the same counts (46 and 25 failures), and the same failing names (`diff` of the `✖` lines shows no difference). So these failures stand on the base; they are not this slice's. The failing assertions expect the drag on pointer events and the "+ grupa" wording, which belong to later slices (their test commits are already on the branch). Logs: `.runs/executor-25-rule-drag.test.mjs.log`, `.../.runs/executor-25-program-panel.test.mjs.log`, base logs `.runs/base-rule-drag.test.mjs.log`, `.runs/base-program-panel.test.mjs.log` in the same worktree.
- The full suite (`npm test` with no file) was not run; the cycle runs it.

Note on order: I ran the two extra tests and the commit in one command, so the commit was made before the base measurement. The commit's content is the move itself, and the base measurement confirms the failures predate it.

## Own-work check (section 3)

- Requirement: the rows and the group header move with no change of behaviour, `rule-list.tsx` imports from the new file, the new file imports nothing from `rule-list.tsx`, nothing re-exports, and every import points at the new places.
- Check: (a) `grep` for `rule-list` imports across `src/` and `tests/` — the only importer of a moved name was `open-rule.ts`, now repointed; `program-panel.tsx`, `tests/**` import `RuleListView`, which stays in `rule-list.tsx`. (b) `rule-row.tsx` has no `./rule-list` import (checked by reading the file). (c) The focused view tests above pass, and the two extra tests show the same failures as on the base.
- Result: met. The focused checks pass.

## Walk

The slice alters no behaviour a user sees, so no walk of `walkthrough.md` was required. I did not read `walkthrough.md` or `ui_check.md`: the slice's section leaves no walk and the change alters no screen.

## Reaches beyond the dispatch

- Read the whole `guidelines/styleguide-browser-view.md` (1746 lines, read in three parts) and `guidelines/coding-browser-module.md`, `guidelines/coding.md`, `src/browser/AGENTS.md`, the whole `slice.md`, and `foundations/decisions.md` lines 865–882 (D-425). All are the slice's *Read* or the method's.
- Grep for `rule-list` across the repository, to find importers and stated places (see below).

## Working copies

- `a scratch folder of the main checkout` — a base working copy at `HEAD~1`, made to measure the two extra tests. Its `node_modules` was a junction to the worktree's `node_modules`; I removed the junction first (`rmdir`, without recursion; the worktree's `node_modules` stayed intact), then `git worktree remove --force`, then `git worktree prune`. Removed; the `git worktree list` no longer shows it.
- The files `a scratch folder of the main checkout` and `a scratch folder of the main checkout` are test logs in the ignored `.runs/` directory, not working copies.

## Other places that state what changed

Search: `rg` over the repository (excluding `node_modules`) for `rule-list` and for the names of the moved parts (`RuleRow`, `GroupHeader`, `RuleLines`, `ConditionLines`, `rule-list-body`, `rule-list.tsx`). Found, outside my *Change*, named and not changed:

- `src/browser/program-panel.css` lines 433, 547, 563, 630 — CSS comments naming `rule-list.tsx` as where `ConditionLines`, `rule-list-body` and `rule-list-fold` are written. Those elements now live in `rule-row.tsx`. Stale comments; not changed.
- `guidelines/styleguide-browser-view.md` lines 1507 ("Wzorcem jest kod `src/browser/view/rule-list.tsx`"), 1650 and 1672 (file lists naming `rule-list.tsx` as the editor). Those statements remain true for the list and the editor, but the rows are now in `rule-row.tsx`. Not changed.
- `guidelines/coding-browser-module.md` line 74 — the "Files of this kind" table row `src/browser/view/rule-list.tsx | do not copy`. The new `rule-row.tsx` has no row there; the guideline says a file added after the audit has no row and is not an exemplar. Not changed; the orchestrator should decide whether a row is wanted.
- The comment block of `rule-list.tsx` (lines 1–28) still says "Nothing runs when the module is imported" and describes rows as drawn by the list; the description is still correct for the list, but it does not mention `rule-row.tsx`. Not changed.
- No code repeated between the two files: the `ListParts.open` shape is written in `rule-row.tsx` and in `RuleListProps.open` in `rule-list.tsx` (see Choices).

## Defects left uncorrected

- `tests/view/rule-drag.test.mjs` (46 failing) and `tests/view/program-panel.test.mjs` (25 failing) fail on the base as well. Not this slice's; reported above.
- The foundation check failures listed above (D-511 withdrawn in the styleguide; four test files) are outside this slice's files.

## Unread material

- `.the-way/task-cycle/change/walkthrough.md` and `.the-way/task-cycle/change/ui_check.md` — not read; the slice has no walk and changes no screen (see Walk).
- `guidelines/testing.md` — not read; I wrote no test.
- `foundations/decisions.md` — only lines 865–882 (D-425) read; no other decision was named by the handoff.
- `.runs/task-cycles/edycja-reguly/plan.md` and `task-frozen.md` — not read (not named by my *Read*; the handoff says they are not mine to read).

## Searches not found or unclear

- None of the foundation entries named in the slice ("none named") needed reading.
- The `rule-list` search found no test that asserts the file of a symbol; the tests import `RuleListView` from `rule-list.js`, which stays.
- Unclear: whether `coding-browser-module.md` should get a row for `rule-row.tsx`. Not decided by me.

## Problems observed

- The failing-test state of the branch: `rule-drag` and `program-panel` tests are ahead of the code (test commits before their slices). Measured on the base with identical results; not a regression of this slice.
