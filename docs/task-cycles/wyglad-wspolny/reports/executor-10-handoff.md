# Handoff — executor of slice 10

**Delegation.** The person who requested this task cycle has delegated the intermediate choices to the cycle. Ask no human; return a question to the orchestrator.

**Stage and method.** `make-change`, variant "a slice, or the retry of a slice". Read `.the-way/task-cycle/change/SKILL.md` and follow it; read a file it names only when the step or variant that names it comes.

**Worktree.** `` — work from its root. Branch `task/wyglad-wspolny`. Your base is 73ecd2c281057fabb03c02660509c4871130f640. Every file you edit lies inside this worktree: give each edit the worktree's full path, never a path of the main checkout `src`. Read every file your *Read* names, the guidelines included, before you change code. Commit by explicit paths, commit messages in English in the form of `git log`. The process is pinned at `.the-way` (c81d2fa3); never use another copy.

**Task and plan.** Frozen task `docs/task-cycles/wyglad-wspolny/task.md`, plan `docs/task-cycles/wyglad-wspolny/plan.md`. Your section of the plan and the passages of the task it names are copied below word for word.

**Answers of step 4.** Trust boundary: no. Irreversible operation: no. Open design choice: none. Never settle a reserved choice. A file the part map names as a trust boundary is not yours to change; if the work needs one, name it in your report.

**Choices of the cycle that bind you.** The *Choices* of the plan, copied below, stand. Quoted passages in tests follow the entries as they now stand in the foundation: a test quotation is moved to the entry's words, never the entry to the test. The styleguide is read by the ranges your *Read* names, found by their headings: this stands in place of reading it whole.

**Ranges as the worktree stands now** (they replace the plan's line numbers):

- Foundation entries row 5: D-44 — `foundations/decisions.md:5185-5209`
- Foundation entries row 6: D-274 — `foundations/decisions.md:5460-5481`
- Foundation entries row 18: D-311 — `foundations/decisions.md:11875-12043`
- D-370 — `foundations/decisions.md:12503-12530`
- D-425 — `foundations/decisions.md:865-883`
- browser-view-token-values — `foundations/invariants.md:478-487`
- browser-view-focus-outline — `foundations/invariants.md:488-497`
- design-token-sources — `foundations/invariants.md:508-517`
- `foundations/part_map.md:3-33` browser-view
- `guidelines/coding.md`
- `guidelines/coding-browser-module.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`
- `guidelines/styleguide-browser-view.md:799-911` Scrolling; touch; both layouts
- `guidelines/styleguide-browser-view.md:2656-2803` The chronicle of a map run; The end-of-run window
- `src/browser/run-screen.css:25-207` the screen, the tabs and the chronicle
- `src/browser/run-screen.css:227-607` the header and the end-of-run window
- `.claude/skills/loop2-play/SKILL.md`

**Walk.** The walk through your change runs the product as `.the-way/task-cycle/change/walkthrough.md` gives (`.claude/skills/loop2-play/SKILL.md` says how to run the game). The limit on the full gate below does not hold it back.

**Limits on checks.** Never run the full gate (`npm test` with no file): the computer's memory is shared with other work, and the final gate is CI on the request. Run the focused checks your section names. `foundation_check.py` may still report broken quotations in test files that later slices change; name them. Where `node_modules` is absent in the worktree, run `npm ci` there.

**Report.** `docs/task-cycles/wyglad-wspolny/reports/executor-10-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). `cycle.md` and the other files of the record directory are not yours to read, save those named here.

**Working copies.** Your directory is `.runs/executor-10/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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

---

## Your section of the plan (`docs/task-cycles/wyglad-wspolny/plan.md`)

### Slice 10 — the screen of a map run and the end-of-run window

- **Goal:** The screen of a map run and its end-of-run window stand in the new look. In the header
  „Pauza” or „Wznów” is the main button, „Restart” a plain button, „Zakończ” destructive; the map name
  and the character's name take their new sizes; the side padding of buttons is 14 px; the pace
  buttons are 36 px with 13 px text; the filters of the chronicle are rounded pills with 12 px text and
  2 px above and below (48 px buttons on the phone). The end-of-run window stands on `panel` with its
  frame in `accent`, radius 12 px and the shadow `0 12px 40px rgba(0,0,0,.6)` as tokens, its title
  24 px, its section names as section headings with a card nowhere inside it (heading alone), „Koniec
  przejścia” as a group heading, „✕” as the „✕” of a block over the screen (40 px, no frame, no side
  padding), „Restart” plain, „Zakończ” destructive. Check in a real browser that the text of the menu
  bar above the window keeps 4,5:1 at the edge of the shadow (To do 3). `EndWindowView` in
  `src/browser/view/end-window.tsx` stands at about 185 of the 200 lines D-425 allows: where the change
  would pass the limit, first move a part of it into a component of its own with no change of
  behaviour. Written first: the cases in `tests/view/run-header.test.mjs` and
  `tests/view/end-window.test.mjs`, whose quotations of D-44 and D-311 follow the changed entries. Walk
  a map run and its end in both layouts.
  Added by the orchestrator, from slice 7: the shared classes in `src/browser/styles.css` are `.card`,
  `.card-stack` (sets the gap alone, the place sets `display`), `.dense-place` (16/16 px, 12/10 px on
  the phone; on the box of the cards or a box above it), `.section-heading`, `.group-heading` and
  `.group-heading-count`; a section already inside a block on `panel` takes `.section-heading` alone.
- **Change:** `src/browser/view/run-header.tsx` · `src/browser/view/end-window.tsx` ·
  `src/browser/view/tabs-area.tsx` · `src/browser/run-screen.css` · `src/browser/tokens.css` ·
  `tests/view/run-header.test.mjs` · `tests/view/end-window.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:38-38` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:47-49` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:56-58` To do ·
  Foundation entries, rows 5, 6 and 18 · `foundations/decisions.md:12506-12533` D-370 ·
  `foundations/decisions.md:865-883` D-425 ·
  `foundations/invariants.md:478-517` browser-view-token-values; browser-view-focus-outline; design-token-sources ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:689-793` Scrolling; touch; both layouts ·
  `guidelines/styleguide-browser-view.md:2405-2543` The chronicle of a map run; The end-of-run window ·
  `src/browser/run-screen.css:25-200` the screen, the tabs and the chronicle ·
  `src/browser/run-screen.css:220-600` the header and the end-of-run window ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — the `cheaper` class returned slice 8 as too large and left reading undone in slice 3 (set by the orchestrator)
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/run-header.test.mjs` · `npm test -- tests/view/end-window.test.mjs` ·
  `npm test -- tests/view/end-window-game.test.mjs` · `npm test -- tests/view/tabs-area.test.mjs` ·
  `npm test -- tests/view/run-screen.test.mjs` ·
  `npm test -- tests/invariants/test_design_token_sources.py` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4 · Slice 6 · Slice 7 · Foundation entries, rows 5, 6 and 18

## Passages of the task

#### `docs/task-cycles/wyglad-wspolny/task.md:38-38`

   - bloki, które leżą nad ekranem (pozycja 3): ramka podpowiedzi samouczka ma promień 8 px (`postac.html`, linia 142, `.pop`; tak samo `mapy.html`, linia 176, `siedziba.html`, linia 193, i `samouczek.html`, linia 169), a poza krokiem samouczka, który przyciemnia ekran — dziś każda ramka podpowiedzi — nie rzuca cienia. Makiety rysują jej cień `0 8px 24px rgba(0,0,0,.5)` tylko w kroku, który przyciemnia resztę ekranu (`postac.html`, linie 140–142, `.spot` i `.pop`; tak samo `mapy.html`, linie 174–176, `siedziba.html`, linie 191–193, i `samouczek.html`, linie 167–169), gdzie rzutowana D-42 progu nie trzyma („What lies dimmed under a step or a window of the tutorial (D-482) keeps no threshold of this decision while the step or the window stands”, definicja, linia 261); poza krokiem ten cień przyciemniłby tekst wokół ramki, który zostaje pod ręką, poniżej 4,5:1 — do około 20 px pod jej dolną krawędzią (przeliczone wzorem WCAG 2.2 z przybliżenia rozmycia, nie zmierzone); uzasadnienie rzutowanej D-40 mówi o podpowiedzi to samo: „outside a step that dims the screen it stands out by its frame alone” (definicja, linia 252). Cień ramki w kroku samouczka przychodzi z krokami w zadaniu 6 (Q10, część rozstrzygnięta bez pytania). Okno reguły i okno grupy mają promień 10 px (`program.html`, linia 83, `.ed`) i nie rzucają cienia (Q10, pytanie 2, droga a; pozycja 3). Okno końca wyprawy, którego makiety nie rysują, bierze promień 12 px i cień `0 12px 40px rgba(0,0,0,.6)` okna samouczka (`postac.html`, linia 151; tak samo `samouczek.html`, linia 178; Q7, pytanie 2, droga a). Rozwinięte menu „Konto”, którego makiety nie rysują, bierze promień 8 px okienka szczegółów przedmiotu (`siedziba.html`, linia 130; Q7, pytanie 2, droga a) i nie rzuca cienia (Q10, pytanie 1, droga a; pozycja 3). Źródło tych promieni i cienia w pliku tokenów to, jak każdej wartości tej pozycji, plik makiety i linia, z której się je odczytuje; miejsce, które je bierze, daje odpowiedź na Q7;
#### `docs/task-cycles/wyglad-wspolny/task.md:47-49`

3. Role `hint` i `window-frame` znikają z pliku tokenów: ramka podpowiedzi samouczka (`src/browser/view/controls/react-hint.tsx`), okno reguły i okno grupy reguł (D-288) i rozwinięte menu „Konto”, które leży nad ekranem (`src/browser/styles.css`, `.account-menu-block`, `position: absolute`), stoją na `panel` z ramką w `accent` (D-40, rzutowane); tak samo okno końca wyprawy, które leży nad ekranem wyprawy (Q3). Rzutowana D-40 pozwala takiemu blokowi rzucać cień („Such a block may cast a shadow”), a rzutowana D-42 trzyma kryterium 1.4.3 WCAG 2.2 na każdym ekranie i robi wyjątek tylko dla tego, co leży przyciemnione pod krokiem albo oknem samouczka (definicja, linia 261), więc tekst, który zostaje pod ręką, trzyma 4,5:1 także pod cieniem bloku. Ramka podpowiedzi poza krokiem samouczka cienia nie rzuca (pozycja 1). Okno reguły i okno grupy nie rzucają cienia, choć makieta rysuje edycję reguły z cieniem (`program.html`, linia 83: „box-shadow:0 10px 30px rgba(0,0,0,.55)”) — różnica od makiety uzgodniona z Mariuszem (Q10, pytanie 2, droga a): do scalenia zadania 5, które stawia edycję w miejscu listy programu, okno leży nad wierszami programu, które zostają pod ręką (D-288 przy a2d43a64), więc cień makiety przyciemniłby ich tekst poniżej progu D-42 (`src/browser/program-panel.css`, komentarz nad regułami okna reguły: „it casts no shadow, since a shadow would darken the rows under its lower edge, which stay in reach, below the contrast their text keeps (D-42)”), a uzasadnienie rzutowanej D-40 odmawia cienia edycji reguły także potem („The shadow belongs to a block over the screen, since it covers what lies under it while it stands, and not to the editing of a rule, which lies over nothing”, definicja, linia 252). Okno końca wyprawy rzuca cień okna samouczka (pozycja 1; Q7, pytanie 2, droga a): stoi w miejscu ekranu wyprawy (rzutowana D-311), więc pod jego dolną krawędzią i po bokach nic nie zostaje pod ręką, a tekst paska menu nad nim, na `page`, trzyma 4,5:1 także przy brzegu cienia (najsłabszy `text-label` 4,60:1; przeliczone wzorem WCAG 2.2 z przybliżenia rozmycia, nie zmierzone — cykl sprawdza to w przeglądarce). Rozwinięte menu „Konto” nie rzuca cienia (Q10, pytanie 1, droga a): kliknięcie poza menu zamyka je i działa tam, gdzie padło (`src/browser/view/menu-bar.tsx`, obsługa kliknięcia poza menu), więc tekst pod jego cieniem zostałby pod ręką, a od ekranu odróżnia je bursztynowa ramka.
4. Tekst każdego ekranu stoi w nowych rozmiarach: treść 15 px, nagłówek sekcji 18 px, tytuł ekranu 24 px (definicja, „In scope” 1), napisy drobne 13 px i nazwy 17 px (makiety, `--fs-small` i `--fs-name`, `postac.html`, linia 14); w układzie telefonu te same rozmiary, także tytuł ekranu 24 px (Q2); makiety ekranu wyprawy i samouczka ustawiają tytułowi 22 px także na komputerze (`przejscie.html` i `samouczek.html`, linia 14, `--fs-title:22px`), ale żaden ich element tej wartości nie używa, więc tytuł ekranu ma 24 px wszędzie, jak mówi „In scope” 1 zatwierdzonej definicji („tytuł ekranu 24 px”, bez podziału na ekrany). Wysokości wspólnych kontrolek i boczny odstęp tekstu przycisku od jego ramki (Q7, pytania 1–4, drogi a; źródło każdej wartości w pliku tokenów — plik makiety i linia, jak w pozycji 1):
   - na komputerze każda wspólna kontrolka ma wysokość i odstępy, które rysuje makieta miejsca, w którym stoi (pytanie 1): zwykły przycisk 40 px (`postac.html`, linia 14), także „Gotowe” edycji reguły, „Pauza” i „Restart”, z bocznym odstępem 16 px na ekranach Siedziba, Postać i Mapy (`postac.html`, linia 50; `mapy.html`, linia 46; `siedziba.html`, linia 82) i 14 px na ekranie wyprawy, w jego kolumnie programu i w Wiedzy (`przejscie.html` i `samouczek.html`, linia 42; `program.html`, linia 41; `wiedza.html`, linia 45); mały przycisk 32 px z tekstem 13 px i bocznym odstępem 10 px (`program.html`, linia 46) — tylko w kolumnie programu ekranu wyprawy i w edycji reguły, także przycisk główny i akcja sekcji tam (`program.html`, linie 229–283; `przejscie.html`, linie 229 i 239; `samouczek.html`, linie 269 i 271); przycisk z samym znakiem jako kwadrat 32 × 32 px (`program.html`, linia 47); zakładki 52 px na ekranach Mapy, Postać i Wiedza (`mapy.html`, linia 61; `postac.html`, linia 123; `wiedza.html`, linia 40) i 46 px na ekranie wyprawy (`przejscie.html` i `samouczek.html`, linia 122); przyciski tempa 36 px z tekstem 13 px (`przejscie.html` i `samouczek.html`, linia 62); przełącznik ustawienia 32 px z tekstem 13 px (`program.html`, linia 141); przełącznik „wszystkie / którykolwiek” jako zaokrąglona pigułka z tekstem 12 px i odstępem 3 px nad i pod tekstem i 10 px z boków (`program.html`, linie 103–104); filtry kroniki jako zaokrąglone pigułki z tekstem 12 px i odstępem 2 px nad i pod tekstem (`przejscie.html`, linie 130–132); wiersz warunku w edycji reguły z odstępem 6 px nad i pod tekstem i 8 px z boków (`program.html`, linia 107); komórka wyboru z odstępem 7 px nad i pod i 10 px z boków w edycji reguły (`program.html`, linia 120) i 8 px i 12 px w wyborze wyposażenia na Postaci (`postac.html`, linia 81); odnośnik „← Siedziba” 36 px (`postac.html`, linia 40); lista wyboru w kolumnie programu 36 px (`program.html`, linia 50; `przejscie.html` i `samouczek.html`, linia 99), a wyszukiwarka i lista „Program” strony mapy 40 px (`mapy.html`, linie 57 i 122); pole liczby z odstępem 6 px nad i pod tekstem i 10 px z boków, bez własnej wysokości (`program.html`, linia 125); wiersze programu rosną dziś z około 20 px do 32 px;
#### `docs/task-cycles/wyglad-wspolny/task.md:56-58`

5. Nagłówek każdej sekcji każdego ekranu stoi w rozmiarze nagłówka sekcji, w `text-strong`, z belką w `accent` po lewej (rzutowana decyzja o akcencie: „at the left of a section heading”), a sekcje stoją jako karty z nagłówkami na `panel` (definicja, „In scope” 1: „karty sekcji z nagłówkami”), jak karta `.card` makiet (pozycja 1). Nagłówkami sekcji są: dziewięć nagłówków, które wytyczne stylu nazywają nazwami sekcji (pozycja 16), nazwy sekcji okna końca wyprawy i „Plan wyprawy” (D-180 nazywa go sekcją), a gdy przyjdą z zadaniami 3 i 5 — „Wyślij na wyprawę” i „Program”, które makiety rysują jako nagłówek sekcji (`mapy.html`, linia 322; `program.html`, linia 280; `przejscie.html`, linia 229; `samouczek.html`, linia 269). Licznik obok nagłówka sekcji („{n} poznanych rzeczy” przy „Zrozumienie”) zostaje w `text-secondary`. Nagłówki „Cel”, „Teren”, „Co tu jest” i „Odbiera” strony mapy, którą stawia zadanie 3, też są nagłówkami sekcji, każdy w swojej karcie, choć `mapy.html` rysuje je małym szarym nagłówkiem 13 px wielkimi literami (linia 42) — różnica od makiety uzgodniona z Mariuszem (Q8, pytanie 2, droga a). Nagłówki grup wewnątrz sekcji — w Wiedzy „Czynności · 18”, „Przedmioty · {n}”, „Stworzenia · {n}” i „od poziomu {n}” — i napis „Koniec przejścia” nad tytułem okna końca wyprawy stoją w `text-strong` w rozmiarze treści 15 px, bez belki i bez karty, a ich licznik („· 18”) w `text-secondary` (Q8, pytanie 1, droga a). Wiersz „Autorzy grafiki” nie jest nagłówkiem sekcji — pozycja 11 (Q8, pytanie 3, droga b). Kartą jest każda sekcja dzisiejszych ekranów, także na ekranach, których makiety nie rysują (karta logowania, lista kont, okno końca wyprawy, Programy); sekcja, która leży już w bloku na `panel` — części karty mapy, „Kto idzie” pod kartą mapy, sekcje okna końca wyprawy — dostaje tylko nagłówek, bez karty w karcie; karty obramowują części ekranu, a nie przestawiają ich, więc pozycja 14 zostaje (Q8, pytanie 4, droga a). Sekcja „Plan wyprawy” (D-180) ma na początku swojego wiersza zwijak (pozycja 10), a za nim belkę i nagłówek sekcji.
6. Wspólny przycisk ma trzy poziomy (D-274, D-44): główny — wypełniony `accent`, tekst w `on-accent`; akcja sekcji — tekst i ramka w `accent`, bez wypełnienia; zwykły i pozostałe rodzaje D-44; wyłączony przycisk główny i wyłączona akcja sekcji tracą akcent i wyglądają jak każdy wyłączony przycisk. Przycisk główny nie bierze pod kursorem tła `highlight`, które bierze każdy inny przycisk (reguła „States of shared controls”), bo jego tekst `on-accent` ma na `highlight` około 1,2:1; jego wygląd pod kursorem i wciśnięty wybiera agent w cyklu z ról tabeli Roles, bez nowej wartości koloru, z tekstem, który na swoim tle trzyma 4,5:1 (D-42), i nazywa go w prośbie o scalenie. Obwódka fokusu stoi 2 px od kontrolki (`--focus-offset`), więc bursztynu nie dotyka. Przycisk niszczący ma w spoczynku tekst i ramkę w `danger` (D-44, rzutowane), a „Restart” jest zwykłym przyciskiem (D-44, D-311, rzutowane).
7. Przyciski, które stoją dziś, biorą poziom, który daje im D-274 (rzutowane): przyciskiem głównym są przycisk wysyłający każdy formularz (karta logowania, „Nie pamiętam hasła”, „Ustaw nowe hasło”, formularze ekranów gry), „Pauza” albo „Wznów” w nagłówku ekranu wyprawy, „Zapisz w programie” i „Wybierz mapę →” na ekranie Postać (dziś odnośnik, `src/browser/view/character-screen.tsx`); „Wejdź” przy każdej postaci w sekcji „Kto idzie” karty mapy, którego rzutowana D-274 nie wymienia, a który zadanie 3 zastępuje jednym „Wejdź jako {imię} →”, jest do tego czasu przyciskiem głównym, wypełnionym `accent`, przy każdej postaci, jak mówi obecna D-274 (Q5); akcją sekcji są „Kup” gałęzi, „+ reguła”, „+ dodaj grupę”, „Oceń na 12 ziarnach” i „Puść w pętlę”, także jako „Puść mimo to” (D-243); każdy inny przycisk zostaje zwykły albo w swoim rodzaju z D-44.

## Choices of the plan

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| „styleguide by ranges”: each slice reads the rules of the styleguide it needs by ranges of lines, found by their headings where an earlier slice moved them; the styleguide whole with `guidelines/testing.md` passes the limit of one agent before any code | the whole styleguide in each slice | a rule outside the ranges is missed until the review of the whole change |
| „quoted passages”: the writer of the foundation step keeps word for word each passage a test quotes whose meaning does not change, and adds new meaning as new sentences | rewording entries freely | many test files carry broken quotations that slices must move |
| The text sizes keep today's token names and take new values (label and detail 13, body 15, heading, map title and game title 17, map card title 24), with new `--font-size-section` 18 and `--font-size-title` 24 | five new tokens by the names of the mockups, renaming every stylesheet | two tokens of equal value stay; a later rename is mechanical |
| Sizes by place are variants and classes of the shared controls whose rules stand in `src/browser/styles.css` | custom properties set by each screen's stylesheet; sizes written per screen on the controls | a place missing its class keeps 40 px; adding it is one line |
| The main button under the pointer underlines its text, pressed it also draws a frame inside the fill in `on-accent` (To do 6, agent's choice, to be named in the request) | `text-strong` as a fill or a frame, a role outside its meaning | a change of one style rule |
| An unchosen tab's text stands in `text-secondary`, as the *Rationale* of the projected D-276 says | `text-label`, which D-40 no longer gives to names of sections | a change of one style rule |
| The chevron of the collapser is an SVG drawn by the shared control in the colour of its text | an icon file in `assets/icons/` (a trust boundary, with a credit) | redrawing in one component |
| The switch of a setting and the bar of tabs are new controls in files of their own | kinds of `ReactButton` | a move of code inside `controls/` |
| The list of credits stays in the document, hidden while folded | the list drawn only while open, which empties the static markup the invariant icon-credits reads | one condition in one component |
| The heading of a form on the login card and the name of a map on its card are titles at 24 px; the card heading has no belt | section headings with a belt, outside the closed list of To do 5 | a class on two headings |
| „Zabierz”, „Wynieś”, the headings of the tiers on Postać and of the sections of a pick are group headings; „sprawdzane od góry” stays a note | section headings with a belt, a new use of `accent` | a class per heading |
| The styleguide is written first (Slices 1 and 2), so each code slice reads the rules it follows | each code slice writing its own rules, many slices changing one large document | a rule that the code proves wrong is corrected by the slice that finds it, with a reviewer's note |
| Quotations of D-44 in test files no slice changes, and the walk of every screen, are a last slice | spreading them over unrelated slices | a slice more |
