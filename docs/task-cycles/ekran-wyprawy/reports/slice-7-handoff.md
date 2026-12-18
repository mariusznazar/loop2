# Handoff — executor of Slice 7, task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go back to the orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`; the base of your slice is the commit `git rev-parse HEAD` prints when you start (the orchestrator wrote it in the record). `.the-way` is at `389d57f1`.
- You make: a slice. Method: read whole `.the-way/task-cycle/change/SKILL.md` and then `.the-way/task-cycle/change/slice.md` (variant "a slice, or the retry of a slice"); read the other files that method names only when the step that names them comes. You have no skill tool.
- Your slice's section of the plan, the passages of the task its *Read* names, and the foundation entries, are below. You open neither the whole plan nor the whole task. The task binds where your section says less. Guideline files named in *Read* are read whole; code and tests by the ranges named, each file you change whole (a file the plan counts by ranges you read by those ranges and the part you change).
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/slice-7-report.md` (first line is your status). It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); the note on files named `report...` leaves that case open. If the harness refuses the write, return the report whole.
- Your directory for working copies: `.runs/slice-7/`.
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

- Foundation entries, row 9 = D-343 (written by the foundation step, commit 33778b83)
- Foundation entries, row 14 = D-509 (written by the foundation step, commit 33778b83)
- Foundation entries, row 25 = D-40 (written by the foundation step, commit 33778b83)
- D-40: `foundations/decisions.md:5166-5188` as it stands now
- D-42: `foundations/decisions.md:5204-5224` as it stands now
- D-343: `foundations/decisions.md:13215-13251` as it stands now
- D-509: `foundations/decisions.md:12927-12947` as it stands now

(Entries marked "tied" were not edited because the current entry already states the part; read the current one.)

## The passages of the task your *Read* names (copied word for word, each with its file as its address)

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:62-65` To do, point 8

8. Wiersz ciała stoi jako cztery karty, każda z paskiem swojej wartości i minutami potrzeby, z objaśnieniem wartości tuż pod kartami (rzutowana D-311; dzisiejsze D-337 i D-450 bez zmiany), na telefonie w dwóch rzędach po dwie (makieta, linie 82–89 i 205–210). Tor paska stoi w `highlight`, a nie w ciemniejszej szarości makiety (rzutowana D-40, część wiążąca: „The bar of the button of a cell of the body row (D-44) has its track in `highlight`”; uzasadnienie: „The bar of the button of a cell of the body row takes the dark track of loop's bars”). Który kolor wypełnia pasek której wartości, jak stoi skala temperatury i ramka komórki temperatury oraz progi 3:1 stref, znacznika i ramki — to D-509, którą zapisuje to zadanie (punkt 19); przebudowa na karty ich nie zmienia.
   - Nazwa wartości stoi w `text-label`, a jej liczba w `text-strong`, w rozmiarze treści, jak w makiecie (linia 85: `.cell .top { … color:var(--label); }`, linia 86: `.cell .top b { color:var(--strong); … font-size:var(--fs-body); }`), bo liczba to wartość, na którą patrzy się najpierw (rzutowana D-40: „`text-strong` means a name, heading or value looked at first”); dopisek pod paskiem zostaje w `text-secondary`, mniejszy od wartości, jak dziś i jak w makiecie (linia 88). Dziś liczba stoi w `text` — tak mówiła reguła 44 sekcji ekranu wyprawy, którą zadanie 8 zdjęło z przewodnika (punkt 24).
   - Karta to przycisk komórki wiersza ciała (rzutowana D-44: „Its frame stands in `control-border`, as that of the plain button does”), bez własnego tła, jak dziś. Różnica od makiety: makieta rysuje kartę na tle `--panel2` w ramce `--line` (linia 84), a to w palecie zadania 1 `highlight` i `divider` — tor paska w `highlight` zniknąłby na tle tego samego koloru (rzutowana D-40: „The button of a cell of the body row (D-44) takes no background `highlight` under the pointer, since the track of its bar stands in that colour”), a `divider` znaczy koniec sekcji, nie kontrolkę. Promień i odstępy wewnątrz karty są makiety (linia 84), jak każe zadanie 1 dla kontrolek (`wyglad_wspolny_loop2.md`, Q7, 1 a). Karty zdrowia i energii natury mają wysokość kart z dopiskiem obok, jak dziś (`src/browser/run-screen.css`, `.body-cell-pair`).
   - Paski wiersza ciała mają 6 px, `calc(var(--bar-width) * 3)`, jak w makiecie (linia 87: `.cell .bar { height:6px; … border-radius:3px; …`), tyle co pasek wprawy drzewa na ekranie Postać (Q9, droga a; Q10, droga d); dziś mają 4 px (`src/browser/styles.css`, `.value-cell-scale`: `calc(var(--bar-width) * 2)`). Końce zaokrąglone jak w makiecie, z tokenem promienia, jeśli rzutowana D-43 go wymaga (punkt 1).

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:76-76` To do, point 11

11. Nad listą kroniki stoi rząd małych zaokrąglonych przycisków filtra, jeden wybrany naraz, wybrany z ramką i tekstem w `selected` — nie w wyglądzie przełącznika tempa (rzutowana D-343; makieta, linie 130–132 i 241); ich rozmiary daje zadanie 1 (`wyglad_wspolny_loop2.md`, To do 4). Niewybrane przyciski filtra mają ramkę w `control-border` i tekst w `text`, jak zwykły przycisk (rzutowana D-40: „`control-border` that something can be clicked or typed into”; uzasadnienie: „its text is `text` where no decision gives it another role”). Różnica od makiety: makieta rysuje je w ramce `--line` (`divider`) z tekstem `--text2` (`text-secondary`) (linia 131), czyli w rolach końca sekcji i opisu.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:89-90` To do, points 14 and 15

14. Na komputerze pod nazwą zakładki „Kronika” stoi „+{n} nowe” w `text-label`, liczone z tej samej pamięci co licznik „Kronika” telefonu (punkt 13), a gdy nowych wpisów nie ma, nie stoi nic; pod nazwą zakładki „Teren” stoi stały opis „tabela odkrytych kafelków” w `text-secondary` (Q2, droga a; makieta, linia 253). Różnica od makiety: makieta rysuje oba napisy szarością liczników, `--label` (linia 124); opis dostaje rolę, którą rzutowana D-40 daje opisowi („`text-secondary` a description, explanation or note”). D-276 dostaje zdanie, że pod nazwą zakładki może stać też opis w `text-secondary` (*Settlements to record*).
15. Nad plakietkami plecaka stoi „Plecak {pieces}/{cap}”, nad plakietkami wyposażenia „Wyposażenie”, a nad rysunkiem mapy „Rysunek mapy” — wszystkie trzy 13 px w `text-label`, bez belki, jak w makiecie (linie 39, 211, 213 i 225); to nazwy części ekranu, trzeci rodzaj napisu nad częścią obok nagłówka sekcji i nagłówka grupy z zadania 1 (Q3, droga a). Napis „Rysunek mapy” jest nowy. Plecak z wyposażeniem stoją w jednej karcie, a rysunek mapy w drugiej, obok (makieta, linia 252).

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:426-428` Settlements to record

| 2 | Zakładka telefonu trzyma tę samą wysokość z licznikiem pod nazwą i bez niego, żeby pasek zakładek nie skakał, gdy licznik „Kronika” znika przy zerze. | guidelines: styleguide | Q1 w *Questions to settle* (wybór człowieka, droga 2 a, która to zdanie wytycznych nazywa; *Not chosen* trzyma 2 a2 i 2 b) | cykl dałby zakładce bez licznika niższą wysokość, a pasek skakałby przy pierwszym nowym wpisie |
| 3 | Pod nazwą zakładki może stać obok licznika w `text-label` także opis w `text-secondary`. | sentence of D-276 | Q2 w *Questions to settle* (wybór człowieka, droga a z jej odczytem D-276; *Not chosen* trzyma a2, b i c); zawężony w turze 30 do zdania, które odpowiedź nazwała kosztem — co stoi pod zakładkami komputera, niosą punkty 14 i 17 | cykl zostawiłby zakładki komputera bez napisów, jak mówi sama D-311, albo dał opisowi szarość licznika z makiety |
| 4 | Nazwy części świata na ekranie wyprawy — „Plecak {pieces}/{cap}”, „Wyposażenie” i „Rysunek mapy” — stoją nad swoją częścią 13 px w `text-label`, bez belki, jako trzeci rodzaj napisu nad częścią ekranu obok nagłówka sekcji i nagłówka grupy. | guidelines: styleguide | Q3 w *Questions to settle* (wybór człowieka, droga a z jej odczytem D-40 i D-311; *Not chosen* trzyma a2, b i c) | cykl wziąłby nagłówek grupy albo nagłówek sekcji z belką z zadania 1, jak przy podobnych napisach w zadaniu 1 |

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:437-437` Settlements to record

| 14 | Paski wartości w kartach wiersza ciała mają 6 px, `calc(var(--bar-width) * 3)`, z zaokrąglonymi końcami, tyle co pasek wprawy drzewa. | guidelines: styleguide | Q9 w *Questions to settle* (wybór człowieka, droga a; *Not chosen* trzyma b) | cykl zostawiłby 4 px i zdanie wytycznych „podwojonego `--bar-width`, jak pasek wprawy drzewa”, które przestaje być prawdą |


## Your section of the plan (copied word for word)

### Slice 7 — the new looks of existing kinds: the cards of the body row, the filter pills, the description of a tab, the name of a part

- **Goal:** `src/browser/styles.css` gives the kinds that stand the looks whose cases Slice 4 wrote, so `tests/view/shared-controls.test.mjs` passes again: the button of a cell of the body row as a card, with no background of its own and framed in `control-border` (To do 8, its departure from the mock-up kept), its number in `text-strong` at `--font-size-body`, its note in `text-secondary` smaller as today, corners `--radius-control`, padding `--space-s` and `--body-card-padding-inline`, gap `--body-card-gap`, its bar `calc(var(--bar-width) * 3)` thick with its ends rounded by `calc(var(--bar-width) * 1.5)` on its track in `highlight` (Settlements to record, row 14); the filter pill, the picked one with its frame and its text in `selected`, each other with its frame in `control-border` and its text in `text` (To do 11; Foundation entries, row 9); the description under the name of a tab in `text-secondary` and a tab of one height with a counter under its name and without (Settlements to record, row 2); and a shared class for the name of a part of a screen, the third kind of heading over a part beside the heading of a section and of a group: 13 px, `--font-size-label`, in `text-label`, with no bar (Settlements to record, row 4), which Slice 13 gives „Plecak {pieces}/{cap}”, „Wyposażenie” and „Rysunek mapy”. The page of every state shows a tab with a description in `src/browser/kitchen-sink/run-control-samples.tsx` and the name of a part in the sample of a card, `src/browser/kitchen-sink/card-samples.tsx`. Walk, as `.the-way/task-cycle/change/walkthrough.md` gives, in the running game in Chrome at a page area 1280 × 720 px and at 360 px with touch: the cards of the body row and the filters of the chronicle in each state of a map run.
 Added at the review of the foundation step: where this slice touches the tests of the pulse, the shake and the blow text of the health cell, which carry `decision: D-42` lines, it adds the lines `decision: D-509` that D-509's new paragraph names.
- **Change:** `src/browser/styles.css` · `src/browser/kitchen-sink/run-control-samples.tsx` · `src/browser/kitchen-sink/card-samples.tsx`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md`
  · `src/browser/styles.css:356-380` · `src/browser/styles.css:535-650` · `src/browser/styles.css:699-790` · `src/browser/styles.css:1173-1240` · `src/browser/styles.css:1422-1576`
  · `tests/view/shared-controls.test.mjs:848-910` · `tests/view/shared-controls.test.mjs:1537-1592`
  · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:62-65` To do, point 8 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:76-76` To do, point 11 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:89-90` To do, points 14 and 15 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:426-428` Settlements to record · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:437-437` Settlements to record
  · Foundation entries, row 25 · Foundation entries, row 14 · Foundation entries, row 9
  · the mock-up przejscie.html, lines 82–89 and 130–132 (outside the repository; the orchestrator gives its place)
- **Model:** same — orchestrator raised it from `cheaper` at the plan review: a slice of the look or the behaviour of the screen reads about 120 000 tokens of guidelines and ranges of large stylesheets, and a failed retry would cost more than the class (WAY-229)
- **Risk:** none
- **Checks:** `npm test -- tests/view/shared-controls.test.mjs` (Slice 4's cases now pass) · `npm test -- tests/view/body-row-cells.test.mjs` · `npm test -- tests/view/tabs-area.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/invariants/test_application_build_kitchen_sink.py` · `npx eslint src/browser/kitchen-sink/run-control-samples.tsx src/browser/kitchen-sink/card-samples.tsx` · `npx prettier --check src/browser/styles.css src/browser/kitchen-sink/run-control-samples.tsx src/browser/kitchen-sink/card-samples.tsx` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4 · Slice 6 · Foundation entries, row 25 · Foundation entries, row 14 · Foundation entries, row 9

Rows of the task's *Settlements to record* that the section above names:
- row 2 — Zakładka telefonu trzyma tę samą wysokość z licznikiem pod nazwą i bez niego, żeby pasek zakładek nie skakał, gdy licznik „Kronika” znika przy zerze. — guidelines: styleguide, written by Slice 26
- row 4 — Nazwy części świata na ekranie wyprawy — „Plecak {pieces}/{cap}”, „Wyposażenie” i „Rysunek mapy” — stoją nad swoją częścią 13 px w `text-label`, bez belki, jako trzeci rodzaj napisu nad częścią ekranu obok nagłówka sekcji i nagłówka grupy. — guidelines: styleguide, written by Slice 26
- row 8 — Napis na wypełnieniu `selected` wybranego przycisku przełącznika złączonych przycisków stoi w `on-accent` — użycie roli obok jej znaczenia, jak gałka włączonego przełącznika ustawienia. — D-40
- row 13 — Plakietka przedmiotu na ekranie wyprawy stoi stale na tle `highlight` z ramką w `divider`, a zegar w nagłówku na plamie w `highlight` bez ramki — rzeczy wyodrębnione na swojej karcie, których gracz nie klika, w szerokim odczycie „marked”. — D-40
- row 14 — Paski wartości w kartach wiersza ciała mają 6 px, `calc(var(--bar-width) * 3)`, z zaokrąglonymi końcami, tyle co pasek wprawy drzewa. — guidelines: styleguide, written by Slice 27

