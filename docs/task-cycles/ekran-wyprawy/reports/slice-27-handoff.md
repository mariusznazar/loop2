# Handoff — executor of Slice 27, task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go back to the orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`; the base of your slice is the commit `git rev-parse HEAD` prints when you start (the orchestrator wrote it in the record). `.the-way` is at `389d57f1`.
- You make: a slice. Method: read whole `.the-way/task-cycle/change/SKILL.md` and then `.the-way/task-cycle/change/slice.md` (variant "a slice, or the retry of a slice"); read the other files that method names only when the step that names them comes. You have no skill tool.
- Your slice's section of the plan, the passages of the task its *Read* names, and the foundation entries, are below. You open neither the whole plan nor the whole task. The task binds where your section says less. Guideline files named in *Read* are read whole; code and tests by the ranges named, each file you change whole (a file the plan counts by ranges you read by those ranges and the part you change).
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/slice-27-report.md` (first line is your status). It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); the note on files named `report...` leaves that case open. If the harness refuses the write, return the report whole.
- Your directory for working copies: `.runs/slice-27/`.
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

- Foundation entries, row 17 = D-515 (the phone layout of the screen of a map run) (written by the foundation step, commit 33778b83)
- Foundation entries, row 18 = D-311 (written by the foundation step, commit 33778b83)
- Foundation entries, row 19 = D-334 (written by the foundation step, commit 33778b83)
- Foundation entries, row 20 = D-308 (written by the foundation step, commit 33778b83)
- Foundation entries, row 31 = D-368 (written by the foundation step, commit 33778b83)
- Foundation entries, row 34 = guidelines (the section of the screen of a map run, written by Slice 27) (written by the foundation step, commit 33778b83)
- D-308: `foundations/decisions.md:11341-11425` as it stands now
- D-311: `foundations/decisions.md:12143-12299` as it stands now
- D-334: `foundations/decisions.md:12321-12376` as it stands now
- D-335: `foundations/decisions.md:12377-12447` as it stands now
- D-368: `foundations/decisions.md:12717-12756` as it stands now
- D-501: `foundations/decisions.md:5756-5772` as it stands now
- D-513: `foundations/decisions.md:8427-8443` as it stands now
- D-515: `foundations/decisions.md:12961-12985` as it stands now

(Entries marked "tied" were not edited because the current entry already states the part; read the current one.)

## The passages of the task your *Read* names (copied word for word, each with its file as its address)

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:92-93` To do, point 17

17. `guidelines/styleguide-browser-view.md` mówi po tej zmianie prawdę o ekranie wyprawy — przez `the-way-maintain-styleguide`, ze znaczeniami, które niosą wpisy z *Decisions in play*, i z wierszami *Settlements to record* — w kształcie, jaki przewodnikowi dało zadanie 8 (PR https://github.com/mariusznazar/loop2/pull/217): reguły ogólne produktu, a dla każdego zbudowanego ekranu krótka sekcja, jak każe reguła „Sections of screens”: „w *Decision* decyzje, które ekran realizuje; jeden wiersz z plikiem ekranu i tym, czego w nim szukać, na przykład układem jego obszarów i kart; krótką listę reguł tego ekranu, których nie mówi żadna decyzja ani reguła ogólna — zakazów w postaci „nie X, lecz Y” i poleceń — każdą z krótkim powodem”. Dawnych reguł „The body row of a map run”, „The chronicle of a map run”, „The scene of a map run” i „The end-of-run window”, które ten punkt wymieniał przy przyjęciu dokumentu 2026-12-11, w przewodniku przy `origin/main` 13b1327b już nie ma.
    - Sekcja „The screen of a map run”: w *Decision* dochodzą decyzje z *Decisions in play*, które ekran po tej zmianie realizuje, a których jej lista przy 13b1327b nie ma (wśród nich D-334, D-335, D-308, D-501 i D-513); wiersz z plikami ekranu wymienia też pliki nowych części (ramka „Teraz / Potem”, plakietki plecaka i wyposażenia, zakładki telefonu, menu „⋯”); lista reguł ekranu dostaje to, czego nie mówi żadna decyzja ani reguła ogólna, każde z krótkim powodem — wiersze 5, 10, 14 i 15 *Settlements to record*, grubości pasków ekranu wyprawy (punkty 1, 4 i 8) i reguły zdjęte przez zadanie 8, które według punktu 24 wracają. Regułę, którą dostaje drugi ekran, przenosi się do reguł ogólnych, jak każe „Sections of screens”. Na listę ekranu nie idą tło zegara (punkt 1) — mówi je obecna D-40 przy 13b1327b, wśród zgodnych w *Verification*: „the clock in the header of the screen of a map run with no frame” (dopisek pod Q8) — ani wygląd otwartego menu „⋯” (punkt 3): „⋯” jest wspólną kontrolką, której używa też zadanie 5 („Under „⋯” of a row of a condition stand its moves”, rzutowana D-288, definicja, ok. linii 1165), a jej wygląd stoi przy wspólnych kontrolkach (rzutowany wpis o wspólnych kontrolkach, uzasadnienie: „each is a shared control, whose look stands with the shared controls, where the kitchen-sink page shows it (D-45)”), więc idzie do reguł ogólnych (niżej).

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:108-108` To do, point 20

20. W oknie końca wyprawy pasek „Na co poszedł czas” (D-368: „one bar with a legend and percentages”) ma tor w `highlight` i kawałki w `text`, jak dziś, a rzutowana D-40 zostaje bez zmiany (Q4, sprawa 1, droga a), oraz 8 px wysokości, jak dziś, liczone od tokenu wszystkich pasków gry: `calc(var(--bar-width) * 4)` w miejscu `--space-s` (Q4, sprawa 2, droga e). Dziś (fakt kodu przy a2d43a64, nie wymaganie): tor w `highlight`, kawałki w `text` rozdzielone szczeliną `--frame-width`, wysokość `--space-s`, 8 px (`src/browser/run-screen.css`, reguła `.end-window-time-bar`; `src/browser/view/end-window.tsx`, sekcja „Na co poszedł czas”). Kawałki mają jeden kolor, a odróżnia je kolejność, szczelina, długość i legenda pod paskiem w tej samej kolejności — bez zmiany. Kawałki w `text`, choć nie są tekstem, dostają zdanie w D-368, decyzji okna końca wyprawy, z relacją `narrows D-40`, jak wypełnienie paska wymagania w nagłówku ma je w D-133 (Q14, droga a; wiersz 18 *Settlements to record*); test okna końca wyprawy (`tests/view/end-window.test.mjs`, dziś z liniami `decision: D-368` i przypadkiem kawałków `.end-window-time-piece`) dostaje linię `decision:`, która cytuje nowe zdanie D-368. Przewodnik stylu (przez `the-way-maintain-styleguide`, jak w punkcie 17) dostaje pasek na liście reguł sekcji „The screen of a map run” z wysokością `calc(var(--bar-width) * 4)` w miejscu dawnego „wysokość `--space-s`, nie `--bar-width`” (zdjęta reguła 59, punkt 24, wiersz 5), a dwie sprawy „Otwarte dla człowieka” o tym pasku (zdjęta reguła 64) nie wracają, bo rozstrzyga je Q4.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:112-116` To do, point 24

24. Reguły sekcji ekranu wyprawy, które zadanie 8 zdjęło z przewodnika stylu, żeby pięć plików wytycznych części `browser-view` zeszło do 120 000 tokenów, idą według odpowiedzi człowieka na „Przewodnik 7” (`przewodnik_reguly_ogolne_loop2.md`, *Questions to settle*, pytanie „Co cykl może zdjąć z list reguł ekranów…”: „Regułę ekranu w przebudowie, którą cykl zdejmuje, wymienia z nazwy w opisie zgłoszenia. Jeśli dotyczy rzeczy, której przebudowa nie zmienia, nie przepada”) i według reguły przewodnika „Sections of screens”. Pełny tekst, powód i numer każdej: `.runs/project-refinement/przewodnik-usuniete-reguly.md` repozytorium loop2, numery 36–64; dawne brzmienie stoi też w `git show 8a38c9fc:guidelines/styleguide-browser-view.md`, sekcje „The scene of a map run”, „The body row of a map run”, „The chronicle of a map run” i „The end-of-run window”. Przez `the-way-maintain-styleguide`, jak w punkcie 17:
    - Dotyczą rzeczy, którą ta przebudowa zmienia, więc nie wracają w dawnym brzmieniu, a nową regułę daje ten dokument: 36 (grubość paska nad głową maga — punkt 4, wiersz 15); 44 (komórki wiersza ciała: role nazwy i liczby — punkt 8, liczba w `text-strong` jak w makiecie; to, że komórki to przyciski rodzaju komórki wiersza ciała, mówią D-44 i D-509); 46 w części o grubości paska komórki (punkt 8, wiersz 14); 52 (wiersz wyposażenia — plakietki, punkt 9); 53 w części o wyglądzie filtrów kroniki (punkt 11); 59 w części o wysokości paska czasu (punkt 20, wiersz 5); 64 (sprawy „Otwarte dla człowieka” — Q4 i Q14).
    - Dotyczą rzeczy, którą przebudowa przenosi, a reguła dalej jest potrzebna, więc wracają przeliczone dla nowego miejsca: 37 (drugi rozmiar sceny w układzie telefonu i jedyny próg `@media` poza 1280 px — scena stoi teraz w jednej karcie z ramką „Teraz / Potem”, punkt 4, więc odstępy, z których liczy się próg, są inne) i 63 (pomiar układu telefonu wiersza ciała przy obszarze strony 360 px, teraz na kartach).
    - Dotyczą rzeczy, której przebudowa nie zmienia, więc wracają na listę reguł sekcji „The screen of a map run”, każda jako zakaz albo polecenie z krótkim powodem, bez tego, co mówi już decyzja albo reguła ogólna, i bez opisu tego, co pokazuje kod ekranu, który przewodnik każe czytać jako wzór: 38 (warstwa odcienia), 39 (poświata Otuliny), 40 (szron i jego test kontrastu) — 38–40 bez tego, co mówi już jedyna reguła, którą sekcja ma przy 13b1327b, kolejność warstw sceny z jej powodem („Warstwy sceny od dołu: las, rekwizyty, ognisko, kurz, wilk, mag z poświatą Otuliny (`::before`, za figurą), obłok szamotaniny, lot ikony, odcień, chłodna warstwa po śmierci z zimna, szron, drobinki światła, plakietki odkrycia, plakietka nad głową, […] Powód: odcień barwi to, co pod nim, a szron i plakietki zostają na własnych kolorach (D-320, D-322).”), czyli bez miejsca poświaty i szronu wśród warstw — 41 (klatki schylenia maga), 42 (klatki i obniżenie stworzeń), 43 (ostatni obraz chwili, gdy czas stoi), 45 (komórki w dwóch parach, bez progu szerokości), 46 w części o skali temperatury (szczeliny i kreska), 47 (alarm i płynna zmiana paska), 48 (ramka komórki temperatury), 49 (objaśnienie komórki), 50 (napis ciosu), 51 (ruch wiersza z samego CSS), 53 w części o czcionce filtrów, liście wpisów w Geist Mono i pustej kronice, 54–58 i 60–62 (okno końca wyprawy: tło, ramka i cień, wysokość, otwieranie po efekcie, tytuł i sekcje, czcionka „Ostatnich minut”, przyciski, korzeń okna, brak próbki na stronie wszystkich stanów) i 59 w części o kawałkach i legendzie paska czasu.
    - Wraca wszystko, co dają punkty 17, 18 i 24, każda reguła w skróconym brzmieniu, choć pięć plików wytycznych przekracza już granicę 120 000 tokenów, którą człowiek dał przy zadaniu 8 („Przewodnik 4: a”; *Context*): dla tego zadania granica to 127 000 (Q16, droga b, z zawężeniem człowieka), podana w kryteriach akceptacji. Ta granica jest granicą tego zadania, nie zadań 5–7; dla nich pytanie o miejsce w wytycznych wraca przy doprecyzowaniu zadania 5.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:429-429` Settlements to record

| 5 | Pasek „Na co poszedł czas” okna końca wyprawy ma tor w `highlight` i kawałki w `text` bez zdania w D-40 i 8 px wysokości liczone od tokenu wszystkich pasków, `calc(var(--bar-width) * 4)`, a obie sprawy „Otwarte dla człowieka” o tym pasku znikają z wytycznych. | guidelines: styleguide | Q4 w *Questions to settle* (wybór człowieka, drogi 1 a i 2 e; *Not chosen* trzyma 1 b, 1 c, 1 d, 2 a, 2 a2, 2 b, 2 b2, 2 c i 2 d) | cykl zostawiłby obie sprawy otwarte i wysokość w stopniu skali odstępów albo dopisał zdanie do D-40 |

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:433-433` Settlements to record

| 10 | Na telefonie ekranu wyprawy u góry okna trzyma się przy przewijaniu sam pasek zakładek; nagłówek, scena z „Teraz / Potem” i wiersz ciała odjeżdżają ze stroną, a „in sight” uzasadnienia układu telefonu znaczy „w nagłówku, a nie za „⋯””. | guidelines: styleguide | Q6 w *Questions to settle* (wybór człowieka, droga a; *Not chosen* trzyma a2, b, b2, c i c2) | cykl przykleiłby nagłówek albo cały górny blok według słów „zawsze widoczne” ustaleń makiet i notatki makiety |

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:437-438` Settlements to record

| 14 | Paski wartości w kartach wiersza ciała mają 6 px, `calc(var(--bar-width) * 3)`, z zaokrąglonymi końcami, tyle co pasek wprawy drzewa. | guidelines: styleguide | Q9 w *Questions to settle* (wybór człowieka, droga a; *Not chosen* trzyma b) | cykl zostawiłby 4 px i zdanie wytycznych „podwojonego `--bar-width`, jak pasek wprawy drzewa”, które przestaje być prawdą |
| 15 | Pasek warunku rozwiązania w nagłówku ekranu wyprawy ma 3 px, `calc(var(--bar-width) * 1.5)`, a pasek nad głową maga 6 px, `calc(var(--bar-width) * 3)`; pasek najdłuższej passy w oknie końca wyprawy zostaje w klasie paska w nagłówku i ma z nim 3 px. | guidelines: styleguide | Q10 w *Questions to settle* (wybór człowieka w pytaniu kanonicznym zadania 2, droga d, przy Q11 a; *Not chosen* trzyma a, b, c i d2) | cykl zostawiłby 2 px i 4 px albo dał pasku passy własną klasę, zmieniając D-135 i D-368 |


## Your section of the plan (copied word for word)

### Slice 27 — the styleguide: the section „The screen of a map run” and its rules returned

- **Goal:** the section „The screen of a map run” of `guidelines/styleguide-browser-view.md`, as the rule "Sections of screens" gives it (To do 17, 24, 20): its *Decision* with the decisions the screen makes true after this change (D-334, D-335, D-308, D-501, D-513 and the decision of the phone layout among them); its line of files naming the files of the new parts too (the frame, the badges, the tabs of the phone, the menu „⋯”); its list of rules, each with a short reason and nothing a decision or a general rule says: Settlements to record, rows 5, 10, 14 and 15, the thickness of the bars of the screen, and the rules taken down by task 8 as To do 24 sorts them — 36, 44, 46 (thickness), 52, 53 (look), 59 (height) and 64 not returning in their former wording; 37 and 63 returning counted anew for their new place; 38–43, 45, 46 (scale), 47–51, 53 (font, list, empty), 54–58, 59 (pieces and legend) and 60–62 returning, shortened, without what the one rule of layers of the scene already says; a rule a second screen takes moving to the general rules. Neither the clock's plate nor the look of the open menu „⋯” goes onto the list. The former rules stand in `git show 8a38c9fc:guidelines/styleguide-browser-view.md`, lines 1653–2227, read by that command (about 20 000 tokens, which the size of this slice does not count). No change a player sees: no walk.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `.claude/skills/the-way-maintain-styleguide/SKILL.md` · `.the-way/product-guidelines/styleguide/SKILL.md` · `.the-way/product-guidelines/styleguide/template.md` · `.the-way/product-guidelines/template.md`
  · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:92-93` To do, point 17 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:108-108` To do, point 20 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:112-116` To do, point 24 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:429-429` Settlements to record · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:433-433` Settlements to record · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:437-438` Settlements to record
  · Foundation entries, row 17 · Foundation entries, row 18 · Foundation entries, row 19 · Foundation entries, row 20 · Foundation entries, row 31 · Foundation entries, row 34
  · git show 8a38c9fc:guidelines/styleguide-browser-view.md, lines 1653–2227, the former sections „The scene of a map run”, „The body row of a map run”, „The chronicle of a map run” and „The end-of-run window”
- **Model:** same — the rules of the screen every later agent reads are rewritten in shortened wording within the limit of Q16
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `python -B .the-way/instruction-files/check_instructions.py` · `git ls-files -z -- ':!.the-way' | xargs -0 rg -U 'Otwarte\s+dla\s+człowieka'` (prints no line of `guidelines/styleguide-browser-view.md`)
- **Depends on:** Slice 26 · Foundation entries, row 34

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Licznik nowych wpisów pod zakładką „Kronika” jest częścią kroniki z D-339 i żyje z jej wpisami w pamięci strony, poza stanem gry, zapisem i pamięcią przeglądarki, więc D-339 i rzutowana D-04 zostają bez zmian: nowy wpis przy niepokazanej zakładce go podbija, pokazanie zakładki go zeruje, wysłanie postaci i „Restart” zerują go z wpisami, po przeładowaniu strony startuje od zera, a przy zerze pod nazwą zakładki nie stoi nic. — D-515
- row 5 — Pasek „Na co poszedł czas” okna końca wyprawy ma tor w `highlight` i kawałki w `text` bez zdania w D-40 i 8 px wysokości liczone od tokenu wszystkich pasków, `calc(var(--bar-width) * 4)`, a obie sprawy „Otwarte dla człowieka” o tym pasku znikają z wytycznych. — guidelines: styleguide, written by Slice 27
- row 10 — Na telefonie ekranu wyprawy u góry okna trzyma się przy przewijaniu sam pasek zakładek; nagłówek, scena z „Teraz / Potem” i wiersz ciała odjeżdżają ze stroną, a „in sight” uzasadnienia układu telefonu znaczy „w nagłówku, a nie za „⋯””. — guidelines: styleguide, written by Slice 27
- row 12 — Plakietka „teraz” nie stoi nigdzie, dopóki reguła, którą nazywa „Teraz”, leży w zwiniętej grupie: nagłówek grupy to „other row” tego wpisu; po rozwinięciu grupy plakietka stoi na wierszu reguły. — D-334
- row 14 — Paski wartości w kartach wiersza ciała mają 6 px, `calc(var(--bar-width) * 3)`, z zaokrąglonymi końcami, tyle co pasek wprawy drzewa. — guidelines: styleguide, written by Slice 27
- row 15 — Pasek warunku rozwiązania w nagłówku ekranu wyprawy ma 3 px, `calc(var(--bar-width) * 1.5)`, a pasek nad głową maga 6 px, `calc(var(--bar-width) * 3)`; pasek najdłuższej passy w oknie końca wyprawy zostaje w klasie paska w nagłówku i ma z nim 3 px. — guidelines: styleguide, written by Slice 27
- row 17 — Pasek postępu „Teraz” rośnie płynnie między odczytami zegara, jak pasek nad głową maga, a przy ustawieniu ograniczenia ruchu skacze przy odczytach. — D-334
- row 18 — Kawałki paska „Na co poszedł czas” w oknie końca wyprawy stoją w `text`, roli rodzaju tekst, choć nie są tekstem, na torze w `highlight` — zastosowanie ról, które zawęża D-40 (relacja `narrows D-40` w D-368), jak pasek wymagania w nagłówku w D-133. — D-368

