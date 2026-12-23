# Coding guidelines — node-script

- **Discipline:** coding
- **Applies to:** build-tools

## When to read

Przed dodaniem lub zmianą pliku `.mjs` leżącego wprost w `scripts/`, czy to
polecenie uruchamiane z konsoli, czy moduł, który tylko udostępnia funkcje,
i cokolwiek buduje, wdraża albo uruchamia. Skrypty w Pythonie mają rodzaj
`python-script`, a pliki `.mjs` z innych katalogów do tego rodzaju nie należą.
Czytaj również ogólne wytyczne kodowania.

## Files of this kind

| File                             | Status      | Decision | Polecenie czy moduł |
| -------------------------------- | ----------- | -------- | ------------------- |
| `scripts/measure-passwords.mjs`  | exemplar    | D-537    | polecenie           |
| `scripts/build.mjs`              | do not copy | —        | polecenie           |
| `scripts/kitchen-sink.mjs`       | do not copy | —        | polecenie           |
| `scripts/local-start.mjs`        | do not copy | —        | polecenie           |
| `scripts/craftsman-sprites.mjs`  | copy        | —        | polecenie           |
| `scripts/craftsman-variants.mjs` | copy        | —        | polecenie           |
| `scripts/drawing-variants.mjs`   | copy        | —        | moduł               |
| `scripts/drawings.mjs`           | copy        | —        | polecenie           |
| `scripts/forest-scene.mjs`       | copy        | —        | polecenie           |
| `scripts/mage-materials.mjs`     | copy        | —        | moduł               |
| `scripts/mage-sprites.mjs`       | copy        | —        | polecenie           |
| `scripts/restore-trial.mjs`      | copy        | —        | polecenie           |
| `scripts/png-check.mjs`          | copy        | —        | moduł               |
| `scripts/static-files.mjs`       | copy        | —        | moduł               |
| `scripts/test-node-file.mjs`     | do not copy | —        | polecenie           |

Nowy plik rodzaju dopisz do tabeli w zmianie, która go dodaje. Nowy moduł dopisz
też do listy `MODULES` w `tests/invariants/test_node_script_rules.py`; każdy
plik spoza tej listy test sprawdza jak polecenie.

Test obu reguł niżej jest oczekiwaną porażką, dopóki pliki „do not copy” je
łamią (niezmiennik jest oznaczony jako naruszony), więc nie zatrzyma nowego ani
poprawianego pliku, który je łamie: porównuje go z regułami przegląd zmiany.

## Rules

### Import niczego nie robi

- **Decision:** D-537
- **Invariant:** node-script-rules
- **Good:** Praca stoi w funkcjach, a rusza tylko w bloku, który sprawdza, że plik uruchomiono wprost.
- **Bad:** Plik na wierzchu buduje, kasuje, zakłada pliki albo coś uruchamia, więc dzieje się to przy imporcie.

Zaimportowany plik kończy się kodem 0, bez słowa na wyjściu, w ciągu 60 sekund
i nie zmienia żadnego pliku kopii, w której go importowano. Kopia nie ma
`node_modules` ani zbudowanej gry, więc statyczny import pakietu albo
zbudowanego modułu też łamie regułę. Test widzi tylko to, co widać z zewnątrz —
kod wyjścia, wyjście, zmiany kopii i czas — więc procesu uruchomionego w tle
przy imporcie, który nic w kopii nie zmienia, nie złapie.

### Odmowa nieznanego argumentu

- **Decision:** D-537
- **Invariant:** node-script-rules
- **Good:** Polecenie pisze powód i linię zaczynającą się od `usage:` na wyjście błędów i kończy się kodem 2.
- **Bad:** Plik sprawdza `process.argv.includes(...)` i pomija każdy inny argument.

Plik uruchomiony wprost z nieznanym argumentem: polecenie kończy się kodem 2
i linią zaczynającą się od `usage:` na wyjściu błędów, moduł kodem 0 bez słowa,
i w obu przypadkach kopia zostaje bez zmian.

## Examples

### Rama wzorca

`scripts/measure-passwords.mjs` mówi na początku, co robi i jak się je wywołuje.
Argumenty czyta jedna wyeksportowana funkcja, `parseArguments`, która odrzuca
błędem `UsageError` argument nieznany, podany dwa razy i brakujący. Praca rusza
tylko przy uruchomieniu wprost, więc test importuje funkcje pliku. Odmowa pisze
powód i linię `usage:` na wyjście błędów i kończy się kodem 2, a wynik pracy to
kod 0 albo 1. Plik bierze tylko moduły wbudowane Node.js.

### Kod, który pliki rodzaju powtarzają celowo

Strażnik uruchomienia wprost, klasa `UsageError`, pętla po parach nazwa
i wartość z trzema odmowami oraz wypisanie powodu z linią `usage:` stoją
w każdym poleceniu osobno: rama ma być widoczna w pliku, który się czyta,
a import wspólnego modułu niczego by w niej nie skrócił na tyle, żeby to
opłacić. Tak samo w poleceniu bez argumentów stoją osobno funkcja
`readArguments`, która odrzuca każdy argument, i blok na końcu pliku, który
odmowę zamienia w kod 2, a błąd pracy w kod 1.

### Argument, który może być sekretem

`parseArguments` w `scripts/restore-trial.mjs` nie powtarza w odmowie
nieznanego argumentu, bo mógłby nim być hasło podane przez pomyłkę. Tak rób
w skrypcie, który może dostać sekret.

### Strażnik a dowiązanie symboliczne

Strażnik porównuje `import.meta.url` z `process.argv[1]`, więc start przez
dowiązanie symboliczne może go ominąć. Tego nie sprawdzono.

## Where in code

- `scripts/`
- `scripts/measure-passwords.mjs`
- `tests/invariants/test_node_script_rules.py`
- `tests/invariants/script_rules_support.py`
