# Handoff — executor of Slice 26, task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go back to the orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`; the base of your slice is the commit `git rev-parse HEAD` prints when you start (the orchestrator wrote it in the record). `.the-way` is at `389d57f1`.
- You make: a slice. Method: read whole `.the-way/task-cycle/change/SKILL.md` and then `.the-way/task-cycle/change/slice.md` (variant "a slice, or the retry of a slice"); read the other files that method names only when the step that names them comes. You have no skill tool.
- Your slice's section of the plan, the passages of the task its *Read* names, and the foundation entries, are below. You open neither the whole plan nor the whole task. The task binds where your section says less. Guideline files named in *Read* are read whole; code and tests by the ranges named, each file you change whole (a file the plan counts by ranges you read by those ranges and the part you change).
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/slice-26-report.md` (first line is your status). It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); the note on files named `report...` leaves that case open. If the harness refuses the write, return the report whole.
- Your directory for working copies: `.runs/slice-26/`.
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

- Foundation entries, row 3 = D-43 (written by the foundation step, commit 33778b83)
- Foundation entries, row 4 = D-322 (the sentence on the icon of the plaque of a discovery) (written by the foundation step, commit 33778b83)
- Foundation entries, row 15 = design-token-contrast (invariants) (written by the foundation step, commit 33778b83)
- Foundation entries, row 19 = D-334 (written by the foundation step, commit 33778b83)
- Foundation entries, row 21 = D-501 (written by the foundation step, commit 33778b83)
- Foundation entries, row 22 = D-276 (written by the foundation step, commit 33778b83)
- Foundation entries, row 25 = D-40 (written by the foundation step, commit 33778b83)
- Foundation entries, row 28 = D-42 (written by the foundation step, commit 33778b83)
- Foundation entries, row 33 = guidelines (general rules, written by Slice 26) (written by the foundation step, commit 33778b83)
- D-40: `foundations/decisions.md:5166-5188` as it stands now
- D-42: `foundations/decisions.md:5204-5224` as it stands now
- D-43: `foundations/decisions.md:5225-5239` as it stands now
- D-276: `foundations/decisions.md:5635-5665` as it stands now
- D-322: `foundations/decisions.md:13847-13921` as it stands now
- D-334: `foundations/decisions.md:12321-12376` as it stands now
- D-501: `foundations/decisions.md:5756-5772` as it stands now

(Entries marked "tied" were not edited because the current entry already states the part; read the current one.)

## The passages of the task your *Read* names (copied word for word, each with its file as its address)

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:91-101` To do, points 16 and 17

16. Strona wszystkich stanów (`src/browser/kitchen-sink/`) pokazuje trzy nowe wspólne kontrolki — przełącznik złączonych przycisków, przycisk „⋯” z menu i plakietkę przedmiotu — w każdym ich stanie albo z powodem, dla którego stan nie dotyczy, oraz rolę `running` (D-45). Stanami są te, które wytyczne stylu dają każdej wspólnej kontrolce — default, hover, visible focus, disabled, error, empty i loading (reguła „States of shared controls”) — a do tego przełącznik z każdym przyciskiem wybranym i niewybranym, „⋯” z menu zamkniętym i otwartym, z ostrzeżeniem i bez (zamknięte „⋯” wygląda tak samo z ostrzeżeniem i bez, Q12, droga a), i plakietka z samą nazwą, z liczbą, ze słowami zużycia i z napisem dłuższym niż wiersz przy 360 px, każda na tle `highlight` z ramką w `divider` (punkt 9); przycisk wybrany w przełączniku stoi wypełniony `selected` z napisem w `on-accent` (punkt 2); stan, który nie dotyczy, stoi z powodem, jak przy przycisku („error nie dotyczy, bo przycisk nie ma niepoprawnej wartości”). Zdanie reguły „States of shared controls” o przycisku wybranym w grupie, „ten wygląd zachowują przyciski tempa (D-276)”, zmienia się: przyciski tempa stoją w przełączniku złączonych przycisków, a wybrany jest wypełniony `selected` z napisem w `on-accent` (Q5, droga a).
17. `guidelines/styleguide-browser-view.md` mówi po tej zmianie prawdę o ekranie wyprawy — przez `the-way-maintain-styleguide`, ze znaczeniami, które niosą wpisy z *Decisions in play*, i z wierszami *Settlements to record* — w kształcie, jaki przewodnikowi dało zadanie 8 (PR https://github.com/mariusznazar/loop2/pull/217): reguły ogólne produktu, a dla każdego zbudowanego ekranu krótka sekcja, jak każe reguła „Sections of screens”: „w *Decision* decyzje, które ekran realizuje; jeden wiersz z plikiem ekranu i tym, czego w nim szukać, na przykład układem jego obszarów i kart; krótką listę reguł tego ekranu, których nie mówi żadna decyzja ani reguła ogólna — zakazów w postaci „nie X, lecz Y” i poleceń — każdą z krótkim powodem”. Dawnych reguł „The body row of a map run”, „The chronicle of a map run”, „The scene of a map run” i „The end-of-run window”, które ten punkt wymieniał przy przyjęciu dokumentu 2026-12-11, w przewodniku przy `origin/main` 13b1327b już nie ma.
    - Sekcja „The screen of a map run”: w *Decision* dochodzą decyzje z *Decisions in play*, które ekran po tej zmianie realizuje, a których jej lista przy 13b1327b nie ma (wśród nich D-334, D-335, D-308, D-501 i D-513); wiersz z plikami ekranu wymienia też pliki nowych części (ramka „Teraz / Potem”, plakietki plecaka i wyposażenia, zakładki telefonu, menu „⋯”); lista reguł ekranu dostaje to, czego nie mówi żadna decyzja ani reguła ogólna, każde z krótkim powodem — wiersze 5, 10, 14 i 15 *Settlements to record*, grubości pasków ekranu wyprawy (punkty 1, 4 i 8) i reguły zdjęte przez zadanie 8, które według punktu 24 wracają. Regułę, którą dostaje drugi ekran, przenosi się do reguł ogólnych, jak każe „Sections of screens”. Na listę ekranu nie idą tło zegara (punkt 1) — mówi je obecna D-40 przy 13b1327b, wśród zgodnych w *Verification*: „the clock in the header of the screen of a map run with no frame” (dopisek pod Q8) — ani wygląd otwartego menu „⋯” (punkt 3): „⋯” jest wspólną kontrolką, której używa też zadanie 5 („Under „⋯” of a row of a condition stand its moves”, rzutowana D-288, definicja, ok. linii 1165), a jej wygląd stoi przy wspólnych kontrolkach (rzutowany wpis o wspólnych kontrolkach, uzasadnienie: „each is a shared control, whose look stands with the shared controls, where the kitchen-sink page shows it (D-45)”), więc idzie do reguł ogólnych (niżej).
    - Reguły ogólne dostają to, co wspólne: „Section headings, group headings and cards” — trzy napisy nad częściami świata jako trzeci rodzaj napisu nad częścią ekranu (wiersz 4, punkt 15); „Main button, secondary action and tab” — zakładkę o tej samej wysokości z licznikiem i bez (wiersz 2), opis pod nazwą zakładki w `text-secondary` (punkt 14, wiersz 3) i zakładki „Program”, „Kronika” i „Plecak” telefonu; „States of shared controls” i „The kitchen-sink page” — trzy nowe wspólne kontrolki z ich stanami (punkt 16), przy „⋯” z wyglądem otwartego menu (punkt 3: na `panel`, w ramce `accent`, bez cienia, pod „⋯”); „Contrast of every pair” — menu „⋯” na liście bloków nad ekranem z ramką w `accent` i na liście bloków, które nie rzucają cienia, obok menu „Konto” (punkt 3).
    - Miejsca przewodnika, które przy 13b1327b mówią o ekranie wyprawy coś, co po tej zmianie przestaje być prawdą:
      - tabela Roles: nowy wiersz `running`; wiersz `selected` — wypełnienie wybranego przycisku przełącznika złączonych przycisków (punkt 2); wiersz `on-accent` („Tekst głównego przycisku na jego wypełnieniu w `accent`; …”) — także napis na wypełnieniu `selected` (punkt 2, Q5); wiersz `highlight` — tor paska „Teraz” (punkt 4); kolumna *Decision* wierszy ról, których zdania wpisuje to zadanie (D-509, D-320, D-322, D-334);
      - reguła „No value in place of a design token”, zdanie „a tam, gdzie obok niej nie ma tekstu — nad głową postaci, na plakietce ikony lecącej do maga, na każdej plakietce odkrycia w scenie i na rysunku mapy — stoi w `text-strong` (D-43)”: ikona nad głową maga ma już słowa obok (punkt 7), a zdanie o ikonie plakietki odkrycia przechodzi z D-43 do D-322 (punkt 19);
      - reguły „Every background with its text” i „Contrast of every pair” — rola `running` i para `on-accent` na `selected` z progiem 4,5:1 (punkt 2);
      - reguła „States of shared controls”, zdanie „Przycisk wybrany w grupie ma ramkę w `selected` i tekst w `text-strong` (D-40); ten wygląd zachowują przyciski tempa (D-276).” (punkt 16), i przycisk komórki wiersza ciała: „nazwa wartości w `text-label`, jej liczba w `text`” — liczba stoi w `text-strong` (punkt 8);
      - reguła „Two layouts and one threshold between them”, przykład *Good* („ekran przejścia w układzie telefonu z trzema obszarami w jednej kolumnie — światem, programem i obszarem z zakładkami „Kronika” i „Teren” — w tej kolejności”) i zdanie „ekran przejścia — świat, program i obszar z zakładkami „Kronika” i „Teren”, w tej kolejności (D-311)”: na telefonie ekran ma jedną kolumnę z zakładkami „Program”, „Kronika” i „Plecak” (punkt 12);
      - reguła „Main button, secondary action and tab”: „przyciski tempa 36 px z tekstem 13 px” — przełącznik tempa, na telefonie 48 × 48 px (punkt 3); „dwa przyciski „Kronika” i „Teren” nad treścią obszaru pod światem na ekranie przejścia” i „Przyciski tempa (D-130) zostają przy wyglądzie przycisku wybranego w grupie.” (punkty 2 i 12); „a przyciskami nagłówka zostają „Pauza”, tempa, „Restart” i „Zakończ”” — tempo jest przełącznikiem, a na telefonie „Restart” i „Zakończ” stoją w menu „⋯” (punkty 2 i 3).

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:116-116` To do, point 24

    - Wraca wszystko, co dają punkty 17, 18 i 24, każda reguła w skróconym brzmieniu, choć pięć plików wytycznych przekracza już granicę 120 000 tokenów, którą człowiek dał przy zadaniu 8 („Przewodnik 4: a”; *Context*): dla tego zadania granica to 127 000 (Q16, droga b, z zawężeniem człowieka), podana w kryteriach akceptacji. Ta granica jest granicą tego zadania, nie zadań 5–7; dla nich pytanie o miejsce w wytycznych wraca przy doprecyzowaniu zadania 5.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:122-122` Acceptance criteria

- Po zmianie pięć plików wytycznych, które czyta kawałek części `browser-view` (`guidelines/styleguide-browser-view.md`, `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-browser-api-client.md`), ma razem najwyżej 127 000 tokenów liczonych jak `.the-way/task-cycle/slice_size.py` (znaki ÷ 2,5), a opis zgłoszenia podaje zmierzoną liczbę; gdy brzmienie cyklu wychodzi ponad 127 000, cykl staje na zablokowanym zgłoszeniu (Q16, droga b — granica tylko tego zadania).

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:426-428` Settlements to record

| 2 | Zakładka telefonu trzyma tę samą wysokość z licznikiem pod nazwą i bez niego, żeby pasek zakładek nie skakał, gdy licznik „Kronika” znika przy zerze. | guidelines: styleguide | Q1 w *Questions to settle* (wybór człowieka, droga 2 a, która to zdanie wytycznych nazywa; *Not chosen* trzyma 2 a2 i 2 b) | cykl dałby zakładce bez licznika niższą wysokość, a pasek skakałby przy pierwszym nowym wpisie |
| 3 | Pod nazwą zakładki może stać obok licznika w `text-label` także opis w `text-secondary`. | sentence of D-276 | Q2 w *Questions to settle* (wybór człowieka, droga a z jej odczytem D-276; *Not chosen* trzyma a2, b i c); zawężony w turze 30 do zdania, które odpowiedź nazwała kosztem — co stoi pod zakładkami komputera, niosą punkty 14 i 17 | cykl zostawiłby zakładki komputera bez napisów, jak mówi sama D-311, albo dał opisowi szarość licznika z makiety |
| 4 | Nazwy części świata na ekranie wyprawy — „Plecak {pieces}/{cap}”, „Wyposażenie” i „Rysunek mapy” — stoją nad swoją częścią 13 px w `text-label`, bez belki, jako trzeci rodzaj napisu nad częścią ekranu obok nagłówka sekcji i nagłówka grupy. | guidelines: styleguide | Q3 w *Questions to settle* (wybór człowieka, droga a z jej odczytem D-40 i D-311; *Not chosen* trzyma a2, b i c) | cykl wziąłby nagłówek grupy albo nagłówek sekcji z belką z zadania 1, jak przy podobnych napisach w zadaniu 1 |


## Your section of the plan (copied word for word)

### Slice 26 — the styleguide: the general rules of the new look

- **Goal:** `guidelines/styleguide-browser-view.md`, written as `.the-way/product-guidelines/styleguide/template.md` gives the cycle's author, with the meanings of the entries this change writes, says the truth of the general rules after this change, in shortened wording (Q16): the table Roles — a new line `running`, `selected` filling the button in force of the switch of joined buttons, `on-accent` also the text on that fill, `highlight` the track of the bar of „Teraz”, the column *Decision* of the roles whose sentences this change writes; "No value in place of a design token" — the icon over the mage's head has words beside it, and the sentence of the icon of a plaque of a discovery cites D-322; "Every background with its text" and "Contrast of every pair" — `running` and `on-accent` on `selected` at 4.5:1, the menu „⋯” among the blocks over the screen framed in `accent` with no shadow; "States of shared controls" and "The kitchen-sink page" — the switch of joined buttons, „⋯” with its menu (its look of the open menu here) and the badge of an item with their states, the button in force filled with `selected` with its text in `on-accent` in place of „ten wygląd zachowują przyciski tempa (D-276)”, the number of a cell of the body row in `text-strong`, the description of a tab; "Two layouts and one threshold between them" — the screen of a map run in one column with the tabs „Program”, „Kronika” and „Plecak”; "Main button, secondary action and tab" — the switch of the pace (48 × 48 px a button on the phone), the tabs of the phone, a tab of one height with a counter and without (Settlements to record, row 2), a description under a tab's name in `text-secondary`, „Restart” and „Zakończ” in „⋯” on the phone; "Section headings, group headings and cards" — the name of a part, the third kind (Settlements to record, row 4). Each rule cites its decision. No change a player sees: no walk.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `.claude/skills/the-way-maintain-styleguide/SKILL.md` · `.the-way/product-guidelines/styleguide/SKILL.md` · `.the-way/product-guidelines/styleguide/template.md` · `.the-way/product-guidelines/template.md`
  · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:91-101` To do, points 16 and 17 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:116-116` To do, point 24 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:122-122` Acceptance criteria · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:426-428` Settlements to record
  · Foundation entries, row 25 · Foundation entries, row 21 · Foundation entries, row 22 · Foundation entries, row 19 · Foundation entries, row 3 · Foundation entries, row 4 · Foundation entries, row 28 · Foundation entries, row 15 · Foundation entries, row 33
- **Model:** same — the general rules every later agent reads are rewritten in shortened wording within the limit of Q16
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `python -B .the-way/instruction-files/check_instructions.py` · `git ls-files -z -- ':!.the-way' | xargs -0 rg -U 'ten\s+wygląd\s+zachowują\s+przyciski\s+tempa'` (prints no match) · `git ls-files -z -- ':!.the-way' | xargs -0 rg -U 'przyciski\s+tempa\s+36\s+px'` (prints no match) · `git ls-files -z -- ':!.the-way' | xargs -0 rg -U 'światem,\s+programem\s+i\s+obszarem\s+z\s+zakładkami'` (prints no match)
- **Depends on:** Slice 25 · Foundation entries, row 25 · Foundation entries, row 21 · Foundation entries, row 33

Rows of the task's *Settlements to record* that the section above names:
- row 2 — Zakładka telefonu trzyma tę samą wysokość z licznikiem pod nazwą i bez niego, żeby pasek zakładek nie skakał, gdy licznik „Kronika” znika przy zerze. — guidelines: styleguide, written by Slice 26
- row 3 — Pod nazwą zakładki może stać obok licznika w `text-label` także opis w `text-secondary`. — D-276
- row 4 — Nazwy części świata na ekranie wyprawy — „Plecak {pieces}/{cap}”, „Wyposażenie” i „Rysunek mapy” — stoją nad swoją częścią 13 px w `text-label`, bez belki, jako trzeci rodzaj napisu nad częścią ekranu obok nagłówka sekcji i nagłówka grupy. — guidelines: styleguide, written by Slice 26
- row 7 — `on-accent` ma co najmniej 4,5:1 na `selected`, a test kontrastu sprawdza tę parę. — design-token-contrast
- row 8 — Napis na wypełnieniu `selected` wybranego przycisku przełącznika złączonych przycisków stoi w `on-accent` — użycie roli obok jej znaczenia, jak gałka włączonego przełącznika ustawienia. — D-40
- row 9 — `on-accent` ma próg 4,5:1 także na `selected`, jako tekst wybranego przycisku przełącznika, nie tylko na `accent`. — D-42
- row 12 — Plakietka „teraz” nie stoi nigdzie, dopóki reguła, którą nazywa „Teraz”, leży w zwiniętej grupie: nagłówek grupy to „other row” tego wpisu; po rozwinięciu grupy plakietka stoi na wierszu reguły. — D-334
- row 13 — Plakietka przedmiotu na ekranie wyprawy stoi stale na tle `highlight` z ramką w `divider`, a zegar w nagłówku na plamie w `highlight` bez ramki — rzeczy wyodrębnione na swojej karcie, których gracz nie klika, w szerokim odczycie „marked”. — D-40
- row 16 — Wspólna kontrolka „⋯” otwiera swoje menu kliknięciem i z klawiatury, a zamyka je klawiszem Escape, kliknięciem poza nim, drugim kliknięciem „⋯” i wyborem akcji, której wynik stoi poza menu; fokus wraca jak w menu „Konto” (D-285), a po wyborze akcji, po której gracz zostaje na tym samym ekranie, jak „Restart”, wraca na „⋯”, chyba że wynik akcji sam bierze fokus, jak pytanie D-173 po „Zakończ”. — D-501
- row 17 — Pasek postępu „Teraz” rośnie płynnie między odczytami zegara, jak pasek nad głową maga, a przy ustawieniu ograniczenia ruchu skacze przy odczytach. — D-334

