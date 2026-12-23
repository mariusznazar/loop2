---
title: "loop2: postać i programy przechodzą do nowej wersji zapisu gry, a reset da się zrobić częściami"
status: draft
created: 2026-12-22T15:14
updated: 2026-12-22
tags: [zadanie]
related: "the task's project note"
---

## Po co to

- **Jak jest dziś:** każda zmiana kształtu zapisu kasuje całą grę: postacie, skrzynkę, odkrycia i programy. Od końca października było ich ponad 20, a projekt rzemieślnika dołoży kolejne. Konto z uprawnieniem może wciągnąć programy z poprzedniego zapisu, ale program z jednym nieznanym elementem przepada w całości, a postać zawsze.
- **Kto to odczuwa:** Mariusz, gdy gra: po każdej wersji buduje programy i postać od zera, a programy są coraz dłuższe. Tak samo każdy przyszły gracz.
- **Co jeśli nic:** gra dalej zaczyna się od nowa po każdej większej zmianie, więc coraz trudniej ocenić dalsze mapy i drzewa, bo trzeba do nich najpierw dojść.

# loop2: postać i programy przechodzą do nowej wersji zapisu gry, a reset da się zrobić częściami

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Każda zmiana kształtu zapisu kasuje dziś całą grę: postacie, skrzynkę, odkrycia i programy (D-206). Gracz po każdej wersji buduje je od zera, a programy są coraz dłuższe.
- Zadanie sprawia, że gra przechodzi do nowej wersji z postaciami i programami, przepada tylko to, czego nowa wersja nie rozumie, a gracz czyta, co to było.
- Gracz, który sam chce zacząć od nowa, wybiera, co kasuje, i może to cofnąć.

### To do

1. Gra przenosi starszy zapis. Osobny czytnik, obok ścisłego wczytania bieżącej wersji, bierze ze starego dokumentu znane części i wkłada je do świeżej gry; część, której nie rozumie, pomija i podaje jej nazwę (Q1). Pierwsza przenoszona wersja to 24 (Q2). Starszy zapis kończy się jak dziś: nową grą ze zdaniem z D-96.
2. Przechodzą: postacie (imię, archetyp, wprawa, wyposażenie ze zużyciem, przebyte mapy, pokolenie), skrzynka z egzemplarzami, zużyte wskrzeszenia, Zrozumienie, otwarte mapy, programy z planem wyprawy i wybór programu przy postaci, pokazane podpowiedzi samouczka, tempo i liczniki numerów programów i postaci. Zła wartość jednej rzeczy zabiera tylko tę rzecz (egzemplarz, umiejętność, program), a nie całą postać. Postać o archetypie, którego gra nie ma, przepada, a jej wyposażenie idzie do skrzynki.
3. Drzewo umiejętności zostaje kupione, jeśli wszystkie kupione stopnie da się mieć według nowych danych. Wraca puste, z oddanymi punktami, gdy kupiona gałąź zniknęła, ma mniej stopni, wymaga wyższego poziomu, niż postać ma, albo całość kosztuje więcej punktów, niż postać ma (Q3).
4. Trwająca wyprawa się kończy: postać odzyskuje założone wyposażenie, a zawartość plecaka idzie do skrzynki, ile się zmieści. Pętle się zatrzymują tak samo, z plecakiem do skrzynki, a czekająca w nich wprawa jest wypłacona. Wyprawa, która już skończyła się przejściem mapy albo śmiercią, zamyka się jak „Zakończ”: niczego nie oddaje drugi raz, a nierozliczone pierwsze przejście mapy najpierw się rozlicza. Przepada wprawa z trwającej wyprawy ręcznej i czas pętli od ostatniego zapisu (Q4).
5. Gra dopisuje do Zrozumienia to, co wynika wprost z już odkrytego, np. nowe drzewo dla czynności odkrytej dawno; postać dostaje nowe umiejętności swojego archetypu z wprawą 0 (Q6).
6. Program przechodzi w całości. Element, którego gra nie ma, stoi na swoim miejscu ze starą nazwą i powodem „nie działa w tej wersji: {nazwa}”, np. „nie działa w tej wersji: Wytwórz — tłuk” (Q5):
   - reguła z takim elementem w czynności albo w dowolnej części warunku jest pomijana, a grupa z takim elementem w swoim warunku jest pomijana cała;
   - rzecz z planu wyprawy stoi oznaczona i nie jest brana ani wynoszona;
   - reszta programu działa, program da się wysłać, puścić w pętlę, skopiować i edytować, a edycja innego miejsca nie rusza oznaczonego elementu;
   - gracz element poprawia albo usuwa; nowego takiego elementu nie da się dodać.
7. Zapis bieżącej wersji, którego ścisłe wczytanie nie przyjmuje, przechodzi przez ten sam czytnik zamiast przepadać w całości, a konsola przeglądarki dostaje o tym jedną linię bez treści zapisu (Q11).
8. Po przeniesieniu nad grą stoi raz komunikat „Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.”, a za nim tylko te zdania, które są prawdziwe (Q10):
   - „Trwające wyprawy i pętle zostały zakończone.”
   - „Drzewa z oddanymi punktami: Zbieranie małych przedmiotów (Mag Jan).”
   - „Przepadło: tłuk × 2, umiejętność Wytwarzanie prostych narzędzi (Mag Jan).” — także rzeczy, które nie zmieściły się w skrzynce.
   - „Programy z elementami, które nie działają w tej wersji: Las nocą.” — także program, w którym nie działa tylko rzecz z planu wyprawy (Q13).
   - Po uratowaniu zapisu bieżącej wersji (punkt 7) zamiast „Gra ma nową wersję. […]” stoi „Zapis był uszkodzony. Gra wczytała z niego to, co się dało.” (Q12).
9. Miejsce „Zacznij od zera” na ekranie Programy zajmuje „Zacznij od nowa”, które otwiera okno z polami wyboru (Q7). Okno mówi przed potwierdzeniem, co zniknie i że grę da się potem przywrócić z poprzedniego zapisu, a bez zaznaczonego pola potwierdzić się go nie da. Pola:
   - **Postacie** — znikają postacie z imieniem, wprawą, drzewami i założonym wyposażeniem, ich pętle z czekającą wprawą i trwająca wyprawa z zawartością plecaka; wskrzeszenia wracają do pełnej liczby.
   - **Skrzynka** — znika jej zawartość. Wyposażenie założone na postaciach zostaje.
   - **Mapy** — zostają otwarte tylko mapy początku gry, a postacie zapominają, które mapy przeszły, więc pierwsze przejście znów daje wprawę. Trwająca wyprawa i pętle kończą się jak w punkcie 4.
   - **Odkrycia** — Zrozumienie wraca do stanu nowej gry. To pole zaznacza i blokuje pole „Postacie”, a okno mówi dlaczego: „Postacie znają umiejętności, które trzeba będzie odkryć od nowa.”
   - **Programy** — zostaje jeden pusty program na start. Trwająca wyprawa i pętle idą dalej ze swoją kopią programu.
   - **Wszystko** — skrót, który zaznacza wszystkie pola; wynik jest taki jak nowa gra, z podpowiedziami samouczka od początku.
   Przy „Mapy” razem ze „Skrzynka” najpierw kończy się wyprawa, a potem znika skrzynka, więc plecak przepada i okno to mówi. Sama „Skrzynka” nie przerywa wyprawy ani pętli.
10. Każdy reset odkłada obecną grę jako poprzedni zapis. Przycisk „Wciągnij programy z poprzedniego zapisu” znika, a w jego miejscu stoi „Przywróć poprzedni zapis”: obecna gra i poprzednia zamieniają się miejscami, a starsza z nich przechodzi przez czytnik z punktu 1 (Q8). Przycisk pyta o potwierdzenie: „Obecna gra i poprzedni zapis zamienią się miejscami. Jeśli poprzedni zapis jest ze starszej wersji, jego wyprawy i pętle się zakończą.” (Q14)
11. Przenoszenie działa dla każdego gracza. Resety i przywracanie widzi konto z uprawnieniem do poprzedniego zapisu, jak dziś. O tym, komu są dostępne, decyduje w kodzie przeglądarki jedno miejsce i w kodzie serwera jedno miejsce, tak żeby otwarcie ich dla wszystkich było później jedną zmianą (Q9).
12. Reguła „Co robi autor zmiany kształtu zapisu” z *Context* wchodzi do `guidelines/coding-saved-game.md` (nagłówek „Wersja podnoszona razem z kształtem”), a pilnują jej testy z *Acceptance criteria*. Opis uprawnienia w `.claude/skills/loop2-deploy/SKILL.md` i zdania o dwóch przyciskach w `guidelines/styleguide-browser-view.md` i `guidelines/testing.md` mówią to, co gra robi po zmianie. Zmienia się też zdanie `guidelines/testing.md` (ok. wiersza 174) o tym, że dokument każdej poprzedniej wersji jest odrzucany: wersje od pierwszej przenoszonej są teraz przenoszone.

### Acceptance criteria

- Test trzyma po jednym pełnym zapisie każdej przenoszonej wersji i sprawdza, co z niego zostało i co zostało nazwane jako utracone.
- Każda kombinacja pól okna „Zacznij od nowa” daje grę, którą ścisłe wczytanie przyjmuje i w której da się założyć postać, jeśli żadnej nie ma, i wysłać ją na mapę.
- Test wymaga, żeby każde pole pełnego zapisu bieżącej wersji było albo przeniesione, albo wymienione wprost jako pomijane; nowe pole bez jednego z tych dwóch oblewa test (Q1).
- Test oblewa zmianę, która usuwa z danych gry element możliwy w programie, przedmiot, umiejętność, gałąź, mapę, stworzenie albo archetyp bez wiersza ze starą nazwą.
- Żadna wartość, jaką może zawierać stary dokument, nie powoduje wyjątku, a błąd kodu czytnika zostawia zapis na serwerze nietknięty, jak dziś (D-213).

### Questions to settle

- Q1. Jak gra czyta starszy zapis i co musi zrobić autor każdej następnej zmiany?
  - Answer: a — osobny czytnik bierze znane części i wkłada je do świeżej gry, a czego nie rozumie, pomija i wymienia; autor zwykle nie robi nic, a jeden wiersz dopisuje, gdy coś usuwa albo przemianowuje. Doradca dodał: test pełnego zapisu bieżącej wersji wymaga, żeby każde pole było przeniesione albo wymienione jako pomijane.
  - Not chosen:
    - b) łańcuch kroków 25→26→27 — autor pisze krok przy każdym podniesieniu, a jeden błąd w kroku psuje cały zapis; kroki trzeba trzymać na zawsze.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22, odpowiedź na paczkę pytań, pozycja 1: „1 a”
- Q2. Od której wersji przenosimy i co z grą, którą Mariusz ma dziś (wersja 24)?
  - Answer: a — od wersji 24, a Mariusz nie wchodzi do gry na serwerze między scaleniem spotkania rzemieślnika a scaleniem tego zadania, więc gra 24 przechodzi wprost. Pilnuje tego doradca dnia.
  - Not chosen:
    - b) od wersji 24, a Mariusz gra normalnie — przechodzi gra zaczęta na wersji 25, dzisiejsza przepada.
    - c) od wersji 25 — jak b, trochę mniej testów.
  - Source: human — Mariusz przez doradcę dnia, 2026-12-22: „3. a” (u niego pytanie 3)
- Q3. Kiedy drzewo umiejętności „się zmieniło” i wraca puste?
  - Answer: a — gdy kupionych gałęzi nie da się już mieć według nowych danych. Doradca: „zgodne z jego „2a”: chodziło o to, żeby nie kupować od nowa bez potrzeby”.
  - Not chosen:
    - b) po każdej zmianie drzewa, także samej liczby, z odciskiem drzewa w zapisie — każde strojenie liczb każe kupować drzewo od nowa, a wersje 24 i 25 potrzebują wyjątku.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22, odpowiedź na paczkę pytań, pozycja 3: „3 a”
- Q4. Co wraca z wyprawy, która trwała w chwili zmiany wersji?
  - Answer: a — wyposażenie wraca, plecak idzie do skrzynki, pętle stają z wypłaconą wprawą. Doradca dodał: rzeczy, które nie zmieściły się w skrzynce, stoją w komunikacie z Q10.
  - Not chosen:
    - b) jak „Zakończ” i „Zatrzymaj”, zawartość plecaka przepada — gracz traci rzeczy wzięte ze skrzynki.
    - c) pętle ruszają same i nadrabiają nieobecność — program z niedziałającą regułą mógłby zabijać postać bez wiedzy gracza; droższe w kodzie i testach.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22, odpowiedź na paczkę pytań, pozycja 4: „4 a”
- Q5. Jak wygląda w programie element, którego nowa wersja nie ma?
  - Answer: a — stoi na miejscu ze starą nazwą i powodem „nie działa w tej wersji: {nazwa}”, a jego reguła jest pomijana.
  - Not chosen:
    - b) to samo bez nazwy — autor nie dopisuje nic, ale gracz nie wie, co tam było.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22, odpowiedź na paczkę pytań, pozycja 5: „5 a”
- Q6. Czy gra dopisuje do Zrozumienia rzeczy, które stary zapis powinien już znać?
  - Answer: a — tak, gdy wynika to wprost z tego, co już odkryte.
  - Not chosen:
    - b) nie — takiego drzewa stary zapis nie dostałby nigdy.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22, odpowiedź na paczkę pytań, pozycja 6: „6 a”
- Q7. Co kasuje reset „same postacie”?
  - Answer: żadna z pokazanych dróg — jeden reset z wyborem zakresu polami: Postacie, Skrzynka, Mapy, Odkrycia, Programy i skrót „Wszystko”. Pole „Odkrycia” dodał doradca dnia, bo Mariusz ich nie wymienił. Gdzie jedno pole wymusza drugie, okno to pokazuje. „Odkrycia” wymuszają „Postacie”: postać trzyma archetyp i kupione gałęzie, a zapis przyjmuje je tylko wtedy, gdy zna je Zrozumienie (`archetypeOf` i `characterSkills` w `src/browser/sim/saved-game.ts`).
  - Not chosen:
    - a) wszystko poza programami jako osobny reset — tę kombinację daje teraz okno.
    - b) tylko postacie, a skrzynka, odkrycia i mapy zostają na stałe — też jest jedną z kombinacji okna.
  - Source: human — Mariusz przez doradcę dnia, 2026-12-22: „powiedziałbym, że reset postaci, to reset postaci, reset skrzynki osobno i reset map osobno / zawsze można zresetować wszystko, albo tylko wybrany zakres może wybierając zakres jakimiś checkboxami?”
- Q8. Co z przyciskiem „Wciągnij programy z poprzedniego zapisu”?
  - Answer: a — zastępuje go „Przywróć poprzedni zapis”, a każdy reset odkłada najpierw obecną grę.
  - Not chosen:
    - b) zostaje bez zmian — po przeniesieniu wersji dokładałby kopie programów, które gracz już ma.
    - c) znika bez zastępstwa — resetu nie da się cofnąć.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22, odpowiedź na paczkę pytań, pozycja 8: „8 a”
- Q9. Dla kogo to jest?
  - Answer: a — przenoszenie dla każdego, resety i przywracanie za uprawnieniem. Doradca dodał: uprawnienie ma być w kodzie oddzielone od samych resetów tak, żeby otwarcie ich dla wszystkich było jedną zmianą.
  - Not chosen:
    - b) wszystko dla każdego, a uprawnienie znika — więcej pracy na serwerze, a dziś gra tylko Mariusz.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22, odpowiedź na paczkę pytań, pozycja 9: „9 a”
- Q10. Co gracz czyta po przejściu na nową wersję?
  - Answer: a — teksty z punktu 8.
  - Not chosen:
    - b) samo pierwsze zdanie i „Część rzeczy przepadła.” — gracz sam szuka, co zniknęło.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22, odpowiedź na paczkę pytań, pozycja 10: „10 a”
- Q11. Czy ten sam czytnik ratuje zapis bieżącej wersji, którego ścisłe wczytanie nie przyjmuje?
  - Answer: a — tak. Doradca dodał: jedna linia w konsoli, żeby błąd gry nie znikał bez śladu.
  - Not chosen:
    - b) nie, tylko starsze wersje — taki zapis dalej przepada w całości.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22, odpowiedź na paczkę pytań, pozycja 11: „11 a”
- Q12. Od jakiego zdania zaczyna się komunikat, gdy czytnik uratował uszkodzony zapis bieżącej wersji? „Gra ma nową wersję” byłoby nieprawdą.
  - Answer: a — „Zapis był uszkodzony. Gra wczytała z niego to, co się dało.”, a dalej te same zdania o stratach.
  - Not chosen:
    - b) bez osobnego zdania — gracz czyta nieprawdę o nowej wersji.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22: „12 a, 13 a, 14 a, dokument przyjęty w całości”
- Q13. Jak komunikat nazywa program, w którym nie działa tylko rzecz z planu wyprawy, a wszystkie reguły działają?
  - Answer: a — komunikat wymienia taki program, a zdanie brzmi „Programy z elementami, które nie działają w tej wersji: Las nocą.”
  - Not chosen:
    - b) nie wymienia, zdanie mówi o regułach — gracz dowiaduje się dopiero z planu wyprawy albo gdy postać pójdzie bez tej rzeczy.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22: „12 a, 13 a, 14 a, dokument przyjęty w całości”
- Q14. Czy „Przywróć poprzedni zapis” pyta o potwierdzenie?
  - Answer: a — tak, z oknem potwierdzenia.
  - Not chosen:
    - b) nie — przypadkowe dotknięcie podmienia całą grę, a to, czego nowa wersja nie wczyta, przepada na dobre.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22: „12 a, 13 a, 14 a, dokument przyjęty w całości”
- Q15. Co z niezapisanymi zmianami w kopii programu trwającej wyprawy ręcznej, gdy wyprawa kończy się przez nową wersję albo przez reset „Mapy” lub „Postacie”?
  - Answer: a — gra zapisuje je jako nowy program „{nazwa} (z wyprawy)”, a komunikat o nim mówi. Doradca dodał: tylko gdy kopia różni się od programu źródłowego; gdy gracz resetuje też programy, kopia znika razem z nimi; elementy, których nowa wersja nie zna, są oznaczone jak w każdym programie; przy zajętej nazwie, limicie długości nazwy albo liczby programów działa reguła, którą gra już ma, a gdy limit nie pozwala dodać programu, komunikat mówi to wprost i program źródłowy zostaje nietknięty; przed resetem okno mówi, że niezapisane zmiany z wyprawy zostaną zachowane jako osobny program.
  - Not chosen:
    - b) przepadają, a komunikat to mówi — praca włożona w program ginie.
    - c) nadpisują program źródłowy — gracz traci starą wersję, choć mógł chcieć zmiany odrzucić.
  - Source: human — rozstrzygnięcie doradcy dnia w imieniu Mariusza w trakcie cyklu, 2026-12-22

## Context

### Co robi autor zmiany kształtu zapisu

Reguła zakłada, że to zadanie jest już scalone; dotyczy każdego następnego, które zmienia kształt zapisu.

1. Podnosi wersję zapisu o jeden, jak dziś, i dopisuje nowe pole do pełnego zapisu bieżącej wersji w teście.
2. Mówi, co czytnik robi z nowym polem: przenosi je (i jaką wartość dostaje zapis, który go nie ma) albo wymienia je jako pomijane. Bez tego test nie przechodzi.
3. Gdy usuwa z danych gry czynność, warunek, przedmiot, umiejętność, gałąź, mapę, stworzenie albo archetyp, dopisuje jeden wiersz z jej starą nazwą. Gdy ją przemianowuje, dopisuje jeden wiersz „stare → nowe”.
4. Zapis wersji, która przestaje być bieżąca, zostawia w teście w całości, z tym, co ma z niego zostać.
5. Samych zmian liczb i nowych gałęzi drzew nie opisuje nigdzie: czytnik sprawdza przy najbliższej zmianie wersji, czy kupione stopnie da się dalej mieć. Do tego czasu drzewo zostaje takie, jakie jest, jak dziś.

### Słowa Mariusza, dosłownie (2026-12-22)

> to co moglibyśmy jeszcze rozważyć to co możemy zrobić, żeby uniknąć tak częstych resetów gry
> no bo jednak budowanie programów od zera po każdym resecie robi się już coraz bardziej czasochłonne
> pytanie czy też budowanie postaci zawsze też powinno być konieczne
> dobrze by było móc zachować postać i programy, a ewentualnie np. mieć zresetowane drzewka, a w programie oznaczone jakoś elementy, które od obecnej wersji przestają działać
> dobrze by było może też podzielić możliwość resetu progresu na elementy, żeby był możliwy reset wszystkiego, reset programów, czy reset postaci

### Fakty i ustawienia domyślne

- Opis prośby o scalenie pokazuje zrzut okna „Zacznij od nowa” i komunikatu po przeniesieniu, na komputerze i na telefonie, i prosi Mariusza, żeby na własnej grze z wersji 24 sprawdził, co przeszło; to jego pierwsze wejście na serwer po przerwie (doradca dnia, 2026-12-22).
- Kolejność: zadanie rusza po scaleniu spotkania rzemieślnika (gałąź `task/spotkanie-rzemieslnika`, wersja zapisu 25), a przed wytwarzaniem (Mariusz, „1a”). Wytwarzanie i czary podnoszą wersję po nim, więc skorzystają z przenoszenia pierwsze.
- Zadanie samo podnosi wersję o jeden, bo program zaczyna trzymać oznaczone elementy; pierwszy przeniesiony zapis to więc zapis sprzed tego zadania.
- Serwer trzyma jeden poprzedni zapis (D-399). Gra zapisana w wersji 25 wypchnie na to miejsce grę 24, a przeniesienie do następnej wersji wypchnie ją stamtąd.
- Serwer przenosi obecny zapis na miejsce poprzedniego przy zapisie wyższej wersji i przy zapisie ze znacznikiem `afterRefusedLoad` (`src/server/database.ts`). Przywracanie i reset wybranego zakresu mogą użyć tego znacznika, więc nowa trasa serwera nie jest potrzebna; czy pełny reset zostaje przy trasie `POST /api/saved-game-reset`, wybiera cykl.
- Mapy i postacie są powiązane w zapisie: mapa przebyta przez postać musi być otwarta dla gry, a pętla idzie tylko po mapie, którą postać przeszła (`game` i `earningLoop` w `src/browser/sim/saved-game.ts`, D-490). Dlatego „Mapy” czyści listę przebytych map postaci i kończy pętle.
- Po „Odkrycia” bez „Skrzynka” w skrzynce leżą rzeczy, których Zrozumienie nie zna; zapis to przyjmuje, a programy mówią o nich „jeszcze nieodkryte”.
- Punkty umiejętności liczą się z wprawy i kupionych stopni (`skillProgress` w `src/browser/sim/skills.ts`), więc opróżnienie drzewa samo je oddaje.
- Dzisiejszy czytnik programów poprzedniego zapisu, `src/browser/sim/previous-programs.ts`, czyta wersje od 1 i ma tabelę przemianowanych czynności; nowy czytnik zajmuje jego miejsce, a wiersze sprzed pierwszej przenoszonej wersji odpadają.
- Ustawienie domyślne: zapamiętane w przeglądarce oceny programów (D-441) nie przechodzą, bo nowa wersja mogła zmienić ich wynik; gracz ocenia program od nowa; przeniesiona gra dostaje w tym celu nowy moment powstania. Reset wybranego zakresu ich nie kasuje, bo ocena i tak znika, gdy zmieni się jej postać albo program; kasuje je dopiero „Wszystko”.
- Ustawienie domyślne: przywrócona gra bieżącej wersji wczytuje się jak każdy zapis — wyprawa ręczna wraca zatrzymana, a pętle nadrabiają nieobecność.
- Ustawienie domyślne: gdy poprzedni zapis jest starszy niż pierwsza przenoszona wersja, przycisk przywracania nie zmienia nic i mówi, że ta wersja gry nie umie go wczytać.
- Ustawienie domyślne: „nie działa w tej wersji” stoi przed każdym innym powodem reguły z D-310.
- Ustawienie domyślne: wyposażenie, które po zmianie danych nie pasuje do swojego miejsca, idzie do skrzynki.
- Ustawienie domyślne: przy pełnej skrzynce pierwszeństwo ma zdjęte wyposażenie, potem plecak; skrzynka ponad pojemność zostaje, jaka jest (D-386).
- Ustawienie domyślne: „wynika wprost z już odkrytego” znaczy tyle, ile dane gry wiążą z samym odkryciem; zdarzeń, które gracz pewnie przeżył, gra się nie domyśla.
- Ustawienie domyślne: „Przepadło” wymienia też postacie, mapy i odkrycia, których gra już nie ma.
- Ustawienie domyślne: po resecie „Programy” żadna postać nie ma wybranego programu, więc bierze pierwszy z listy, jak nowa.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Brzmienie z gałęzi `task/spotkanie-rzemieslnika` (bd2e97c2). Cykl zmienia każdą z tych decyzji tak, jak stoi pod cytatem.

- **D-206** — „The game discards a saved game state of any other version, loading none of it as a game, and starts the player anew”.
  - Zmiana: zapis od pierwszej przenoszonej wersji przechodzi częściami; odrzucana w całości jest tylko starsza wersja i dokument, którego czytnik nie umie otworzyć. Odrzucone tam „keeping programs from a saved game state of another version in the load itself” wraca jako osobny czytnik obok wczytania.
- **D-213** — „it loads as it stands a well-formed game state that today's rules and data of the game would not make, trimming and repairing nothing”.
  - Zmiana: ścisłe wczytanie zostaje, a dokument, którego nie przyjmie, idzie do czytnika, który przycina i nazywa to, co przyciął. Niezmiennik `save-version` zmienia się razem z D-206.
- **D-403** — „the game discards it whole and starts the player anew”.
  - Zmiana: czytnik dopisuje do Zrozumienia to, co nowa gra ma od początku, więc taki zapis przechodzi.
- **D-96** — „a saved game state that the game discards […] starts a new game, above which stands once, in `warning`, „Zapis pochodził z innej wersji gry i nie dał się wczytać. Zaczynasz od nowa.””
  - Zmiana: zdania zostają dla zapisu odrzuconego w całości, a przeniesiony dostaje komunikat z punktu 8.
- **D-399** — „the saved game state that an accepted save of a higher version (D-210), an accepted save marked as the first after a refused load (D-206) or a reset (D-402) replaced”.
  - Zmiana: ten sam znacznik niosą też zapis po przywróceniu i po resecie częściowym. Niezmiennik `previous-save-slot` mówi to samo.
- **D-400** — „One flag covers pulling the programs of the previous save (D-401) and the reset (D-402)”.
  - Zmiana: uprawnienie obejmuje przywracanie i „Zacznij od nowa”; przenoszenie go nie wymaga.
- **D-401** — „has on the screen Programy […] the button „Wciągnij programy z poprzedniego zapisu”, which fetches the previous save again and appends its programs to the end of the player's list”.
  - Zmiana: przycisk i dopisywanie programów znikają, zastępuje je „Przywróć poprzedni zapis”. Niezmiennik `previous-save-programs-reader` przechodzi na nowy czytnik albo odpada.
- **D-402** — „has in the game the control „Zacznij od zera”, which opens a confirmation saying […] that a previous save already there is replaced and its programs can no longer be pulled”.
  - Zmiana: „Zacznij od nowa” z wyborem zakresu zamiast „Zacznij od zera”, a okno mówi o przywracaniu, nie o wciąganiu programów.
- **D-310** — „the reason of a rule outside the repertoire is „gałąź niewykupiona” […] or „jeszcze nieodkryte: {name}””.
  - Zmiana: dochodzi powód „nie działa w tej wersji: {nazwa}”.
- **D-126** — „A program rule of which any part of the condition, or the target of that part, lies outside the character's repertoire is passed over whole”.
  - Bez zmiany zasady: oznaczony element leży poza repertuarem każdej postaci.
- **D-386** — „The load of a saved game state admits every game state the game's own functions make”.
  - Bez zmiany: gra po przeniesieniu też wczytuje się ściśle.
- **D-210**, **D-209**, **D-211** — bez zmiany; starsza karta przeglądarki dalej nie nadpisze nowszego zapisu, a stan zachowany po wygaśnięciu sesji przechodzi przez czytnik jak zapis z serwera.

## Settlements to record

Candidates: 11 shown, 11 accepted — 2026-12-22

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Zapis starszej wersji, od 24 wzwyż, przechodzi do gry częściami: osobny czytnik bierze to, co rozumie, a resztę pomija i wymienia graczowi. | sentence of D-206 | Q1, Q2 | czy starszy zapis odrzucić w całości, czy pisać krok na każdą wersję |
| 2 | Zapis bieżącej wersji, którego ścisłe wczytanie nie przyjmuje, przechodzi przez ten sam czytnik, a konsola dostaje jedną linię bez treści zapisu. | sentence of D-213 | Q11 | czy uszkodzony zapis przepada w całości i czy zostaje po tym ślad |
| 3 | Drzewo umiejętności po przeniesieniu wraca puste, z oddanymi punktami, tylko wtedy, gdy kupionych stopni nie da się mieć według nowych danych. | decision | Q3 | czy zmiana samej liczby w drzewie zabiera zakupy |
| 4 | Wyprawa i pętle trwające w chwili przeniesienia kończą się: wyposażenie wraca do postaci, plecak idzie do skrzynki, a wprawa czekająca w pętli jest wypłacona. | decision | Q4 | czy pętle ruszają same i czy rzeczy z plecaka przepadają |
| 5 | Element programu, którego gra już nie ma, zostaje na swoim miejscu ze starą nazwą i powodem „nie działa w tej wersji: {nazwa}”, a jego reguła jest pomijana. | decision | Q5 | czy taką regułę usunąć, i jak ją nazwać |
| 6 | Przeniesienie dopisuje do Zrozumienia to, co wynika wprost z już odkrytego, i daje postaciom nowe umiejętności ich archetypu z wprawą 0. | decision | Q6 | czy stary zapis dostaje nowe drzewo |
| 7 | „Przywróć poprzedni zapis” zamienia obecną grę z poprzednią miejscami, a każdy reset odkłada najpierw obecną grę. | decision, w miejsce D-401 | Q8 | czy wciąganie samych programów zostaje i czy reset da się cofnąć |
| 8 | „Zacznij od nowa” kasuje wybrany zakres: Postacie, Skrzynka, Mapy, Odkrycia, Programy albo wszystko; „Odkrycia” wymuszają „Postacie”, a okno to pokazuje. | sentence of D-402 | Q7 | co znika z postacią, a co z mapami |
| 9 | Przenoszenie działa dla każdego gracza, a „Zacznij od nowa” i przywracanie dla kont z uprawnieniem. | sentence of D-400 | Q9 | komu pokazać przyciski |
| 10 | Po przeniesieniu nad grą stoi raz komunikat z tym, co zostało, co się skończyło i co przepadło. | sentence of D-96 | Q10, Q12, Q13 | co gracz czyta po zmianie wersji |
| 11 | Autor zmiany kształtu zapisu mówi o każdym nowym polu, czy czytnik je przenosi, a przy usunięciu albo przemianowaniu elementu danych dopisuje jeden wiersz. | guidelines: coding | Q1; *Context*, „Co robi autor zmiany kształtu zapisu” | co następne zadanie ma zrobić przy podniesieniu wersji |

## Out of scope

- Otwarcie resetów i przywracania dla kont bez uprawnienia.
- Historia zapisów: serwer dalej trzyma jeden poprzedni zapis.
