**State: draft** — corrected for your answer to an item; the final gate (CI) has not yet run on the corrected head, and one item of "Fix or let through" waits for your answer.

## What you will see

The screen of a map run now looks like the R-A mock-up. On a computer, the header has „❚❚ Pauza” as the main button and the speed as one switch of five joined buttons (1×, 2×, 4×, 8×, 16×); the picked speed is filled. Under the scene stands one card with „Teraz” and „Potem”: „Teraz” has its word in blue and a thin bar that grows with the minutes of the action, „Potem” has its word in green. The four body cards (temperature, satiety, health, energy) are cards with thicker bars. The backpack and the equipment are small plaques with an icon, a name and a count, beside the drawing of the map, and the chronicle and the table of tiles stand under them. In the program, the row of the rule that runs now carries a blue plaque „teraz”, and the row of the rule that comes next a green plaque „potem”. Over the mage's head the badge now says what the mage is doing, such as „Zbierz · patyk”.

On a phone, the screen is one column: the header (the pause sign alone, the speed switch and a „⋯” button with „Restart”, the warning about a cut plan and „Zakończ” in its menu), the scene with „Teraz / Potem”, the four cards in two rows, and then three tabs — Program, Kronika, Plecak — with counters under their names. Only the bar of tabs sticks to the top while you scroll. The second sentence of the tutorial hint about discovered tiles now names the tab „Plecak” when there is no „Teren”. The strips of the regions on the map screen got a darker lower layer so the unlock conditions under the padlocks read better.

After your answer, four defects were fixed: the plaques „teraz” and „potem” now stand at the right of the program row on the line of its first condition, also when the row wraps; on the phone the discovery band, the program, the chronicle and the table of tiles are drawn with the shared card; on the phone „Konto” stays in the menu bar beside the name of the game, no longer on a line of its own; and on the phone a screen reader and the keyboard now meet the cards of „Plecak” after the bar of tabs, in the order the eye sees them.

Screenshots of the game made by the cycle (computer, going on; phone, paused; phone, the menu „⋯”; phone, the tab „Plecak”):

![Computer, a map run going on](https://github.com/mariusznazar/screenshots/blob/8fd9b4da51171b12551009f9268e87bca425fee8/loop2/ekran-wyprawy/fix1-desk-going.png?raw=true)
![Phone, paused](https://github.com/mariusznazar/screenshots/blob/8fd9b4da51171b12551009f9268e87bca425fee8/loop2/ekran-wyprawy/fix1-phone-paused.png?raw=true)
![Phone, the menu ⋯ open](https://github.com/mariusznazar/screenshots/blob/8fd9b4da51171b12551009f9268e87bca425fee8/loop2/ekran-wyprawy/fix1-phone-menu.png?raw=true)
![Phone, the tab Plecak](https://github.com/mariusznazar/screenshots/blob/8fd9b4da51171b12551009f9268e87bca425fee8/loop2/ekran-wyprawy/fix1-phone-pack.png?raw=true)

### Underneath

Three new shared controls (the switch of joined buttons, the „⋯” button with its menu, the badge of an item) carry the new parts, and the screen follows the width of the window to choose the computer or the phone layout. The decision log, the style guide and the coding guideline were updated in the same change.

## For you to decide

### Needed from you

none

### Fix or let through

1. The correction changed the look of the phone's menu bar in two ways nobody asked for by name. The bar with only the name of the game (the waiting screens and the login card) became 4 px taller at phone widths, and between about 800 and 1279 px wide the bar now always takes two lines, even where one would fit. A player sees a slightly taller bar there; nothing breaks. Fixing it needs another correction round with a review; undoing it costs nothing. Letting it through accepts the taller bar. I recommend letting it through, because the bar is correct at 360 px and both changes are small. The weak point: the two-line bar at 800–1279 px was never walked in a browser. Make a task of it? (Minor findings, 10)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

2. This correction answered your answer to an item of this request, and the cycle judged that the task or the foundation required what it changed for the plaques at the right of the row (the task says so) and for the shared card (the style guide's rule on cards), and did not require it for „Konto” in the menu bar (outside this screen) and for the reading order of „Plecak”.
3. Your answers let through, with no task: the sign „▶︎” unchecked in Chrome on Android; the 2 px gap where the mock-up has 3 px; the discovery hint that does not return after „Pokaż podpowiedzi od nowa” (it goes to the tutorial task as a To do); the 28 decisions read by their binding sentences; the 19 min 47 s run of the invariant tests (it joins the open item about the slow local gate in the queued task about tests); the size of the guideline files at 125 898 tokens of 127 000, where the question returns at task 5.
4. A rule row that carries a plaque has about 100 px less room for its condition, so a long condition such as „Zapas poniżej 8 szt. · Patyk” now wraps onto two lines in both layouts. The plaque column stays at the right as the task says; the other way (plaques above the minutes) gave the wrapped look you asked to change.
5. The shared card is given to the blocks by the layout the screen reads in code, not by a width rule of the stylesheet; both switch at 1280 px.
6. On a computer, a screen reader now reads the backpack and the map after the program instead of before it, because the page keeps one structure for both layouts; the keyboard order did not change, since the backpack and the map have nothing to focus.
7. On the phone, the keyboard and a screen reader reach „Konto” after the menu items, while the eye sees it on the first line, beside the name of the game; the other ways left „Konto” alone on a line or moved the mismatch to the computer layout.
8. The decision about the number of the energy card was changed by the cycle: the number now stands in the strong text colour, as the task asks for every card, so the older decision that said the plain text colour was changed to match (Foundation entries, 1).
9. Three decisions were reworded where the code made the old wording false: the pause button is drawn „by its sign”, not „by its icon”; the decision about the icon over the mage's head says it takes the strong text colour too; the older decision about the scene says it has no text only apart from the badge words (Foundation entries, 2 to 4). The definition of the project outside the repository still says „icon alone”; task 5 writes that entry from the definition and has to correct it there too.
10. The decision about where the wear of a weapon is read was written only for the map-run screen. The part that the definition puts on the screen Postać was not written, because the code of that screen does not do it and it belongs to task 2; the project plan has to place that gap.
11. In the phone header the three controls stand at 4 px apart (not the mock-up's 8 px), so that they fit one row at 360 px with 48 px buttons. At 360 px the right text of „Teraz” breaks into two lines at the dot. The main button has the width of the mock-up (96 px) as a new token. The words of a requirement stand over its bar in the header, as in the mock-up, with a new 12 px token.
12. The backpack with the equipment and the drawing of the map are two shared cards beside each other, with no card round the whole world, and the body cards stand on the page, as the mock-up draws them.
13. The action text of the rows „Teraz” and „Potem” stays in the plain text colour; the mock-up draws it in the strong one. No passage of the task names this difference; the cycle read the decision about controls as asking for the plain colour (Minor findings, 7).
14. A „+1” can show on „Kronika” right after a character is sent to a map on the phone, because the first entry of the chronicle appears while the tab „Program” is picked; and a click on „Teraz” with a rule group open for editing still scrolls to the rule (the code was already so).
15. The tests that hold a sentence of a decision by a line were changed or added (about 100 lines in 28 files, comment lines only, and new tests for each new part); the tests that read the screen by the text of a button or tab now find the pause button by its name and the tabs by their names, with no expectation changed.

## Cost

About 15.8 hours of stage time over 105 stages (the stage times are in the record's table of stages), 1 075 million tokens counted with the cache (opus 513 M, sonnet 501 M, haiku 61 M); 7 review rounds: the review of the whole change that failed, one fix of its blocking findings, one fix of its Minor findings, the review of those fixes (passed), the review of the return step (passed), correction 1 and its review (passed). The table of stages is in the committed record (Course of the cycle, Record). Working copies of the agents were removed. No directory of an earlier task was left standing.

## How to merge

Use a merge that keeps the commits (not squash, not rebase), because the link to the record of the cycle survives only then. Also: the foundation has waited for a review through 103 merges since the tag of the last review (foundation-review/2026-11-13); the review is the skill the-way-review-foundation, started in a session in this repository; the backlog already holds an open line „Przegląd fundamentu loop2”; nothing in this request waits for it.

<details>
<summary>W Twoim języku</summary>

**Stan: szkic** — poprawione według Twojej odpowiedzi na pozycję; bramka końcowa (CI) nie biegła jeszcze na poprawionej głowie, a jedna pozycja w „Popraw albo przepuść” czeka na Twoją odpowiedź.

## Co zobaczysz

Ekran wyprawy wygląda teraz jak makieta R-A. Na komputerze nagłówek ma „❚❚ Pauza” jako główny przycisk, a tempo jako jeden przełącznik pięciu złączonych przycisków (1×, 2×, 4×, 8×, 16×); wybrane tempo jest wypełnione. Pod sceną stoi jedna karta z „Teraz” i „Potem”: „Teraz” ma słowo na niebiesko i cienki pasek rosnący z minutami czynności, „Potem” ma słowo na zielono. Cztery karty ciała (temperatura, sytość, zdrowie, energia) są kartami z grubszymi paskami. Plecak i wyposażenie to małe plakietki z ikoną, nazwą i liczbą, obok rysunku mapy, a kronika i tabela kafelków stoją pod nimi. W programie wiersz reguły, która teraz trwa, ma niebieską plakietkę „teraz”, a wiersz reguły następnej zieloną plakietkę „potem”. Nad głową maga plakietka mówi teraz, co mag robi, np. „Zbierz · patyk”.

Na telefonie ekran to jedna kolumna: nagłówek (sam znak pauzy, przełącznik tempa i przycisk „⋯” z „Restart”, ostrzeżeniem o przyciętym planie i „Zakończ” w menu), scena z „Teraz / Potem”, cztery karty w dwóch rzędach, a niżej trzy zakładki — Program, Kronika, Plecak — z licznikami pod nazwami. Przy przewijaniu do góry okna przykleja się tylko pasek zakładek. Drugie zdanie podpowiedzi o odkrytych kafelkach nazywa teraz zakładkę „Plecak”, gdy zakładki „Teren” nie ma. Pasy krain na ekranie Mapy mają ciemniejszą dolną warstwę, żeby warunki pod kłódkami czytały się lepiej.

Po Twojej odpowiedzi naprawiono cztery wady: plakietki „teraz” i „potem” stoją teraz po prawej stronie wiersza programu, w linii jego pierwszego warunku, także gdy wiersz się łamie; na telefonie pasek odkrycia, program, kronika i tabela kafelków są rysowane wspólną kartą; na telefonie „Konto” zostaje w pasku menu obok nazwy gry, a nie w osobnej linii; a na telefonie czytnik ekranu i klawiatura trafiają na karty „Plecak” po pasku zakładek, w kolejności, w jakiej widzi je oko.

Zrzuty ekranu gry zrobione przez cykl są wyżej, w angielskiej części opisu.

### Pod spodem

Trzy nowe wspólne kontrolki (przełącznik złączonych przycisków, przycisk „⋯” z menu, plakietka przedmiotu) niosą nowe części, a ekran idzie za szerokością okna, żeby wybrać układ komputera albo telefonu. Dziennik decyzji, przewodnik stylu i wytyczne kodowania zostały zmienione w tej samej zmianie.

## Do rozstrzygnięcia

### Potrzebne od Ciebie

brak

### Popraw albo przepuść

1. Poprawka zmieniła wygląd paska menu telefonu na dwa sposoby, o które nikt nie prosił z nazwy. Pasek z samą nazwą gry (ekrany oczekiwania i karta logowania) jest o 4 px wyższy przy szerokościach telefonu, a przy szerokości ok. 800–1279 px pasek zawsze ma dwie linie, nawet tam, gdzie zmieściłaby się jedna. Gracz widzi tam nieco wyższy pasek; nic się nie psuje. Poprawa wymaga kolejnej rundy poprawek z przeglądem; cofnięcie nic nie kosztuje. Przepuszczenie przyjmuje wyższy pasek. Polecam przepuścić, bo pasek jest poprawny przy 360 px, a obie zmiany są małe. Słaby punkt: dwulinijkowy pasek przy 800–1279 px nie był oglądany w przeglądarce. Zrobić z tego zadanie? (Uwagi drobne, 10)

### Przyjmujesz przez scalenie

Scalenie przyjmuje te pozycje; jeśli któraś Ci nie odpowiada, napisz która.

2. Ta poprawka odpowiedziała na Twoją odpowiedź na pozycję tego zgłoszenia, a cykl uznał, że zadanie albo fundament wymagały tego, co zmieniła, dla plakietek po prawej stronie wiersza (tak mówi zadanie) i dla wspólnej karty (reguła przewodnika stylu o kartach), a nie wymagały dla „Konto” w pasku menu (poza tym ekranem) i dla kolejności czytania „Plecak”.
3. Twoje odpowiedzi „przepuść”, bez zadania: znak „▶︎” niesprawdzony w Chrome na Androidzie; odstęp 2 px, gdzie makieta ma 3 px; podpowiedź o odkryciu, która nie wraca po „Pokaż podpowiedzi od nowa” (idzie jako punkt do zadania samouczka); 28 decyzji przeczytanych po zdaniach wiążących; 19 min 47 s testów niezmienników (dołącza do otwartej pozycji o wolnej lokalnej bramce w zadaniu o testach); rozmiar plików wytycznych 125 898 tokenów z 127 000, gdzie pytanie wraca przy zadaniu 5.
4. Wiersz reguły z plakietką ma ok. 100 px mniej miejsca na warunek, więc długi warunek, np. „Zapas poniżej 8 szt. · Patyk”, łamie się teraz na dwie linie w obu układach. Kolumna plakietek zostaje po prawej, jak mówi zadanie; inny sposób (plakietki nad minutami) dawał wygląd łamany, który kazałeś zmienić.
5. Wspólna karta jest nadawana blokom według układu, który ekran czyta w kodzie, a nie według reguły szerokości arkusza; oba przełączają się przy 1280 px.
6. Na komputerze czytnik ekranu czyta teraz plecak i mapę po programie, a nie przed nim, bo strona ma jedną strukturę dla obu układów; kolejność klawiatury się nie zmieniła, bo plecak i mapa nie mają niczego do fokusa.
7. Na telefonie klawiatura i czytnik ekranu docierają do „Konto” po pozycjach menu, a oko widzi je w pierwszej linii, obok nazwy gry; inne sposoby zostawiały „Konto” samo w linii albo przenosiły rozjazd na układ komputera.
8. Decyzję o liczbie karty energii cykl zmienił: liczba stoi teraz w mocnym kolorze tekstu, jak każe zadanie dla każdej karty, więc dawna decyzja o zwykłym kolorze została dopasowana (Wpisy fundamentu, 1).
9. Trzy decyzje przeformułowano tam, gdzie kod czynił stare brzmienie fałszywym: przycisk pauzy rysuje się „znakiem”, a nie „ikoną”; decyzja o ikonie nad głową maga mówi, że ona też ma mocny kolor tekstu; starsza decyzja o scenie mówi, że nie ma tekstu poza słowami plakietki (Wpisy fundamentu, 2–4). Definicja projektu poza repozytorium nadal mówi „icon alone”; zadanie 5 pisze ten wpis z definicji i musi tam też to poprawić.
10. Decyzję o tym, gdzie czyta się zużycie broni, zapisano tylko dla ekranu wyprawy. Części, którą definicja stawia na ekranie Postać, nie zapisano, bo kod tamtego ekranu tego nie robi i należy do zadania 2; plan projektu musi to miejsce przydzielić.
11. W nagłówku telefonu trzy kontrolki stoją co 4 px (nie 8 px jak w makiecie), żeby zmieściły się w jednym rzędzie przy 360 px z przyciskami 48 px. Przy 360 px prawy tekst „Teraz” łamie się w kropce na dwie linie. Główny przycisk ma szerokość makiety (96 px) jako nowy token. Słowa warunku stoją nad paskiem w nagłówku jak w makiecie, z nowym tokenem 12 px.
12. Plecak z wyposażeniem i rysunek mapy to dwie wspólne karty obok siebie, bez karty wokół całego świata, a karty ciała stoją na stronie, tak jak rysuje to makieta.
13. Tekst czynności w wierszach „Teraz” i „Potem” zostaje w zwykłym kolorze tekstu; makieta rysuje go w mocnym. Żaden fragment zadania nie nazywa tej różnicy; cykl odczytał decyzję o kontrolkach jako wymagającą zwykłego koloru (Uwagi drobne, 7).
14. Na telefonie zaraz po wysłaniu postaci na mapę „Kronika” może pokazać „+1”, bo pierwszy wpis kroniki pojawia się, gdy wybrana jest zakładka „Program”; a kliknięcie „Teraz” przy otwartej edycji grupy reguł nadal przewija do reguły (kod tak już działał).
15. Zmieniono lub dodano testy trzymające zdanie decyzji linią (ok. 100 linii w 28 plikach, tylko komentarze, oraz nowe testy dla każdej nowej części); testy czytające ekran po tekście przycisku lub zakładki znajdują teraz przycisk pauzy po nazwie, a zakładki po ich nazwach, bez zmiany oczekiwań.

## Koszt

Ok. 15,8 godziny czasu etapów w 105 etapach (czasy w tabeli etapów w rekordzie), 1 075 mln tokenów razem z pamięcią podręczną (opus 513 M, sonnet 501 M, haiku 61 M); 7 rund przeglądu: przegląd całej zmiany, który nie przeszedł, jedna poprawka uwag blokujących, jedna poprawka uwag drobnych, przegląd poprawek (przeszedł), przegląd kroku zwrotnego (przeszedł), poprawka 1 i jej przegląd (przeszedł). Tabela etapów jest w zatwierdzonym rekordzie (Przebieg cyklu, Rekord). Kopie robocze agentów usunięto. Żaden katalog wcześniejszego zadania nie został.

## Jak scalić

Scal tak, żeby zachować commity (bez squasha i rebase), bo link do rekordu cyklu przeżywa tylko wtedy. Ponadto: fundament czeka na przegląd przez 103 scalenia od tagu ostatniego przeglądu (foundation-review/2026-11-13); przegląd to skill the-way-review-foundation uruchamiany w sesji w tym repozytorium; w backlogu stoi już otwarta linia „Przegląd fundamentu loop2”; nic w tym zgłoszeniu na to nie czeka.

</details>

## Technical changes

The change has 77 commits on top of `main` (13b1327b), grouped here by what each group does; the last four are correction 1.

- Foundation entries (`33778b83`, then `d10db3ce`, `47143100`): the decision log, the invariants and the glossary written before any code (see *Foundation entries*), 28 test files with `decision:` lines moved to the new wording (comment lines only).
- Tokens and shared controls (slices 1–7): `src/browser/tokens.css` (the role `running` and the tokens of the map-run screen), the switch of joined buttons (`src/browser/view/controls/react-joined-switch.tsx`), the badge of an item (`react-item-badge.tsx`), the button „⋯” with its menu (`react-more-menu.tsx`), the description under the name of a tab (`react-button.tsx`), their looks in `src/browser/styles.css` and on the page of all states (`src/browser/kitchen-sink/`).
- The header (slices 8a, 8b, 23): `src/browser/view/run-header.tsx` and `src/browser/run-screen.css`; the sign „❚❚ Pauza”, the switch of the pace, the phone header, the thin bars.
- The frame „Teraz / Potem” and the badge over the head (slices 9, 10, 20): `src/browser/view/now-rows.tsx`, `now-lines.ts`, `world-area.tsx`, `scene.tsx`, `scene-picture.ts`.
- The plaques of the program (slices 11a, 11b): `src/browser/view/rule-list.tsx`, `src/browser/program-panel.css`.
- The badges of the backpack and the gear (slices 12–15b, 21): `src/browser/view/backpack-badges.ts`, `gear-lines.ts`, `world-area.tsx`; the old lines of the backpack and the gear removed.
- The phone layout (slices 16–19, 22): `src/browser/view/page-layout.ts`, `chronicle.ts`, `run-screen.tsx`, `tabs-area.tsx`, `run-entry.ts`; the tabs Program, Kronika and Plecak with counters, the picks of the two layouts.
- The hint 4 sentence (`src/browser/sim/data/hints.ts`) and the darker layer of the strips on the map screen (`src/browser/maps-screen.css`, slices 24, 25).
- The style guide and the coding guideline (slices 26–28, the return step): `guidelines/styleguide-browser-view.md`, `guidelines/coding-browser-module.md`.
- The fix of the review of the whole change (`c7b9e404`, `47143100`, `7cb55f63`, `55f03a4d`, then ten commits `03a2e509` … `fedf2d12`): the focus after a second „Zakończ”, the world drawn with no card round it, the tab bar as a plain strip, D-178, the Minor findings (a token for the main button, `ReactMoreMenuBlock` for the sample, `RunScreen.dispose()`, a cache in `nowAndNext`, shorter comments, a shared test helper `tests/view/stylesheet-rules.mjs`).
- The return step (`d10db3ce`, `efbcdf77`, `30fce920`): the decision log matched to the code, stale comments and the skill `loop2-play` (both copies) corrected.
- Correction 1 (`6329272e`, `1d4b75e0`, `a51157e7`, `c34fb762`): the plaques in their own column at the right of the rule row (`src/browser/view/rule-list.tsx`, `src/browser/program-panel.css`); the menu bar of the phone with the name and „Konto” on the first line (`src/browser/view/menu-bar.tsx`, `src/browser/styles.css`); the goods of the world after the program and the bar of tabs in the markup, the `order` hack removed, the shared class `card` for the phone blocks (`src/browser/view/run-screen.tsx`, `world-area.tsx`, `tabs-area.tsx`, `src/browser/run-screen.css`); the style guide rules on cards, the menu bar, the phone order and the plaques.

## Checks

The final gate is the CI run on this request's last head: pending (the link and each check will be written here when the run ends). The first CI run, on head `26c38c25`, passed: check `tests` success, 2026-12-18 10:04:13 – 10:11:47 UTC (7 min 34 s), https://github.com/mariusznazar/loop2/actions/runs/50272227338; correction 1 changed the code after it, so that run is no longer the final gate. No command of the cycle's own ran the whole gate (the advisor of the day decided so).

1. List of tests failing before the change: none. It was taken from the final gate of the merged branch `task/przyciecie-komentarzy`, whose CI run on head 83e54e59 (pull request 218, check `tests`) succeeded; the base 13b1327b is a merge commit whose tree equals the tree of its second parent, so no gate ran on the base.
2. Own-work checks, per slice, are in the reports `reports/slice-*-report.md` of the record; each slice ran its focused checks with exit 0 on its final run (the new tests were seen failing first). Full-directory runs by the agent of the Minor fix on head `fedf2d12`: tests of the view and of the simulation after the build, 4524 pass and 0 fail; the whole `tests/invariants` directory exit 0, 282 passed, 1883 subtests, 19 min 47 s.
3. User-interface states and screenshots: walks in Chromium (Playwright CLI, since the Playwright MCP did not connect) at 1280 × 720 and at 360 px with touch; screenshots in the screenshots repository, branch `loop2/ekran-wyprawy` (commits named in the reports); the whole screen was set beside the mock-up in the report of the first fix (table of 24 differences, each with its passage or marked). Unchecked: Chrome on Android (the sign U+FE0E), Firefox, Edge, a real phone; a finished map run in the walk of the header.
4. Foundation check `python -B .the-way/elements/common/foundation_check.py` on the final tree without `--skip-test-citations`: exit 0, 0 errors; `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings. The five guideline files: 313 980 characters = 125 592.0 tokens (limit 127 000, counted as `.the-way/task-cycle/slice_size.py` counts).
5. Form check `python -B .the-way/task-cycle/request_check.py .runs/task-cycles/ekran-wyprawy/request.md --task .runs/task-cycles/ekran-wyprawy/frozen-task.md`: exit 0 (3 runs); private paths check on this description `python -B .the-way/task-cycle/private_paths_check.py .runs/task-cycles/ekran-wyprawy/request.md`: exit 0. The four checks on the copy of the record `docs/task-cycles/ekran-wyprawy` (all `python -B .the-way/task-cycle/<name>.py docs/task-cycles/ekran-wyprawy`): `private_paths_check` exit 0 (85 files, 0 listed), `image_files_check` exit 0 (0 listed), `remarks_check` exit 0 (39 reports, 101 items, 0 not in the remarks), `record_form_check` exit 0 (2 sub-items, 0 reasons); 3 runs each (the first record commit and the correction), on the original and on the copy.
6. Long runs: the whole `tests/invariants` directory, 19 min 47 s, on head `fedf2d12`, run by the agent of the Minor fix (the other gate runs beside it were not counted); no run of the gate on the cycle's own system.
7. Working copies left: none. Directories of earlier tasks kept: none.

## Foundation entries

Written by the foundation step before the code (commit `33778b83`) and changed by the fixes and the return step:

1. D-178 (row: none, `the cycle's`): the number of nature energy stands in `text-strong`, as every card number does, so the older sentence about the plain text role was changed; the passages of the accepted task that decide it are To do 8 and To do 24.
2. D-515, new, projected: the phone layout of the screen of a map run (one column, the tabs Program, Kronika, Plecak, their counters, the header with „⋯”); the word „icon” of the projected wording is „sign” here (`the cycle's` for that word).
3. D-365, `the cycle's`: the icon over the mage's head takes `text-strong`, which the badge words beside it no longer contradict.
4. D-321, D-450, `the cycle's`: their *Verification* names what the scene and the explanation stand beside today.
5. Projected, whole: D-130, D-132, D-43, D-64, D-21, D-320, D-335, D-343, D-62, D-455, D-456, D-509, the invariant `design-token-contrast` and the glossary term „badge of an item”.
6. Projected, in part: D-467 (the map-run part), D-311, D-334, D-308, D-322 (the sentence on the icon of the plaque of a discovery), D-501, D-276, D-40, D-42; tied to the sentence that already states the part, no edit: D-274, D-44, D-499.
7. Rows: 1 → D-515; 3 → D-276; 7 → `design-token-contrast`; 8 → D-40; 9 → D-42; 11 → D-335; 12 and 17 → D-334; 13 → already in D-40; 16 → D-501; 18 → D-368; 19 → D-346; 20 → D-370; 2, 4, 5, 10, 14, 15 → the style guide.
8. Moved to the `tests:` clause of their *Verification* (the return step and the second fixer): D-130, D-320, D-334, D-335, D-501, D-515, D-311, D-346, D-370, D-368, D-40, D-276, D-308; pairs of examples kept only for the parts no test holds. The foundation check lists no invariant for a corrected sentence with a test left unchanged.
9. Tests holding a decision sentence by a `decision:` line, added or changed by this change: the cases of the new shared controls in `tests/view/shared-controls.test.mjs`, `run-controls-look.test.mjs`, `run-header-look.test.mjs`, `run-header-phone.test.mjs`, `scene-badge-words.test.mjs`, `now-frame.test.mjs`, `rule-plaques*.test.mjs`, `item-badges.test.mjs`, `chronicle-picks.test.mjs`, `run-screen-phone*.test.mjs`, `world-look.test.mjs`, `world-goods*.test.mjs`, `end-window.test.mjs` (D-368), `body-row-motion.test.mjs` (D-509); and the 97 comment lines of the foundation step.
10. Pairs of examples added by the writer that no row gives: D-368 got a pair for the colours of the pieces of the time bar until a test asserts them (the test now asserts them, slice 23); any pair left stands word for word in the decision log under its entry (the entries marked `the cycle's` above have none other).
11. Style guide: rule "Bars of the game" (general) and the new list of the rules of the screen of a map run (27 rules); no guideline rule with `Decision: none` was written.

## Minor findings

The Minor findings no fix made:

1. Review of the whole change, 4: the gap between the words of a requirement and its bar is `--space-2xs` (2 px) for the mock-up's 3 px; the scale has no 3 px (`src/browser/run-screen.css`, the rule near line 399).
2. Review of the whole change, 6: in the phone layout the cards of „Plecak” stand before the band and the bar of tabs in the document and are moved after them by `order`; a screen reader reads the backpack before the bar (`src/browser/run-screen.css`, the end of the file).
3. Review of the whole change, 16: the sign „▶︎” with the selector U+FE0E was not checked in Chrome for Android.
4. Review of the whole change, 11 (in part): `src/browser/view/gear-lines.ts` keeps its name while it holds the badges of the gear.
5. Review of the fix, B: D-178 *Rejected* keeps the line „the body row as it stood, with no nature energy”; the template gives `unknown` for an entry marked `the cycle's`; a matter of form (`foundations/decisions.md`, D-178).
6. Review of the fix, C: the action text of „Teraz” and „Potem” in `text` where the mock-up draws `--strong` rests on a reading, not on a named difference (comparison row 17 of `reports/fix-1-report.md`).
7. Review of the return step, 1: D-515 says „sign” but the definition outside the repository still says „icon alone”, and task 5 writes that entry from the definition (`foundations/decisions.md`, D-515).
8. Review of the return step, 2: three *Rationale* passages still say what the change made false: D-365 near `foundations/decisions.md:13926`, D-512 near `:12938`, D-457 near `:14419`.
9. Review of the return step, 3: D-346 *Verification* says „through results”, a word of the test, not of the log (`foundations/decisions.md`, D-346).
10. Review of correction 1, 2: the bar with only the name of the game (the waiting screens and the login card) is 4 px taller at phone widths; between about 800 and 1279 px the bar always takes two lines, even where one would fit (`src/browser/styles.css`, the rules of the menu bar; worked out from the layout, not measured).
11. Review of correction 1, 1: the new rule of the style guide says every phone part of the program and tabs areas is a card, but the bar of tabs is one of those parts and deliberately not a card; name the four parts (the discovery band, the program place, the chronicle, the table) (`guidelines/styleguide-browser-view.md`, near line 1677).
12. Review of correction 1, 3: the style guide's menu bar rule does not say that the keyboard reaches „Konto” after the menu items in the phone layout; half a sentence would keep a later change from "fixing" the order and breaking the computer layout (`guidelines/styleguide-browser-view.md`, the rule of the menu bar).

## Findings outside the task's scope

1. Found in walks, the main branch too (it goes as a To do item to the queued task of the tutorial, not into this request): if tutorial hints are brought back with „Pokaż podpowiedzi od nowa” while a discovery still stands, the discovery hint does not return at the next discovery (`src/browser/view/hint-tracker.ts`; the cause was read in code, not confirmed by a test).
2. The skill `loop2-play` stood untrue in two places and was corrected by the return step; the rest of its text was not audited against the new screen.
3. The part of D-467 for the screen Postać ("under the tiles") is a gap left by task 2 and is for the plan of project 4.

## Course of the cycle

- **Task and sources:** the task „Ekran wyprawy” (item 4 of the plan of project 4, accepted 2026-12-11, re-approved 2026-12-17), dependencies 3 and 8 done; sources: the approved project definition (sha256 d4c0265fe124) and the mock-up `przejscie.html`, layout R-A.
- **Process pin:** `389d57f135b5a412c9eb4088675ea51271316711`, not moved; no gate ran on it separately.
- **Spec:** none; the task left no open design choice, the questions Q1–Q19 and the 19 rows were settled.
- **Route:** planned slices (the change crosses header, switch, menu, frame, plaques, cards, badges, phone tabs, kitchen sink, hint data, about 30 foundation entries and three guideline files); no attempt was discarded.
- **Plan:** `plan.md` of the record, 31 slices (1–28, with 8a/8b, 11a/11b, 15a/15b), 34 foundation entries; size report `plan-size.md`.
- **Choices:** 13 other choices of the cycle, in the questions table of the record (the layout of the page as one tree with `hidden` tabs, the text colour of the badge, D-467 in part, and others).
- **Blocking findings left:** none; the five blocking findings of the review of the whole change were fixed and the review of the fix passed.
- **Corrections:** correction 1, for your remarks in the comment on this request (https://github.com/mariusznazar/loop2/pull/219#issuecomment-7837370909; the remarks are in the record, `reports/correction-1-remarks.md`); no reset base (no attempt was discarded); sources of the pairs: item 8 · defect, item 8 · not-required.
- **Record:** the link to the commit that adds it is written here after the commit.
