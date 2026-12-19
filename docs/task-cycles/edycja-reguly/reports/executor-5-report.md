# Executor 5 report — slice 5, task "edycja-reguly"

**Status:** done

**Commit:** `a476ae4e` — refactor: move the head of the program panel and the state of its open rule out of program-panel.tsx

## Files changed (committed by path)

| File | Change |
|---|---|
| `src/browser/view/program-panel.tsx` | 1056 -> 676 lines in total; the head, the open-rule state and the shared definitions are gone from it |
| `src/browser/view/program-head.tsx` (new, 303 lines) | `RunHead`, `ProgramsHead`, `EndQuestionSlot`, `runNoteText`, plus `programListOptions`, `UNSAVED_MARK`, `NAME_MESSAGES` |
| `src/browser/view/open-rule.ts` (new, 127 lines) | the Hook `useOpenRule`, `holdingTarget`, the `OpenRule` type |
| `src/browser/view/program-panel-parts.ts` (new, 41 lines) | `ShownProgram`, `COPY_VALUE`, `EndQuestionSource`, `PanelActions` |
| `src/browser/view/program-naming.ts` | one import line: `ShownProgram` now from `./program-panel-parts.js` |
| `src/browser/view/program-list.tsx` | one import line: `NAME_MESSAGES` now from `./program-head.js` |

The last two lie outside the slice's *Change* list; the Goal ("every import points at the new places") requires them.

## Choices

- **Where the open-rule state sits.** `useOpenRule({ key, program, question, editing })` returns `{ followed, openRule, closeRule }`. It holds the open state, the question-seen state, the `focusClosed` ref and the focus layout effect. It is called where the old effect stood (after `useStandingWindow`, before `useNaming`), so the order of layout effects is the same as before. `useStandingWindow` stays in the panel, since it feeds the hint stack, not the rule.
- **Shared definitions** (used by two or more of the three files) are in `program-panel-parts.ts`: `ShownProgram` (panel, head, naming), `PanelActions` (panel, head), `EndQuestionSource` (panel, head), `COPY_VALUE` (panel, head). The three files have no import between them except panel -> head, panel -> open-rule and panel -> parts, head -> parts, open-rule -> nothing of the three. Head and open-rule do not read the panel's definitions, and no file re-exports another's.
- **`programListOptions` and `NAME_MESSAGES`** moved to `program-head.tsx` (the only users: `RunHead`, and `program-list.tsx` for `NAME_MESSAGES`). `programListOptions` is no longer exported (no other user; no test imported it). The rejected alternative: keep them in the panel and pass the values to `RunHead` as props. That changes `RunHead`'s props and leaves the panel larger. If wrong, the cost is one more move.
- **`question` type** in the Hook is `RunScreenSnapshot["question"]`, so the comparison `question !== questionSeen` is the same as before.
- No behaviour change was intended; all code bodies were moved verbatim, only `export` added to `RunHead` and `ProgramsHead`.

## Checks (command, exit code)

All run from the worktree root; logs in `.runs/executor-5/`.

- `npm test -- tests/view/program-panel.test.mjs` — 0 (63 tests pass)
- `npm test -- tests/view/rule-editor.test.mjs` — 0
- `npm test -- tests/view/rule-window.test.mjs` — 0
- `npm test -- tests/view/hints-program-panel.test.mjs` — 0
- `npm test -- tests/view/run-screen.test.mjs` — 0
- `npm test -- tests/view/end-question.test.mjs` — 0
- `npm test -- tests/view/program-list.test.mjs` — 0
- `npm test -- tests/quality/test_function_and_file_size.py` — 0 (2 tests OK)
- `npx eslint` on the four files of the *Change* plus `program-naming.ts` and `program-list.tsx` — 0
- `npx prettier --check` on the same six files — 0
- `python -B .the-way/elements/common/foundation_check.py` — exits with 198 errors in total, none in a file I changed or created (none names `program-head.tsx`, `open-rule.ts`, `program-panel-parts.ts`, `program-panel.tsx`, `program-naming.ts` or `program-list.tsx`). They stand in tests, CSS and `foundations/invariants.md` that are later slices'. I did not measure them on the base. Output saved in `.runs/executor-5/fc.txt`.

Not run: the full gate (`npm test` with no file) — not mine. `tsc` was not run on its own; the build inside `npm test` compiled the files.

## Own-work check

Requirement most likely unmet: no change of behaviour of the move — the order of Hooks and layout effects, and the render-phase closing of the open rule (another program shown, question appearing, rule gone). Check: the tests that open, close, follow and fold rules and the question „Zapisać, odrzucić, wrócić?” — `program-panel.test.mjs` (63 cases, including "opening a rule, and then a rule of another group, takes the focus into the panel each time" and the folding/focus cases), `rule-window`, `rule-editor`, `end-question`, `run-screen` — all pass. Mutation in the head: a Hook placed after the layout effect of `useNaming` would change the order of the focus effect; the focus cases above would fail it. The unprotected part, as before, is the exhaustive-deps-less effect, which is unchanged text.

## Walk

None for this slice (handoff). No behaviour a user sees changes.

## Reach beyond the dispatch

None beyond reading `a note of the author's private notes` and `scripts.md` (hook-demanded rules).

## Working copies

None made; logs only, under `.runs/executor-5/` (ignored, left in place).

## Other places that state what changed

Searched the git-listed files (without `.the-way`) for `RunHead|ProgramsHead|programListOptions|NAME_MESSAGES|holdingTarget|EndQuestionSlot|runNoteText|focusClosed|ShownProgram|EndQuestionSource|PanelActions|COPY_VALUE` and for every importer of `program-panel.js`. Found: `program-naming.ts` and `program-list.tsx` (changed, above). Tests import only `createFolding` and `createProgramPanel` from `program-panel.js`, which stay; no test imports a moved name.

Named, not changed (outside my *Change*): `guidelines/coding-browser-module.md`, table "Files of this kind" (lines 69-75) has no rows for the three new files `program-head.tsx`, `open-rule.ts`, `program-panel-parts.ts` (the guideline's own rule says a file added after the last audit has no row and is not an exemplar; `foundation_check.py` does not flag it). `guidelines/styleguide-browser-view.md:1650` names `program-panel.tsx` for "panel" — still true.

No repeated code taken over.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1-959 of 1746 (the page cap stopped the read; I did not read the rest, which are screen sections and CSS rules). The slice changes no style or CSS.
- `foundations/decisions.md` D-425 and D-265 read whole by range.

## Searches not found or unclear

- None unclear. Note: the handoff says `program-panel.tsx` has "about 792 of 800 code lines"; it is now 676 lines in total, well under.
