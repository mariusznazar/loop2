---
title: "loop2: kilka stałych testów gry w prawdziwej przeglądarce"
status: draft
created: 2026-12-22
updated: 2026-12-23
tags: [zadanie]
related: "notatka projektu Loop"
---

## Po co to

- **Jak jest dziś:** żaden stały test nie ogląda gry w przeglądarce. Usterki ekranów znajdują agenci, którzy oglądają zmianę.
- **Kto to odczuwa:** gracz, gdy usterka przejdzie, i recenzenci, którzy zgłaszają brak od nowa.
- **Co jeśli nic:** ochrona ekranów dalej zależy od tego, na co agent spojrzy.

# Kilka stałych testów gry w prawdziwej przeglądarce

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Żaden stały test nie uruchamia gry w przeglądarce, więc układ ekranu, prawdziwe przeciąganie, fokus i przewijanie sprawdza tylko ten, kto akurat ogląda zmianę.
- Usterki tego rodzaju przechodziły obok testów: przeglądarka przewijała stronę, choć testy fokusu były zielone (#152), linia upuszczenia skakała przy przeciąganiu reguły i znalazł to dopiero właściciel (#204), a kafle Wiedzy zasłaniały zakładki już na `main`.
- Trzy drogi zapisu po zgubionej odpowiedzi serwera sprawdzono tylko bez przeglądarki (#234), a błąd w nich nadpisałby dobry zapis gracza.

### To do

1. Repozytorium dostaje stałe testy, które uruchamiają zbudowaną grę z jej serwerem, po HTTPS i na bazie założonej na ten przebieg, i prowadzą ją w prawdziwej przeglądarce Chromium.
   - Testy są w `node --test`, jak dzisiejsze; drugie narzędzie do uruchamiania testów nie dochodzi (P2).
   - Przeglądarkę prowadzi biblioteka `playwright-core` w dokładnie jednej wersji, 1.66.0, jako zależność tylko do testów, z Chromium, które należy do tej wersji (P2).
   - Brakującą przeglądarkę pobiera sam przebieg testów, który jej potrzebuje, także przy jednym pliku; na GitHubie może ją pobrać wcześniejszy krok przygotowania. Instalacja pakietów (`npm ci`) jej nie pobiera, bo ta sama komenda buduje obraz serwera. Gdy przeglądarki nie da się pobrać, krok pada z jednym zdaniem, które to mówi; nie jest pomijany.
2. Testy w przeglądarce są osobnym krokiem `npm test`, zaraz po testach Node i przed testami Pythona. Porażka zatrzymuje pełne testy (P1). `npm test -- <plik>` uruchamia także jeden taki plik (D-77). W katalogu bez testów w przeglądarce krok niczego nie pobiera i przechodzi, bo tak działa atrapa pełnych testów w `tests/quality/gate_fixture.py`.
3. W jednym przebiegu działa naraz jedna przeglądarka, także gdy plików z testami jest więcej: `node --test` sam puszcza je równolegle, więc trzeba to wyłączyć dla tego kroku. Przeglądarka, serwer i baza znikają po przebiegu, także po błędzie (P2).
4. Pomiar ogólny przechodzi każdy ekran gry, z kartą logowania i listą kont włącznie, w układzie komputera (obszar strony 1280 × 720 px, bez dotyku) i telefonu (360 × 740 px, z dotykiem). Test pada, gdy:
   - strona przewija się w bok, w którymkolwiek układzie;
   - w układzie telefonu ramka daje się przewinąć w bok, poza paskiem zakładek (D-276) i pasem krainy na Mapach (D-331);
   - w układzie telefonu napis wychodzi poza swoją ramkę (D-396);
   - w układzie telefonu pole, które przyjmuje dotyk kontrolki, jest niższe albo węższe niż 48 px, poza linkiem wewnątrz zdania (D-396).

   Pudełko, które zgłasza szerszą treść, choć ani się nie przewija, ani żaden napis nie wystaje, nie jest usterką: tak jest dziś z 8 px na stronie mapy i 4 px przy pasku zakładek. Stany ekranów: P7.
5. Lista mierzonych ekranów wynika z rodzajów ekranów, które zna gra (`SCREEN_KINDS` w `src/browser/view/screen-address.ts`): nowy rodzaj ekranu bez pomiaru oblewa test.
6. Każdy wyjątek pomiaru jest wymieniony z osobna, z decyzją, która go dopuszcza. Test nie dostaje ogólnej tolerancji w pikselach.
7. Porażka pomiaru podaje ekran, układ, napis albo przycisk i zmierzone oraz dozwolone wymiary, tak żeby autor innej zmiany poprawił ją bez dochodzenia (P3).
8. Pomiar stoi na stanie gry, w którym postać zna wszystko, co gra ma w danych, a program ma co najmniej kilka reguł w więcej niż jednej grupie (P3). Postać ma też kupione wszystkie gałęzie, w plecaku każdy przedmiot i trwające przejście mapy, zatrzymane na czas pomiaru. Stan budują funkcje gry; nie jest zapisanym plikiem.
9. Scenariusz przewijania: na ekranie z zakładkami, którego treść jest dłuższa niż okno (zakres: P8), po przewinięciu każda widoczna zakładka leży na wierzchu i przyjmuje dotknięcie.
10. Scenariusz przeciągania: gracz przeciąga regułę myszą, a w układzie telefonu palcem po przytrzymaniu. W trakcie stoi dokładnie jedna linia „tu wyląduje”, linia nie zmienia miejsca, gdy wskaźnik stoi, a reguła ląduje tam, gdzie stała linia. Zakres: P8.
11. Scenariusz fokusu: po zmianie adresu na otwartej stronie fokus trafia do otwartego ekranu, wokół całego ekranu nie ma ramki, a strona nie przewija się sama. Zakres: P8.
12. Trzy scenariusze zapisu, w których serwer przyjmuje zapis, a odpowiedź nie dociera do przeglądarki (D-209, D-211). Wystarczy układ komputera.
    - Sesja wygasa i gracz loguje się na inne konto (nie przez „Wyloguj”, które najpierw zapisuje grę): gra tego konta na serwerze zostaje nietknięta i to ją widzi gracz.
    - Zachowanej gry nie da się wczytać w całości: wygrywa zapis z serwera, nic go nie nadpisuje, a gracz widzi zdanie o innej przeglądarce, tak jak w dzisiejszym teście bez przeglądarki. Usterkę wczytania test wprowadza do strony z zewnątrz; gra nie dostaje furtki dla testów.
    - Gracz przywraca poprzedni zapis: gra idzie dalej z przywróconego zapisu, bez zdania o innej przeglądarce.
13. Testy nie wymieniają z nazwy treści, którą zmieniają projekty 3 i 5: umiejętności, przedmiotów, czarów, zwierząt, map poza pierwszą ani liczb gry. O scenie wyprawy nie sprawdzają niczego poza tym, że jej ekran mieści się w oknie (D-554).
14. Nieobsłużony błąd strony oblewa każdy test w przeglądarce. Gra sama przechwytuje takie błędy i zostawia tylko wiersz konsoli `uncaught kind=…` albo `saved-game-load kind=…`, więc test pilnuje tych wierszy. Jedyny wyjątek to usterka, którą scenariusz sam wprowadził.
15. Testy czekają na stan strony z limitem czasu, nigdy na sam upływ czasu, i nie ponawiają się same po porażce (P1).
16. Pomiar `phone-measure.js` mierzy pole, które przyjmuje dotyk, a nie narysowany przycisk (D-396). Skill `loop2-play`, w obu kopiach, i testy używają tego samego pomiaru, bez trzeciej wersji (P5).
17. Skill `loop2-play`, w obu kopiach, mówi, co pilnują stałe testy, a co agent dalej ogląda. Zmieniają się zdanie „Nothing of it stays in the repository of loop2: no Playwright test” i zdanie „Until permanent browser tests exist (D-75, D-88)”.
18. `guidelines/testing.md` dostaje, przez `maintain-testing-guidelines`, czwarty poziom testów, „browser test”, z przepisem w formie pozostałych poziomów. Pierwszy test tego poziomu z tego zadania zostaje jego wzorcem. Zmieniają się też tabela wyboru poziomu, reguła „Test files in the gate” i dwa punkty „Not tested on purpose” o ścieżkach gracza i prawdziwych zdarzeniach (P4).
19. Nowe pliki należą w mapie części do części, która może importować to, czego używają: `browser-view` nie zależy od `build-tools` ani `agent-workflow`, a `build-tools` zależy od obu. Decyzje zmieniają się tak, jak podaje *Decisions in play*, razem z ich polami *Verification* i *Rationale*, które dziś zakazują takich testów.

### Acceptance criteria

- Zanim krok wejdzie do pełnych testów, sam krok testów w przeglądarce, razem z pobraniem przeglądarki, przechodzi na GitHubie 10 razy na tym samym commicie, wszystkie razy na zielono. Pełnych testów się do tego nie powtarza. Wyniki, adresy przebiegów i zmierzony czas stoją w opisie PR-a.
- Tymczasowy przebieg GitHuba, jeśli był do tego potrzebny, znika z PR-a przed scaleniem.
- Gdy krok, razem z pobraniem przeglądarki, trwa na GitHubie ponad 3 minuty albo choć jeden z 10 przebiegów padnie bez usterki w grze, sprawa wraca przed scaleniem do doradcy dnia albo Mariusza.
- Każdy pomiar z pozycji 4 i każdy scenariusz raz widziano z porażką na celowo zepsutej grze, na przykład scenariusz przewijania bez warstwy paska zakładek Wiedzy.

### Questions to settle

- P1. Gdzie i kiedy te testy się uruchamiają?
  - Answer: w pełnych testach, jako osobny krok po testach Node. Warunki: 10 zielonych przebiegów na GitHubie na tym samym zapisie, zanim krok wejdzie; testy czekają na stan strony i nie ponawiają się po cichu; ponad 3 minuty albo porażka bez usterki w grze wraca przed scaleniem.
  - Not chosen:
    - w pełnych testach, razem z testami Node — może nie wydłużyć przebiegu, ale przeglądarka dzieli procesor z 5900 testami, więc łatwiej o losowe porażki
    - osobne polecenie, które agent uruchamia przy zmianie ekranu — zero czasu w pełnych testach, ale zależy od pamięci agenta, więc nie spełnia celu
  - Source: doradca dnia w imieniu Mariusza, 2026-12-23: „1 a”, z warunkami „Do 1”; doprecyzowanie przy przyjęciu dokumentu: „powtarza się sam krok testów w przeglądarce razem z pobraniem przeglądarki, nie pełne testy”
- P2. Czym testy prowadzą przeglądarkę i skąd ją biorą?
  - Answer: biblioteka `playwright-core` 1.66.0 jako zależność tylko do testów i jej własny Chromium, pobierany raz na wersję (279 MB na dysku, zmierzone na nieco starszym Chromium), na GitHubie przy każdym przebiegu. Testy zostają w `node --test`. Warunek: na komputerze Mariusza jedna przeglądarka naraz, zamykana także po błędzie, bo pamięci jest mało.
  - Not chosen:
    - ta sama biblioteka z Chrome zainstalowanym na maszynie — bez pobierania, ale przeglądarka zmienia się sama i test może paść bez zmiany w grze
  - Source: doradca dnia w imieniu Mariusza, 2026-12-23: „2 a”, z warunkiem „Do 2”
- P3. Na jakim stanie gry stoi pomiar ekranów?
  - Answer: na stanie, w którym postać zna wszystko, co gra ma w danych, więc nowości z projektów 3 i 5 wchodzą do pomiaru same. Warunek: komunikat błędu podaje ekran, układ, napis albo przycisk i wymiary. Doradca doprecyzował własny warunek niezależności: testy nie wymieniają treści z projektów 3 i 5 z nazwy, ale prawdziwa usterka w nowym ekranie ma je zatrzymać.
  - Not chosen:
    - mały stały stan z początku gry — projekty 3 i 5 prawie nigdy na niego nie trafią, ale pomiar nie zobaczy pełnych ekranów, a tam powstają usterki
  - Source: doradca dnia w imieniu Mariusza, 2026-12-23: „3 a”, z warunkiem „Do 3” i sprostowaniem
- P4. Co po tym zadaniu zostaje do ręcznego obejrzenia i kiedy dochodzi nowy scenariusz?
  - Answer: zmieniony ekran agent dalej ogląda; testy pilnują tylko swojej listy. Nowy scenariusz dochodzi, gdy naprawia się usterkę, którą widać tylko w przeglądarce. Z D-75 i D-88 znika czekanie na koniec projektu 3.
  - Not chosen:
    - lista zamknięta, nowy scenariusz tylko za zgodą Mariusza — czas pod kontrolą, ale ta sama usterka może wrócić
  - Source: doradca dnia w imieniu Mariusza, 2026-12-23: „4 a”
- P5. Kto poprawia pomiar celu dotyku?
  - Answer: to zadanie; punkt 5 zadania zadanie o testach po przeglądzie fundamentu jest skreślony.
  - Not chosen:
    - tamto zadanie — to zadanie czekałoby na nie albo powstałyby dwa różne pomiary
  - Source: doradca dnia w imieniu Mariusza, 2026-12-23: „5 a”
- P6. Czy przed dopisaniem nowego poziomu testów robić pełny przegląd dzisiejszych testów, jak każe krok 3 `maintain-testing-guidelines`?
  - Answer: nie. Przegląd fundamentu z 2026-12-22 już je czytał, a jego luki mają własne zadanie. To odstępstwo od procesu; słaby punkt: tamten przegląd nie szedł według tego kroku.
  - Not chosen:
    - pełny przegląd teraz — dużo tokenów i opóźnienie, wynik w większości powtórzy tamten
  - Source: doradca dnia w imieniu Mariusza, 2026-12-23: „6 a”
- P7. Które stany ekranów mierzy pomiar ogólny?
  - Answer: każdy ekran z każdą jego zakładką, otwarty wybór czynności w regule i wszystkie formularze karty logowania; z map jedna, pierwsza. Słaby punkt: usterka widoczna tylko na innej mapie przejdzie.
  - Not chosen:
    - to samo bez otwartego wyboru i bez formularzy rejestracji i hasła — szybciej, ale przeszłaby usterka, którą D-396 podaje za przykład: nazwy w wyborze czynności wychodzące poza ramki
    - także każda mapa i każde otwierane menu — najszersza ochrona, ale czas rośnie z każdą mapą z projektu 3 i łatwiej przekroczyć 3 minuty
  - Source: doradca dnia w imieniu Mariusza, 2026-12-23: „1 a” (druga tura pytań)
- P8. Jaki zakres mają scenariusze przewijania, fokusu i przeciągania?
  - Answer: przewijanie: każdy ekran z zakładkami dłuższy niż okno, w układzie telefonu. Fokus: jedno wejście na każdy rodzaj ekranu, w obu układach. Przeciąganie: jedna reguła do innej grupy widocznej w oknie. Przewijanie listy w trakcie przeciągania i przycisk „wstecz” zostają do ręcznego obejrzenia.
  - Not chosen:
    - po jednym ekranie na scenariusz — krócej o kilka sekund, ale usterka na innym ekranie przejdzie
  - Source: doradca dnia w imieniu Mariusza, 2026-12-23: „2 a” (druga tura pytań)

## Context

- Skąd zmiana kolejności: Mariusz napisał 2026-12-23 tylko: „pchałbym tak dużo na razj ka się da, bo mam furę tokenów do wykorzystania i mało czasu, więc może być drożej, byle było szybciej”. Zniesienie kolejności „po projekcie 3” i warunek niezależności od projektów 3 i 5 wyprowadził z tego doradca dnia; Mariusz ich nie wypowiedział. Tak samo mają to podać uzasadnienia D-75 i D-88.
- Przypadki, w których zawiodły mniejsze testy: przewijanie strony przy zielonych testach fokusu (#152), skacząca linia upuszczenia znaleziona przez właściciela (#204), kafle Wiedzy na zakładkach (znalezione z kodu na `main`). Przykład z #207 (339 zamiast 336 px) nie jest dowodem: ponowny pomiar go nie potwierdził.
- Pomiar czasu, 2026-12-23, `main` na 80866e7c, Windows, Chromium 156 bez okna, próbny skrypt poza repozytorium: start gry około 1 s, przeglądarka około 1 s, 8 adresów w dwóch układach naraz około 7 s, scenariusze przewijania, fokusu i przeciągania poniżej 1 s każdy, zgubiona odpowiedź na zapis 7–9 s, bo gra ponawia po 5 s. Całość: 24 s.
- Szacunek dla GitHuba: 1–2 minuty więcej razem z pobraniem przeglądarki; niezmierzone. `npm test` trwa tam dziś około 10 minut (przebieg 51266053524: 10 min 10 s, z czego testy Node 5 min 22 s).
- Próba nie objęła karty logowania, listy kont ani trzech scenariuszy zapisu z pozycji 12; pokazała, że zgubioną odpowiedź da się wywołać i że gra rozpoznaje wtedy własny zapis.
- Druga próba, 2026-12-23: przeciągnięcie myszą i symulowanym palcem (`Input.dispatchTouchEvent` przez `newCDPSession`, przytrzymanie 500 ms) pokazało w obu układach jedną linię i zmieniło listę reguł. Czy reguła stanęła dokładnie na miejscu linii, próba nie potwierdziła. Na telefonie do reguł trzeba najpierw przewinąć.
- Ta sama próba: po zmianie adresu na Mapy, Wiedzę i Siedzibę fokus stał w obu układach na otwartym ekranie, bez ramki, a strona nie przewinęła się.
- Próby szły na Chromium 156; wersja 1.66.0 biblioteki niesie nowsze, 160.
- Dokumentacja odradza trzymanie przeglądarki w pamięci podręcznej GitHuba, a sama biblioteka nie pobiera jej przy instalacji.
- Zgubienie odpowiedzi (`route.fetch`, potem `route.abort`) wynika z opisu obu metod, ale nie jest gotowym przepisem; ciasteczka z takiej odpowiedzi i tak trafiają do przeglądarki.
- Przywrócenie poprzedniego zapisu wymaga uprawnienia konta z polecenia `account-previous-save` (D-400) i istniejącego poprzedniego zapisu (D-399).
- Kolejność kroków cytują dosłownie `tests/quality/test_test_gate.py` i `tests/quality/test_node_test_selection.py`, więc zmieniają się razem z D-405.
- `phone-measure.js` nie jest modułem, tylko samą funkcją dla `playwright-cli run-code`.
- Dzisiejszy pomiar wypisuje też rzeczy dozwolone: pasek zakładek szerszy o 4 px, stronę mapy szerszą o 8 px, pas krainy, tło obozu i zwijacze 40 × 40 px, których dotyk przyjmuje cały wiersz. Test nie może więc żądać pustych list.
- Ekrany raz odwiedzone zostają ukryte w dokumencie, więc selektor musi brać widoczny ekran.
- Zadanie nie czeka na projekty 3 i 5. Może się z nimi zderzyć w `foundations/decisions.md`, `foundations/part_map.md` i `guidelines/testing.md`; kto scala drugi, dociąga `main`.
- Punkty wejścia: `scripts/test.py`, `scripts/local-start.mjs`, `.github/workflows/tests.yml`, `tests/quality/test_ci_workflow.py` (lista dozwolonych poleceń przygotowania), `tests/quality/test_node_test_selection.py`, `.claude/skills/loop2-play/compose-state.mjs`, `tests/sim/understanding-fixture.mjs`, `tests/view/own-save-page.test.mjs`, `tests/view/page-restore.test.mjs`.
- Lista kont wymaga roli właściciela, którą nadaje polecenie `account-role` (D-410).
- Sprawdzenie zależności, 2026-12-23: `npm audit` z `playwright-core` 1.66.0 zgłasza tyle samo pozycji co bez niej (31), żadnej dla tej biblioteki.
- Badanie dokumentacji narzędzia: `.runs\testing\browser-test-tool.md`.
- Materiał: notatka z przeglądu fundamentu z 2026-12-22 w prywatnych notatkach autora, F-25; krytyka decyzji, punkt 23; https://github.com/mariusznazar/loop2/pull/234, pozycja 1.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Decyzje, które zadanie zmienia:

- **D-75 — When are complete player journeys tested in a real browser?**
  > Permanent tests of complete player journeys in a real browser are deferred, and a changed journey is checked manually. Automation is reconsidered when a critical-journey defect escapes smaller tests or repeated manual checking becomes a significant task cost; that task settles the tool and scope. The return waits for the end of the project that brings the craftsman — making, enchanting and new maps — also where a condition of the return is already met.
  - Zmiana: znika zdanie „The return waits for the end of the project that brings the craftsman…”. Stałe testy w przeglądarce obejmują zestaw z tego zadania; pozostałe ścieżki gracza agent dalej sprawdza ręcznie po zmianie. Scenariusz dochodzi z naprawą usterki, którą widać tylko w przeglądarce.
- **D-88 — How are real browser events, focus and SVG checked?**
  > Real browser events, focus and SVG rendering are checked manually after a change and are not automated; tests on a hand-made document model or on a ready-made document imitation prove only the logic they run, never real events, focus or rendering. Automation is reconsidered on a defect that such a test missed or together with the player-journey automation of D-75, and this exclusion never covers a trust boundary. Either return waits for the end of the project that brings the craftsman — making, enchanting and new maps — also where its condition is already met.
  - Zmiana: znika zdanie „Either return waits…”. Przewijanie pod zakładkami, przeciąganie reguły, fokus po zmianie adresu i pomiar układu mają stałe testy; reszta zdarzeń, fokusu i SVG zostaje do ręcznego obejrzenia. jsdom dalej niczego z tego nie dowodzi.
- **D-81 — At which levels do loop2 tests stand?**
  > Loop2 tests stand at three levels: unit test and integration test as defined in its glossary, and smoke test in its ordinary meaning. A smoke test starts the built application through its entry point or a container and checks readiness or a simple response, without proving a complete game journey; a level follows the resources exercised, not the test directory.
  - Zmiana: dochodzi czwarty poziom, „browser test”: zbudowana gra z serwerem, prowadzona w prawdziwej przeglądarce, tylko dla tego, czego niższy poziom nie pokaże.
- **D-83 — Where are tests written and how do they enter the gate?**
  > Tests keep Node and Python, their existing directories, and the names `*.test.mjs` and `test_*.py`. Every `*.test.mjs` file under `tests/` is selected by `npm test`, and the gate's runner, `.the-way/gate/run_tests.py`, runs each directory that holds a `test_*.py` file git tracks, so a new `test_*.py` file runs once git tracks it. A test that runs the built game, whether it checks what the game computes or what it draws, is a Node test named `*.test.mjs`, because the mutation tests of the simulation (D-94) see no Python test; the Python tests are the tests of files, configuration, git, processes and containers and the test of `simulation-isolation` (D-393).
  - Zmiana: testy w przeglądarce mogą dostać własny katalog; nazwa `*.test.mjs` i uruchamianie przez `npm test` zostają.
- **D-405 — In which order does the full gate run its stages, and where does it stop?**
  > The full gate runs its stages one after another: the build, the Node tests, the directories of Python tests, the foundation check and the check of the instruction files, in this order, and ends at the first stage that fails. The check of the instruction files stops the gate where it reports an error, and does not where it reports only warnings. The Node tests do not run at the same time as the directories of Python tests.
  - Zmiana: po testach Node, a przed katalogami Pythona, dochodzi krok testów w przeglądarce.
- **D-417 — How does an agent operate the game as a player does?**
  > An agent operates the running game in a real browser with Playwright CLI, and with Playwright MCP where the CLI fails, and reads motion from a stream of frames. This inspection adds to the checks D-75 and D-88 leave with a person and replaces none of them.
  - Zmiana: „a Playwright test left in the repository” przestaje być naruszeniem w *Verification*. Oglądanie gry przez agenta zostaje.

Decyzje, których zadanie przestrzega:

- D-396 — „In the phone layout every screen fits the width of the window with no scroll to the side and no text over the border of its frame”; „a control drawn smaller holds it by the area that takes its touch. A link inside a running sentence keeps the size of its text”.
- D-209 — „the game takes over its revision and at once sends the current game state, with no sentence of another browser, nothing taken back and a map run going on”.
- D-211 — „after a sign-in to another account the memory is dropped. It is dropped as well when the kept state does not load whole, so that the new or the carried game takes no save on the server for its own and the server's saved game state wins.”
- D-413 — „no other checking command stands beside it”; „The steps before the one command only set the machine up.” Pobranie przeglądarki może być takim krokiem.
- D-49 — „a port the system names free at that start, never a fixed port”.
- D-77 — „`npm test -- <test file>` accepts exactly one test file and runs only it”; „new or changed tests still bound their own waiting”.
- D-84 — „waits for a readiness event or condition with a time limit and error handling, and cleans up its files, servers and processes even after failure”.
- D-255 — „An agent builds the game state a check needs with functions of the simulation and sends it by the ordinary save request to a local server with a database made for that check”.
- D-554 — „The game holds no switch for checking the scene, and no screenshot of the scene is compared with a saved one.”
- D-87 — „Whole screens are not preserved by pixel-by-pixel image comparison”.
- D-33 — nowa zależność przechodzi sprawdzenie `npm audit`.
- D-432 — losowa porażka bez znanej przyczyny trafia do `tests/flaky-tests.md`.
- D-73 i D-89 — odstępstwo D-75 i sprawdzanie warunku powrotu zostają; D-264 w *Rejected* powołuje się na odroczenie w D-75 i D-88, więc to zdanie trzeba uzgodnić.

## Settlements to record

Candidates: 7 shown, 7 accepted — 2026-12-23

Wiersze 1–4 powtarzają wybory z P1–P4; wiersze 5–7 przyjął doradca dnia w imieniu Mariusza („3 a”). Mariusz sam ich jeszcze nie potwierdził.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Stałe testy w przeglądarce są osobnym krokiem pełnych testów po testach Node i zatrzymują scalenie. | sentence of D-405 | P1 | Dołożyłby je do testów Node albo zrobił osobne polecenie. |
| 2 | Testy w przeglądarce prowadzi `playwright-core` w jednej dokładnej wersji, z Chromium tej wersji, w `node --test`. | decision | P2 | Wziąłby Chrome z maszyny albo drugie narzędzie do uruchamiania testów. |
| 3 | Pomiar ekranów stoi na stanie, w którym postać zna wszystko z danych gry, a testy nie wymieniają treści gry z nazwy. | decision | P3 | Zapisałby mały stały stan, który nie widzi nowych rzeczy. |
| 4 | Zmieniony ekran agent dalej ogląda, a nowy scenariusz dochodzi z naprawą usterki, którą widać tylko w przeglądarce. | sentence of D-75 | P4 | Uznałby zielone testy za obejrzany ekran albo dopisywał scenariusze bez powodu. |
| 5 | Loop2 ma czwarty poziom testów, „browser test”: zbudowana gra prowadzona w prawdziwej przeglądarce, tylko dla tego, czego niższy poziom nie pokaże. | sentence of D-81 | pozycja 18 *To do* | Nazwałby je testami integracyjnymi i pisał je tam, gdzie wystarczy szybszy test. |
| 6 | Test w przeglądarce czeka na stan strony i nie ponawia się sam po porażce. | guidelines: testing | P1, warunek „Do 1” | Dodałby ponawianie, które ukrywa losowe porażki. |
| 7 | Naraz działa jedna przeglądarka testów, zamykana także po błędzie. | guidelines: testing | P2, warunek „Do 2” | Puściłby pliki równolegle, każdy z własną przeglądarką, i zajął pamięć komputera Mariusza. |

## Out of scope

- Porównywanie zrzutów ekranu z zapisanymi obrazami (D-87, D-554).
- Firefox, Edge i prawdziwy telefon (D-396).
- Pozostałe luki w testach: zadanie o testach po przeglądzie fundamentu.
