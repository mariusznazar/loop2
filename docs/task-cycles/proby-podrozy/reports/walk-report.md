# Przejście przez działającą grę — proby-podrozy, „To do" 6

Wynik: każdy przypadek z „To do" 6 jest **widziany**, żaden **nie działa**. Wady gry nie znalazłem. Niesprawdzone zostały rzeczy z sekcji „Czego nie sprawdziłem".

Commit: `3c22b051623cbfd9ff86eafb88b007c215f7a57c`. Poprzednia wersja do zapisu: `3b3b8d345` (wersja zapisu 56; nowa ma 57).
Środowisko: Windows 11, gra zbudowana i podana lokalnie przez HTTPS, Chromium bez okna (playwright-cli 0.1.22), komputer 1280×720, telefon 360×740 z dotykiem. Ukryta karta: pełny Chromium 156 (`--headless=new`) sterowany wprost przez CDP.

„Stan złożony" znaczy: zapis gry ułożony przez `.runs/checks/walk-proby-podrozy/walk-inputs/compose.mjs` albo `mid.mjs` i wpisany przez zwykłe API zapisu; od tego miejsca gra szła sama.

## Przypadki

| # | Przypadek | Wynik | Co było widać |
|---|---|---|---|
| 1 | Podróż świeżej postaci, program byle jaki | widziane | Stan złożony: świeża postać w obozie; cała podróż przy 1×. Od min 80 stoi na kafelku 16 (je, robi ognisko), wilk (33 zdrowia) napada w 115, śmierć w walce w 120. Okno końca: „Pustkowie, 16 kafelków od obozu, minuta 120", nowy rekord. |
| 2 | Podróż świeżej postaci, program rozsądny | widziane | Stan złożony: świeża postać w obozie; 2×. Wilk w 147 (100→75), wilk w 238 (79→27), lis w 305: śmierć w 310, kafelek 17. Po drodze je, otula się, opatruje ranę, robi ognisko. |
| 3 | Walka w podróży przy 2× | widziane | Tura trwa 0,5 s (przy 1× 1 s). Cios, unik, ostrzeżenia ! i !!, wiersze zdrowia i kronika zgadzają się. |
| 4 | Pasek „Podróż", drużyna z jedną postacią | widziane | Przed podróżą „Las · Pustkowie · Martwa strefa", po niej „Mag · najdalej 16 kafelków · najdalej z powrotem 0"; w trakcie przycisk „Wróć do podróży →". Telefon: bez przewijania w bok i bez tekstu poza ramką. |
| 5 | Prawdziwy zapis poprzedniej wersji z trwającą podróżą | widziane | Podróż rozegrana w starej wersji do min 331, kafelek 24. Jej zapis wzięty z API starego serwera i wpisany przez API nowego (nie kopia pliku bazy). Nowa gra: „Gra ma nową wersję. (…) Podróż zakończyła się bezpiecznym powrotem do obozu. Przepadło: patyk × 8, jagoda × 1, opatrunek × 1." Przepadło, bo skrzynka była pełna (61/60) już w moim stanie. Rekord 24 i cała wprawa zostały; nowa podróż rusza. |
| 6 | Wyzerowanie gry | widziane | Komputer, podróż trwa. Okno mówi „Trwająca podróż się zakończy." i „Plecaki przepadną.". „Wszystko": 0 postaci, skrzynka 0/60, brak paska i znaku podróży, adresy podróży wracają na Siedzibę. „Przywróć poprzedni zapis" oddaje podróż w tej samej minucie (336, pauza). Samo „Mapy": podróż się kończy, rekord 17 zostaje, strata nazwana na stronie. Przycisk widzi tylko konto z uprawnieniem do poprzedniego zapisu; nadałem je lokalnemu kontu poleceniem operatora. |
| 7 | Okno końca zamknięte krzyżykiem na telefonie | widziane | „✕" ma 48×48, zamyka; ekran pod spodem i cztery zakładki działają, „Koniec podróży" otwiera okno znowu, „⋯" → „Zakończ" kończy. |
| 8a | Plakietka nad głową przy „Gdziekolwiek" | widziane | Samo „Wędruj", bez kierunku. |
| 8b | Plakietka po zmianie reguły w połowie kroku | widziane | Zmiana w min 20: plakietka i „Teraz" do min 25 „Wędruj", „Potem" zmienia się od razu, potem „Wędruj · dalej od obozu". Zmiana odwrotna w min 35: stary napis do końca kroku (40). |
| 9 | Stukanie kafelków na telefonie | widziane | Stan złożony, kafelek 90. Każdy z 8 stukniętych kafelków (42×48) daje swój wiersz; odkryte są podświetlone razem z wierszem tabeli. |
| 10 | Duże okno mapy | widziane | Ten sam stan, komputer. Cały świat bez przewijania, najechanie daje wiersz kafelka, Escape zamyka. |
| 11 | Karta „Okolica" daleko od obozu, numery dwucyfrowe | widziane | „90 kafelków od obozu (-64, -52): …" mieści się; wysokość 352 px stała dla 37 najechanych kafelków. |
| 12 | Ucieczka „Podmuchem" i napaść po niej | widziane | Własny program. Podróż od obozu: wilk w 225 (kafelek 40) odrzucony, „starcie przerwane"; następna napaść w 451. Drugi raz, stan złożony blisko obozu: ucieczka zakończona w 209, napaść w 276, czyli po 67 min — więcej niż połowa spokoju (58), mniej niż cały (116). Połowa spokoju po ucieczce działa. |
| 13 | Reguła „Czas do możliwej napaści" z „Czujnością" | widziane | Próg 30 min, dwie podróże. Reguła działa dokładnie poniżej progu: 31 min — nie, 22 min — tak; po walce 33 — nie, 24 — tak; w drugiej podróży 31 — nie, 26 i 22 — tak. |
| 14 | Walka przy ograniczonym ruchu, komputer | widziane | Stan złożony na minutę przed walką, 1×. Sceny stoją jako obrazy, kamera się nie zbliża, znaki ! i !! są, zdrowie obu stron się zmienia. W 5 s obraz zmienił się 10 razy; ta sama walka z pełnym ruchem 173 razy. |
| 15 | Walka osiągnięta zwykłą grą | widziane | Nowe konto, postać i program zrobione w edytorze, trzy mapy ukończone, podróż zaczęta z ekranu. Lis w 237 (100→88) i w 362 (94→82), obie wygrane, kronika się zgadza. |
| 16 | Podróż 1× w naprawdę ukrytej karcie | widziane | Strona sama podaje `visibilityState = hidden` przez cały czas. Po 120 s minuta 2 → 118 (116 min), po 125 s 126; po powrocie 128 i idzie dalej. Odczyt w ukrytej karcie spóźnia się o 2–4 min i sam to nadrabia. Wynik: `.runs/checks/walk-proby-podrozy/walk-inputs/hidden.txt`. |
| 17 | Uwagi uboczne | — | Niżej. |

W kartach przechodzonych przez playwright-cli konsola nie pokazała błędów. W przeglądarce z przypadku 16 konsoli nie zbierałem.

## Pytanie doradcy: dalej niż 29. kafelek

**Odpowiedź: postać znajduje czas na jedzenie, opatrunek i ciepło. W zwykłym przebiegu nie wygląda to jak walka za walką, ale zdarzają się krótkie ciągi, które tak wyglądają. Dla świeżej postaci źle wygląda co innego: nie brak czasu, tylko to, że jedna walka zabiera prawie całe zdrowie i energię.**

To dwie podróże, po jednym świecie każda; o medianie nic nie mówią.

**Wyrobiona postać, rozsądny program, 2×, od obozu do śmierci** (min 2515, kafelek 120, 31 walk, wszystkie od kafelka 37; `.runs/checks/walk-proby-podrozy/walk-inputs/grown-fights.txt`):

- Przerwy między walkami: najkrótsze 3, 4, 6, 9, 14, 15 min; środkowa około 41; 9 z 30 krótszych niż 25 min; najdłuższa 565.
- Z całej podróży (także sprzed 29. kafelka): walka 155 min, jedzenie 113, opatrywanie 157, robienie opatrunków 123, Otul 70, ogniska 40, zbieranie jagód 707.
- Najciaśniej: min 1348–1468, około kafelka 108, pięć walk z przerwami 31, 34, 21 i 9 min, zdrowie 30–34, bez opatrunku, ratuje się „Podmuchem". Podobnie 1584–1651 (przerwy 4, 15, 28) i 1901–1987 (31, 3, 32).
- Koło kafelka 108 postać stoi ponad 500 min, leczy się i zbiera zamiast iść dalej.

**Świeża postać, rozsądny program, od min 311 i kafelka 28** (stan złożony `past29.json`, świat wybrany tak, że postać dochodzi za 29. kafelek; `.runs/checks/walk-proby-podrozy/walk-inputs/past29-fights.txt`):

- Min 381, kafelek 35: niedźwiedź 119 zdrowia, 98→18. Potem 34 min: je i opatruje się.
- Min 420: wilk, 94→23. Potem 85 min: je, otula się, robi ognisko.
- Min 510, kafelek 40: niedźwiedź 127, postać ma 1 zdrowia i ucieka „Podmuchem".
- Min 545: zamarza na kafelku 40. Czas miała, ale po walkach energia spadła do 13 i 4.

## Uwagi uboczne (żadnej nie uznaję za wadę tej zmiany)

- Postać z wyświetlonym „Zdrowie 0" gra jeszcze turę, gdy zostaje jej ułamek punktu (przypadek 2, walka z lisem). Wygląda to jak zaokrąglenie; przyczyny w kodzie nie sprawdzałem.
- Po śmierci „Potem" dalej nazywa następną regułę, na mapach też.
- Na dużej mapie przy 90 kafelkach pole ma około 11 px: czytelne po najechaniu, drobne dla oka.
- Na telefonie stuknięcie wiersza tabeli terenu nie zostawia zaznaczenia; stuknięcie rysunku zostawia.

## Czego nie sprawdziłem

- Wyzerowania gry na telefonie (tylko komputer).
- Położenia tabeli pod kartą „Okolica" przy otwartej zakładce „Teren".
- Ukrytej karty dłużej niż 2 min, przy 2× i w zwykłym oknie przeglądarki. Nie odczytałem też, czy w tych 2 min była walka.
- Ograniczonego ruchu na telefonie oraz innych przeglądarek niż Chromium.
- Świeżej postaci za 29. kafelkiem w podróży granej na ekranie od obozu: była jedna, od stanu złożonego. Świeża z programem rozsądnym od obozu doszła na ekranie do kafelka 17.
- Zestawu testów nie uruchamiałem (zakaz w zleceniu).

## Ślady i sprzątanie

- Zrzuty i zapisy przebiegu (kronika, minuty, wiersze): `.runs/checks/walk-proby-podrozy/`. Do publicznego repozytorium zrzutów nic nie wysłałem, bo zlecenie każe niczego nie wypychać.
- Skrypty i stany: `.runs/checks/walk-proby-podrozy/walk-inputs/` w ignorowanym katalogu zadania. Skrypty mają wpisane ścieżki dawnego `.runs/walk/`; żeby je powtórzyć, trzeba tam znów postawić zbudowaną kopię gry.
- Kopie robocze stały w `.runs/walk/new` (`3c22b0516`) i `.runs/walk/old` (`3b3b8d345`). Obie usunięte przez `git worktree remove --force` i `git worktree prune`, a cały katalog `.runs/walk/` skasowany; nic z niego nie zostało. Lokalne gry i przeglądarka są zatrzymane. Katalog `.playwright-cli/` w głównej kopii nie jest z tego przejścia i go nie ruszałem.
- Kodu gry nie zmieniałem, niczego nie zatwierdziłem ani nie wypchnąłem.

**Unread material:** none

**Searches not found or unclear:**

- How to hide a tab for real: `.claude/skills/loop2-play/SKILL.md` gives no way, and a page driven by playwright-cli never became hidden; done with a full Chromium over raw CDP (`.runs/checks/walk-proby-podrozy/walk-inputs/hidden.mjs`).
- The control „Zacznij od nowa": the skill does not name it, and it was absent from the account menu and from Programy until the local account got the previous-save privilege with `dist/server/account-previous-save.js grant <email>`.
- The limit of 5 registrations an hour on one local server: the skill does not name it; met as the answer 429 and passed by reusing accounts and a second local start.
