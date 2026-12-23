# Handoff — executor of slice 30

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-30-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-30/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.

## Your slice, copied from the plan

### Slice 30 — the page's act of a restore

- **Goal:** The page can swap the present game and the previous save. In `src/browser/view/page-swap-acts.ts`,
  made by Slice 26, the restore saves the present game and holds it still as a reset does, fetches the
  previous save with `loadPreviousSavedGame`, and opens it with `src/browser/view/opened-save.ts` of
  Slice 22. Then it builds the game at the revision of the save, with the mark `afterRefusedLoad`
  waiting and a new moment of making, the moment of the restore, also for a game the strict load took,
  and saves at once; the server then holds the former game in the slot. A carried or rescued game shows
  its notice, any other none. With no previous save, a failed fetch, a privilege taken away, or a
  document older than version 24, above the current one or not readable, nothing changes, the game goes
  on and one sentence says which; for the version, that this version of the game cannot read it. An
  error of the code in the opening leaves the game standing, writes the console line of a load failure
  and says that the previous save could not be loaded. An ended session keeps the state as for a save.
  „Wyloguj” is not pressable meanwhile. The game view offers the act to the screens only where
  `src/browser/view/previous-save-access.ts` of Slice 26 says so, and its option with the account's flag
  goes, so the page asks one function. The first case: a restore sends a save, the fetch and a marked
  save on the revision of the first, and shows the former game. No control calls it before Slice 31,
  whose walk takes over `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:57`. The test carries `decision:` lines of Foundation entries, rows 1, 17, 22 and 29. From slice 29: after a confirmed part reset the keyboard focus lands on the page body; it goes to the control or the screen, as the styleguide asks (page-swap-acts.ts, game-view.ts), and a restore does the same.
- **Change:** `src/browser/view/page-swap-acts.ts` · `src/browser/view/app.ts` · `src/browser/view/game-view.ts` · `src/browser/view/programs-entry.ts` · `src/browser/view/programs-reset.ts` · `src/browser/view/previous-save-lines.ts` · `tests/view/page-restore.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:250-265` The steps, to what the restored game shows · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:57-57` To do, item 10 · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:182-183` Fakty i ustawienia domyślne, the restored game and its version · Foundation entries, rows 1, 10, 12, 17, 18, 22, 29, 36 and 39
- **Model:** same — a swap of two games over three requests, where a wrong order loses one of them
- **Risk:** trust boundary — the previous save is a crafted document, and its fetch rests on the privilege of `src/server/**`
- **Checks:** `npm test -- tests/view/page-restore.test.mjs` · `npm test -- tests/view/page-reset-scope.test.mjs` · `npm test -- tests/view/previous-save.test.mjs` · `npm test -- tests/view/judging-cache-page.test.mjs` · `npm run typecheck` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slices 22, 26 and 29 · Foundation entries, rows 1, 10, 12, 17, 18, 22, 29, 36 and 39

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 7 — „Przywróć poprzedni zapis” zamienia obecną grę z poprzednią miejscami, a każdy reset odkłada najpierw obecną grę. — entry: D-544
- Settlements to record, row 9 — Przenoszenie działa dla każdego gracza, a „Zacznij od nowa” i przywracanie dla kont z uprawnieniem. — entry: D-400

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-04 — the moment of making of a carried and of a restored game — D-04
- Foundation entries, row 10 — D-204 — the saves that carry `afterRefusedLoad` — D-204
- Foundation entries, row 12 — D-207 — the save at once after a carrying, a restore and a partial reset; no moment of saving while the game stands still — D-207
- Foundation entries, row 17 — D-399 — the wider meaning of the mark at the move of the slot — D-399
- Foundation entries, row 18 — D-400 — the privilege covers the restore and „Zacznij od nowa”; one place decides on each side — D-400
- Foundation entries, row 22 — D-441 — a restored game takes a new moment of making — D-441
- Foundation entries, row 29 — „Przywróć poprzedni zapis” swaps the present game and the previous save, and every reset first puts the present game away; D-401 withdrawn — entry: D-544
- Foundation entries, row 36 — previous-save-slot — the marked save named by its wider meaning, the moves the same three; check: `tests/account-storage.test.mjs`, `tests/http.test.mjs`, `tests/transport.test.mjs`
- Foundation entries, row 39 — previous save — the replacement by a restore and a partial reset

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- `foundations/decisions.md:59-199` D-04
- `foundations/decisions.md:4377-4393` D-399
- `foundations/decisions.md:14297-14350` D-441
- `foundations/decisions.md:4436-4454` D-544
- `foundations/decisions.md:3920-3961` D-204
- `foundations/decisions.md:4053-4138` D-207
- `foundations/decisions.md:4394-4412` D-400
- `foundations/invariants.md:1377-1386` previous-save-slot
- `foundations/glossary.md:274-279` previous save

## Passages the slice's Read names

### From `spec.md`, lines 250-265

**The steps**, the same for each, after the confirmation:

1. The control is disabled and the game takes no command. The saver sends the present game and waits for the answer, as before a logout, a request already on its way first. From the moment that last request is sent the game *stands still* (below). Anything but `saved` ends here: nothing changed, the game goes on, one sentence says so, and a conflict, an outdated page or an ended session goes its usual way (D-209, D-210, D-211).
2. The next game is made:
   - *Partial reset:* the reset by scope, on the state just saved.
   - *„Wszystko”:* `POST /api/saved-game-reset`, then a new game at revision 0, as D-402 does today.
   - *Restore:* `GET /api/previous-saved-game`, then the opening of a save. No previous save, a failed fetch, or a document of a version older than 24, above the current one or not readable: nothing changes and one sentence says which; for the version, that this version of the game cannot read it.
3. Partial reset and restore: the page builds the game on the revision step 1 answered, with the mark waiting, and saves at once. The server moves the stored game to the previous save and writes the new one in one transaction.

**Standing still.** From the last request of step 1 until the act ends, the clock makes no reading, the store takes no result, and the saver sends nothing: no moment of saving, no 30-second check, no save on hiding the page, no retry. So the state held is the state saved, and the revision of step 1 is the one step 3 needs; no save of the old game can make a false conflict. On a success the old game leaves the page with its clock and saver. On any failure they start again, and the first reading passes the time that went by, as after a slow reading today. „Wyloguj” is not pressable meanwhile, as in D-402. The wait is bounded by the time limit of the account client's requests. An error that no code handled during it is D-323's: the page then builds no game.

**When the code fails on a restore.** If the reader or the strict load throws on the previous save, the present game stays on the screen and goes on, nothing is sent, one sentence says that the previous save could not be loaded, and the page writes the console line of a load failure, as for any load. The opening of a save therefore gives its caller the error as an outcome; it does not take the game off the page itself. The load at the start keeps today's sentence and screen.

Why this is a swap: step 1 makes the stored game the present one, so step 3 puts exactly it in the slot. The slot changes only in a transaction that also changes the current save, so a change made by another device between the fetch and step 3 makes step 3 a conflict and nothing is lost. If the page closes before step 3 is answered, the server still holds both games as they were. If step 3 fails, the saver retries with the mark, as after a refused load, and the player sees the sentence of D-208.

What the restored game shows: the notice of point 8 when it was carried or rescued, otherwise none. A restored current-version game catches up its absence as any load does. Every restored game, carried or strictly loaded, takes a new moment of making, the moment of the restore. Two games that came from one by a reset would otherwise share a moment while each hands out the same next numbers, and a badge of one could stand beside a character of the other, also in another browser that had no part in the swap. With a new moment each opening removes the judgings of the former one, as D-441 already gives. Cost accepted: after a restore the player judges the programs again, and the record of a map's creature (D-440) starts anew in that browser.

### From `task.md`, lines 57-57

10. Każdy reset odkłada obecną grę jako poprzedni zapis. Przycisk „Wciągnij programy z poprzedniego zapisu” znika, a w jego miejscu stoi „Przywróć poprzedni zapis”: obecna gra i poprzednia zamieniają się miejscami, a starsza z nich przechodzi przez czytnik z punktu 1 (Q8). Przycisk pyta o potwierdzenie: „Obecna gra i poprzedni zapis zamienią się miejscami. Jeśli poprzedni zapis jest ze starszej wersji, jego wyprawy i pętle się zakończą.” (Q14)

### From `task.md`, lines 182-183

- Dzisiejszy czytnik programów poprzedniego zapisu, `src/browser/sim/previous-programs.ts`, czyta wersje od 1 i ma tabelę przemianowanych czynności; nowy czytnik zajmuje jego miejsce, a wiersze sprzed pierwszej przenoszonej wersji odpadają.
- Ustawienie domyślne: zapamiętane w przeglądarce oceny programów (D-441) nie przechodzą, bo nowa wersja mogła zmienić ich wynik; gracz ocenia program od nowa; przeniesiona gra dostaje w tym celu nowy moment powstania. Reset wybranego zakresu ich nie kasuje, bo ocena i tak znika, gdy zmieni się jej postać albo program; kasuje je dopiero „Wszystko”.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.
