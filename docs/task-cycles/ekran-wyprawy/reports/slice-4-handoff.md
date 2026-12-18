# Handoff — executor of Slice 4, task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go back to the orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`; the base of your slice is the commit `git rev-parse HEAD` prints when you start (the orchestrator wrote it in the record). `.the-way` is at `389d57f1`.
- You make: a slice. Method: read whole `.the-way/task-cycle/change/SKILL.md` and then `.the-way/task-cycle/change/slice.md` (variant "a slice, or the retry of a slice"); read the other files that method names only when the step that names them comes. You have no skill tool.
- Your slice's section of the plan, the passages of the task its *Read* names, and the foundation entries, are below. You open neither the whole plan nor the whole task. The task binds where your section says less. Guideline files named in *Read* are read whole; code and tests by the ranges named, each file you change whole (a file the plan counts by ranges you read by those ranges and the part you change).
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/slice-4-report.md` (first line is your status). It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); the note on files named `report...` leaves that case open. If the harness refuses the write, return the report whole.
- Your directory for working copies: `.runs/slice-4/`.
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

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:89-89` To do, point 14

14. Na komputerze pod nazwą zakładki „Kronika” stoi „+{n} nowe” w `text-label`, liczone z tej samej pamięci co licznik „Kronika” telefonu (punkt 13), a gdy nowych wpisów nie ma, nie stoi nic; pod nazwą zakładki „Teren” stoi stały opis „tabela odkrytych kafelków” w `text-secondary` (Q2, droga a; makieta, linia 253). Różnica od makiety: makieta rysuje oba napisy szarością liczników, `--label` (linia 124); opis dostaje rolę, którą rzutowana D-40 daje opisowi („`text-secondary` a description, explanation or note”). D-276 dostaje zdanie, że pod nazwą zakładki może stać też opis w `text-secondary` (*Settlements to record*).

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:426-426` Settlements to record

| 2 | Zakładka telefonu trzyma tę samą wysokość z licznikiem pod nazwą i bez niego, żeby pasek zakładek nie skakał, gdy licznik „Kronika” znika przy zerze. | guidelines: styleguide | Q1 w *Questions to settle* (wybór człowieka, droga 2 a, która to zdanie wytycznych nazywa; *Not chosen* trzyma 2 a2 i 2 b) | cykl dałby zakładce bez licznika niższą wysokość, a pasek skakałby przy pierwszym nowym wpisie |

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:437-437` Settlements to record

| 14 | Paski wartości w kartach wiersza ciała mają 6 px, `calc(var(--bar-width) * 3)`, z zaokrąglonymi końcami, tyle co pasek wprawy drzewa. | guidelines: styleguide | Q9 w *Questions to settle* (wybór człowieka, droga a; *Not chosen* trzyma b) | cykl zostawiłby 4 px i zdanie wytycznych „podwojonego `--bar-width`, jak pasek wprawy drzewa”, które przestaje być prawdą |


## Your section of the plan (copied word for word)

### Slice 4 — the cases of the new looks of existing kinds, written first

- **Goal:** `tests/view/shared-controls.test.mjs` holds, through the real stylesheets, the cases of the looks this change gives kinds that already stand, written first and left failing: Slice 7 makes them pass, and no slice between holds this file in its *Checks*. The button of a cell of the body row as a card (To do 8): its number in `text-strong` at `--font-size-body`, its name in `text-label`, frame `control-border`, no background of its own, corners `--radius-control`, padding `--space-s` and `--body-card-padding-inline`, gap `--body-card-gap`, its bar `calc(var(--bar-width) * 3)` thick on its track in `highlight` with its ends rounded by half that, `calc(var(--bar-width) * 1.5)` — the case that holds today „twice --bar-width thick” changes for Settlements to record, row 14, and names that cause (rule "Changing an existing test"); the filter pill: the picked one with its frame and its text in `selected`, each other with its frame in `control-border` and its text in `text` (To do 11); the description under the name of a tab in `text-secondary`, and a tab of the dense bar of one height with a counter under its name and without (Settlements to record, row 2). Each changed line `decision:` quotes the new wording of Foundation entries, rows 25, 14 or 9. The test changes; no code does, and no player sees anything: no walk.
- **Change:** `tests/view/shared-controls.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md`
  · `tests/view/shared-controls.test.mjs:1-68` · `tests/view/shared-controls.test.mjs:848-910` · `tests/view/shared-controls.test.mjs:1333-1420` · `tests/view/shared-controls.test.mjs:1537-1592` · `tests/view/shared-controls.test.mjs:1593-1740`
  · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:62-65` To do, point 8 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:76-76` To do, point 11 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:89-89` To do, point 14 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:426-426` Settlements to record · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:437-437` Settlements to record
  · Foundation entries, row 25 · Foundation entries, row 14 · Foundation entries, row 9
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/shared-controls.test.mjs` (fails in the cases this slice writes or changes and in no other) · `npx eslint tests/view/shared-controls.test.mjs` · `npx prettier --check tests/view/shared-controls.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Slice 3 · Foundation entries, row 25 · Foundation entries, row 14 · Foundation entries, row 9

Rows of the task's *Settlements to record* that the section above names:
- row 2 — Zakładka telefonu trzyma tę samą wysokość z licznikiem pod nazwą i bez niego, żeby pasek zakładek nie skakał, gdy licznik „Kronika” znika przy zerze. — guidelines: styleguide, written by Slice 26
- row 8 — Napis na wypełnieniu `selected` wybranego przycisku przełącznika złączonych przycisków stoi w `on-accent` — użycie roli obok jej znaczenia, jak gałka włączonego przełącznika ustawienia. — D-40
- row 13 — Plakietka przedmiotu na ekranie wyprawy stoi stale na tle `highlight` z ramką w `divider`, a zegar w nagłówku na plamie w `highlight` bez ramki — rzeczy wyodrębnione na swojej karcie, których gracz nie klika, w szerokim odczycie „marked”. — D-40
- row 14 — Paski wartości w kartach wiersza ciała mają 6 px, `calc(var(--bar-width) * 3)`, z zaokrąglonymi końcami, tyle co pasek wprawy drzewa. — guidelines: styleguide, written by Slice 27

