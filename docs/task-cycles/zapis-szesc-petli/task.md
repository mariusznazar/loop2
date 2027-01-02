---
title: "loop2: zapis gry mieści sześć pętli, siódmą postać i największą podróż"
status: draft
created: 2027-01-02
updated: 2027-01-02
tags: [zadanie]
related: ["the project's note in the author's backlog", "the note of another task in the author's backlog"]
---

## Po co to

- **Jak jest dziś:** zapis gry ma limit 65 536 bajtów. Zaawansowane konto z sześcioma pętlami, siódmą postacią i największą podróżą nie mieści się w nim na żadnej z czterech zmierzonych map, a w kuźni mieści się z podróżą tylko jedna pętla.
- **Kto to odczuwa:** gracz, który wyśle więcej postaci w pętle: gra mówi mu, że postępu nie da się zapisać, i musi zatrzymywać pętle. Mariusz dziś do sześciu nie dochodzi, ale docelowo będzie ich więcej.
- **Co jeśli nic:** dziś nic się nie psuje, ale każda nowa rzecz w grze powiększa zapis, więc próg przyjdzie wcześniej.

# loop2: zapis gry mieści sześć pętli, siódmą postać i największą podróż

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Gracz z zaawansowanym kontem, sześcioma postaciami w pętlach i siódmą w największej podróży nie może zapisać postępu na żadnej z czterech zmierzonych map, bo zapis gry ma limit 65 536 bajtów.
- Cel: taki układ mieści się w zapisie. Słowa Mariusza: „obecnie nie dochodzę do 6, ale docelowo na pewno będzie więcej kiedyś”.
- Zapisy istniejących kont wczytują się dalej bez straty.

### To do

1. Strona ściska każdy zapis gry gzipem i wysyła go z nagłówkiem `Content-Encoding: gzip`. Ściska synchronicznie, w tym samym kroku, w którym wysyła żądanie, także gdy karta się chowa; żądanie dalej ma `keepalive`.
2. Strona nie wysyła zapisu, którego treść przed ściśnięciem ma ponad 512 KiB (524 288 bajtów) albo po ściśnięciu ponad 64 KiB, i traktuje go jak dziś zapis za duży, z tym samym zdaniem dla gracza.
3. Wysyłka zapasowa: gdy serwer odrzuci ściśnięty zapis kodem 400 albo 415, a zapis przed ściśnięciem ma najwyżej 64 KiB, strona od razu po tej odpowiedzi wysyła ten sam zapis zwykłym JSON-em i do przeładowania strony wysyła dalej zwykły. Zapis ponad 64 KiB drogi zapasowej nie ma: idzie ściśnięty, a odrzucony zachowuje się jak dziś nieudany.
4. Pierwsze takie odrzucenie po wczytaniu strony zostawia wiersz w konsoli i zgłoszenie na trasie `POST /api/browser-failure`, ten sam rodzaj wiersza, jaki zostawia nieobsłużony błąd. Gra się przy tym nie zatrzymuje i nie pokazuje „Coś w grze się zepsuło — odśwież stronę.”.
5. Testy wysyłki zapasowej: odrzucenie 400 i 415 przy małym zapisie, to samo przy zapisie ponad 64 KiB, i to, że ponowienie podnosi numer rewizji zapisu tylko raz.
6. Serwer na trasie `PUT /api/saved-game` przyjmuje treść ściśniętą gzipem i zwykły JSON, a każde inne ściśnięcie odrzuca kodem 415. Pozostałe trasy odrzucają ściśniętą treść jak dziś.
7. Serwer liczy limit 512 KiB na tej trasie po rozpakowaniu i przerywa rozpakowywanie po jego przekroczeniu. Odpowiada wtedy 413 z kodem `save-too-large`, żeby gra nie ponawiała zapisu bez końca.
8. Uszkodzony albo urwany gzip dostaje 400, bez zmiany zapisu i bez wiersza awarii w dzienniku serwera.
9. Serwer trzyma grę, której tekst ma do 64 KiB, tak jak dziś, a większą spakowaną: jako napis JSON ze znacznikiem i treścią w base64, w tej samej kolumnie. Tabele, ich warunki `CHECK` i wersja schematu zostają bez zmian.
10. Gdy gra ma ponad 512 KiB po ponownym zserializowaniu albo jej postać spakowana ma ponad 64 KiB, serwer odpowiada 413 z kodem `save-too-large` i niczego nie zapisuje.
11. `GET /api/saved-game` i `GET /api/previous-saved-game` oddają grę rozpakowaną, w dzisiejszym kształcie odpowiedzi. Rozpakowanie ma limit 512 KiB.
12. Test przepuszcza przez trasę zapisu i odczytu grę ponad 64 KiB: sześć pętli z różnych ziaren na „Zbocze — kuźnia pod granią”, siódmą postać i największą podróż (`tests/sim/journey-size-fixture.mjs`), i dostaje tę samą grę.
13. Cofnięcie wdrożenia jest sprawdzone: kod sprzed zmiany otwiera bazę ze spakowaną grą, na koncie z grą ponad 64 KiB strona sprzed zmiany dostaje błąd wczytania, a wiersz zapisu zostaje bez zmian; mniejsze konto wczytuje się i zapisuje jak dziś (sposób: pytanie 3).
14. Skill wdrożeń, `.claude/skills/loop2-deploy/references/troubleshooting.md`, część „Rollback and the accounts”, mówi, że po cofnięciu błąd wczytania dostają tylko konta z grą ponad 64 KiB, a ich zapisu nic nie nadpisuje.
15. Próba w prawdziwej przeglądarce na lokalnej grze, w Chromium i w Firefoksie: duże konto zapisuje, zamyka kartę i po otwarciu wczytuje ten sam stan, także w Firefoksie przez zamknięcie karty.

### Acceptance criteria

- Zapis konta sprzed zmiany wczytuje się bez straty, a karta otwarta przed wdrożeniem zapisuje dalej zwykłym JSON-em.
- Kształt zapisu gry i numer jego wersji się nie zmieniają.

### Questions to settle

- 1. Którą drogą zmieścić sześć pętli?
  - Answer: wyższy limit i ściskanie przy wysyłce, zawsze, nie tylko powyżej 64 KiB, „żeby błąd wyszedł od razu u każdego, a nie dopiero u największego konta”; serwer trzyma większe gry spakowane w tej samej kolumnie, bez przebudowy bazy. Strona ściska biblioteką fflate.
  - Not chosen:
    - ściskanie tylko zapisów ponad 64 KiB — błąd ściskania wyszedłby dopiero u największego konta
    - przebudowa obu tabel z wyższym warunkiem `CHECK` — starszy kod nie wystartuje na takiej bazie, a kopie bazy rosną
    - wyższy limit bez ściskania, zwykłym żądaniem — nic nie gwarantuje ostatniego zapisu przy zamknięciu karty
    - odchudzenie treści — w kuźni zostaje 76 726 bajtów, więc nie osiąga celu; zmiana kształtu kończy graczom trwające pętle i wyprawy, a gracz po wczytaniu nie widzi ostatniej walki
    - zostawić — gracz z dużym kontem dalej zatrzymuje pętle
  - Source: doradca dnia w imieniu Mariusza, 2027-01-02, niepotwierdzone przez Mariusza, słowa „1a ze zmianami”
- 2. Jaki ma być nowy limit jednego zapisu?
  - Answer: 512 KiB przed ściśnięciem, jako stała w kodzie; „Miejsce na kopie przestaje być powodem, żeby brać mniej”.
  - Not chosen:
    - 256 KiB — wybór tylko na wypadek, gdyby spakowane 512 KiB nie mieściło się z zapasem w 64 KiB; mieści się (40 725–42 601 bajtów)
    - 192 KiB — cel spełniony, ale nie z 12 dodatkowymi programami na liście
  - Source: doradca dnia w imieniu Mariusza, 2027-01-02, niepotwierdzone przez Mariusza, słowa „2c”
- 3. Jak sprawdzić, co robi kod sprzed zmiany po cofnięciu wdrożenia?
  - Answer: stały test pilnuje, że baza zostaje w wersji 6, a gra ponad 64 KiB leży w niej jako napis; do tego jedna próba na zbudowanej kopii kodu sprzed zmiany, z wynikiem w opisie prośby. Błąd wczytania po cofnięciu dotyczy tylko kont z zapisem ponad 64 KiB.
  - Not chosen:
    - stały test, który za każdym razem pobiera z gita i buduje stary kod — wydłuża każdy przebieg testów
    - tylko jednorazowa próba — później nic nie pilnuje postaci w bazie
  - Source: doradca dnia w imieniu Mariusza, 2027-01-02, niepotwierdzone przez Mariusza, słowa „3a”
- 4. Kiedy zrobić próbę dużego konta na serwerze testowym?
  - Answer: po scaleniu; umawia ją z Mariuszem doradca dnia, poza tym zadaniem, a skryptu wysyłającego dużą grę na serwer nie ma. Ryzyko zdejmuje wysyłka zapasowa.
  - Not chosen:
    - przed scaleniem, ze skryptem w repo — prośba czeka na Mariusza, a skrypt trzeba utrzymywać
    - bez próby na serwerze — uszkodzenie treści po drodze wychodzi dopiero u graczy
  - Source: doradca dnia w imieniu Mariusza, 2027-01-02, niepotwierdzone przez Mariusza, słowa „4b z jednym dodatkiem”
- 5. Jak zgłaszać odrzucony ściśnięty zapis?
  - Answer: wiersz w konsoli i zgłoszenie na trasie `POST /api/browser-failure`, raz na wczytanie strony, bez zatrzymania gry i bez napisu.
  - Not chosen:
    - tylko wiersz w konsoli — nikt poza graczem go nie zobaczy
    - droga nieobsłużonego błędu z D-323 — zatrzymuje grę każdemu z otwartą kartą po cofnięciu wdrożenia
  - Source: doradca dnia w imieniu Mariusza, 2027-01-02, niepotwierdzone przez Mariusza, słowa „a, razem z ustaleniem 5 (D-356)”

## Context

- Zlecenie: doradca dnia w imieniu Mariusza, 2027-01-02, 11:44, niepotwierdzone przez Mariusza.
- Wcześniejszy pomiar: https://github.com/mariusznazar/loop2/pull/350, części „Size of the save” i „Measurements”.
- Limit stoi w przeglądarce (`maxSaveBodyBytes` w `src/browser/account-api.ts`), na trasie zapisu (`savedGameLimit` w `src/server/account-routes.ts`) i w warunku `CHECK` tabel `saved_games` i `previous_saves` w `src/server/database.ts`.
- Przeglądarka odrzuca żądanie `keepalive`, czyli takie, które ma przeżyć zamknięcie karty, gdy jego treść ma ponad 64 KiB (fakt `fetch-keepalive-body-quota`); liczy się rozmiar wysyłany.
- Pomiar z 2027-01-02 na kodzie gry z `060e67a25`, Node 24.17.0: zapisy zbudowane kodem gry, nie zapisy graczy; minuta 300, każda pętla z innego ziarna, siódma postać w największej podróży. Kolumny odchudzenia się sumują.

| Zapis z podróżą | Dziś (B) | gzip (B) | Wspólna kopia programu (B) | + bez ostatniej walki (B) | + pola mapy bez nazw (B) |
|---|---|---|---|---|---|
| Las, 6 pętli | 72 756 | 6 652 | 64 035 | 63 927 | 59 127 |
| Las — głębiej, 6 pętli | 98 755 | 8 035 | 86 644 | 70 817 | 63 317 |
| Zbocze, 6 pętli | 82 248 | 7 126 | 70 452 | 70 344 | 62 844 |
| Zbocze — kuźnia pod granią, 6 pętli | 136 725 | 9 432 | 101 004 | 84 226 | 76 726 |
| 6 różnych map i programów, największe pętle | 188 326 | 15 258 | 188 355 | 138 802 | 130 752 |
| to samo i 12 programów więcej na liście | 242 883 | 18 203 | 242 912 | 193 359 | 185 309 |
| Las — głębiej, 12 pętli | 173 247 | 11 316 | 146 580 | 114 856 | 99 856 |

- Ostatni zapis przy zamknięciu karty albo przejściu na inną stronę, Chromium 160 i Chrome 159: ściśnięty synchronicznie (fflate 0.8.4) doszedł 60 razy na 60; duży nieściśnięty bez `keepalive` 79 na 80; ściśnięty przez `CompressionStream` 0 na 40 przy przejściu na inną stronę i 13 na 40 przy zamknięciu karty.
- To samo w zainstalowanym Firefoksie, tylko przejście na inną stronę: ściśnięty synchronicznie 4 na 4, przez `CompressionStream` 0 na 4.
- Ściśnięcie 140–260 kB biblioteką fflate trwa na tym komputerze 4–6 ms, a sama funkcja dodaje do strony ok. 6,4 kB. Biblioteka jest dziś w `package-lock.json` tylko jako zależność narzędzi.
- Gra tuż pod 512 KiB (19 pętli na 19 różnych mapach, 511 571 bajtów) ma 30 561 bajtów w gzipie i 40 725 po zapisaniu w base64; 20 pętli z losowymi nazwami po 30 znaków: 42 601. Do 64 KiB zostaje co najmniej 22 935 bajtów.
- Sprawdzone uruchomieniem: dzisiejsza strona na grę będącą napisem odpowiada „Serwer nie mógł obsłużyć żądania. Spróbuj ponownie.”; według kodu (`loadGame` w `src/browser/view/app.ts`) nie buduje wtedy gry, więc nic nie zapisuje.
- Sprawdzone uruchomieniem `express.json` z rozpakowywaniem: uszkodzony gzip daje błąd bez pola `type`, który `src/server/app.ts` zamienia dziś na 500 z wierszem awarii; za duży po rozpakowaniu daje 413 bez kodu `save-too-large`; brotli i deflate są przyjmowane, jeśli strażnik trasy ich nie odrzuci.
- Po cofnięciu wdrożenia konto z grą ponad 64 KiB nie wczytuje gry, aż wróci nowszy kod, a jego zapisu nic nie nadpisuje. Mniejsze konta działają. Karta otwarta przed cofnięciem przechodzi na wysyłkę zapasową i zapisuje dalej, a przy grze ponad 64 KiB pokazuje „Nie udało się zapisać postępu. Gra spróbuje ponownie.”.
- Klient `src/browser/account-api.ts` nie pamięta niczego między wywołaniami (D-117), więc to, że strona ma wysyłać zwykły JSON, pamięta strona, nie klient.
- D-323 po nieobsłużonym błędzie zatrzymuje zmiany w grze do przeładowania strony, więc odrzucony zapis nie może iść tą drogą; zostawia tylko wiersz i zgłoszenie.
- Nie sprawdzono: Safari, wolnego łącza i tego, czy Cloudflare oddaje serwerowi ściśniętą treść nienaruszoną.
- Cloudflare przepuszcza nagłówek `Content-Encoding` żądania: 2027-01-02 serwer testowy odpowiedział na ściśnięte żądanie bez sesji kodem 415, a na nieściśnięte kodem 400.
- Cały dokument przyjął doradca dnia w imieniu Mariusza, 2027-01-02, niepotwierdzone przez Mariusza.
- Nowe decyzje cyklu dostają numery od D-1700.
- Skrypty i surowe wyniki: `.runs/zapis-szesc-petli/`.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-104: „an application/json body with at most 64 KiB for the save route `PUT /api/saved-game` […] and compressed inflation rejected, while the server stores at most 64 KiB of each player's saved game state and at most 64 KiB of the previous save of D-399”. Zmiana: trasa zapisu bierze do 512 KiB po rozpakowaniu i przyjmuje gzip; inne trasy i 64 KiB na przechowywany tekst zostają.
- D-204: „The browser loads and sends whole saved game states through HTTPS request-response endpoints, using JSON and the browser's `fetch()` API.” Zmiana: treść zapisu jest JSON-em ściśniętym gzipem, a serwer przyjmuje też nieściśnięty.
- D-207: „A save whose body is larger than 64 KiB is not sent and counts as refused as too large (D-208).” Zmiana: dwa limity, 512 KiB przed ściśnięciem i 64 KiB po nim; ściskanie synchroniczne; wysyłka zapasowa. „the browser has at most one save request in flight” zostaje: zapasowa idzie po odpowiedzi na odrzuconą.
- D-208: „the limits of a save stay as D-104 and D-207 give them”. Zdanie zostaje; zmieniają się jego kontrola („staying 64 KiB in the browser and on the server”), liczby w uzasadnieniu i odrzucona droga „a higher limit — the browser sends no more than 64 KiB when a tab closes, so the last save would be lost”.
- D-112: „the version of their shape, their revision and the game's text of at most 65 536 bytes”. Limit, tabele i wersja schematu 6 zostają; tekst może być postacią spakowaną.
- D-399: „with the version, the revision and the game as the server stored them, held to the limit of D-104”. Bez zmiany: poprzedni zapis jest kopią przechowywanego tekstu, także spakowanego.
- D-07: „The server holds the players' accounts and each player's saved game state, and computes nothing of the game.” Bez zmiany: serwer pakuje tekst i nie czyta jego treści.
- D-206: „The version rises with every change of the shape”. Bez zmiany: kształt zostaje.
- D-230: „about 190 accounts at the full limit of D-104”. Bez zmiany: przechowywany tekst dalej ma najwyżej 64 KiB.
- D-356: „sends the kind, the code and the place of an error that no code handled to a route of the game's server”. Zmiana: strona zgłasza tak także pierwsze odrzucenie ściśniętego zapisu.
- D-117: „keeps no identity, cookie or document state”, „each call reading nothing an earlier call left”. Bez zmiany.
- D-323: „the game state held in the page changes no more until the page is reloaded”. Bez zmiany: dotyczy tylko błędów, których kod nie obsłużył.
- Niezmiennik `account-mutation-request-guards`: „refuses […] a non-JSON, compressed or structurally invalid body or one over that route's body limit of D-104”. Zmiana: trasa zapisu przyjmuje gzip.

## Settlements to record

Candidates: 5 shown, 5 accepted — 2027-01-02

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Trasa zapisu przyjmuje grę do 512 KiB po rozpakowaniu, zwykłym JSON-em albo gzipem, a inne trasy odrzucają ściśniętą treść. | sentence of D-104 | pytania 1 i 2 | limit i to, które trasy rozpakowują |
| 2 | Strona ściska każdy zapis gzipem, synchronicznie, i nie wysyła zapisu ponad 512 KiB przed ściśnięciem ani ponad 64 KiB po nim; gdy serwer odrzuci go kodem 400 albo 415, a zapis ma do 64 KiB, wysyła go od razu zwykłym JSON-em i tak wysyła do przeładowania. | sentence of D-207 | pytania 1, 2 i 4; próby zamykania karty w Context | wbudowane, asynchroniczne narzędzie przeglądarki, z którym ostatni zapis ginie |
| 3 | Treść zapisu idzie jako JSON ściśnięty gzipem, a serwer przyjmuje też nieściśnięty od starszych kart. | sentence of D-204 | pytanie 1 | odrzucanie kart otwartych przed wdrożeniem |
| 4 | Grę, której tekst ma ponad 64 KiB, serwer trzyma spakowaną w tej samej kolumnie jako napis JSON ze znacznikiem, a tabele i wersja schematu zostają, żeby starszy kod startował na tej bazie. | decision | pytanie 1 | przebudowa tabel z wyższym warunkiem `CHECK` |
| 5 | Strona zgłasza serwerowi także pierwsze po wczytaniu strony odrzucenie ściśniętego zapisu, a gra się przy tym nie zatrzymuje. | sentence of D-356 | pytanie 5 | droga nieobsłużonego błędu z D-323, która zatrzymuje grę |

## Out of scope

- Przyspieszenie nadrabiania nieobecności: doradca dnia zajmuje się nim osobno (2027-01-02). Dwanaście pętli na „Las — głębiej” z podróżą ma 173 247 bajtów, więc zmieści się w nowym limicie, a nadrabianie trwa wtedy 5–13 sekund.
