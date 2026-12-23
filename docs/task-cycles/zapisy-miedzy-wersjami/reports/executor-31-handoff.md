# Handoff — executor of slice 31

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-31-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-31/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.
- Your walk through the change runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your slice, copied from the plan

### Slice 31 — „Przywróć poprzedni zapis” on the screen Programy

- **Goal:** A privileged account finds „Przywróć poprzedni zapis” beside „Zacznij od nowa”. It asks first, in the
  task's words: „Obecna gra i poprzedni zapis zamienią się miejscami. Jeśli poprzedni zapis jest ze
  starszej wersji, jego wyprawy i pętle się zakończą.” Confirmed, it calls the page's act of Slice 30
  once and waits, disabled, for its end; a failure shows its sentence beside the control, and the focus
  returns to it. While one of the two controls waits, the other cannot be pressed. The control always
  stands for such an account and asks the server nothing before the confirmation (Choices, „The restore
  with nothing to restore”: „the control stands always, and a restore with no previous save says so”).
  It stands in `src/browser/view/saved-game-controls.tsx` of Slice 1, its state in the new
  `src/browser/view/programs-restore.ts`, in the manner of `programs-reset.ts`. An account without the
  privilege sees neither control. The first case: the press opens the question and sends nothing. The
  slice walks the task's item 10, `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:57`, on a computer and on a phone, with what Slice 30 left to
  it: a reset taken back, a restore taken back by a second one, a previous save of version 24, one of
  version 23, and none. The test carries `decision:` lines of Foundation entries, rows 5 and 29.
- **Change:** `src/browser/view/saved-game-controls.tsx` · `src/browser/view/programs-restore.ts` · `src/browser/view/programs-entry.ts` · `src/browser/view/game-view.ts` · `src/browser/programs-screen.css` · `tests/view/restore-control.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/view/programs-reset.ts` · `.claude/skills/loop2-play/SKILL.md:1-103` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:403-474` Compose a game state · `.claude/skills/loop2-play/SKILL.md:599-625` End the check · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:256-265` The restore, to what the restored game shows · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:57-57` To do, item 10 · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:182-183` Fakty i ustawienia domyślne, the restored game and its version · Foundation entries, rows 2, 5, 15, 27 and 29
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/restore-control.test.mjs` · `npm test -- tests/view/saved-game-controls.test.mjs` · `npm test -- tests/view/previous-save.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand · the walk
- **Depends on:** Slices 29 and 30 · Foundation entries, rows 2, 5, 15, 27 and 29

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 7 — „Przywróć poprzedni zapis” zamienia obecną grę z poprzednią miejscami, a każdy reset odkłada najpierw obecną grę. — entry: D-544

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — D-44 — the names of the two controls and their waiting, and a shared checkbox in its list of the shared controls, for the fields of the window „Zacznij od nowa” — D-44
- Foundation entries, row 5 — D-167 — the buttons of the list of programs — D-167
- Foundation entries, row 15 — D-280 — the names of the two controls — D-280
- Foundation entries, row 27 — D-514 — the waiting of the two controls — D-514
- Foundation entries, row 29 — „Przywróć poprzedni zapis” swaps the present game and the previous save, and every reset first puts the present game away; D-401 withdrawn — entry: D-544

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- `foundations/decisions.md:9723-9740` D-167
- `foundations/decisions.md:4436-4454` D-544
- `foundations/decisions.md:5366-5386` D-44
- `foundations/decisions.md:4666-4763` D-280
- `foundations/decisions.md:5952-5966` D-514

## Passages the slice's Read names

### From `spec.md`, lines 256-265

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

## From the orchestrator

- Your walk runs the product: follow .claude/skills/loop2-play/SKILL.md. Walk too what the walk of Slice 29 left unchecked: a reset and a restore with a run in progress, with unsaved changes of its copy and with a loop, a reload after each, and touch on the phone layout. Stop every process and close every browser you start.
