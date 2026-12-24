# Coding guidelines — python-script

- **Discipline:** coding
- **Applies to:** build-tools

## When to read

Przed dodaniem lub zmianą skryptu w Pythonie w `scripts/`, czy to polecenie
uruchamiane z konsoli, czy moduł, który tylko udostępnia funkcje. Pliki `.mjs`
mają rodzaj `node-script`, a skrypty w Pythonie z innych katalogów do tego
rodzaju nie należą. Czytaj również ogólne wytyczne kodowania.

## Files of this kind

| File                            | Status      | Decision | Polecenie czy moduł |
| ------------------------------- | ----------- | -------- | ------------------- |
| `scripts/test.py`               | exemplar    | D-538    | polecenie           |
| `scripts/audit_dependencies.py` | do not copy | —        | polecenie           |
| `scripts/docker_gate.py`        | copy        | —        | moduł               |

Nowy plik rodzaju dopisz do tabeli w zmianie, która go dodaje. Nowy moduł dopisz
też do listy `MODULES` w `tests/invariants/test_python_script_rules.py`; każdy
plik spoza tej listy test sprawdza jak polecenie.

Test obu reguł niżej jest oczekiwaną porażką, dopóki plik „do not copy” je
łamie (niezmiennik jest oznaczony jako naruszony), więc nie zatrzyma nowego ani
poprawianego pliku, który je łamie: porównuje go z regułami przegląd zmiany.

## Rules

### Import niczego nie robi

- **Decision:** D-538
- **Invariant:** python-script-rules
- **Good:** Praca stoi w funkcjach, a rusza tylko pod `if __name__ == "__main__"`.
- **Bad:** Plik na wierzchu coś uruchamia, zapisuje albo wypisuje, więc dzieje się to przy imporcie.

Zaimportowany plik kończy się kodem 0, bez słowa na wyjściu, w ciągu 60 sekund
i nie zmienia żadnego pliku kopii, w której go importowano. Python biegnie
z `-B`, jak w bramce, więc kopia nie dostaje `__pycache__`. Test widzi tylko to,
co widać z zewnątrz — kod wyjścia, wyjście, zmiany kopii i czas — więc procesu
uruchomionego w tle przy imporcie, który nic w kopii nie zmienia, nie złapie.

### Odmowa nieznanego argumentu

- **Decision:** D-538
- **Invariant:** python-script-rules
- **Good:** Polecenie pisze na wyjście błędów zdanie o tym, co jest źle, i kończy się kodem 2.
- **Bad:** Polecenie nie czyta argumentów i przy dowolnym z nich robi swoją pracę.

Plik uruchomiony wprost z nieznanym argumentem: polecenie kończy się kodem 2
i komunikatem na wyjściu błędów, moduł kodem 0 bez słowa, i w obu przypadkach
kopia zostaje bez zmian. Linii `usage:` rodzaj w Pythonie nie wymaga.

## Examples

### Rama wzorca

`scripts/test.py` mówi na początku, co robi. `main(arguments)` dostaje argumenty
jako listę i oddaje kod wyjścia; odmawia złej liczby argumentów, nieznanej
części pełnego przebiegu, pliku, którego nie ma, pliku innego niż test i
zmiennej środowiska, która nie jest liczbą procesów (D-951), każdej odmowie
dając jedno zdanie na wyjściu błędów i kod 2. Przy wyniku pracy kod to 0 albo 1.
Praca rusza tylko pod `if __name__ == "__main__"`, które kończy proces tym
kodem.

### Kod, który pliki rodzaju powtarzają celowo

Blok `if __name__ == "__main__"` kończący się `sys.exit` z kodem stoi w każdym
poleceniu.

## Where in code

- `scripts/`
- `scripts/test.py`
- `tests/invariants/test_python_script_rules.py`
- `tests/invariants/script_rules_support.py`
