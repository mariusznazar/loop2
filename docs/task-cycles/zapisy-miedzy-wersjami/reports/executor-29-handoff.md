# Handoff — executor of slice 29

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-29-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-29/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.
- Your walk through the change runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.
- Earlier slices changed these files, so the line ranges the copied section gives are stale: `tests/view/previous-save.test.mjs:937-1080`, `tests/view/previous-save.test.mjs:1150-1216`. Find the passages by their headings and by search.

## Your slice, copied from the plan

### Slice 29 — „Zacznij od nowa” on the screen Programy

- **Goal:** Where „Zacznij od zera” stood, a privileged account finds „Zacznij od nowa”, which opens the window of
  Slice 28, `src/browser/view/start-anew-window.tsx`; its confirmation gives the scope to the page's act
  of Slice 26, and the control waits, disabled, for its end. The control stands in
  `src/browser/view/saved-game-controls.tsx`, made by Slice 1, and `programs-reset.ts` holds whether the
  window is open, waits or shows a failure. Leaving Programy closes the window. The old confirmation
  and its styles go. The focus goes into the window and back to the control. The tests that press
  „Zacznij od zera” press the new control and confirm „Wszystko”. The first case: „Mapy” and „Skrzynka”
  confirmed call the page once with that scope. The slice walks the whole of the task's item 9 on a
  computer and on a phone, the requirements `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:49-56` that Slices 26 and 28 left to it, over a
  game with a run going on, unsaved changes of its copy and a loop, and reloads after each reset. It
  keeps screenshots of the window on a computer and on a phone for the request (`.runs/task-cycles/zapisy-miedzy-wersjami/task.md:174`). The
  tests carry `decision:` lines of Foundation entries, rows 19 and 26. From slice 26: saved-game-controls.test.mjs (about lines 63, 77, 79, 106, 131) quotes sentences of D-402 and D-507 that no longer stand; the quotes are brought to the sentences as they are now.
- **Change:** `src/browser/view/saved-game-controls.tsx` · `src/browser/view/programs-reset.ts` · `src/browser/view/programs-entry.ts` · `src/browser/programs-screen.css` · `tests/view/saved-game-controls.test.mjs` · `tests/view/previous-save.test.mjs` · `tests/view/judging-cache-page.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `tests/view/previous-save.test.mjs:937-1080` the reset control on the screen · `tests/view/previous-save.test.mjs:1150-1216` the page and the reset control · `.claude/skills/loop2-play/SKILL.md:1-103` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:403-474` Compose a game state · `.claude/skills/loop2-play/SKILL.md:599-625` End the check · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:49-56` To do, item 9 · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:174-174` Fakty i ustawienia domyślne, the screenshots · Foundation entries, rows 2, 5, 15, 19, 26, 27 and 28
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/saved-game-controls.test.mjs` · `npm test -- tests/view/previous-save.test.mjs` · `npm test -- tests/view/judging-cache-page.test.mjs` · `npm test -- tests/view/page-programs.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand · the walk and its screenshots
- **Depends on:** Slices 1, 26 and 28 · Foundation entries, rows 2, 5, 15, 19, 26, 27 and 28

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 8 — „Zacznij od nowa” kasuje wybrany zakres: Postacie, Skrzynka, Mapy, Odkrycia, Programy albo wszystko; „Odkrycia” wymuszają „Postacie”, a okno to pokazuje. — entry: D-402

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — D-44 — the names of the two controls and their waiting, and a shared checkbox in its list of the shared controls, for the fields of the window „Zacznij od nowa” — D-44
- Foundation entries, row 5 — D-167 — the buttons of the list of programs — D-167
- Foundation entries, row 15 — D-280 — the names of the two controls — D-280
- Foundation entries, row 19 — D-402 — „Zacznij od nowa” with its scope, the save before every reset, the marked save of a partial one — D-402
- Foundation entries, row 26 — D-507 — the names of the destructive buttons — D-507
- Foundation entries, row 27 — D-514 — the waiting of the two controls — D-514
- Foundation entries, row 28 — D-532 — the name of the reset — D-532

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- `foundations/decisions.md:4413-4435` D-402
- `foundations/decisions.md:5920-5936` D-507
- `foundations/decisions.md:5366-5386` D-44
- `foundations/decisions.md:9723-9740` D-167
- `foundations/decisions.md:4666-4763` D-280
- `foundations/decisions.md:5952-5966` D-514
- `foundations/decisions.md:438-452` D-532

## Passages the slice's Read names

### From `task.md`, lines 49-56

9. Miejsce „Zacznij od zera” na ekranie Programy zajmuje „Zacznij od nowa”, które otwiera okno z polami wyboru (Q7). Okno mówi przed potwierdzeniem, co zniknie i że grę da się potem przywrócić z poprzedniego zapisu, a bez zaznaczonego pola potwierdzić się go nie da. Pola:
   - **Postacie** — znikają postacie z imieniem, wprawą, drzewami i założonym wyposażeniem, ich pętle z czekającą wprawą i trwająca wyprawa z zawartością plecaka; wskrzeszenia wracają do pełnej liczby.
   - **Skrzynka** — znika jej zawartość. Wyposażenie założone na postaciach zostaje.
   - **Mapy** — zostają otwarte tylko mapy początku gry, a postacie zapominają, które mapy przeszły, więc pierwsze przejście znów daje wprawę. Trwająca wyprawa i pętle kończą się jak w punkcie 4.
   - **Odkrycia** — Zrozumienie wraca do stanu nowej gry. To pole zaznacza i blokuje pole „Postacie”, a okno mówi dlaczego: „Postacie znają umiejętności, które trzeba będzie odkryć od nowa.”
   - **Programy** — zostaje jeden pusty program na start. Trwająca wyprawa i pętle idą dalej ze swoją kopią programu.
   - **Wszystko** — skrót, który zaznacza wszystkie pola; wynik jest taki jak nowa gra, z podpowiedziami samouczka od początku.
   Przy „Mapy” razem ze „Skrzynka” najpierw kończy się wyprawa, a potem znika skrzynka, więc plecak przepada i okno to mówi. Sama „Skrzynka” nie przerywa wyprawy ani pętli.

### From `task.md`, lines 174-174

- Opis prośby o scalenie pokazuje zrzut okna „Zacznij od nowa” i komunikatu po przeniesieniu, na komputerze i na telefonie, i prosi Mariusza, żeby na własnej grze z wersji 24 sprawdził, co przeszło; to jego pierwsze wejście na serwer po przerwie (doradca dnia, 2026-12-22).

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

- Your walk runs the product: follow .claude/skills/loop2-play/SKILL.md, and keep screenshots of the window „Zacznij od nowa” on a computer and a phone layout under .runs/task-cycles/zapisy-miedzy-wersjami/screenshots/ (the screenshot of the start-anew window on a computer, the screenshot of the start-anew window on a phone), since the request shows them. Stop every process and close every browser you start.
