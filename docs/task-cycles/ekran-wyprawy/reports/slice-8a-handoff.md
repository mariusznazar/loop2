# Handoff — executor of Slice 8a, task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go back to the orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`; the base of your slice is the commit `git rev-parse HEAD` prints when you start (the orchestrator wrote it in the record). `.the-way` is at `389d57f1`.
- You make: a slice. Method: read whole `.the-way/task-cycle/change/SKILL.md` and then `.the-way/task-cycle/change/slice.md` (variant "a slice, or the retry of a slice"); read the other files that method names only when the step that names them comes. You have no skill tool.
- Your slice's section of the plan, the passages of the task its *Read* names, and the foundation entries, are below. You open neither the whole plan nor the whole task. The task binds where your section says less. Guideline files named in *Read* are read whole; code and tests by the ranges named, each file you change whole (a file the plan counts by ranges you read by those ranges and the part you change).
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/slice-8a-report.md` (first line is your status). It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); the note on files named `report...` leaves that case open. If the harness refuses the write, return the report whole.
- Your directory for working copies: `.runs/slice-8a/`.
- `cycle.md` and other files of the record directory (other agents' handoffs, reports) are not yours to read unless this handoff names them.
- Commits: on the task branch, by path (`git add <paths>`, never `-A`, `.` or `-a`), messages in English in the repository's style (see `git log`), no push. Commit your work; leave a clean tree.
- Do not run the product's full gate (`npm test` with no file, or `python -B .the-way/gate/...`) — it is the orchestrator's or CI's (WAY-160); run the focused checks your slice's *Checks* name, and report each with its command and exit code. The mock-up the plan cites lies outside the repository, read-only, at `the folder of the mock-ups in the author's notes` (`przejscie.html`), its line numbers as the plan gives them.
- Your report holds your own-work check (WAY-164), **Other places that state what changed**, **Unread material**, **Searches not found or unclear**, the commands and exit codes of every check, for each failing test its result on your slice's base, and the working copies line.

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository.

Remove your copies by full path before returning and say in the report where each stood and that it was removed.

## The walk

This slice alters what a user sees in the running product and its Goal names a walk: run the product as `.the-way/task-cycle/change/walkthrough.md` gives (read that file whole at the walk; read only the sections of `.claude/skills/loop2-play/SKILL.md` you need to run the game on this computer and to operate it in a browser, after you have read the code). The full gate (`npm test` without a file, the whole `npm test`) is held back and is not run by you; the walk is not held back. Where the Playwright MCP is unavailable, use the Playwright CLI as `loop2-play` gives. Screenshots go where `.the-way/task-cycle/change/ui_check.md` says; none stays in `reports/`.

## The foundation entries your slice reads, by identifier with the range as it stands now

- Foundation entries, row 1 = D-130 (written by the foundation step, commit 33778b83)
- Foundation entries, row 6 = D-21 (written by the foundation step, commit 33778b83)
- Foundation entries, row 11 = D-62 (written by the foundation step, commit 33778b83)
- D-21: `foundations/decisions.md:5822-5863` as it stands now
- D-62: `foundations/decisions.md:6732-6753` as it stands now
- D-130: `foundations/decisions.md:6039-6058` as it stands now
- D-132: `foundations/decisions.md:6099-6161` as it stands now

(Entries marked "tied" were not edited because the current entry already states the part; read the current one.)

## The passages of the task your *Read* names (copied word for word, each with its file as its address)

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:31-31` To do, point 1

1. Nagłówek ekranu wyprawy na komputerze stoi jak w rzutowanej D-311 i w makiecie (`przejscie.html`, linie 188–197): „← {imię postaci}”, nazwa mapy, zegar, pasek warunku rozwiązania z liczbami, „Pauza” albo „Wznów” jako przycisk główny ze znakiem i słowem (linia 194: „❚❚ Pauza”), tuż za nią przełącznik tempa, a po końcu przejścia „Koniec przejścia”, „Restart” jako zwykły przycisk, ostrzeżenie o przyciętym planie wyprawy i „Zakończ” z tekstem i ramką w `danger`. Znak „Pauzy” to „❚❚”, a „Wznów” — „▶”, oba jako znaki tekstu, tak jak dziś stoją znaki przycisków „✕”, „↑” i „↓” (`src/browser/view/rule-window.tsx`, `src/browser/view/rule-list.tsx`), a nie plik ikony z `assets/icons/`; „▶” stoi z selektorem wyglądu tekstowego (U+FE0E), żeby przeglądarka telefonu nie narysowała go jako kolorowego emoji (nie sprawdzone na urządzeniu — cykl sprawdza w Chrome na Androidzie). „Koniec przejścia” jest zwykłym przyciskiem, jak dziś (rzutowana D-274: „for every other action, the plain button or the other kind D-44 gives it”; `wyglad_wspolny_loop2.md`, To do 7).

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:34-34` To do, point 2

2. Tempo to jeden przełącznik pięciu złączonych przycisków „1×”, „2×”, „4×”, „8×” i „16×” tuż za „Pauzą”, na komputerze i na telefonie, a przycisk obowiązującego tempa stoi w `selected` (rzutowana D-130; makieta, linie 61–65 i 195). Przełącznik złączonych przycisków jest nową wspólną kontrolką (rzutowana decyzja „Which shared controls besides the button, the fields and the pick cell do the screens build on?”, w dzienniku D-501), a nie przyciskami ekranu. Wybrany przycisk jest wypełniony `selected`, jak rysuje makieta (linia 64) — wybór człowieka w Q5, droga a — a napis na nim stoi w `on-accent` (#1a1208), ciemnym tekście przycisku głównego, 16,96:1 na `selected` #fbf4ea (Q5, droga a). Przykładu zgodności „the button chosen in a switch filled in `selected`”, na którym stało pytanie Q5, rzutowana D-40 po zmianie definicji z 2026-12-17 już nie ma: jej *Verification* podaje dziś „the button chosen in a group framed in `selected` with its text in `text-strong`”, przykład przycisku wybranego w grupie, rodzaju wspólnego przycisku (D-44), a nie przełącznika złączonych przycisków; wypełnienie niosą makieta i wiersz 8 *Settlements to record*. Niezmiennik `design-token-contrast` i test kontrastu dostają parę `on-accent` wobec `selected` z progiem 4,5:1 (oba zapisuje to zadanie), a D-40 i D-42 — zdania z *Settlements to record* (wiersze 8 i 9). D-130 nie dostaje zdania o napisie (Q15, droga a): według pierwszego zdania D-508 wygląd i stany wspólnej kontrolki stoją w decyzji całego widoku, więc kolor napisu mówi tylko D-40 (wiersz 8), a D-130 zostaje w brzmieniu rzutowanym i trzyma przydział tego miejsca — obowiązujące tempo w `selected` — i to, że tempo używa wspólnego przełącznika. Różnica od makiety: makieta rysuje ten napis kolorem tła strony, `--page` (linia 64); wymusza ją uzasadnienie rzutowanej D-40, które `page` jako znacznik odrzuca (Q5, droga b).


## Your section of the plan (copied word for word)

### Slice 8a — the header: „Pauza” with its sign and the switch of the pace

- **Goal:** `src/browser/view/run-header.tsx`: „Pauza” or „Wznów” stays the main button with its sign before its word as text, „❚❚ Pauza” and „▶︎ Wznów”, „▶” followed by the selector of the text look U+FE0E, no file of `assets/icons/` (To do 1); the pace stands as the switch of joined buttons of Slice 2 right after it, 1× to 16×, the pace in force in it, a click asking for its pace, also in a pause, gone with „Pauza” after a death and a completion (Foundation entries, rows 1 and 11; D-132); „Koniec przejścia”, „Restart”, the warning of a cut trip plan and „Zakończ” stand as today. The cases of the pace in `tests/view/run-header.test.mjs` change with the switch and name that cause (rule "Changing an existing test"), a focused button of the switch keeping the focus across updates among them, written first. Walk, as `.the-way/task-cycle/change/walkthrough.md` gives, in the game in Chrome at a page area 1280 × 720 px: the header in a map run, paused, at a discovery and after a death and a completion.
- **Change:** `src/browser/view/run-header.tsx` · `tests/view/run-header.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md`
  · `src/browser/view/status-row.ts:60-100`
  · the file Slice 2 creates, react-joined-switch.tsx in src/browser/view/controls/
  · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:31-31` To do, point 1 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:34-34` To do, point 2
  · Foundation entries, row 1 · Foundation entries, row 11 · Foundation entries, row 6
- **Model:** same — orchestrator raised it from `cheaper` at the plan review: a slice of the look or the behaviour of the screen reads about 120 000 tokens of guidelines and ranges of large stylesheets, and a failed retry would cost more than the class (WAY-229)
- **Risk:** none
- **Checks:** `npm test -- tests/view/run-header.test.mjs` (the changed cases written first) · `npm test -- tests/view/run-screen.test.mjs` · `npm test -- tests/view/end-window.test.mjs` · `npx eslint src/browser/view/run-header.tsx tests/view/run-header.test.mjs` · `npx prettier --check src/browser/view/run-header.tsx tests/view/run-header.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2 · Slice 5 · Foundation entries, row 1 · Foundation entries, row 11

