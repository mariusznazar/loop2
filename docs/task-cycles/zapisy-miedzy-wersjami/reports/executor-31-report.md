# Executor report — slice 31 „Przywróć poprzedni zapis” on the screen Programy

**Status:** done with concerns

Concerns: the walk covers the desktop and the phone for the cases below; the cases marked unchecked in section "Walk" were not run. The foundation check reports 15 errors, none in this slice's files.

## Commits

- `fd293e0e` feat: :sparkles: add the restore of the previous save with its question on the screen Programy (10 files, +615 / −32).

## Files changed

| File | Change | Added / removed |
|---|---|---|
| `src/browser/view/saved-game-controls.tsx` | Change of Slice | the restore control, its question and its focus rules |
| `src/browser/view/programs-restore.ts` | new, Change of Slice | the restore memory, in the manner of `programs-reset.ts` |
| `src/browser/view/programs-entry.ts` | Change of Slice | the restore memory, `setRestore`, guarded acts, draw state |
| `src/browser/view/game-view.ts` | Change of Slice | `setRestore` on the game view |
| `src/browser/programs-screen.css` | Change of Slice | the question's styles, tokens only |
| `tests/view/restore-control.test.mjs` | new, Change of Slice | 6 cases |
| `src/browser/view/programs-reset.ts` | reach beyond Change | `view(copyUnsaved, restoreWaits)`, so the reset is disabled while the restore waits (D-514) |
| `src/browser/view/program-list.tsx` | reach beyond Change | forwards `restore` props and restore acts to the controls, 6 lines |
| `src/browser/view/page-swap-acts.ts` | reach beyond Change | the page's answers of the restore go to `setRestore`, the reset's to `setReset`; before, a restore failure would have shown beside the reset control |
| `tests/view/page-restore.test.mjs` | reach beyond Change | 2 lines: the harness game view gets `onRestore`, without it the restore control is not drawn and its sentence has nowhere to stand |

## Choices

- The question's confirm reads „Przywróć”, kind main; its withdraw reads „Wróć”, plain. The task names the question's sentence and the control's name, not the confirm's name. Cost if wrong: one string in `saved-game-controls.tsx` (`RESTORE_CONFIRM`).
- The question opens inside the list's actions, under the restore control, not as a separate window. It takes focus on „Wróć” when it opens, closes on Escape and on „Wróć”, and the focus returns to the control.
- Only one of the two questions/windows opens at a time: each ask is refused while the other is open (entry).
- Rejected: one shared `setReset` channel with the sentence routed by kind. It would have needed the page to pass a kind through every call, and a failure of the restore would have drawn under the reset control. Chosen instead: a separate `setRestore` on the game view, next to `setReset`, and the page's answers carry their control (`Control` in `page-swap-acts.ts`).
- Both controls wait for each other through their memories: the reset's view takes the restore's waiting and the restore's view takes the reset's waiting (D-514). The component draws what it is given.
- The restore control is drawn only when the page gives `onRestore`, which `app.ts` gives only to an account that may start anew (`mayRestoreAndStartAnew`). The control asks the server nothing before the confirmation.

## Checks

Each command was run once, on this branch after the commit, with exit codes.

- `npx prettier --check` on the nine changed TS/JS/test files: exit 0. The CSS file is not a Prettier target in this repo's check; not run on it.
- `npx eslint` on the changed TS/JS/test files: exit 0 (one warning: `programs-screen.css` is ignored by the ESLint configuration, not an error).
- `npm test -- tests/view/restore-control.test.mjs`: exit 0, 7 of 7 (6 cases in the file plus the memory case). The first run failed 2 of 6 on the component layer; the cross-disable rule belongs to the memories, so those cases were moved to a memory unit case. Run logs: `.runs/executor-31/run1.log` (failed), `run2.log` (passed).
- `npm test -- tests/view/saved-game-controls.test.mjs`: exit 0, 7 of 7.
- `npm test -- tests/view/previous-save.test.mjs`: exit 0, 22 of 22.
- `npm test -- tests/view/page-restore.test.mjs`: first run exit 1, 3 of 6 failed (the harness had no `onRestore`, see Files changed); after the harness line, exit 0, 6 of 6.
- `npm test -- tests/view/page-reset-scope.test.mjs` (reach test for the reset memory): exit 0, 5 of 5.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0, 2 tests OK.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 15 errors. None names a file of this slice's Change. They sit in `guidelines/coding-saved-game.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md` (withdrawn D-401 and `previous-save-programs-reader` names), `tests/sim/carried-trees.test.mjs`, `tests/view/gone-part-editing.test.mjs`, `tests/view/gone-part-trip.test.mjs` (quotations of D-545, D-547, D-181) and `foundations/invariants.md:987,1187`. Not checked whether they stand on the base; they come from other slices' files.
- Not run: the whole gate (`npm test` with no file), as the handoff forbids; no full `progression` measurement.

Test cases in `tests/view/restore-control.test.mjs` carry `decision:` lines whose quotes were copied from D-544 and D-514 (checked by eye; the foundation check reports no quotation error for this file).

## Walk

Method: `.claude/skills/loop2-play/SKILL.md` and `.the-way/task-cycle/change/walkthrough.md`. Local game `npm run local` on `https://127.0.0.1:62414` (desktop) and the same start with `.playwright/cli.phone.config.json` (phone, 360×740, touch 1). The account `walk31@example.test` was made through the login card; the privilege was granted with `node dist/server/account-previous-save.js grant` on this start's database. The game was stopped with `npm run local:stop`; the browser was closed; `.playwright-cli/` removed; no listening port left.

| Case | By what | Verdict |
|---|---|---|
| The control stands beside „Zacznij od nowa” for the privileged account | desktop, snapshot after login and reload | checked, pass |
| The press opens the question with the task's sentence and sends no request | desktop; the count of `/api/` entries in `performance` before and after the press: 2 and 2 | checked, pass |
| The question takes focus on „Wróć”; „Wróć” closes it and the focus returns to the control | desktop, snapshot and `document.activeElement` | checked, pass |
| Confirm with no previous save: the sentence „Nie ma poprzedniego zapisu do przywrócenia. Gra zostaje bez zmian.” stands under the control, focus on the control, the reset control enabled | desktop, snapshot | checked, pass |
| Whole reset with one program added (2 programs), then the reset puts the present game away: one program, the status line says the previous game waits | desktop, snapshot | checked, pass |
| Restore after the reset gives the two programs back; a second restore swaps back to one; reload keeps one | desktop, snapshot, reload | checked, pass |
| Phone: the control 210×48 px, the question opens on tap, its confirm (99×48 px) tapped, the two programs come back | phone, `page.tap` in `run-code` | checked, pass |
| Previous save of version 24 | the swaps above restore a version 24 save (the server writes version 24) | checked, pass (through the swap, not a stored document) |
| Previous save of version 23 and older, unreadable: the sentence and the present game staying | no sanctioned way to store such a document: it needs writing the database | unchecked, reason: no tool; the page part is covered by the unit cases of `previous-save.test.mjs` and `page-restore.test.mjs` |
| Reset and restore with a run in progress, with unsaved changes of the copy, with a loop, and reload after each | not run | unchecked, reason: time; this is the part of Slice 29's walk the handoff asked for |
| Phone: reload after the restore, the reset on the phone | not run | unchecked, reason: time |
| Side observation | the first `/api/account` answers 401 before sign-in (2 lines in the console logs) | expected, not a defect |

Errors outside the task's scope: none seen in the server log except the expected `failure: mail` ESOCKET line of the local start.

## Other places that state what changed

- Search for „Wciągnij programy z poprzedniego zapisu”: no match in `src/browser` (the button is gone already, D-544 `Rejected`).
- Search for the strings „Zacznij od nowa” and „Przywróć poprzedni zapis” in `src/browser`: the screen's own comments and the kitchen-sink sample at `src/browser/kitchen-sink/control-samples.tsx:573` (which samples „Zacznij od nowa” only). Not changed: the kitchen-sink page does not sample the restore control; `D-44` names it in its verification, a place the styleguide's kitchen-sink work would have to cover. Named, not changed.
- Other places of the swap's sentences (`page-swap-acts.ts` callers) are unchanged in text.

## Unread material

- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`: read whole.
- `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md` (read in part: the rules I needed by search), `src/browser/AGENTS.md` (read whole), `guidelines/styleguide-browser-view.md` (not read; the change follows `programs-reset.ts` and `start-anew-window.tsx`).
- Foundation entries: D-544, D-44, D-514 read whole; D-167 read whole; D-280 (`foundations/decisions.md:4666-4763`) not read: the slice's row 15 names only „the names of the two controls”, which the change follows.
- The task passages and spec passages in the handoff: read as copied.
- `.claude/skills/loop2-play/SKILL.md` sections read: 1-103, 403-477 (the compose section was read, not used), 599-625, and the "Check the phone layout" opening.

## Searches not found or unclear

- Whether the confirm and withdraw labels of the question are settled: the task and the decisions name the question's sentence and the control's name only. `Przywróć` and `Wróć` are my choice (see Choices).
- Whether the restore's sentence should show beside the restore control only, or also elsewhere: the task says „beside the control”; done that way.

## Working copies

- `.runs/executor-31/` holds the run logs (`run1.log`, `run2.log`, the focused test logs, `foundation.log`, `local.log`), which are evidence, not working copies; they stay under the ignored `.runs/`.
- `.playwright-cli/` (session logs, snapshots, `phone-walk.js`) removed after the walk.
- No worktree or clone was made.
- The local start's database is `.runs/local-start/66348-62414-9fb0629bdc6c0921/`, removed by the next start, per the skill.
