---
title: "loop2: gra nie cofa postępu, gdy zginie odpowiedź serwera na zapis"
status: draft
created: 2026-12-22
updated: 2026-12-22
tags: [zadanie]
related: "the project note in the author's notes"
---

## Po co to

- **Jak jest dziś:** serwer przyjmuje zapis, ale odpowiedź ginie. Gra ponawia, dostaje odmowę, pisze „Gra została zapisana w innej przeglądarce. Wczytano ten zapis.” i cofa postęp. Wynika to z kodu; nikt tego nie odtworzył.
- **Kto to odczuwa:** gracz ze słabym połączeniem, najłatwiej na telefonie.
- **Co jeśli nic:** rzadka strata postępu i komunikat o przeglądarce, której nie było.

# loop2: gra nie cofa postępu, gdy zginie odpowiedź serwera na zapis

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Gdy serwer przyjmie zapis, a jego odpowiedź nie dotrze do przeglądarki, gra ponawia zapis ze starym numerem i dostaje odmowę, bo serwer ma już numer nadany właśnie tej grze.
- Gracz czyta wtedy „Gra została zapisana w innej przeglądarce. Wczytano ten zapis.”, choć grał w jednej, i traci to, co zrobił od wysłania tamtego zapisu.
- Gdy tak kończy się zapis przed „Wyloguj”, wylogowanie idzie dalej, a strata nie ma żadnego zdania.
- Zadanie sprawia, że gra rozpoznaje na serwerze własny zapis i gra dalej bez straty.

### To do

1. Gra pamięta każdy zapis, który wysłała od ostatniego potwierdzonego numeru i którego wyniku nie zna: nie było odpowiedzi albo odpowiedź nie mówi, co się stało z zapisem, np. strona błędu tunelu (Q1). Pamięta wszystkie, bez limitu liczby, jako listę ich chwil zapisu (`saveTimeMs`, liczba, którą gra wpisuje do każdego wysyłanego zapisu), i zapomina je dopiero, gdy pozna numer z serwera (Q5).
2. Gdy serwer odmawia zapisu, bo ma inny numer, a gra pamięta choć jeden taki zapis, pobiera zapis z serwera i sprawdza, czy to jeden z nich (punkt 7). Gdy tak:
   - przejmuje numer z serwera i od razu wysyła bieżący stan;
   - gracz nie widzi zdania o innej przeglądarce, gra się nie cofa, a trwająca wyprawa się nie zatrzymuje;
   - rozpoznany zapis liczy się jak potwierdzony, więc następny nie niesie już znacznika `afterRefusedLoad`, który każe serwerowi odłożyć poprzednią grę.
3. Gdy zapis z serwera nie jest żadnym z zapamiętanych albo gra żadnego nie pamięta, wszystko dzieje się jak dziś: wygrywa zapis z serwera, ze zdaniem z D-209.
4. Gdy zapisu z serwera nie uda się pobrać do porównania, liczy się to jak nieudany zapis: gra idzie dalej, stoi „Nie udało się zapisać postępu. Gra spróbuje ponownie.”, a gra ponawia w rytmie z D-208. Odpowiedź, że nie ma sesji, prowadzi tam, gdzie dziś przy zapisie (D-211) (Q2).
5. To samo działa przy zapisie przed „Wyloguj”. Po rozpoznaniu własnego zapisu gra wysyła bieżący stan, a o wylogowaniu decyduje wynik tego wysłania, według D-97. Gdy zapisu nie da się pobrać do porównania, wylogowanie się nie odbywa i stoi „Nie udało się zapisać postępu. Spróbuj wylogować się ponownie.”
6. Pamięć o takich zapisach przechodzi razem z grą przez wygaśnięcie sesji i ponowne zalogowanie w tej samej karcie na to samo konto. Przy zalogowaniu na inne konto znika razem ze stanem gry (Q3). Znika też, gdy zachowanej gry nie da się wczytać w całości i strona buduje nową albo odzyskuje jej część: wtedy wygrywa zapis z serwera, jak dziś (Q6).
7. Zapis z serwera jest własny, gdy jego `saveTimeMs` jest na liście z punktu 1. Skróty treści wchodzą zamiast niej tylko wtedy, gdy autor zmiany wykaże na scalonym kodzie, że chwila zapisu nie wystarcza; w grze działa jedna droga (Q7).
   - Autor sprawdza, że każdy wysyłany zapis dostaje nową chwilę zapisu: także ponowienie i zapisy przed „Wyloguj”, przed resetem i przed przywróceniem.
   - Gdy zegar gry stoi, czyli po nieobsłużonym błędzie (D-323) albo w trakcie resetu i przywracania (D-207), kolejne wysłanie może nieść tę samą chwilę co poprzednie. To nie przeszkadza: oba zapisy są własne i niosą ten sam stan gry.
   - Autor sprawdza, że serwer oddaje chwilę zapisu bez zmian.
8. Testy:
   - pierwszy zapis przyjęty bez odpowiedzi, gra idzie dalej, ponowienie odrzucone: gra zostaje przy swoim stanie, bez zdania o innej przeglądarce, a następny zapis niesie numer z serwera i bieżący stan;
   - to samo, gdy na serwerze leży wcześniejszy z kilku zapisów bez odpowiedzi, i to samo przy zapisie przed „Wyloguj”;
   - ponowienie i zapisy przed „Wyloguj”, resetem i przywróceniem niosą, gdy zegar gry idzie, chwilę zapisu z własnego wysłania, a nie z poprzedniego;
   - prawdziwy zapis z innej przeglądarki po zapisie bez odpowiedzi dalej wygrywa;
   - pełny dokument gry, który przeszedł przez prawdziwy serwer i bazę i wrócił, jest rozpoznany jako własny, a dokument z inną chwilą zapisu nie;
   - wygaśnięcie sesji po zapisie bez odpowiedzi: z powrotem na to samo konto, na inne konto i z zachowaną grą, której nie da się wczytać w całości.
9. D-209 dostaje zdania o tym przypadku, a D-97 zdanie o wylogowaniu; D-208 i D-211 mówią to, co wynika z punktów 4 i 6, a D-248 to, że chwilę zapisu czyta też rozpoznanie własnego zapisu.
10. Przegląd zmiany sprawdza w prawdziwej przeglądarce, z podmienionym kodem zapisu, czy błąd rzucony w kodzie zapisu dochodzi do ostatniej obsługi błędów strony: stan gry przestaje się zmieniać, stoi „Coś w grze się zepsuło — odśwież stronę.”, a w konsoli jest wiersz błędu (D-323). To podejrzenie loop2#147-1 z przeglądu fundamentu. Wynik stoi w opisie PR-a. Gdy błąd tam nie dochodzi, poprawka wchodzi do tego zadania; gdyby wymagała więcej niż zmiany w `game-saver.ts` i jego testach, autor zatrzymuje się i pyta (Q8).

### Questions to settle

- Q1. Co znaczy „zapis bez odpowiedzi”: tylko cisza (zerwane połączenie, 15 sekund bez odpowiedzi), czy także odpowiedź, która nie mówi, co się stało z zapisem, np. strona błędu tunelu?
  - Answer: a — oba. Oba takie zapisy gra pamięta i porównuje po odmowie.
  - Not chosen:
    - b) tylko cisza — gdy serwer przyjmie zapis, a tunel odda stronę błędu, gracz dalej traci postęp; kod musi odróżniać rodzaje porażki.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22: „1 a, 2 a, 3 a”
- Q2. Co robi gra, gdy po odmowie nie uda się pobrać zapisu z serwera do porównania?
  - Answer: a — to, co przy nieudanym zapisie: gracz gra dalej, a gra ponawia; przy „Wyloguj” zostaje zalogowany ze zdaniem z D-97.
  - Not chosen:
    - b) jak dziś przy odmowie: gra znika, stoi „Spróbuj ponownie”, a po połączeniu wczytuje się zapis z serwera — przy rwącym się połączeniu postęp dalej się cofa.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22: „1 a, 2 a, 3 a”
- Q3. Czy pamięć o zapisach bez odpowiedzi przechodzi przez wygaśnięcie sesji i ponowne zalogowanie w tej samej karcie?
  - Answer: a — przechodzi. Doradca dodał: „tylko dla tego samego konta. Przy zalogowaniu na inne konto lista znika razem ze stanem gry.”
  - Not chosen:
    - b) nie przechodzi — w tym zbiegu gracz traci postęp jak dziś, a D-209 musi wymienić ten wyjątek.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22: „1 a, 2 a, 3 a”
- Q4. Czy serwer i baza oddają dokument tak, że gra rozpozna własny zapis?
  - Answer: tak. Serwer zapisuje `JSON.stringify` odebranej gry, baza trzyma ten tekst w kolumnie `TEXT`, a `GET /api/saved-game` wstawia go do odpowiedzi bez zmian. Kolejność kluczy i liczby przechodzą, ale pole o wartości `undefined` znika, a `-0` staje się `0`. Chwila zapisu jest liczbą całkowitą, więc wraca bez zmian. Skrót treści, gdyby był potrzebny, nie może brać stanu gry sprzed zamiany na JSON.
  - Source: `src/server/account-routes.ts:540-545` i `:519-522`, `src/server/database.ts:159-165`, 32172129; wymaganie: doradca dnia w imieniu Mariusza, 2026-12-22: „Porównanie z zapisem z serwera nie może zależeć od tego, jak baza oddaje dokument”
- Q5. Ile wysłanych zapisów gra pamięta przy długim braku połączenia, w jakiej postaci i co robi po przekroczeniu?
  - Answer: wszystkie, bez limitu; żadnego nie wyrzuca. Domyślnie pamięta tylko chwilę zapisu (`saveTimeMs`) każdego z nich i po niej rozpoznaje własny zapis; skróty treści zostają drogą zapasową. Ponowienie co 30 sekund to 2880 liczb na dobę. Słaba strona: zapis innej przeglądarki z tej samej milisekundy gra weźmie za swój.
  - Not chosen:
    - skróty treści jako droga domyślna — cięższe, niż trzeba: porównanie musi być niezależne od kolejności kluczy, `undefined` i `-0`, a każdy wysłany zapis ma już własny znacznik.
    - całe dokumenty z limitem liczby — po przekroczeniu limitu gra wyrzuca zapis, który serwer mógł przyjąć.
    - całe dokumenty bez limitu — pamięć karty rośnie do 180 MB na dobę.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22: „Ustal, ile gra ich trzyma i co robi po przekroczeniu. Nie wolno wyrzucić tego, który serwer mógł przyjąć.”; chwila zapisu zamiast skrótów: Mariusz, 2026-12-22: „tak jak rekomendujesz po krytyce”, przy notatce z krytyką decyzji w notatkach autora: „Własny zapis gra rozpoznaje domyślnie po chwili zapisu (`saveTimeMs`) z listy zapisów wysłanych bez odpowiedzi. Skróty treści zostają drogą zapasową.”
- Q6. Co z pamięcią o zapisach, gdy po ponownym zalogowaniu zachowanej gry nie da się wczytać w całości?
  - Answer: a — pamięć znika i wygrywa dobry zapis z serwera, jak dziś. Słaba strona: gracz czyta zdanie o innej przeglądarce, choć jej nie było.
  - Not chosen:
    - b) pamięć zostaje — gra rozpoznaje dobry zapis jako swój i nadpisuje go nową albo okrojoną grą, a serwer nie odkłada go jako poprzedniego zapisu.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22: „1 a, 2 tak (wszystkie cztery), 3 przyjęty”
- Q7. Kiedy wchodzi droga zapasowa, czyli skróty treści?
  - Answer: a — tylko w budowie: autor bierze skróty zamiast chwili zapisu, gdy na scalonym kodzie wykaże, że chwila zapisu nie wystarcza. W grze działa jedna droga. Ryzyko, że zapis innej przeglądarki z tej samej milisekundy gra weźmie za swój i go nadpisze, jest przyjęte i staje w decyzji.
  - Not chosen:
    - b) w grze działają obie, po zgodnej chwili zapisu gra porównuje jeszcze skrót — wraca cała praca, którą krytyka uznała za zbędną: kolejność kluczy, `undefined` i `-0`.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22: „1 a, 2 a. Do 1: ryzyko tej samej milisekundy przyjęte, zapisz je w decyzji.”
- Q8. Co, jeśli sprawdzenie z punktu 10 pokaże, że błąd nie dochodzi do ostatniej obsługi?
  - Answer: a — poprawka wchodzi do tego zadania. Doradca dodał: „gdyby poprawka wymagała więcej niż zmiany w `game-saver.ts` i jego testach, autor zatrzymuje się i pyta.”
  - Not chosen:
    - b) przegląd tylko opisuje wynik, a poprawka dostaje osobne zadanie — dochodzi cały cykl, a do tego czasu gra po takim błędzie toczy się dalej bez ostrzeżenia.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22: „1 a, 2 a”

## Context

### Do porównania ze scalonym kodem przed startem cyklu

- Zadanie czeka na cykl zapisów między wersjami (notatka tamtego zadania w backlogu autora, gałąź `task/zapisy-miedzy-wersjami`) i opisuje stan po nim. Przy pisaniu tego dokumentu gałąź stała na 312462eb: miała już nowe brzmienie decyzji, a kodu poniżej jeszcze nie zmieniła. Opis zmian w kodzie pochodzi więc z planu tamtego cyklu.
- `src/browser/view/game-saver.ts`: doszło wysłanie bieżącej gry przed resetem i przywróceniem, które dzieli kod z zapisem przed „Wyloguj”. Sprawdzić, czy rozpoznanie własnego zapisu obejmuje oba.
- „Zatrzymana gra” (D-207): od tego wysłania do końca resetu albo przywracania zegar stoi i nic innego się nie zapisuje. Sprawdzić, że pobranie do porównania i ponowne wysłanie mieszczą się w tym czasie, a reset albo przywracanie dostaje numer z ostatniego wysłania.
- Znacznik `afterRefusedLoad`: niosą go też pierwszy zapis po przeniesieniu starszej gry, po przywróceniu i po resecie wybranego zakresu. Sprawdzić, że gaśnie po rozpoznaniu własnego zapisu w każdym z tych przypadków.
- Gra po wygaśnięciu sesji: `startFrom` w `src/browser/view/app.ts` idzie przez nowy moduł `src/browser/view/opened-save.ts`. Sprawdzić, którędy przechodzi pamięć o zapisach bez odpowiedzi i co się z nią dzieje, gdy zachowana gra przejdzie przez czytnik.
- Reset i przywracanie przeszły do `src/browser/view/page-swap-acts.ts`, a `src/browser/view/page-game-acts.ts` trzyma dalej wylogowanie.
- Brzmienie D-204, D-206, D-207, D-208, D-399, D-402 i D-544 porównać z cytatami niżej. D-97, D-209 i D-211 na gałęzi są takie same jak na `main`.

### Fakty i ustawienia domyślne

- Pełny opis i dowody: propozycja F-2 w the note of the foundation review in the author's backlog. Drogi w przeglądarce nikt nie uruchomił; zmienioną drogę sprawdza się ręcznie w przeglądarce (D-75).
- `Defect introduced by: none`, bo dzisiejsze zachowanie jest tym, co każe D-209, a tego przypadku zadanie z https://github.com/mariusznazar/loop2/pull/43 nie przewidziało (przyjął doradca dnia, 2026-12-22).
- Miejsca w kodzie: `answered`, `halt` i `sendNow` w `src/browser/view/game-saver.ts`, `keep` w `src/browser/view/state-store.ts`, `reloadAfterConflict` i `enter` w `src/browser/view/app.ts`, `logOut` w `src/browser/view/page-game-acts.ts`.
- Każde ponowienie czyta grę od nowa i wpisuje nową chwilę zapisu (`withSaveTime` w `sendNow`, D-248), więc na serwerze może leżeć każdy z wysłanych zapisów. Pole `saveTimeMs` jest też na gałęzi `task/zapisy-miedzy-wersjami` (e8ed69c1).
- Tylko dla drogi zapasowej: gra ma już skrót treści, który nie zależy od kolejności kluczy: `contentFingerprint` i `canonicalText` w `src/browser/sim/judging-record.ts` (64 bity, pomyłka raz na około 2^62). Czy użyć tego samego, wybiera cykl. `canonicalText` pisze pole `undefined` jako tekst, więc skrót trzeba liczyć z dokumentu po zamianie na JSON.
- Zapis, który nie wyszedł z przeglądarki (za duży albo wyjątek przed wysłaniem), nie może leżeć na serwerze, więc gra nie musi go pamiętać.
- Ustawienie domyślne: rozpoznanie działa przy każdym zapisie, który gra wysyła, także przed resetem i przywróceniem i po nich (przyjął doradca dnia, 2026-12-22).
- Ustawienie domyślne: pobranie do porównania należy do zapisu, który trwa; chwila zapisu w tym czasie czeka na koniec, jak dziś przy zapisie w drodze (D-207).
- Ustawienie domyślne: zdanie o nieudanym zapisie i rytm ponowień trwają do udanego zapisu bieżącego stanu, jak dziś (D-208); samo rozpoznanie ich nie zeruje.
- Ustawienie domyślne: gdy zapis z serwera okaże się cudzy, gra idzie dzisiejszą drogą i pobiera go jeszcze raz (`reloadAfterConflict`).
- Ustawienie domyślne: wyjątek w kodzie porównania albo obsługi odpowiedzi, już po wysłaniu zapisu, liczy się jak nieudany zapis: zdanie i ponowienia według D-208, chwila zapisu zostaje na liście, a błąd idzie do ostatniej obsługi (D-323). Bez tego gra przestałaby zapisywać bez słowa (przyjął doradca dnia, 2026-12-22).
- Pobranie do porównania ma ten sam limit 15 sekund co zapis (`defaultTimeoutMs` w `src/browser/account-api.ts`), więc zapis, pobranie i ponowne wysłanie przy „Wyloguj” mogą trwać razem do 45 sekund.
- Po błędzie, którego żaden kod nie obsłużył, zapisywanie idzie dalej (D-323), więc rozpoznanie własnego zapisu też działa; gdy zapis z serwera jest cudzy, strona nie buduje nowej gry.
- Bez zgaszenia znacznika `afterRefusedLoad` następny zapis odłożyłby na miejsce poprzedniego zapisu rozpoznany zapis tej samej gry i nadpisał grę, którą gracz mógłby przywrócić (D-399, D-544).

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Brzmienie z gałęzi `task/zapisy-miedzy-wersjami` (312462eb), bo zadanie rusza po jej scaleniu.

- **D-209** — „accepts a save only when it names as its basis the revision of the saved game state the server holds, or 0 where the account has none, refusing every other. The browser whose save it refuses so drops its unsaved game state, loads the server's saved game state — a manual map run that went on coming back paused (D-212) — shows „Gra została zapisana w innej przeglądarce. Wczytano ten zapis.” in `warning` on the header line of D-208 until its first successful save, and plays on from the loaded state, saving as D-207 gives.”
  - Zmiana: gdy zapis z serwera jest jednym z wysłanych przez tę grę, a jej nieznany był wynik wysłania, przeglądarka przejmuje jego numer i gra dalej. Zasada serwera bez zmian.
- **D-97** — „when the server refuses the save as based on an earlier save than another browser's (D-209) or as too large (D-208), logout goes on”; „When that save fails for want of a connection or by an error of the server, logout does not happen and the game stays with „Nie udało się zapisać postępu. Spróbuj wylogować się ponownie.””
  - Zmiana: przed wylogowaniem gra najpierw rozpoznaje własny zapis i wysyła bieżący stan; gdy nie da się go pobrać do porównania, wylogowanie się nie odbywa.
- **D-208** — „When one fails, the header line under the menu bar shows „Nie udało się zapisać postępu. Gra spróbuje ponownie.” in `warning`, or, once the save before a logout has failed, the sentence D-97 gives for that failure, and the game retries the save after 5, 10 and 20 real seconds and then every 30 real seconds, each time with the game state of that moment”
  - Zmiana: za nieudany zapis liczy się też odmowa, po której nie udało się pobrać zapisu z serwera do porównania.
- **D-211** — „the unsaved game state stays in the page's memory only, never in the browser's lasting storage […]. After a sign-in to the same account the game sends that state and goes on from it […]; after a sign-in to another account the state is dropped”
  - Zmiana: razem ze stanem zostaje i znika pamięć o zapisach bez odpowiedzi. Niezmiennik `expired-session-unsaved-progress` bez zmian.
- **D-207** — „the browser has at most one save request in flight, each sent with `keepalive`, and a moment of saving during one is sent after its answer”; „From the sending of the save that a reset or a restore makes of the present game until that act ends, the game stands still”
  - Bez zmiany.
- **D-206** — „The browser marks the first save after every refused load”; **D-204** — „The body of the first save after a refused load, after the carrying that follows one (D-206, D-213), after a restore (D-544) and after a reset of a part of the game (D-402) holds as well the field `afterRefusedLoad` with the value `true`”
  - Bez zmiany: rozpoznany zapis był tym pierwszym i serwer go przyjął.
- **D-399** — „An accepted save so marked […] moves the stored saved game state into the previous save whatever the version of either”
  - Bez zmiany. Niezmiennik `previous-save-slot` bez zmian.
- **D-402** — „After the confirmation the page saves the present game first […] and where that save does not succeed, nothing is reset, the game goes on and one sentence says so.”; **D-544** — „After the confirmation the page saves the present game, which stands still from then on as D-207 gives”
  - Bez zmiany: zapis po rozpoznaniu i ponownym wysłaniu jest udany.
- **D-210** — „The server refuses a save of the game state whose version of the shape is lower than the version of the saved game state it holds, comparing that number before the basis of D-209”
  - Bez zmiany: po tej odmowie gra niczego nie porównuje.
- **D-248** — „a saved document carries the moment it was saved, written on its way to the document, and the game state the browser view holds stays the value it was”; w uzasadnieniu: „between saves nothing reads it but the catch-up, once, on a loaded state”
  - Zmiana: chwilę zapisu czyta też rozpoznanie własnego zapisu po odmowie, więc zdanie z uzasadnienia przestaje być prawdziwe. Zasada bez zmian.
- **D-323** — „an exception or a rejected promise, the game state held in the page changes no more until the page is reloaded, and saving goes on as D-207, D-208 and D-97 give it”
  - Bez zmiany: punkt 10 sprawdza, czy gra ją spełnia przy błędzie w kodzie zapisu.
- **D-212** — bez zmiany.

## Settlements to record

Candidates: 10 shown, 10 accepted — 2026-12-22

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Po odmowie z powodu innego numeru gra, która nie zna wyniku któregoś ze swoich zapisów, pobiera zapis z serwera i gdy to jeden z nich, przejmuje jego numer i wysyła bieżący stan, bez zdania i bez cofania; inaczej wygrywa zapis z serwera. | sentence of D-209 | wybór Mariusza z 2026-12-22 w F-2 („poprawka gry”); nie wybrano: samo zdanie „Accepted with it” w D-209, gra bez zmian — gracz dalej traci postęp i szuka drugiej karty | czy zmienić grę, czy tylko opisać stratę |
| 2 | Wynik zapisu jest nieznany po ciszy i po każdej odpowiedzi, która nie mówi, co się stało z zapisem. | sentence of D-209 | Q1 | czy strona błędu tunelu uruchamia sprawdzenie |
| 3 | Gra pamięta każdy zapis o nieznanym wyniku od ostatniego potwierdzonego numeru i żadnego nie wyrzuca. | sentence of D-209 | Q5 | czy obciąć listę przy długim braku połączenia |
| 4 | Odmowa, po której nie udało się pobrać zapisu z serwera do porównania, liczy się jak nieudany zapis. | sentence of D-208 | Q2 | czy zdjąć grę z ekranu i czekać na połączenie |
| 5 | Zapis przed „Wyloguj” też najpierw rozpoznaje własny zapis i wysyła bieżący stan, a wylogowanie idzie dalej dopiero po nim. | sentence of D-97 | wybór Mariusza z 2026-12-22 w F-2; „To do”, punkt 5 | czy wylogować po samym rozpoznaniu i stracić postęp od tamtego zapisu |
| 6 | Pamięć o zapisach bez odpowiedzi zostaje z grą po wygaśnięciu sesji dla tego samego konta i znika przy innym. | sentence of D-211 | Q3 | czy po ponownym zalogowaniu gracz dalej traci postęp |
| 7 | Rozpoznany zapis liczy się jak potwierdzony, także dla znacznika pierwszego zapisu po zastąpieniu gry. | sentence of D-209 | doradca dnia, 2026-12-22: „Trzy założenia bez pytania przyjęte”; „To do”, punkt 2 | czy ponowić ze znacznikiem i nadpisać poprzedni zapis |
| 8 | Pamięć o zapisach bez odpowiedzi znika, gdy zachowanej gry nie da się wczytać w całości, więc wygrywa zapis z serwera. | sentence of D-211 | Q6 | czy nowa albo okrojona gra nadpisze dobry zapis |
| 9 | Gra rozpoznaje własny zapis po chwili zapisu: gdy chwila zapisu z serwera jest na liście zapisów o nieznanym wyniku, to jej zapis. | sentence of D-209 | Q5 | czy porównywać skróty treści |
| 10 | Gra może wziąć za swój zapis innej przeglądarki z tej samej milisekundy i go nadpisać; to ryzyko jest przyjęte. | sentence of D-209 | Q7 | czy dołożyć drugie porównanie, żeby je usunąć |

## Out of scope

- Zamknięcie albo odświeżenie strony, zanim gra rozpozna swój zapis: pamięć o wysłanych zapisach przepada i zostaje dzisiejsze zachowanie.
- Serwer i baza.
