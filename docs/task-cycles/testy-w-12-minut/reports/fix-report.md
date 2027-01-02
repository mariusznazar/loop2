# Raport poprawki po przeglądzie całej zmiany

## Status

`done`. Wszystkie cztery uwagi Minor są poprawione, żadnej nie podważam. Końcowy commit: `50e557e2b`.

| Commit | Co |
|---|---|
| `a42c6e63e` | uwaga 1 |
| `ab3237362` | uwagi 2 i 4 |
| `50e557e2b` | uwaga 3 |

| Plik | + | - |
|---|---|---|
| `guidelines/testing.md` | 3 | 2 |
| `scripts/build.mjs` | 7 | 1 |
| `tests/invariants/test_application_build_drawings.py` | 21 | 6 |
| `tests/quality/test_gate_parts.py` | 38 | 0 |
| `tests/sim/carried-fields-fixture.mjs` | 11 | 5 |

## Uwagi

1. **Błąd czytnika dla całego dokumentu: poprawione.** Wersja, która rzuca błędem dla całego dokumentu, gdy wersja 50 go czyta, jest od razu uznana za znalezioną i nazwana. Na zepsuciu recenzenta (`whole-throws-54`) nowy test podaje teraz `version 54 against version 50` i te same 183 pola co stary. Gdy błędem rzuca sama wersja 50, test nadal pada z tym błędem.
2. **Nieobsłużony błąd budowy gry: poprawione.** `scripts/build.mjs` łapie go, wypisuje i kończy się kodem 1, tak jak strona rysunków.
3. **Wytyczna o ważeniu części: poprawione.** `guidelines/testing.md` każe teraz liczyć z najwolniejszych przebiegów każdej części, nie ze średnich, i mówi o różnicy prawie dwukrotnej.
4. **Brak testów: poprawione.**
   - `test_a_failed_build_of_the_game_or_of_the_page_ends_the_same_way`: budowa gry bez `index.html` i strona rysunków ze złym obrazem kończą się kodem 1, choć `process.exit` i nieobsłużony błąd nigdy nie kończą tu procesu.
   - `test_a_part_runs_a_node_test_file_on_every_processor`: tyle plików testów Node, ile procesorów, musi działać w części jednocześnie.

## Dowód dla tabeli zepsuć

**Co znaczyło `same False`.** To były dwie osobne kolumny. `same` znaczyło, że zbiory nazw pól ze starego i z nowego testu są równe. `False` znaczyło, że wyjście starego testu nie jest ucięte („… more items”). Skrypt porównywał więc nazwy, a nie tylko ich liczbę, ale wydruk tego nie mówił. Błąd był mój: nie zachowałem skryptu ani wyjść testów.

**Nowy dowód.** Puściłem od nowa stary i nowy test na wszystkich zepsuciach, nowy już z poprawką uwagi 1. Dla każdego wiersza wersja i nazwy pól są równe. W ostatnim wierszu lista `actual` starego testu jest ucięta, ale jego różnica wypisuje wszystkie 183 nazwy, więc porównanie jest pełne.

W `reports/` stoją:

- `planted-breaks.py`: zepsucia i uruchomienie,
- `planted-breaks-output/`: 20 pełnych wyjść testów,
- `planted-breaks-compare.py`: porównanie,
- `planted-breaks-compared.txt`: jego wynik, z nazwami pól poza wierszem 10.

**Wpływ poprawki na tabelę.** Wszystkie dziewięć wierszy stoi. Poprawka zmienia drogę testu tylko wtedy, gdy czytnik rzuca błędem dla całego dokumentu, a tego żadne z nich nie robi. Doszedł wiersz dziesiąty.

## Do opisu prośby

### Celowe zepsucia czytnika (zastępuje tabelę z `author-report.md`)

Przy każdym zepsuciu padły oba testy i nazwały te same pola i tę samą wersję. Wszystkie czasy pochodzą z jednej serii na tym komputerze i różnią się od poprzednich, bo był mniej obciążony.

| Zepsucie | Nazwana wersja | Nazwane pola (`game.journey.…`) | Stary test | Nowy test |
|---|---|---|---|---|
| `farthest` gubione od wersji 53 w górę | 53 | `farthest` | pada, 88 s | pada, 10 s |
| `practice` gubione tylko w wersji 53 | 53 | `practice`, `practice.*` | pada, 73 s | pada, 8 s |
| `copy` gubione tylko w bieżącej wersji 57 | 57 | `copy` i 39 pól pod nim | pada, 196 s | pada, 9 s |
| brak `backpackPieces`: czytnik rzuca błędem tylko w wersji 54 | 54 | `character`, `character.backpackPieces` | pada, 102 s | pada, 7 s |
| `farthest` czytane inaczej tylko wtedy, gdy go brakuje, wersja 52 | 52 | `farthest` | pada, 57 s | pada, 9 s |
| inny wynik, gdy brakuje jednej umiejętności w `practice`, wersja 55 | 55 | `practice`, `practice.*` | pada, 146 s | pada, 9 s |
| brak `deathSettlement` zmienia wynik tylko w dokumencie ze śmiercią, wersja 56 | 56 | `deathSettlement` | pada, 455 s | pada, 33 s |
| brak nazwy dopiero w drugiej funkcji kopii programu, wersja 51 | 51 | `copy.functions.*.name` | pada, 254 s | pada, 24 s |
| tylko wersja 53 zagląda do `seed` | 53 | `seed` | pada, 95 s | pada, 9 s |
| czytnik rzuca błędem dla każdej podróży tylko w wersji 54 | 54 | wszystkie 183 pola podróży, które nazwał stary test | pada, 119 s | pada, 9 s |

### Liczba testów

Doszły dwa testy Pythona: `tests/invariants` ma ich teraz 219, a `tests/quality` 133. Razem z poprzednimi daje to sześć nowych testów i żadnego ubytku. Liczby 219 i 133 to poprzedni wynik z GitHuba plus jeden; potwierdzi je przebieg odbiorczy.

## Sprawdzenia

| Polecenie | Wynik |
|---|---|
| `node --test --test-concurrency=2 tests/sim/carried-version-groups.test.mjs` | 6 z 6, test podróży 50 s |
| `python -B scripts/test.py tests/invariants/test_application_build_drawings.py` | OK, 16 testów |
| nowy test budowy na `scripts/build.mjs` z `f4f7dc1fb` | padł: „did not end within 120 s” |
| nowy test budowy na `scripts/drawings.mjs` z commita bazowego | padł: „did not end within 120 s” |
| `python -B scripts/test.py tests/quality/test_gate_parts.py` | 0, 9 testów |
| ten sam plik bez opcji `--test-concurrency` w `scripts/test.py` | 1, padł tylko nowy test: „the others did not begin” |
| `node scripts/build.mjs` | 0 |
| `foundation_check.py` i `check_instructions.py` | 0 błędów w obu |
| ESLint, Prettier i Ruff na zmienionych plikach | 0 |

**Nie puszczone:** pełny przebieg na GitHubie; dwa przebiegi odbiorcze zamawia orkiestrator. Żadne polecenie nie trwało ponad 15 minut, poza całą serią 20 uruchomień zepsuć w tle.

**Próba własnej pracy:** najbardziej zagrożone było „oba testy nazywają to samo”, bo zmieniłem drogę testu po zrobieniu tabeli. Dlatego powtórzyłem wszystkie wiersze, nie tylko nowy. Wynik: równe w każdym.

## Kopie robocze

Usunięte: drzewa `.runs/author/tree-a` i `.runs/author/tree-b` (commit bazowy) oraz cały `.runs/author/`. Zepsucia istniały tylko w tych drzewach. Stare wersje `scripts/build.mjs`, `scripts/drawings.mjs` i `scripts/test.py` stały na chwilę w drzewie zadania i są przywrócone.

**Other places that state what changed:** szukałem „o połowę” w `guidelines/`, `foundations/`, `scripts/`, `README.md` i `AGENTS.md`. Jedyne miejsce o maszynach GitHuba to poprawiony wiersz `guidelines/testing.md`.

**Defects left uncorrected:** none

**Unread material:** none

**Searches not found or unclear:** none

## Wybory

- Test liczby procesów sprawdza zachowanie, a nie tekst polecenia. Koszt: na komputerze z 20 procesorami startuje na chwilę 20 małych procesów.
- Nieudana budowa gry zostawia `dist/` tak jak dotąd, gdy błąd jest nieoczekiwany. Uwaga dotyczyła tylko kończenia procesu.
