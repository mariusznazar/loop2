---
title: "loop2: sprawdzanie starych zapisów gry trwa krócej i nie rośnie z każdą wersją, a przy okazji drobiazgi z PR 299"
status: draft
created: 2026-12-29
updated: 2026-12-29
tags: [zadanie]
related: "(a note in the author's private notes)"
---

# loop2: sprawdzanie starych zapisów gry trwa krócej i nie rośnie z każdą wersją, a przy okazji drobiazgi z PR 299

Status: ready for cycle
Project relation: independent
Defect introduced by: https://github.com/mariusznazar/loop2/pull/233

## Description

### Need

- Testy wczytywania starych zapisów gry (`tests/sim/carried-*`) zajmują 1395 z 2947 sekund wszystkich testów Node na GitHubie, a każdy PR na nie czeka.
- Każda nowa wersja zapisu dokłada kolejny plik testu, który przechodzi wszystkie pola od nowa, więc czekanie rośnie z mapą kucharza, walką i tuszami.
- Cztery drobiazgi z PR 299 zostały znalezione i niepoprawione; każdy może kiedyś zmylić gracza albo osobę rozwijającą grę.

### To do

1. Test pól starszej wersji zapisu (`checkFieldsOfVersion` w `tests/sim/carried-fields-fixture.mjs`) i test pól bieżącej wersji (`tests/sim/carried-fields.test.mjs`) dają ten sam werdykt co dziś, ale nie czytają zapisu od nowa dla każdego miejsca każdego dokumentu.
   - Przejście przez wszystkie miejsca wszystkich pełnych dokumentów robi się raz, dla bieżącej wersji. Starsza wersja dokłada tylko tyle czytań, ile trzeba, żeby wykryć te same zepsucia w tej wersji.
   - Cel, mierzony na GitHubie: wszystkie testy `tests/sim/carried-*` razem najwyżej 500 s (dziś 1395 s), a test pól jednej starszej wersji najwyżej 15 s.
   - Warunkiem twardym są te same wykryte zepsucia. Gdy bez ich utraty nie da się zejść do celu, na przykład zostaje 600 s, wykonawca opisuje to w prośbie o scalenie, zamiast ciąć testy.
   - `guidelines/coding-saved-game.md` (lista „Co robi autor zmiany kształtu zapisu”) i `guidelines/testing.md` (akapit o wersjach od 24 w górę) mówią, co po zmianie robi autor nowej wersji zapisu.
2. Najdłuższy test, „no value a document can hold, at any place of it, throws out of the carrying, and the load takes each game it gives” w `tests/sim/carried-save.test.mjs` zachowuje wszystkie miejsca i wszystkie wartości, a dzieli się na kilka plików testów, które idą obok siebie; najdłuższy z nich trwa na GitHubie najwyżej ok. 90 s.
   - Oszczędności szuka się w samym teście, bez zmiany kodu gry.
   - Podział testów na cztery części przebiegu na GitHubie (`PARTS` w `scripts/test.py`) dalej kończy je mniej więcej o tej samej porze. To zadanie waży go od nowa po zmianie czasów i liczby plików.
3. D-77 mówi o pełnej bramce to samo co D-413: wystarcza ona przed scaleniem i jest nią przebieg na GitHubie, a pełnego przebiegu na komputerze, na którym powstaje zmiana, nikt nie wymaga. Brzmienie stoi pod *Decisions in play*.
   - To samo mówią dwa miejsca, które dziś powtarzają starą zasadę: `README.md`, zdanie „One part does not replace the full run before a request”, i `guidelines/testing.md`, zdanie „Przed requestem pełny przebieg. (D-77)”.
   - `AGENTS.md` zostaje bez zmian, a prośba o scalenie zgłasza rozjazd: zdanie „Before a merge, run every test of this repository with its one command” nie mówi, że wystarcza przebieg na GitHubie. Dopisek w `AGENTS.md` (wariant a pytania 6) wchodzi tylko po „tak” Mariusza.
4. Zużycie broni liczącej ciosy przechodzi ze starego zapisu także wtedy, gdy broń zmieniła nazwę (`wearOf` w `src/browser/sim/carried-team.ts`). Gdy dwie nazwy w zapisie prowadzą do jednej broni, zostaje zużycie spod dzisiejszej nazwy, a gdy zapis jej nie ma, spod pierwszej z dawnych nazw w dokumencie: tak samo, jak ten czytnik wybiera przy umiejętnościach (`carriedSkills` w tym samym pliku). Zużycie równe wytrzymałości broni albo większe przechodzi bez zmian, jak przy wczytaniu dzisiejszego zapisu: broń pęka przy następnym ciosie. Pilnuje tego jeden test; reguła zostaje jednym zdaniem, bez rozbudowy.
5. `openInBrowser` w `scripts/kitchen-sink.mjs` i `scripts/drawings.mjs` nie ukrywa, że przeglądarka się nie otworzyła: wypisuje na wyjście błędów, że się nie otworzyła i dlaczego, a strona działa dalej pod wypisanym adresem.
6. Polecenie z katalogu `scripts/` uruchomione przez dowiązanie do katalogu robi swoją pracę, zamiast nic nie robić i kończyć się kodem 0. Dziś dotyczy to siedmiu plików: `cook-sprites.mjs`, `craftsman-sprites.mjs`, `drawings.mjs`, `mage-sprites.mjs`, `measure-passwords.mjs`, `restore-trial.mjs` i `scene-stills.mjs`.
   - `tests/invariants/test_node_script_rules.py` sam bierze każde polecenie z `scripts/` i pada, gdy nowe nie ma strażnika. Ręczna lista `GUARDED_BY_REAL_PATH` znika.
   - Rozdział „Strażnik a dowiązanie symboliczne” w `guidelines/coding-node-script.md` mówi, że wzorzec (`measure-passwords.mjs`) i wszystkie polecenia mają ten sam strażnik, i nie każe już dopisywać polecenia do listy.
7. Dopiski `decision:` w `tests/sim/archetypes.test.mjs` cytują tylko to, co test sprawdza. Dotyczy trzech linii: D-27 w teście „the craftsman's data name its own icon” oraz D-479 w testach predyspozycji rzemieślnika i kucharza.
   - Cytat w dopisku musi zaczynać się od początku zdania decyzji (szablon decyzji the-way, *Verification*), więc dopisku, którego nie da się skrócić do sprawdzanej części, test nie nosi.
   - Gdy przez to jakiejś części D-27 albo D-479 nie pilnuje już żaden test, mówi o tym pole *Verification* tej decyzji.

### Acceptance criteria

- Cykl przygotowuje listę celowych zepsuć czytnika i danych testów, uruchamia je na testach sprzed zmiany i po niej, a w prośbie o scalenie pokazuje obie kolumny. Każde zepsucie wykryte przed zmianą jest wykryte po niej, z nazwą tego samego pola, a zepsucie, które dziś łapie test pól jednej starszej wersji, dalej łapie test tej wersji.
- Na liście są co najmniej: pole przenoszone, które czytnik gubi w jednej starszej wersji; pole wymienione jako pomijane, które czytnik zaczyna czytać w jednej starszej wersji; nowe pole, którego nikt nie przenosi ani nie wymienia; wartość, od której czytnik rzuca błędem; gra, której nie przyjmuje wczytanie.

### Questions to settle

- 1. Jaką granicę czasu ma spełnić zmiana?
  - Answer: a — razem najwyżej 500 s na GitHubie, a test pól jednej starszej wersji najwyżej 15 s. 500 s jest celem, a warunkiem twardym te same wykryte zepsucia; nowa wersja dokłada tylko to, co się w niej zmieniło, a pełne przejście pól robi się raz, dla bieżącej wersji. Słaby punkt: 500 s to szacunek z pomiaru, nie wynik gotowej zmiany.
  - Not chosen:
    - b — bez liczby, tylko „krócej” i czasy przed i po — nie wiadomo, kiedy zadanie jest skończone.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „1 a”; „jeśli zmiana zatrzyma się np. na 600 s bez utraty wykrywania, wykonawca opisuje to w PR zamiast ciąć testy”
- 2. Co robimy z najdłuższym testem?
  - Answer: a — zostają wszystkie miejsca i wartości, a test dzieli się na pliki, które idą obok siebie; podział części w `scripts/test.py` dalej wychodzi równo. Słaby punkt: gdy zapis bardzo urośnie, trzeba będzie wrócić do wariantu b.
  - Not chosen:
    - b — przyspieszyć też czytnik zapisów w kodzie gry — zmiana kodu, który pilnuje postępu graczy, dla szybkości testów; cofnięcie średnie.
    - c — mniej wartości albo miejsc — nie spełnia celu „te same błędy co dziś”.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „2 a”
- 3. Jak ma brzmieć zdanie D-77 o pełnej bramce?
  - Answer: a — pełna bramka przed scaleniem, a jest nią przebieg na GitHubie; te same zdania w `README.md` i `guidelines/testing.md` też się zmieniają. Słaby punkt: zmienia sens zatwierdzonej decyzji, a Mariusz tego nie potwierdził.
  - Not chosen:
    - b — pełny przebieg przed prośbą zostaje dla zmian narzędzi i wdrożenia — 17 do 26 minut na każdą taką zmianę; D-413 już to odrzuciła.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „3 a”; stałe polecenie dla sesji loop2, przytoczone przez doradcę: „pełnej bramki lokalnie nie uruchamiaj, wystarczy CI na PR”
- 4. Które zużycie zostaje, gdy zapis ma je pod dwiema nazwami tej samej broni?
  - Answer: c — to pod dzisiejszą nazwą, jak przy umiejętnościach; jedno zdanie reguły i jeden test, bez rozbudowy. Słaby punkt: przy połączeniu dwóch broni broń może wyglądać na nowszą, niż była.
  - Not chosen:
    - a — większe zużycie — dwie różne reguły w jednym czytniku.
    - b — suma — może przekroczyć wytrzymałość i broń pęknie po pierwszym ciosie.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „4 c, zmieniam zdanie: jedna wspólna reguła w jednym czytniku jest ważniejsza niż przypadek, który jeszcze nie zaszedł”
- 5. Co robi polecenie, gdy przeglądarka się nie otworzy?
  - Answer: a — mówi o tym na wyjściu błędów, a strona działa dalej. Słaby punkt: komunikat można przeoczyć, bo polecenie działa dalej.
  - Not chosen:
    - b — kończy się błędem — bez przeglądarki strony nie obejrzy ani inne urządzenie, ani agent.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „5 a”
- 6. Co z instrukcją dla agentów, która każe puścić wszystkie testy przed scaleniem?
  - Answer: b — `AGENTS.md` zostaje, a prośba o scalenie zgłasza rozjazd; wariant a wchodzi po „tak” Mariusza. Słaby punkt: agenci, którzy nie znają D-77, dalej puszczają pełne testy na komputerze Mariusza.
  - Not chosen:
    - a — dopisać w `AGENTS.md`, poza blokiem the-way, że przebieg na GitHubie jest pełnym przebiegiem przed scaleniem, a lokalnie puszcza się pojedyncze pliki — czeka na zgodę Mariusza, bo to instrukcja dla agentów; kosztuje jedno zdanie więcej w każdej sesji.
  - Source: doradca dnia, 2026-12-29, „zgodę daje sam Mariusz; pytam go teraz. Do jego odpowiedzi zapisz wariant b z dopiskiem, że a wchodzi po jego »tak«”
- 7. Czy test sam wykrywa polecenie bez strażnika dowiązań?
  - Answer: a — tak, test sam bierze każde polecenie z `scripts/`. Słaby punkt: uruchamia każde nowe polecenie o raz więcej.
  - Not chosen:
    - b — ręczna lista uzupełniona o siedem plików — polecenie pominięte na liście znów po cichu nic nie zrobi.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „7 a”

## Context

- Kod czytany z gałęzi `task/testy-po-przegladzie`, d27c990fa; PR 299 jest scalony (76717179d), a cytaty decyzji sprawdzone na `main` po scaleniu.
- Siedem poleceń w punkcie 6 i trzy dopiski w punkcie 7 to ustalenia z kodu; doradca dnia przyjął je 2026-12-29 („oba założenia bez pytania też tak”), niepotwierdzone przez Mariusza.
- Zakres wybrał doradca dnia, niepotwierdzony przez Mariusza. Pad narzędzia balansu na Windowsie (kod 3221225477) tu nie wchodzi, bo pomiary liczą się na GitHubie, na Linuksie.
- 1395 i 253 sekundy zmierzyła sesja `loop2-luki-w-testach` na GitHubie, 2026-12-29. Pozostałe liczby niżej to pomiar z refinementu na komputerze Mariusza, na kopii kodu, po jednym przebiegu.
- Test jednej starszej wersji trwa ok. 69 s: 11 s dokument tej wersji i 58 s dziewięć pełnych dokumentów bieżącej wersji, przeczytanych od nowa pod starszym numerem (stała `beside`). To ok. 18 000 czytań, a starszych wersji jest 15.
- Pełne dokumenty są potrzebne tylko polom, których dokument starszej wersji sam nie wykazuje: dla wersji 40 jest ich 79 z 714.
- Przykład drogi, która mieści się w celu; wybór zostaje w cyklu: pole przenoszone kończy sprawdzanie na pierwszym miejscu, które zmienia wynik (ok. 1200 czytań zamiast reszty), a pola pomijane wyjmuje się grupami, po jednej głębokości naraz (98 czytań zamiast ok. 9300). Na czystym kodzie wynik grup jest taki sam dla wersji 26, 33 i 40.
- Słaby punkt grup: jedno wyjęte pole mogłoby zasłonić skutek drugiego. Dlatego dowodem są celowe zepsucia, a nie samo rozumowanie.
- Kolejność z `(a note in the author's private notes)`: to zadanie wchodzi pierwsze. Mapa może ruszyć w trakcie, ale swoją wersję zapisu i jej testy robi na końcu, po dołączeniu tego zadania, bo zmienia te same pliki (`tests/sim/carried-fields-fixture.mjs`, pliki testów starszych wersji, `guidelines/coding-saved-game.md`). Pilnuje tego doradca dnia przy starcie mapy (2026-12-29).
- Cały dokument przyjął doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29: „Ustaw »ready for cycle«, gdy sprawdzenia są zrobione”.
- Czytnik zależy od numeru wersji w dwóch miejscach: `LIST_SINCE` i `MAGE_PASSES_OVER_FROM` w `src/browser/sim/carried-save.ts`.
- Najdłuższy test nie rośnie z liczbą wersji, tylko z wielkością dokumentu: ok. 2600 miejsc razy 17 prób, ok. 4 ms każda. Ok. 80% czasu to samo czytanie zapisu.
- Tytuł mówi o pełnym przejściu pól: ono nie powtarza się z każdą wersją. Mały koszt na starszą wersję zostaje, najwyżej 15 s.
- Zużycie ponad wytrzymałość rozstrzyga już komentarz nad `wear` w `src/browser/sim/saved-game.ts`: „A count at the blows of the data or above loads as it stands: the next blow breaks the weapon (D-386).”
- Wzorem dla pytania 4 jest reguła umiejętności: „of two keys with one identifier the one under today's identifier stays” (komentarz nad `carriedSkills` w `src/browser/sim/carried-team.ts`).
- `cmd /c start` na Windowsie zgłasza nieudane otwarcie kodem wyjścia, a nie zdarzeniem `error`, na którym stoi dziś `openInBrowser`.
- Wiersz *Defect introduced by* dotyczy punktu 4: D-549 obowiązywało, gdy PR 233 dodał `wearOf`. Pozostałe punkty nie są usterkami w tym sensie: ciche otwieranie przeglądarki było zamierzone, a dowiązań żadne zadanie nie przewidziało.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Cytaty z `foundations/decisions.md` na `task/testy-po-przegladzie`, d27c990fa.

- D-77 — How are tests selected and limited as a whole? — zmienia ją to zadanie (pytanie 3)
  > `npm test` without arguments runs the full gate; `npm test -- <test file>` accepts exactly one test file and runs only it, building the game first for Node but not for Python, without other tests, the foundation check or the check of the instruction files. A focused run with no executed test or a file that is not a test fails, and only the full gate suffices before a request. There is no configuration file limiting the whole run; a whole-run limit is reconsidered on a concrete problem with diagnosis time or a hanging run, while new or changed tests still bound their own waiting.
  - Zmiana: człon „and only the full gate suffices before a request” brzmi „and only the full gate suffices before a merge, and its run on GitHub Actions (D-413) is that gate, so no full run on the computer the change is made on is required”. Przykłady w *Verification*, „the full gate run before a request” i „as the full gate before a request”, idą za nim. Reszta zostaje.
- D-413 — How does CI check a pull request into `main`?
  > On every pull request into `main`, GitHub Actions runs the one command of tests on Linux machines, divided between them as D-950 gives, and gives its result in a job named `tests`, a name that stays as it is, and no other checking command stands beside it. The workflow starts on the event `pull_request`, never on `pull_request_target`, and its token only reads and it holds no secret. No text of the request stands in a command, and no step or job lets a failing run pass.
  - Zdanie z jej *Rationale*, do którego D-77 ma się dostosować: „GitHub on Linux is the final check: a full run on Windows is not required and may be absent for many changes”.
- D-549 — Where does the name of an element that left the game's data stay? — dostaje zdanie z pytania 4
  > An identifier of an action, a condition, a connective, a place of the gear, an item, a character skill, a branch, a map, a creature or an archetype that leaves the game's data leaves an entry in `src/browser/sim/data/former-names.ts`, in the table of its catalogue, which says either that it was removed, with its former name as the player read it — for an action or a condition its label alone — or which identifier took its place. The reader of D-206 takes an element with such a successor as that successor, following entry after entry to today's data or to a removal, names a removed one by its former name, and names one with no entry by its identifier. A successor of a condition may name a direction beside the identifier that took its place, and the reader then takes the element as that condition in that direction.
- D-206 — What happens to a saved game state of another version?
  > A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one. A saved game state of an older version, from 24 up, is carried into the game in parts, for every player: a reader of its own, beside the load, puts what it understands into a new game, passes over the rest and names to the player what was lost (D-96). The game discards a saved game state of any other version, or one whose version or whose game cannot be read, loading none of it as a game, and starts the player anew; the server keeps the document that a save of a higher version replaces as the previous save (D-399), which an account with the previous-save privilege can restore (D-544).
  >
  > The version rises with every change of the shape, and also with a change that leaves the shape as it is but after which an older document describes a game the rules no longer make, in which something new would never come to the player.
- D-213 — Which file is the exemplar for saved-game code?
  > A document of the current version that the load refuses goes, unless D-206 discards it whole, to the reader of D-206, which puts what it understands into a new game and names what was lost, and the page writes one line to the console with the fact, the version and the kind of the refusal and nothing of the document. The load stays as strict as above and is the last gate of every game the reader makes: a refusal there is an error of the reader's code, not of the document. The load calls nothing of the reader, and the reader checks single values with the checks of the load and holds no copy of them.
- D-950 — How is the run of the tests of a pull request divided between the machines of GitHub Actions?
  > GitHub Actions runs the one command of tests on a pull request (D-413) on several standard machines at the same time, at most 4 for one request, each running one part of `npm test` (D-77). The job `tests` runs after the parts and passes only where every part ran and passed: it fails where a part failed, was skipped or was canceled, and is itself never skipped.
- D-537 — Which file is the exemplar for the Node.js scripts of `scripts/`?
  > The exemplar for kind `node-script` is `scripts/measure-passwords.mjs`, and its kind guidelines are read before adding or changing a file of that kind. A file of the kind is each `.mjs` file directly in `scripts/`, whether a command run from the console or a module that only offers functions, and whatever it builds, deploys or starts.
- D-479 — Which character skill do the making and the use of an item grow?
  > The making and the use of an item grow the character skill of its kind — food „Jedzenie”, healing „Opatrywanie małych ran”, fuel „Wytwarzanie ogniska” and the use of a weapon „Walka bronią jednoręczną” — and the making of weapons, of tools and of clothing grows three character skills, one for each of these kinds, which stand among the predispositions of the craftsman and not of the mage. The making of the rope, the making of the item that raises the backpack's height (D-64) and the repair of a weapon with a rope grow one of those three skills, as the game's data give, while the mage's spell „Odnów” stays a spell of the mage (D-145).
  >
  > The cooking of a dish is apart from that: each finished „Ugotuj” or „Ugotuj w garnku” grows „Gotowanie” (D-1026), whatever the number of portions, and not „Jedzenie”. „Gotowanie” stands among the predispositions of the cook alone and not among those of the mage or the craftsman, while eating a dish grows „Jedzenie”, as eating anything does.
- D-27 — Where do the game's icons come from?
  > The icon of a thing, a creature, an archetype, a building or an action is the product's own coloured drawing in pixels on a grid of 16 × 16, which a human chose. The magnifying glass, the padlock and the bust of the interface are single-colour signs from game-icons.net.

## Settlements to record

Candidates: 5 shown, 5 accepted — 2026-12-29

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Przed scaleniem wystarcza tylko pełna bramka, a jest nią przebieg na GitHubie; pełnego przebiegu na komputerze, na którym powstaje zmiana, nikt nie wymaga. | sentence of D-77 | pytanie 3 | Czy puszczać pełne testy lokalnie przed każdą prośbą. |
| 2 | Gdy dwie nazwy w starym zapisie prowadzą do jednej broni liczącej ciosy, zostaje zużycie spod dzisiejszej nazwy, jak przy umiejętnościach. | sentence of D-549 | pytanie 4 | Czy zużycia sumować, czy brać większe. |
| 3 | Polecenie, które serwuje stronę, mówi na wyjściu błędów, że przeglądarka się nie otworzyła, i serwuje dalej. | data or code: `scripts/kitchen-sink.mjs`, `scripts/drawings.mjs` | pytanie 5 | Czy polecenie ma się wtedy skończyć błędem. |
| 4 | Pełne przejście pól zapisu robi się raz, dla bieżącej wersji, a nowa wersja dokłada tylko to, co trzeba sprawdzić w niej samej. | guidelines: testing | pytanie 1 | Czy następna wersja zapisu znów kopiuje pełny test pól. |
| 5 | Test reguł skryptów sam bierze każde polecenie z `scripts/`, więc nowe polecenie bez strażnika dowiązań nie przechodzi testów. | guidelines: coding | pytanie 7 | Czy nowe polecenie dopisywać do ręcznej listy. |

## Out of scope

- Pad narzędzia balansu na Windowsie z kodem 3221225477.
