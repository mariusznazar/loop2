# Handoff — executor of Slice 23, task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go back to the orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`; the base of your slice is the commit `git rev-parse HEAD` prints when you start (the orchestrator wrote it in the record). `.the-way` is at `389d57f1`.
- You make: a slice. Method: read whole `.the-way/task-cycle/change/SKILL.md` and then `.the-way/task-cycle/change/slice.md` (variant "a slice, or the retry of a slice"); read the other files that method names only when the step that names them comes. You have no skill tool.
- Your slice's section of the plan, the passages of the task its *Read* names, and the foundation entries, are below. You open neither the whole plan nor the whole task. The task binds where your section says less. Guideline files named in *Read* are read whole; code and tests by the ranges named, each file you change whole (a file the plan counts by ranges you read by those ranges and the part you change).
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/slice-23-report.md` (first line is your status). It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); the note on files named `report...` leaves that case open. If the harness refuses the write, return the report whole.
- Your directory for working copies: `.runs/slice-23/`.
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
- Foundation entries, row 31 = D-368 (written by the foundation step, commit 33778b83)
- D-130: `foundations/decisions.md:6039-6058` as it stands now
- D-133: `foundations/decisions.md:6162-6206` as it stands now
- D-135: `foundations/decisions.md:6222-6240` as it stands now
- D-368: `foundations/decisions.md:12717-12756` as it stands now
- D-513: `foundations/decisions.md:8427-8443` as it stands now
- D-515: `foundations/decisions.md:12961-12985` as it stands now

(Entries marked "tied" were not edited because the current entry already states the part; read the current one.)

## The passages of the task your *Read* names (copied word for word, each with its file as its address)

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:120-121` (Acceptance criteria), naming each difference from the mock-up and the passage of the task that gives it.

- Na zestawieniu zrzutów ekranu wyprawy obok makiety `przejscie.html` (układ R-A, widok komputera i telefonu 360 px) ekran różni się od makiety tylko tym, co ten dokument nazywa różnicą uzgodnioną albo co daje zatwierdzona definicja (definicja, „Success”, pierwsze **OBALENIE**).
- Żaden stan ekranu wyprawy — przejście trwające, pauza, pasek odkrycia, pytanie „Zapisać, odrzucić, wrócić?”, ekran po śmierci i po rozwiązaniu z zamkniętym oknem końca przejścia — nie pokazuje elementu w starym wyglądzie: pięciu osobnych przycisków tempa, wiersza plecaka albo wyposażenia jako samego tekstu, „Teraz” bez paska, filtrów w wyglądzie przycisków tempa (definicja, „Success”, drugie **OBALENIE**).

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:31-33` To do, point 1

1. Nagłówek ekranu wyprawy na komputerze stoi jak w rzutowanej D-311 i w makiecie (`przejscie.html`, linie 188–197): „← {imię postaci}”, nazwa mapy, zegar, pasek warunku rozwiązania z liczbami, „Pauza” albo „Wznów” jako przycisk główny ze znakiem i słowem (linia 194: „❚❚ Pauza”), tuż za nią przełącznik tempa, a po końcu przejścia „Koniec przejścia”, „Restart” jako zwykły przycisk, ostrzeżenie o przyciętym planie wyprawy i „Zakończ” z tekstem i ramką w `danger`. Znak „Pauzy” to „❚❚”, a „Wznów” — „▶”, oba jako znaki tekstu, tak jak dziś stoją znaki przycisków „✕”, „↑” i „↓” (`src/browser/view/rule-window.tsx`, `src/browser/view/rule-list.tsx`), a nie plik ikony z `assets/icons/`; „▶” stoi z selektorem wyglądu tekstowego (U+FE0E), żeby przeglądarka telefonu nie narysowała go jako kolorowego emoji (nie sprawdzone na urządzeniu — cykl sprawdza w Chrome na Androidzie). „Koniec przejścia” jest zwykłym przyciskiem, jak dziś (rzutowana D-274: „for every other action, the plain button or the other kind D-44 gives it”; `wyglad_wspolny_loop2.md`, To do 7).
   - Zegar („min 212”, makieta, linia 190) ma dziś tekst w `text` i nie ma własnego tła (`src/browser/run-screen.css`, `.run-header-clock`); makieta kładzie go na jaśniejszej zaokrąglonej plamie bez ramki (linia 55: `.clock { … background:var(--panel2); border-radius:6px; padding:4px 10px; }`), w tym samym kolorze, którym rysuje plakietki przedmiotów. Zegar stoi na plamie w `highlight`, bez ramki, z promieniem i odstępem wewnętrznym makiety (Q8, droga 2 a pytania kanonicznego zadania 2); czy promień potrzebuje tokenu (rzutowana D-43), sprawdza cykl, jak przy plakietce w punkcie 6. Tak samo w nagłówku telefonu (punkt 3).
   - Pasek warunku rozwiązania ma 3 px, `calc(var(--bar-width) * 1.5)` (Q10, droga d pytania kanonicznego zadania 2, przy Q11 a); dziś ma `--bar-width`, 2 px (`src/browser/run-screen.css`, `.run-header-requirement-bar`). Różnica od makiety uzgodniona zatwierdzoną definicją: makieta rysuje go 6 px (linia 58: `.goalbar .b { height:6px; …`), a uzasadnienie D-513 — obecnej w dzienniku przy `origin/main` 13b1327b i rzutowanej w tym samym brzmieniu (definicja, nagłówek „D-513 — How does the bar of the practice of a tree on the screen Postać apply the roles of the browser view?”, ok. linii 3641) — każe paskowi wprawy drzewa i paskowi nad głową maga mieć po dwie jego grubości: „and the bar stands twice as thick as the bar of the header, as the bar over the mage's head does”; przy 6 px drzewa, jak na makiecie ekranu Postać, daje to 3 px. (Do zmiany definicji z 2026-12-17 to zdanie stało w uzasadnieniu rzutowanej D-40; zadanie 8 przeniosło je do D-513.) Pasek najdłuższej passy w oknie końca wyprawy, który ma tę samą klasę (`src/browser/view/end-window.tsx`, `run-header-requirement-bar`), ma razem z nim 3 px — o 1 px więcej niż dziś; obecne D-135 i D-368 zostają bez zmiany. Zdania wytycznych stylu „Najdłuższa passa stoi w klasach paska wymagania z nagłówka” (dawna reguła „The end-of-run window”) w przewodniku przy 13b1327b już nie ma — zadanie 8 je zdjęło; wraca na listę reguł sekcji „The screen of a map run” z wierszem 15 *Settlements to record* (punkt 17). Końce paska są zaokrąglone, jak w makiecie (promień połowy grubości, linia 58); czy promień potrzebuje tokenu (rzutowana D-43), sprawdza cykl, jak przy plakietce w punkcie 6.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:36-37` To do, point 3

3. Nagłówek na telefonie (rzutowana decyzja „How is the screen of a map run laid out in the phone layout?”; makieta, linie 150–162): „← {imię postaci}”, nazwa mapy, zegar i pasek warunku rozwiązania, „Pauza” albo „Wznów” jako przycisk główny narysowany samym znakiem, z nazwą dla czytnika ekranu, przełącznik tempa i przycisk „⋯”, który otwiera menu z „Restart”, ostrzeżeniem o przyciętym planie wyprawy i „Zakończ”; po końcu przejścia „Koniec przejścia” stoi w samym nagłówku. Przycisk „⋯” z menu jest nową wspólną kontrolką (ta sama rzutowana decyzja).
   - Układ jak w makiecie (linie 153–162): w pierwszym rzędzie „← {imię postaci}” i nazwa mapy, zegar po prawej (linia 154), na plamie w `highlight` jak w punkcie 1; pod nimi pasek warunku rozwiązania na całą szerokość; pod nim „Pauza”, przełącznik tempa i „⋯” przy prawej krawędzi. Każdy z tych przycisków, także każdy z pięciu przycisków przełącznika, ma co najmniej 48 × 48 px (D-396: „has a touch target at least 48 px high and 48 px wide”; `wyglad_wspolny_loop2.md`, Q7, 3 a), a ramki złączonych przycisków mieszczą się w tych 48 px. Między „Pauzą”, przełącznikiem i „⋯” stoi odstęp `--space-xs`, więc trzy kontrolki mieszczą się w jednym rzędzie przy obszarze strony 360 px: 48 + 5 × 48 + 48 + 2 × 4 = 344 px, czyli 360 px bez odstępu strony 2 × 8 px; przy odstępie `--space-s` makiety byłoby 352 px i rząd by się złamał. Cykl sprawdza nagłówek przy 360 px w przeglądarce. Różnica od makiety: makieta ma w tym rzędzie odstęp 8 px (linia 153: `.phone .rhead { gap:8px; }`), a przyciski tempa o szerokości z napisu, `min-height:44px; padding:0 9px` (linia 65); wymusza ją próg 48 × 48 px rzutowanej D-396 i zadania 1 (`wyglad_wspolny_loop2.md`, Q7, 3 a), przy którym rząd z odstępem 8 px ma 352 px i się łamie.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:108-108` To do, point 20

20. W oknie końca wyprawy pasek „Na co poszedł czas” (D-368: „one bar with a legend and percentages”) ma tor w `highlight` i kawałki w `text`, jak dziś, a rzutowana D-40 zostaje bez zmiany (Q4, sprawa 1, droga a), oraz 8 px wysokości, jak dziś, liczone od tokenu wszystkich pasków gry: `calc(var(--bar-width) * 4)` w miejscu `--space-s` (Q4, sprawa 2, droga e). Dziś (fakt kodu przy a2d43a64, nie wymaganie): tor w `highlight`, kawałki w `text` rozdzielone szczeliną `--frame-width`, wysokość `--space-s`, 8 px (`src/browser/run-screen.css`, reguła `.end-window-time-bar`; `src/browser/view/end-window.tsx`, sekcja „Na co poszedł czas”). Kawałki mają jeden kolor, a odróżnia je kolejność, szczelina, długość i legenda pod paskiem w tej samej kolejności — bez zmiany. Kawałki w `text`, choć nie są tekstem, dostają zdanie w D-368, decyzji okna końca wyprawy, z relacją `narrows D-40`, jak wypełnienie paska wymagania w nagłówku ma je w D-133 (Q14, droga a; wiersz 18 *Settlements to record*); test okna końca wyprawy (`tests/view/end-window.test.mjs`, dziś z liniami `decision: D-368` i przypadkiem kawałków `.end-window-time-piece`) dostaje linię `decision:`, która cytuje nowe zdanie D-368. Przewodnik stylu (przez `the-way-maintain-styleguide`, jak w punkcie 17) dostaje pasek na liście reguł sekcji „The screen of a map run” z wysokością `calc(var(--bar-width) * 4)` w miejscu dawnego „wysokość `--space-s`, nie `--bar-width`” (zdjęta reguła 59, punkt 24, wiersz 5), a dwie sprawy „Otwarte dla człowieka” o tym pasku (zdjęta reguła 64) nie wracają, bo rozstrzyga je Q4.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:120-121` Acceptance criteria

- Na zestawieniu zrzutów ekranu wyprawy obok makiety `przejscie.html` (układ R-A, widok komputera i telefonu 360 px) ekran różni się od makiety tylko tym, co ten dokument nazywa różnicą uzgodnioną albo co daje zatwierdzona definicja (definicja, „Success”, pierwsze **OBALENIE**).
- Żaden stan ekranu wyprawy — przejście trwające, pauza, pasek odkrycia, pytanie „Zapisać, odrzucić, wrócić?”, ekran po śmierci i po rozwiązaniu z zamkniętym oknem końca przejścia — nie pokazuje elementu w starym wyglądzie: pięciu osobnych przycisków tempa, wiersza plecaka albo wyposażenia jako samego tekstu, „Teraz” bez paska, filtrów w wyglądzie przycisków tempa (definicja, „Success”, drugie **OBALENIE**).

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:429-429` Settlements to record

| 5 | Pasek „Na co poszedł czas” okna końca wyprawy ma tor w `highlight` i kawałki w `text` bez zdania w D-40 i 8 px wysokości liczone od tokenu wszystkich pasków, `calc(var(--bar-width) * 4)`, a obie sprawy „Otwarte dla człowieka” o tym pasku znikają z wytycznych. | guidelines: styleguide | Q4 w *Questions to settle* (wybór człowieka, drogi 1 a i 2 e; *Not chosen* trzyma 1 b, 1 c, 1 d, 2 a, 2 a2, 2 b, 2 b2, 2 c i 2 d) | cykl zostawiłby obie sprawy otwarte i wysokość w stopniu skali odstępów albo dopisał zdanie do D-40 |

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:438-438` Settlements to record

| 15 | Pasek warunku rozwiązania w nagłówku ekranu wyprawy ma 3 px, `calc(var(--bar-width) * 1.5)`, a pasek nad głową maga 6 px, `calc(var(--bar-width) * 3)`; pasek najdłuższej passy w oknie końca wyprawy zostaje w klasie paska w nagłówku i ma z nim 3 px. | guidelines: styleguide | Q10 w *Questions to settle* (wybór człowieka w pytaniu kanonicznym zadania 2, droga d, przy Q11 a; *Not chosen* trzyma a, b, c i d2) | cykl zostawiłby 2 px i 4 px albo dał pasku passy własną klasę, zmieniając D-135 i D-368 |


## Your section of the plan (copied word for word)

### Slice 23 — the look of the header and the thickness of its bars and of the bars of the end-of-run window

- **Goal:** `src/browser/run-screen.css` (To do 1, 3, 20): the clock on a plate of `highlight` with no frame, corners `--radius-clock`, padding `--space-xs` and `--clock-padding-inline`, in both layouts; the bar of the solving condition `calc(var(--bar-width) * 1.5)` thick, its ends rounded by `calc(var(--bar-width) * 0.75)`, and the bar of the longest streak of the end-of-run window, of the same class, with it (Settlements to record, row 15); the bar „Na co poszedł czas” `calc(var(--bar-width) * 4)` high in place of `--space-s`, its colours as today (Settlements to record, row 5); in the phone layout the header in three lines: „← {imię postaci}” and the map's name with the clock at the right; the bar of the solving condition across the whole width; „Pauza”, the switch of the pace and „⋯” at the right edge with gaps of `--space-xs`, one line at a page area 360 px wide, 48 + 5 × 48 + 48 + 2 × 4 = 344 px. Cases through the real stylesheet in the new `tests/view/run-header-look.test.mjs`, written first, the switch of the pace in its header with the button in force filled with `selected` (the test of D-130 the task leaves to this cycle) among them. Walk, as `.the-way/task-cycle/change/walkthrough.md` gives, in the game in Chrome at 1280 × 720 px and at 360 px with touch: the header in each state, the menu „⋯” under „⋯”, the end-of-run window with its bars; and the whole screen in both layouts set beside the mock-up przejscie.html, layout R-A, for the request, in each state of `.runs/task-cycles/ekran-wyprawy/frozen-task.md:120-121` (Acceptance criteria), naming each difference from the mock-up and the passage of the task that gives it.
 Added at the review of the foundation step: the test of the end-of-run window (`tests/view/end-window.test.mjs`, the case of `.end-window-time-piece`, which now carries the line `decision: D-368`) also asserts, through the real stylesheet, the pieces in `text` on a track in `highlight`, so that the line claims no more than the test holds.
- **Change:** `src/browser/run-screen.css` · `tests/view/run-header-look.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md`
  · `src/browser/run-screen.css:242-375` · `src/browser/run-screen.css:452-624`
  · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:31-33` To do, point 1 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:36-37` To do, point 3 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:108-108` To do, point 20 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:120-121` Acceptance criteria · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:429-429` Settlements to record · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:438-438` Settlements to record
  · `foundations/decisions.md:6166-6209` D-133 · `foundations/decisions.md:6226-6243` D-135 · `foundations/decisions.md:8431-8442` D-513 · Foundation entries, row 31 · Foundation entries, row 17
  · the mock-up przejscie.html, lines 51–66 and 150–162 (outside the repository; the orchestrator gives its place)
- **Model:** same — orchestrator raised it from `cheaper` at the plan review: a slice of the look or the behaviour of the screen reads about 120 000 tokens of guidelines and ranges of large stylesheets, and a failed retry would cost more than the class (WAY-229)
- **Risk:** none
- **Checks:** `npm test -- tests/view/run-header-look.test.mjs` (written first) · `npm test -- tests/view/run-header.test.mjs` · `npm test -- tests/view/end-window.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npx eslint tests/view/run-header-look.test.mjs` · `npx prettier --check src/browser/run-screen.css tests/view/run-header-look.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 22 · Foundation entries, row 31 · Foundation entries, row 17

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Licznik nowych wpisów pod zakładką „Kronika” jest częścią kroniki z D-339 i żyje z jej wpisami w pamięci strony, poza stanem gry, zapisem i pamięcią przeglądarki, więc D-339 i rzutowana D-04 zostają bez zmian: nowy wpis przy niepokazanej zakładce go podbija, pokazanie zakładki go zeruje, wysłanie postaci i „Restart” zerują go z wpisami, po przeładowaniu strony startuje od zera, a przy zerze pod nazwą zakładki nie stoi nic. — D-515
- row 5 — Pasek „Na co poszedł czas” okna końca wyprawy ma tor w `highlight` i kawałki w `text` bez zdania w D-40 i 8 px wysokości liczone od tokenu wszystkich pasków, `calc(var(--bar-width) * 4)`, a obie sprawy „Otwarte dla człowieka” o tym pasku znikają z wytycznych. — guidelines: styleguide, written by Slice 27
- row 15 — Pasek warunku rozwiązania w nagłówku ekranu wyprawy ma 3 px, `calc(var(--bar-width) * 1.5)`, a pasek nad głową maga 6 px, `calc(var(--bar-width) * 3)`; pasek najdłuższej passy w oknie końca wyprawy zostaje w klasie paska w nagłówku i ma z nim 3 px. — guidelines: styleguide, written by Slice 27
- row 18 — Kawałki paska „Na co poszedł czas” w oknie końca wyprawy stoją w `text`, roli rodzaju tekst, choć nie są tekstem, na torze w `highlight` — zastosowanie ról, które zawęża D-40 (relacja `narrows D-40` w D-368), jak pasek wymagania w nagłówku w D-133. — D-368

