# Testing guidelines — loop2

- **Discipline:** testing
- **Applies to:** simulation · browser-view · account-server · build-tools · balance-tools · deployment · agent-workflow · test-helpers

## When to read

Przed napisaniem lub zmianą testu; przy przeglądzie porównaj test z tymi zasadami.
Ogólne kontrole jakości kodu nadal określa `guidelines/coding.md` (D-28).
Przyjęty szablon przypiętego the-way określa D-73; jego jedenaście odstępstw
to D-74, D-75, D-76, D-77, D-78, D-79, D-82, D-163, D-235, D-273 i D-422.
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
|---|---|
| unit test | D-81 |
| integration test | D-81 |
| smoke test | D-81 |

Znaczenia „unit test” i „integration test” stoją w `foundations/glossary.md`.
Poziom wynika z zasobów używanych przez test, nie z katalogu.

| Part | Where its complexity lies |
|---|---|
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
|---|---|
| Czy regułę lub obliczenie można wykonać bez sieci, plików i przeglądarki? | Stały unit test. |
| Czy zdanie ma być prawdziwe dla wszystkich danych, np. operacja daje się odwrócić albo zachowuje ograniczenie po każdym kroku? | Rozważ dane generowane tylko po wskazaniu reguły gry i konkretnego ryzyka wielu kombinacji, którego kilka czytelnych przykładów nie chroni; potrzebujące tego zadanie wybiera narzędzie i koszt utrzymania (D-74). |
| Czy kod rozmawia z własnymi plikami, bazą lub lokalnym serwerem? | Integration test rzeczywistej operacji, jednej zależności naraz. |
| Czy kod rozmawia z cudzą usługą? | Dla rejestru npm kontrolowane odpowiedzi wymuszają błędy w testach audytu, a prawdziwy audyt w bramce sprawdza format odpowiedzi bez osobnego testu zgodności (D-79, D-33). Dla SMTP Outsidera kod wysyłający pocztę jest testowany jako integration test na prawdziwym serwerze SMTP uruchomionym na pętli zwrotnej (port 0), a trasy wysyłające pocztę z podstawionym nadawcą wiadomości, którego wybrane wyniki dowodzą reakcji tras, nie wysyłki; żaden test nie łączy się z `outsider.mikr.us`, a dostarczenie z wdrożonego kontenera do zewnętrznej skrzynki sprawdza człowiek (D-163). Dla Strychu i usługi `pusher` kod, który z nimi rozmawia, czyli skrypt kopii bazy (D-231) i skrypt czuwania `deploy/loop2-watch` (D-356, szew `tests/deploy/watch_script_support.py`), nie ma testu zgodności i żaden test ich nie dotyka: reakcje skryptów pokazują podstawione narzędzia (skryptu kopii: `docker`, `age`, `rsync`, `pusher`; skryptu czuwania: `docker`, `pusher`, `flock`, `date`), których wynik dowodzi reakcji, nie dostarczenia pliku ani wiadomości; zgodność z nimi sprawdza człowiek uruchamiający skrypt na serwerze, gdy zmienia się sposób rozmowy któregokolwiek z tych skryptów z nimi, a zgodność z `pusher` także wtedy, gdy zmienia się rozmowa skryptu czuwania (D-235). |
| Czy błąd może leżeć w konfiguracji lub połączeniu części? | Smoke test po budowaniu, sprawdzający start gotowej aplikacji. |
| Czy to ścieżka gracza, której awarię nazwie „gra nie działa”? | Ręczna kontrola zmienionej ścieżki i ocena warunku powrotu do automatyzacji (D-75). |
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
dopiero potem test z niego korzysta. Komentarz, który niesie informację ważną dla
kodu, przenosi ją do fundamentu; komentarz bez takiej informacji się nie pisze —
kod ma być zrozumiały sam, a 2 + 2 = 4 nie potrzebuje źródła. Komentarz testu nie
wskazuje dokumentu spoza fundamentu. Recenzent pyta przy każdym sprawdzeniu:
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

- **Decision:** D-73 · D-76 · D-86 · D-96 · D-97 · D-99 · D-100 · D-102 · D-103 · D-104 · D-105 · D-109 · D-110 · D-111 · D-137 · D-139 · D-155 · D-156 · D-160 · D-161 · D-163 · D-202 · D-204 · D-206 · D-209 · D-210 · D-231 · D-235 · D-27 · D-33 · D-45 · D-46 · D-09 · D-10 · D-11 · D-13 · D-237 · D-281 · D-222 · D-224 · D-225 · D-226 · D-255 · D-258 · D-273 · D-355 · D-356 · D-399 · D-400 · D-401 · D-402 · D-410 · D-411 · D-413 · D-112 · D-435 · D-436 · D-430 · D-431 · D-441 · D-486
- **Invariant:** icon-file-content · public-file-access · account-session-authorization · blocked-account-access · player-save-isolation · save-version · account-mutation-request-guards · account-request-transport · account-attempt-limits · account-attempt-tracking · email-confirmation-link · unblock-restores-no-link · account-message-limits · account-email-nodemailer-starttls · account-startup-configuration · dependency-audit-refusal · font-file-provenance · preview-server-access · loop2-deploy-trigger-input · password-reset-verified-email · password-reset-link · password-reset-ends-sessions · account-save-backup-encrypted · local-start-access · sprite-file-content · browser-failure-report · loop2-deploy-log-dump · failure-watcher-message · previous-save-slot · previous-save-programs-reader · owner-panel-authorization · page-address-fragment · deploy-workflow-input · judging-cache-reading · descriptions-setting-reading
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

| Granica z mapy | Reguła i bezpośrednie sprawdzenie |
|---|---|
| `assets/icons/` | `icon-file-content`: spreparowane prawdziwe pliki, `tests/invariants/test_icon_file_content.py`, przypadek `test_control_the_scan_flags_each_forbidden_form`. |
| `src/browser/sim/saved-game.ts` | `save-version`: spreparowane dokumenty odrzucane w całości, w `tests/sim/saved-game.test.mjs`: przypadki „a document of another version is refused as version, whatever its game holds”, „a document whose character's archetype the data lacks is refused as archetype”, „a value that is no object with a whole version is refused as shape”, „a crafted document of the current version is refused whole as shape” oraz „no value a document can hold, at any place of it, throws out of the load”; od wersji 13 także przypadek „the document of version 12 is refused as version, whatever its game holds”, od wersji 14 także przypadek „the document of version 13 is refused as version, whatever its game holds”, od wersji 15 także przypadek „the document of version 14 is refused as version, whatever its game holds”, od wersji 16 także przypadek „the document of version 15 is refused as version, whatever its game holds”, od wersji 17 także przypadek „the document of version 16 is refused as version, whatever its game holds”, od wersji 18 także przypadek „the document of version 17 is refused as version, whatever its game holds”, od wersji 19 także przypadek „the document of version 18 is refused as version, whatever its game holds”, od wersji 20 także przypadek „the document of version 19 is refused as version, whatever its game holds”, od wersji 21 także przypadek „the document of version 20 is refused as version, whatever its game holds”, a w przypadku spreparowanego dokumentu bieżącej wersji jego wpisy o licznikach ciosów (licznik poniżej 0, ułamkowy, poza liczbami bezpiecznymi, niebędący liczbą, nieskończony, tekst, `null`, na granicy i ponad granicą ciosów broni, brak patyka wśród liczników, tłuk wśród liczników, przedmiot niebędący bronią albo spoza danych wśród nich, własne `__proto__` i klucz `constructor` obok broni i w miejscu tłuka, liczniki brakujące, `null`, lista albo jedna liczba u postaci, postaci przejścia, postaci pętli i w wyniku walki), o znaku pękniętej broni (brak znaku, znak niebędący wartością logiczną, znak przy turze „Załóż”, „Ucisk”, kopnięcia, odskoku i przy wymianie bez czynności postaci), o ciosie bez przedmiotu albo z przedmiotem niebędącym bronią, o dawnym rodzaju ciosu wśród rodzajów czynności oraz o tłuku, sznurze i kamieniu w miejscu wyposażenia, do którego nie pasują. Miejsce „Plecy” (D-456, od wersji 19) pilnują w tym samym przypadku spreparowanego dokumentu bieżącej wersji wpisy tablicy `CRAFTED`, po jednym dla wyposażenia postaci drużyny („a character's gear …”), przebiegu mapy („the map run's gear …”), przebiegu pętli („an earning loop's gear …”) i wyniku walki („a combat result's gear …”): „… with „nosidło ze skóry”, which fits „Plecy” alone, in a pocket”, „… with „nosidło ze skóry”, which fits „Plecy” alone, on the head”, „… with a bandage, which fits a pocket, on „Plecy””, „… with a stick, which fits the main hand, on „Plecy””, „… with moss, which fits no slot, on „Plecy”” i „… with „Plecy” missing”; w wyposażeniu przebiegu mapy trzy wpisy z innym przedmiotem na „Plecy” odrzuca też wysokość plecaka. Plecak ponad swoją wysokością (D-64), 20 z „nosidło ze skóry” na „Plecy” i 15 bez niczego, pilnują tamże wpisy „the map run's backpack of 21 pieces, above its height with „nosidło ze skóry” on „Plecy””, „the map run's backpack of 16 pieces, above its height with nothing on „Plecy””, „an earning loop's backpack of 16 pieces, above its height with nothing on „Plecy””, „an earning loop's backpack of 21 pieces, above its height with „nosidło ze skóry” on „Plecy””, „a combat result whose backpack holds 16 pieces, over the carrying capacity”, „a combat result whose backpack holds 16 sticks”, „a combat result's backpack of 21 pieces, above the height with „nosidło ze skóry” on „Plecy” of its map run”, „what it entered with of a count above the carrying capacity”, „what it entered with of counts summing above the carrying capacity”, „what it entered with of a count above the height with „nosidło ze skóry” on „Plecy”” i „what it entered with of counts summing above the height with „nosidło ze skóry” on „Plecy””. Mapy, które każda postać sama rozwiązała, i znak postaci w przejściu ręcznym (D-489, D-490, od wersji 20) pilnują w tym samym przypadku wpisy tablicy `CRAFTED`: listy map postaci (brakująca, tekstem, `null`, mapa dwa razy, mapa spoza danych, dziura w liście, mapa spoza map rozwiązanych konta), pętla na mapie, której jej postać nie rozwiązała, oraz znak `characterCompletedMap` (brakujący, nie logiczny, niezgodny z listą postaci, ustawiony bez znaku mapy rozwiązanej, a po domknięciu przy mapie, której lista postaci nie ma). Podpowiedzi samouczka (D-482) w tym samym przypadku spreparowanego dokumentu bieżącej wersji pilnują wpisy `hints …` tablicy `CRAFTED` w `tests/sim/saved-game.test.mjs`, na przykład „hints with a hint twice” (podpowiedź dwa razy, podpowiedź spoza danych, nazwa w innej wielkości liter, liczba zamiast nazwy, `shown` jako tekst albo obiekt, dziura w liście, klucz obcy, `restored` jako tekst, liczba albo `null`). Granice tych samych liczników i znaku sprawdzają w `tests/sim/weapon-wear.test.mjs` przypadki „a count of blows at its weapon's limit, below 0, fractional, beyond the safe integers or no number, a weapon missing or another item counted is refused as shape, at each of its places” i „the mark of a broken weapon of a turn is a boolean, and only a strike holds it true”. Egzemplarze broni trzymanej egzemplarzami (D-471, od wersji 14) pilnuje `tests/sim/saved-game-pieces.test.mjs`, przypadkami odmowy całego dokumentu jako `shape`: „a crafted piece, or a holder of pieces with a key missing or one more, is refused whole as shape” (rodzaj, który dane liczą w sztukach albo nie znają, liczby ułamkowe, ujemne albo poza zakresem, w tym ciosy równe 0, zużycie ułamkowe, ujemne, równe ciosom egzemplarza albo wyższe i egzemplarz bez zużycia); „a count of clubs one above or one below the pieces a holder lists, or a piece more or less than its count, is refused whole as shape, in each holder” (liczba egzemplarzy rodzaju różna od liczby egzemplarzy w miejscu: skrzynce, plecaku przebiegu, plecaku wyniku walki i wyposażeniu); „a hand that names the club with no piece, an empty hand with a piece, and a piece of the club under the stick are each refused whole as shape, in each gear”; „the counts of blows hold the stick alone: a count of the club among them, or none of the stick, is refused whole as shape, at each place”. Liczby egzemplarza według rodzaju (D-469, D-471), czyli obrażenia i ciosy broni, izolację i minuty ubrania, redukcję i ciosy tarczy, pilnują w tym samym pliku przypadki odmowy całego dokumentu jako `shape`: „a club whose numbers are those of clothing or of a shield is refused whole as shape, at each place” i „a piece of clothing or a shield with the numbers of another kind, a number outside its range or a wear at its limit is refused whole as shape, at each place” (liczby innego rodzaju, liczba brakująca albo dodana, izolacja poniżej 0, powyżej 100, ułamkowa albo tekstem, minuty równe 0, ułamkowe albo poza liczbami bezpiecznymi, redukcja poniżej 0 albo ułamkowa, ciosy tarczy równe 0, zużycie równe minutom ubrania albo ciosom tarczy lub wyższe); wartości na krańcach, które wczytanie przyjmuje, pokazuje przypadek „a piece of clothing and a shield load at the edges of their numbers, with a wear below the minutes of the clothing and the blows of the shield”. Ubranie i tarczę kładą te przypadki na wierszach kaftana z włókna i tarczy ze skóry. Sztukę ubrania albo tarczy w miejscu wyposażenia, do którego nie pasuje, pilnuje w tym samym pliku przypadek odmowy całego dokumentu jako `shape`: „a piece of clothing or the shield in a slot it does not fit is refused whole as shape, in each gear”. Liczby narzędzia, czyli skrócenie i użycia (D-469, D-471), pilnują w tym samym pliku przypadki odmowy całego dokumentu jako `shape` i przypadki na krańcach: „a tool kept piece by piece loads at the edges of its numbers, with a wear below its uses” (skrócenie i użycia od 1, zużycie poniżej użyć), „a tool kept piece by piece with no shortening or use, a fractional or text number, or a wear at its uses is refused whole as shape”; toporek, pierwsze narzędzie, pilnują przypadki „a toporek kept piece by piece loads at the edges of its numbers, with a wear below its uses, in each place” i „a toporek with the numbers of another kind, a number outside its bounds or a wear at its uses is refused whole as shape, at each place” (liczby tłuka, liczba brakująca albo dodana, skrócenie i użycia równe 0, skrócenie ułamkowe, użycia tekstem albo poza liczbami bezpiecznymi, zużycie równe użyciom, wyższe albo poniżej 0), w każdym miejscu, w którym toporek może stać: skrzynce, plecaku przebiegu, plecaku wyniku walki oraz kieszeni postaci drużyny, przebiegu i wyniku walki. To, co zostawiają czary maga w stanie gry (D-58, D-140, D-146, od wersji 15), pilnuje `tests/sim/saved-game-spells.test.mjs`, przypadkami odmowy całego dokumentu jako `shape`: „a crafted Otulina, result, lost turn or nature energy of a result is refused whole as shape” (Otulina w przebiegu mapy i w wyniku walki z minutami albo ciosami równymi 0, ujemnymi, ułamkowymi, poza liczbami bezpiecznymi, nieliczbowymi, tekstem albo `null`, o jeden ponad największą liczbą minut albo ciosów, jaką dają dane, postaci spoza zamkniętej listy, bez postaci, z kluczem obcym albo z kluczami obu postaci razem, z własnym `__proto__`, bez klucza; wynik spoza listy, tura utracona z kluczem brakującym albo dodanym, tura bez klucza czynności stworzenia, energia wyniku ponad granicą, poniżej 0, nieliczbowa, tekstem, `null` albo brakująca, klucz ucieczki dodany do wyniku albo przebiegu); „a turn of „Zawierucha” of a character that did not buy its branch is refused whole as shape, and „Iskra” and „Podmuch” need no branch”; „a crafted turn of a spell of combat is refused whole as shape”; „an ordinary spell loads as the activity going on, and a spell of combat there is refused whole as shape”; „a record of minutes with a count for a spell of combat is refused whole as shape”; „a crafted order of the turns or a turn with no action of the creature where none can stand is refused whole as shape” (kolejność z postacią pierwszą bez „Rozbłysku”, kolejność niebędąca wartością logiczną, tura bez czynności stworzenia tam, gdzie żadna kolejność jej nie daje); granice tych wartości wobec umiejętności postaci przebiegu mapy pilnuje `tests/sim/saved-game-spells-cast.test.mjs`, przypadkami, w których dokument z własnych zapisów gry wczytuje się z powrotem, a spreparowany jest odrzucany w całości jako `shape`: „the Otulina „Otul” casts loads back at its most, and a minute more, or blows the character did not buy, is refused whole as shape” (minuty o jedną ponad to, co dają dane i kupione rangi „Dłuższa otulina”, w przebiegu mapy i w wyniku walki; ciosy u postaci bez „Druga skóra”; ciosy ponad 3 z nią; ciosy przy kupionej gałęzi innego drzewa), „an encounter whose turns „Zawierucha” took loads back, and a lost turn in an encounter with no „Zawierucha” is refused whole as shape” (tura utracona w starciu bez tury „Zawierucha” postaci) i „a turn of „Podmuch” or „Zawierucha” loads back with no damage, and with any damage is refused whole as shape” (obrażenia różne od 0 w turze czaru bez obrażeń); oraz przypadki, w których żadna wartość dokumentu nie rzuca z wczytania: „no value a document can hold, at any place of what the spells leave, throws out of the load”, „no value a document can hold, at the order of the turns or in a turn with no action of the creature, throws out of the load” i „no value a document can hold, at any place of a turn of a spell of combat, throws out of the load”. To, co na mapie wygaszającej umiejętności (D-120) dałyby tylko one, wczytanie odrzuca w całości jako `shape`; pilnuje tego `tests/sim/saved-game-suppression.test.mjs`, przypadkami „a map run on Martwa strefa that holds what only a suppressed skill gives is refused whole as shape, and on Las — jar it loads” i „the minutes of a spell in the record of a manual map run on Martwa strefa, and practice of a spell tree gathered at its earning loop, are refused whole as shape”, w których ten sam stan na Las — jar się wczytuje, przypadkiem „no value a document can hold, at any place the load compares with the suppressed skills, throws out of the load” i przypadkiem „the map runs the game makes on Pustkowie and on Martwa strefa, manual and of an earning loop, going on and ended, load back as they were” (D-386). Czynność skończoną w minucie ukończenia przebieg trzyma jako bieżącą, a postać takiego ruchu stoi na polu, na które szła (D-71, D-386): przypadek „a map run completed in the minute in which a walk ended loads back, and its walk heading elsewhere is refused whole as shape” tamże przyjmuje taki dokument i odrzuca ruch trwający na własnym polu postaci albo skończony na pole obok. Dokument bieżącej wersji, który niesie „nosidło ze skóry” na „Plecy” postaci i jej przebiegu mapy, plecak ponad 15 sztuk i minuty „Wyrzuć”, wczytuje się z powrotem, przypadek „the document of the current version holds „nosidło ze skóry” on „Plecy” of a character and of its map run, a backpack above 15 pieces and minutes of „Wyrzuć”, and the load gives them back” w `tests/sim/saved-game.test.mjs`. |
| `src/browser/sim/previous-programs.ts` | `previous-save-programs-reader`: spreparowane dokumenty, także każda wartość, jaką dokument może nieść, w każdym miejscu dokumentu, w `tests/sim/previous-programs.test.mjs`: przypadki „a document of each readable version, the current one included, gives its programs in order, a program without a trip plan skipped and named” (po dokumencie każdej wersji od 1 do 21, a 21 jest bieżącą), „an item with a key besides those of the items of its version is skipped and named, and the others go on”, „an item of a document of version 9 holds the content revision, which is neither read nor checked, and the result has no revision to pull”, „an item of a document of version 9 without the content revision, and one of a version from 1 to 8 with it, is skipped and named”, „an item whose name is spaces or is no text is skipped and named by its place on the list”, „a program naming an action, a resource or an item the data lacks is skipped; refusing one refuses no other”, „the name read is trimmed of the white space at its start and end”, „the id of an item is neither used nor checked”, „no value a document can hold, at any place of it, throws out of the reading, and the document is left as it was”, „a document, a game or an item that is undefined, a Map or a class instance is not a plain object, and one with no prototype is”, „a very deep value at a place of the document and a very long list of items are read without error”, „the result shares nothing with the document: a later change of the document leaves it as it was”, „nothing of the document beside its version, its game's programs and the items' name and program is read” oraz „an error that is no refusal of the check propagates out of the reading”. Przekład dawnej czynności przed sprawdzeniem edytora (D-401) pilnują przypadki „a program of a document of version up to 12 with the former „Uderz — patyk” is read and appended with the strike with the stick as its target, and with exactly its content otherwise” (dawny rodzaj przełożony), „a program of a document of version 13 holding the former „Uderz — patyk” is skipped and named, and one holding the strike with a weapon as its target is read” (granica wersji), „a field of the former strike beyond its kind is dropped, and the program is appended with the strike with the stick alone” (dodatkowe pola odrzucone), „a program of a version up to 12 holding an action the translation does not name is still skipped and named, whatever else it holds”, „no value a document can hold, at any place of a program holding the former strike, throws out of the reading” oraz „a document frozen all the way down, holding the former strike, is read without error and is left holding it, and the result shares no action with the translation” (wartości wrogie) w tym samym pliku. Przekład trzech czasowników z celem, które dawne programy mają bez celu (D-443), pilnują przypadki „a program of a document of version up to 15 with the former „Zjedz — jagoda” is read and appended with the eat with the berry as its target, and with exactly its content otherwise”, „a program of a document of version up to 15 with the former „Zasil — ognisko” or „Zapal — patyk” is read and appended with the verb and the stick as its target”, „a program of a version 16 document holding one of the three verbs with no target is skipped and named, and one holding it with its target is read as it stands”, a także ten sam przypadek dla bieżącej wersji „a program of the current-version document holding one of the three verbs with no target is skipped and named, and one holding it with its target is read as it stands”, „a former verb beyond its kind is dropped, and the program is appended with the verb and its item as its target alone” i „no value a document can hold, at any place of a program holding one of the former verbs, throws out of the reading, and the document stays as it was”. Program bieżącej wersji trzymający „Wyrzuć — {rzecz}” wczytuje się i dopisuje dokładnie tą treścią, przypadek „a program of the current version holding „Wyrzuć — {rzecz}” is read and appended with exactly that content”. Odmowę wersji i kształtu (`save-version`) pilnują przypadki „a document of another version or with no whole version is unreadable” i „a value that is no document, or has no game, no program list or a list with a hole, is unreadable” w tym samym pliku. |
| `src/browser/view/judging-cache.ts` | `judging-cache-reading`: spreparowane wartości i klucze w pamięci przeglądarki, na podstawionych magazynach (z mapy, odmawiający zapisu, rzucający przy każdym wywołaniu i żaden), w `tests/view/judging-cache.test.mjs`: przypadki „a stored value that is … reads as none, throws nothing and stays where it is” (po jednym na każdą wartość tablicy: pusta, niebędąca JSON-em, urwana, `null`, liczba, napis, lista, obiekt bez któregoś z sześciu pól, także wartość z dokładnie tymi czterema polami, które miała wersja 1, i z tymi pięcioma, które miała wersja 2, z jednym polem więcej, z polem `__proto__` albo `constructor`, z jedenastoma i trzynastoma wynikami, z nieznaną literą, z przedmiotem spoza danych albo nazwanym dwa razy, z liczbą sztuk 0, ujemną, ułamkową, niebędącą liczbą bezpieczną, z wersją treści poniżej 0 albo poza liczbami bezpiecznymi, z odciskiem treści niebędącym tekstem (`null`, liczba, lista, obiekt, wartość logiczna) albo tekstem innej postaci niż szesnaście małych cyfr szesnastkowych (pustym, z piętnastoma, siedemnastoma i dziewięciuset cyframi, z dużymi literami, z literą za f, ze znakiem minus, z odstępami, z końcem wiersza, z przedrostkiem 0x), z numerem pokolenia poniżej 1 albo poza liczbami bezpiecznymi, z liczbą zmian wyposażenia poniżej 0, ułamkową, będącą tekstem, `null`, listą albo wartością logiczną, poza liczbami bezpiecznymi albo za dużą na liczbę (`1e400`), oraz wartość poprawna, ale dłuższa od granicy), „a stored count of gear changes that is no whole number from 0 reads as none even against a game whose character holds that very value” (liczba poniżej 0, ułamkowa, tekst i `null`, czytane ze stanem gry, którego postać trzyma tę samą wartość, żeby odrzucić je mogło tylko sprawdzenie postaci wartości, nie różnica liczb), „a storage that answers a reading with no text reads as none”, „a value that holds every field of the form builds a record of its own: nothing the parse made is handed on”, „a judging of another account, of another game of the account or under a key of another version of the form is never read”, „a value of version 1 under its key, which holds no fingerprint, is neither read, written nor removed, at an opening of any kind”, „an account whose identifier holds the separator of a key shares no judging with another account”, „a write the storage refuses leaves the judging for the open page, removes the stored value of its triple, and throws nothing”, „a write the storage refuses and a removal it refuses too still leave the judging for the open page”, „a write that succeeds after a refused one takes the triple out of the page's memory, so the storage answers again”, „a storage whose every call throws opens, takes and gives a judging for the open page, and throws nothing”, „no storage at all keeps a judging for the open page alone”, „a page whose window refuses its storage gives none, and one that gives it gives that storage”, „opening a game removes the values of the same account under the moment of another game, and leaves other accounts' and other versions'”, „a game built after a refused save has every value of this game removed too, and other accounts' left” oraz „opening with a storage that refuses to list its keys or to remove a value throws nothing and still reads”. Liczbę zmian wyposażenia postaci, którą wartość oceny trzyma (D-463), i jej porównanie z liczbą ze stanu gry pilnuje `tests/view/judging-cache-gear.test.mjs`, na tym samym podstawionym magazynie, a wejście do Map na ekranie zbudowanym na jsdom: przypadki „a judging is stored with the count of its character in the game state it read, and with 0 for a character that state lacks”, „a judging stands only while the character's count in the state at hand equals the stored one, and the value stays in the storage”, „a change of the gear of a character takes its judgings on every map and no other character's”, „a cache opened anew on the same storage reads a judging at the same count, and none at another”, „a judging of a character the state at hand does not hold reads as none”, „a judging kept for the open page after a refused write is read against the count too”, „a value under a key of version 2 is neither read, written nor removed, at an opening of any kind”, „the opening removes the values of this game whose count stands above that of their character in the loaded game, and keeps one equal or below”, „the opening removes a value above the count of its character where the game no longer holds its program, and another account's value above it stays”, „the opening throws nothing where a value above the count cannot be removed” oraz przypadek ekranu, w którym znak oceny schodzi po zmianie wyposażenia gracza i staje znów przy następnej ocenie. Ten sam moduł czyta też rekord z D-440, drugą rodzinę wartości zapisanych obok ocen, pod własnym kluczem i z własną wersją (D-441); jego odczyt pilnuje `tests/view/judging-cache-record.test.mjs`, na tych samych podstawionych magazynach: przypadki „a stored value that is … reads as none, throws nothing and stays where it is” (po jednym na każdą wartość tablicy: pusta, niebędąca JSON-em, urwana, `null`, liczba, napis, lista, obiekt bez któregoś z trzech pól albo z jednym więcej, z polem `__proto__` albo `constructor`, z liczbą ujemną, ułamkową, niebędącą liczbą bezpieczną albo ponad całym zdrowiem stworzenia, ze zdrowiem poniżej 1, z ciosem poniżej 0, także poprawna, ale dłuższa od granicy), „a storage that answers a reading with no text reads as none”, „a bad value under the key is replaced by the next offer, and a record of the stored form is never lowered by one that is bad”, „an offer of … stores nothing and throws nothing” (po jednym na każdą ofiarowaną liczbę albo stworzenie, których gra nie da), „a record of another account, of another game of the account or under a key of another version is never read, written or removed”, „an account whose identifier holds the separator of a key shares no record with another account”, „a write the storage refuses leaves the record for the open page, leaves the stored record where it is, and throws nothing” i trzy przypadki odmowy magazynu po nim, „opening a game removes the records of the same account under the moment of another game, and leaves other accounts', other versions' and the judgings'” oraz „opening with a storage that refuses to list its keys or to remove a value throws nothing and still reads”. Wartości, które ktoś zapisał w pamięci przeglądarki, czyta tylko ten moduł; usuwanie wartości ponad wczytaną grą (D-441) sprawdzają przypadki bez oznaczenia niezmiennikiem, „a value above the loaded game's content revision, or above its generation number, is removed at the opening, and one equal or below is kept” i przypadki po nim w tym samym pliku, także wartości pod numerem programu albo postaci, którego wczytana gra jeszcze nie nadała, oraz przypadek „a value whose program the loaded game no longer holds is removed where its generation stands above its character's, and one whose character it no longer holds where its content revision stands above its program's”. |
| `src/browser/view/descriptions-setting.ts` | `descriptions-setting-reading`: spreparowane wartości w pamięci przeglądarki pod kluczem ustawienia przełącznika „Opisy” i pod innym kluczem, na podstawionych magazynach (z mapy, odmawiający zapisu, rzucający przy każdym wywołaniu i żaden) oraz na oknie, którego pamięć rzuca przy sięgnięciu, w `tests/view/descriptions-setting.test.mjs`: przypadki „a stored value that is not the one written for off reads as on and throws nothing” (po jednym na każdą wartość tablicy: pusta, „off” pisane wielkimi literami albo z odstępem lub końcem wiersza, słowo tego samego sensu, `0`, `null`, JSON, obcięta i wydłużona, wartość dla „on” i tekst długi na milion znaków; wartość zostaje w pamięci), „a value under another key, and a storage that answers with no text, read as on”, „a storage whose every call throws opens on, takes a change for the open page, and throws nothing”, „a write the storage refuses leaves the change for the open page and the stored value as it was, and throws nothing”, „no storage at all keeps the switch for the open page alone, on at the start” oraz „a window whose storage throws at the reach gives no storage, and the switch stands on”. Wartość pod kluczem ustawienia czyta tylko ten moduł, a że przełącznik zapamiętany w przeglądarce trwa po przeładowaniu strony, sprawdzają przypadki bez oznaczenia niezmiennikiem w tym samym pliku. |
| `assets/fonts/` | `font-file-provenance`: przegląd pochodzenia z wydania github.com/vercel/geist-font; czasowe odstępstwo D-76. |
| `assets/sprites/` | `sprite-file-content`: przegląd, że budowanie kopiuje z `assets/sprites/` tylko pliki PNG zawierające same piksele i tylko do tego, co pisze `npm run build`; czasowe odstępstwo D-273. |
| `src/browser/view/screen-address.ts` | `page-address-fragment`: spreparowane fragmenty adresu strony, w `tests/view/screen-address.test.mjs`: przypadki „a fragment with … reads as no screen” (po jednym na każdy fragment tablicy: zakodowany, pisany wielkimi literami, z nazwą właściwości prototypu zamiast mapy, z fragmentem linku z poczty) oraz przypadki „a map run screen with no map run of its character gives the character's screen”, „a map run screen of a character with no map run, but with another's, gives the character's screen”, „a map run screen of a number no character carries gives Siedziba”, „a character screen of a number no character carries gives Siedziba”, „a program screen of a number no program carries gives Programy”, „no screen named gives Siedziba”, „a map off the list of open maps gives Siedziba: a map whose opening map is not solved” i „a player's address of the list of accounts opens Siedziba”. |
| `src/browser/view/email-confirmation.ts` | `page-address-fragment`: w `tests/view/email-confirmation.test.mjs` przypadek „the fragment's token is read, and a fragment without one yields none” (token oddany tak, jak stoi w adresie, także pusty, z odstępem i zakodowany, a fragment innej postaci nie daje żadnego) oraz „a definitive answer, confirmed or the link refused, sends the token once and clears the fragment”. To, że token idzie w treść żądania, sprawdza przypadek „each call sends its documented method, relative path and JSON body” w `tests/account-api.test.mjs`, oznaczony `account-client-requests`; ocenia go serwer (`email-confirmation-link`). |
| `src/browser/view/password-reset.ts` | `page-address-fragment`: w `tests/view/password-reset.test.mjs` przypadek „the fragment's token is read as it stands, and any other fragment yields none” (token oddany tak, jak stoi w adresie, także pusty, z odstępem i zakodowany, a fragment innej postaci, także linku potwierdzającego, nie daje żadnego). Krok od fragmentu adresu do żądania formularza dowodzą dwa przypadki w `tests/view/account-screen.test.mjs`, bez oznaczenia niezmiennikiem: „a sent form waits with its fields and „Anuluj” locked, sends the token and both passwords once and keeps the fragment” (strona uruchomiona z adresem linku resetu, formularz wysłany, klient dostaje `setPassword` z tokenem z adresu i z oboma hasłami, jeden raz) i „a sent „Ustaw nowe hasło” waits with the whole card locked, sends the token and both passwords once and keeps the fragment” (to samo na karcie konta dostającej token z linku). Treść żądania z tokenem sprawdza `account-client-requests`, a jego ocenę przez serwer `password-reset-link`. |
| `src/server/` | Spreparowane żądanie nie zmienia tego, co niesie wiersz logu (D-252; bez niezmiennika): przypadek „every failure the server handles leaves a line of its kind, code and place, with the account's number, and no text of the error or the request” w `tests/http.test.mjs`. Odmowa polecenia kopii bazy (D-231; bez niezmiennika): przypadek „without the one fixed word, or with anything else, the command refuses before it opens the database and prints nothing to standard output” w `tests/account-backup.test.mjs`, na prawdziwych plikach SQLite; przypadek „a missing database file creates nothing and ends with its own code” tamże; przypadek „a file in which the server set up no tables is refused with the code of a missing file, writes nothing in it and leaves nothing on standard output” tamże, dla pustego pliku, pliku niebędącego bazą SQLite i bazy SQLite bez numeru wersji, a dla polecenia blokady konta (D-436, D-137; bez niezmiennika) przypadek „the operator's command refuses a file in which the server set up no tables with the code of a missing file, and writes nothing in it” w `tests/account-storage.test.mjs`, dla polecenia uprawnienia do poprzedniego zapisu (D-436, D-400; bez niezmiennika) przypadek „the previous-save command refuses a file in which the server set up no tables with the code of a missing file, and writes nothing in it” tamże, a dla polecenia roli właściciela (D-436, D-410; bez niezmiennika) przypadek „the role command refuses a file in which the server set up no tables with the code of a missing file, and writes nothing in it” w `tests/account-owner.test.mjs`; baza nowszego schematu zostaje takim plikiem, jakim była, razem z trybem dziennika: przypadek „opening a database of an unknown newer schema refuses it and leaves the file as it was, its journal mode included” w `tests/account-storage.test.mjs`, oznaczony `account-database-schema`. `public-file-access`: przypadek „raw and encoded traversal cannot expose files outside dist/public” w `tests/http.test.mjs`. `account-session-authorization`: przypadki „a stored session alone selects the account, whatever identifier the request supplies” oraz „absent, tampered, unknown, expired and deleted sessions authorize neither lookup nor logout” w `tests/http.test.mjs`, na prawdziwym HTTP i SQLite. `blocked-account-access`: przypadki „no session of a blocked account authorizes lookup or logout, in any browser, also after unblocking” oraz „a blocked account's correct password gets its own refusal and no session, a wrong one the common message, and only the wrong one counts” w `tests/http.test.mjs`, na prawdziwym HTTP i SQLite. `account-session-authorization` i `blocked-account-access` dla tras zapisu stanu gry: przypadki „no session, a forged or removed session and a session of a blocked account get JSON 401 on both save routes and change no saved game state” oraz „a block committed between the session check and the write stores nothing and answers 401” w `tests/http.test.mjs`, na prawdziwym HTTP i SQLite. `player-save-isolation`: przypadek „each account's session reads and replaces only its own saved game state” w `tests/http.test.mjs`, na prawdziwym HTTP i SQLite. `account-mutation-request-guards`: przypadek „refused state-changing requests change no account or session and do no password work” w `tests/transport.test.mjs`, dla ośmiu tras zmieniających stan konta albo dziennik (z prośbą o odnośnik do resetu, ustawieniem hasła i zgłoszeniem awarii przeglądarki `POST /api/browser-failure`; to ostatnie niczego na koncie nie zmienia, więc przypadek sprawdza przy nim, że odmowa nie zostawia wiersza zgłoszenia), oraz przypadek „refused requests to the save route change no saved game state, and its body limit is 64 KiB where the others keep 16 KiB” tamże, dla dziewiątej, trasy zapisu. `account-request-transport`: przypadek „transport refuses ambiguous proxy metadata before loading live sessions” w `tests/transport.test.mjs`; sprawdza odmowę dla `GET /api/account` z ważną sesją, a to, że bramka transportu stoi też przed trasami `POST`, pilnuje przegląd; przypadek „transport refuses all four link routes before the session, the link or the mail service” sprawdza to dla czterech tras odnośnika (potwierdzenia, wiadomości potwierdzającej, prośby o odnośnik do resetu i ustawienia hasła), przypadek „transport refuses both save routes before the session, with no saved game state read or changed” dla obu tras zapisu, a przypadek „transport refuses the browser report before the session and the log, and a valid transport reads the session for the account on the line” dla trasy zgłoszenia awarii przeglądarki. `account-attempt-limits`: przypadki „five failed logins lock an address for 15 minutes from the fifth, also for its correct password”, „one client address is admitted twenty failed logins per rolling 15 minutes and success does not clear them”, „one client address creates five accounts per rolling hour, and refused registrations take no slot” oraz „a disconnected login keeps its reservation until its password work completes and still counts” w `tests/http.test.mjs`; to, że odmowa poprzedza pracę hasła, pilnuje przegląd. `account-attempt-tracking`: przypadek „full limiter tables refuse newcomers without evicting a live restriction” w `tests/http.test.mjs`, dla logowania; rejestrację pilnuje przegląd. `email-confirmation-link`: przypadki „a link confirms its own account once, with or without a session, and every malformed, unknown or used token gets the one refusal and changes nothing” oraz „a later message's link stops earlier ones, also when its sending failed, and an expired or other-kind link confirms nothing” w `tests/http.test.mjs`, na prawdziwym HTTP i SQLite. `unblock-restores-no-link`: przypadek „a block committed through another connection while the message is on its way stops its link for good, and a block just before recording sends nothing” w `tests/http.test.mjs`. `account-message-limits`: przypadek „above three messages an hour for an account or thirty in total a resend answers limited and hands nothing on, until the hour has passed” w `tests/http.test.mjs`, trasy z podstawionym nadawcą wiadomości; liczniki w bazie pilnują przypadki oznaczone tym niezmiennikiem w `tests/account-storage.test.mjs`. `account-mutation-request-guards` dla prośby o odnośnik do resetu: przypadek „an address not written as name@domain is refused with invalid-email and a body of other fields with invalid-request, and nothing is handed on” w `tests/http.test.mjs`. `password-reset-verified-email`: przypadki „a request for a reset link is answered before the mail service is asked, whatever it does”, „the answer to a request for a reset link ends before the account is looked up and before the link is recorded”, „a well-formed address gets the same answer whether its account is confirmed, unknown, unconfirmed, blocked, above a limit or fails to record, and the last five hand nothing on”, „a failed lookup after the answer leaves the process alive and one fixed line in the log without the address”, „a request needs no session, names only the account whose confirmed address gets the link, and nothing else in the request changes where it goes”, „a recorded reset link lives one hour, a later request stops the earlier link, and each message is of the password-reset kind” oraz „no answer and no line of the server's log holds a reset link's token or the address asked for” w `tests/http.test.mjs`, na prawdziwym HTTP i SQLite; operacje bazy pilnują przypadki oznaczone tym niezmiennikiem w `tests/account-storage.test.mjs`. `password-reset-link`: przypadki „a working link sets the exact password once, the new password signs in and the old one does not, and the reset signs nobody in”, „the password rules come before the link and the link before any password work, and a good link survives every refusal”, „every token that does not work gets the one refusal after no password work, and changes nothing”, „a block, a later link or an expiry committed during the hashing change nothing and the old link gets the one refusal” oraz „a hash that fails answers 500 with no detail and spends nothing, and the failure clears no lock” w `tests/http.test.mjs`; zużycie, wygaśnięcie, blokadę i późniejszy odnośnik w bazie pilnują przypadki oznaczone tym niezmiennikiem w `tests/account-storage.test.mjs`. `password-reset-ends-sessions`: przypadek „a reset ends every session of its account, even the one sent along, and leaves the sessions of another account” w `tests/http.test.mjs`, dla logowania i rejestracji w toku przy resecie przypadki „a password replaced while the old password is checked refuses that login, stores no session and clears no failure” oraz „a password replaced while a registration waits on its message leaves no session, and the cookie it got is refused” tamże; strażnika skrótu hasła przy zapisie sesji sprawdzają przypadki „a session write whose expected password hash still holds stores, also a second time with the same session object, and the payload stays as it was”, „a session write whose expected password hash no longer holds stores nothing under a held or a new identifier, also when the reset came through the store's own connection” oraz „a session write whose expected password hash was changed through a second connection stores nothing and leaves a held row as it was; one with no expectation behaves as before” w `tests/account-storage.test.mjs`. `account-email-nodemailer-starttls`: przypadki „a message is submitted only after STARTTLS and login with the configured login and password” oraz „a server that offers no STARTTLS receives no login and no message” w `tests/account-mail.test.mjs`, na prawdziwym serwerze SMTP na pętli zwrotnej. `account-startup-configuration` (D-111), odmowa przy starcie pliku hasła poczty: przypadek „the SMTP password file must be a small non-empty UTF-8 regular file without control characters and is refused without echoing its contents” w `tests/startup.test.mjs`, na prawdziwych plikach; odmowę dostaje plik pusty, plik z samymi znacznikami kolejności bajtów (BOM) i plik ze znakiem sterującym, a komunikat prawdziwego procesu serwera nazywa ustawienie `LOOP2_SMTP_PASSWORD_FILE` i nie niesie treści pliku. `browser-failure-report` (D-356): przypadki „a report of the allowed form from a page with no session is answered 204 and writes the one line of its three words”, „the account on the line is the one the stored session names, and a forged, foreign, expired or absent cookie and a body naming an account give none”, „a body that is not exactly the three string fields is refused with invalid-request and writes nothing”, „a kind, code or place of another form is refused with invalid-request and writes nothing, at the edges of each length”, „over its limit the route answers 429 and writes nothing, one LIMITED line at the first refusal of an hour, and refused bodies use none of the limit” (z małym progiem i zegarem, który przesuwa przypadek) oraz „from many addresses the server accepts 30 reports in an hour and refuses the 31st” w `tests/http.test.mjs`, na prawdziwym HTTP i SQLite, a zapisany wiersz widać w przechwyconym wyjściu dziennika serwera; dowodzą one, że serwer zapisuje tylko trzy słowa dozwolonej postaci i konto z zapisanej sesji, nie że prawdziwa przeglądarka wysyła zgłoszenie. `previous-save-slot` i `account-session-authorization` oraz `blocked-account-access` dla tras poprzedniego zapisu: przypadki „no session, a forged or removed session and a blocked account get JSON 401 on both previous-save routes and change no save” oraz „a block committed between the session check and the reset moves nothing and answers 401” w `tests/http.test.mjs`, na prawdziwym HTTP i SQLite; odmowę bez uprawnienia pilnują przypadki „an account without the previous-save privilege gets 403 on both routes whatever its slot holds, and its saves stay” oraz „a privileged account reads null, then the document of its slot; a save of a higher version fills it, and the privilege off stops the reads and keeps the slot” tamże; przeniesienie zapisu przez reset, drugi reset bez zmiany i konflikt dla karty na innej rewizji pilnuje przypadek „the reset moves the save to the previous slot and answers 204, a second reset changes nothing, and a card on another revision then gets the conflict” tamże. `account-mutation-request-guards` dla trasy resetu poprzedniego zapisu: przypadki „refused reset requests change no saved game state, and the transport check stands before the session” w `tests/transport.test.mjs` oraz „a reset with any field is a 400 that moves nothing, and no request names an account” w `tests/http.test.mjs`. `owner-panel-authorization` (D-109, D-137, D-400, D-410): przypadki „a session of a player is answered 403 owner-forbidden on each of the five routes, whatever the body, and nothing changes”, „no session, a forged, unknown, expired or ended session and a session of a blocked owner are answered 401 on each of the five routes, and nothing changes”, „the role is read from the database at each request: an account made a player is refused on its next request and one made an owner after its sign-in is served” oraz „a block of an account with the owner role, the caller's own included, is answered 409 owner-not-blockable and changes nothing, also where the role was given just before” w `tests/owner-routes.test.mjs`, na prawdziwym HTTP i SQLite; odmowę blokady konta z rolą właściciela w transakcji bloku pilnują też przypadki „a block for the panel of an account with the owner role changes nothing, its own sessions and links included” oraz „a role given or taken by a second connection just before the block is read by the block, which refuses an owner and blocks a player” w `tests/account-owner.test.mjs`. |
| `package-lock.json` | `dependency-audit-refusal`: odmowa nieczytelnego raportu i nowego zgłoszenia w `tests/quality/test_audit_dependencies.py`; kontrola samego lockfile'u pozostaje osobnym `introduced-npm-vulnerabilities`. |
| `scripts/audit_dependencies.py` | Ten sam test odmowy audytu, bez dublowania; podstawiona odpowiedź nie dowodzi działania prawdziwego rejestru (D-79). |
| `scripts/kitchen-sink.mjs` | `preview-server-access`: przegląd ograniczenia do własnego katalogu podglądu i komputera dewelopera; czasowe odstępstwo D-76. |
| `scripts/local-start.mjs` | `local-start-access`: spreparowane nagłówki pośrednika wysłane przez prawdziwy TLS, przypadek `test_no_proxy_header_of_a_browser_reaches_the_server`, i połączenia z adresów innych niż 127.0.0.1, przypadek `test_both_ports_listen_on_this_computer_alone`, w `tests/invariants/test_local_start_access.py`. W przypadku nagłówków za pośrednikiem stoi podstawiony serwer, bo prawdziwy pomija większość z nich i jego odpowiedź niczego by nie pokazała; przypadek adresów biegnie na prawdziwym serwerze, bo sprawdza także, czy to on trzyma się adresu. Port, który zajął inny program (D-431; bez niezmiennika): przypadek `test_a_port_another_program_took_ends_the_start_with_the_servers_failure_and_no_address` w tym samym pliku, z procesem obcego programu, który trzyma port, i z prawdziwym serwerem, który go wtedy nie zajmie; podstawiony jest tylko plik uruchamiający serwer. |
| `.github/workflows/tests.yml` | Konfiguracja cudzej usługi, GitHub Actions (D-413): sprawdza ją przegląd każdej zmiany pliku, bez niezmiennika. W pliku wchodzi kod prośby o scalenie spoza repozytorium, więc recenzent szuka zdarzenia innego niż `pull_request`, uprawnień szerszych niż odczyt, sekretu, tekstu prośby w poleceniu i kroku, który przepuszcza czerwony przebieg. Te właściwości trzyma też `tests/quality/test_ci_workflow.py`, ale test nie zastępuje przeglądu: nie dowodzi, że GitHub odmawia prośbie spoza repozytorium sekretu. |
| `.github/workflows/deploy.yml` | `deploy-workflow-input`: tekst pliku, który czyta `tests/deploy/test_deploy_workflow.py`: przypadek `test_sha_reaches_the_script_only_through_env` (nazwa commita stoi tylko w wierszu `NAZWA: ${{ github.sha }}`, czyli jako zmienna odwzorowania, a w skrypcie kroku, czyli w wartości klucza `run:` (także gdy klucz otwiera krok, `- run:`) i w wierszach wciętych głębiej niż ten klucz, zapisanym blokiem `|` albo `>`, w jednym wierszu albo z ciągiem w następnych, nie ma żadnego wyrażenia `${{ … }}`, także z sekretem; wiersze skryptu czyta w całości, razem z tym, co stoi po znaku `#`), przypadek `test_an_expression_after_a_comment_mark_in_a_script_is_refused` (do tekstu pliku dopisuje wyrażenie z sekretem po znaku `#`, na końcu polecenia skryptu i w wierszu skryptu będącym samym komentarzem, i sprawdza, że sprawdzian skryptu z poprzedniego przypadku je znajduje) i przypadek `test_ssh_is_strict_and_batch` (pierwsza wartość `StrictHostKeyChecking` w tekście od pierwszego miejsca w pliku, w którym stoi słowo `ssh` i odstęp po nim, do końca wiersza, przy czym wiersze zakończone ukośnikiem są sklejone, a komentarze odcięte, to `yes`; to miejsce nie musi być wywołaniem `ssh`, a `test_one_ssh_call` liczy tylko wiersze z `ssh` i `-i`; opcje czyta w trzech postaciach, `-o K=V`, `-o "K V"` i `-oK=V`; `ssh` używa pierwszej wartości, więc wcześniejsza wartość `no` by przeważyła; ten sam przypadek sprawdza też pierwszą wartość `BatchMode`, co nie jest regułą niezmiennika). Tych postaci przypadki nie czytają, więc recenzent zmiany pliku czyta je ręcznie: wiersza z `ssh` i odstępem przed prawdziwym wywołaniem, na przykład `echo ssh …` albo `ssh -V …` (bierze się go za wywołanie, a prawdziwą opcję `StrictHostKeyChecking no` przepuszcza); opcji sklejonej z inną krótką flagą, jak `-4o "StrictHostKeyChecking no"`; wiersza skryptu zaczynającego się od `run:` (kończy czytanie tego skryptu, więc wyrażenie pod nim przechodzi); kroku zapisanego jako odwzorowanie w jednym wierszu, `- { name: …, run: '…' }`; klucza w cudzysłowie, `"run": …`; klucza z odstępem przed dwukropkiem, `run : …` (czytanie szuka `run:` bez odstępu, więc skrypt pod takim kluczem przechodzi); wartości z `$` zapisanym jako ucieczka, która pisze znak dolara jako ukośnik wsteczny, `u` i 0024, w ciągu w cudzysłowie, na przykład `run: "echo \u0024{{ … }}"` (test szuka tekstu `${{`, więc taki zapis przechodzi, o ile jego tekst nie zawiera `github.sha` ani `secrets.` z nazwą spoza pięciu); skryptu, do którego prowadzi kotwica YAML, i skryptu wywołanego workflow wielokrotnego użytku. Test czyta plik jako tekst: dowodzi, co plik mówi, nie tego, co GitHub i serwer SSH z tym robią (D-09). |
| `compose.yaml`, `Dockerfile` i `deploy/cloudflared.Dockerfile` | Konfiguracja cudzych usług, Docker Compose i rejestru obrazów (D-13, D-10, D-237): sprawdza ją przegląd każdej zmiany któregokolwiek z tych trzech plików, bez niezmiennika granicy. Recenzent sprawdza, że sekret wchodzi do kontenera tylko jako plik w katalogu /run/secrets, nie jako zmienna środowiska, argument budowania ani plik obrazu, i że obraz pochodzi tylko z `node`, nazwanego samą wersją główną i bez przypiętego digestu (D-237), albo z oficjalnego obrazu cloudflared, przypiętego wersją i digestem (D-10). Plik `deploy/cloudflared.Dockerfile` stoi w katalogu `deploy/`, ale testy odmowy wiersza `deploy/` go nie dotyczą. Niezmienniki `loop2-container-isolation`, `loop2-application-port` i `loop2-host-sharing` mają własne testy tych plików i nie zastępują tego przeglądu. |
| `deploy/` | `loop2-deploy-trigger-input`: spreparowane wejścia i commit spoza gałęzi wdrożenia w `tests/invariants/test_loop2_deploy_trigger_input.py`. `account-save-backup-encrypted` (D-232): odmowa wysłania, gdy szyfrowanie nie skończyło całego wejścia, w przypadku `test_a_run_that_does_not_finish_the_encryption_sends_nothing` w `tests/invariants/test_account_save_backup_encrypted.py`, z podstawionymi narzędziami skryptu (D-235); przypadek `test_an_argument_is_refused_before_anything_runs` w `tests/deploy/test_loop2_backup.py` pokazuje odmowę skryptu wobec argumentu. Zrzut dziennika kontenerów przez `loop2-deploy` (D-355; `loop2-deploy-log-dump`): przypadki `test_a_deployment_appends_the_log_of_the_containers_it_replaces` i `test_a_failing_dump_warns_and_the_deployment_still_starts_the_containers` w `tests/deploy/test_loop2_deploy_dump.py`, z podstawionym `docker`: skrypt dopisuje nagłówek i wynik po zbudowaniu obrazu i przed uruchomieniem nowych kontenerów, a zrzut, który się nie udał, kończy się jednym wierszem `warning:` i nie zatrzymuje wdrożenia; dowodzą reakcji skryptu, nie tego, co prawdziwe `docker compose logs` zwraca. Komunikat skryptu czuwania `deploy/loop2-watch` (D-356; `failure-watcher-message`): przypadki w `tests/deploy/test_loop2_watch_message.py`, z podstawionymi `docker`, `pusher`, `flock` i `date` (D-235): każdy z sześciu rodzajów wysyła stały temat i stały tekst, a znacznik udający adres gracza w wierszach dziennika, w wyniku `docker` i w uszkodzonym pliku stanu nie dociera do argumentu ani wejścia `pusher`, do dziennika, pliku stanu ani żadnego innego pliku; dowodzą reakcji skryptu, nie dostarczenia wiadomości. |

Dla fontów i serwera podglądu (D-76) oraz obrazków z `assets/sprites/` (D-273)
do pierwszej zmiany danej granicy obowiązuje przegląd zamiast stałego testu.
Brak testu nie jest dowodem skutecznej odmowy. Granicę zmienia tylko zmiana jej
zasady: inny rodzaj pliku, inna droga wejścia, inny odbiorca; kolejny plik PNG
w `assets/sprites/` nie zmienia granicy obrazków, a zmiana sposobu budowania strony
wszystkich stanów nie zmienia granicy serwera podglądu. Pierwsze zadanie
zmieniające granicę wprowadza jej test odmowy i przestawia metodę niezmiennika
na `test`.
`application-build-kitchen-sink` sprawdza oddzielenie wyniku budowania, nie
serwowanie podglądu.

| Who | Resource | Action | Expected result | Decision |
|---|---|---|---|---|
| Każdy odwiedzający | Plik zbudowanej gry w katalogu publicznym | GET | Plik podany | D-86 |
| Każdy odwiedzający | Plik spoza katalogu publicznego, również przez zakodowaną ścieżkę | GET | 400, 403 albo 404, bez treści pliku i bez strony gry | D-86 |
| Odwiedzający bez ważnej sesji: brak, podrobione, nieznane, wygasłe albo usunięte ciasteczko | Konto i sesja | GET /api/account, GET /api/saved-game i GET /api/previous-saved-game; POST /api/logout, POST /api/email-confirmation-message i POST /api/saved-game-reset spełniające wymagania Origin, JSON i pustego obiektu; PUT /api/saved-game spełniające wymagania Origin, JSON i pól | JSON 401 z kodem odmowy, bez danych konta, bez zapisu stanu gry i bez zmiany rekordów sesji ani zapisu | D-109 |
| Gracz z ważną sesją tej przeglądarki | Własne konto | GET /api/account | 200 z samym identyfikatorem konta, znormalizowanym adresem i znacznikami `emailConfirmed` i `previousSaveAllowed`, a dla konta z rolą właściciela także z `"role":"owner"` (konto gracza nie ma pola `role`), bez zapisu w pamięci podręcznej, bez skrótu hasła i identyfikatora sesji | D-109 |
| Gracz z ważną sesją tej przeglądarki | Sesja tej przeglądarki | POST /api/logout | 204 dopiero po usunięciu rekordu, z ciasteczkiem wyczyszczonym w tym samym zakresie; sesje innych przeglądarek zostają; nieudane usunięcie daje błąd zamiast 204 | D-109 · D-97 |
| Gracz z ważną sesją tej przeglądarki | Własny zapis stanu gry | GET /api/saved-game | 200 z samym polem `save`: `null`, gdy konto nie ma zapisu (nigdy 404), a w przeciwnym razie obiektem z `version`, `revision` i `game` w postaci zapisanej | D-109 · D-204 · D-202 |
| Gracz z ważną sesją tej przeglądarki | Własny zapis stanu gry | PUT /api/saved-game z `version`, `basedOn` i `game` spełniającymi wymagania Origin i JSON, gdy `basedOn` jest rewizją zapisu trzymanego przez serwer (0, gdy konto go nie ma) | 200 z samym polem `revision`, o jeden wyższym od poprzedniego (1 przy pierwszym zapisie); zapis zastępuje poprzedni | D-209 · D-204 · D-109 |
| Gracz z ważną sesją tej przeglądarki | Własny zapis stanu gry | PUT /api/saved-game z `basedOn` innym niż rewizja trzymana przez serwer (brak zapisu liczy się jako 0), przy wersji nie niższej od trzymanej | Odmowa 409 z kodem `save-conflict`, bez zmiany zapisu | D-209 |
| Gracz z ważną sesją tej przeglądarki | Własny zapis stanu gry | PUT /api/saved-game z `version` niższą od wersji zapisu trzymanego przez serwer, także gdy jego `basedOn` jest nieaktualny | Odmowa 409 z kodem `save-outdated` (wersję porównuje się przed `basedOn`), bez zmiany zapisu i bez czytania wnętrza `game` | D-210 |
| Gracz z ważną sesją tej przeglądarki | Własny zapis stanu gry | PUT /api/saved-game z `game`, którego zapisany tekst ma ponad 64 KiB po ponownym zserializowaniu | Odmowa 413 z kodem `save-too-large`, bez zmiany zapisu; na jednego gracza przechowuje się najwyżej 64 KiB | D-104 |
| Gracz z ważną sesją tej przeglądarki i z uprawnieniem poprzedniego zapisu | Poprzedni zapis konta | GET /api/previous-saved-game | 200 z samym polem `previous`: `null`, gdy konto nie ma poprzedniego zapisu (nigdy 404), a w przeciwnym razie obiektem z `version` i `game` w postaci zapisanej, bez rewizji | D-401 · D-399 |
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
| Odwiedzający przekraczający próg prób: pięć nieudanych logowań na adres e-mail, dwadzieścia na adres klienta w 15 minutach albo pięć utworzonych kont z adresu klienta w godzinie, liczone razem z próbami w toku | Logowanie i rejestracja | POST /api/session, POST /api/accounts | Odmowa 429 z komunikatem „Za dużo prób. Spróbuj ponownie za kilka minut.”; zablokowany adres e-mail odmawia także poprawnego hasła; rejestracja nieważna lub zdublowana i odmowa z powodu pełnej bramki haseł nie zużywają limitu | D-102 · D-103 |
| Każdy wywołujący, gdy tablica śledzonych adresów e-mail lub adresów klienta jest pełna żywych wpisów | Wpisy śledzenia prób | Próba wymagająca nowego klucza | Odmowa bez wypierania żywego wpisu; wpis o zakończonych historiach, blokadach i rezerwacjach zwalnia miejsce | D-103 |
| Odwiedzający z odnośnikiem z wiadomości, z sesją lub bez | Adres e-mail konta odnośnika | POST /api/email-confirmation z `{ "token": … }` spełniającym wymagania Origin i JSON | 204 po zapisaniu potwierdzenia, raz i tylko w ważności odnośnika; każdy token zniekształcony, nieznany, zużyty, wygasły, zastąpiony późniejszym odnośnikiem, innego rodzaju albo konta zablokowanego (także po odblokowaniu) dostaje tę samą odmowę 400 `invalid-link` z komunikatem „Odnośnik jest nieważny albo wygasł.” i niczego nie zmienia | D-109 · D-155 · D-156 · D-160 |
| Odwiedzający z sesją lub bez, z dobrze zapisanym adresem e-mail, także nieznanym | Prośba o odnośnik do ustawienia hasła | POST /api/password-reset-message z `{ "email": … }` spełniającym wymagania Origin i JSON | 204 bez treści, wysłane przed jakąkolwiek pracą na koncie i bez czekania na pocztę, to samo dla adresu konta z potwierdzonym adresem, nieznanego, niepotwierdzonego, zablokowanego i ponad progiem D-105, więc ani treść, ani czas nie mówią, co się z prośbą stało; odnośnik zapisuje się i wysyła dopiero potem, tylko dla konta z potwierdzonym adresem, niezablokowanego i w granicach D-105, a błąd tej pracy widać tylko w dzienniku serwera, bez adresu i odnośnika | D-222 · D-109 |
| Odwiedzający z sesją lub bez, ze źle zapisanym adresem albo z treścią o innych polach niż `email` | Prośba o odnośnik do ustawienia hasła | POST /api/password-reset-message | Odmowa 400 `invalid-email` albo `invalid-request` przed jakąkolwiek pracą na koncie i bez wysyłki | D-222 · D-104 |
| Odwiedzający z sesją lub bez, z działającym odnośnikiem z wiadomości i hasłem zgodnym z regułami D-98 | Hasło konta odnośnika i jego sesje | POST /api/password-reset z `{ "token": …, "password": …, "passwordConfirmation": … }` spełniającym wymagania Origin i JSON | 204 bez treści, raz i tylko w ważności odnośnika: hasło zastąpione, sesje konta (także ta wysłana razem z żądaniem) skończone, odnośnik zużyty, a żądanie nikogo nie loguje; zapisu sesji tego żądania trasa nie zmienia | D-226 · D-109 · D-435 |
| Odwiedzający z sesją lub bez, z hasłem poza regułami D-98 albo różnym od powtórzenia | Hasło konta | POST /api/password-reset | Odmowa 400 `invalid-password` albo `password-mismatch` przed sprawdzeniem odnośnika i przed pracą hasła, więc zła postać hasła nie mówi, czy token działa; odnośnik zostaje | D-226 · D-98 |
| Odwiedzający z sesją lub bez, z tokenem zniekształconym, nieznanym, zużytym, wygasłym, zastąpionym późniejszym odnośnikiem, innego rodzaju albo konta zablokowanego (także po odblokowaniu) | Hasło konta | POST /api/password-reset | Ta sama odmowa 400 `invalid-link`, przed pracą hasła albo po niej, niczego nie zmienia; pełna bramka haseł daje 429 `too-many-attempts`, a inny błąd niczego nie zapisuje, i oba zostawiają odnośnik działający; trasa nie podlega dopuszczeniu prób D-102 | D-226 · D-155 · D-103 |
| Gracz z ważną sesją konta z niepotwierdzonym adresem | Wysłanie wiadomości potwierdzającej na adres własnego konta | POST /api/email-confirmation-message z pustym obiektem | 200 z `confirmationMessage` `sent`, `limited` (ponad progiem D-105, bez kontaktu z pocztą) albo `failed`; konto z potwierdzonym adresem dostaje 409 `email-already-confirmed` i nic nie wysyła; żadne pole żądania nie wskazuje adresu | D-109 · D-105 · D-157 · D-161 |
| Każdy wywołujący, z sesją lub bez | Wiersz dziennika serwera o awarii przeglądarki | POST /api/browser-failure z `{ "kind": …, "code": …, "place": … }`, trzema tekstami dozwolonej postaci, spełniającym wymagania Origin i JSON, w granicy 30 zgłoszeń przyjętych w kroczącej godzinie, liczonych razem dla całego serwera, bez względu na to, kto je wysyła | 204 bez treści i bez nowego ciasteczka (żywa sesja odnawia się własnym), z `Cache-Control: no-store`; serwer zapisuje jeden wiersz `{"failure":"browser","kind":…,"code":…,"place":…}` z tymi trzema słowami i niczym więcej z żądania, ani adresem, ani nagłówkiem, ani zapytaniem; `accountId` dopisuje tylko wtedy, gdy zapisana sesja z poprawnie podpisanego ciasteczka go nazywa, a ciasteczko podpisane innym kluczem, niepodpisane, nieznane, wygasłe albo brak ciasteczka, jak i treść, nagłówek i zapytanie nie dają konta; trasa nie wymaga sesji; odpowiedź ponad granicą opisuje następny wiersz tabeli | D-356 · D-104 |
| Każdy wywołujący | Wiersz dziennika serwera o awarii przeglądarki | POST /api/browser-failure z treścią inną niż dokładnie trzy pola tekstowe `kind`, `code`, `place` (brakujące, dodatkowe, także `accountId`, albo niebędące tekstem), niebędącą obiektem JSON (pustą, urwaną, tablicą, `null`, liczbą, tekstem), z `kind` lub `code` niebędącym jednym słowem z liter, cyfr i podkreślenia, zaczynającym się od litery, do 64 znaków, z `place` niebędącym takimi słowami złączonymi znakami `.`, `/` i `-`, do 96 znaków (spacja, cudzysłów, nawias, `@`, koniec wiersza, znak sterujący i znak spoza ASCII odpadają); z nagłówkiem Origin brakującym, null, zdublowanym albo obcym; z treścią inną niż JSON, skompresowaną albo większą niż 16 KiB; z brakującym, zdublowanym albo błędnym X-Forwarded-Proto lub CF-Connecting-IP; metodą GET, PUT, DELETE lub PATCH; ponad granicą 30 zgłoszeń w kroczącej godzinie | Żadna odmowa nie zapisuje wiersza zgłoszenia, z jednym wyjątkiem poniżej. Zła treść albo zła postać słów: 400 `invalid-request` (treść niebędąca obiektem: 400 z JSON), a taka odmowa nie zużywa limitu; zły Origin: 403; inny typ treści albo skompresowana: 415; ponad 16 KiB: 413; złe metadane pośrednika: 403, przed odczytem sesji; inna metoda: JSON 404 `Not found`. Ponad granicą: 429 `too-many-attempts` z komunikatem „Za dużo prób. Spróbuj ponownie za kilka minut.”; pierwsza odmowa w ciągu godziny zapisuje jeden wiersz `{"failure":"browser","kind":"ReasonedFailure","code":"LIMITED","place":"account-routes.browserFailure"}`, dalsze odmowy nic, a zgłoszenie liczy się do granicy przez godzinę od własnej chwili | D-356 · D-104 · D-110 |
| Każdy wywołujący | Trasy zmieniające stan konta, trasa zapisu stanu gry i trasa zgłoszenia awarii przeglądarki | POST /api/accounts, POST /api/session, POST /api/logout, POST /api/email-confirmation, POST /api/email-confirmation-message, POST /api/password-reset-message, POST /api/password-reset, POST /api/saved-game-reset, POST /api/browser-failure, PUT /api/saved-game z nagłówkiem Origin brakującym, null, zdublowanym, błędnym albo obcym; Host i nagłówki przekazanego hosta nie wybierają oczekiwanego Origin | Odmowa 4xx przed zmianą konta lub sesji, przed pracą hasła i przed zapisem wiersza zgłoszenia | D-104 · D-356 |
| Każdy wywołujący | Trasy zmieniające stan konta, trasa zapisu stanu gry i trasa zgłoszenia awarii przeglądarki | POST /api/accounts, POST /api/session, POST /api/logout, POST /api/email-confirmation, POST /api/email-confirmation-message, POST /api/password-reset-message, POST /api/password-reset, POST /api/saved-game-reset, POST /api/browser-failure, PUT /api/saved-game z treścią inną niż JSON (opcjonalny charset dozwolony), skompresowaną, większą niż 16 KiB (dla PUT /api/saved-game większą niż 64 KiB), niebędącą obiektem oczekiwanych pól albo z polem niewłaściwego typu | Odmowa 4xx przed zmianą konta, sesji lub zapisu stanu gry, przed pracą hasła i przed zapisem wiersza zgłoszenia | D-104 · D-356 |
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
- **Good:** Recenzent uruchamia narzędzie na zmienionym pliku symulacji i wskazuje, którą przeoczoną zmianę zachowania wykryje dodana asercja.
- **Bad:** Autor dopisuje asercje wyłącznie po to, by podnieść procent zabitych mutacji.

Dla zmienionych plików `simulation` recenzent uruchamia lokalny StrykerJS
bez dodatku sprawdzającego typy:

```sh
node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/hex.ts"
```

Zastąp ścieżkę zmienionym plikiem albo listą plików oddzielonych przecinkami;
zakres wierszy można dopisać do ścieżki po dwukropku, na przykład `:10-30`.
`stryker.config.json` ogranicza domyślny zakres do `simulation` i wymienia
pliki `tests/sim/*.test.mjs` poza `tests/sim/rules.test.mjs`, który sprawdza tekst źródeł.
Wynik w konsoli pokazuje plik i wiersz ocalałej zmiany; raport JSON trafia
do `.runs/stryker/mutation.json`, a kopie robocze do `.stryker-tmp/`.
Krok `buildCommand` kompiluje przerobione źródła raz na przebieg.
Testy Pythona i widoku nie biorą udziału w tym przebiegu, więc ocalała
zmiana nie dowodzi sama w sobie braku ochrony w pełnej bramce.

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
się wyjaśni.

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

- **Decision:** D-83 · D-77 · D-94
- **Invariant:** node-test-selection · focused-test-execution · mutation-test-selection
- **Good:** Nowy plik ma potwierdzone uruchomienie w `npm test`.
- **Bad:** Plik leży poza wzorcami polecenia, lecz jego obecność jest traktowana jak pokrycie.

Każdy plik `*.test.mjs` pod `tests/` ma wejść do `npm test`; sprawdza to
`tests/quality/test_node_test_selection.py`. `package.json` kieruje bramkę
do `scripts/test.py`, który w pełnym przebiegu przekazuje Node wzorce, nie pliki.
Pythonowy runner
the-way znajduje katalogi mające śledzony przez git i obecny plik `test_*.py`,
a następnie uruchamia w nich odkrywanie testów unittest. Nowy plik Pythona
biegnie w bramce, gdy git go śledzi, także w nowym katalogu; plik jeszcze
nieśledzony nie biegnie, więc sama nazwa ani obecność na dysku nie jest
dowodem wykonania.

`npm test -- <plik testu>` przyjmuje dokładnie jeden istniejący plik:
`*.test.mjs` uruchamia po zbudowaniu gry, a `test_*.py` bez budowania.
Nie uruchamia innych testów, kontroli fundamentu ani sprawdzenia plików instrukcji. Błędna ścieżka,
plik niebędący testem i przebieg bez wykonanego testu kończą się porażką;
pusty plik, pusta grupa i same pominięte testy nie są sukcesem.
Chroni to `tests/quality/test_test_gate.py`. Przed requestem nadal wymagany
jest pełny `npm test` bez argumentów. Lista plików symulacji dla narzędzia
mutacyjnego ma osobną kontrolę `tests/quality/test_mutation_test_selection.py`.

## Recipes

### unit test

- **Purpose:** Reguły symulacji, logika widoku i obliczenia przyrządu pomiarowego balansu na zbudowanej symulacji w pamięci, także kilku funkcji razem; bez sieci, plików danych testu, procesów i przeglądarki. Import zbudowanego modułu nie jest operacją na danych testowych w pliku. Test ekranu w React idzie na jsdom przez `tests/view/page-document.mjs` i bierze z niego `assert`, tak samo pomocnik na jsdom. Ręczny model dokumentu ani jsdom nie dowodzi prawdziwych zdarzeń, fokusu ani SVG. (D-81, D-88, D-264, D-268)
- **Files:** `tests/sim/`, `tests/view/` i `tests/balance/`, pliki `*.test.mjs`, bez `tests/view/page-document.test.mjs`, `tests/view/memory-limit.test.mjs` i `tests/balance/threads.test.mjs`, które uruchamiają procesy (integration test); poziomu nie wyznacza katalog. Włączanie do bramki opisuje Test files in the gate. (D-83)
- **Shape:** Nazwa opisuje zachowanie i warunek; przygotowanie, działanie, sprawdzenie; jedno zachowanie, ewentualnie tabela jawnie nazwanych wariantów. Bez odtwarzania algorytmu produktu i wybierania oczekiwania po wyniku. (D-78)
- **Doubles:** Brak zależności zewnętrznych do zastąpienia; kod pod testem i generator gry pozostają rzeczywiste. Własne zastępniki dokumentu tracą tylko pliki testów ekranów w React; test innego ekranu zachowuje swój. (D-84, D-264)
- **Data:** Każdy przypadek ma własne dane, które zmienia; wspólne tylko niemodyfikowane dane i przygotowanie. Wartość rozstrzygająca oczekiwanie stoi w przypadku. (D-73)
- **Time and randomness:** Jawny stan, upływ czasu i ziarno, rzeczywisty generator gry; bez czekania na minuty komputera. Powtarzalność nie zastępuje niezależnego oczekiwania. (D-84)
- **Exemplar:** `tests/sim/traits.test.mjs`, wyłącznie „the count of a hand-made backpack is the pieces of all items together”: jawne dane i niezależne sumy; nie wzorzec czasu ani całej rozgrywki. (D-85)
- **Command:** Pełny przebieg: `npm test`; jeden plik: `npm test -- <plik testu>` (Node po budowaniu, Python bez niego; bez innych testów, kontroli fundamentu i sprawdzenia plików instrukcji). Przed requestem pełny przebieg. (D-77)
- **Time limit:** Brak pliku konfiguracji limitu całego przebiegu. Lokalnych ograniczeń innych testów nie przedstawiaj jako limitu całości. Powrót: konkretny problem czasu diagnozy albo zawieszony przebieg. (D-77)

### integration test

- **Purpose:** Konkretna operacja lub połączenie na prawdziwych plikach, lokalnym HTTP lub procesach, także kontrola plików repozytorium skryptem; start gotowej aplikacji należy do smoke test. (D-81)
- **Files:** `tests/http.test.mjs`, `tests/transport.test.mjs`, `tests/account-storage.test.mjs`, `tests/account-mail.test.mjs`, `tests/passwords.test.mjs`, `tests/account-api.test.mjs`, `tests/password-measurement.test.mjs`, `tests/account-backup.test.mjs`, `tests/account-database-check.test.mjs`, `tests/account-owner.test.mjs` (baza i polecenie `account-role` na prawdziwych plikach SQLite), `tests/owner-routes.test.mjs` (trasy panelu właściciela na prawdziwym HTTP i SQLite) i `tests/view/memory-limit.test.mjs` (uruchamia procesy potomne, które limit zabija, i czyta pliki testów), `tests/view/page-document.test.mjs` (uruchamia procesy potomne, `spawnSync`, których limit pamięci dotyczy), `tests/balance/threads.test.mjs` (uruchamia polecenie przyrządu balansu jako proces potomny, `spawnSync`, i wątki robocze) oraz przypadki `test_*.py` w `tests/invariants/`, `tests/quality/`, `tests/deploy/` i `tests/agent_workflow/`, zgodnie z zasobami, które sprawdzają. Włączanie do bramki opisuje Test files in the gate. (D-83)
- **Shape:** as in `unit test`. (D-78)
- **Doubles:** Rzeczywista zależność, gdy jest szybka, powtarzalna i prosta, potem działające uproszczenie, potem podstawiona odpowiedź lub kontrola wywołania; obce typy za własnym adapterem. Nie zastępuj kodu pod testem; wywołanie sprawdzaj tylko dla skutku widocznego poza produktem; jedyny wyjątek (D-422) to przypadek „a failed renewal after an answer that has ended writes one line of the session and calls no destroy on the response” w `tests/http.test.mjs`, który sprawdza wywołanie `destroy` na prawdziwej odpowiedzi, nie jej skutek, bo urwania odpowiedzi nie widać na Windowsie, na którym biegnie bramka. Błąd plików lub HTTP sprawdzaj na prawdziwych plikach tymczasowych lub lokalnym serwerze; podstawiona odpowiedź dowodzi reakcji na błąd, nie zastąpionej operacji. Wysyłkę poczty sprawdzaj na prawdziwym serwerze SMTP na pętli zwrotnej, uruchamianym w teście na porcie 0, zamykanym po każdym przypadku także po porażce i z certyfikatem testowym, któremu przypadek ufa przez szew nadawcy bez wyłączania weryfikacji; trasy wysyłające pocztę sprawdzaj z podstawionym nadawcą wiadomości, który zapisuje wiadomości i zwraca wynik wybrany przez przypadek albo nie odpowiada: dowodzi on reakcji trasy, nie wysłania ani dostarczenia. Żaden test nie łączy się z prawdziwym Outsiderem (D-163). Skrypt kopii bazy sprawdzaj z podstawionymi narzędziami (`docker`, `age`, `rsync`, `flock`, `pusher`, `date`) przez szew `tests/deploy/backup_script_support.py`: dowodzą one kolejności kroków i reakcji skryptu na każdą porażkę, nie przesłania pliku ani dostarczenia wiadomości; żaden test nie łączy się ze Strychem ani z prawdziwym `pusher` (D-235). Skrypt czuwania `deploy/loop2-watch` sprawdzaj z podstawionymi `docker`, `pusher`, `flock` i `date` przez szew `tests/deploy/watch_script_support.py`, który stoi na szwie skryptu kopii: dowodzą one reakcji skryptu na odpowiedź, nie dostarczenia wiadomości ani tego, co prawdziwe `inspect` i `logs` Dockera zwracają; żaden test nie łączy się z prawdziwym `pusher` (D-235). Test, który potrzebuje demona Dockera, prosi o niego bramkę przez `docker_gate.require_daemon` i nie trzyma własnego sprawdzenia demona; bramka włącza wtedy zatrzymany Docker Desktop. Samą bramkę sprawdzaj z podstawionym `docker` (`tests/quality/docker_standin.py`): dowodzi jej reakcji, nie prawdziwego startu. (D-73, D-84, D-163, D-235, D-356, D-390, D-422)
- **Data:** as in `unit test`; wspólny niemodyfikowany serwer lub kopia zbudowanej aplikacji są dozwolone. (D-73)
- **Time and randomness:** Czekaj na sygnał lub warunek z limitem i obsługą błędu, nie na sam upływ stałej pauzy; okresowe sprawdzanie warunku jest dozwolone. Sprzątaj zasoby także po porażce. Porty procesów serwera wybieraj zgodnie z D-49. (D-84, D-49)
- **Exemplar:** `tests/http.test.mjs`, wyłącznie „raw and encoded traversal cannot expose files outside dist/public”: rzeczywiste żądanie i odmowa. Nie zatwierdza całego pliku ani jego pomocników. (D-85)
- **Command:** as in `unit test`. (D-77)
- **Time limit:** Brak centralnego pliku; lokalne ograniczenia stoją w `tests/http.test.mjs` i `tests/invariants/loop2_invariant_support.py`, a testy procesów także przy swoich wywołaniach. Nie są limitem całego przebiegu; do zmiany wracamy jak w `unit test`. (D-77)

### smoke test

- **Purpose:** Start zbudowanej aplikacji przez jej punkt wejścia lub kontener, gotowość albo prosta odpowiedź; kontrola budowania, konfiguracji i startu, bez dowodu całej gry. (D-81)
- **Files:** `tests/startup.test.mjs` i przypadki `test_*.py` uruchomienia aplikacji lub kontenera w `tests/invariants/` oraz `tests/deploy/`, wśród nich `tests/deploy/test_account_backup_stream.py` (bajty `docker exec` otwierają się jako baza) i `tests/invariants/test_account_save_sqlite_upgrade.py` (krok sprawdzenia w budowaniu obrazu); zasoby, nie katalog, ustalają poziom. Włączanie do bramki opisuje Test files in the gate. (D-83)
- **Shape:** as in `unit test`. (D-78)
- **Doubles:** as in `integration test`; start aplikacji i badane połączenie są rzeczywiste. (D-73, D-84)
- **Data:** as in `integration test`. (D-73)
- **Time and randomness:** as in `integration test`. (D-84, D-49)
- **Exemplar:** `tests/invariants/test_account_server_occupied_address.py`, wyłącznie `test_occupied_address_exits_without_reporting_ready`: normalny start, wymuszony zajęty port, błąd bez gotowości, ponowny normalny start. Wzorzec startu i odmowy, nie pełnego HTTP, kontenera ani gry. (D-85)
- **Command:** as in `unit test`. (D-77)
- **Time limit:** Brak centralnego pliku; lokalne ograniczenia stoją w `tests/startup.test.mjs`, `tests/invariants/loop2_invariant_support.py` oraz przy uruchomieniach procesów i kontenerów w testach. Nie są limitem całego przebiegu; do zmiany wracamy jak w `unit test`. (D-77)

## Not tested on purpose

- Kod jedynie przekazujący lub kopiujący dane, bez własnej decyzji: bez osobnego stałego testu; powrót, gdy pojawi się reguła, przekształcenie lub błąd wymagający ochrony. Nie obejmuje granic zaufania. (D-73, D-89)
- Całe ekrany porównywane piksel po pikselu: zmieniony wygląd oglądamy w przeglądarce; powrót przy konkretnej usterce wyglądu lub uzgodnionym wymaganiu dokładnego układu. Reguły wyglądu zachowują istniejące kontrole, a bezpieczeństwo ikon i fontów nie jest wyłączone. (D-87)
- Całe ścieżki gracza w prawdziwej przeglądarce: ręczne sprawdzenie po zmianie; powrót przy błędzie krytycznej ścieżki niewykrytym przez mniejsze testy albo istotnym koszcie powtarzanego sprawdzania ręcznego; zadanie wybiera narzędzie i zakres. (D-75)
- Prawdziwe zdarzenia, fokus i rysowanie SVG: ręczne sprawdzenie w przeglądarce po zmianie, także gdy test idzie na jsdom, który nie dowodzi, że Enter w polu wysyła formularz, że kliknięcie etykiety przenosi fokus ani układu; powrót przy usterce niewykrytej przez ręczny model dokumentu albo gotową imitację albo razem z automatyzacją całych ścieżek. Nie obejmuje granic zaufania. (D-88, D-264)

Autor i recenzent sprawdzają warunek powrotu przy każdej zmianie dotyczącej
wyłączonej kategorii (D-89). Wyłączenie nie pozwala usuwać istniejącego testu
bez uzasadnienia według Changing an existing test. Fonty, podgląd i obrazki
z `assets/sprites/` mają czasowe odstępstwa opisane wyłącznie przy Trust boundaries.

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
- `src/server/`
- `deploy/`
- `scripts/audit_dependencies.py`
- `scripts/kitchen-sink.mjs`
- `scripts/local-start.mjs`
- `package-lock.json`
- `package.json`
- `stryker.config.json`
- `scripts/test.py`
- `.github/workflows/tests.yml`
- `tests/quality/test_ci_workflow.py`
- `scripts/docker_gate.py`
- `tests/quality/docker_standin.py`
- `tests/quality/test_docker_gate.py`
- `scripts/test-node-file.mjs`
- `.the-way/gate/run_tests.py`
- `tests/sim/`
- `tests/view/`
- `tests/balance/`
- `tests/view/page-document.mjs`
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
- `tests/quality/test_audit_dependencies.py`
- `tests/quality/test_node_test_selection.py`
- `tests/quality/test_test_gate.py`
- `tests/quality/test_mutation_test_selection.py`
