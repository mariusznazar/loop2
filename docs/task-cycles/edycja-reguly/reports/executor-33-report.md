# Executor report — slice 33, "The table of files of the guidelines of the browser module"

**Status:** done with concerns

## Commits and files changed

- `53dd57eb` docs: table of files in `guidelines/coding-browser-module.md`, +7 / −0.

## What the slice changed

- `guidelines/coding-browser-module.md`, table *Files of this kind*: 7 rows added, in alphabetical position, each with `—` in *Decision*:
  - `src/browser/view/open-rule.ts` — `do not copy`
  - `src/browser/view/pick-cells.ts` — `copy`
  - `src/browser/view/program-head.tsx` — `copy`
  - `src/browser/view/program-panel-parts.ts` — `copy`
  - `src/browser/view/rule-editing.tsx` — `do not copy`
  - `src/browser/view/rule-picks.ts` — `copy`
  - `src/browser/view/rule-row.tsx` — `copy`
- No row was removed. The table never held a row for `rule-window.tsx`, which the Goal names; the file is deleted on this branch (`git diff --name-status` shows `D src/browser/view/rule-window.tsx`). The row that the To do 17 names, `rule-panel.tsx` (status `copy`), stays because that file still exists and is tracked.
- The rule's list of shared controls (*Kontrolki i ich aktualizacja*) needed no change. Every name it lists still exists as an export in `src/browser/view/controls/`. Nothing was added to or removed from `controls/` on this branch, and the four changed control files (`react-hint.tsx`, `react-more-menu.tsx`, `react-pick-cell.tsx`, and the styles file) changed behaviour and props only, not names. Its list of `kind` and `variant` values also still matches `react-button.tsx`.

## Judgment behind the two `do not copy` statuses

The status rule is in `product-guidelines/coding/kinds.md`: `do not copy` for a file that breaks a rule the product holds, with the place of the break, and `copy` for every other file.

- `src/browser/view/rule-editing.tsx:298` has a `useEffect` with no dependency list. It reads `stands`, `tracker` and `panel`. The rule *Efekty* in `coding-browser-module.md` says every reactive value an Effect reads stands on its dependency list.
- `src/browser/view/open-rule.ts:125` has a `useLayoutEffect` with no dependency list (the closing `});` is at line 177). Its comment says it runs "after each drawing", which is a deliberate choice, but the rule has no exception for it.

These two are my reading of the rule, not an audit. Whether an every-render Effect counts as a break is a judgment the orchestrator or the audit may reverse. If it reverses, both rows become `copy`.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 1 | 12 errors, none in `guidelines/coding-browser-module.md`. Seven are `D-511 is withdrawn` in `guidelines/styleguide-browser-view.md` (lines 30, 58, 211, 1234, 1256, 1502, 1513). Five are quotations in `tests/sim/condition-marks.test.mjs` (lines 46, 61, 62, 83, 95). Not my files; not measured on the base. |
| Instruction files | `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 3 warnings, 128 info. The warnings were not inspected. |

The check of the Goal is the foundation check. Its line for `guidelines/coding-browser-module.md` shows no failure.

No test was written, and no product code changed, so no test was run.

## Own-work check (section 3)

- Requirement: the table lists the seven files with a status, the `rule-window.tsx` row is gone, and the controls rule says nothing false.
- Check: `grep -c rule-window guidelines/coding-browser-module.md` returned 0, and the seven new rows are present. I compared the controls rule's names against the `export` lines of `src/browser/view/controls/`.
- Showed: all met, with the status judgment above as the one open point.

## Working copies

None made. The `.runs/executor-33-*.txt` outputs were removed after I read them.

## Walk

None. The change alters no behaviour a user sees.

## Reaches beyond the dispatch

- `.the-way/product-guidelines/coding/SKILL.md`, read whole as the handoff says.
- `.the-way/product-guidelines/coding/template.md`, read whole: the *Files of this kind* form and status values come from it.
- `.the-way/product-guidelines/coding/kinds.md`, read whole: the rule for choosing `copy` against `do not copy`. The route of one kind says read only this file of the coding step, so I did not read `starting_set.md`, `research.md`, `trial_run.md` or `audit_end.md`.
- `src/browser/view/controls/*.tsx` export lines, and the diff of `controls/` and `styles.css` against the merge base, to check the controls rule.
- `git log` and `git diff --name-status` against `git merge-base main HEAD`, which is `d2bed2fb`, to see which files the change added or deleted.

## Other places that state what changed

Search: `rule-window` through the tracked files, with a Grep over `guidelines/` and `foundations/part_map.md`, and the list of files the change added or deleted.

- **Changed:** `guidelines/coding-browser-module.md`, the table, as above.
- **Named, not changed (outside my *Change*):**
  - `guidelines/styleguide-browser-view.md:1518` says "Wzorcem jest kod `src/browser/view/rule-window.tsx` i `src/browser/view/rule-panel.tsx`". The first file no longer exists.
  - `guidelines/styleguide-browser-view.md:1650` lists the editor's "okno reguły `src/browser/view/rule-window.tsx`".
  - `guidelines/styleguide-browser-view.md:1672` repeats the same reference.
  - The styleguide's rules that name the rule window in prose are the subject of the To do 16 and 17 passages, not this slice.
- **Named, not changed:** the `guidelines/testing.md` row for `descriptions-setting.ts` (To do 17, second half) is not this slice's.

## Unread material

- `.runs/task-cycles/edycja-reguly/task-frozen.md` lines 118 and 129 were read as lines 110–139, including the acceptance criteria. The Goal's *Read* range is covered.
- Within `guidelines/coding-browser-module.md`, I read the whole file, and the seven new files only by grep and by the two effects. I did not read those seven files whole. The status judgment for the other five rests on grep, not a full read.
- `src/browser/view/rule-panel.tsx` and `rule-list.tsx`, rows that stay, were not read.

## Searches not found or unclear

- `rule-window` in `guidelines/coding-browser-module.md`: not found. The Goal and the handoff expect a row. The To do 17 names `rule-panel.tsx`, which the table has. I took the table as it stands.
- The mismatch between the Goal's "loses the row of rule-window.tsx" and the table's content is a small one per `slice.md`. I adapted to the code and report it here.
- Whether an Effect with no dependency list breaks *Efekty* is unclear to me. See the judgment above.
- The three warnings from `check_instructions.py` are not inspected.
