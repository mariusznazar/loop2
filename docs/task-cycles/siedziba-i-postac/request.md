**State: draft** — corrected for your remarks; the corrected branch has to pass the full test run (CI) before it is marked ready, and nothing here waits for your answer except what you accept by merging.

## What you will see

Siedziba and the screen of a character now look and work like the mockups.

**Siedziba** opens with the picture of the camp, then the title „Siedziba” with one sentence under it saying what the place is. Under that stand two tabs: „Drużyna”, with the number of characters under its name, and „Skrzynka”, with „{pieces} / {capacity}” under its name. Every time you enter Siedziba it opens on „Drużyna”.
- „Drużyna” holds, at the top, the heart plaque „♥ Wskrzeszenia {used} z {all}” with a small „ⓘ”; a click opens a short explanation next to it (which closes by a second click, a click elsewhere or Escape), and the plaque is red when no resurrection is left. Under it stand the cards of the characters in a grid: a small picture of the character, its name, its generation and archetype, a line with a dot that says what it does now, „Zatrzymaj” while it loops, the lines of the report from your absence with „Odbierz”, and at the foot of the card the main button „Wybierz mapę →” (or „Podejrzyj wyprawę” while the character is in a manual map run). The whole card opens the character's own screen. The dashed „+ nowa postać” closes the row.
- „Skrzynka” holds a bar of how full the chest is and a grid of square tiles, one for each item with its count in the corner and one for each separate piece of a weapon or a tool. A click on a tile opens its details: a small window next to the tile on a computer, a sheet that slides in from the bottom on a phone. The details give the icon, the name, how many of it the chest holds, the description, where it comes from and its base values; for a single piece also its numbers. They close with „✕”, a click outside (on a phone, a touch outside) or Escape.
- The link „Autorzy grafiki” is the last thing on the screen and opens the credits of the icons in a window (a sheet on a phone).

**The screen of a character** now starts with a header card: a larger picture, the name, the generation and archetype with its icon, the line with the dot that says what it does, the resurrection plaque, and on the right the large main button „Wybierz mapę →” (or „Zatrzymaj” while it loops). Under the card stand two tabs, „Wyposażenie” with „{n} z {m} miejsc” and „Umiejętności” with „{k} pkt do wydania” or the number of known trees. Each visit opens „Wyposażenie”, where the figure and the gear tiles stand in one column and the lines of wear, the pick of an item and the sentence about the unfinished map run stand beside them (under them on a phone). „Umiejętności” shows each tree as a row with a thicker bar.

Since your remarks the tabs of every screen take the width of their own mockup, and on a phone they share the bar in equal parts; the cells of the item pick on the screen of a character stand on the darker fill the mockup draws.

Screenshots of the game (the test account only), computer and phone:

![Siedziba after the correction, tabs, computer](https://github.com/mariusznazar/screenshots/blob/8d707523df23f7a0594baecfb4fc237683e206e3/loop2/siedziba-i-postac/correction1-pc-siedziba.png?raw=true)
![Postać after the correction, tabs, phone](https://github.com/mariusznazar/screenshots/blob/8d707523df23f7a0594baecfb4fc237683e206e3/loop2/siedziba-i-postac/correction1-ph-postac.png?raw=true)
![The login card after the correction, tabs, phone](https://github.com/mariusznazar/screenshots/blob/8d707523df23f7a0594baecfb4fc237683e206e3/loop2/siedziba-i-postac/correction1-ph-login.png?raw=true)

![Siedziba, tab Drużyna, computer](https://github.com/mariusznazar/screenshots/blob/0b196e7f18105fe1fe8bd6839bb6965db8f3689f/loop2/siedziba-i-postac/slice17-game-s-team-desk.png?raw=true)
![Siedziba, tab Skrzynka with the details of an item, computer](https://github.com/mariusznazar/screenshots/blob/940b66d3e14a2216999a7945c83de31cd7e1ae74/loop2/siedziba-i-postac/fix-whole-details-computer.png?raw=true)
![Siedziba, tab Drużyna, phone](https://github.com/mariusznazar/screenshots/blob/0b196e7f18105fe1fe8bd6839bb6965db8f3689f/loop2/siedziba-i-postac/slice17-game-s-team-phone.png?raw=true)
![Siedziba, details of an item as a sheet, phone](https://github.com/mariusznazar/screenshots/blob/940b66d3e14a2216999a7945c83de31cd7e1ae74/loop2/siedziba-i-postac/fix-whole-details-phone.png?raw=true)
![Postać, tab Wyposażenie with an open pick, computer](https://github.com/mariusznazar/screenshots/blob/0b196e7f18105fe1fe8bd6839bb6965db8f3689f/loop2/siedziba-i-postac/slice17-game-p-gear-pick-desk.png?raw=true)
![Postać, tab Umiejętności with an open tree, computer](https://github.com/mariusznazar/screenshots/blob/0b196e7f18105fe1fe8bd6839bb6965db8f3689f/loop2/siedziba-i-postac/slice17-game-p-skills-desk.png?raw=true)
![Postać, tab Wyposażenie, phone](https://github.com/mariusznazar/screenshots/blob/0b196e7f18105fe1fe8bd6839bb6965db8f3689f/loop2/siedziba-i-postac/slice17-game-p-gear-pick-phone.png?raw=true)

### Underneath

The change adds shared parts of the screens (a block that lies over the screen, the picture of a character, the plaque, the details of an item, a grid of chest tiles) and two new kinds of the shared button, and rewrites the style guide, the coding guide and about thirty entries of the foundation to say what the screens now do.

## For you to decide

### Needed from you

none

### Fix or let through

none

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

1. The link „Autorzy grafiki” is drawn as a quiet text link, which makes it a second kind of „secondary action”. The accepted task and the mockup both ask for that look, but an existing decision allowed this look only under forms, so the cycle widened that decision by one sentence. The other way was to draw the link as an ordinary button, which would depart from the task and the mockup.
2. The icon in the details of an item stands in a 40 px square with a 28 px icon, as the mockup draws it. The task's wording could be read as a 40 px icon in a 52 px square, and the first build did that; the review found the mockup's reading closer to what you agreed, and the cycle took it. Reversing it is two small values.
3. On the screen of a character the content of a tab stands directly under the tabs, with no card round it, as in the mockup; on Siedziba the content of a tab stands in a card, as the task says.
4. Values the cycle chose where neither the task nor the mockup gives one: the sheet from the bottom slides in over 200 ms and stands still where the system asks for less motion; the details window opens above its tile when only the room above holds it; the plaque's explanation closes when you change the tab or leave Siedziba; the sentence „Kliknij miejsce, żeby coś założyć ze skrzynki albo zdjąć.” is hidden while the tiles are locked by an unfinished map run; the „✕” of a block over the screen stands 10 px from the corner and the count of a chest tile 4 px from the right, as the mockup draws them; the lines of wear sit 10 px apart and 14 px under the sentence, as the mockup draws them although the task states no value.
5. Foundation entries you did not see in the task document, each one the cycle wrote or widened: one sentence added to the decision on the secondary action (item 6); one sentence on the field of the picture of a character on its card (it stands on the card's background, framed in the divider colour and unchanged under the pointer); the sentence on the track of the bar of a tree now names the three backgrounds it stands on, since it no longer stands on a card; the glossary term „secondary action” now counts the link „Autorzy grafiki”; and ten decisions gained an example, a *complies* and a *violates*, that the cycle wrote for a part no test holds (the lists of the lighter fills and of the things of later tasks, the square tile on a phone, one credits list, the figure standing still, where the pick of a slot stands in each layout, the first map run through the card's button, and a further section of Siedziba under the tabs). The examples stand word for word in the lower part (Foundation entries).
6. Changed tests that hold a sentence of the foundation: the contrast test now also checks the track of the tree bar against the page colour and the highlight colour; the test of the picture container keeps its assertions while its description now says that the container serves every picture the picture decision places; and about 190 lines in tests that tie a case to a sentence of a decision were added, about 100 removed or re-pointed (no assertion changed in them). The foundation check run on the finished change lists nothing.
7. Choices of the correction: each screen's bar of tabs takes the side padding of its own mockup (Siedziba 28 px, the screen of a character 20 px, the screen of a map run 16 px; the login card and the page of all states have no mockup of their tabs and keep 16 px); on a phone the tabs share the bar in equal parts, but none is narrower than its own text, so a bar whose tabs do not fit still scrolls; the cells of the item pick on the screen of a character take the mockup's fill, and the cells of the rule panel and of the program editor keep theirs, which you let through.
8. This correction answered your answers to the items of this request: you asked for the tabs and for the cell of the item pick to match the mockups, for three stale messages of tests and a missing line of a test to be mended, and for a fresh reader of the decisions nobody had read whole in the first review; the cycle judged that the task did not require the tabs and the pick cell (the earlier look task owns them) and that the task and the foundation did require the mended messages, the missing line and the two contradictions between entries that the fresh reading found.

## Cost

About 8 h 25 min of work in about 100 stages (the planner, the foundation entries, 19 slices, the reviews, the return step and the correction), on the strongest model (283 M tokens), the same-class model (530 M) and the cheaper model (125 M); 939 M tokens in all, almost all of them read from the cache. The whole-change review, the return-step review and the fresh reading each failed once, were fixed once and passed on the second look; the correction after your remarks went through one more fix round. The table of stages is in the committed record ([stages.md](RECORD_STAGES_LINK)).

## How to merge

Merge with a merge commit that keeps the commits, since the link to the record survives only then. The foundation of this repository has waited for a review through 98 merges since the tag of the last review; the review is the skill `the-way-review-foundation` started in a session in this repository, the open line „Przegląd fundamentu loop2 (skill `the-way-review-foundation`)” in your backlog covers it, and nothing in this request waits for it.

<details>
<summary>W języku zadania (po polsku)</summary>

**Stan: wersja robocza** — poprawiona po twoich uwagach; poprawiona gałąź musi przejść pełny przebieg testów (CI), zanim oznaczę ją jako gotową, a nic tu nie czeka na twoją odpowiedź poza tym, co przyjmujesz przez scalenie.

## Co zobaczysz

Siedziba i ekran postaci wyglądają teraz i działają jak makiety.

**Siedziba** zaczyna się obrazem obozu, potem tytułem „Siedziba” z jednym zdaniem pod nim, które mówi, czym jest to miejsce. Pod spodem stoją dwie zakładki: „Drużyna” z liczbą postaci pod nazwą i „Skrzynka” z „{sztuki} / {pojemność}” pod nazwą. Każde wejście na Siedzibę otwiera „Drużynę”.
- „Drużyna” ma u góry plakietkę z sercem „♥ Wskrzeszenia {użyte} z {wszystkie}” ze znakiem „ⓘ”; kliknięcie otwiera obok niej krótkie objaśnienie (zamyka je drugie kliknięcie, kliknięcie obok albo Escape), a plakietka jest czerwona, gdy nie zostało żadne wskrzeszenie. Pod nią stoją karty postaci w siatce: mały obrazek postaci, imię, pokolenie i archetyp, linia z kropką mówiąca, co postać robi, „Zatrzymaj” w pętli, linie raportu z nieobecności z „Odbierz”, a na dole karty główny przycisk „Wybierz mapę →” (albo „Podejrzyj wyprawę”, gdy postać jest w przejściu ręcznym). Cała karta prowadzi do ekranu postaci. Przerywane „+ nowa postać” zamyka rząd.
- „Skrzynka” ma pasek zapełnienia skrzynki i siatkę kwadratowych kafli: jeden dla każdego przedmiotu z liczbą w rogu i jeden dla każdego osobnego egzemplarza broni albo narzędzia. Kliknięcie kafla otwiera jego szczegóły: małe okienko przy kaflu na komputerze, arkusz wysuwany od dołu na telefonie. Szczegóły podają ikonę, nazwę, ile tego jest w skrzynce, opis, skąd to pochodzi i wartości bazowe; przy egzemplarzu także jego liczby. Zamykają je „✕”, kliknięcie poza nimi (na telefonie dotknięcie poza nimi) i Escape.
- Odnośnik „Autorzy grafiki” jest ostatnią rzeczą na ekranie i otwiera autorów ikon w oknie (na telefonie w arkuszu).

**Ekran postaci** zaczyna się teraz kartą nagłówka: większy obrazek, imię, pokolenie i archetyp z ikoną, linia z kropką mówiąca, co postać robi, plakietka wskrzeszeń, a po prawej duży główny przycisk „Wybierz mapę →” (albo „Zatrzymaj” w pętli). Pod kartą stoją dwie zakładki, „Wyposażenie” z „{n} z {m} miejsc” i „Umiejętności” z „{k} pkt do wydania” albo liczbą poznanych drzew. Każda wizyta otwiera „Wyposażenie”, gdzie ludzik z kafelkami stoi w jednej kolumnie, a obok (na telefonie pod spodem) wiersze zużycia, wybór przedmiotu i zdanie o niezakończonym przejściu. „Umiejętności” pokazują każde drzewo jako wiersz z grubszym paskiem.

Od twoich uwag zakładki każdego ekranu mają szerokość swojej makiety, a na telefonie dzielą pasek na równe części; komórki wyboru przedmiotu na ekranie postaci stoją na ciemniejszym wypełnieniu, jakie rysuje makieta. Zrzuty ekranu gry (tylko konto testowe) stoją wyżej, w części angielskiej.

### Pod spodem

Zmiana dodaje wspólne części ekranów (blok leżący nad ekranem, obrazek postaci, plakietkę, szczegóły przedmiotu, siatkę kafli skrzynki) i dwa nowe rodzaje wspólnego przycisku oraz przepisuje wytyczne stylu, wytyczne kodu i około trzydziestu wpisów fundamentu, żeby mówiły, co ekrany teraz robią.

## Do rozstrzygnięcia

### Potrzebne od ciebie

none

### Napraw albo przepuść

none

### Przyjmujesz przez scalenie

Scalenie przyjmuje te pozycje; jeśli któraś ci nie odpowiada, powiedz która.

1. Odnośnik „Autorzy grafiki” jest rysowany jako cichy odnośnik tekstowy, co czyni go drugim rodzajem „akcji pobocznej”. Przyjęte zadanie i makieta oba proszą o taki wygląd, ale istniejąca decyzja dopuszczała go tylko pod formularzami, więc cykl rozszerzył tę decyzję o jedno zdanie. Inna droga to zwykły przycisk, który odszedłby od zadania i makiety.
2. Ikona w szczegółach przedmiotu stoi w kwadracie 40 px, ikona ma 28 px, jak rysuje makieta. Słowa zadania można było czytać jako ikonę 40 px w kwadracie 52 px i pierwsza wersja tak robiła; przegląd uznał odczyt makiety za bliższy temu, co ustaliłeś, i cykl go przyjął. Odwrócenie to dwie małe wartości.
3. Na ekranie postaci treść zakładki stoi bezpośrednio pod zakładkami, bez karty wokół, jak na makiecie; na Siedzibie treść zakładki stoi w karcie, jak mówi zadanie.
4. Wartości, które cykl wybrał tam, gdzie nie dają ich ani zadanie, ani makieta: arkusz od dołu wsuwa się 200 ms i stoi nieruchomo, gdy system prosi o mniej ruchu; okienko szczegółów otwiera się nad kaflem, gdy tylko miejsce nad nim je mieści; objaśnienie plakietki zamyka się przy zmianie zakładki albo wyjściu z Siedziby; zdanie „Kliknij miejsce, żeby coś założyć ze skrzynki albo zdjąć.” jest ukryte, gdy kafelki zablokowało niezakończone przejście; „✕” bloku nad ekranem stoi 10 px od rogu, a liczba na kaflu skrzynki 4 px od prawej krawędzi, jak rysuje makieta; wiersze zużycia stoją 10 px od siebie i 14 px pod zdaniem, jak rysuje makieta, choć zadanie nie podaje wartości.
5. Wpisy fundamentu, których nie widziałeś w dokumencie zadania, każdy napisany albo rozszerzony przez cykl: jedno zdanie dopisane do decyzji o akcji pobocznej (pozycja 6); jedno zdanie o polu obrazka postaci na jej karcie (stoi na tle karty, w ramce w kolorze rozdzielającym i bez zmiany pod kursorem); zdanie o torze paska drzewa wymienia teraz trzy tła, na których stoi, bo nie stoi już na karcie; hasło słownika „akcja poboczna” liczy teraz odnośnik „Autorzy grafiki”; a dziesięć decyzji dostało przykład, *complies* i *violates*, który cykl napisał dla części, której żaden test nie trzyma (listy jaśniejszych wypełnień i rzeczy późniejszych zadań, kwadratowy kafel na telefonie, jedna lista autorów, ludzik stojący nieruchomo, gdzie stoi wybór miejsca w każdym układzie, pierwsze przejście przez przycisk karty i dalsza sekcja Siedziby pod zakładkami). Przykłady stoją słowo w słowo w części dolnej (Foundation entries).
6. Zmienione testy trzymające zdanie fundamentu: test kontrastu sprawdza teraz także tor paska drzewa wobec koloru strony i koloru podświetlenia; test kontenera obrazków zachowuje asercje, a jego opis mówi teraz, że kontener serwuje każdy obrazek, który stawia decyzja o obrazkach; około 190 linii w testach wiążących przypadek ze zdaniem decyzji dodano, około 100 usunięto albo przepięto (żadna asercja się w nich nie zmieniła). Kontrola fundamentu uruchomiona na gotowej zmianie nic nie wypisuje.
7. Wybory korekty: pasek zakładek każdego ekranu ma boczny odstęp z makiety swojego ekranu (Siedziba 28 px, ekran postaci 20 px, ekran przejścia 16 px; karta logowania i strona wszystkich stanów nie mają makiety swoich zakładek i zostają przy 16 px); na telefonie zakładki dzielą pasek na równe części, ale żadna nie jest węższa niż jej własny tekst, więc pasek, w którym zakładki się nie mieszczą, nadal się przewija; komórki wyboru przedmiotu na ekranie postaci mają wypełnienie z makiety, a komórki panelu reguły i edytora programu zostają przy swoim, co przepuściłeś.
8. Ta korekta odpowiedziała na twoje odpowiedzi do pozycji tej prośby: kazałeś dopasować zakładki i komórkę wyboru przedmiotu do makiet, poprawić trzy nieaktualne komunikaty testów i brakującą linię testu oraz zlecić świeżemu czytelnikowi decyzje, których pierwszy przegląd nie przeczytał w całości; cykl uznał, że zadanie nie wymagało zakładek ani komórki wyboru (należą do wcześniejszego zadania o wyglądzie), a że zadanie i fundament wymagały poprawionych komunikatów, brakującej linii i dwóch sprzeczności między wpisami, które znalazło świeże czytanie.

## Koszt

Około 8 h 25 min pracy w około 100 etapach (planista, wpisy fundamentu, 19 slice'ów, przeglądy, krok zwrotny i korekta), na modelu najmocniejszym (283 M tokenów), tej samej klasy (530 M) i tańszym (125 M); razem 939 M tokenów, prawie wszystkie czytane z pamięci podręcznej. Przegląd całości, przegląd kroku zwrotnego i świeże czytanie nie przeszły za pierwszym razem, zostały raz poprawione i przeszły za drugim; korekta po twoich uwagach przeszła jeszcze jedną rundę poprawek. Tabela etapów jest w zatwierdzonym zapisie przebiegu ([stages.md](RECORD_STAGES_LINK)).

## Jak scalić

Scal commitem scalającym, który zachowuje commity, bo odnośnik do zapisu przebiegu przeżywa tylko wtedy. Fundament tego repozytorium czeka na przegląd przez 98 scaleń od tagu ostatniego przeglądu; przegląd to skill `the-way-review-foundation` uruchomiony w sesji w tym repozytorium, otwarta linia „Przegląd fundamentu loop2 (skill `the-way-review-foundation`)” w twoim backlogu go obejmuje i nic w tej prośbie na niego nie czeka.

</details>

## Technical changes

Eighty-two commits on the base of the merge of the earlier look task (`c5ae2f43`), the two commits of the record's copy among them; 70 files, +9194 −1910 lines. By group:
- **Foundation entries** (`a4cb3d30` … `539b176e`, `f86dd1c2`; after the review `dd31c5bf`, `4e03de30`, `9ea0181f`; the return step `e18a7d3e`, `c8825ff4`, `a0fdcdfe`): D-502 and D-503 new; about thirty decisions, two invariants (`loop2-container-sprites`, `design-token-contrast`) and one glossary term written or widened.
- **Style guide and coding guide** (`4d2ee555`, `15b9bccb`, `6e559de1`, `d66a39a4`, and the fix `d8a7836a` … `617c22d9`): the rules of Siedziba and of the screen Postać rewritten; the coding guide's examples of the screen Postać, the menu bar and the controls follow.
- **Shared controls and parts** (`cd52473f`, `f5e8375d`, `04236d84`; `74ab80d9` … `adb1a374`; `44e37783` … `9be24c34`): the kinds `item-tile` and `explain` of `ReactButton`, the slot and tall variants, `over-screen` (window beside an anchor, sheet with a layer, window in the middle), `character-portrait`, `resurrection-plaque`, the plaque's words in `team-lines.ts`.
- **Siedziba** (`2e10d518` … `4dad84ba`, `49752a6a`, `10297369` … `914f2635`, `527e3b8e` … `38cf2e03`, `5439530f` … `2ada4f92`): the title, the tabs, the report row, the credits window, the cards of characters, `chest-lines`, `item-details`, `chest-grid`, `tab-closers`.
- **Postać** (`6bb0ecb1` … `87ca1b0d`, `8ff6f428` … `1a2bd71e`, `24e31a94` … `258c8353`, `6bc37509` … `44b709b0`): the header card, the tab bar and counters, the two-column tab „Wyposażenie”, the rows of the trees.
- **Tests that re-point decisions** (`9f472b87`, `6d5603ff`, `4d2208c4`, `fa67081d`) and **the final comparison with the mockups** (`d9668f0f`, `86685003`).
- The quotations of changed decisions in tests, about 190 lines added and 100 removed or re-pointed, no assertion changed in them.
- **Correction 1** (`7a33b8a3`, `3d517b75`, `af029dee`): the tabs (`ReactTabBar`, `src/browser/styles.css`, `src/browser/tokens.css`: the side padding `--tab-padding-inline` of each screen's bar from its mockup, equal parts of the bar in the phone layout with no tab narrower than its text, no gap between the tabs), the fill of the item pick cell (`panel`, set by the place), three stale assertion messages and the `decision: D-44` line of the case of the chest tiles, and the styleguide rules; the fix of the fresh reading's findings (`78d9732c`: the *Verification* of D-499, the *Rationale* and *Rejected* of D-40 and the *Verification* of D-421; `adf8e8b8`: the styleguide sentence on D-499 and Siedziba in the 52 px tabs and its source; `73c14e1f`: the heading the gear tab no longer has in messages and names of tests, one quotation re-pointed).

## Checks

1. **Final gate:** the CI run on the request's last head, `3003a081`, is the final gate: check `tests`, success, 2026-12-12 04:12:43 – 04:22:54 UTC, 10 min 11 s ([the run](https://github.com/mariusznazar/loop2/actions/runs/48929410618/job/150487784360)); no check failed or did not run, and no check is long (none over 15 minutes). A run on the earlier head `a0fdcdfe` was cancelled by the push of the record commits. No local run of the full gate was made, by the start argument of the cycle, which the day advisor's signal released for this CI run. Tests failing before the change: none (taken from the CI check of the merged earlier request, https://github.com/mariusznazar/loop2/pull/213, head 76ce27af).
2. **Focused checks, each exit 0 at the head:** `python -B .the-way/elements/common/foundation_check.py` (0 errors, no listed line, run without `--skip-test-citations` on the finished change); `python -B .the-way/instruction-files/check_instructions.py`; the test file of every changed or new test (`npm test -- tests/view/<file>.test.mjs`, 343 cases in the 11 files of the return step and 9 view files in the review of the fix), the invariant tests of token values, token sources, token contrast and focus outline, the size test, prettier, eslint, the typecheck; `test_loop2_container_sprites.py` ran with Docker and passed (61 s).
3. **Not run or not checked:** a manual map run that ended or was completed, a character in a loop, „Odbierz” in a real browser, a weapon with wear in an open pick, the chest changing under open details in a real browser, Firefox, Edge, a real phone, the plaque sentence in red after a death: you let these through, since tests hold each of them; `ruff` on the sprites test in the worktree of the fix (the venv was absent; ran in the review). The full gate: see item 1.
4. **Walks** (Chromium at 1280×720 and 360×740 with touch, the made-up test account only): slices 6, 9, 10, 12, 13, 14, 15, 17, 19 and the fix, and in correction 1 every screen with tabs (Siedziba, Postać, the login card, the screen of a map run, the page of all states) and every place with the item pick, widths measured against the mockups (nine screenshots, the screenshots repository commit `8d707523`); slice 17 compared every composable state with the mockups by measured values and by screenshot and found eight faults, fixed. Screenshots lie in the repository `github.com/mariusznazar/screenshots`, branch `loop2/siedziba-i-postac`; none is in this repository.
5. **Own-work checks:** each executor's report holds one; slice 18's froze the explanation at its opening and exactly the two rewritten cases failed; slice 7's three invariant tests were seen failing on a deliberate break; the foundation agents compared each projected sentence with the definition by script.
6. **Form check of this description:** `python -B .the-way/task-cycle/request_check.py .runs/task-cycles/siedziba-i-postac/request.md --task .runs/task-cycles/siedziba-i-postac/task.md`, exit 0 (4 runs); **check of private paths** on the description, `python -B .the-way/task-cycle/private_paths_check.py .runs/task-cycles/siedziba-i-postac/request.md`, exit 0 (4 runs), and on the committed copy of the record, `python -B .the-way/task-cycle/private_paths_check.py docs/task-cycles/siedziba-i-postac`, exit 0 on the second run (the first listed 401 absolute paths and one note link, cleaned by one rewriting of every text file of the copy; 2 runs); **image check** `python -B .the-way/task-cycle/image_files_check.py docs/task-cycles/siedziba-i-postac`, exit 0 (1 run, 67 files, none an image).
7. **Remarks check and check of the form of the rounds:** `python -B .the-way/task-cycle/remarks_check.py` exit 0 on the original and on the copy (63 items, 0 missing from the process remarks; 2 runs on the original, 1 on the copy); `python -B .the-way/task-cycle/record_form_check.py` exit 0 on the original and on the copy (2 sub-items read, 0 reasons; 2 runs on the original, 1 on the copy). Neither listed an item the cycle holds wrong.
8. **Working copies left:** none. A command of the fix agent of the return step wrote a temporary file outside its directory and removed it in the same command. **Directories of earlier tasks kept:** none.

## Foundation entries

1. **Projected, written whole or in part:** D-502 (what stands on Siedziba and in what order), D-503 (how Siedziba shows the items of the chest, with „w skrzynce: {n}” counting the pieces of the kind also in the details of a piece), D-27, D-282, D-184, D-246, D-389, D-474, D-475, D-445, D-446, D-447, D-199, D-201, D-461 whole; D-499, D-39, D-40, D-42, D-44, D-274, D-276, D-272, D-217, D-280, D-330, D-287, D-467 and the invariant `loop2-container-sprites` in the part this change makes true.
2. **Rows of *Settlements to record*:** 1 → D-40, 2 → style guide, 3 → D-27, 4 → D-217, 5 and 6 → D-44, 7 → D-287, 8 → the sentence in the view of Siedziba with its test, 9 → D-39, 10 → D-217, 11 → D-446, 12 → D-503, 13, 14, 15 → style guide.
3. **The cycle's, with the pairs word for word** (a *complies* or *violates* the row and the projected entry do not give):
  - **D-275**, one sentence added (item 6 of *For you to decide*): „The link „Autorzy grafiki”, which stands alone as the last thing of Siedziba and opens the window of the credits over the screen (D-27), is a secondary action as well, its text at the small size.” violates, the part added: „„Podejrzyj wyprawę” or another action outside a form drawn as underlined text by its likeness to „Autorzy grafiki””.
  - **D-446**, one sentence for the field of the picture on the card on Siedziba (stands on `panel`, framed in `divider`, unchanged under the pointer) and the pair: complies, the parts added: „the picture standing still in both places”; violates, the part added: „the picture moving in its frames on the card on Siedziba or in the header card”.
  - **D-40**, the sentence on the track of the bar of a tree at 2:1 against `page`, `panel` and `highlight`; and the pair: complies, the part added: „on `highlight` at rest and under the pointer alike, lighter than the card or the block they stand in, the tile of a character in the card „Wyślij na wyprawę”, the badge of an item framed in `divider` and the clock in the header of the screen of a map run with no frame.”; violates, the part added: „the badge of an item or the clock of the screen of a map run with no background of its own.”
  - **D-503**: complies: „each tile a square in both layouts, in the phone layout as wide as its column and as high as it is wide”; violates: „a tile of the phone layout stretched to the width of its column at the height of the computer layout's tile”.
  - **D-27**: complies, the part added: „the window of Siedziba showing the section of credits of the login card”; violates, the part added: „a second list of credits for Siedziba apart from the section of the login card”.
  - **D-445**: violates, the part added: „the figure moving in the header card beside the character's name in place of the middle of the slots”.
  - **D-461**: complies: „in the computer layout the pick standing beside the tiles of the slots and the figure, in the tab „Wyposażenie”; in the phone layout the pick standing under the tiles”; violates: „in the computer layout the pick opening under the tile touched, among the tiles of the slots; in the phone layout the pick standing beside the tiles, the screen scrolling to the side”.
  - **D-467**: complies, the part added: „on the screen Postać the lines of the wear under the tiles of the gear in the phone layout”; violates, the part added: „the lines of the wear beside the tiles in the phone layout, the screen scrolling to the side”.
  - **D-44**: complies, the parts added: „the item tile and the explanation button shown on the kitchen-sink page in each of their states”, and in the item „the tile of a slot …” the words „beside it in the computer layout and under it in the phone layout”; violates, the part added: „the kind of the plaque named a plaque in the code or on the kitchen-sink page”.
  - **D-282**: violates, the part added: „a further section of Siedziba standing under the content of its tabs”.
  - **D-330**: complies: „a player with one character at the camp reaching the first map run by „Wybierz mapę →” on its card, the row of Skraj lasu and „Wejdź””; violates: „„Wybierz mapę →” opening the screen Mapy with only that character in „Kto idzie””.
  - **The glossary term „secondary action”**: now counts the link „Autorzy grafiki”.
4. **Gaps against the approved text:** D-282's examples and D-474's rationale keep today's wording where the projected text names screens of tasks 3 and 4 (you handled it: points were added to the documents of the map task and of the run-screen task, so those two tasks will write these places); D-461's projected *Verification* contradicted its own rule and was reworded.
5. **Invariants:** `loop2-container-sprites` (its sentence now says every picture the picture decision places; its test keeps its assertions, its description says the new sentence), `design-token-contrast` (the track of the tree bar against `page`, `panel` and `highlight`; two pairs added to its test, red first). The foundation check lists no corrected invariant sentence.
6. **No new topical section** of the decision log; D-502 and D-503 stand in „Screen Mapy and Siedziba”.
7. **Text edits after the fresh reading** (`78d9732c`): D-499's *Verification* no longer lists tests of the bar at section headings on Siedziba and Postać; D-40's *Rationale* and *Rejected* name the field of the picture in the header card of Postać as the one on `highlight` and add that the field of the picture on the card on Siedziba keeps `panel`, as D-446 gives it; D-421's *Verification* example names the folded credits of the login card and the credits window over Siedziba. Binding sentences unchanged; written by a direct edit of the log, not through the skill, which the review of the correction checked against the template (a process remark of the cycle).

## Minor findings

1. (return-step review, M3) One line of the comment at `src/browser/styles.css:510` runs to about 160 characters; the comments around it wrap at about 100. You let it through.
2. (review of the return step's fix) The report marks one example of D-445 as added by the cycle although the projected entry holds it; the step only cut its tail, which a test now holds. You let it through.
3. (review of the fix of the whole change, N3) The focus fix treats any focused element with `tabindex="-1"` that is not a control as the host of a screen (`src/browser/view/over-screen.tsx`, `closeKeepingFocus`); today that also covers the name heading on Postać, which is harmless; a later screen with such a control in a list would have its focus moved to the opener.
4. (style guide) Three sentences of the rules of Siedziba and Postać on where the focus goes after a click on plain text (`guidelines/styleguide-browser-view.md`, about lines 2746–2748, 2890–2893, 2927–2929) are slightly loose but true. You let them through.
5. (fresh reading, m6) The rewritten rules of the style guide repeat values of the design tokens and wording of decisions, which the guidelines template asks them not to do; the whole file keeps that convention and the only cost is drift when a token changes.
6. (review of correction 1, n1) In the phone layout the least width of a tab is its own text, no longer 48 px: a short-named tab in a bar too narrow for its tabs could fall under the 48 px target of the touch rule (`src/browser/styles.css`, the equal parts of the bar; suggested: `flex: 1 0 var(--touch-target-min)` with `min-width: max-content`); no screen hits it today, every bar fits (149–172 px tabs).
7. (correction 1) The measurement of the phone layout lists the tab bar's content 4 px wider than its box: the room of the focus ring reaching into the page padding; the page does not scroll sideways. The style guide file fails `prettier --check` on the base as well.

## Findings outside the task's scope

1. The cells of the pick in the rule panel and in the program editor (shared `.button.pick-cell`, D-461 gives them to the program editor) have no fill where `program.html` draws `panel2`; you let this through.
2. A sticky bar of tabs covered by scrolling content was fixed by `z-index: 1` in the stylesheets of Siedziba and Postać only (`src/browser/headquarters.css`, `src/browser/character-screen.css`); another screen with a sticky bar and positioned content may have the same fault.
3. `src/browser/knowledge-screen.css` lines 111–116 say the branches of Wiedza are indented as those of Postać; lines 224–229 were corrected in this request; the screen Wiedza is a later task.
4. Content of the mockups differs: the pocket tiles read „Kieszeń” where the mockup has „Kieszeń 2/3”, and „+1 pkt czeka w pętli” has no „ · ” before it (the words of the accepted decisions); the name on the card of a character is a 48 px target on a phone (D-396), so the archetype stands lower than in the mockup. You let these through.
5. From the fix executor's **Defects left uncorrected**: the three loose focus sentences (Minor findings, 4).

## Course of the cycle

- **Task and sources:** the task „loop2: Siedziba i Postać” (plan item 2 of the plan of project 4, accepted 2026-12-11, file sha256 f674594db1fd; the definition sha256 f907e34173fe); the mockups `siedziba.html` and `postac.html` (variant P-C); the base is the merge of the earlier look task, `c5ae2f43`.
- **Process pin:** `c81d2fa3fe762e2ae70ba583d6997a361b1c0e72`, not moved.
- **Spec:** none; the task left no open design choice, the five questions carried to the cycle were choices of how to make what is settled.
- **Route:** planned slices (the change spans two screens, shared controls, the stylesheets, two guides and about thirty entries; one agent cannot hold it). No attempt discarded.
- **Plan:** 19 slices and the foundation entries (`plan.md` in the record); the planner's plan had 17 slices; slice 18 was added for two clock-tick cases, and slice 13 was split into 13 and 19 when files grew; the order made: foundation entries, 1–12, 13, 19, 2 (corrected), 18, 14, 8 (repaired), 15, 16, 17, then the reviews.
- **Corrections:** correction 1 after your remarks of 2026-12-12 (remarks `reports/correction-1-remarks.md` in the record; pairs: item 8 · not-required, item 8 · defect, item 14 · defect); reset base none, no attempt discarded.
- **Choices:** 38 questions, answers and choices in the questions table of the record (`cycle.md`, *Questions and autonomous choices*), among them the names of the two kinds (`item-tile`, `explain`), the amendment of the decision on the secondary action, the mockup's 40 px icon square, the removed card of a tab, and the shared parts in the view folder.
- **Blocking findings left:** none; the two blocking findings of the review of the whole change, the one of the review of the return step and the two of the fresh reading were fixed and passed their review.
- **Record:** docs/task-cycles/siedziba-i-postac/, link by the SHA of the commit that adds it: [docs/task-cycles/siedziba-i-postac/](https://github.com/mariusznazar/loop2/blob/27b32318cc47c018cc860f57b25e10bc830552bf/docs/task-cycles/siedziba-i-postac), commit 27b32318cc47c018cc860f57b25e10bc830552bf.
