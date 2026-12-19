Status: done with concerns

# Executor report — slice 6, the program panel without the stack of hints

Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"; `slice.md` read whole. Base `b873a925`, branch `task/samouczek`, worktree `the worktree of the task (the repository root)`.

## Commits

- `d11d4491` refactor: :recycle: the program panel holds no hint of the old tutorial

## Files changed

- `src/browser/view/program-panel.tsx`: +5 / −97 lines.
- `tests/view/hints-program-panel.test.mjs`: deleted (−1645 lines), staged with `git rm` and committed in the same commit.

What the change removes from `program-panel.tsx`:
- the stack of hints of the program's column (`COLUMN_ORDER`, `columnHints`, `ColumnHints`, and the `ReactHints` and `HINTS` imports);
- the reading of the tracker (`useStandingHints` for the column, `useEditingHint` and its `hint={…}` prop to `RulePanelView`, `endRunEditingHints` and its call in `update`, the `hints` prop through `ProgramPanelViewProps` and `draw`, the `PanelHints` type, and the `hints?` field of `ProgramPanelControls`);
- the comments that spoke of the stack and the tracker, and the D-517 reference at the editing branch of the view.

`rule-editing.tsx` is untouched: `useEditingHint`, `endRunEditingHints` and `EditingHintTracker` stay there for slice 7, as the slice says.

Why the change is invisible to a player: `run-entry.ts` and `programs-entry.ts` build the panel from `createProgramPanelActs`, which returns no `hints` (grep of `program-panel-acts.ts` finds only a comment). So in the running product the removed branches were never reached.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Focused, slice | `npm test -- tests/view/program-panel.test.mjs` | 0 | 62 pass, 0 fail (about 8 s) |
| Focused, slice | `npm test -- tests/view/rule-editing.test.mjs` | 0 | 19 pass, 0 fail |
| Focused, slice | `npm test -- tests/view/program-list.test.mjs` | 0 | 27 pass, 0 fail |
| Reach (panel built directly) | `npm test -- tests/view/condition-lines.test.mjs` | 0 | pass |
| Type check | `npm run typecheck` (`node scripts/build.mjs --check`) | 0 | passes |

No check failed, so no test was measured on the base. Not run: the full gate `npm test` (no agent of the cycle runs it), and `python -B .the-way/elements/common/foundation_check.py` (the slice names no foundation check, and no foundation entry was written). Each run finished in well under 15 minutes.

## Own-work check

Requirement (slice Goal): `program-panel.tsx` holds no hint of the old tutorial, and the test file is deleted.

Check: grep of `program-panel.tsx` for `hint`, `Hint`, `D-517`, `endRunEditingHints`, `useEditingHint`, `useStandingHints`, `HINTS`, `ReactHints`; the only `mapRunEnded` left is the import used by the panel's own logic (`canSwitchTo`, `startsNewCopy`), not a hint. Result: no hint code left. The three slice checks and the two reach checks pass.

Deletion reason for the test file (testing guideline "Changing an existing test" asks for a reason on the requirement side with its source): the frozen task, `.runs/task-cycles/samouczek/task-frozen.md` line 42 (To do, item 1, last bullet), which removes `hints-program-panel.test.mjs`; its cases all stood on the removed stack.

No new test was written: the change is a removal, and the slice names no new behaviour. No mutation run (the browser-view part does not adopt the mutation tool for this change; D-94 applies only when a view bug passes tests and review).

## Walk of `walkthrough.md`

The change alters no behaviour a user sees: the removed branches are not reached in the running product (see above), so no walk is required. `ui_check.md` is not read for the same reason.

## Concern left for the orchestrator (outside my *Change*)

The head's required slot `hintStack` is still in `src/browser/view/program-head.tsx` (prop at lines 117–118, component doc at 139, render slot at 304–305, header comment at line 5 mentions "hints of the column"). The panel now passes `hintStack={null}`. Recommendation: remove the prop and the slot in `program-head.tsx` in slice 7 or a follow-up, since the panel is its only caller. I did not change it: it is not in my *Change*.

## Other places that state what changed

Search: `git ls-files` (excluding `.the-way`) through `rg -U` for `hints-program-panel`, the column-stack phrases (`stos podpowiedzi`, `stack of the hints`, `hintStack`, `podpowiedzi kolumny`, `hint column`, `column of the program`), and the words of the removed code.

Changed by me: the header comment and the D-517 comment of `program-panel.tsx`, and the imports and code named above.

Named, not changed (outside my *Change*):
- `src/browser/view/program-head.tsx` lines 5, 117–118, 139, 304–305 — stack-of-hints statements, now stale (see concern above).
- `src/browser/view/rule-editing.tsx` lines 8–9 (header comment): "the program panel holds the Hook of the hint" — no longer true after this change; the editing's hint code stays until slice 7.
- `tests/view/hint-frame.test.mjs` line 3 — a comment says the boxes are built "as tests/view/hints-program-panel.test.mjs does"; that file is now deleted.
- `src/browser/view/controls/react-hint.tsx` line 10 — mentions "the stack is gone (D-517)"; this stays true, but D-517 is withdrawn (its text is in D-525 and D-482).
- `guidelines/styleguide-browser-view.md`, section "The screen Programy", file list (around line 1652) — names `react-hint.tsx` as the hint of the program panel's editor; stale for the panel.

Not searched in depth: the text of foundation entry D-482 itself (only phrase searches ran); the foundations hit on D-517 is the withdrawn decision, which the orchestrator's foundation step already handles.

## Unread material

- `.runs/task-cycles/samouczek/task-frozen.md` — only line 42 read (sed), as the slice names it.
- `.the-way/task-cycle/change/walkthrough.md`, `ui_check.md` — not read, see the walk section.
- `.the-way/task-cycle/change/fix.md`, `SKILL.md` variant sections other than the slice variant — not needed for a slice.
- `.runs/task-cycles/samouczek/plan.md` — not opened (the handoff forbids it; the slice section was in the handoff).
- `tests/view/program-panel.test.mjs` — not read whole; grepped for hint mentions (only the move hint `move`, unrelated to the tutorial).

Guidelines read whole: `guidelines/styleguide-browser-view.md` (1747 lines, in three ranges), `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`.

## Searches not found or unclear

- Whether foundation entry D-482 (named in the commit context) still speaks of the column stack: not read; phrase searches of foundations found only the withdrawn D-517 and the D-525 text.

## Reaches beyond the handoff

- Read the user's rule file `a file of the author's private instructions Brain\.ai\rules\git.md` before the commit (required by the user's instructions); the commit message follows it: English, `-m` per paragraph, staged by path.
- Ran `tests/view/condition-lines.test.mjs` as a reach check (the panel is built there).
- Read the user's `scripts.md` rule, which a hook showed; no script was written.

## Defects left uncorrected

- `program-head.tsx` stale hint-stack text and the required `hintStack` slot (see the concern above).
- `rule-editing.tsx` header comment, as named above.

## Working copies

None made. The check logs (`.runs/executor-6-*.log`) were removed. Nothing to remove under `.runs/executor-6/`.

## Choices made

- Kept `hintStack={null}` in the panel rather than changing `program-head.tsx`, because that file is outside my *Change*. Cost if wrong: a dead prop in the head until a later slice removes it.
- Removed the `hints` field from the `ProgramPanelControls` type rather than leaving it unread. Its callers (`run-entry.ts`, `programs-entry.ts`, `program-panel-acts.ts`) never pass it, so nothing else changes. Cost if wrong: a caller that later passes `hints` gets a type error, which is the intended signal.
