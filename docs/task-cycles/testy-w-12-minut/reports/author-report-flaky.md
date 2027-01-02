# Raport autora: losowa porażka testu powiadomienia o kopii zapasowej

## Status

`done`. Przyczyna jest potwierdzona próbą, więc wpisu w `tests/flaky-tests.md` nie ma (D-432). Nowego commita też nie ma, końcowy to nadal `f4f7dc1fb`. Skryptu wdrożenia nie zmieniałem. Ten raport zastępuje w `author-report.md` punkt 1 sekcji „Znaleziska poza zakresem”, gdzie przyczyna stoi jako nieodtworzona.

## Porażka

Przebieg 53220520126, część 1: `tests/invariants/test_account_save_backup_failure_notice.py`, `test_each_failed_end_calls_pusher_once_with_the_one_fixed_notice [signal_the_script_has_no_trap_for]`. Ostatnia linia logu kopii to błąd atrapy `age` zamiast `end: failed (exit 1)`.

## Przyczyna

`deploy/loop2-backup` przesyła bazę z `docker` do `age`, a atrapa `docker` wysyła skryptowi sygnał VTALRM, na który skrypt nie ma własnej obsługi. Skrypt nie czeka wtedy na `age`: usuwa katalog roboczy, wysyła powiadomienie i zapisuje `end: failed (exit 1)`. Jeśli `age` zapisuje swój plik dopiero po tym, katalogu już nie ma, a jego błąd trafia do logu za ostatnią linią. Przy sygnale z obsługą, na przykład TERM, skrypt czeka na koniec przesyłania i kolejność jest zawsze dobra.

## Co pokazała próba

Próba (`backup-log-probe.py`) używa fixture i asercji samego testu oraz niezmienionego `deploy/loop2-backup`. Zmienia najwyżej chwilę, w której atrapa `age` zapisuje plik. Linux w kontenerze (`node:24`, bash 5.2.15, 4 procesory), jeśli nie podano inaczej.

| Co wstawiono | Sygnał | Warunki | Porażki |
|---|---|---|---|
| nic | VTALRM | 24 pętle obciążające procesory | **11 na 1500** |
| nic | TERM | to samo obciążenie | 0 na 300 |
| nic | VTALRM | bez obciążenia, 12 naraz | 0 na 1500 |
| nic | TERM | bez obciążenia, 12 naraz | 0 na 300 |
| `age` czeka 0,01 s | VTALRM | 4 naraz | **100 na 100**, powtórzone 20 na 20 |
| `age` czeka 0,01 s | TERM | 4 naraz | 0 na 100 |
| `age` czeka 0,02 s | VTALRM | 4 naraz | 15 na 100 |
| `age` czeka 0,03, 0,04 i 0,06 s | VTALRM | 4 naraz | 0 na 300 |
| `age` czeka 1 s | VTALRM | po kolei | 0 na 5 |
| `age` czeka 1 s | TERM | po kolei | 0 na 10 |
| `age` czeka na linię `end:`, log czytany sekundę później | VTALRM | po kolei | **5 na 5**, tak samo 5 na 5 na Windows |

Przy dłuższym czekaniu test przechodzi, bo czyta log, zanim `age` dopisze błąd. To wyjaśnia, czemu porażka jest rzadka.

Log z porażki **bez żadnej wstawki** ma tę samą treść i kolejność linii co na GitHubie, i ten sam kod wyjścia -26. Różnią się losowe nazwy katalogów i numer linii atrapy: 36 zamiast 35, bo próba zawsze dopisuje do atrapy jedną linię, tu pustą:

```text
2026-10-31T02:17:00Z loop2-backup: start
2026-10-31T02:17:00Z loop2-backup: notice: pusher exit 0
2026-10-31T02:17:00Z loop2-backup: end: failed (exit 1)
/tmp/loop2-backup-test-jok5rcvj/stubs/age: line 36: /tmp/loop2-backup-test-jok5rcvj/tmp/loop2-backup.GbvKafSE/backup.sqlite.age: No such file or directory
```

## Do opisu prośby

Test może dalej czasem padać, także w przebiegach odbiorczych, bo przyczyna leży w skrypcie wdrożenia, którego ta zmiana nie rusza. Powiadomienie o nieudanej kopii wychodzi mimo to raz i poprawnie; błędna jest tylko kolejność linii w logu. Propozycja na osobne zadanie: skrypt przed usunięciem katalogu i ostatnią linią logu zatrzymuje `age` i `docker` albo na nie czeka. Ta sama droga dotyczy sygnału bez obsługi podczas wysyłania kopii, czego nie próbowałem.

Stary wpis w rejestrze o tym samym pliku, `test_a_signal_with_a_trap_is_named_by_its_exit_code_in_the_log_too [INT]`, opisuje inną porażkę (`0 != 130`, brak wpisu atrapy `docker`). Ta przyczyna jej nie wyjaśnia, więc wpis zostaje.

## Sprawdzenia

| Polecenie | Wynik |
|---|---|
| `python -B scripts/test.py tests/invariants/test_account_save_backup_failure_notice.py` | 0, 8 testów |
| `python -B backup-log-probe.py <katalog repozytorium> <wstawka> <sygnał> <liczba> [<naraz>]` | 0 w każdym przebiegu; próba liczy porażki i nie kończy się przez nie błędem |

Obciążenie w pierwszych dwóch wierszach tabeli to 24 pętle powłoki uruchamiające `/bin/true`, a próba szła po 8 naraz. Innych sprawdzeń nie powtarzałem, bo żaden śledzony plik się nie zmienił.

**Przejście po produkcie:** nie dotyczy, bo zachowanie się nie zmieniło.

## Kopie robocze

- `.runs/author/`, ze skryptem próby: usunięty. Skrypt został w `reports/backup-log-probe.py`.
- Kontener `loop2-author-backup`, z kopią `tests/` i `deploy/` w środku: usunięty. Docker Desktop, który sam uruchomiłem, jest zatrzymany.

**Other places that state what changed:** none

**Unread material:** none

**Searches not found or unclear:** none
