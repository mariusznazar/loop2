# Testing guidelines — loop2

- **Discipline:** testing
- **Applies to:** simulation · browser-view · account-server · build-tools · balance-tools · deployment · agent-workflow · test-helpers

## When to read

Przed napisaniem lub zmianą testu; przy przeglądzie porównaj test z tymi zasadami.
Ogólne kontrole jakości kodu nadal określa `guidelines/coding.md` (D-28).
Przyjęty szablon przypiętego the-way określa D-73; jego dziesięć odstępstw
to D-74, D-75, D-76, D-77, D-78, D-79, D-82, D-163, D-235 i D-422.
Lista w D-73 liczy tych dziesięć; rozdział „Mutation testing” odchodzi od
szablonu także tak, jak mówi D-94, które zawęża D-73.
D-77 jest odstępstwem tylko w sprawie limitu czasu całego przebiegu;
wybór jednego pliku działa przez to samo `npm test`.
D-422 jest odstępstwem tylko w sprawie jednego przypadku `tests/http.test.mjs`,
który sprawdza wywołanie `destroy` na odpowiedzi; każdy inny test zachowuje
regułę szablonu o sprawdzaniu wywołania.
D-82 jest odstępstwem w jednej sprawie: komentarza, który nazywa źródło wartości;
ocena człowieka, którą szablon wskazywał komentarzem, wchodzi przez decyzję
fundamentu, a pozostałe źródła oczekiwania zostają takie, jak daje je szablon.

## Levels

| Level | Decision |
| --- | --- |
| unit test | D-81 |
| integration test | D-81 |
| smoke test | D-81 |
| browser test | D-81 |

Znaczenia „unit test” i „integration test” stoją w `foundations/glossary.md`.
Poziom wynika z zasobów używanych przez test, nie z katalogu.

| Part | Where its complexity lies |
| --- | --- |
| simulation | W obliczeniach: regułach gry, czasie i losowaniach. |
| browser-view | W obliczaniu rysunku i list z danych gry oraz w zdarzeniach, fokusie i SVG prawdziwej przeglądarki, których ani ręczny model dokumentu, ani gotowa imitacja (jsdom) nie dowodzi. |
| account-server | W połączeniach: HTTP, plikach gry i starcie procesu. |
| build-tools | W połączeniach: plikach, procesach i rejestrze npm. |
| balance-tools | W obliczeniach na zbudowanej symulacji gry: przebiegach rozgrywek z danego ziarna, ich sumach i zgodności wyniku z tym, co daje sama gra. |
| deployment | W połączeniach: git, kontenerze i serwerze. |
| agent-workflow | W zgodności plików repozytorium: kopiach skilli i instrukcjach. |
| test-helpers | W połączeniach: poleceniach, procesach i plikach repozytorium, które uruchamia dla testów innych części. |

`product-foundation` sprawdza skrypt the-way; ta część nie ma własnych testów.

## Rules

### Choosing the level

- **Decision:** D-73 · D-74 · D-75 · D-79 · D-81 · D-163 · D-235
- **Invariant:** none
- **Good:** Test utraty ciepła uruchamia regułę symulacji, a test odmowy HTTP wysyła rzeczywiste żądanie.
- **Bad:** Test błędu serwera zastępuje właśnie ten serwer uproszczonym modelem.

Autor nazywa konkretny błąd, przed którym chroni każdy stały test, i wybiera
najmniejszy fragment produktu, który rzeczywiście go wykrywa. Recenzent sprawdza
ten wybór. Nie zastępuj mechanizmu, którego awarię sprawdzasz. Nie ustalamy
procentowego udziału poziomów.

| Pytanie o zachowanie | Jeśli tak |
| --- | --- |
| Czy regułę lub obliczenie można wykonać bez sieci, plików i przeglądarki? | Stały unit test. |
| Czy zdanie ma być prawdziwe dla wszystkich danych, np. operacja daje się odwrócić albo zachowuje ograniczenie po każdym kroku? | Rozważ dane generowane tylko po wskazaniu reguły gry i konkretnego ryzyka wielu kombinacji, którego kilka czytelnych przykładów nie chroni; potrzebujące tego zadanie wybiera narzędzie i koszt utrzymania (D-74). |
| Czy kod rozmawia z własnymi plikami, bazą lub lokalnym serwerem? | Integration test rzeczywistej operacji, jednej zależności naraz. |
| Czy kod rozmawia z cudzą usługą? | Dla rejestru npm kontrolowane odpowiedzi wymuszają błędy w testach audytu, a prawdziwy audyt w bramce sprawdza format odpowiedzi bez osobnego testu zgodności (D-79, D-33). Dla SMTP Outsidera kod wysyłający pocztę jest testowany jako integration test na prawdziwym serwerze SMTP uruchomionym na pętli zwrotnej (port 0), a trasy wysyłające pocztę z podstawionym nadawcą wiadomości, którego wybrane wyniki dowodzą reakcji tras, nie wysyłki; żaden test nie łączy się z `outsider.mikr.us`, a dostarczenie z wdrożonego kontenera do zewnętrznej skrzynki sprawdza człowiek (D-163). Dla Strychu i usługi `pusher` kod, który z nimi rozmawia, czyli skrypt kopii bazy (D-231) i skrypt czuwania `deploy/loop2-watch` (D-356, szew `tests/deploy/watch_script_support.py`), nie ma testu zgodności i żaden test ich nie dotyka: reakcje skryptów pokazują podstawione narzędzia (skryptu kopii: `docker`, `age`, `rsync`, `pusher`; skryptu czuwania: `docker`, `pusher`, `flock`, `date`), których wynik dowodzi reakcji, nie dostarczenia pliku ani wiadomości; zgodność z nimi sprawdza człowiek uruchamiający skrypt na serwerze, gdy zmienia się sposób rozmowy któregokolwiek z tych skryptów z nimi, a zgodność z `pusher` także wtedy, gdy zmienia się rozmowa skryptu czuwania (D-235). |
| Czy błąd może leżeć w konfiguracji lub połączeniu części? | Smoke test po budowaniu, sprawdzający start gotowej aplikacji. |
| Czy to ścieżka gracza, której awarię nazwie „gra nie działa”? | Browser test, gdy ścieżka należy do zestawu z D-75 albo zmiana naprawia usterkę, którą widać tylko w przeglądarce, a niższy poziom jej nie pokaże; w każdym innym przypadku ręczna kontrola zmienionej ścieżki. Zmieniony ekran oglądasz w przeglądarce także przy zielonych testach (D-75, D-81). |
| Czy błąd wykrył dopiero test wielu części albo człowiek? | Test najmniejszego fragmentu, który ujawnia ten błąd. |
| Czy kod tylko kopiuje lub przekazuje dane, bez własnej reguły? | Bez osobnego stałego testu, chyba że to granica zaufania. |
| Czy nie da się utrzymać stałego wyniku dla tego samego kodu? | Przegląd albo jednorazowe sprawdzenie zamiast stałego testu. |

Nie dodajemy biblioteki ani testów na generowanych danych bez spełnienia D-74.

### A lower test for a bug caught high

- **Decision:** D-73
- **Invariant:** none
- **Good:** Naprawa błędu ujawnionego podczas gry dodaje przypadek symulacji, który rzeczywiście go odtwarza.
- **Bad:** Naprawę chroni tylko ponowne ręczne przejście gry.

Przy naprawie błędu wykrytego wysoko dodaj test na najniższym poziomie, który
rzeczywiście go wykrywa. Nie wymuszaj drugiego testu niżej, gdy wymagałoby to
zastąpienia mechanizmu, którego awarię sprawdzasz.

### Where the expected value comes from

- **Decision:** D-73 · D-82
- **Invariant:** none
- **Good:** Oczekiwana suma plecaka wynika z jawnych składników i arytmetyki.
- **Bad:** Oczekiwany czas przeżycia zapisano z dzisiejszego wyniku symulacji bez uzgodnionego wymagania.

Oczekiwanie pochodzi z fundamentu loop2 — decyzji, niezmienników i słownika —
z niezależnej zależności, której kod pod testem nie liczy, albo z awarii liczonej
jako niepowodzenie; ocena człowieka jest źródłem, gdy trzyma ją decyzja fundamentu
(D-82). Dzisiejszy wynik programu nie jest dowodem poprawności, również
w zapisanych obrazach i stanach. Test parametru gry może użyć konkretnych liczb;
oczekiwany czas przeżycia, tempo postępu lub trudność mapy wymagają uzgodnionego
wymagania (D-73).

Szablon każe komentarzowi nazwać źródło wartości, gdy nazwa testu go nie pokazuje;
w loop2 żaden komentarz nie musi tego robić (D-82). Wymaganie, którego test
potrzebuje, a którego fundament jeszcze nie niesie, trafia najpierw do fundamentu,
dopiero potem test z niego korzysta. Oczekiwanie takie jak 2 + 2 = 4 nie
potrzebuje źródła. Komentarz testu nie wskazuje dokumentu spoza fundamentu. Recenzent pyta przy każdym sprawdzeniu:
„skąd ta wartość?”; gdy wartość potrzebuje źródła, odpowiedzią jest wpis
fundamentu, a relacja, której kod pod testem nie liczy, i awaria liczona jako
niepowodzenie źródła we wpisie nie potrzebują.

### Test inputs and expected values

- **Decision:** D-73 · D-74
- **Invariant:** none
- **Good:** Przypadek podaje zawartość plecaka i niezależnie zapisaną sumę.
- **Bad:** Obie strony porównania używają funkcji produktu wyliczającej punkty sześciokąta. Przypadek bierze pierwszą mapę z danych gry przez `Object.entries(MAPS)[0]` i nazywa ją `forest`.

Zapisuj jawnie dane, których dotyczy sprawdzenie, i oczekiwaną wartość tam,
gdzie inaczej wyliczałby je kod produktu. Z uruchomienia produktu pochodzi
wynik sprawdzany. Wolno niezależnie sprawdzać zależność geometryczną.
Jeżeli przyszłe zadanie przyjmie dane generowane (D-74), pochodzą one
z generatora biblioteki testowej; oczekiwanie nadal wynika z niezależnej
zależności — odwrócenia operacji, niezmiennika lub prostszego rozwiązania
napisanego z wymagania, nie skopiowanego z kodu. Znaleziony kontrprzykład
zostaje zwykłym testem z wartościami wypisanymi wprost. Dane gry, których dotyczy
test — mapę, przedmiot, stworzenie — wybieraj po identyfikatorze, nigdy po
miejscu w danych gry, bo nowy wpis w danych nie może zmienić tego, czego test
dotyczy.

### Changing an existing test

- **Decision:** D-73
- **Invariant:** none
- **Good:** Usunięcie sprawdzenia numeru reguły wskazuje wymaganie chroniące zachowanie i pozostawia kontrolę jego skutku.
- **Bad:** Zmieniono oczekiwanie tylko dlatego, że test nie przechodził.

Zmiana oczekiwania, osłabienie sprawdzenia, usunięcie, pominięcie i wyłączenie
testu wymagają przyczyny po stronie danych albo wymagania oraz wskazania jej
źródła. Bez niej przegląd traktuje zmianę jako ukrywanie błędu. Dotyczy to
także zastąpienia równości sprawdzeniem zawierania, usunięcia liczby elementów
i zwiększenia tolerancji. Błędny test można poprawić na tej samej zasadzie.

### Behaviour, not implementation

- **Decision:** D-73
- **Invariant:** none
- **Good:** Po zmianie programu test sprawdza koniec rozpoczętej akcji, jej skutek i kolejną wybraną akcję.
- **Bad:** Wymaga tego samego numeru reguły albo całej struktury bieżącej akcji, choć reguła gry ich nie określa.

Sprawdzaj wymagane zachowanie. Przy każdej asercji recenzent ocenia, czy
poprawna zmiana wykonania zachowująca wymaganie mogłaby ją złamać; jeśli tak,
jest to szczegół implementacji. Nie utrwalaj indeksu reguły, dokładnego tekstu
odmowy ani kolejności wewnętrznych wywołań bez wymagania, które je ustala.
Porównanie całego stanu również wymaga uzasadnienia. Kontrola przygotowania
stoi przed działaniem, jest oznaczona jako warunek wstępny i sprawdza cechę
przypadku wynikającą z wymagania, nie techniczną strukturę danych.

### Trust boundaries

- **Decision:** D-73 · D-76 · D-86 · D-96 · D-97 · D-99 · D-100 · D-102 · D-103 · D-104 · D-105 · D-109 · D-110 · D-111 · D-137 · D-139 · D-155 · D-156 · D-160 · D-161 · D-163 · D-202 · D-204 · D-206 · D-209 · D-210 · D-231 · D-235 · D-27 · D-33 · D-45 · D-46 · D-09 · D-10 · D-11 · D-13 · D-237 · D-281 · D-222 · D-223 · D-224 · D-225 · D-226 · D-255 · D-258 · D-273 · D-355 · D-356 · D-399 · D-400 · D-544 · D-402 · D-410 · D-411 · D-413 · D-950 · D-1030 · D-112 · D-435 · D-436 · D-430 · D-431 · D-441 · D-486 · D-144 · D-494 · D-213 · D-386 · D-600 · D-601
- **Invariant:** icon-file-content · public-file-access · account-session-authorization · blocked-account-access · player-save-isolation · save-version · account-mutation-request-guards · account-request-transport · account-attempt-limits · account-attempt-tracking · email-confirmation-link · unblock-restores-no-link · account-message-limits · account-email-nodemailer-starttls · account-startup-configuration · dependency-audit-refusal · font-file-provenance · preview-server-access · loop2-deploy-trigger-input · password-reset-verified-email · password-reset-link · password-reset-ends-sessions · account-save-backup-encrypted · local-start-access · sprite-file-content · browser-failure-report · loop2-deploy-log-dump · failure-watcher-message · previous-save-slot · saved-game-reader · owner-panel-authorization · page-address-fragment · deploy-workflow-input · judging-cache-reading · descriptions-setting-reading · drawings-server-access · measurement-workflow-input
- **Good:** Spreparowana zakodowana ścieżka dostaje odmowę i nie ujawnia pliku spoza katalogu publicznego.
- **Bad:** Sprawdzenie samego uruchomienia serwera jest przedstawione jako dowód odmowy.

Każda granica zaufania z mapy części ma regułę odmowy i przynajmniej jeden
stały test sprawdzający odmowę bezpośrednio, oznaczony niezmiennikiem i raz
widziany z porażką. Oczekiwanie bierze się z decyzji uprawnień. Wykorzystuj
istniejącą ochronę, bez drugiego testu dla samego przewodnika. Kompletność tej
kontroli zależy od kompletności mapy. Granica, która nie odmawia, wymaga
zaakceptowanego oznaczenia niezmiennika jako naruszonego; brak testu sam tego
nie dowodzi. Granicę będącą wyłącznie konfiguracją cudzej usługi sprawdza
przegląd każdej dotyczącej jej zmiany.

Tabela niżej nie wymienia testów: każdy test sam wskazuje swój niezmiennik
linią `invariant:`, więc tabela zostaje parą granicy i niezmiennika, a tam,
gdzie granica niezmiennika nie ma, decyzją albo przeglądem, które ją
zastępują. Zapis stanu gry ma dla każdej wersji starszej niż 24 jeden nazwany
przypadek odmowy: dokument tej wersji jest odrzucany jako `version`, cokolwiek
niesie jego gra. Wersje od 24 w górę czytnik przenosi częściami, a ich dokument
w całości trzyma `tests/sim/carried-versions.test.mjs`. Pola zapisu, każde z osobna,
sprawdza dla bieżącej wersji `tests/sim/carried-fields.test.mjs`, a dla każdej
starszej od 26 jej własny plik, `tests/sim/carried-fields-<wersja>.test.mjs`; wersja,
która przestaje być bieżąca, dostaje więc nowy plik, a jego braku pilnuje
`tests/sim/carried-fields-versions.test.mjs`, który wymienia też wersje bez zamrożonego
dokumentu: oddane innej zmianie, jeszcze nieobecnej w kodzie. Pełne przejście, czyli czytanie każdego
pełnego dokumentu bez każdego z jego miejsc, robi się raz, dla bieżącej wersji. Plik
starszej wersji sprawdza jej własny dokument. Pełne dokumenty bieżącej wersji,
podstawione pod starszą, czyta raz na grupę wersji, które czytnik traktuje tak samo,
w pliku pierwszej sprawdzanej wersji grupy; pole, którego żaden pełny dokument nie ma,
musi pokazać dokument starszej wersji. Podróż stoi w osobnych pełnych dokumentach
(`JOURNEY_DOCUMENTS` w `tests/sim/saved-game-documents.mjs`), z których pełne przejście
wyjmuje tylko miejsca podróży, i tylko dla bieżącej wersji, bo czytnik, czytając podróż, nie porównuje
wersji (pilnuje tego `tests/sim/carried-version-groups.test.mjs`: pod każdą wersją od 50 czyta
te dokumenty bez jednego miejsca każdego pola podróży, a bez pozostałych miejsc po wiele naraz; wersję, pod
którą cały dokument czyta się inaczej, sprawdza bez każdego miejsca z osobna). Wersje do 49 podróży nie mają; starsze wersje od 50 mogły ją mieć, więc plik ich pól przyjmuje za przeniesione
także pole, które pokazują dokumenty z podróżą. Grupy podaje `GROUPS_FROM` w
`tests/sim/carried-fields-fixture.mjs`, a `tests/sim/carried-version-groups.test.mjs`
pilnuje, że nowa grupa zaczyna się przy każdej wersji, z którą czytnik porównuje wersję
dokumentu, i że pełne dokumenty, w całości i bez pól, czyta tak samo pod każdą wersją
grupy; wyjmuje przy tym po jednym miejscu każdego pola, wiele pól naraz, i porównuje
wynik. Plik starszej wersji czyta dokument tylko bez tych miejsc, na
które czytnik w ogóle patrzy (`tests/sim/carried-reading.mjs`), a pole przenoszone
kończy na pierwszym miejscu, które zmienia wynik; pozostałe miejsca wyjmuje po wiele
naraz, nigdy dwóch miejsc jednego pola razem, i pilnuje tylko, że czytnik nie rzuca
błędem. Nie wykryje więc błędu, który znika, gdy obok brakuje też innego pola. Nie
kopiuj do niego pełnego przejścia ani pełnych dokumentów: czas testów rósłby z każdą wersją. Każdą wartość w każdym miejscu
dokumentu sprawdzają pliki `tests/sim/carried-sweep-<część>.test.mjs`, na które
dzieli je `tests/sim/carried-sweep-fixture.mjs`. Nazwy elementów usuniętych albo
przemianowanych trzyma rejestr w `tests/sim/former-names.test.mjs`.

Wczytanie zapisanego stanu gry jest granicą, na której odmowa traci jedyną
kopię danych: po odmowie, której czytnik nie przenosi, gra zaczyna od nowa i
zapisuje nowy stan w miejsce odrzuconego, a odmowa dokumentu, który czytnik
przenosi, daje grę z tym, co z niego przeniesiono. Co się dzieje z odrzuconym zapisem,
rozstrzygają D-206 i D-399: serwer trzyma go jako poprzedni zapis, gdy przyjmie
pierwszy zapis po odmowie, a gdy odrzuci ten zapis jako starszej wersji niż
przechowywany, odrzucony zapis zostaje bieżącym. Dotyczy to
też niezapisanego stanu trzymanego w pamięci strony, bo te decyzje obejmują
każde odrzucone wczytanie. Reguła odróżnia dokument źle zbudowany od
niemożliwego według dzisiejszych reguł gry i danych: według D-213 i D-386
wczytanie odmawia tylko pierwszemu, a drugi wczytuje bez przycinania i naprawy;
jedynym wyjątkiem jest stan, w którym gra nie może iść dalej, a kolejny
wymagałby zmiany D-213.

| Granica z mapy | Reguła i bezpośrednie sprawdzenie |
| --- | --- |
| `assets/icons/` | `icon-file-content`. |
| `src/browser/sim/saved-game.ts` | `save-version`. |
| `src/browser/sim/carried-save.ts` | `saved-game-reader`. |
| `src/browser/sim/carried-team.ts` | `saved-game-reader`. |
| `src/browser/sim/carried-programs.ts` | `saved-game-reader`. |
| `src/browser/sim/carried-elements.ts` | `saved-game-reader`. |
| `src/browser/sim/carried-outings.ts` | `saved-game-reader`. |
| `src/browser/sim/carried-closing.ts` | `saved-game-reader`. |
| `src/browser/sim/carried-trees.ts` | `saved-game-reader`. |
| `src/browser/sim/carried-numbers.ts` | `saved-game-reader`. |
| `src/browser/sim/closed-outings.ts` | `saved-game-reader`. |
| `src/browser/sim/completed-understanding.ts` | `saved-game-reader`. |
| `src/browser/sim/document-checks.ts` | `saved-game-reader`; wczytanie zapisu czyta tymi samymi funkcjami, a jego odmowę trzyma `save-version`. |
| `src/browser/sim/program-check.ts` | `saved-game-reader`; wczytanie zapisu czyta nim programy zapisu, a jego odmowę trzyma `save-version`. |
| `src/browser/sim/variable-check.ts` | `saved-game-reader`; wczytanie zapisu czyta nim przez `src/browser/sim/program-check.ts` funkcje i użycia zapisu, a jego odmowę trzyma `save-version`. |
| `src/browser/view/judging-cache.ts` | `judging-cache-reading` (D-441). |
| `src/browser/view/descriptions-setting.ts` | `descriptions-setting-reading`. |
| `assets/fonts/` | `font-file-provenance`: przegląd pochodzenia z wydania github.com/vercel/geist-font; czasowe odstępstwo D-76. |
| `assets/sprites/` | `sprite-file-content`: test obu budowań, gry i strony rysunków, odmawia pliku PNG z czymś poza pikselami i podaje jego nazwę (D-273). Ten sam test odmawia przy `npm run drawings` takiego obrazka spod `src/browser/drawings/`, katalogu samej strony. |
| `assets/sprite-variants/` | `sprite-file-content`: test `npm run drawings`, który odmawia obrazka wariantu z czymś poza pikselami PNG, i podaje jego nazwę (D-601). |
| `assets/sprite-sources/` | Odmowy testów `tests/craftsman-sprites.test.mjs` i `tests/mage-sprites.test.mjs`: polecenie sklejające rzemieślnika z argumentem kończy się kodem użycia i niczego nie zapisuje, a materiały, których ostatni arkusz się nie skleja, są odrzucane przed zapisem `assets/sprites/`. Skrypt sklejający nie jest budowaniem, które bierze pliki `assets/sprites/`, więc D-273 nie wymaga sprawdzania jego samego; to, co zapisuje, sprawdza `sprite-file-content`, gdy budowanie weźmie ten plik. Bez niezmiennika: granicą nie jest, a zastępują ją D-273 i przegląd każdej zmiany skryptu. |
| `src/browser/view/screen-address.ts` | `page-address-fragment`. |
| `src/browser/view/email-confirmation.ts` | `page-address-fragment`. To, że token idzie w treść żądania, sprawdza `account-client-requests`; ocenia go serwer (`email-confirmation-link`). |
| `src/browser/view/password-reset.ts` | `page-address-fragment`. Treść żądania z tokenem sprawdza `account-client-requests`, a jego ocenę przez serwer `password-reset-link`. |
| `src/server/` | `public-file-access`; `account-session-authorization` i `blocked-account-access`, także dla tras zapisu stanu gry i poprzedniego zapisu; `player-save-isolation`; `previous-save-slot` (D-399, D-400, D-402); `account-mutation-request-guards`, także dla trasy resetu poprzedniego zapisu i trasy zgłoszenia awarii przeglądarki, która niczego na koncie nie zmienia, więc odmowa nie zostawia przy niej wiersza zgłoszenia; `account-request-transport`; `account-attempt-limits`; `account-attempt-tracking`; `email-confirmation-link`; `unblock-restores-no-link`; `account-message-limits`; `password-reset-verified-email`; `password-reset-link`; `password-reset-ends-sessions`; `account-email-nodemailer-starttls`; `account-startup-configuration` (D-111, odmowa przy starcie pliku hasła poczty); `browser-failure-report` (D-356); `owner-panel-authorization` (D-109, D-137, D-400, D-410); `account-database-schema`, czyli baza nowszego schematu zostaje takim plikiem, jakim była, razem z trybem dziennika. Bez niezmiennika, decyzją: spreparowane żądanie nie zmienia tego, co niesie wiersz logu (D-252); polecenie kopii bazy odmawia przed otwarciem bazy i niczego nie wypisuje na standardowe wyjście (D-231); polecenia operatora, blokady konta, uprawnienia do poprzedniego zapisu i roli właściciela, odmawiają pliku, w którym serwer nie założył tabel, kodem brakującego pliku i niczego w nim nie zapisują (D-436 z D-137, D-400 i D-410). Przegląd pilnuje tego, że bramka transportu stoi też przed trasami `POST`, że odmowa poprzedza pracę hasła i że rejestrację obejmuje śledzenie prób. |
| `scripts/drawings.mjs` | `drawings-server-access`: test, że serwer strony rysunków słucha tylko na 127.0.0.1 i podaje tylko pliki z `dist/drawings/` (D-600). |
| `package-lock.json` | `dependency-audit-refusal`; kontrola samego lockfile'u pozostaje osobnym `introduced-npm-vulnerabilities`. |
| `scripts/audit_dependencies.py` | `dependency-audit-refusal`, ten sam co dla `package-lock.json`, bez dublowania; podstawiona odpowiedź rejestru nie dowodzi jego działania (D-79). |
| `scripts/kitchen-sink.mjs` | `preview-server-access`: przegląd ograniczenia do własnego katalogu podglądu i komputera dewelopera; czasowe odstępstwo D-76. |
| `scripts/local-start.mjs` | `local-start-access`. Port, który zajął inny program (D-431; bez niezmiennika): start kończy się błędem serwera i bez adresu. Tak samo kończy się, gdy port serwera trzyma proxy samego startu; osobny test pilnuje, że proxy tego portu nie dostaje. |
| `.github/workflows/tests.yml` | Konfiguracja cudzej usługi, GitHub Actions (D-413): sprawdza ją przegląd każdej zmiany pliku, bez niezmiennika. W pliku wchodzi kod prośby o scalenie spoza repozytorium, więc recenzent szuka zdarzenia innego niż `pull_request` i `workflow_dispatch` bez pól, wyniku przebiegu ręcznego pod nazwą `tests`, uprawnień szerszych niż odczyt, sekretu, tekstu prośby w poleceniu, kroku, który przepuszcza czerwony przebieg, i zadania końcowego `tests`, które przechodzi przy części oblanej, pominiętej albo anulowanej lub samo może zostać pominięte (D-950). Te właściwości trzyma też test pliku, ale test nie zastępuje przeglądu: nie dowodzi, że GitHub odmawia prośbie spoza repozytorium sekretu. |
| `.github/workflows/deploy.yml` | `deploy-workflow-input`. Testy niezmiennika czytają plik jako tekst i nie czytają postaci poniżej, więc recenzent zmiany pliku czyta je ręcznie: wiersza z `ssh` i odstępem przed prawdziwym wywołaniem, na przykład `echo ssh …` albo `ssh -V …` (bierze się go za wywołanie, a prawdziwą opcję `StrictHostKeyChecking no` przepuszcza); opcji sklejonej z inną krótką flagą, jak `-4o "StrictHostKeyChecking no"`; wiersza skryptu zaczynającego się od `run:` (kończy czytanie tego skryptu, więc wyrażenie pod nim przechodzi); kroku zapisanego jako odwzorowanie w jednym wierszu, `- { name: …, run: '…' }`; klucza w cudzysłowie, `"run": …`; klucza z odstępem przed dwukropkiem, `run : …` (czytanie szuka `run:` bez odstępu, więc skrypt pod takim kluczem przechodzi); wartości z `$` zapisanym jako ucieczka, która pisze znak dolara jako ukośnik wsteczny, `u` i 0024, w ciągu w cudzysłowie, na przykład `run: "echo \u0024{{ … }}"` (sprawdzenie szuka tekstu `${{`, więc taki zapis przechodzi, o ile jego tekst nie zawiera `github.sha` ani `secrets.` z nazwą spoza pięciu); skryptu, do którego prowadzi kotwica YAML, i skryptu wywołanego workflow wielokrotnego użytku. Test czyta plik jako tekst: dowodzi, co plik mówi, nie tego, co GitHub i serwer SSH z tym robią (D-09). |
| `.github/workflows/measure-progression.yml` | `measurement-workflow-input` (D-1030). Test czyta plik jako tekst i uruchamia skrypt jego kroku z podstawionym `npm`, więc nie dowodzi tego, co robi GitHub ani `npm run`; recenzent każdej zmiany pliku szuka zdarzenia innego niż `workflow_dispatch`, uprawnień szerszych niż odczyt, sekretu i wyrażenia `${{` w skrypcie. |
| `compose.yaml`, `Dockerfile` i `deploy/cloudflared.Dockerfile` | Konfiguracja cudzych usług, Docker Compose i rejestru obrazów (D-13, D-10, D-237): sprawdza ją przegląd każdej zmiany któregokolwiek z tych trzech plików, bez niezmiennika granicy. Recenzent sprawdza, że sekret wchodzi do kontenera tylko jako plik w katalogu /run/secrets, nie jako zmienna środowiska, argument budowania ani plik obrazu, i że obraz pochodzi tylko z `node`, nazwanego samą wersją główną i bez przypiętego digestu (D-237), albo z oficjalnego obrazu cloudflared, przypiętego wersją i digestem (D-10). Plik `deploy/cloudflared.Dockerfile` stoi w katalogu `deploy/`, ale testy odmowy wiersza `deploy/` go nie dotyczą. Niezmienniki `loop2-container-isolation`, `loop2-application-port` i `loop2-host-sharing` mają własne testy tych plików i nie zastępują tego przeglądu. |
| `deploy/` | `loop2-deploy-trigger-input`; `account-save-backup-encrypted` (D-232, D-235); `loop2-deploy-log-dump` (D-355); `failure-watcher-message` (D-356, D-235). Sprawdzenia podstawiają narzędzia skryptów (D-235), więc dowodzą reakcji skryptu, nie tego, co zwracają prawdziwe narzędzia. |

Dla fontów i serwera podglądu (D-76)
do pierwszej zmiany danej granicy obowiązuje przegląd zamiast stałego testu.
Brak testu nie jest dowodem skutecznej odmowy. Granicę zmienia tylko zmiana jej
zasady: inny rodzaj pliku, inna droga wejścia, inny odbiorca; zmiana sposobu
budowania strony wszystkich stanów nie zmienia granicy serwera podglądu. Pierwsze zadanie
zmieniające granicę wprowadza jej test odmowy i przestawia metodę niezmiennika
na `test`.
`application-build-kitchen-sink` sprawdza oddzielenie wyniku budowania, nie
serwowanie podglądu.

| Who | Resource | Action | Expected result | Decision |
| --- | --- | --- | --- | --- |
| Każdy odwiedzający | Plik zbudowanej gry w katalogu publicznym | GET | Plik podany | D-86 |
| Każdy odwiedzający | Plik spoza katalogu publicznego, również przez zakodowaną ścieżkę | GET | 400, 403 albo 404, bez treści pliku i bez strony gry | D-86 |
| Odwiedzający bez ważnej sesji: brak, podrobione, nieznane, wygasłe albo usunięte ciasteczko | Konto i sesja | GET /api/account, GET /api/saved-game i GET /api/previous-saved-game; POST /api/logout, POST /api/email-confirmation-message i POST /api/saved-game-reset spełniające wymagania Origin, JSON i pustego obiektu; PUT /api/saved-game spełniające wymagania Origin, JSON i pól | JSON 401 z kodem odmowy, bez danych konta, bez zapisu stanu gry i bez zmiany rekordów sesji ani zapisu | D-109 |
| Gracz z ważną sesją tej przeglądarki | Własne konto | GET /api/account | 200 z samym identyfikatorem konta, znormalizowanym adresem i znacznikami `emailConfirmed` i `previousSaveAllowed`, a dla konta z rolą właściciela także z `"role":"owner"` (konto gracza nie ma pola `role`), bez zapisu w pamięci podręcznej, bez skrótu hasła i identyfikatora sesji | D-109 |
| Gracz z ważną sesją tej przeglądarki | Sesja tej przeglądarki | POST /api/logout | 204 dopiero po usunięciu rekordu, z ciasteczkiem wyczyszczonym w tym samym zakresie; sesje innych przeglądarek zostają; nieudane usunięcie daje błąd zamiast 204 | D-109 · D-97 |
| Gracz z ważną sesją tej przeglądarki | Własny zapis stanu gry | GET /api/saved-game | 200 z samym polem `save`: `null`, gdy konto nie ma zapisu (nigdy 404), a w przeciwnym razie obiektem z `version`, `revision` i `game` w postaci zapisanej | D-109 · D-204 · D-202 |
| Gracz z ważną sesją tej przeglądarki | Własny zapis stanu gry | PUT /api/saved-game z `version`, `basedOn` i `game` spełniającymi wymagania Origin i JSON, gdy `basedOn` jest rewizją zapisu trzymanego przez serwer (0, gdy konto go nie ma) | 200 z samym polem `revision`, o jeden wyższym od poprzedniego (1 przy pierwszym zapisie); zapis zastępuje poprzedni | D-209 · D-204 · D-109 |
| Gracz z ważną sesją tej przeglądarki | Własny zapis stanu gry | PUT /api/saved-game z `basedOn` innym niż rewizja trzymana przez serwer (brak zapisu liczy się jako 0), przy wersji nie niższej od trzymanej | Odmowa 409 z kodem `save-conflict`, bez zmiany zapisu | D-209 |
| Gracz z ważną sesją tej przeglądarki | Własny zapis stanu gry | PUT /api/saved-game z `version` niższą od wersji zapisu trzymanego przez serwer, także gdy jego `basedOn` jest nieaktualny | Odmowa 409 z kodem `save-outdated` (wersję porównuje się przed `basedOn`), bez zmiany zapisu i bez czytania wnętrza `game` | D-210 |
| Gracz z ważną sesją tej przeglądarki | Własny zapis stanu gry | PUT /api/saved-game z `game`, którego tekst po ponownym zserializowaniu ma ponad 512 KiB albo po spakowaniu ponad 64 KiB; z treścią gzip, która po rozpakowaniu ma ponad 512 KiB (także mała na łączu), uszkodzoną albo urwaną | Za duży zapis: 413 z kodem `save-too-large`, bez zmiany zapisu, rozpakowywanie przerwane po przekroczeniu 512 KiB; uszkodzony albo urwany gzip: 400 `invalid-request`, bez zmiany zapisu i bez wiersza awarii; na jednego gracza przechowuje się najwyżej 64 KiB, a grę o tekście ponad 64 KiB spakowaną i odpakowaną przy odczycie najwyżej do 512 KiB | D-104 · D-1700 |
| Każdy wywołujący bez ważnej sesji | Pamięć procesu serwera | PUT /api/saved-game bez sesji, z ciasteczkiem fałszywym albo konta zablokowanego, z treścią gzip, która się nie kończy i rozpakowuje do setek kilobajtów | Odmowa 401 po sprawdzeniu nagłówków, przed odczytem i rozpakowaniem treści | D-104 · D-109 |
| Gracz z ważną sesją tej przeglądarki i z uprawnieniem poprzedniego zapisu | Poprzedni zapis konta | GET /api/previous-saved-game | 200 z samym polem `previous`: `null`, gdy konto nie ma poprzedniego zapisu (nigdy 404), a w przeciwnym razie obiektem z `version` i `game` w postaci zapisanej, bez rewizji | D-544 · D-399 |
| Gracz z ważną sesją tej przeglądarki bez uprawnienia poprzedniego zapisu | Poprzedni zapis konta | GET /api/previous-saved-game albo POST /api/saved-game-reset | Odmowa 403 z kodem `previous-save-forbidden`, bez względu na to, co trzyma poprzedni zapis; zapis gry i poprzedni zapis zostają | D-400 |
| Gracz z ważną sesją tej przeglądarki i z uprawnieniem poprzedniego zapisu | Zapis gry konta | POST /api/saved-game-reset z pustym obiektem spełniającym wymagania Origin i JSON | 204 bez treści; zapis gry przechodzi na miejsce poprzedniego zapisu, a bez zapisu gry 204 i bez zmiany; zdarzenie `saved-game-reset` powstaje tylko przy przeniesieniu | D-402 · D-399 |
| Gracz z ważną sesją tej przeglądarki | Zapis gry konta | POST /api/saved-game-reset z polem w treści albo z innym kontem wskazanym w żądaniu | Odmowa 400 `invalid-request` dla pola w treści; konto wskazane w żądaniu nic nie zmienia, reset dotyczy konta sesji | D-104 · D-109 |
| Każdy wywołujący | Inne konto albo sesja wskazane identyfikatorem lub adres wskazany w żądaniu | GET /api/account, GET /api/saved-game, PUT /api/saved-game, POST /api/logout, POST /api/email-confirmation-message | Identyfikator w żądaniu nie daje uprawnień: odczyt zwraca własne konto albo 401, a wylogowanie kończy co najwyżej sesję tej przeglądarki, bez ważnej sesji zwraca 401, a sesje wskazanego konta zostają; wiadomość potwierdzająca idzie tylko na adres konta sesji; odczyt i zapis stanu gry dotyczą wyłącznie zapisu konta sesji, a żadne pole żądania nie wskazuje konta | D-109 · D-97 · D-157 · D-202 |
| Odwiedzający bez konta, bez zatwierdzenia przez właściciela i bez potwierdzania adresu | Nowe konto | POST /api/accounts z nieużywanym adresem, hasłem i jego powtórzeniem w żądaniu spełniającym wymagania Origin i JSON | 201 z identyfikatorem konta, znormalizowanym adresem, `emailConfirmed: false`, `previousSaveAllowed: false` i wynikiem wysyłki `confirmationMessage` (`sent`, `limited` albo `failed`) dopiero po zapisaniu świeżej sesji tej przeglądarki; nieudana wysyłka nie zmienia 201; błąd zapisu sesji nie daje sukcesu ani wiadomości, a utworzone konto zostaje do późniejszego logowania | D-96 · D-109 · D-156 · D-157 |
| Odwiedzający z adresem bez ważnej postaci albo z hasłem poza zakresem 12–128 punktów kodowych lub różnym od powtórzenia | Nowe konto | POST /api/accounts | Odmowa 4xx bez konta, bez sesji i bez pracy hasła | D-98 · D-99 |
| Odwiedzający z adresem, który ma już konto, także w równoległych żądaniach albo zapisany inną wielkością liter lub z otaczającymi spacjami | Nowe konto | POST /api/accounts | Odmowa 409 z komunikatem „Konto z tym adresem już istnieje.”; jeden adres ma jedno konto | D-99 · D-100 |
| Odwiedzający ze znanym adresem niezablokowanego konta i poprawnym hasłem | Sesja tej przeglądarki | POST /api/session | 200 z identyfikatorem konta, znormalizowanym adresem i znacznikami `emailConfirmed` i `previousSaveAllowed`, a dla konta z rolą właściciela także z `"role":"owner"`, dopiero po zapisaniu odnowionej sesji; błąd zapisu sesji nie daje sukcesu, a konto zostaje | D-109 |
| Odwiedzający z nieznanym adresem albo błędnym hasłem | Sesja tej przeglądarki | POST /api/session | Odmowa 401 o tej samej postaci i z tym samym komunikatem „Nieprawidłowy adres e-mail lub hasło.” w obu przypadkach | D-100 |
| Gracz konta zablokowanego przez operatora, z sesją sprzed blokady w dowolnej przeglądarce, także po odblokowaniu konta | Własne konto i sesja tej przeglądarki | GET /api/account, GET /api/saved-game i GET /api/previous-saved-game; POST /api/logout, POST /api/email-confirmation-message i POST /api/saved-game-reset spełniające wymagania Origin, JSON i pustego obiektu; PUT /api/saved-game spełniające wymagania Origin, JSON i pól | JSON 401 z kodem odmowy, jak bez ważnej sesji; blokada usunęła rekordy sesji konta, a odblokowanie żadnego nie przywraca; zapis stanu gry konta zablokowanego między sprawdzeniem sesji a zapisem niczego nie zapisuje i też daje 401, a reset gry takiego konta między sprawdzeniem sesji a przeniesieniem niczego nie przenosi i też daje 401 | D-137 · D-109 · D-402 |
| Odwiedzający ze znanym adresem konta zablokowanego przez operatora i poprawnym hasłem | Sesja tej przeglądarki | POST /api/session | Odmowa 403 z kodem `account-blocked` i komunikatem „To konto jest zablokowane.”, bez sesji i bez ciasteczka; próba nie dodaje niepowodzenia do progów prób i żadnego nie zeruje | D-139 |
| Odwiedzający ze znanym adresem konta zablokowanego przez operatora i błędnym hasłem | Sesja tej przeglądarki | POST /api/session | Odmowa 401 z komunikatem „Nieprawidłowy adres e-mail lub hasło.”, jak przy każdym błędnym haśle, liczona jako nieudane logowanie | D-100 · D-139 |
| Odwiedzający przekraczający próg prób: pięć nieudanych logowań na adres e-mail, dwadzieścia na adres klienta w 15 minutach albo pięć utworzonych kont z adresu klienta w godzinie, liczone razem z próbami w toku | Logowanie i rejestracja | POST /api/session, POST /api/accounts | Odmowa 429 z komunikatem „Za dużo prób. Spróbuj ponownie za kilka minut.”, a przy rejestracji odrzuconej limitem kont z adresu klienta z komunikatem „Z tej sieci założono już kilka kont. Spróbuj ponownie za godzinę.”; zablokowany adres e-mail odmawia także poprawnego hasła; rejestracja nieważna lub zdublowana i odmowa z powodu pełnej bramki haseł nie zużywają limitu | D-102 · D-103 |
| Każdy wywołujący, gdy tablica śledzonych adresów e-mail lub adresów klienta jest pełna żywych wpisów | Wpisy śledzenia prób | Próba wymagająca nowego klucza | Odmowa bez wypierania żywego wpisu; wpis o zakończonych historiach, blokadach i rezerwacjach zwalnia miejsce | D-103 |
| Odwiedzający z odnośnikiem z wiadomości, z sesją lub bez | Adres e-mail konta odnośnika | POST /api/email-confirmation z `{ "token": … }` spełniającym wymagania Origin i JSON | 204 po zapisaniu potwierdzenia, raz i tylko w ważności odnośnika; każdy token zniekształcony, nieznany, zużyty, wygasły, zastąpiony późniejszym odnośnikiem, innego rodzaju albo konta zablokowanego (także po odblokowaniu) dostaje tę samą odmowę 400 `invalid-link` z komunikatem „Odnośnik jest nieważny albo wygasł.” i niczego nie zmienia | D-109 · D-155 · D-156 · D-160 |
| Odwiedzający z sesją lub bez, z dobrze zapisanym adresem e-mail, także nieznanym | Prośba o odnośnik do ustawienia hasła | POST /api/password-reset-message z `{ "email": … }` spełniającym wymagania Origin i JSON | 204 bez treści, wysłane przed jakąkolwiek pracą na koncie i bez czekania na pocztę, to samo dla adresu konta z potwierdzonym adresem, nieznanego, niepotwierdzonego, zablokowanego i ponad progiem D-105 albo D-223, więc ani treść, ani czas nie mówią, co się z prośbą stało; odnośnik zapisuje się i wysyła dopiero potem, tylko dla konta z potwierdzonym adresem, niezablokowanego i w granicach D-105 i D-223, a błąd tej pracy widać tylko w dzienniku serwera, bez adresu i odnośnika | D-222 · D-223 · D-109 |
| Odwiedzający z sesją lub bez, ze źle zapisanym adresem albo z treścią o innych polach niż `email` | Prośba o odnośnik do ustawienia hasła | POST /api/password-reset-message | Odmowa 400 `invalid-email` albo `invalid-request` przed jakąkolwiek pracą na koncie i bez wysyłki | D-222 · D-104 |
| Odwiedzający z sesją lub bez, z działającym odnośnikiem z wiadomości i hasłem zgodnym z regułami D-98 | Hasło konta odnośnika i jego sesje | POST /api/password-reset z `{ "token": …, "password": …, "passwordConfirmation": … }` spełniającym wymagania Origin i JSON | 204 bez treści, raz i tylko w ważności odnośnika: hasło zastąpione, sesje konta (także ta wysłana razem z żądaniem) skończone, odnośnik zużyty, a żądanie nikogo nie loguje; zapisu sesji tego żądania trasa nie zmienia | D-226 · D-109 · D-435 |
| Odwiedzający z sesją lub bez, z hasłem poza regułami D-98 albo różnym od powtórzenia | Hasło konta | POST /api/password-reset | Odmowa 400 `invalid-password` albo `password-mismatch` przed sprawdzeniem odnośnika i przed pracą hasła, więc zła postać hasła nie mówi, czy token działa; odnośnik zostaje | D-226 · D-98 |
| Odwiedzający z sesją lub bez, z tokenem zniekształconym, nieznanym, zużytym, wygasłym, zastąpionym późniejszym odnośnikiem, innego rodzaju albo konta zablokowanego (także po odblokowaniu) | Hasło konta | POST /api/password-reset | Ta sama odmowa 400 `invalid-link`, przed pracą hasła albo po niej, niczego nie zmienia; pełna bramka haseł daje 429 `too-many-attempts`, a inny błąd niczego nie zapisuje, i oba zostawiają odnośnik działający; trasa nie podlega dopuszczeniu prób D-102 | D-226 · D-155 · D-103 |
| Gracz z ważną sesją konta z niepotwierdzonym adresem | Wysłanie wiadomości potwierdzającej na adres własnego konta | POST /api/email-confirmation-message z pustym obiektem | 200 z `confirmationMessage` `sent`, `limited` (ponad progiem D-105 albo D-223, bez kontaktu z pocztą) albo `failed`; konto z potwierdzonym adresem dostaje 409 `email-already-confirmed` i nic nie wysyła; żadne pole żądania nie wskazuje adresu | D-109 · D-105 · D-157 · D-161 · D-223 |
| Każdy wywołujący, z sesją lub bez | Wiersz dziennika serwera o awarii przeglądarki | POST /api/browser-failure z `{ "kind": …, "code": …, "place": … }`, trzema tekstami dozwolonej postaci, spełniającym wymagania Origin i JSON, w granicy 30 zgłoszeń przyjętych w kroczącej godzinie, liczonych razem dla całego serwera, bez względu na to, kto je wysyła | 204 bez treści i bez nowego ciasteczka (żywa sesja odnawia się własnym), z `Cache-Control: no-store`; serwer zapisuje jeden wiersz `{"failure":"browser","kind":…,"code":…,"place":…}` z tymi trzema słowami i niczym więcej z żądania, ani adresem, ani nagłówkiem, ani zapytaniem; `accountId` dopisuje tylko wtedy, gdy zapisana sesja z poprawnie podpisanego ciasteczka go nazywa, a ciasteczko podpisane innym kluczem, niepodpisane, nieznane, wygasłe albo brak ciasteczka, jak i treść, nagłówek i zapytanie nie dają konta; trasa nie wymaga sesji; odpowiedź ponad granicą opisuje następny wiersz tabeli | D-356 · D-104 |
| Każdy wywołujący | Wiersz dziennika serwera o awarii przeglądarki | POST /api/browser-failure z treścią inną niż dokładnie trzy pola tekstowe `kind`, `code`, `place` (brakujące, dodatkowe, także `accountId`, albo niebędące tekstem), niebędącą obiektem JSON (pustą, urwaną, tablicą, `null`, liczbą, tekstem), z `kind` lub `code` niebędącym jednym słowem z liter, cyfr i podkreślenia, zaczynającym się od litery, do 64 znaków, z `place` niebędącym takimi słowami złączonymi znakami `.`, `/` i `-`, do 96 znaków (spacja, cudzysłów, nawias, `@`, koniec wiersza, znak sterujący i znak spoza ASCII odpadają); z nagłówkiem Origin brakującym, null, zdublowanym albo obcym; z treścią inną niż JSON, skompresowaną albo większą niż 16 KiB; z brakującym, zdublowanym albo błędnym X-Forwarded-Proto lub CF-Connecting-IP; metodą GET, PUT, DELETE lub PATCH; ponad granicą 30 zgłoszeń w kroczącej godzinie | Żadna odmowa nie zapisuje wiersza zgłoszenia, z jednym wyjątkiem poniżej. Zła treść albo zła postać słów: 400 `invalid-request` (treść niebędąca obiektem: 400 z JSON), a taka odmowa nie zużywa limitu; zły Origin: 403; inny typ treści albo skompresowana: 415; ponad 16 KiB: 413; złe metadane pośrednika: 403, przed odczytem sesji; inna metoda: JSON 404 `Not found`. Ponad granicą: 429 `too-many-attempts` z komunikatem „Za dużo prób. Spróbuj ponownie za kilka minut.”; pierwsza odmowa w ciągu godziny zapisuje jeden wiersz `{"failure":"browser","kind":"ReasonedFailure","code":"LIMITED","place":"account-routes.browserFailure"}`, dalsze odmowy nic, a zgłoszenie liczy się do granicy przez godzinę od własnej chwili | D-356 · D-104 · D-110 |
| Każdy wywołujący | Trasy zmieniające stan konta, trasa zapisu stanu gry i trasa zgłoszenia awarii przeglądarki | POST /api/accounts, POST /api/session, POST /api/logout, POST /api/email-confirmation, POST /api/email-confirmation-message, POST /api/password-reset-message, POST /api/password-reset, POST /api/saved-game-reset, POST /api/browser-failure, PUT /api/saved-game z nagłówkiem Origin brakującym, null, zdublowanym, błędnym albo obcym; Host i nagłówki przekazanego hosta nie wybierają oczekiwanego Origin | Odmowa 4xx przed zmianą konta lub sesji, przed pracą hasła i przed zapisem wiersza zgłoszenia | D-104 · D-356 |
| Każdy wywołujący | Trasy zmieniające stan konta, trasa zapisu stanu gry i trasa zgłoszenia awarii przeglądarki | POST /api/accounts, POST /api/session, POST /api/logout, POST /api/email-confirmation, POST /api/email-confirmation-message, POST /api/password-reset-message, POST /api/password-reset, POST /api/saved-game-reset, POST /api/browser-failure, PUT /api/saved-game z treścią inną niż JSON (opcjonalny charset dozwolony), skompresowaną (dla PUT /api/saved-game inaczej niż gzipem), większą niż 16 KiB (dla PUT /api/saved-game większą niż 512 KiB po rozpakowaniu), niebędącą obiektem oczekiwanych pól albo z polem niewłaściwego typu | Odmowa 4xx przed zmianą konta, sesji lub zapisu stanu gry, przed pracą hasła i przed zapisem wiersza zgłoszenia | D-104 · D-356 |
| Każdy wywołujący przez pośrednika | Żądania kont i zgłoszenia awarii przeglądarki na dwunastu trasach | Brakujący, zdublowany, listowy albo błędny X-Forwarded-Proto lub CF-Connecting-IP; X-Forwarded-For, X-Real-IP i Forwarded nie wybierają adresu klienta | Odmowa 4xx przed odczytem sesji, odczytem i zmianą zapisu stanu gry, pracą hasła i zapisem wiersza zgłoszenia; pliki publiczne nadal podane bez metadanych pośrednika; adres klienta dla limitów to znormalizowana wartość CF-Connecting-IP | D-110 |
| Odwiedzający bez ważnej sesji: brak, podrobione, nieznane, wygasłe albo zakończone ciasteczko, także sesja konta zablokowanego właściciela | Lista kont i konta, które zmienia panel właściciela | GET /api/owner/accounts, POST /api/owner/block, POST /api/owner/unblock, POST /api/owner/grant-previous-save i POST /api/owner/revoke-previous-save | JSON 401 z kodem `unauthenticated`, bez danych kont i bez zmiany blokad, uprawnień, sesji, odnośników i ról żadnego konta | D-109 · D-137 · D-400 |
| Gracz z ważną sesją konta bez roli właściciela | Lista kont i konta, które zmienia panel właściciela | Te same pięć tras, z dowolną treścią | JSON 403 z kodem `owner-forbidden`, sprawdzone po sesji i przed odczytem jakiegokolwiek pola treści; wymagania Origin, JSON i rozmiaru z D-104 stoją jeszcze przed sesją; rolę serwer czyta z bazy przy tym żądaniu, nigdy z sesji, więc rola odebrana kończy następne żądanie, a rola nadana działa od następnego; blokady, uprawnienia, sesje, odnośniki i role wszystkich kont zostają | D-109 · D-410 |
| Właściciel: ważna sesja konta z rolą właściciela | Lista kont | GET /api/owner/accounts | 200 z polem `accounts`: wszystkie konta posortowane po adresie, każde z adresem, rolą, znacznikiem blokady i uprawnieniem do poprzedniego zapisu i z niczym więcej | D-109 · D-411 |
| Właściciel: ważna sesja konta z rolą właściciela | Konto wskazane adresem w treści | POST /api/owner/block, POST /api/owner/unblock, POST /api/owner/grant-previous-save i POST /api/owner/revoke-previous-save z `{ "email": … }` spełniającym wymagania Origin i JSON | Adres czytany jak przy logowaniu; odpowiedź `blocked`, `already-blocked`, `unblocked`, `not-blocked`, `granted`, `already-granted`, `revoked` albo `not-granted` ze skutkami D-137 i D-400; adres, którego nie ma żadne konto, albo zapisany jako nie-adres: 404 `unknown-account`, bez zmiany i bez wiersza zdarzenia; treść o innych polach niż `email`: 400 `invalid-request`; adres w treści wskazuje cel i nie daje uprawnień | D-137 · D-400 · D-109 |
| Właściciel: ważna sesja konta z rolą właściciela | Konto z rolą właściciela, także własne | POST /api/owner/block | Odmowa 409 z kodem `owner-not-blockable`, bez zmiany, także gdy rolę nadało drugie połączenie tuż przed blokadą; nadanie i odebranie uprawnienia do poprzedniego zapisu takiemu kontu jest dozwolone | D-137 · D-400 |

### AI in tests

- **Decision:** D-73
- **Invariant:** none
- **Good:** Przypadek znaleziony przez agenta staje się zwykłym testem z niezależnym oczekiwaniem.
- **Bad:** Automatyczna naprawa testu osłabia asercję, żeby uzyskać sukces.

AI nie jest poziomem testów. Test napisany przez AI spełnia wszystkie te
zasady; agent badający produkt znajduje przypadki dla zwykłych testów.
Sędzia AI może wejść do stałego testu tylko tam, gdzie zwykłe porównanie
nie sprawdza zachowania: daje tak/nie, jest sprawdzony na przykładach
ocenionych przez człowieka, działa na przypiętej wersji modelu, a przewodnik
określa postępowanie z rozrzutem ocen. Narzędzie samodzielnie naprawiające
test zmienia tylko sposób odnalezienia obiektu działania; zmiana asercji
lub pominięcie czerwonego testu podlega Changing an existing test.
Zachowanie każdego narzędzia AI używanego w testach wymaga faktu środowiska
z wersją i datą odczytu źródła. Testy loop2 nie używają takiego narzędzia.

### Mutation testing

- **Decision:** D-73 · D-94 · D-95
- **Invariant:** none
- **Good:** Recenzent całej zmiany uruchamia narzędzie na zmienionych instrukcjach reguły gry z plikami testów, które ich dotyczą, i wskazuje, którą przeoczoną zmianę zachowania wykryje dodana asercja.
- **Bad:** Autor dopisuje asercje wyłącznie po to, by podnieść procent zabitych mutacji.

Lokalny StrykerJS, bez dodatku sprawdzającego typy, uruchamia się w dwóch
chwilach: gdy zmiana dotyka reguł gry w `simulation`, czyli warunków, progów
i liczenia, oraz przed przeniesieniem takiego kodu. Sama zmiana danych, tekstów
albo ekranów przebiegu nie wymaga. Przy zmianie reguł uruchamia go recenzent
całej zmiany, raz na prośbę o scalenie; przegląd kawałka, poprawki ani korekty go
nie uruchamia, czym loop2 odchodzi od WAY-253 z the-way (D-94). Przed
przeniesieniem uruchamia go na przenoszonym kodzie ten, kto go przenosi.

Jedno polecenie, w jednym przebiegu, bierze podane zakresy i podane pliki testów:

```sh
node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/waited-things.ts:102-102,src/browser/sim/judging.ts:73-73" --testFiles "tests/sim/waited-things.test.mjs,tests/sim/judging-whole-take.test.mjs"
```

Zakresem są zmienione instrukcje, każda w całości, przy przenoszeniu przenoszony
kod, a testami tylko te pliki `tests/sim/`, które ich dotyczą. Narzędzie psuje
tylko fragment, który w całości mieści się w zakresie. Zakres wierszy dopisuje się
do ścieżki po dwukropku zawsze jako `od-do`, także dla jednej linii (`:12-12`),
bo sam numer linii nie trafia w żaden plik i nic nie sprawdza; zakresy i pliki
testów oddziela się przecinkami, a nowy plik podaje bez zakresu. Wzorzec
`--testFiles`, który nie trafia w żaden plik, daje tylko ostrzeżenie, a gdy nie
trafia żaden, narzędzie bierze wszystkie pliki testów z konfiguracji, więc
sprawdź w pierwszych wierszach wyniku, ile plików znalazło.

Przebieg trwa do 15 minut razem z pierwszym przebiegiem testów. Gdy to, co ma
objąć, się w nim nie mieści, zacznij od miejsc, w których błąd byłby
najgroźniejszy, i zapisz w raporcie, czego przebieg nie objął. Miejsce, które ma
tylko wolne testy, recenzent może zepsuć ręcznie w kilku punktach. Wynik jest
wskazówką dla recenzenta, nie warunkiem scalenia: niepełny zakres nie wymaga
zgody człowieka i nie trafia do „Needed from you”.

`stryker.config.json` ogranicza domyślny zakres do `simulation` i obejmuje
jednym wzorcem pliki `tests/sim/*.test.mjs` poza `tests/sim/rules.test.mjs`,
który sprawdza tekst źródeł, więc nowego pliku testu nigdzie się nie dopisuje.
Wynik w konsoli pokazuje plik i wiersz ocalałej zmiany; raport JSON trafia
do `.runs/stryker/mutation.json`, a kopie robocze do `.stryker-tmp/`.
Krok `buildCommand` kompiluje przerobione źródła raz na przebieg.
Najpierw narzędzie puszcza na nieprzerobionej grze pliki testów, które dostało w
`--testFiles`, a bez tego wszystkie z konfiguracji, także dla zakresu jednej
instrukcji: kilka naraz, w tylu procesach, ile podaje pole
`concurrency` w `stryker.config.json`. Robi to własny dodatek repozytorium,
`scripts/stryker/parallel-tap-runner.mjs`, bo narzędzie samo puszcza je jeden po
drugim; na komputerze zajętym inną pracą cztery naraz trwały 8 minut, a jeden po
drugim 26 minut. Każdą zepsutą wersję narzędzie sprawdza potem testami
w swojej zwykłej kolejności, bo od tego, który plik padnie pierwszy, zależy wynik.
Plik testów, który padnie na nieprzerobionej grze, kończy przebieg błędem z nazwą
testu, a pliki, które jeszcze trwają, narzędzie wtedy kończy. Limit pierwszego przebiegu,
60 minut, daje pole `dryRunTimeoutMinutes`; przy domyślnym, 5 minutach, przebieg kończył się błędem,
zanim sprawdził jakąkolwiek zmianę.
Limit czasu jednej zepsutej wersji to 1,5 czasu jej testów i pole `timeoutMS`.
Narzędzie dolicza do niego narzut pierwszego przebiegu, który przy kilku procesach
wychodzi 0, więc `timeoutMS` zawiera narzut zmierzony w przebiegu jeden po drugim,
147 sekund, i domyślne 5 sekund, z zaokrągleniem w górę. Nie skracaj go: za krótki limit daje
„przekroczenie czasu”, które liczy się jak wykrycie.
Z konfiguracji w przebiegu biorą udział tylko pliki `tests/sim/*.test.mjs` poza
`tests/sim/rules.test.mjs`; nie biorą udziału pliki `tests/view/`,
`tests/balance/` i pozostałe pliki `*.test.mjs` ani żaden test Pythona, więc
ocalała zmiana nie dowodzi sama w sobie braku ochrony w pełnej bramce, a przy
wąskim wyborze plików może ją trzymać test, którego nie podano.

Każdą ocalałą zmianę recenzent klasyfikuje: rzeczywista luka wymagająca
asercji, zmiana równoważna, kod niekompilowalny albo zachowanie niewarte
utrwalania. Dla trzech ostatnich podaje powód. Nie ustalamy procentowego
progu wyniku ani nie utrwalamy szczegółu implementacji dla poprawy liczby.
Autor dodaje asercję tylko dla rzeczywistej luki w wymaganym zachowaniu.

W pozostałych częściach autor sprawdza w głowie, czy test wykryje prostą
błędną zmianę kodu. `browser-view` dołącza do narzędzia zmianą D-94, gdy błąd
w wyliczaniu rysunku albo list przejdzie przez testy i recenzję.
Jeśli audyt zgłosi ostrzeżenie w zależności wniesionej przez StrykerJS,
którego nie usuwa poprawiona wersja, usuwamy narzędzie i przywracamy
sprawdzanie w głowie autora (D-95); nie osłabiamy audytu.

### Flaky tests

- **Decision:** D-73
- **Invariant:** none
- **Good:** Powtórzenie służy ustaleniu przyczyny różnych wyników na tym samym kodzie.
- **Bad:** Późniejszy sukces usuwa z raportu wcześniejszą porażkę.

Ponowne uruchomienie niestabilnego testu służy diagnozie, nigdy uzyskaniu
zielonej bramki. Wyłączenie lub usunięcie podlega Changing an existing test.

### Register of flaky tests

- **Decision:** D-432
- **Invariant:** none
- **Good:** Test, który padł losowo bez związku ze zmianą kodu i którego przyczyny nie ustalono, ma wpis w rejestrze z nazwą, próbami i tym, na co patrzeć.
- **Bad:** Wiedza o takim teście zostaje tylko w raporcie zamkniętego cyklu albo w komentarzu przy teście.

Test padający losowo bez związku ze zmianą kodu i bez ustalonej przyczyny
dostaje wpis w rejestrze `tests/flaky-tests.md`, a wpis znika, gdy przyczyna
się wyjaśni. Wpis dopisuje autor zmiany w tej prośbie o scalenie, w której
test padł i przeszedł ponownie bez znanej przyczyny.

### Tests on a document imitation

- **Decision:** D-264 · D-268
- **Invariant:** document-test-memory-limit
- **Good:** Plik testu ekranu w React importuje najpierw `tests/view/page-document.mjs` i bierze z niego `assert`; plik poza `tests/` importuje najpierw `tests/view/memory-limit.mjs` i wywołuje `startMemoryLimit`, zanim załaduje jsdom.
- **Bad:** Pomocnik na jsdom bierze `assert` z `node:assert`, albo plik poza `tests/` ładuje jsdom lub happy-dom bez limitu.

Pod `tests/` tylko `tests/view/page-document.mjs` ładuje jsdom albo happy-dom;
plik testu ekranu w React importuje go przed wszystkim innym i bierze z niego
`assert`. Pomocnik na jsdom też bierze `assert` z modułu pomocniczego, nie
z `node:assert`. Porównanie elementu przez `assert` z Node, także z komunikatem,
zapisuje cały element przed rzuceniem błędu i zabiera pamięć komputera. Plik
poza `tests/`, także jednorazowy pod `.runs/`, który ładuje jsdom albo
happy-dom, importuje najpierw `tests/view/memory-limit.mjs` i wywołuje
`startMemoryLimit` przed załadowaniem imitacji; przed tym wywołaniem plik nie
uruchamia porównania na elemencie, które może się nie powieść. Tej reguły nie
pilnuje żaden mechanizm, a limit nie obejmuje testów bez imitacji dokumentu.

### Test files in the gate

- **Decision:** D-83 · D-77 · D-94 · D-405 · D-406 · D-413 · D-690 · D-950 · D-951
- **Invariant:** node-test-selection · focused-test-execution · mutation-test-selection · gate-parts
- **Good:** Nowy plik ma potwierdzone uruchomienie w `npm test`.
- **Bad:** Plik leży poza wzorcami polecenia, lecz jego obecność jest traktowana jak pokrycie.

Każdy plik `*.test.mjs` pod `tests/` ma wejść do `npm test`; sprawdza to
`tests/quality/test_node_test_selection.py`. `package.json` kieruje bramkę
do `scripts/test.py`, który w pełnym przebiegu przekazuje Node wzorce, nie pliki.
Pliki `*.test.mjs` z `tests/browser/` idą osobnym krokiem po pozostałych testach
Node i przed testami Pythona, po jednym naraz (D-405); inny katalog testów Node
wchodzi do wzorców. Brakującą przeglądarkę pobiera przebieg, który jej
potrzebuje, także przebieg jednego pliku; gdy pobrać się nie da, przebieg pada,
a w katalogu bez testów w przeglądarce nic się nie pobiera (D-690).
Bramka znajduje katalogi mające śledzony przez git i obecny plik `test_*.py`
i puszcza je wszystkie naraz, każdy przez runner the-way, który odkrywa w nim
testy unittest; katalog `tests/invariants` dzieli sama między procesy. Nowy plik Pythona
biegnie w bramce, gdy git go śledzi, także w nowym katalogu; plik jeszcze
nieśledzony nie biegnie, więc sama nazwa ani obecność na dysku nie jest
dowodem wykonania.

Pliki `tests/invariants` idą w kilku procesach naraz, domyślnie w 4 (D-951);
proces bierze następny plik, gdy skończy poprzedni, a najdłuższy plik,
`LONGEST_INVARIANTS` w `scripts/test.py`, rusza na początku. Inną liczbę daje
zmienna środowiska `LOOP2_INVARIANT_PROCESSES`: 1 puszcza test po teście i
bierze najmniej pamięci, więc ustaw ją niżej, gdy na komputerze pracuje kilka
sesji. Test niezmiennika biegnie więc obok innych: pisze tylko w swoim katalogu
tymczasowym albo w kopii drzewa i bierze port od systemu. Pliki, które proszą o
Dockera wywołaniem `require_daemon`, bramka sama puszcza w jednym procesie,
jeden po drugim. Raport katalogu podaje czas każdego pliku, a jego ostatnie
wiersze liczbę testów całego katalogu, z pominiętymi i z porażkami oczekiwanymi.

Pełny przebieg dzieli się na części, żeby na GitHubie szedł na kilku maszynach
naraz (D-950): `npm test -- --part <nazwa>` uruchamia jedną, a co do której
należy, mówi `PARTS` w `scripts/test.py`. Nowego pliku nigdzie nie dopisujesz:
plik Node trafia do części według sumy kontrolnej swojej nazwy, więc nowy plik nie
przesuwa żadnego innego, a katalog testów Pythona, którego
żadna część nie wymienia, testy w przeglądarce i oba sprawdzenia procesu bierze
część z polem `rest`. Część wypisuje na początku swoje pliki w wierszach
`test file: …`; nieznana nazwa i część bez pliku testu kończą się porażką.
Swoje katalogi testów Pythona część puszcza jeden po drugim i po oblanym nie
rusza następnego (D-406). Że
części razem dają cały przebieg, sprawdza `tests/quality/test_gate_parts.py`. Gdy
jedna część trwa wyraźnie dłużej od pozostałych, przesuń w `PARTS` udziały plików
Node (`node_shares`) między częściami, licząc z najwolniejszych z kilku przebiegów
każdej części na GitHubie, a nie ze średnich, bo na jednej jego maszynie te same testy
trwają nawet prawie dwa razy dłużej niż na innej. Części
są najwyżej cztery, a `matrix` w `.github/workflows/tests.yml` wymienia każdą.
Jedna część nie zastępuje pełnego przebiegu przed scaleniem.

Wszystkie testy da się też zamówić na GitHubie ręcznie, dla gałęzi, także takiej
bez prośby o scalenie (D-413). Przebieg bierze wypchnięty stan gałęzi, więc
najpierw zrób commit i push. Gałąź, której `.github/workflows/tests.yml` nie ma
ręcznego startu, najpierw scal z `main` i wypchnij.

```sh
gh workflow run tests.yml --ref <gałąź>
```

Polecenie wypisuje adres przebiegu, którego ostatnia liczba jest numerem
przebiegu. Gdy go nie wypisuje, weź przebieg swojego commitu z
`gh run list --workflow tests.yml --branch <gałąź> --event workflow_dispatch --json databaseId,headSha,createdAt,status`.
Na wynik poczekaj w tle:

```sh
gh run watch <numer> --exit-status --interval 60
```

Polecenie kończy się kodem innym niż 0, gdy przebieg się nie udał; nowy ręczny
przebieg na tej samej gałęzi przerywa poprzedni. Które testy padły, pokazuje
`gh run view <numer> --log-failed`: Node wymienia je pod nagłówkiem
`failing tests:`, a testy Pythona w wierszach `FAIL:` i `ERROR:`. Ten przebieg
nie jest pełną bramką przed scaleniem: jest nią dalej przebieg przy prośbie o
scalenie, który może dać inny wynik, gdy `main` poszedł do przodu.

Test, który uruchamia zbudowaną grę, czy sprawdza to, co gra liczy, czy to, co
rysuje, jest testem Node w pliku `*.test.mjs`, bo testy mutacyjne symulacji
(D-94) widzą tylko pliki Node (D-83). Python zostaje dla testów plików,
konfiguracji, gita, procesów i kontenerów oraz dla testu `simulation-isolation`,
`tests/invariants/test_simulation_isolation.py` (D-393).

`npm test -- <plik testu>` przyjmuje dokładnie jeden istniejący plik:
`*.test.mjs` uruchamia po zbudowaniu gry, a `test_*.py` bez budowania.
Nie uruchamia innych testów, kontroli fundamentu ani sprawdzenia plików instrukcji. Błędna ścieżka,
plik niebędący testem i przebieg bez wykonanego testu kończą się porażką;
pusty plik, pusta grupa i same pominięte testy nie są sukcesem.
Chroni to `tests/quality/test_test_gate.py`. Przed scaleniem wymagany jest pełny
przebieg, a jest nim przebieg na GitHubie przy prośbie o scalenie; pełnego
przebiegu na komputerze, na którym powstaje zmiana, nikt nie wymaga (D-77). Pliki
testów symulacji dla narzędzia mutacyjnego obejmuje wzorzec, więc nowego pliku
testu nigdzie się nie dopisuje; że w konfiguracji stoi ten wzorzec, sprawdza
`tests/quality/test_mutation_test_selection.py`.

## Recipes

### unit test

- **Purpose:** Reguły symulacji, logika widoku i obliczenia przyrządu pomiarowego balansu na zbudowanej symulacji w pamięci, także kilku funkcji razem; bez sieci, plików danych testu, procesów i przeglądarki. Import zbudowanego modułu nie jest operacją na danych testowych w pliku. Wczytanie stylów gry nie robi testu integracyjnym; robi to odczyt albo zapis danych testu, uruchomienie procesu albo sprawdzanie samych plików repozytorium, jak w `tests/sim/rules.test.mjs`. Test ekranu w React idzie na jsdom przez `tests/view/page-document.mjs` i bierze z niego `assert`, tak samo pomocnik na jsdom. Ręczny model dokumentu ani jsdom nie dowodzi prawdziwych zdarzeń, fokusu ani SVG. (D-81, D-88, D-264, D-268)
- **Files:** `tests/sim/`, `tests/view/` i `tests/balance/`, pliki `*.test.mjs`, w tym `tests/png-check.test.mjs` (czytnik PNG z pikselami na bajtach w pamięci, bez procesu potomnego), bez tych, które wymienia pole Files przepisu integration test; poziomu nie wyznacza katalog. Testy zbudowanej gry stoją w Node, nie w Pythonie (D-83). Włączanie do bramki opisuje Test files in the gate. (D-83)
- **Shape:** Nazwa opisuje zachowanie i warunek; przygotowanie, działanie, sprawdzenie; jedno zachowanie, ewentualnie tabela jawnie nazwanych wariantów. Bez odtwarzania algorytmu produktu i wybierania oczekiwania po wyniku. (D-78)
- **Doubles:** Brak zależności zewnętrznych do zastąpienia; kod pod testem i generator gry pozostają rzeczywiste. Własne zastępniki dokumentu tracą tylko pliki testów ekranów w React; test innego ekranu zachowuje swój. (D-84, D-264)
- **Data:** Każdy przypadek ma własne dane, które zmienia; wspólne tylko niemodyfikowane dane i przygotowanie. Wartość rozstrzygająca oczekiwanie stoi w przypadku. (D-73)
- **Time and randomness:** Jawny stan, upływ czasu i ziarno, rzeczywisty generator gry; bez czekania na minuty komputera. Powtarzalność nie zastępuje niezależnego oczekiwania. (D-84)
- **Exemplar:** `tests/sim/traits.test.mjs`, wyłącznie „the count of a hand-made backpack is the places of all items together”: jawne dane i niezależne sumy; nie wzorzec czasu ani całej rozgrywki. (D-85)
- **Command:** Pełny przebieg: `npm test`; jeden plik: `npm test -- <plik testu>` (Node po budowaniu, Python bez niego; bez innych testów, kontroli fundamentu i sprawdzenia plików instrukcji). Przed scaleniem pełny przebieg, a jest nim przebieg na GitHubie przy prośbie o scalenie; pełnego przebiegu na komputerze, na którym powstaje zmiana, nikt nie wymaga. (D-77)
- **Time limit:** Brak pliku konfiguracji limitu całego przebiegu. Lokalnych ograniczeń innych testów nie przedstawiaj jako limitu całości. Powrót: konkretny problem czasu diagnozy albo zawieszony przebieg. (D-77)

### integration test

- **Purpose:** Konkretna operacja lub połączenie na prawdziwych plikach, lokalnym HTTP lub procesach, także kontrola plików repozytorium skryptem; start gotowej aplikacji należy do smoke test. (D-81)
- **Files:** `tests/http.test.mjs`, `tests/transport.test.mjs`, `tests/account-storage.test.mjs`, `tests/account-mail.test.mjs`, `tests/passwords.test.mjs`, `tests/account-api.test.mjs`, `tests/password-measurement.test.mjs`, `tests/craftsman-sprites.test.mjs` (uruchamia polecenie sklejające rzemieślnika z części jako proces potomny, `spawnSync`, na kopii w katalogu tymczasowym, i porównuje pliki rzemieślnika w `assets/sprites/` z tym, co skrypt robi z materiałów w repozytorium), `tests/cook-sprites.test.mjs` (tak samo dla kucharza i jego plików), `tests/scene-stills.test.mjs` (uruchamia polecenie rysujące nieruchome obrazy rodzajów miejsc jako proces potomny, `spawnSync`, do katalogu tymczasowego i porównuje ich piksele z obrazami w repozytorium), `tests/mage-sprites.test.mjs` (uruchamia polecenie sklejające maga z części jako proces potomny, `spawnSync`, na kopii w katalogu tymczasowym, sprawdza sklejanie i odmowy na małych figurach i porównuje pliki maga w `assets/sprites/` z tym, co skrypt robi z materiałów w repozytorium, a to, co gra kładzie z warstw wszystkich trzech postaci, z tym, co skrypt skleja z ich materiałów), `tests/ready-hands.test.mjs` (czyta materiały wszystkich trzech postaci z repozytorium i porównuje z nimi miejsca dłoni zapisane w danych gotowych klatek, bez procesu potomnego), `tests/account-backup.test.mjs`, `tests/account-database-check.test.mjs`, `tests/account-owner.test.mjs` (baza i polecenie `account-role` na prawdziwych plikach SQLite), `tests/owner-routes.test.mjs` (trasy panelu właściciela na prawdziwym HTTP i SQLite), `tests/drawings-server.test.mjs` (serwer strony rysunków na prawdziwym HTTP, na 127.0.0.1), `tests/drawing-variants.test.mjs` (czyta warianty rysunków z plików w katalogu tymczasowym), `tests/open-in-browser.test.mjs` (uruchamia prawdziwe polecenia, które się nie udają albo kończą się kodem 0, w miejsce otwierania przeglądarki), `tests/view/drawings-list.test.mjs`, `tests/view/drawings-motion.test.mjs`, `tests/view/drawings-page.test.mjs` i `tests/view/drawings-unit.test.mjs` (kompilują moduły strony jako proces potomny, `spawnSync`, przez `tests/view/drawings-modules.mjs`), `tests/view/own-save-server.test.mjs` (zapis gry przez zapisujący przeglądarki na prawdziwym HTTP i SQLite) i `tests/view/memory-limit.test.mjs` (uruchamia procesy potomne, które limit zabija, i czyta pliki testów), `tests/view/page-document.test.mjs` (uruchamia procesy potomne, `spawnSync`, których limit pamięci dotyczy), `tests/mutation-test-runner.test.mjs` (uruchamia StrykerJS na małym projekcie w katalogu tymczasowym jako proces potomny, `spawnSync`, z konfiguracją z repozytorium), `tests/sim/map-run-repeatability.test.mjs` (uruchamia drugą symulację w osobnym procesie Node, `spawnSync`), `tests/sim/carried-fields-versions.test.mjs` (szuka na dysku pliku testu pól każdej starszej wersji zapisu i pliku każdej części przejścia wartości), `tests/sim/carried-version-groups.test.mjs` (czyta z dysku źródło czytnika zapisów i szuka w nim porównań wersji), `tests/balance/threads.test.mjs` (uruchamia polecenie przyrządu balansu jako proces potomny, `spawnSync`, i wątki robocze), `tests/balance/campaign.test.mjs` (uruchamia powrót gracza z kampanii przyrządu balansu w osobnym procesie Node z limitem czasu, `spawnSync`), `tests/balance/fingerprint.test.mjs` (czyta kod gry i przyrządu z kopii drzewa w katalogu tymczasowym, a listę ładowanych plików bierze od esbuilda, który biegnie jako proces potomny), `tests/balance/map-watch.test.mjs` (liczy porcje wypraw w wątkach roboczych przyrządu balansu), `tests/balance/lines.test.mjs` (zapisuje i czyta zapisy wyników przyrządu balansu w katalogu tymczasowym), `tests/balance/quick-progression.test.mjs` (liczy szybki pomiar map w wątkach roboczych przyrządu balansu i bierze odcisk z plików gry), `tests/balance/progression-archetype.test.mjs` (bierze odcisk z plików gry do szybkiego pomiaru map obu archetypów), `tests/balance/measured-archetype.test.mjs` (zapisuje plik nakładki w katalogu tymczasowym i podaje go poleceniu przyrządu balansu), `tests/balance/saved-progression.test.mjs` (uruchamia polecenie przyrządu balansu jako proces potomny, `spawnSync`, z zapisami wyników w katalogu tymczasowym), `tests/balance/cli.test.mjs` (czyta nakładki z `balance/overlays/` i zapisuje własne w katalogu tymczasowym), `tests/balance/check-map.test.mjs` i `tests/balance/overlay.test.mjs` (czytają pliki nakładek z `balance/overlays/`), `tests/sim/carried-save.test.mjs` (czyta zapis stanu gry z `tests/sim/saved-game-version-24.json`), `tests/view/icons.test.mjs` i `tests/view/icon-credits.test.mjs` (sprawdzają pliki ikon i obrazków z `assets/` i ich spisy), `tests/view/page-icon.test.mjs` (sprawdza plik zbudowanej strony), `tests/view/terrain-drawing-numbers.test.mjs` (czyta pliki zbudowanego widoku i szuka w nich modułów, które rysują mapę), `tests/view/creature-movements.test.mjs`, `tests/view/fight-coverage.test.mjs`, `tests/view/fight-effects.test.mjs`, `tests/view/fight-movements.test.mjs`, `tests/view/fed-pictures.test.mjs`, `tests/view/forest-variants.test.mjs`, `tests/view/held-things.test.mjs`, `tests/view/region-strips.test.mjs`, `tests/view/scene-fight-places.test.mjs`, `tests/view/scene-figure.test.mjs`, `tests/view/scene-landscape.test.mjs`, `tests/view/scene-picture.test.mjs`, `tests/view/scene-pictures.test.mjs`, `tests/view/scene-props.test.mjs`, `tests/view/weapon-hand.test.mjs`, `tests/view/worn-coverage.test.mjs`, `tests/view/camp-scene.test.mjs` i `tests/view/camp-pictures.test.mjs` (czytają pliki obrazków gry albo ich listę i sprawdzają, co w nich jest albo które stoją), `tests/sim/import-cycles.test.mjs`, `tests/sim/content-identifiers.test.mjs`, `tests/sim/simulation-randomness.test.mjs` i `tests/sim/rules.test.mjs` (czytają z dysku pliki źródeł i sprawdzają ich tekst), `tests/view/game-icon.test.mjs` (czyta z dysku pliki źródeł widoku i sprawdza, że ikony gry rysuje jeden jego moduł) oraz przypadki `test_*.py` w `tests/invariants/`, `tests/quality/`, `tests/deploy/` i `tests/agent_workflow/`, zgodnie z zasobami, które sprawdzają: pliki, konfigurację, git, procesy i kontenery, a w `tests/invariants/` także test izolacji symulacji `tests/invariants/test_simulation_isolation.py` (D-393), który uruchamia zbudowaną symulację w odciętym środowisku. Włączanie do bramki opisuje Test files in the gate. (D-83)
- **Shape:** as in `unit test`. (D-78)
- **Doubles:** Rzeczywista zależność, gdy jest szybka, powtarzalna i prosta, potem działające uproszczenie, potem podstawiona odpowiedź lub kontrola wywołania; obce typy za własnym adapterem. Nie zastępuj kodu pod testem; wywołanie sprawdzaj tylko dla skutku widocznego poza produktem; jedyny wyjątek (D-422) to przypadek „a failed renewal after an answer that has ended writes one line of the session and calls no destroy on the response” w `tests/http.test.mjs`, który sprawdza wywołanie `destroy` na prawdziwej odpowiedzi, nie jej skutek, bo sprawdzenie wywołania działa tak samo na Linuksie i na Windowsie, dwóch systemach, na których biegną testy, a urwania odpowiedzi nie widać na Windowsie. Błąd plików lub HTTP sprawdzaj na prawdziwych plikach tymczasowych lub lokalnym serwerze; podstawiona odpowiedź dowodzi reakcji na błąd, nie zastąpionej operacji. Wysyłkę poczty sprawdzaj na prawdziwym serwerze SMTP na pętli zwrotnej, uruchamianym w teście na porcie 0, zamykanym po każdym przypadku także po porażce i z certyfikatem testowym, któremu przypadek ufa przez szew nadawcy bez wyłączania weryfikacji; trasy wysyłające pocztę sprawdzaj z podstawionym nadawcą wiadomości, który zapisuje wiadomości i zwraca wynik wybrany przez przypadek albo nie odpowiada: dowodzi on reakcji trasy, nie wysłania ani dostarczenia. Żaden test nie łączy się z prawdziwym Outsiderem (D-163). Skrypt kopii bazy sprawdzaj z podstawionymi narzędziami (`docker`, `age`, `rsync`, `flock`, `pusher`, `date`) przez szew `tests/deploy/backup_script_support.py`: dowodzą one kolejności kroków i reakcji skryptu na każdą porażkę, nie przesłania pliku ani dostarczenia wiadomości; żaden test nie łączy się ze Strychem ani z prawdziwym `pusher` (D-235). Skrypt czuwania `deploy/loop2-watch` sprawdzaj z podstawionymi `docker`, `pusher`, `flock` i `date` przez szew `tests/deploy/watch_script_support.py`, który stoi na szwie skryptu kopii: dowodzą one reakcji skryptu na odpowiedź, nie dostarczenia wiadomości ani tego, co prawdziwe `inspect` i `logs` Dockera zwracają; żaden test nie łączy się z prawdziwym `pusher` (D-235). Test, który potrzebuje demona Dockera, prosi o niego bramkę przez `docker_gate.require_daemon` i nie trzyma własnego sprawdzenia demona; bramka włącza wtedy zatrzymany Docker Desktop. Samą bramkę sprawdzaj z podstawionym `docker` (`tests/quality/docker_standin.py`): dowodzi jej reakcji, nie prawdziwego startu. (D-73, D-84, D-163, D-235, D-356, D-390, D-422)
- **Data:** as in `unit test`; wspólny niemodyfikowany serwer lub kopia zbudowanej aplikacji są dozwolone. (D-73)
- **Time and randomness:** Czekaj na sygnał lub warunek z limitem i obsługą błędu, nie na sam upływ stałej pauzy; okresowe sprawdzanie warunku jest dozwolone. Sprzątaj zasoby także po porażce. Porty procesów serwera wybieraj zgodnie z D-49. (D-84, D-49)
- **Exemplar:** `tests/http.test.mjs`, wyłącznie „raw and encoded traversal cannot expose files outside dist/public”: rzeczywiste żądanie i odmowa. Nie zatwierdza całego pliku ani jego pomocników. (D-85)
- **Command:** as in `unit test`. (D-77)
- **Time limit:** Brak centralnego pliku; lokalne ograniczenia stoją w `tests/http.test.mjs` i `tests/invariants/loop2_invariant_support.py`, a testy procesów także przy swoich wywołaniach. Nie są limitem całego przebiegu; do zmiany wracamy jak w `unit test`. (D-77)

### smoke test

- **Purpose:** Start zbudowanej aplikacji przez jej punkt wejścia lub kontener, gotowość albo prosta odpowiedź; kontrola budowania, konfiguracji i startu, bez dowodu całej gry. (D-81)
- **Files:** `tests/startup.test.mjs` i przypadki `test_*.py` uruchomienia aplikacji lub kontenera w `tests/invariants/` oraz `tests/deploy/`, wśród nich `tests/deploy/test_account_backup_stream.py` (bajty `docker exec` otwierają się jako baza) i `tests/invariants/test_account_save_sqlite_upgrade.py` (krok sprawdzenia w budowaniu obrazu); zasoby, nie katalog, ustalają poziom; przypadki Pythona sprawdzają start procesu i kontenera, nie to, co zbudowana gra liczy lub rysuje (D-83). Włączanie do bramki opisuje Test files in the gate. (D-83)
- **Shape:** as in `unit test`. (D-78)
- **Doubles:** as in `integration test`; start aplikacji i badane połączenie są rzeczywiste. (D-73, D-84)
- **Data:** as in `integration test`. (D-73)
- **Time and randomness:** as in `integration test`. (D-84, D-49)
- **Exemplar:** `tests/invariants/test_account_server_occupied_address.py`, wyłącznie `test_occupied_address_exits_without_reporting_ready`: normalny start, wymuszony zajęty port, błąd bez gotowości, ponowny normalny start. Wzorzec startu i odmowy, nie pełnego HTTP, kontenera ani gry. (D-85)
- **Command:** as in `unit test`. (D-77)
- **Time limit:** Brak centralnego pliku; lokalne ograniczenia stoją w `tests/startup.test.mjs`, `tests/invariants/loop2_invariant_support.py` oraz przy uruchomieniach procesów i kontenerów w testach. Nie są limitem całego przebiegu; do zmiany wracamy jak w `unit test`. (D-77)

### browser test

- **Purpose:** Zbudowana gra ze swoim serwerem, prowadzona w prawdziwym Chromium: układ ekranu, prawdziwe zdarzenia myszy i palca, fokus, ciasteczka i żądania przeglądarki. Tylko dla tego, czego niższy poziom nie pokaże; regułę, którą pokazuje test symulacji albo test na jsdom, sprawdzaj tam. Nowy scenariusz dochodzi z naprawą usterki, którą widać tylko w przeglądarce. Zielony test nie zastępuje obejrzenia zmienionego ekranu. (D-75, D-81, D-88)
- **Files:** `tests/browser/`, pliki `*.test.mjs`; obok pomocniki: `tests/browser/local-game.mjs` uruchamia grę i przeglądarkę, `tests/browser/known-game.mjs` buduje stan gry, `tests/browser/screens.mjs` trzyma po jednym ekranie każdego rodzaju, więc nowy rodzaj ekranu dostaje tam swój wpis. Własny krok bramki opisuje Test files in the gate. (D-83, D-405)
- **Shape:** as in `unit test`; jeden test może przejść kilka ekranów jednej reguły, gdy porażka nazywa ekran i układ. Porażka pomiaru układu podaje ekran, układ, napis albo przycisk oraz wymiary zmierzone i dozwolone. Wyjątek pomiaru wymieniaj z osobna, z decyzją, która go dopuszcza; nie dodawaj ogólnej tolerancji w pikselach, bo ukryłaby następną usterkę. (D-78)
- **Doubles:** Gra, serwer, baza i przeglądarka są rzeczywiste. Zastępuj tylko zdarzenie, które ma się nie udać, i z zewnątrz strony: zgubioną odpowiedź serwera albo usterkę wczytania; gra nie dostaje furtki dla testów. Każdy inny nieobsłużony błąd strony oblewa test, także ten, który gra zapisuje tylko wierszem konsoli; pilnuje tego `onPage`. (D-73, D-84)
- **Data:** Stan gry budują funkcje symulacji i wysyła go zwykłe żądanie zapisu na bazę założoną na ten przebieg. Pomiar ekranów stoi na stanie, w którym postać zna wszystko z danych gry. Test nie wymienia z nazwy treści gry ani jej liczb, poza pierwszą mapą. (D-255, D-691)
- **Time and randomness:** Czekaj na stan strony z limitem, nigdy na sam upływ czasu. Test nie ponawia się sam po porażce, bo ponowienie ukrywa losową porażkę. Naraz działa jedna przeglądarka, a przeglądarka, serwer i baza znikają po przebiegu także po błędzie, bo kilka naraz zabiera pamięć komputera. (D-84, D-49)
- **Exemplar:** `tests/browser/screen-layout.test.mjs`, wyłącznie „the open pick of an action fits the phone layout”: stan zbudowany funkcjami gry, czynność gracza, czekanie na to, co pokazuje strona, i porażka z miejscem i wymiarami. Nie zatwierdza samego pomiaru ani pomocników. (D-85)
- **Command:** as in `unit test`; przebieg pobiera brakującą przeglądarkę. (D-77, D-690)
- **Time limit:** Brak centralnego pliku; lokalne ograniczenia stoją w `tests/browser/local-game.mjs`. Nie są limitem całego przebiegu; do zmiany wracamy jak w `unit test`. (D-77)

## Not tested on purpose

- Kod jedynie przekazujący lub kopiujący dane, bez własnej decyzji: bez osobnego stałego testu; powrót, gdy pojawi się reguła, przekształcenie lub błąd wymagający ochrony. Nie obejmuje granic zaufania. (D-73, D-89)
- Całe ekrany porównywane piksel po pikselu: zmieniony wygląd oglądamy w przeglądarce; powrót przy konkretnej usterce wyglądu lub uzgodnionym wymaganiu dokładnego układu. Reguły wyglądu zachowują istniejące kontrole, a bezpieczeństwo ikon i fontów nie jest wyłączone. (D-87)
- Ścieżki gracza spoza zestawu testów w przeglądarce, który wymienia D-75: ręczne sprawdzenie po zmianie; powrót, gdy zmiana naprawia usterkę, którą widać tylko w przeglądarce: wtedy dochodzi scenariusz. (D-75)
- Prawdziwe zdarzenia, fokus i rysowanie SVG poza tym, co mierzą stałe testy w przeglądarce — przewijaniem pod zakładkami, przeciąganiem reguły, fokusem po zmianie adresu i pomiarem układu: ręczne sprawdzenie w przeglądarce po zmianie, także gdy test idzie na jsdom, który nie dowodzi, że Enter w polu wysyła formularz, że kliknięcie etykiety przenosi fokus ani układu; powrót jak przy ścieżkach gracza. Nie obejmuje granic zaufania. (D-88, D-264)

Autor i recenzent sprawdzają warunek powrotu przy każdej zmianie dotyczącej
wyłączonej kategorii (D-89). Wyłączenie nie pozwala usuwać istniejącego testu
bez uzasadnienia według Changing an existing test. Fonty i podgląd mają
czasowe odstępstwa opisane wyłącznie przy Trust boundaries.

## Examples

### Test z jawnym czasem

`tests/sim/time.test.mjs` pokazuje konkretne wejście i oczekiwany wynik bez
czekania na zegar. Test „1000 ms of real time moves the run on by one game minute”
wywołuje `passRealTime(sent(), 1000)` i sprawdza minutę 1 oraz resztę czasu 0.
Inne przypadki tego pliku obejmują przenoszenie ułamków sekundy i pauzę.
To ilustracja jawnego czasu, nie dodatkowy wzorzec poziomu.

### Testy bez dodatkowej ochrony

Duplikat istniejącego testu, osobny test trywialnego przekazania danych lub
pętla po niemal identycznych danych mogą nie wnosić nowego dowodu. Tabela
nazwanych wariantów jednego zachowania, np. różnych spreparowanych ścieżek,
może pokazywać rzeczywiście różne ryzyka.

## Where in code

- `AGENTS.md`
- `guidelines/coding.md`
- `foundations/glossary.md`
- `assets/icons/`
- `assets/fonts/`
- `assets/sprites/`
- `assets/sprite-variants/`
- `scripts/drawings.mjs`
- `tests/drawings-server.test.mjs`
- `tests/drawing-variants.test.mjs`
- `tests/open-in-browser.test.mjs`
- `tests/view/drawings-modules.mjs`
- `tests/invariants/test_sprite_file_content.py`
- `src/server/`
- `deploy/`
- `scripts/audit_dependencies.py`
- `scripts/kitchen-sink.mjs`
- `scripts/local-start.mjs`
- `package-lock.json`
- `package.json`
- `stryker.config.json`
- `scripts/stryker/parallel-tap-runner.mjs`
- `tests/mutation-test-runner.test.mjs`
- `scripts/test.py`
- `.github/workflows/tests.yml`
- `tests/quality/test_ci_workflow.py`
- `.github/workflows/measure-progression.yml`
- `tests/agent_workflow/test_measure_workflow.py`
- `tests/quality/test_gate_parts.py`
- `tests/quality/test_invariant_processes.py`
- `scripts/docker_gate.py`
- `tests/quality/docker_standin.py`
- `tests/quality/test_docker_gate.py`
- `scripts/test-node-file.mjs`
- `.the-way/gate/run_tests.py`
- `tests/sim/`
- `tests/view/`
- `tests/balance/`
- `tests/browser/`
- `.claude/skills/loop2-play/phone-measure.js`
- `tests/view/page-document.mjs`
- `tests/view/page-setup.mjs`
- `tests/view/memory-limit.mjs`
- `tests/view/memory-limit.test.mjs`
- `tests/invariants/`
- `tests/quality/`
- `tests/deploy/`
- `tests/agent_workflow/`
- `tests/flaky-tests.md`
- `tests/http.test.mjs`
- `tests/transport.test.mjs`
- `tests/account-storage.test.mjs`
- `tests/account-mail.test.mjs`
- `tests/passwords.test.mjs`
- `tests/account-api.test.mjs`
- `tests/password-measurement.test.mjs`
- `tests/craftsman-sprites.test.mjs`
- `tests/cook-sprites.test.mjs`
- `tests/scene-stills.test.mjs`
- `tests/mage-sprites.test.mjs`
- `tests/ready-hands.test.mjs`
- `tests/node-script-support.mjs`
- `tests/startup.test.mjs`
- `tests/account-backup.test.mjs`
- `tests/account-database-check.test.mjs`
- `tests/account-owner.test.mjs`
- `tests/owner-routes.test.mjs`
- `tests/account-database-check-standin.mjs`
- `tests/deploy/backup_script_support.py`
- `tests/deploy/test_account_backup_stream.py`
- `tests/deploy/test_loop2_backup.py`
- `tests/deploy/test_loop2_deploy_dump.py`
- `tests/deploy/test_loop2_log_storage.py`
- `tests/deploy/test_loop2_watch.py`
- `tests/deploy/test_loop2_watch_message.py`
- `tests/deploy/watch_script_support.py`
- `tests/deploy/test_check_address_workflow.py`
- `tests/deploy/test_restore_trial.py`
- `tests/deploy/restore-trial-docker-standin.mjs`
- `tests/invariants/test_account_save_sqlite_upgrade.py`
- `tests/invariants/test_account_save_backup_encrypted.py`
- `tests/invariants/test_account_save_backup_failure_notice.py`
- `tests/sim/traits.test.mjs`
- `tests/sim/time.test.mjs`
- `tests/invariants/test_account_server_occupied_address.py`
- `tests/invariants/loop2_invariant_support.py`
- `tests/invariants/test_icon_file_content.py`
- `tests/invariants/test_local_start_access.py`
- `tests/invariants/test_loop2_deploy_trigger_input.py`
- `tests/invariants/test_node_script_rules.py`
- `tests/invariants/test_python_script_rules.py`
- `tests/invariants/script_rules_support.py`
- `tests/quality/test_audit_dependencies.py`
- `tests/quality/test_node_test_selection.py`
- `tests/quality/test_test_gate.py`
- `tests/quality/test_mutation_test_selection.py`
