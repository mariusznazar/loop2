# Coding guidelines — database-access

- **Discipline:** coding
- **Applies to:** account-server

## When to read

Przed dodaniem lub zmianą pliku dostępu do bazy danych w części account-server.
Czytaj również ogólne wytyczne kodowania.

## Files of this kind

| File | Status | Decision |
|---|---|---|
| `src/server/database.ts` | exemplar | D-114 |
| `src/server/saved-game-access.ts` | copy | — |

## Rules

### Otwarcie schematu bez utraty danych

- **Decision:** D-112 · D-436
- **Invariant:** account-database-schema
- **Good:** Ponowne otwarcie zachowuje konta, sesje i zapisane stany gry, baza w starszej znanej wersji przechodzi na bieżącą w jednej transakcji, a błąd inicjalizacji albo kroku przejścia wycofuje całą transakcję.
- **Bad:** Start resetuje istniejącą bazę, pozostawia część utworzonych tabel po błędzie albo zmienia krok przejścia, który trafił już na serwer testowy.

Sprawdź wersję w transakcji inicjalizacji; odmów otwarcia nieobsługiwanej wersji.
Wersję czytaj też raz wcześniej, przed zmianą trybu dziennika, żeby nieznany
nowszy schemat był odrzucony, zanim plik się zmieni. Każde polecenie, które
operator uruchamia na serwerze i które zmienia albo kopiuje bazę kont, otwiera
ją opcją `existingOnly`, więc nową bazę zakłada tylko serwer; z nazwy wyłączone
są, jak w decyzji, polecenie procedury odtwarzania, które tylko czyta adresy
kont, i sprawdzenie bazy przy budowaniu obrazu (`src/server/account-database-check.ts`).
Schemat to uporządkowana lista kroków, po jednym na wersję: nowa baza przechodzi
wszystkie, istniejąca — kroki po swojej wersji, w tej samej transakcji, która na
końcu zapisuje bieżącą wersję. Nowa wersja schematu dokłada jeden krok na końcu
listy; kroku, który trafił już na serwer testowy, nie zmieniaj, bo istnieją bazy
w jego wersji. Krok zachowuje każdy wiersz kont, sesji i zapisanych stanów gry i każdą jego
wartość.
Sprawdzaj przejście na bazie poprzedniej wersji zapisanej w teście jej własnym
schematem, nie kodem produktu, a odmowę i wycofanie — na rzeczywistych plikach
SQLite. Kontrola tej warstwy nie dowodzi startu aplikacji ani trwałości wolumenu
kontenera.

## Examples

### Własność połączenia

`AccountDatabase` zamyka połączenie po błędzie otwarcia i przy `close`.
Przekazany zegar pozwala sprawdzić wygaśnięcie bez oczekiwania na rzeczywisty czas.
Przygotowane zapytania wiążą wartości kont i sesji jako parametry.
Sprzątanie wykonuje ograniczoną porcję pracy; jego zegar nie utrzymuje procesu
przy życiu, a zamknięcie usuwa go. Obsługa HTTP nie przejmuje transakcji.
Polecenie blokady konta otwiera własne `AccountDatabase` obok serwera, wykonuje
jedną operację i je zamyka; samo nie trzyma żadnego SQL.

### Zapis gry w osobnym pliku

`src/server/saved-game-access.ts` trzyma odczyt i zapis stanu gry i poprzedniego
zapisu jako klasę bazową `AccountDatabase`. Połączenie, schemat obu tabel
i transakcja zostają w `src/server/database.ts`, który daje je klasie bazowej,
więc kto woła bazę, woła dalej `AccountDatabase`.

### Stan konta w instrukcji zapisu

Zapis sesji czyta stan blokady konta w tej samej instrukcji, która wstawia
rekord, a razem z nim skrót hasła, który sesja nazywa, gdy go podano, więc
blokada ani reset hasła zatwierdzone przez inne połączenie nie wejdą między
sprawdzenie a zapis (D-435).

## Where in code

- `src/server/`
- `src/server/database.ts`
- `src/server/saved-game-access.ts`
- `tests/account-storage.test.mjs`
