# Report — executor of slice 30

**Status:** done

**Commits:** `46729deb` feat: :sparkles: restore the previous save over the present game; `36d0160f` fix: :bug: say whether the present game or the fetch of the previous save failed (branch `task/zapisy-miedzy-wersjami`, not pushed)

## Files (added / removed)

- `src/browser/view/page-swap-acts.ts` 113 / 21 — `restoreGame`; `refused` shared by the reset and the restore; `showSwapped` moves the focus to the new game's screen
- `src/browser/view/app.ts` 22 / 13 — `startFrom` takes an opened save, is exported and is a page call; `onRestore` given beside `onReset`
- `src/browser/view/game-view.ts` 17 / 9 — `previousSaveAllowed` gone, `onRestore` and `focusIfLost` added
- `src/browser/view/programs-entry.ts` 2 / 3, `programs-reset.ts` 3 / 5 — the flag gone
- `src/browser/view/previous-save-lines.ts` 22 / 2 — six sentences of the restore
- `src/browser/sim/game.ts` 10 / 0 — `withMadeMoment` (outside *Change*)
- `src/browser/view/page-game-acts.ts` 10 / 0 — `PageCalls.startFrom` (outside *Change*)
- `tests/view/page-restore.test.mjs` 338 / 0 (new)
- `tests/view/page-reset-scope.test.mjs` 5 / 1, `previous-save.test.mjs` 11 / 36, `program-list.test.mjs` 0 / 1, `standing-still.test.mjs` 0 / 1

## Checks

- Test first: `npm test -- tests/view/page-restore.test.mjs` against an empty `restoreGame` failed (no request sent, `no saveGame call is waiting`). The first run after the code had 1 failure: the error-of-the-code case used a getter on the document, which the load refuses as a shape, so it gave the "unreadable" sentence. The case now injects the fault into `Reflect.ownKeys`, as `uncaught-failure.test.mjs` does. Passing run: 6 of 6, exit 0.
- Second commit: D-544 asks for a sentence saying which failure it was, and the failed save and the failed fetch shared one. The two changed cases failed first (4 pass, 2 fail), then 6 of 6 passed; `page-reset-scope`, `previous-save`, `judging-cache-page`, typecheck, the size test, prettier, eslint and the foundation check were run again with the same results. The browser walk was not repeated: the change is text no control reaches yet.
- `npm test -- tests/view/page-reset-scope.test.mjs` — 5 pass
- `npm test -- tests/view/previous-save.test.mjs` — exit 0, 22 pass
- `npm test -- tests/view/judging-cache-page.test.mjs` — exit 0, 6 pass
- also run, all pass: `standing-still`, `program-list`, `page-carried-save`, `uncaught-failure`, `page-document`, `saved-game-controls`, `refused-load-mark`, `owner-panel`
- `npm run typecheck` — exit 0
- `npm test -- tests/quality/test_function_and_file_size.py` — OK
- `npx prettier --check` and `npx eslint` on the changed files — clean
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 15 errors, **none names a file of this slice's Change**. They are withdrawn D-401, D-403 and `previous-save-programs-reader` named in guidelines, and quotations in `tests/sim/carried-trees` and `tests/view/gone-part-*`. Not measured on the base.
- Not run: the whole gate and `progression` (the handoff excludes them).

## Own-work check

Requirement most at risk: a previous save that gives no game must never put a new game in place of the standing one (`openedSave` answers `discarded` with a new game). Check: the case with none, version 23, a version above the current one, a 403 and a 500 asserts no game is shown, one sentence stands, and the next save is unmarked on revision 4. It passed.

## Walk

The slice alters one thing a user can see: the focus after a confirmed reset. The restore has no control yet, so its walk (task.md:57, item 10) is left to Slice 31.

Checked on Windows 11, `playwright-cli` (Chromium), `npm run local` at `https://127.0.0.1:61610`, with a made-up account granted the privilege in the local database.

| Case | By what | Verdict |
|---|---|---|
| Part reset („Skrzynka”) by keyboard: focus on the screen, no ring, sentence shown, next Tab on a control | browser, `activeElement` | pass |
| Whole reset („Wszystko”) by keyboard: the same | browser, `activeElement` | pass |
| side observation | console errors and a screenshot | no console errors; „Program” shows its ring after Tab |

Not checked: the restore in a browser (no control), the phone layout (nothing drawn changed), a reset by pointer. The screenshot was inspected and removed, not published, as it shows no change of appearance.

## Choices (way rejected, cost if wrong)

- `withMadeMoment` in `sim/game.ts`. The plan's *Change* has no sim file, but no function of the simulation set the moment of an existing state, and writing `madeAtMs` in the view breaks D-04. Cost if wrong: one function to move.
- `startFrom` exported and reached through `PageCalls`, so the restore uses the load's own notice, rescue line and failure line. Rejected: a copy in `page-swap-acts.ts`, or moving it to a new module, which would change the logged `place=view/app.startFrom`.
- The console line of a failed opening on a restore keeps `place=view/app.startFrom`.
- The six sentences are mine (D-544 fixes no wording): „To konto nie ma już uprawnienia do przywrócenia poprzedniego zapisu.”, „Nie udało się zapisać obecnej gry, więc poprzedni zapis nie wraca. Gra zostaje bez zmian.”, „Nie udało się pobrać poprzedniego zapisu. Gra zostaje bez zmian.”, „Nie ma poprzedniego zapisu do przywrócenia. Gra zostaje bez zmian.”, „Ta wersja gry nie umie wczytać poprzedniego zapisu. Gra zostaje bez zmian.”, „Nie udało się wczytać poprzedniego zapisu. Gra zostaje bez zmian.” Cost if wrong: a change of text in two files.
- The sentences of the restore stand where the reset's do (`setReset`), and the reset control waits during a restore.
- The focus fix applies to the whole reset too, through the same `showSwapped`.
- `previous-save.test.mjs`: the view-level case of the flag now checks only "no callback, no control", since the option is gone by the slice's *Goal*. The page-level cases still hold the flag (D-400).

## For Slice 31

- `GameViewOptions.onRestore` reaches `ProgramsEntryOptions.onRestore`, which nothing reads yet. The app's wiring `onRestore: () => restoreGame(page)` is covered by no test until a control calls it.
- A restore leaves the focus to `focusIfLost` on success. On a failure the control has to take the focus back itself, as `saved-game-controls.tsx` does for the reset.

## Other places that state what changed

Searched: `previousSaveAllowed`, `startFrom`, `programs-reset`, `page-swap-acts`, `resetGame`, `previous-save-access`. Changed: the comments of `app.ts`, `game-view.ts`, `page-swap-acts.ts`, `previous-save-lines.ts`, and the four test files above. `guidelines/coding-browser-module.md:378` names `startFrom` and still holds. No repeat left unmerged: the refusal handling of the reset and the restore is one function.

## Observed outside the slice (not changed)

- `previous-save-lines.ts` `RESET_NOT_ALLOWED` and `RESET_FAILED` say „od zera”, and comments in `app.ts` and `game-view.ts` say „Zacznij od zera”, while the control is „Zacznij od nowa”. `tests/view/saved-game-controls.test.mjs:68` holds a „od nowa” wording of its own. I did not check which wording the spec means.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/{slice,walkthrough,ui_check}.md`, `.claude/skills/loop2-play/SKILL.md` — the method and the way to the running game.
- D-425 — before adding to `sim/game.ts`.
- `sim/saved-game.ts` (`loadSavedGame`, `savedDocument`), `account-api.ts` (previous save), `state-store.ts`, `screen-registry.ts`, `page-places.ts`, `saved-game-controls.tsx` — code the act calls.
- Tests read as patterns or because of the removed option: `page-reset-scope`, `previous-save`, `page-carried-save`, `uncaught-failure`, `judging-cache-page`.

## Working copies

`.runs/executor-30/` (edit scripts, walk scripts, one screenshot) and `.playwright-cli/` in the worktree — both removed. The browser is closed and the local start stopped (`npm run local:stop`: 1 stopped).

**Unread material:** `guidelines/coding.md`, `coding-browser-module.md`, `testing.md`, `styleguide-browser-view.md` and `src/browser/AGENTS.md` read in part (the output was cut; I read the rules of size, the focus rule, the token rule and the passages found by search). Foundation entries of rows 36 and 39 of the plan were read as the invariant and the glossary term; the entries of rows 1, 10, 12, 17, 18, 22 and 29 whole, D-399, D-400, D-441 and D-544 after the first commit.

**Searches not found or unclear:** none
