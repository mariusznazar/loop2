**State: ready** — corrected for your remarks and your answer to an item; one item under *Fix or let through* waits for your answer; the final test run on the request's last commit is recorded under *Checks*.

## What you will see

The game gets its first tool, the toporek.

- **Making it.** „Wytwórz” makes a toporek from 1 stone, 1 stick and 1 rope in 15 game minutes. The first gathered stone reveals it. Making it grows the skill of making simple tools.
- **Where it goes.** It fits a pocket of the belt and is no weapon: the strike, the main hand and the shield are as before.
- **What it gives.** With a toporek in a pocket, „Zbierz — Patyk” is shorter by that toporek's own minutes (6 minutes instead of 10 around the middle), never under 1 minute. The chance, the number of sticks, „Obchód — Patyk” and every other gathering stay as before. Without a toporek you gather as before, and nothing is taken from the backpack.
- **Every toporek differs.** It saves 2 to 6 minutes and lasts 27 to 33 uses when its maker is at the first level of the skill; each level adds 1 minute and 2 uses.
- **It wears out.** Every finished gathering of sticks, hit or miss, takes one use. At its limit it breaks, leaves the pocket, and the chronicle says „Toporek pękł”. It cannot be repaired. Its wear stays with it from one map run to the next.
- **Pockets.** „Załóż — Toporek” says „już założone: toporek” while a pocket already holds one, so spares wait in the backpack; the screen Postać still lets you put a second one into another pocket. In combat „Ucisk” with every pocket taken and a bandage only in the backpack says „kieszenie pełne”.
- **What the screens say.** „Toporek — 24/30 użyć, 4 min szybciej” in the picks, in the chest list and under the tiles on the screen Postać; in a map run „toporek pod ręką (Toporek — 24/30 użyć)”; during a map run the program editor shows the shorter time of „Zbierz — Patyk”.
- **After the merge reaches a server, a saved game of the earlier version is discarded**, as every change of the saved game's shape does; the server keeps it as the previous save, and an account with that privilege can pull its programs.
- **Fixed after your answer: the first click on „Wytwórz”** on the screen Programy now picks it. Before, in a window 1280 × 720, the page moved under the cursor and the first click did nothing; the game before this change had the same fault.

![The screen Postać with a toporek in two pockets and a line under the tiles for each](https://github.com/mariusznazar/screenshots/blob/1c5913ef344962888cacd4e422d4b6cd6857589b/loop2/pierwsze-narzedzie/postac-toporek.png?raw=true)

![The screen Postać on a phone with the pick of a pocket that holds a toporek](https://github.com/mariusznazar/screenshots/blob/1c5913ef344962888cacd4e422d4b6cd6857589b/loop2/pierwsze-narzedzie/postac-toporek-telefon.png?raw=true)

![The window of a rule with „Wytwórz — Toporek” chosen by one click, the list reaching down to the window](https://github.com/mariusznazar/screenshots/blob/8b0a00371bb42d2b22ab834a2dbb1c8542091506/loop2/pierwsze-narzedzie/okno-reguly-wytworz.png?raw=true)

![A map run after a break, with „Toporek pękł” in the chronicle](https://github.com/mariusznazar/screenshots/blob/1c5913ef344962888cacd4e422d4b6cd6857589b/loop2/pierwsze-narzedzie/kronika-toporek-pekl.png?raw=true)

**Every map measured again** (the balance tool, 500 seeds, best reference program): no map loses its order or its solving, and no number of any map or of the toporek changed.

| Map | Solved | Harder than the map that opens it |
| --- | --- | --- |
| Skraj lasu | 100 % | opens first |
| Las | 99.4 % | yes |
| Las — głębiej | 92.8 % | yes |
| Las — wataha | 46.6 % | yes |
| Las — głębiej II / III / IV | 90 / 81.8 / 68.2 % | yes |
| Pustkowie | 0.2 % | yes |
| Zbocze | 0.2 % | yes |
| Las — jar | 8.8 % | yes |
| Martwa strefa | 2.8 % | yes |
| Las — matecznik | 0 % | yes (no solution, as its exception allows) |

**But that measurement cannot see the toporek.** You let this gap through; the condition for the next map task is to be recorded in the project plan, outside this request. A second, informative measurement gave every run a fresh average toporek from the start: still no map loses its order or its solving, and the best share of a map rises by at most 1 point.

### Underneath

A new item row with its icon from game-icons.net, a fourth kind of numbers of a single piece (those of a tool), two new simulation modules (the end of a gathering, the tool a use takes), version 17 of the saved game, one more reference program, and the foundation entries that describe it all.

## For you to decide

### Needed from you

none

### Fix or let through

1. After the fix of the click, these were not tried in a running game: the screen of a map run in the computer layout, a real finger, and a browser other than Chromium; how the window of a rule stands again after the window at the end of a map run closes was compared by reading only. Make a task of it? (Checks, 4)

### You accept by merging

Merging accepts these items; if one does not suit you, say which. You accepted items 2, 3, 4, 6 and 7 in your answer; the correction added to items 6 and 7.

2. The spread of the toporek's numbers is the cycle's choice, as the task left it: 4 minutes wide with 1 minute per level for the time saved, 6 uses wide with 2 per level for its durability, the same as the club's.
3. The words of the toporek are the cycle's: „{n}/{limit} użyć” as the game writes other wear, in place of the example „24 z 30 użyć” of the task, since „z” is wrong before some numbers; „{m} min szybciej” beside it; in the screen Postać a line for each pocket that holds a toporek, after the line of the legs.
4. In the program editor during a map run only the row and the window of „Zbierz — Patyk” show the shorter time; the cell „Zbierz” alone shows the time with no target.
5. The fix of the click: once the list of rules has grown to hold the window of a rule, it keeps that height while the window stands and gets its own back when the window closes, instead of losing it for a moment at every redraw. The other ways, putting the scroll back after the fact or not redrawing at a click, would have left the jump.
6. Entries of the foundation the cycle wrote beyond what you saw with the task (identifiers and examples in *Foundation entries*): single pieces now include the toporek with the two numbers of a tool; wear is counted also in uses; when several toporki lie in the pockets, the one in the first pocket works, even though elsewhere the game takes the piece that arrived first (you chose pocket order in question 7); where and in what words the player reads the toporek's wear; the notes of several entries say which of their parts no test holds yet, with new pairs of examples; the title of the new icon. The correction: one sentence on gathering with a toporek split in two, with the same meaning, and the note on pockets naming again the test that puts a toporek into a pocket.
7. Tests of the rules the game must keep changed: the check that code outside the data names no item learned the new item; the icon credits learned the new icon; the shortest action now counts a tool too; the saved game moved to version 17 with new refusals; the reader of earlier saves reads version 17 and still refuses old actions of version 16; the balance tool agrees with the game on a run with a toporek. Two tests of weapon wear only quote their sentence anew. 27 test files quote different sentences of the foundation. The correction added a case of „Załóż — Toporek”, a case of the first click and one assertion on a „Restart”, and made four comments quote only what their case checks. None was weakened.
8. This correction answered your answer to the item on the first click on „Wytwórz”, which the cycle judged the task did not require, since the game before the change has the same fault, and your remarks on smaller findings, of which the cycle judged that the foundation required the two on its notes (an example left without its test, a note claiming more than its test) and did not require the two on comments.

## Cost

About 5 hours 45 minutes of working time (2 hours 15 minutes of it waiting for tools), about 571 million tokens, of which 560 million read from cache and 1.9 million written: the orchestrator and the harder parts on claude-sonnet-5-5, most parts of the change on claude-haiku-5-5, the planner and the reviews on claude-opus-5-5. Reviews: two parts reviewed on their own and passed, one part reviewed, fixed and passed, the whole change reviewed, fixed once and passed, the final step of comparing the foundation reviewed and passed, and the correction after your remarks reviewed and passed. The table of stages: [stages](written and checked after this commit).

## How to merge

Merge with a merge commit, never squash or rebase: the link to the record of the cycle and the entry that tells `git blame` to skip a reformatting commit name commits of this branch.

The foundation has waited for a review through 79 merges since the last one (tag `foundation-review/2026-11-13`; the threshold is 60). The review is the skill `the-way-review-foundation`, started in a session in this repository; your backlog holds its line „Przegląd fundamentu loop2”. Nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — poprawione po Twoich uwagach i odpowiedzi na punkt; jeden punkt w *Napraw albo przepuść* czeka na Twoją odpowiedź; wynik końcowej bramki testów na ostatnim commicie stoi w *Checks*.

## Co zobaczysz

Gra dostaje pierwsze narzędzie, toporek.

- **Wytworzenie.** „Wytwórz” robi toporek z 1 kamienia, 1 patyka i 1 sznura w 15 minut gry. Odsłania go pierwszy zebrany kamień. Robienie go rozwija wytwarzanie prostych narzędzi.
- **Miejsce.** Pasuje do kieszeni pasa i nie jest bronią: cios, ręka główna i tarcza bez zmian.
- **Co daje.** Z toporkiem w kieszeni „Zbierz — Patyk” trwa krócej o minuty tego toporka (w środku przedziału 6 minut zamiast 10), nigdy poniżej 1 minuty. Szansa, liczba patyków, „Obchód — Patyk” i inne zbieranie bez zmian. Bez toporka zbierasz jak dotąd i nic nie jest brane z plecaka.
- **Każdy toporek jest inny.** Przy pierwszym poziomie umiejętności wytwórcy skraca o 2–6 minut i wytrzymuje 27–33 użyć; każdy poziom dodaje 1 minutę i 2 użycia.
- **Zużywa się.** Każde ukończone zbieranie patyków, udane czy nie, zabiera użycie. Na granicy pęka, znika z kieszeni, a kronika pisze „Toporek pękł”. Nie da się go naprawić. Zużycie zostaje z przejścia na przejście.
- **Kieszenie.** „Załóż — Toporek” mówi „już założone: toporek”, gdy któraś kieszeń już go trzyma, więc zapasy czekają w plecaku; na ekranie Postać nadal włożysz drugi do innej kieszeni. W walce „Ucisk” przy zajętych kieszeniach i opatrunku tylko w plecaku mówi „kieszenie pełne”.
- **Ekrany.** „Toporek — 24/30 użyć, 4 min szybciej” w wyborach, w liście skrzynki i pod kafelkami na ekranie Postać; w przejściu „toporek pod ręką (Toporek — 24/30 użyć)”; w trakcie przejścia edytor programu pokazuje skrócony czas „Zbierz — Patyk”.
- **Po scaleniu i wdrożeniu zapis gry z poprzedniej wersji jest odrzucany**, jak przy każdej zmianie kształtu zapisu; serwer trzyma go jako poprzedni, a konto z tym uprawnieniem może pobrać z niego programy.
- **Poprawione po Twojej odpowiedzi: pierwsze kliknięcie „Wytwórz”** na ekranie Programy teraz je wybiera. Przedtem w oknie 1280 × 720 strona przesuwała się spod kursora i pierwsze kliknięcie nic nie robiło; ten sam błąd miała gra sprzed zmiany.

Cztery zrzuty ekranu stoją wyżej, w części angielskiej.

**Wszystkie mapy zmierzone ponownie** (przyrząd balansu, 500 ziaren, najlepszy program wzorcowy): żadna mapa nie traci kolejności ani rozwiązywalności i nie zmieniono żadnej liczby map ani toporka (tabela wyżej). **Ten pomiar nie widzi jednak toporka.** Przepuściłeś tę lukę; warunek dla następnego zadania o mapach ma trafić do planu projektu, poza tą prośbą. „Pomiar, który nazywają D-438 i D-448, nie pokazuje działania toporka: w żadnym przebiegu mapy postać go nie ma, bo na Zbocze nie trafia z poprzednich map włókno na sznur. Żadna mapa nie traci w nim kolejności ani rozwiązywalności.” „Pomiar informacyjny, inny niż nazwany w D-438 i D-448: każde przejście zaczyna się z nowym toporkiem o liczbach ze środka przedziału (4 min, 30 użyć) w pierwszej kieszeni; wszystkie mapy, wszystkie programy wzorcowe, ziarna 1–500. Żadna mapa nie traci kolejności ani rozwiązywalności, a Las — matecznik dalej nie ma rozwiązanego ziarna. Najlepszy udział mapy rośnie najwyżej o 1 punkt procentowy (Las — wataha, z 46,6 % na 47,6 %), a przewaga mapy otwierającej nad otwieraną maleje najwyżej o 0,8 punktu. Nie zmieniono na nim żadnej liczby.”

### Pod spodem

Nowy przedmiot z ikoną z game-icons.net, czwarty rodzaj liczb pojedynczej sztuki (narzędzia), dwa nowe moduły symulacji (koniec zbierania, narzędzie, którego używa czynność), wersja 17 zapisu gry, jeden program wzorcowy więcej i wpisy fundamentu, które to opisują.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Napraw albo przepuść

1. Po poprawce kliknięcia nie sprawdzono w działającej grze: ekranu przejścia w układzie komputerowym, dotyku prawdziwym palcem i przeglądarki innej niż Chromium; to, jak okno reguły staje ponownie po zamknięciu okna końca przejścia, porównano tylko przez czytanie. Zrobić z tego zadanie? (Checks, 4)

### Przyjmujesz scalając

Scalenie przyjmuje te punkty; jeśli któryś Ci nie pasuje, napisz który. Punkty 2, 3, 4, 6 i 7 przyjąłeś w odpowiedzi; poprawka dopisała coś do punktów 6 i 7.

2. Rozrzut liczb toporka to wybór cyklu, który zadanie mu zostawiło: skrócenie z przedziałem szerokości 4 minut i 1 minutą za poziom, wytrzymałość z przedziałem 6 użyć i 2 za poziom, jak przy tłuku.
3. Słowa toporka są wyborem cyklu: „{n}/{limit} użyć”, jak gra pisze inne zużycie, zamiast „24 z 30 użyć” z przykładu zadania, bo „z” przed niektórymi liczbami jest błędne; obok „{m} min szybciej”; na ekranie Postać linia dla każdej kieszeni z toporkiem, po linii nóg.
4. W edytorze programu w trakcie przejścia krótszy czas pokazują wiersz i okno „Zbierz — Patyk”; sama komórka „Zbierz” pokazuje czas bez celu.
5. Poprawka kliknięcia: gdy lista reguł urosła, żeby zmieścić okno reguły, trzyma tę wysokość, dopóki okno stoi, i wraca do własnej po zamknięciu, zamiast tracić ją na chwilę przy każdym przerysowaniu. Inne drogi, czyli cofanie przewinięcia po fakcie albo brak przerysowania po kliknięciu, zostawiłyby skok.
6. Wpisy fundamentu, które cykl napisał ponad to, co widziałeś przy zadaniu (identyfikatory i przykłady w *Foundation entries*): pojedyncze sztuki obejmują toporek z dwiema liczbami narzędzia; zużycie liczy się też w użyciach; z kilku toporków w kieszeniach pracuje ten z pierwszej kieszeni, choć gdzie indziej gra bierze sztukę, która przybyła pierwsza (kolejność kieszeni wybrałeś w pytaniu 7); gdzie i jakimi słowami gracz czyta zużycie toporka; uwagi kilku wpisów mówią, których części nie trzyma jeszcze żaden test, z nowymi parami przykładów; tytuł nowej ikony. Poprawka: jedno zdanie o zbieraniu z toporkiem rozdzielone na dwa, bez zmiany znaczenia, a uwaga o kieszeniach znów nazywa test, który wkłada toporek do kieszeni.
7. Zmieniły się testy reguł, które gra musi trzymać: kontrola, że kod poza danymi nie nazywa przedmiotów, zna nowy; spis autorów ikon zna nową; najkrótsza czynność liczy też narzędzie; zapis gry przeszedł na wersję 17 z nowymi odmowami; czytnik dawnych zapisów czyta wersję 17 i dalej odrzuca stare czynności wersji 16; przyrząd balansu zgadza się z grą na przejściu z toporkiem. Dwa testy zużycia broni tylko na nowo cytują swoje zdanie. 27 plików testów cytuje inne zdania fundamentu. Poprawka dodała przypadek „Załóż — Toporek”, przypadek pierwszego kliknięcia i jedną asercję przy „Restart”, a cztery komentarze cytują już tylko to, co sprawdza ich przypadek. Niczego nie osłabiono.
8. Ta poprawka odpowiada na Twoją odpowiedź w punkcie o pierwszym kliknięciu „Wytwórz”, o której cykl ocenił, że zadanie tego nie wymagało, bo gra sprzed zmiany ma ten sam błąd, oraz na Twoje uwagi o drobnych znaleziskach: cykl ocenił, że fundament wymagał dwóch o jego uwagach (przykład bez testu, uwaga twierdząca więcej niż test), a dwóch o komentarzach nie wymagał.

## Koszt

Około 5 godzin 45 minut pracy (w tym 2 godziny 15 minut czekania na narzędzia), około 571 milionów tokenów, z czego 560 milionów z pamięci podręcznej i 1,9 miliona napisanych: orkiestrator i trudniejsze części na claude-sonnet-5-5, większość części zmiany na claude-haiku-5-5, planista i przeglądy na claude-opus-5-5. Przeglądy: dwie części przejrzane osobno i zaliczone, jedna przejrzana, poprawiona i zaliczona, całość przejrzana, raz poprawiona i zaliczona, końcowe porównanie fundamentu przejrzane i zaliczone, a poprawka po Twoich uwagach przejrzana i zaliczona. Tabela etapów: [stages](written and checked after this commit).

## Jak scalić

Scal commitem scalającym, nigdy squash ani rebase: link do zapisu cyklu i wpis, który każe `git blame` pomijać commit z formatowaniem, wskazują commity tej gałęzi.

Fundament czeka na przegląd od 79 scaleń (tag `foundation-review/2026-11-13`, próg 60). Przegląd to skill `the-way-review-foundation`, uruchamiany w sesji w tym repozytorium; w Twoim backlogu stoi jego linia „Przegląd fundamentu loop2”. Nic w tej prośbie na niego nie czeka.

</details>

## Technical changes

The change from the base f56b65ba: 69 files, +2645 −475, in 32 commits beside the records' own, in these groups:

- The foundation entries and the fact of the icon (a871a28b, bc59f867).
- The end of a gathering moved out of `src/browser/sim/run.ts` into `gathering.ts` (35b1f2f8); the numbers of a tool among those of a piece, with the load's bounds (3ba383d4); the item `stoneHatchet`, its icon `assets/icons/hatchet.svg` and credit (a3b4c1a2, 8b2c490d, which renamed the item from `hatchet`, the name of the icon); tests of its row and of the lists of items (1f0b52f8, 63f61170).
- Saved game version 17 (c6dda771, 29ba6cee); the refusals of „Załóż — Toporek” and „Ucisk” (85668c2e); the tool a use takes in `tools.ts`, the shorter gathering, wear and break (d45b9573, b16fb710, ad48f5e4); the program editor's time (946cbfe0); the words of the toporek, the chronicle entry and the styleguide (975f564e, 67c613cc, be91eeff, 3fb55267).
- The reference program of Zbocze with the toporek and the agreement case (15bca6f7), the count of programs in the balance skill (a7c0ecef).
- The fix of the review of the whole change, its three missing tests and its Minor findings (ed3a61af, 5812b580, f10d7de5), and the layout Prettier asks with its `.git-blame-ignore-revs` entry (f7c1c21d, 5d87665b).
- The return step (b635b77f, 7af62f8e, a4624e03): *Verification* of twelve decisions and lines `decision:` at tests.
- Correction 1 after your remarks (ace74da3, 796ff16b, 66ec8d4e): `useCoverBelow` of `src/browser/view/rule-window.tsx` keeps the list's grown height while the window stands, with a case in `tests/view/rule-window.test.mjs`; a case of „Załóż — Toporek” run to its end (`tests/sim/gear-wear.test.mjs`) and the *Verification* of D-456; the four quotations narrowed, with a sentence of D-387 split; the „Restart” case reading the new map run; the comment of `withCatalogItems`. Its return step found nothing out of line.

## Checks

1. Final gate: written and checked after this commit
2. The list of tests failing before the change is empty: it comes from *Checks* of the description of the merged request 194, its CI run https://github.com/mariusznazar/loop2/actions/runs/47285701057 on 9d08e4d5, whose tree is the tree of the base f56b65ba (node tests 4142 of 4142, Python directories OK, foundation check 0 errors, instruction check 0 errors and 1 warning). No gate ran on the base or on the change on this computer.
3. Focused checks of every part passed on its commit. The reviewer of the whole change ran 18 focused tests and checks, the foundation check (0 errors), the instruction check (0 warnings) and StrykerJS on `gathering.ts` and `tools.ts` (85 of 91 mutants killed; the one real gap, the third pocket, got a test); the review of the fix ran 11 focused tests, Prettier among them, all passing; the return step's 14 focused test files, Prettier and ESLint passed. Not run: StrykerJS on the other changed simulation files, since this computer is low on memory; the container test of the icons, which needs Docker.
4. Correction 1: the first click on „Wytwórz” fails on the base f56b65ba and on 84e61445 (probes) and picks it after the fix; walked on Programy at 1280 × 720 and 360 × 740 with touch and during a running map run on the phone; not walked: the map run screen in the computer layout, a real finger, a browser other than Chromium; the window under the end-of-run window compared by reading. Its focused tests (9 files), Prettier, ESLint and the foundation check passed; its reviewer ran three focused test files and two probes showing the new case fail without the fix. Not run: the whole suite, the file-size test, the mutation tool. Walked in the running product (Windows, Chromium, local start, made-up accounts, 1280 px and 360 px): the credits, Wiedza after the first stone, the picks of „Wytwórz” and „Załóż”, the screen Postać with its lines, tiles, picks and phone layout, the chest list, the line of the gear and the program editor's times during a map run, the break and the next pocket serving, the wear from run to run, the reasons at the rule rows with full pockets, an earning loop and its catch-up, the pick of an empty pocket. Not walked: the screen Postać during a running map run (checked on jsdom), the forms „toporki” and „toporków”, a screen reader, the test server, the discard of a save of version 16 at the start. Screenshots were inspected and three are shown above, published on the branch `loop2/pierwsze-narzedzie` of `github.com/mariusznazar/screenshots`.
5. The review of the whole change read, of the 77 decisions its index listed in full, 6 whole, the others by their binding sentences; of the 320 listed by heading it opened those six. Its Unread material names, among decisions bearing on the change and unread whole, D-145, D-387, D-374, D-380, D-456, D-457, D-458, D-467, D-340, D-469, D-471, D-23, D-311, D-293, D-206, D-386 and D-401; the reviews of the slices 2 and 6 read D-206, D-386 and D-401, the return step read the changed ones whole and its review read most of them.
6. Own-work checks: each author report holds one. Gaps they found or named: no test of a tool row without what it serves (closed by the fix), the toporek row untested in its own slice (closed by the next), the practice condition and the third pocket not reached (found by the whole review, closed by the fix), the measurement of the toporek (item 1). A probe of the return step loads saved states with toporki made by the game back alike; a completion of a manual run, a death, „Restart” and „Zakończ” were not played in it.
7. Form check of this description and its check of private paths: `python -B .the-way/task-cycle/request_check.py` and `private_paths_check.py` on this file, exit 0.
8. The four checks on the copy of the record: written and checked after this commit
9. Working copies left in the task's worktree: `.runs/executor-2/` (logs of the executor of slice 2), `.runs/executor-7-gear-wear-1.txt` (a log of the executor of slice 7), `.runs/executor-9/` (logs of the executor of slice 9). No directory of an earlier task stays.

## Foundation entries

Rows of *Settlements to record*: 1 and 16 → D-387; 2 → D-374 and `action-duration-minimum`; 3 → D-145; 4 → D-340; 5 → D-456; 6 → D-23; 7 → D-457; 8 → D-467; 9 → D-121; 10 and 11 → the row of the toporek in the items' data with its comments, held by `tests/sim/hatchet.test.mjs`; 17 → D-380; 18 → D-458 and D-380.

- D-387 (the cycle's): a gathering of sticks with a toporek in a pocket is shorter by that piece's minutes and nothing else changes; every toporek shortens it by at least a minute.
- D-374 and invariant `action-duration-minimum` (row 2): an action shortened by branches or a tool lasts at least one game minute.
- D-145 (row 3, question widened to the tool): each finished gathering with a toporek takes one use; at its limit it breaks and leaves the pocket.
- D-340 (row 4): the break gives „Toporek pękł” at the minute the gathering ends.
- D-456 (the cycle's): the toporek fits a pocket, is no weapon, changes nothing of the strike or the shield.
- D-23 (the cycle's, with `narrows D-474`): of several toporki the first pocket's works. The passages you accepted: row 6 „Gdy kieszenie trzymają kilka toporków, „Zbierz — Patyk” bierze toporek z kieszeni najbliżej początku, która go trzyma, w kolejności kieszeni, w jakiej „Załóż” je wypełnia, także wtedy, gdy nowy toporek trafił do kieszeni bliżej początku niż kieszeń starszego; pozostałe czekają jako zapasowe i działają same, gdy pierwszy pęknie.”; question 7, answer „a — kolejność kieszeni: zbieranie bierze toporek z kieszeni najbliżej początku, która toporek trzyma”, not chosen „b) kolejność przybycia, jak w plecaku i skrzynce po zadaniu 10”.
- D-457 (the cycle's): a gathering takes no toporek from the backpack.
- D-467 (the cycle's): the words of a toporek's uses and minutes, and where they stand.
- D-121 (row 9): the first gathered stone reveals the toporek.
- D-380 (rows 17 and 18) and D-458 (row 18): the refusals of „Ucisk” and „Załóż”.
- D-469 (the cycle's): the toporek is kept piece by piece, and a tool's numbers are the minutes it shortens and its uses. D-471 (the cycle's): wear is counted in blows, minutes or uses. D-470 and D-451 (projected, no change of wording) made true.
- D-379 (the cycle's): its *Verification* says no test yet holds „Sprawne ręce” on the toporek.
- Fact `game-icons-hatchet-title` and the invariant `icon-credits` resting on it (the cycle's).
- Correction 1: D-387 (the cycle's): the part on „Obchód — Patyk” and the gathering of other resources is a sentence of its own, with no change of meaning. D-456 *Verification* (the cycle's) names again the test of „Załóż — Toporek” putting a toporek into a pocket. Tests with lines `decision:` it adds or alters: a new case in `tests/sim/gear-wear.test.mjs` (D-456, D-458, D-471), `data.test.mjs`, `gear-state.test.mjs`, `hatchet-gathering.test.mjs`, `tests/view/hatchet-time.test.mjs`.

Pairs of examples the change added, word for word:

- D-387 — complies: „Zbierz — Patyk” with a hatchet in a pocket succeeding with the chance 0.7 and, with „Pełna garść” bought, bringing the two pieces it brings with no hatchet; violates: a hatchet raising the chance of a gathering or its pieces
- D-456 — complies: a strike with a club in the main hand and a hatchet in a pocket dealing the damage it deals with no hatchet, and the shield of the second hand taking off a blow what it takes with no hatchet; violates: a hatchet in a pocket changing the damage of a strike or what the shield takes off a blow
- D-457 — complies: „Zbierz — Patyk” with no hatchet in a pocket and one in the backpack lasting the minutes of a gathering with no hatchet; violates: that gathering shortened by the hatchet of the backpack
- D-23 (added parts) — complies: „Zbierz — Patyk” with a newer hatchet in the first pocket and an older, partly used one in the second taking the hatchet of the first pocket and leaving the uses the other has borne as they were; violates: „Zbierz — Patyk” taking the partly used hatchet of a later pocket, or the one that came into the gear first, over that of the first pocket that holds one, or taking a use from a hatchet that waits in a later pocket
- D-471 (added parts) — complies: a gathering with two hatchets in the pockets adding a use to the one it takes and none to the other; violates: a count of the uses of hatchets held by the character for their kind
- D-379 (added parts) — complies: „Sprawne ręce” making the stone knife, the spear, the fang knife and the hatchet 2 minutes sooner for each rank; parts with no test: „Sprawne ręce” on the knives, the spear and the hatchet

Invariant tests altered: `tests/invariants/test_content_identifiers.py` (the new item written out), `tests/invariants/test_icon_credits.py` (the new icon), the case of `action-duration-minimum` in `tests/sim/skills.test.mjs`, cases of `save-version` in `tests/sim/saved-game.test.mjs`, `saved-game-pieces.test.mjs`, `saved-game-spells.test.mjs` and `previous-programs.test.mjs` (version 17), of `previous-save-programs-reader` in `previous-programs.test.mjs`, of `instrument-game-agreement` in `tests/balance/agreement.test.mjs`; in `tests/sim/weapon-wear.test.mjs` and `weapon-wear-runs.test.mjs` only lines `decision:` changed; `tests/sim/discovery.test.mjs` and `tests/view/icons.test.mjs` hold invariant cases beside the rows they changed. The foundation check on the finished change lists no invariant for a corrected sentence. Tests holding a sentence of a decision by a line `decision:` that the change adds, drops or alters stand in 27 test files under `tests/sim/` and `tests/view/`, among them the new `hatchet.test.mjs`, `hatchet-gathering.test.mjs` and `hatchet-time.test.mjs`; no expectation was weakened.

## Minor findings

1. `src/browser/view/program-editor.ts` stands at 793 lines of code, near the limit of 800; the next change to it will have to move a part out. (review of the whole change, Minor 11, contested by the fix and withdrawn by its review; let through)
2. The review of the whole change held that the editor now shows a branch's shortening for actions with a target; its example does not happen, and the author's probe over 432 pairs found none that differs. (Minor 13, contested and withdrawn; let through)
3. After the split, „Every hatchet shortens it” in D-387 has its subject two sentences back; the meaning is unchanged. (review of correction 1) `foundations/decisions.md`, D-387; the quotation at `tests/sim/hatchet-gathering.test.mjs:137`.
4. Two more cases quote the whole hatchet sentence of D-456 while holding part of it. (review of correction 1; also left by the correction, see *Findings outside the task's scope*, 3) `tests/sim/hatchet.test.mjs:57`, `:95`.

## Findings outside the task's scope

1. A tool of the data that served another action than „Zbierz” would shorten it and wear at none, since only the end of a gathering wears a tool (`src/browser/sim/skills.ts`, `gathering.ts`); no row of today's data is such a tool. (observed by the return step; let through)
2. The load refuses the saved document of a manual map run at the minute of a death not yet settled, and of a loop's run ended and not yet taken, with a toporek or without; a guess, not verified, that the page never saves such a document. (observed by the return step; let through)
3. „`tests/sim/hatchet.test.mjs:57` and `:95`: each quotes the whole hatchet sentence of D-456 in its line `decision:`, while the case at `:57` holds of it only that the toporek is no weapon, and the case at `:95` the fit of a pocket and that no strike takes it; the part on the strike and the shield beside a hatchet is held by no test.” (left uncorrected by correction 1)

## Balance measurement

The measurement of D-438 and D-448, the mode `progression`, on the head a7c0ecef (every map, 30 reference programs by their labels, seeds 1-500, no number changed). The measurement's four runs, in full:

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 100 % | yes | — | — | — | — |
| Las | 99.4 % | yes | Skraj lasu | 100 % | 99.4 % | yes |
| Las — głębiej | 92.8 % | yes | Las | 99.4 % | 92.8 % | yes |
| Las — wataha | 46.6 % | yes | Las — głębiej | 92.8 % | 46.6 % | yes |
| Las — głębiej II | 90 % | yes | Las — głębiej | 92.8 % | 90 % | yes |
| Las — głębiej III | 81.8 % | yes | Las — głębiej II | 90 % | 81.8 % | yes |
| Las — głębiej IV | 68.2 % | yes | Las — głębiej III | 81.8 % | 68.2 % | yes |
| Pustkowie | 0.2 % | yes | Las | 99.4 % | 0.2 % | yes |
| Zbocze | 0.2 % | yes | Las — głębiej | 92.8 % | 0.2 % | yes |
| Las — matecznik | 0 % | no | Las — wataha | 46.6 % | 0 % | yes |
| Las — jar | 8.8 % | yes | Las — wataha | 46.6 % | 8.8 % | yes |
| Martwa strefa | 2.8 % | yes | Las — jar | 8.8 % | 2.8 % | yes |

<details>
<summary>All rows of the measurement</summary>

#### Run 1: Skraj lasu, Las, Las — głębiej, II, III, IV

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Skraj lasu | P1 | 0 % | — | cold 497, hunger 3 | 0 |
| Skraj lasu | P2 | 16.8 % | 840 | hunger 415, cold 1 | 0 |
| Skraj lasu | P3 | 96.4 % | 975 | cold 17, hunger 1 | 0 |
| Skraj lasu | P4 | 97 % | 712 | cold 15 | 0 |
| Skraj lasu | P5 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P6 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P7 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P8 | 96.4 % | 975 | cold 17, hunger 1 | 0 |
| Skraj lasu | P9 | 97 % | 712 | cold 15 | 0 |
| Skraj lasu | P10 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P11 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P12 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P13 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P14 | 0 % | — | hunger 499, cold 1 | 0 |
| Skraj lasu | P15 | 0 % | — | hunger 499, cold 1 | 0 |
| Skraj lasu | P16 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P17 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P18 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P19 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P20 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P21 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P22 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P23 | 97.4 % | 733 | cold 13 | 0 |
| Skraj lasu | P24 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P25 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P26 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P27 | 100 % | 480 | none | 0 |
| Skraj lasu | P28 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P29 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P30 | 0 % | — | cold 500 | 0 |
| Las | P1 | 0 % | — | cold 498, hunger 2 | 0 |
| Las | P2 | 7.4 % | 850 | hunger 313, cold 150 | 0 |
| Las | P3 | 50.4 % | 923 | cold 75, hunger 171 | 2 |
| Las | P4 | 71.8 % | 754 | cold 141 | 0 |
| Las | P5 | 62.4 % | 775 | cold 188 | 0 |
| Las | P6 | 93.8 % | 480 | cold 31 | 0 |
| Las | P7 | 94 % | 480 | cold 30 | 0 |
| Las | P8 | 50.4 % | 923 | cold 75, hunger 171 | 2 |
| Las | P9 | 92.2 % | 480 | cold 39 | 0 |
| Las | P10 | 99.4 % | 480 | cold 3 | 0 |
| Las | P11 | 62.4 % | 775 | cold 188 | 0 |
| Las | P12 | 0 % | — | cold 500 | 0 |
| Las | P13 | 0 % | — | cold 498, hunger 2 | 0 |
| Las | P14 | 0 % | — | hunger 350, cold 150 | 0 |
| Las | P15 | 0 % | — | hunger 351, cold 149 | 0 |
| Las | P16 | 0 % | — | cold 500 | 0 |
| Las | P17 | 93.8 % | 480 | cold 31 | 0 |
| Las | P18 | 93.8 % | 480 | cold 31 | 0 |
| Las | P19 | 64.8 % | 633 | cold 176 | 0 |
| Las | P20 | 93.8 % | 480 | cold 31 | 0 |
| Las | P21 | 0 % | — | cold 500 | 0 |
| Las | P22 | 0 % | — | cold 500 | 0 |
| Las | P23 | 94 % | 480 | cold 30 | 0 |
| Las | P24 | 99.4 % | 480 | cold 3 | 0 |
| Las | P25 | 95.8 % | 480 | cold 13, hunger 8 | 0 |
| Las | P26 | 98.6 % | 586 | cold 7 | 0 |
| Las | P27 | 99.4 % | 480 | cold 3 | 0 |
| Las | P28 | 99.4 % | 480 | cold 3 | 0 |
| Las | P29 | 0 % | — | cold 500 | 0 |
| Las | P30 | 91.8 % | 480 | cold 16, hunger 23 | 2 |
| Las — głębiej | P1 | 0 % | — | combat 407, cold 93 | 0 |
| Las — głębiej | P2 | 0 % | — | combat 288, cold 77, hunger 135 | 0 |
| Las — głębiej | P3 | 0 % | — | combat 384, cold 41, hunger 75 | 0 |
| Las — głębiej | P4 | 0 % | — | combat 397, cold 103 | 0 |
| Las — głębiej | P5 | 0 % | — | combat 385, cold 115 | 0 |
| Las — głębiej | P6 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P7 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P8 | 2 % | 865 | cold 137, combat 241, hunger 112 | 0 |
| Las — głębiej | P9 | 35 % | 586 | cold 214, combat 111 | 0 |
| Las — głębiej | P10 | 91.6 % | 654 | combat 24, cold 18 | 0 |
| Las — głębiej | P11 | 1 % | 852 | cold 345, combat 150 | 0 |
| Las — głębiej | P12 | 0 % | — | combat 160, cold 340 | 0 |
| Las — głębiej | P13 | 0 % | — | cold 386, combat 114 | 0 |
| Las — głębiej | P14 | 0 % | — | combat 252, cold 113, hunger 135 | 0 |
| Las — głębiej | P15 | 0 % | — | combat 395, cold 59, hunger 46 | 0 |
| Las — głębiej | P16 | 0 % | — | combat 160, cold 340 | 0 |
| Las — głębiej | P17 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P18 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P19 | 0 % | — | combat 391, cold 109 | 0 |
| Las — głębiej | P20 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P21 | 0 % | — | cold 393, combat 107 | 0 |
| Las — głębiej | P22 | 0 % | — | combat 374, cold 126 | 0 |
| Las — głębiej | P23 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P24 | 91.6 % | 654 | combat 24, cold 18 | 0 |
| Las — głębiej | P25 | 22.4 % | 1283 | cold 152, hunger 92, combat 144 | 0 |
| Las — głębiej | P26 | 76.8 % | 667 | combat 61, cold 55 | 0 |
| Las — głębiej | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej | P28 | 92.8 % | 654 | combat 23, cold 13 | 0 |
| Las — głębiej | P29 | 0 % | — | cold 396, combat 104 | 0 |
| Las — głębiej | P30 | 19.6 % | 1493 | cold 165, hunger 96, combat 141 | 0 |
| Las — głębiej II | P1 | 0 % | — | combat 423, cold 77 | 0 |
| Las — głębiej II | P2 | 0 % | — | combat 339, cold 58, hunger 103 | 0 |
| Las — głębiej II | P3 | 0 % | — | combat 400, cold 35, hunger 65 | 0 |
| Las — głębiej II | P4 | 0 % | — | combat 421, cold 79 | 0 |
| Las — głębiej II | P5 | 0 % | — | combat 403, cold 97 | 0 |
| Las — głębiej II | P6 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P7 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P8 | 0.8 % | 1090 | combat 205, cold 176, hunger 115 | 0 |
| Las — głębiej II | P9 | 35.2 % | 785 | cold 212, combat 112 | 0 |
| Las — głębiej II | P10 | 87.8 % | 763 | combat 38, cold 23 | 0 |
| Las — głębiej II | P11 | 0.6 % | 884 | cold 373, combat 124 | 0 |
| Las — głębiej II | P12 | 0 % | — | combat 237, cold 263 | 0 |
| Las — głębiej II | P13 | 0 % | — | cold 406, combat 94 | 0 |
| Las — głębiej II | P14 | 0 % | — | combat 314, cold 83, hunger 103 | 0 |
| Las — głębiej II | P15 | 0 % | — | combat 422, cold 48, hunger 30 | 0 |
| Las — głębiej II | P16 | 0 % | — | combat 257, cold 243 | 0 |
| Las — głębiej II | P17 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P18 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P19 | 0 % | — | combat 414, cold 86 | 0 |
| Las — głębiej II | P20 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P21 | 0 % | — | cold 432, combat 68 | 0 |
| Las — głębiej II | P22 | 0 % | — | combat 393, cold 107 | 0 |
| Las — głębiej II | P23 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P24 | 87.8 % | 763 | combat 38, cold 23 | 0 |
| Las — głębiej II | P25 | 17.6 % | 1346 | cold 150, hunger 84, combat 178 | 0 |
| Las — głębiej II | P26 | 70.8 % | 807 | combat 89, cold 57 | 0 |
| Las — głębiej II | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej II | P28 | 90 % | 761 | combat 32, cold 18 | 0 |
| Las — głębiej II | P29 | 0 % | — | cold 423, combat 77 | 0 |
| Las — głębiej II | P30 | 14.4 % | 1498 | combat 166, cold 155, hunger 107 | 0 |
| Las — głębiej III | P1 | 0 % | — | combat 459, cold 41 | 0 |
| Las — głębiej III | P2 | 0 % | — | combat 403, cold 39, hunger 58 | 0 |
| Las — głębiej III | P3 | 0 % | — | combat 442, cold 19, hunger 39 | 0 |
| Las — głębiej III | P4 | 0 % | — | combat 459, cold 41 | 0 |
| Las — głębiej III | P5 | 0 % | — | combat 451, cold 49 | 0 |
| Las — głębiej III | P6 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P7 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P8 | 0.2 % | 966 | cold 190, combat 226, hunger 83 | 0 |
| Las — głębiej III | P9 | 34.8 % | 877 | cold 199, combat 127 | 0 |
| Las — głębiej III | P10 | 78.2 % | 830 | combat 82, cold 27 | 0 |
| Las — głębiej III | P11 | 0 % | — | cold 407, combat 93 | 0 |
| Las — głębiej III | P12 | 0 % | — | cold 339, combat 161 | 0 |
| Las — głębiej III | P13 | 0 % | — | combat 123, cold 377 | 0 |
| Las — głębiej III | P14 | 0 % | — | combat 389, cold 53, hunger 58 | 0 |
| Las — głębiej III | P15 | 0 % | — | combat 461, cold 29, hunger 10 | 0 |
| Las — głębiej III | P16 | 0 % | — | combat 356, cold 144 | 0 |
| Las — głębiej III | P17 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P18 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P19 | 0 % | — | combat 448, cold 52 | 0 |
| Las — głębiej III | P20 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P21 | 0 % | — | cold 441, combat 59 | 0 |
| Las — głębiej III | P22 | 0 % | — | combat 453, cold 47 | 0 |
| Las — głębiej III | P23 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P24 | 78.2 % | 830 | combat 82, cold 27 | 0 |
| Las — głębiej III | P25 | 9 % | 1169 | cold 136, combat 238, hunger 81 | 0 |
| Las — głębiej III | P26 | 55.2 % | 852 | combat 159, cold 65 | 0 |
| Las — głębiej III | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej III | P28 | 81.8 % | 830 | cold 24, combat 67 | 0 |
| Las — głębiej III | P29 | 0 % | — | cold 442, combat 58 | 0 |
| Las — głębiej III | P30 | 4 % | 1367 | combat 240, cold 145, hunger 95 | 0 |
| Las — głębiej IV | P1 | 0 % | — | combat 473, cold 27 | 0 |
| Las — głębiej IV | P2 | 0 % | — | combat 437, cold 30, hunger 33 | 0 |
| Las — głębiej IV | P3 | 0 % | — | combat 462, cold 13, hunger 25 | 0 |
| Las — głębiej IV | P4 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej IV | P5 | 0 % | — | combat 472, cold 28 | 0 |
| Las — głębiej IV | P6 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P7 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P8 | 0 % | — | combat 222, cold 205, hunger 73 | 0 |
| Las — głębiej IV | P9 | 32.4 % | 926 | combat 144, cold 194 | 0 |
| Las — głębiej IV | P10 | 65.4 % | 899 | combat 150, cold 23 | 0 |
| Las — głębiej IV | P11 | 0 % | — | combat 125, cold 375 | 0 |
| Las — głębiej IV | P12 | 0 % | — | cold 395, combat 105 | 0 |
| Las — głębiej IV | P13 | 0 % | — | combat 236, cold 264 | 0 |
| Las — głębiej IV | P14 | 0 % | — | combat 429, cold 38, hunger 33 | 0 |
| Las — głębiej IV | P15 | 0 % | — | combat 475, cold 22, hunger 3 | 0 |
| Las — głębiej IV | P16 | 0 % | — | combat 401, cold 99 | 0 |
| Las — głębiej IV | P17 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P18 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P19 | 0 % | — | combat 471, cold 29 | 0 |
| Las — głębiej IV | P20 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P21 | 0 % | — | combat 106, cold 394 | 0 |
| Las — głębiej IV | P22 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej IV | P23 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P24 | 65.4 % | 899 | combat 150, cold 23 | 0 |
| Las — głębiej IV | P25 | 4.6 % | 1287 | combat 295, cold 128, hunger 54 | 0 |
| Las — głębiej IV | P26 | 42.6 % | 899 | combat 229, cold 58 | 0 |
| Las — głębiej IV | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej IV | P28 | 68.2 % | 897 | cold 16, combat 143 | 0 |
| Las — głębiej IV | P29 | 0 % | — | combat 105, cold 395 | 0 |
| Las — głębiej IV | P30 | 2 % | 1348 | cold 128, combat 284, hunger 78 | 0 |

Each map was measured with the practice and ranks from the first solvings of the maps before it, each by that map's best program, and with the stock its program takes, brought out by manual runs of solved maps (Skraj lasu: no manual run; Las: 4 manual runs; Las — głębiej: 4 manual runs; Las — głębiej II: 4 manual runs; Las — głębiej III: 4 manual runs; Las — głębiej IV: 4 manual runs).

#### Run 2: Pustkowie, Zbocze

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Pustkowie | P1 | 0 % | — | cold 500 | 0 |
| Pustkowie | P2 | 0 % | — | cold 500 | 0 |
| Pustkowie | P3 | 0 % | — | cold 500 | 0 |
| Pustkowie | P4 | 0 % | — | cold 500 | 0 |
| Pustkowie | P5 | 0 % | — | cold 500 | 0 |
| Pustkowie | P6 | 0 % | — | cold 500 | 0 |
| Pustkowie | P7 | 0 % | — | cold 500 | 0 |
| Pustkowie | P8 | 0 % | — | cold 500 | 0 |
| Pustkowie | P9 | 0 % | — | cold 500 | 0 |
| Pustkowie | P10 | 0 % | — | cold 500 | 0 |
| Pustkowie | P11 | 0 % | — | cold 500 | 0 |
| Pustkowie | P12 | 0 % | — | cold 500 | 0 |
| Pustkowie | P13 | 0 % | — | cold 500 | 0 |
| Pustkowie | P14 | 0 % | — | cold 500 | 0 |
| Pustkowie | P15 | 0 % | — | cold 500 | 0 |
| Pustkowie | P16 | 0 % | — | cold 500 | 0 |
| Pustkowie | P17 | 0 % | — | cold 500 | 0 |
| Pustkowie | P18 | 0 % | — | cold 500 | 0 |
| Pustkowie | P19 | 0 % | — | cold 500 | 0 |
| Pustkowie | P20 | 0 % | — | cold 500 | 0 |
| Pustkowie | P21 | 0 % | — | cold 500 | 0 |
| Pustkowie | P22 | 0 % | — | cold 500 | 0 |
| Pustkowie | P23 | 0 % | — | cold 500 | 0 |
| Pustkowie | P24 | 0 % | — | cold 500 | 0 |
| Pustkowie | P25 | 0 % | — | cold 500 | 0 |
| Pustkowie | P26 | 0 % | — | cold 500 | 0 |
| Pustkowie | P27 | 0.2 % | 366 | cold 483, hunger 16 | 0 |
| Pustkowie | P28 | 0 % | — | cold 500 | 0 |
| Pustkowie | P29 | 0 % | — | cold 500 | 0 |
| Pustkowie | P30 | 0 % | — | cold 500 | 0 |
| Zbocze | P1 | 0 % | — | cold 312, combat 188 | 0 |
| Zbocze | P2 | 0 % | — | hunger 212, cold 230, combat 58 | 0 |
| Zbocze | P3 | 0 % | — | hunger 127, cold 201, combat 172 | 0 |
| Zbocze | P4 | 0 % | — | cold 297, combat 203 | 0 |
| Zbocze | P5 | 0 % | — | cold 350, combat 150 | 0 |
| Zbocze | P6 | 0 % | — | cold 163, combat 337 | 0 |
| Zbocze | P7 | 0 % | — | cold 161, combat 338, hunger 1 | 0 |
| Zbocze | P8 | 0 % | — | hunger 136, cold 246, combat 117 | 1 |
| Zbocze | P9 | 0 % | — | cold 437, combat 62 | 1 |
| Zbocze | P10 | 0 % | — | combat 121, hunger 295, cold 84 | 0 |
| Zbocze | P11 | 0 % | — | cold 364, combat 113, hunger 23 | 0 |
| Zbocze | P12 | 0 % | — | cold 500 | 0 |
| Zbocze | P13 | 0 % | — | combat 153, cold 347 | 0 |
| Zbocze | P14 | 0 % | — | hunger 225, cold 254, combat 21 | 0 |
| Zbocze | P15 | 0 % | — | combat 148, cold 214, hunger 138 | 0 |
| Zbocze | P16 | 0 % | — | cold 500 | 0 |
| Zbocze | P17 | 0 % | — | cold 162, combat 337, hunger 1 | 0 |
| Zbocze | P18 | 0 % | — | cold 162, combat 337, hunger 1 | 0 |
| Zbocze | P19 | 0 % | — | cold 474, combat 26 | 0 |
| Zbocze | P20 | 0 % | — | cold 162, combat 337, hunger 1 | 0 |
| Zbocze | P21 | 0 % | — | cold 405, combat 95 | 0 |
| Zbocze | P22 | 0 % | — | combat 148, cold 352 | 0 |
| Zbocze | P23 | 0 % | — | cold 162, combat 337, hunger 1 | 0 |
| Zbocze | P24 | 0 % | — | combat 121, hunger 295, cold 84 | 0 |
| Zbocze | P25 | 0.2 % | 2202 | hunger 156, cold 243, combat 87 | 13 |
| Zbocze | P26 | 0 % | — | combat 115, hunger 293, cold 92 | 0 |
| Zbocze | P27 | 0 % | — | combat 470, cold 30 | 0 |
| Zbocze | P28 | 0 % | — | combat 109, hunger 201, cold 190 | 0 |
| Zbocze | P29 | 0 % | — | cold 405, combat 95 | 0 |
| Zbocze | P30 | 0 % | — | hunger 177, cold 237, combat 73 | 13 |

Each map was measured with the practice and ranks from the first solvings of the maps before it, each by that map's best program, and with the stock its program takes, brought out by manual runs of solved maps (Pustkowie: no manual run; Zbocze: 4 manual runs).

#### Run 3: Las — wataha, Las — jar, Martwa strefa

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Las — wataha | P1 | 0 % | — | combat 485, cold 15 | 0 |
| Las — wataha | P2 | 0 % | — | combat 456, cold 17, hunger 27 | 0 |
| Las — wataha | P3 | 0 % | — | combat 474, cold 12, hunger 14 | 0 |
| Las — wataha | P4 | 0 % | — | combat 479, cold 21 | 0 |
| Las — wataha | P5 | 0 % | — | combat 485, cold 15 | 0 |
| Las — wataha | P6 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha | P7 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha | P8 | 0 % | — | cold 205, combat 236, hunger 59 | 0 |
| Las — wataha | P9 | 32.6 % | 972 | cold 192, combat 145 | 0 |
| Las — wataha | P10 | 45 % | 1018 | cold 24, combat 251 | 0 |
| Las — wataha | P11 | 0 % | — | combat 166, cold 334 | 0 |
| Las — wataha | P12 | 0 % | — | cold 411, combat 89 | 0 |
| Las — wataha | P13 | 0 % | — | combat 284, cold 216 | 0 |
| Las — wataha | P14 | 0 % | — | combat 447, cold 26, hunger 27 | 0 |
| Las — wataha | P15 | 0 % | — | combat 488, cold 9, hunger 3 | 0 |
| Las — wataha | P16 | 0 % | — | combat 426, cold 74 | 0 |
| Las — wataha | P17 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha | P18 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha | P19 | 0 % | — | combat 480, cold 20 | 0 |
| Las — wataha | P20 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha | P21 | 0 % | — | combat 149, cold 351 | 0 |
| Las — wataha | P22 | 0 % | — | combat 483, cold 17 | 0 |
| Las — wataha | P23 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha | P24 | 45 % | 1018 | cold 24, combat 251 | 0 |
| Las — wataha | P25 | 4.4 % | 1095 | hunger 64, combat 288, cold 126 | 0 |
| Las — wataha | P26 | 25.4 % | 1018 | combat 319, cold 54 | 0 |
| Las — wataha | P27 | 0 % | — | combat 500 | 0 |
| Las — wataha | P28 | 46.6 % | 1015 | cold 19, combat 248 | 0 |
| Las — wataha | P29 | 0 % | — | combat 152, cold 348 | 0 |
| Las — wataha | P30 | 2.4 % | 1108 | cold 124, combat 281, hunger 83 | 0 |
| Las — jar | P1 | 0 % | — | combat 485, cold 15 | 0 |
| Las — jar | P2 | 0 % | — | combat 456, cold 17, hunger 27 | 0 |
| Las — jar | P3 | 0 % | — | combat 474, cold 12, hunger 14 | 0 |
| Las — jar | P4 | 0 % | — | combat 479, cold 21 | 0 |
| Las — jar | P5 | 0 % | — | combat 485, cold 15 | 0 |
| Las — jar | P6 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P7 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P8 | 0 % | — | cold 279, combat 205, hunger 16 | 0 |
| Las — jar | P9 | 5.6 % | 586 | cold 114, combat 358 | 0 |
| Las — jar | P10 | 8.6 % | 586 | combat 389, cold 68 | 0 |
| Las — jar | P11 | 0 % | — | cold 303, combat 197 | 0 |
| Las — jar | P12 | 0 % | — | combat 426, cold 74 | 0 |
| Las — jar | P13 | 0 % | — | combat 284, cold 216 | 0 |
| Las — jar | P14 | 0 % | — | combat 447, cold 26, hunger 27 | 0 |
| Las — jar | P15 | 0 % | — | combat 488, cold 9, hunger 3 | 0 |
| Las — jar | P16 | 0 % | — | combat 426, cold 74 | 0 |
| Las — jar | P17 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P18 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P19 | 0 % | — | combat 480, cold 20 | 0 |
| Las — jar | P20 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P21 | 0 % | — | cold 347, combat 153 | 0 |
| Las — jar | P22 | 0 % | — | combat 483, cold 17 | 0 |
| Las — jar | P23 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P24 | 8.6 % | 586 | combat 389, cold 68 | 0 |
| Las — jar | P25 | 0.2 % | 760 | combat 429, cold 57, hunger 13 | 0 |
| Las — jar | P26 | 3.8 % | 586 | combat 338, cold 143 | 0 |
| Las — jar | P27 | 0 % | — | combat 500 | 0 |
| Las — jar | P28 | 8.8 % | 586 | combat 398, cold 58 | 0 |
| Las — jar | P29 | 0 % | — | cold 348, combat 152 | 0 |
| Las — jar | P30 | 0 % | — | combat 383, hunger 53, cold 64 | 0 |
| Martwa strefa | P1 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P2 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P3 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P4 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P5 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P6 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P7 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P8 | 0 % | — | combat 421, hunger 79 | 0 |
| Martwa strefa | P9 | 1.6 % | 540 | combat 397, hunger 95 | 0 |
| Martwa strefa | P10 | 2.8 % | 540 | combat 486 | 0 |
| Martwa strefa | P11 | 0.4 % | 540 | combat 488, hunger 10 | 0 |
| Martwa strefa | P12 | 0 % | — | combat 327, hunger 173 | 0 |
| Martwa strefa | P13 | 0 % | — | combat 499, hunger 1 | 0 |
| Martwa strefa | P14 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P15 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P16 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P17 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P18 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P19 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P20 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P21 | 1.4 % | 540 | combat 473, hunger 20 | 0 |
| Martwa strefa | P22 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P23 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P24 | 2.8 % | 540 | combat 486 | 0 |
| Martwa strefa | P25 | 2.6 % | 540 | combat 487 | 0 |
| Martwa strefa | P26 | 2.6 % | 540 | combat 484, hunger 3 | 0 |
| Martwa strefa | P27 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P28 | 2.8 % | 540 | combat 486 | 0 |
| Martwa strefa | P29 | 2.2 % | 540 | combat 469, hunger 20 | 0 |
| Martwa strefa | P30 | 2.6 % | 540 | combat 477, hunger 10 | 0 |

Each map was measured with the practice and ranks from the first solvings of the maps before it, each by that map's best program, and with the stock its program takes, brought out by manual runs of solved maps (Las — wataha: 4 manual runs; Las — jar: 4 manual runs; Martwa strefa: 4 manual runs).

#### Run 4: Las — matecznik

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Las — matecznik | P1 | 0 % | — | combat 382, cold 118 | 0 |
| Las — matecznik | P2 | 0 % | — | combat 263, cold 133, hunger 104 | 0 |
| Las — matecznik | P3 | 0 % | — | combat 350, hunger 80, cold 70 | 0 |
| Las — matecznik | P4 | 0 % | — | combat 380, cold 120 | 0 |
| Las — matecznik | P5 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P6 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P7 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P8 | 0 % | — | combat 350, hunger 80, cold 70 | 0 |
| Las — matecznik | P9 | 0 % | — | combat 380, cold 120 | 0 |
| Las — matecznik | P10 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P11 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P12 | 0 % | — | combat 160, cold 340 | 0 |
| Las — matecznik | P13 | 0 % | — | combat 160, cold 340 | 0 |
| Las — matecznik | P14 | 0 % | — | combat 216, cold 180, hunger 104 | 0 |
| Las — matecznik | P15 | 0 % | — | combat 216, cold 180, hunger 104 | 0 |
| Las — matecznik | P16 | 0 % | — | combat 160, cold 340 | 0 |
| Las — matecznik | P17 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P18 | 0 % | — | combat 330, cold 170 | 0 |
| Las — matecznik | P19 | 0 % | — | combat 287, cold 213 | 0 |
| Las — matecznik | P20 | 0 % | — | combat 330, cold 170 | 0 |
| Las — matecznik | P21 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P22 | 0 % | — | combat 362, cold 138 | 0 |
| Las — matecznik | P23 | 0 % | — | combat 367, cold 133 | 0 |
| Las — matecznik | P24 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P25 | 0 % | — | combat 343, cold 157 | 0 |
| Las — matecznik | P26 | 0 % | — | combat 336, cold 164 | 0 |
| Las — matecznik | P27 | 0 % | — | combat 492, cold 8 | 0 |
| Las — matecznik | P28 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P29 | 0 % | — | combat 375, cold 125 | 0 |
| Las — matecznik | P30 | 0 % | — | combat 343, cold 157 | 0 |

Each map was measured with the practice and ranks from the first solvings of the maps before it, each by that map's best program, and with the stock its program takes, brought out by manual runs of solved maps (Las — matecznik: no manual run).

</details>

„Pomiar, który nazywają D-438 i D-448, nie pokazuje działania toporka: w żadnym przebiegu mapy postać go nie ma, bo na Zbocze nie trafia z poprzednich map włókno na sznur. Żadna mapa nie traci w nim kolejności ani rozwiązywalności.”

The informative measurement, which D-438 and D-448 do not name: every map run begins with a fresh toporek of the centre numbers in the first pocket (`--gear pocket1=stoneHatchet`), on the head f10d7de5, with no number changed. Against the measurement above:

| Map | Best share, no toporek (named measurement) | Best share, toporek held | Best program, without / with | Harder than the opener, without / with | Can be solved, without / with | Programs of the 30 with a higher / lower / equal share | P30 without / with |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 100 % | 100 % | P27 / P27 | — / — | yes / yes | 15 / 0 / 15 | 0 % / 0 % |
| Las | 99.4 % | 99.4 % | P10 / P10 | yes / yes | yes / yes | 13 / 0 / 17 | 91.8 % / 96.6 % |
| Las — głębiej | 92.8 % | 93 % | P28 / P28 | yes / yes | yes / yes | 9 / 0 / 21 | 19.6 % / 28.6 % |
| Las — wataha | 46.6 % | 47.6 % | P28 / P28 | yes / yes | yes / yes | 7 / 0 / 23 | 2.4 % / 7.4 % |
| Las — głębiej II | 90 % | 90 % | P28 / P28 | yes / yes | yes / yes | 8 / 0 / 22 | 14.4 % / 24.2 % |
| Las — głębiej III | 81.8 % | 82.2 % | P28 / P28 | yes / yes | yes / yes | 9 / 0 / 21 | 4 % / 13 % |
| Las — głębiej IV | 68.2 % | 69 % | P28 / P28 | yes / yes | yes / yes | 10 / 0 / 20 | 2 % / 6.6 % |
| Pustkowie | 0.2 % | 0.2 % | P27 / P27 | yes / yes | yes / yes | 0 / 0 / 30 | 0 % / 0 % |
| Zbocze | 0.2 % | 0.6 % | P25 / P30 | yes / yes | yes / yes | 2 / 0 / 28 | 0 % / 0.6 % |
| Las — matecznik | 0 % | 0 % | P1 / P1 | yes / yes | no / no | 0 / 0 / 30 | 0 % / 0 % |
| Las — jar | 8.8 % | 9.2 % | P28 / P10 | yes / yes | yes / yes | 5 / 1 / 24 | 0 % / 0.2 % |
| Martwa strefa | 2.8 % | 2.8 % | P10 / P10 | yes / yes | yes / yes | 5 / 1 / 24 | 2.6 % / 2.6 % |

Its second tables:

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 100 % | yes | — | — | — | — |
| Las | 99.4 % | yes | Skraj lasu | 100 % | 99.4 % | yes |
| Las — głębiej | 93 % | yes | Las | 99.4 % | 93 % | yes |
| Las — wataha | 47.6 % | yes | Las — głębiej | 93 % | 47.6 % | yes |
| Las — głębiej II | 90 % | yes | Las — głębiej | 93 % | 90 % | yes |
| Las — głębiej III | 82.2 % | yes | Las — głębiej II | 90 % | 82.2 % | yes |
| Las — głębiej IV | 69 % | yes | Las — głębiej III | 82.2 % | 69 % | yes |
| Pustkowie | 0.2 % | yes | Las | 99.4 % | 0.2 % | yes |
| Zbocze | 0.6 % | yes | Las — głębiej | 93 % | 0.6 % | yes |
| Las — matecznik | 0 % | no | Las — wataha | 47.6 % | 0 % | yes |
| Las — jar | 9.2 % | yes | Las — wataha | 47.6 % | 9.2 % | yes |
| Martwa strefa | 2.8 % | yes | Las — jar | 9.2 % | 2.8 % | yes |

<details>
<summary>The share solved of every program on every map with the toporek held, in percent (full rows with deaths and medians in the record)</summary>

| Program | Skraj lasu | Las | Las — głębiej | Las — wataha | Las — głębiej II | Las — głębiej III | Las — głębiej IV | Pustkowie | Zbocze | Las — matecznik | Las — jar | Martwa strefa |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| P1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| P2 | 91.8 | 35.8 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| P3 | 99.4 | 68.2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| P4 | 99.8 | 85 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| P5 | 99.6 | 80 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| P6 | 99.8 | 94 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| P7 | 99.6 | 94 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| P8 | 99.4 | 68.2 | 11 | 0 | 6.6 | 2 | 0.2 | 0 | 0 | 0 | 0 | 0.2 |
| P9 | 99.8 | 95 | 41 | 34 | 39.6 | 38.4 | 35.2 | 0 | 0 | 0 | 3.8 | 1.6 |
| P10 | 99.6 | 99.4 | 92.8 | 46.8 | 89.2 | 80.8 | 67.8 | 0 | 0 | 0 | 9.2 | 2.8 |
| P11 | 99.6 | 80 | 25.4 | 0 | 15.4 | 2.8 | 0.2 | 0 | 0 | 0 | 0 | 0.6 |
| P12 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| P13 | 0 | 0 | 0 | 0 | 0 | 0 | 2.2 | 0 | 0 | 0 | 0 | 2.4 |
| P14 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| P15 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| P16 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| P17 | 99.8 | 94 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| P18 | 0 | 94 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| P19 | 0 | 64.8 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| P20 | 0 | 94 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| P21 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1.8 |
| P22 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| P23 | 99.8 | 94 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| P24 | 99.6 | 99.4 | 92.8 | 46.8 | 89.2 | 80.8 | 67.8 | 0 | 0 | 0 | 9.2 | 2.8 |
| P25 | 0 | 97.8 | 32.2 | 12 | 25 | 19.2 | 8.8 | 0 | 0.6 | 0 | 0.2 | 2.6 |
| P26 | 99.6 | 98.6 | 83.6 | 28 | 77.6 | 64 | 44.4 | 0 | 0 | 0 | 4.2 | 2.2 |
| P27 | 100 | 99.4 | 0 | 0 | 0 | 0 | 0 | 0.2 | 0 | 0 | 0 | 0 |
| P28 | 99.6 | 99.4 | 93 | 47.6 | 90 | 82.2 | 69 | 0 | 0 | 0 | 9.2 | 2.8 |
| P29 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2.8 |
| P30 | 0 | 96.6 | 28.6 | 7.4 | 24.2 | 13 | 6.6 | 0 | 0.6 | 0 | 0.2 | 2.6 |

</details>

„Pomiar informacyjny, inny niż nazwany w D-438 i D-448: każde przejście zaczyna się z nowym toporkiem o liczbach ze środka przedziału (4 min, 30 użyć) w pierwszej kieszeni; wszystkie mapy, wszystkie programy wzorcowe, ziarna 1–500. Żadna mapa nie traci kolejności ani rozwiązywalności, a Las — matecznik dalej nie ma rozwiązanego ziarna. Najlepszy udział mapy rośnie najwyżej o 1 punkt procentowy (Las — wataha, z 46,6 % na 47,6 %), a przewaga mapy otwierającej nad otwieraną maleje najwyżej o 0,8 punktu. Nie zmieniono na nim żadnej liczby.”

## Course of the cycle

- **Task and sources:** plan item `pierwsze-narzedzie` of project plan `plan_projektu_2_loop2.md`, the task document accepted 2026-11-30; its dependencies (tasks 10, 11 and 12) merged as requests 190, 194 and 191; its decisions read as they stand after those merges; frozen copy in the record.
- **Process pin:** a1037baf8e346d9c380299f8d77023628953950d, unchanged.
- **Spec:** none: the task and its answers settle the behaviour; what it leaves is a choice of how.
- **Route:** planned slices: more than one author can hold.
- **Plan:** 12 slices after one repair of the plan; slice 12, the measurement, changed no file. The plan is in the record.
- **Choices:** 35 other rows of the questions table, among them the identifier `stoneHatchet`, the walks carried from one slice to a later one, and the measurement with a toporek held; the table is in the record. A restart of the computer paused the cycle after slice 7 at the day advisor's request.
- **Correction 1:** for your answer and remarks of [2026-12-04](https://github.com/mariusznazar/loop2/pull/195#issuecomment-7419276271), on the head 84e61445, nothing reset; the remarks word for word in the record.
- **Blocking findings left:** none; blocking finding 3 of the review of the whole change (the measurement) stays closed only while this description carries both sentences and the tables.
- **Record:** written and checked after this commit
