**State: draft** — the final gate (CI on this request) is still running; once it is green the request is marked ready, and items 1 to 5 of "Fix or let through" wait for your answer.

## What you will see

The screen of a map run now looks like the R-A mock-up. On a computer, the header has „❚❚ Pauza” as the main button and the speed as one switch of five joined buttons (1×, 2×, 4×, 8×, 16×); the picked speed is filled. Under the scene stands one card with „Teraz” and „Potem”: „Teraz” has its word in blue and a thin bar that grows with the minutes of the action, „Potem” has its word in green. The four body cards (temperature, satiety, health, energy) are cards with thicker bars. The backpack and the equipment are small plaques with an icon, a name and a count, beside the drawing of the map, and the chronicle and the table of tiles stand under them. In the program, the row of the rule that runs now carries a blue plaque „teraz”, and the row of the rule that comes next a green plaque „potem”. Over the mage's head the badge now says what the mage is doing, such as „Zbierz · patyk”.

On a phone, the screen is one column: the header (the pause sign alone, the speed switch and a „⋯” button with „Restart”, the warning about a cut plan and „Zakończ” in its menu), the scene with „Teraz / Potem”, the four cards in two rows, and then three tabs — Program, Kronika, Plecak — with counters under their names. Only the bar of tabs sticks to the top while you scroll. The second sentence of the tutorial hint about discovered tiles now names the tab „Plecak” when there is no „Teren”. The strips of the regions on the map screen got a darker lower layer so the unlock conditions under the padlocks read better.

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

1. Some checks were not done. The sign „▶︎” of „Wznów” was drawn as text only in desktop Chromium; nobody looked at it in Chrome on Android, where it could appear as a coloured emoji. Firefox, Edge and a real phone were not tried either, and a finished map run could not be built in the walk of the header, so that state was checked by tests only. If the sign is wrong, a player on a phone sees an odd button when the game is paused. Checking it in this request costs a few minutes on a phone and, if it fails, a round of correction with its review; undoing it, nothing. Making a task of it leaves the sign unchecked until someone looks; undoing it, nothing. Letting it through accepts the risk; undoing it costs a correction after a player has seen it. I recommend a quick look by hand, since it is one button on one screen. Its weak point: a fault found only on your phone still needs a correction round. Check it by hand now, make a task of it, or let it through? The steps by hand, whose result you write down as a remark: 1. Open the game on a phone in Chrome, send a character to a map. 2. Press the pause button in the header; it should show the play sign „▶” as a plain black-on-amber sign, not a coloured picture. 3. Press it again; it should show the two bars „❚❚” (Checks, 3).
2. Some defects found in the walks are left in the code. A player will see them: (a) in the program, where a rule row has so much data that it wraps, the plaques „teraz” and „potem” stand under the action on the left, not at the right of the row as the task says; (b) on the phone, the discovery band, the program, the chronicle and the table of tiles are drawn with a copy of the look of a card instead of the shared card; (c) on the phone, the „Konto” button of the page's menu bar breaks onto its own line (outside this screen); (d) the 2 px gap between the words of a requirement and its bar, where the mock-up has 3 px, because the scale of spacing has no 3 px; (e) on the phone, a screen reader reads the cards of „Plecak” before the bar of tabs, though the eye sees them after it (the keyboard order was measured and is right); (f) if tutorial hints are brought back with „Pokaż podpowiedzi od nowa” while a discovery still stands, the discovery hint does not return — this is so on the main branch too. Fixing them in this request costs a correction round with a review each time (the first two are the biggest); undoing it, nothing. Making a task of each costs a later session; undoing it, nothing. Letting them through leaves them as they are. I recommend making a task of (a), (b) and (f) and letting the others through, since (a) belongs to the program look of the next task and (f) is not caused by this change. Their weak point: (a) shows on every program with long rules. Fix them in this request, make a task of them, or let them through? (Minor findings, 1 to 6; Findings outside the task's scope, 1 to 4)
3. The review of the whole change read 17 of 100 selected decisions whole and read the index of the rest; it named 28 further decisions that bear on the change as read only by their binding sentences and changed parts. If one of them says something the change breaks, it is found only when a later change meets it. A fresh reviewer reading them costs a long session and a round of review; undoing it, nothing. Letting it through costs nothing today. I recommend letting it through, since the review of the fix and the review of the return step read the changed parts again and the checks of the foundation pass. Its weak point: those 28 were the ones least covered by tests. Read them in this request, make a task of it, or let it through?
4. One long check no open task speeds up: the whole directory of invariant tests ran 19 minutes 47 seconds (the run by the agent that fixed the Minor findings, in the background; no other full gate ran beside it). The CI check of this request takes about the same time. The proposed task: speed up the invariant tests, which of them can run in parallel is not known — it starts by finding out from the time of each file. Make a task of it? (Checks, 6)
5. The size of the five guideline files that one slice reads is 125 592 tokens, at the limit of 127 000 set for this task alone. The next screens (tasks 5, 6 and 7) will meet the same limit with about 1 400 tokens left. Nothing breaks now. Letting it through leaves the next task to decide where to find room; making a task of it now costs a session and shortens the testing guidelines that every part reads. I recommend letting it through, since the plan already says the question returns at task 5. Its weak point: the next cycle will stop on a blocked request if nobody acts. Make a task of it, or let it through?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

6. The decision about the number of the energy card was changed by the cycle: the number now stands in the strong text colour, as the task asks for every card, so the older decision that said the plain text colour was changed to match. The task is the reason; the cycle did not keep the old colour because the task's wording for every card number is explicit (Foundation entries, 1).
7. Three decisions were reworded where the code made the old wording false: the pause button is drawn „by its sign” (the sign „❚❚”), not „by its icon”, because an icon in this log means a picture file; the decision about the icon over the mage's head says it takes the strong text colour too; the older decision about the scene says it has no text only apart from the badge words (Foundation entries, 2 to 4). The definition of the project outside the repository still says „icon alone”; task 5 writes that entry from the definition and has to correct it there too.
8. The decision about where the wear of a weapon is read was written only for the map-run screen. The part that the definition puts on the screen Postać („under the tiles”) was not written, because the code of that screen does not do it and it belongs to task 2; the project plan has to place that gap.
9. In the phone header the three controls stand at 4 px apart (not the mock-up's 8 px), so that they fit one row at 360 px with 48 px buttons. At 360 px the right text of „Teraz” breaks into two lines at the dot, so that the action name is not cut. The main button has the width of the mock-up (96 px) as a new token. The words of a requirement stand over its bar in the header, as in the mock-up, with a new 12 px token.
10. The backpack with the equipment and the drawing of the map are two shared cards beside each other, with no card round the whole world, and the body cards stand on the page: this is what the mock-up draws and what the first review demanded (a card inside a card was forbidden).
11. The action text of the rows „Teraz” and „Potem” stays in the plain text colour; the mock-up draws it in the strong one. No passage of the task names this difference; the cycle read the decision about controls as asking for the plain colour (Minor findings, 7).
12. A „+1” can show on „Kronika” right after a character is sent to a map on the phone, because the first entry of the chronicle appears while the tab „Program” is picked; and a click on „Teraz” with a rule group open for editing still scrolls to the rule (the task says it scrolls nothing there; the code was already so).
13. Changed tests that hold a sentence of a decision by a line (the cycle added or changed such lines in about 100 tests, comment lines only in 28 files; and new tests for each new part). The tests of the invariant on contrast gained the pairs for the blue role and for the dark text on the picked button; the check of the foundation lists no invariant with a changed sentence and an unchanged test.
14. The tests that read the screen by the text of a button or tab (four helpers and two files) now find the pause button by its name and the tabs by their names, since the pause button starts with a sign and the tabs carry a counter; no expectation changed.

## Cost

About 14.5 hours of stage time over 121 stages (the stage times are in the record's table of stages), 947 million tokens counted with the cache (sonnet 475 M, opus 412 M, haiku 61 M); 5 review rounds: the review of the whole change that failed, one fix of its blocking findings, one fix of its Minor findings, the review of those fixes (passed) and the review of the return step (passed). The table of stages is in the committed record (Course of the cycle, Record). Working copies of the agents were removed. No directory of an earlier task was left standing.

## How to merge

Use a merge that keeps the commits (not squash, not rebase), because the link to the record of the cycle survives only then. Also: the foundation has waited for a review through 103 merges since the tag of the last review (foundation-review/2026-11-13); the review is the skill the-way-review-foundation, started in a session in this repository; the backlog already holds an open line „Przegląd fundamentu loop2”; nothing in this request waits for it.

<details>
<summary>W Twoim języku</summary>

**Stan: szkic** — bramka końcowa (CI na tym zgłoszeniu) jeszcze biegnie; gdy będzie zielona, zgłoszenie dostaje znak „gotowe”, a pozycje od 1 do 5 w „Popraw albo przepuść” czekają na Twoją odpowiedź.

## Co zobaczysz

Ekran wyprawy wygląda teraz jak makieta R-A. Na komputerze nagłówek ma „❚❚ Pauza” jako główny przycisk, a tempo jako jeden przełącznik pięciu złączonych przycisków (1×, 2×, 4×, 8×, 16×); wybrane tempo jest wypełnione. Pod sceną stoi jedna karta z „Teraz” i „Potem”: „Teraz” ma słowo na niebiesko i cienki pasek rosnący z minutami czynności, „Potem” ma słowo na zielono. Cztery karty ciała (temperatura, sytość, zdrowie, energia) są kartami z grubszymi paskami. Plecak i wyposażenie to małe plakietki z ikoną, nazwą i liczbą, obok rysunku mapy, a kronika i tabela kafelków stoją pod nimi. W programie wiersz reguły, która teraz trwa, ma niebieską plakietkę „teraz”, a wiersz reguły następnej zieloną plakietkę „potem”. Nad głową maga plakietka mówi teraz, co mag robi, np. „Zbierz · patyk”.

Na telefonie ekran to jedna kolumna: nagłówek (sam znak pauzy, przełącznik tempa i przycisk „⋯” z „Restart”, ostrzeżeniem o przyciętym planie i „Zakończ” w menu), scena z „Teraz / Potem”, cztery karty w dwóch rzędach, a niżej trzy zakładki — Program, Kronika, Plecak — z licznikami pod nazwami. Przy przewijaniu do góry okna przykleja się tylko pasek zakładek. Drugie zdanie podpowiedzi o odkrytych kafelkach nazywa teraz zakładkę „Plecak”, gdy zakładki „Teren” nie ma. Pasy krain na ekranie Mapy mają ciemniejszą dolną warstwę, żeby warunki pod kłódkami czytały się lepiej.

Zrzuty ekranu gry zrobione przez cykl są wyżej, w angielskiej części opisu.

### Pod spodem

Trzy nowe wspólne kontrolki (przełącznik złączonych przycisków, przycisk „⋯” z menu, plakietka przedmiotu) niosą nowe części, a ekran idzie za szerokością okna, żeby wybrać układ komputera albo telefonu. Dziennik decyzji, przewodnik stylu i wytyczne kodowania zostały zmienione w tej samej zmianie.

## Do rozstrzygnięcia

### Potrzebne od Ciebie

brak

### Popraw albo przepuść

1. Nie wykonano części sprawdzeń. Znak „▶︎” przy „Wznów” oglądano jako tekst tylko w Chromium na komputerze; nikt nie sprawdził go w Chrome na Androidzie, gdzie mógłby wyjść jako kolorowa ikonka. Nie próbowano też Firefoksa, Edge'a ani prawdziwego telefonu, a ukończonej wyprawy nie dało się ułożyć w spacerze po nagłówku, więc ten stan sprawdzono tylko testami. Gdy znak jest zły, gracz na telefonie zobaczy dziwny przycisk przy zatrzymanej grze. Sprawdzenie w tym zgłoszeniu kosztuje kilka minut na telefonie, a przy błędzie rundę poprawek z przeglądem; cofnięcie nic nie kosztuje. Zadanie na później zostawia znak niesprawdzony; cofnięcie nic nie kosztuje. Przepuszczenie przyjmuje ryzyko; cofnięcie kosztuje poprawkę po tym, jak gracz to zobaczy. Polecam szybkie obejrzenie ręką, bo to jeden przycisk na jednym ekranie. Słaby punkt: błąd znaleziony dopiero na Twoim telefonie i tak wymaga rundy poprawek. Sprawdzić teraz, zrobić z tego zadanie czy przepuścić? Kroki ręczne, których wynik zapisujesz w uwadze: 1. Otwórz grę na telefonie w Chrome, wyślij postać na mapę. 2. Naciśnij przycisk pauzy w nagłówku; powinien pokazać znak „▶” jako zwykły ciemny znak na bursztynie, a nie kolorowy obrazek. 3. Naciśnij go ponownie; powinien pokazać dwie kreski „❚❚” (Sprawdzenia, 3).
2. W kodzie zostały wady znalezione w spacerach. Gracz je zobaczy: (a) w programie, gdy wiersz reguły ma dużo danych i się łamie, plakietki „teraz” i „potem” stoją pod czynnością po lewej, a nie po prawej stronie wiersza, jak chce zadanie; (b) na telefonie pasek odkrycia, program, kronika i tabela kafelków mają kopię wyglądu karty zamiast wspólnej karty; (c) na telefonie przycisk „Konto” w pasku menu strony łamie się do osobnej linii (poza tym ekranem); (d) odstęp 2 px między słowami warunku a jego paskiem, gdzie makieta ma 3 px, bo skala odstępów nie ma 3 px; (e) na telefonie czytnik ekranu czyta karty „Plecak” przed paskiem zakładek, choć oko widzi je po nim (kolejność klawiatury zmierzono i jest dobra); (f) jeśli podpowiedzi wrócą przez „Pokaż podpowiedzi od nowa”, gdy odkrycie jeszcze stoi, podpowiedź o odkryciu nie wraca przy następnym — tak jest też na głównej gałęzi. Poprawa w tym zgłoszeniu kosztuje rundę poprawek z przeglądem za każdym razem (dwie pierwsze są największe); cofnięcie nic nie kosztuje. Zadanie na później kosztuje osobną sesję; cofnięcie nic nie kosztuje. Przepuszczenie zostawia wady jak są. Polecam zrobić zadanie z (a), (b) i (f), a resztę przepuścić, bo (a) należy do wyglądu programu następnego zadania, a (f) nie wynika z tej zmiany. Słaby punkt: (a) widać w każdym programie z długimi regułami. Poprawić w tym zgłoszeniu, zrobić zadanie czy przepuścić? (Uwagi drobne, 1–6; Znaleziska poza zakresem zadania, 1–4)
3. Przegląd całej zmiany przeczytał w całości 17 ze 100 wybranych decyzji i przeczytał indeks reszty; wskazał 28 dalszych decyzji dotyczących zmiany jako czytanych tylko po zdaniach wiążących i zmienionych fragmentach. Jeśli któraś mówi coś, co zmiana łamie, wyjdzie to dopiero przy późniejszej zmianie. Świeży recenzent kosztuje długą sesję i rundę przeglądu; cofnięcie nic nie kosztuje. Przepuszczenie dziś nic nie kosztuje. Polecam przepuścić, bo przegląd poprawek i przegląd kroku zwrotnego czytały zmienione fragmenty ponownie, a sprawdzenia fundamentu przechodzą. Słaby punkt: te 28 to decyzje najsłabiej pokryte testami. Przeczytać w tym zgłoszeniu, zrobić zadanie czy przepuścić?
4. Jedno długie sprawdzenie, które nie przyspiesza żadne otwarte zadanie: cały katalog testów niezmienników biegł 19 minut 47 sekund (uruchomił go w tle agent poprawiający uwagi drobne; obok nie biegła inna pełna bramka). Sprawdzenie CI tego zgłoszenia trwa mniej więcej tyle samo. Proponowane zadanie: przyspieszyć testy niezmienników; które mogą biec równolegle, nie wiadomo — zadanie zaczyna od sprawdzenia czasu każdego pliku. Zrobić z tego zadanie? (Sprawdzenia, 6)
5. Pięć plików wytycznych czytanych przez jeden kawałek ma 125 592 tokenów, przy limicie 127 000 ustalonym tylko dla tego zadania. Kolejne ekrany (zadania 5, 6 i 7) trafią na ten sam limit z zapasem ok. 1 400 tokenów. Teraz nic się nie psuje. Przepuszczenie zostawia następnemu zadaniu decyzję, skąd wziąć miejsce; zadanie teraz kosztuje sesję i skraca wytyczne testów, które czytają wszystkie części. Polecam przepuścić, bo plan już mówi, że pytanie wraca przy zadaniu 5. Słaby punkt: kolejny cykl stanie na zablokowanym zgłoszeniu, jeśli nikt nie zadziała. Zrobić zadanie czy przepuścić?

### Przyjmujesz przez scalenie

Scalenie przyjmuje te pozycje; jeśli któraś Ci nie odpowiada, napisz która.

6. Decyzję o liczbie karty energii cykl zmienił: liczba stoi teraz w mocnym kolorze tekstu, jak każe zadanie dla każdej karty, więc dawna decyzja mówiąca o zwykłym kolorze została dopasowana. Powodem jest zadanie; cykl nie zachował starego koloru, bo jego brzmienie dla liczby każdej karty jest wyraźne (Wpisy fundamentu, 1).
7. Trzy decyzje przeformułowano tam, gdzie kod czynił stare brzmienie fałszywym: przycisk pauzy rysuje się „znakiem” („❚❚”), a nie „ikoną”, bo ikona w tym dzienniku oznacza plik z obrazkiem; decyzja o ikonie nad głową maga mówi, że ona też ma mocny kolor tekstu; starsza decyzja o scenie mówi, że nie ma tekstu poza słowami plakietki (Wpisy fundamentu, 2–4). Definicja projektu poza repozytorium nadal mówi „icon alone”; zadanie 5 pisze ten wpis z definicji i musi tam też to poprawić.
8. Decyzję o tym, gdzie czyta się zużycie broni, zapisano tylko dla ekranu wyprawy. Części, którą definicja stawia na ekranie Postać („pod kafelkami”), nie zapisano, bo kod tamtego ekranu tego nie robi i należy do zadania 2; plan projektu musi to miejsce przydzielić.
9. W nagłówku telefonu trzy kontrolki stoją co 4 px (nie 8 px jak w makiecie), żeby zmieściły się w jednym rzędzie przy 360 px z przyciskami 48 px. Przy 360 px prawy tekst „Teraz” łamie się w kropce na dwie linie, żeby nazwa czynności nie była ucięta. Główny przycisk ma szerokość makiety (96 px) jako nowy token. Słowa warunku stoją nad paskiem w nagłówku jak w makiecie, z nowym tokenem 12 px.
10. Plecak z wyposażeniem i rysunek mapy to dwie wspólne karty obok siebie, bez karty wokół całego świata, a karty ciała stoją na stronie: tak rysuje to makieta i tego zażądał pierwszy przegląd (karta w karcie jest zabroniona).
11. Tekst czynności w wierszach „Teraz” i „Potem” zostaje w zwykłym kolorze tekstu; makieta rysuje go w mocnym. Żaden fragment zadania nie nazywa tej różnicy; cykl odczytał decyzję o kontrolkach jako wymagającą zwykłego koloru (Uwagi drobne, 7).
12. Na telefonie zaraz po wysłaniu postaci na mapę „Kronika” może pokazać „+1”, bo pierwszy wpis kroniki pojawia się, gdy wybrana jest zakładka „Program”; a kliknięcie „Teraz” przy otwartej edycji grupy reguł nadal przewija do reguły (zadanie mówi, że wtedy nic się nie przewija; kod tak już działał).
13. Zmienione testy trzymające zdanie decyzji linią (cykl dodał lub zmienił takie linie w ok. 100 testach, w 28 plikach tylko komentarze; oraz nowe testy dla każdej nowej części). Test niezmiennika kontrastu dostał pary dla niebieskiej roli i dla ciemnego tekstu na wybranym przycisku; sprawdzenie fundamentu nie wymienia niezmiennika ze zmienionym zdaniem i niezmienionym testem.
14. Testy, które czytały ekran po tekście przycisku lub zakładki (cztery helpery i dwa pliki), znajdują teraz przycisk pauzy po nazwie, a zakładki po ich nazwach, bo przycisk pauzy zaczyna się od znaku, a zakładki mają licznik; żadna oczekiwana wartość się nie zmieniła.

## Koszt

Ok. 14,5 godziny czasu etapów w 121 etapach (czasy w tabeli etapów w rekordzie), 947 mln tokenów razem z pamięcią podręczną (sonnet 475 M, opus 412 M, haiku 61 M); 5 rund przeglądu: przegląd całej zmiany, który nie przeszedł, jedna poprawka uwag blokujących, jedna poprawka uwag drobnych, przegląd poprawek (przeszedł) i przegląd kroku zwrotnego (przeszedł). Tabela etapów jest w zatwierdzonym rekordzie (Przebieg cyklu, Rekord). Kopie robocze agentów usunięto. Żaden katalog wcześniejszego zadania nie został.

## Jak scalić

Scal tak, żeby zachować commity (bez squasha i rebase), bo link do rekordu cyklu przeżywa tylko wtedy. Ponadto: fundament czeka na przegląd przez 103 scalenia od tagu ostatniego przeglądu (foundation-review/2026-11-13); przegląd to skill the-way-review-foundation uruchamiany w sesji w tym repozytorium; w backlogu stoi już otwarta linia „Przegląd fundamentu loop2”; nic w tym zgłoszeniu na to nie czeka.

</details>

## Technical changes

The change has 71 commits on top of `main` (13b1327b), grouped here by what each group does.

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

## Checks

The final gate is the CI run on this request's last head: pending (the link and each check will be written here when it ends). No command of the cycle's own ran the whole gate; the advisor of the day decided so.

1. List of tests failing before the change: none. It was taken from the final gate of the merged branch `task/przyciecie-komentarzy`, whose CI run on head 83e54e59 (pull request 218, check `tests`) succeeded; the base 13b1327b is a merge commit whose tree equals the tree of its second parent, so no gate ran on the base.
2. Own-work checks, per slice, are in the reports `reports/slice-*-report.md` of the record; each slice ran its focused checks with exit 0 on its final run (the new tests were seen failing first). Full-directory runs by the agent of the Minor fix on head `fedf2d12`: tests of the view and of the simulation after the build, 4524 pass and 0 fail; the whole `tests/invariants` directory exit 0, 282 passed, 1883 subtests, 19 min 47 s.
3. User-interface states and screenshots: walks in Chromium (Playwright CLI, since the Playwright MCP did not connect) at 1280 × 720 and at 360 px with touch; screenshots in the screenshots repository, branch `loop2/ekran-wyprawy` (commits named in the reports); the whole screen was set beside the mock-up in the report of the first fix (table of 24 differences, each with its passage or marked). Unchecked: Chrome on Android (the sign U+FE0E), Firefox, Edge, a real phone; a finished map run in the walk of the header.
4. Foundation check `python -B .the-way/elements/common/foundation_check.py` on the final tree without `--skip-test-citations`: exit 0, 0 errors; `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings. The five guideline files: 313 980 characters = 125 592.0 tokens (limit 127 000, counted as `.the-way/task-cycle/slice_size.py` counts).
5. The form check, the check of private paths on this description, and the four checks on the copy of the record (private paths, image files, remarks, form of the rounds): to be written here once they have run on the final copy.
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

## Findings outside the task's scope

1. Defect left by the first fix (and by slice 11b): where the data part of a program row wraps, the plaques „teraz” and „potem” stand under the action at the left, though To do 6 puts them at the right of the row (`src/browser/view/rule-list.tsx`, `rule-list-meta`).
2. Defect left by the first fix: on the phone, the band, the program place, the chronicle and the table are drawn with a copy of the card look under their own class names, not the shared card (the end of `src/browser/run-screen.css`).
3. Defect left by the first fix: on the phone the page's menu bar breaks „Konto” onto a line of its own (outside this screen; the menu bar of the page, task 1).
4. Found in walks, the main branch too: if tutorial hints are brought back with „Pokaż podpowiedzi od nowa” while a discovery still stands, the discovery hint does not return at the next discovery (`src/browser/view/hint-tracker.ts`; the cause was read in code, not confirmed by a test).
5. The skill `loop2-play` stood untrue in two places and was corrected by the return step; the rest of its text was not audited against the new screen.
6. The part of D-467 for the screen Postać ("under the tiles") is a gap left by task 2 and is for the plan of project 4.

## Course of the cycle

- **Task and sources:** the task „Ekran wyprawy” (item 4 of the plan of project 4, accepted 2026-12-11, re-approved 2026-12-17), dependencies 3 and 8 done; sources: the approved project definition (sha256 d4c0265fe124) and the mock-up `przejscie.html`, layout R-A.
- **Process pin:** `389d57f135b5a412c9eb4088675ea51271316711`, not moved; no gate ran on it separately.
- **Spec:** none; the task left no open design choice, the questions Q1–Q19 and the 19 rows were settled.
- **Route:** planned slices (the change crosses header, switch, menu, frame, plaques, cards, badges, phone tabs, kitchen sink, hint data, about 30 foundation entries and three guideline files); no attempt was discarded.
- **Plan:** `plan.md` of the record, 31 slices (1–28, with 8a/8b, 11a/11b, 15a/15b), 34 foundation entries; size report `plan-size.md`.
- **Choices:** 13 other choices of the cycle, in the questions table of the record (the layout of the page as one tree with `hidden` tabs, the text colour of the badge, D-467 in part, and others).
- **Blocking findings left:** none; the five blocking findings of the review of the whole change were fixed and the review of the fix passed.
- **Record:** pending the commit that adds it.
