# Raport autora: testy na GitHubie znów w ok. 12 minut

## Status

`done with concerns`. Końcowy commit: `f4f7dc1fb`.

Zastrzeżenia:

1. Jeden z dwóch przebiegów na końcowym kodzie padł na losowym teście spoza zadania (sekcja „Znaleziska poza zakresem”, punkt 1). Ten test może paść znowu w przebiegach odbiorczych.
2. Test z punktu 1 trwa na GitHubie 47–94 s, mediana ok. 62 s, czyli 7–13 s na porównywaną wersję (7 wersji). To więcej niż „najwyżej kilka sekund” na wolnej maszynie.
3. Maszyny GitHuba różnią się szybkością prawie dwukrotnie. Końcowy podział nie trafił jeszcze na tak wolną maszynę, jak ta z przebiegu 53218809273 (część 3: 774 s). Z tamtych czasów szacuję dla końcowego podziału najwyżej ok. 720–730 s na część przy limicie 750 s. To szacunek, nie pomiar.

## Commity i pliki

| Commit | Co |
|---|---|
| `8eb5970bd` | punkt 1: krótszy test podróży |
| `383ca30f8` | punkt 3: port lokalnego startu, dwa testy, `guidelines/testing.md` |
| `5dc5789a3` | punkt 4: polecenie testu niezmiennika, które nie skończy się w limicie, podaje swoje żywe procesy i dotychczasowe wyjście |
| `a62cce98a` | punkt 4: usunięta przyczyna (`process.exit`) i test |
| `6570cf111`, `793e4ee3a`, `f4f7dc1fb` | punkt 2: udziały części i liczba procesów testów Node w części |

| Plik | + | - |
|---|---|---|
| `guidelines/testing.md` | 4 | 2 |
| `scripts/build.mjs` | 10 | 6 |
| `scripts/drawings.mjs` | 11 | 2 |
| `scripts/local-start.mjs` | 21 | 13 |
| `scripts/test.py` | 10 | 6 |
| `tests/invariants/loop2_invariant_support.py` | 32 | 2 |
| `tests/invariants/test_application_build_drawings.py` | 16 | 0 |
| `tests/invariants/test_local_start_access.py` | 77 | 14 |
| `tests/quality/test_invariant_support.py` | 19 | 0 |
| `tests/sim/carried-fields-fixture.mjs` | 131 | 38 |

W `src/`, `balance/`, `tests/balance/` i `tests/sim/reference-programs.mjs` nic się nie zmieniło. Nowej decyzji ani wpisu w rejestrze nie ma.

## Do opisu prośby

### 1. Czasy na GitHubie

Cała praca maszyny, w minutach i sekundach.

| Przebieg | Kod | 1 | 2 | 3 | 4 | Test z punktu 1 |
|---|---|---|---|---|---|---|
| 53205033993 | przed | 6:51 | 8:09 | 19:50 | 11:33 | 756 s |
| 53197093231 | przed | 8:49 | 10:04 | 14:04 | 8:25 | 521 s |
| 53181382501 | przed | 7:19 | 10:39 | 14:53 | 8:33 | 556 s |
| 53212744892 | `5dc5789a3`, stare udziały | 7:31 | 8:18 | 9:28 | 11:12 | 47 s |
| 53212796145 | `5dc5789a3`, stare udziały | 11:36 | 8:20 | 12:51 | 8:43 | 69 s |
| 53216209588 | `6570cf111` | 8:27 | 7:19 | 11:43 | 12:40 | 64 s |
| 53216223307 | `6570cf111` | 12:37 | 11:11 | 9:38 | 12:35 | 58 s |
| 53218797812 | `793e4ee3a` | 7:19 | 8:21 | 6:58 | 8:25 | 49 s |
| 53218809273 | `793e4ee3a` | 10:23 | 9:27 | 12:54 | 12:08 | 94 s |
| 53220520126 | `f4f7dc1fb`, końcowy | 10:31 (padła) | 8:57 | 7:56 | 10:12 | 59 s |
| 53220530482 | `f4f7dc1fb`, końcowy | 7:14 | 8:55 | 8:51 | 8:17 | 65 s |

Wszystkie przebiegi po zmianie przeszły, poza częścią 1 w 53220520126. Padł tam jeden test kopii zapasowej, który nie dotyczy tej zmiany.

**Co zajmuje czas testu z punktu 1.** Jest 5 dokumentów z podróżą i 334 pola, razem 1265 par dokument–pole. Każda z 7 wersji czyta dokument bez jednego miejsca każdego pola, a pojedyncze odczytanie trwa kilka milisekund. Test biegnie też obok trzech innych plików na czterech procesorach.

**Podział na części.** Po punkcie 1 część 3 przekroczyła 12 minut w jednym z dwóch przebiegów, więc udziały są przeliczone. Samo przesunięcie nie wystarczyło: trzy części wyszły ponad 12:30. Dlatego:

- testy Node w części biegną na wszystkich procesorach maszyny; Node sam zostawia jeden wolny, czyli czwartą część maszyny GitHuba,
- udziały są dobrane do najwolniejszych przebiegów każdej części.

Pełny przebieg bez `--part` na komputerze się nie zmienił.

### 2. Celowe zepsucia czytnika

Każde zepsucie było puszczone na starym i na nowym teście, na tym samym zbudowanym kodzie. W każdym wierszu padły oba i nazwały te same pola i tę samą wersję (porównał to skrypt, nie oko).

| Zepsucie | Nazwana wersja | Nazwane pola (`game.journey.…`) | Stary test | Nowy test |
|---|---|---|---|---|
| `farthest` gubione od wersji 53 w górę | 53 | `farthest` | pada, 247 s | pada, 30 s |
| `practice` gubione tylko w wersji 53 | 53 | `practice`, `practice.*` | pada, 233 s | pada, 17 s |
| `copy` gubione tylko w bieżącej wersji 57 | 57 | `copy` i 39 pól pod nim | pada, 578 s | pada, 26 s |
| brak `backpackPieces`: czytnik rzuca błędem tylko w wersji 54 | 54 | `character`, `character.backpackPieces` | pada, 322 s | pada, 22 s |
| `farthest` czytane inaczej tylko wtedy, gdy go brakuje, wersja 52 | 52 | `farthest` | pada, 104 s | pada, 17 s |
| inny wynik, gdy brakuje jednej umiejętności w `practice`, wersja 55 | 55 | `practice`, `practice.*` | pada, 383 s | pada, 22 s |
| brak `deathSettlement` zmienia wynik tylko w dokumencie ze śmiercią, wersja 56 | 56 | `deathSettlement` | pada, 1244 s | pada, 96 s |
| brak nazwy dopiero w drugiej funkcji kopii programu, wersja 51 | 51 | `copy.functions.*.name` | pada, 515 s | pada, 49 s |
| tylko wersja 53 zagląda do `seed` | 53 | `seed` | pada, 251 s | pada, 23 s |

Czasy są z tego komputera pod obciążeniem. Pierwszy wariant szóstego zepsucia („druga rzecz w plecaku”) odpadł: żaden dokument nie ma dwóch rzeczy w plecaku, więc zepsucie niczego nie zmieniało i nowy test słusznie przeszedł. Starego testu na nim nie dokończono.

**Czego nowy test może nie nazwać:** różnicy, która pokazuje się tylko przy braku dalszego, a nie pierwszego miejsca pola, i którą przykrywa brak innego pola wyjętego w tym samym czytaniu. Pierwsze miejsce każdego pola jest sprawdzane osobno, pozostałe wiele naraz.

### 3. Liczba testów

| | Przed (53205033993) | Po (53220530482) |
|---|---|---|
| Node | 10743 | 10743 |
| w przeglądarce | 72 | 72 |
| Python, `tests/invariants` | 215 | 218 |
| Python, `tests/quality` | 131 | 132 |
| Python, `tests/agent_workflow` | 102 | 102 |
| Python, `tests/deploy` | 254 | 254 |

Żaden test nie ubył. Doszły cztery: dwa o porcie lokalnego startu, jeden o budowie, która kończy się bez `process.exit`, i jeden o komunikacie polecenia, które przekroczyło limit. Pominiętych jest 5, jak przedtem.

### 4. Budowa ponad 300 s: przyczyna

**Przyczyna leżała w użyciu `process.exit` w naszej budowie, przez błąd Node.js 24.** Zatrzymana budowa wypisywała powód, usuwała `dist/` i wołała `process.exit(1)`. W Node.js 24 to wywołanie czasem nigdy nie wraca: główny wątek czeka na wątek silnika JavaScript, a ten czeka na sprzątanie pamięci przez główny wątek. Opisuje to zgłoszenie https://github.com/nodejs/node/issues/64274, a poprawka https://github.com/nodejs/node/pull/66171 weszła do głównej gałęzi Node.js.

Dowody:

- **Zapis z GitHuba** (53115361659, próba 2): plik trwał 378,5 s, czyli 300 s limitu i ok. 78 s na pozostałe 13 testów. Inne pliki miały zwykłe czasy, więc maszyna nie była wolna.
- **Zwykła budowa bez żadnych flag** (Linux w kontenerze, Node 24.22.1, 4 procesory): zawisła raz na 290 prób. Komunikat o odrzuceniu był już wypisany, a proces `node scripts/build.mjs` stał bezczynnie (`build-hang/hung-plain-build.txt`).
- **Stos zawieszonego procesu** (`build-hang/hung-node-stack.txt`): główny wątek stoi w `Environment::Exit` → `WorkerThreadsTaskRunner::Shutdown` → `uv_thread_join`, drugi w `CollectionBarrier::AwaitCollectionBackground`. Stos pochodzi z przebiegu z flagą `--stress-concurrent-allocation`, która tę sytuację wywołuje często. Stosu z zawieszenia bez flagi nie mam.
- **Przed i po, z tą flagą:** stara budowa zawisła 19 razy na 100, nowa 0 na 100. Strona rysunków: stara 5 na 40, nowa 0 na 40.

Poprawka: budowa i strona rysunków ustawiają kod wyjścia i kończą się same. Komunikaty, kody wyjścia i usuwanie `dist/` zostały. Nowy test podstawia `process.exit`, które nigdy nie wraca: stara budowa nie kończy się w limicie, nowa kończy się z kodem 1. Limit 300 s został, a wpis w rejestrze nie jest potrzebny, bo przyczyna jest znana.

Samego zawieszenia na GitHubie nie da się dziś zbadać. Wniosek, że to było to samo, opiera się na tym samym teście, tym samym miejscu i odtworzeniu w Linuksie.

### 5. Port lokalnego startu

Start trzyma port wybrany dla serwera gry do chwili tuż przed jego uruchomieniem, więc proxy nie może go dostać. Osobno: połączenie, które przyjęło własne proxy, nie liczy się już jako dowód, że serwer działa. Na kodzie sprzed poprawki padły oba nowe testy, a ich wynik powtarza objaw z GitHuba: `EADDRINUSE` i adres z tym samym portem (`ports-before.txt`).

## Sprawdzenia

| Polecenie | Wynik |
|---|---|
| `python -B scripts/test.py tests/invariants/test_local_start_access.py` | 0, 29 testów |
| dwa nowe testy portu na starym `scripts/local-start.mjs` | 1, padły oba |
| to samo bez samego trzymania portu | 1, padł tylko test o różnych portach |
| to samo bez samego pomijania połączeń proxy | 1, padł tylko test o braku adresu |
| `python -B scripts/test.py tests/invariants/test_application_build_drawings.py` | 0, 15 testów |
| nowy test budowy na starym `scripts/build.mjs` | 1, „did not end within 120 s” po wypisaniu powodu |
| `… tests/invariants/test_application_build_output.py` | 0, 9 testów |
| `… tests/invariants/test_node_script_rules.py` | 0, 4 testy |
| `… tests/invariants/test_sprite_file_content.py` | 0, 6 testów |
| `… tests/quality/test_gate_parts.py` (dwa razy, po każdej z dwóch ostatnich zmian `scripts/test.py`) | 0, 8 testów |
| test z punktu 1 na niezepsutym kodzie, lokalnie | 0, 86 s |
| `… tests/quality/test_invariant_support.py` | 0, 16 testów |
| `foundation_check.py` | 0 |
| `check_instructions.py` | 0, bez błędów i ostrzeżeń |
| ESLint, Prettier i Ruff na zmienionych plikach | 0 |
| pełny przebieg na GitHubie 53220530482, `f4f7dc1fb` | sukces |
| pełny przebieg na GitHubie 53220520126, `f4f7dc1fb` | porażka, jeden losowy test |

**Nie puszczone:**

- Dwa kolejne przebiegi odbiorcze na końcowym stanie zamawia orkiestrator.
- Liczby procesów testów Node w części nie pilnuje żaden test. Jej cofnięcie pokaże się tylko w czasie.
- Poprawki `scripts/drawings.mjs` nie pilnuje osobny test, tylko próba 40 uruchomień opisana wyżej.

**Polecenia ponad 15 minut:** jedno. Stary test na zepsuciu z dokumentem ze śmiercią trwał 1244 s, w jednym procesie. To nie jest stałe sprawdzenie. Długich pomiarów do zamówienia nie ma.

**Próba własnej pracy.** Najbardziej zagrożone było „żadna część nie trwa dłużej niż 12:30”. Sprawdziłem to przebiegami i dwa razy nie wyszło: na `6570cf111` trzy części miały 755–760 s, na `793e4ee3a` jedna 774 s. Po trzecim podziale najdłuższa część w dwóch przebiegach miała 631 s.

## Przejście po działającym produkcie

Zmiana dotyczy polecenia `npm run local`, więc przejście zrobiłem. Windows 11, `curl`, adresy na `127.0.0.1`.

| Przypadek | Czym | Wynik |
|---|---|---|
| start podaje adres, port serwera i strony są różne | `npm run local`, wyjście | dobrze: 56484 i 56485 |
| drugi start obok ma własne porty | drugie `npm run local` | dobrze: 56605 i 56606 |
| strona gry odpowiada pod podanym adresem | żądanie `GET /` | dobrze: 200 w obu |
| konto zakłada się przez proxy | `POST /api/accounts`, zmyślony adres | dobrze: 201 w obu |
| zatrzymanie kończy oba starty | `npm run local:stop` | dobrze: „Local starts stopped: 2”, oba z kodem 0 |
| obserwacja uboczna | wyjście obu startów | nic nieoczekiwanego |

Nie sprawdziłem ręcznie: gry w przeglądarce, bo ekran się nie zmienił; zajętego portu serwera, bo nie da się go wywołać na żądanie i trzymają to testy; Linuksa, bo tam te same testy przeszły na GitHubie.

## Znaleziska poza zakresem

1. **Losowa porażka testu kopii zapasowej** (53220520126, część 1): `tests/invariants/test_account_save_backup_failure_notice.py`, `test_each_failed_end_calls_pusher_once_with_the_one_fixed_notice [signal_the_script_has_no_trap_for]`.
   - Ostatnia linia logu to nie `end: failed (exit 1)`, tylko błąd atrapy `age`: „No such file or directory”, dopisany po niej.
   - Przyczyna odczytana z logu i z `deploy/loop2-backup`, nieodtworzona: przy sygnale bez własnej obsługi skrypt od razu usuwa katalog roboczy i kończy log, a `age` jeszcze działa i dopisuje swój błąd później.
   - Nie zmieniałem tego, bo to skrypt wdrożenia. Wpisu w rejestrze nie dodałem, bo rejestr jest dla porażek bez znanej przyczyny.
   - Propozycja: osobne zadanie, w którym skrypt czeka na swoje procesy przed ostatnią linią logu. Bez niego test będzie czasem padał. Jeśli orkiestrator uzna przyczynę za nieustaloną, D-432 każe dodać wpis w tej prośbie.
2. `scripts/kitchen-sink.mjs:47` woła `process.exit` po nieudanej kompilacji i może zawisnąć tak samo. To narzędzie deweloperskie, nie wydana gra. Podobne wywołania mają `scripts/cook-sprites.mjs`, `scripts/craftsman-sprites.mjs`, `scripts/mage-sprites.mjs`, `scripts/scene-stills.mjs`, `scripts/measure-passwords.mjs` i komendy w `src/server/`. Nic w nich nie zawisło.
3. Wpis w rejestrze o `test_a_start_on_its_way_up_is_not_taken_for_ended` też mówi o `EADDRINUSE`. Może mieć tę samą przyczynę co punkt 3, ale zapisy tego nie dowodzą, więc wpis został.
4. Uzasadnienie D-431 mówi, że połączenie przyjmuje serwer własnego procesu. Teraz pomijane jest połączenie proxy. Treść decyzji nadal obowiązuje, zadanie każe jej nie zmieniać.

## Wybory

| Wybór | Odrzucone | Koszt, jeśli źle |
|---|---|---|
| Test podróży wyjmuje jedno miejsce pola osobno, resztę wiele naraz | każde miejsce osobno, z wersją 50 policzoną raz: najwyżej niecałe 2 razy szybciej | wąska luka opisana pod tabelą zepsuć |
| Port trzyma start, aż serwer ma ruszyć | ponawianie losowania portu: nie chroni przed oddaniem go proxy | krótka chwila między zwolnieniem a zajęciem; ewentualną kolizję łapie drugie zabezpieczenie |
| Budowa kończy się kodem wyjścia | flaga silnika `--single-threaded`: spowalnia budowę i trzeba ją podawać w każdym poleceniu; czekanie na nowy Node | pozostawiony otwarty uchwyt opóźniłby koniec budowy |
| Testy Node w części na wszystkich procesorach | samo przesuwanie udziałów: na wolnych maszynach ok. 20 s zapasu | test czuły na czas może paść częściej; w 4 przebiegach żaden |
| Polecenie testu po limicie podaje procesy i wyjście | sama poprawka | 30 linii więcej w pliku pomocniczym |

Kodu do wspólnego miejsca nie przenosiłem i żaden plik nie przekroczył progu rozmiaru.

## Poza przydziałem

- D-425 (próg rozmiaru pliku), bo zmieniałem duży plik pomocniczy testów.
- `tests/invariants/loop2_invariant_support.py` i `tests/quality/test_invariant_support.py`, bo limit 300 s nie mówił, co zawisło.
- `deploy/loop2-backup`, `tests/flaky-tests.md` i test powiadomienia kopii, do odczytu losowej porażki.
- Skill `loop2-play`, do przejścia.
- Zgłoszenia Node.js, Go i TypeScript w sieci, do punktu 4. Żadnych danych projektu tam nie podałem.

## Kopie robocze

Wszystkie usunięte:

- drzewa `.runs/author/tree-a` i `.runs/author/tree-b` (commit bazowy),
- cały katalog `.runs/author/` ze skryptami i zapisami,
- kontener `loop2-author-hang`; Docker Desktop, który sam uruchomiłem, jest zatrzymany,
- gałęzie `task/testy-w-12-minut-run-1` do `-run-8` na GitHubie.

Zostały dowody w `reports/`: `build-hang/`, `planted-breaks.py`, `planted-breaks-compared.txt`, `ports-before.txt`, `part-shares.py`. Po przejściu została też baza lokalnego startu w `.runs/local-start/`; usunie ją następny start.

**Other places that state what changed:** szukałem `freePort`, `node_shares`, `test-concurrency`, `checkJourneyIsReadAlike` i `process.exit`. Zmienione: opis testu podróży i wiersz lokalnego startu w `guidelines/testing.md`, komentarz przy `PARTS`. `freePort` w `tests/startup.test.mjs` to osobna funkcja testu z jednym serwerem, bez zmian. Kodu nie przejmowałem z innych miejsc.

**Unread material:** none

**Searches not found or unclear:** none

## Problemy po drodze

- Hook ochronny odmówił polecenia z `rm -rf` na ścieżce wewnątrz kontenera. Niczego nie usuwałem, próba poszła w nowym katalogu.
- Przebiegi na GitHubie zamawiałem parami naraz, nie jeden po drugim.
