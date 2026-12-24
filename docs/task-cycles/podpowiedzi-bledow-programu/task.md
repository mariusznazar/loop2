---
title: "loop2: podpowiedzi, dlaczego reguła programu nigdy nie ruszy, i rada o grupowaniu reguł"
status: draft
created: 2026-12-23
updated: 2026-12-23
tags: [zadanie]
related: "a note link"
---

# loop2: podpowiedzi, dlaczego reguła programu nigdy nie ruszy, i rada o grupowaniu reguł

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Nowa graczka nie wiedziała, dlaczego jej program nie robi tego, czego oczekuje.
- Jeden z jej przypadków: ognisko wymaga 6 patyków, a program przestawał je zbierać wcześniej.
- Licznik „Wykonano 0×” pokazuje, że reguła nie rusza, ale nie mówi dlaczego.

### To do

1. Gra wykrywa reguły, które na pewno nie ruszą. Ocenia program razem z tym, co postać ma w plecaku i na sobie, jej gałęziami i mapą wyprawy, a nie to, że reguła dotąd nie ruszyła. Powody są trzy:
   - **Za niski próg zapasu.** Czynność reguły albo jej warunek „Mam co najmniej” wymaga więcej sztuk przedmiotu, niż postać ma i może uzbierać. Najwięcej, ile da reguła „Zbierz” albo „Obchód” z warunkiem „Zapas poniżej {v}”, to {v} − 1 plus tyle sztuk, ile ta czynność daje naraz tej postaci (z kupionymi gałęziami). Liczy się najwyższy wynik ze wszystkich takich reguł; reguła zbierająca bez „Zapas poniżej” tego przedmiotu nie ma granicy.
     - „Zapas poniżej” i „Mam co najmniej” z warunku grupy liczą się jak z warunku reguły. Przy „którykolwiek” granica jest tylko wtedy, gdy ma ją każda możliwość, a za wysokie „Mam co najmniej” blokuje regułę tylko wtedy, gdy blokuje każdą.
     - Reguła zbierająca, która sama nie może ruszyć (gałąź niekupiona, zasłonięta, sprzeczna, „Zapas poniżej 0”), niczego nie zbiera; gdy nie zostaje żadna inna, gra milczy (Q4).
   - **Reguła zasłonięta.** Wyżej stoi jedna reguła „Wędruj”, która wygrywa zawsze, gdy ta mogłaby ruszyć (Q3). Nie dotyczy reguł, które mogą ruszyć w walce: czynności walki i „Załóż”.
   - **Sprzeczne warunki.** Warunek reguły razem z warunkiem jej grupy nigdy nie może być spełniony: „Zapas poniżej 4 szt. · Patyk” i „Mam co najmniej 6 szt. · Patyk”. Przy „którykolwiek” reguła jest sprzeczna dopiero wtedy, gdy sprzeczna jest każda z możliwości.
2. Gra milczy, gdy nie ma pewności:
   - o progu, gdy brakujący przedmiot może przyjść inaczej niż ze zbierania: jakaś reguła programu go wytwarza, zostawia go stworzenie, które żyje na mapie wyprawy, albo „Załóż” innej rzeczy może odłożyć go do plecaka z miejsca, na którym leży albo na które może go wziąć inna reguła, np. „Uderz — Patyk”;
   - o progu, gdy lista „Zabierz” programu ma dość sztuk: reguła może ruszyć na zapasie ze skrzynki;
   - o progu, gdy żadna reguła programu nie zbiera brakującego przedmiotu (Q4);
   - o zasłonięciu, gdy regule wyżej brakuje czegoś do ruszenia: jej czynności albo warunku postać jeszcze nie poznała, gałąź nie jest kupiona albo gasi ją mapa;
   - o warunku, którego nie spełni żadna wartość, jak „Zapas poniżej 0” albo „Sytość poniżej 0”, bo tak gracz wyłącza regułę;
   - o regule, która w tej wyprawie już ruszyła — zmiana jej treści zeruje to razem z „Wykonano” — i o regule z jednym z tych powodów („jeszcze nieodkryte”, „gałąź niewykupiona”, „robi to…”, „wygaszone na tej mapie”, „nie działa w tej wersji”); inne powody, jak „brakuje 6 × patyk”, nie wyciszają.
   - Każdy rodzaj czynności mówi w jednym miejscu, czy może dołożyć przedmiot do plecaka. Nowy rodzaj, który tego nie mówi, nie przechodzi kompilacji albo testów.
3. Podpowiedź pojawia się w ręcznej wyprawie po 15 sekundach od chwili, gdy problem widać:
   - próg: postać ma tyle, że żadna reguła już tego przedmiotu nie zbiera, reszta warunków reguły jest spełniona, a brakuje jej tylko tych sztuk; gdy brakuje też czegoś, co da się jeszcze zebrać, gra czeka;
   - zasłonięcie: reguła mogłaby ruszyć, ale wygrywa ta wyżej;
   - sprzeczne warunki: od startu wyprawy, a dla reguły zmienionej w jej trakcie od zmiany;
   - liczą się prawdziwe sekundy, niezależnie od tempa, a pauza zatrzymuje odliczanie. Odliczania nie cofa to, że problem na chwilę zniknie z oczu (Q1), ani zmiana programu, po której powód jest ten sam; nowy powód liczy swoje 15 sekund, a znak, który już stoi, zmienia powód od razu
   - odświeżenie strony nie gubi odliczania
   - gdy wyprawa skończy się przed upływem 15 sekund — śmiercią, rozwiązaniem mapy albo „Zakończ” (Q6) — znak staje od razu na jej koniec przy każdej regule, której problem było w tej wyprawie widać (Q2)
   - Przebiegi pętli zarobkowej i ocena programu nie dają podpowiedzi.
4. Przy regule staje znak w roli `warning`, a kliknięcie rozwija pod jej wierszem wyjaśnienie: skutek, potem powód z liczbami gracza, bez gotowej poprawki. Kliknięcie znaku nie otwiera edycji reguły, drugie zwija wyjaśnienie. Jedna reguła ma jeden powód, w kolejności: sprzeczne warunki, zasłonięcie, próg. Rozwinięte jest jedno wyjaśnienie naraz.
   - Próg, czynność: „Ta reguła nigdy nie ruszy. Ognisko wymaga 6 patyków, a {imię} przestaje je zbierać, gdy ma 4.” Liczba po „gdy ma” to ta, którą gracz wpisał w „Zapas poniżej”, z reguły o najwyższym wyniku, a przy równych z pierwszej od góry.
     - Przy innych czynnościach podmiotem jest rzecz, którą postać robi („Sznur wymaga 3 włókien”), a przy rozpalaniu „Zapalenie ogniska wymaga 2 patyków”.
     - Gdy brakuje i dla warunku, i dla czynności, zdanie mówi o warunku; z kilku przedmiotów przepisu o pierwszym, którego program nie dozbiera.
   - Próg, warunek: „Ta reguła nigdy nie ruszy. Czeka na 6 patyków, a {imię} przestaje je zbierać, gdy ma 4.” Gdy „Mam co najmniej” stoi w grupie: „Jej grupa czeka na 6 patyków, a…”. Liczebnik odmienia nazwę: „czeka na 3 patyki”, „czeka na 6 patyków”, „wymaga 3 patyków”.
   - Zasłonięcie: „Do tej reguły postać nie dojdzie. Wyżej stoi „Zawsze → Wędruj”, a wędrować można prawie zawsze.” Tak przy regule wyżej, której warunek razem z warunkiem grupy to samo „Zawsze”.
   - Zasłonięcie przez „Wędruj” z innym warunkiem: „Do tej reguły postać nie dojdzie. Wyżej stoi „Zapas poniżej 8 szt. · Patyk → Wędruj”. Zawsze, gdy ta reguła mogłaby ruszyć, wygrywa tamta.” W cudzysłowie stoi warunek i czynność tamtej reguły tak, jak pisze je jej wiersz; gdy „Zawsze” ma reguła, a warunek jej grupa, w cudzysłowie stoi warunek grupy, a gdy oba mają inny, oba połączone „i”.
   - Sprzeczne w regule: „Ta reguła nigdy nie ruszy. Zapas patyków nie może być naraz poniżej 4 i co najmniej 6.”
   - Sprzeczne z grupą: „Ta reguła nigdy nie ruszy. Jej grupa działa przy zapasie patyków poniżej 4, a reguła czeka na co najmniej 6.” i odwrotnie: „Jej grupa czeka na co najmniej 6 patyków, a reguła działa przy zapasie poniżej 4.” Gdy sprzeczna jest sama grupa, przy każdej jej regule: „Ta reguła nigdy nie ruszy. W warunku jej grupy zapas patyków nie może być naraz poniżej 4 i co najmniej 6.” Przy „którykolwiek” zdanie podaje pierwszą sprzeczną parę.
   - „Pokaż obie reguły” stoi przy progu i zasłonięciu. Rozwija zwinięte grupy, przewija do reguły, która jest przyczyną, i wyróżnia obie reguły; gdy nie mieszczą się razem, widać tę drugą. Wyróżnienie trwa do zwinięcia wyjaśnienia i nie jest tłem reguły, która wygrywa albo trwa (D-308).
   - Znak niesie słowa dla czytnika ekranu, działa z klawiatury, a na telefonie ma pole dotyku 48 × 48 px. Zwinięta grupa pokazuje ten sam znak w nagłówku; kliknięcie rozwija grupę i wyjaśnienie pierwszej od góry reguły ze znakiem.
5. Znak z wyjaśnieniem zostaje przy regule po wyprawie, także na ekranie Programy, przy programie, do którego należała kopia z wyprawy, tak długo jak „Wykonano {n}×”: do następnego wysłania, „Restart” albo przełączenia postaci na inny program (Q5). Potem, jeśli przyczyna dalej jest, wraca według punktu 3. Znak stoi w zapisie gry, więc odświeżenie strony go nie kasuje; starszy zapis, który go nie zna, wczytuje się bez znaku i bez komunikatu o stracie. Znika od razu, gdy przyczyny już nie ma — po zmianie tej reguły, innej reguły, grupy, kolejności albo listy „Zabierz” i po kupnie gałęzi, z którą postać zbiera dość naraz — i gdy reguła ruszy. Po „Zakończ” z niezapisanymi zmianami ocenia się regułę zapisaną. Zmiana, po której przyczyna dalej jest, zostawia znak z nowymi liczbami.
6. Gra raz radzi zapisać wspólny warunek w grupie, gdy po zamknięciu edycji (samo przeciągnięcie i wejście na ekran nie wystarczą) co najmniej trzy reguły o identycznym warunku stoją bezpośrednio obok siebie na początku albo na końcu grupy z warunkiem „Zawsze” (Q7):
   - Na początku grupy: „Trzy pierwsze reguły tej grupy mają ten sam warunek: „Temperatura poniżej 36,5”. Możesz dodać nad nią grupę z tym warunkiem i przenieść je tam w tej samej kolejności. W samych regułach wystarczy wtedy „Zawsze”.”
   - Na końcu grupy: „Trzy ostatnie reguły tej grupy mają ten sam warunek: „Temperatura poniżej 36,5”. Możesz dodać pod nią grupę z tym warunkiem i przenieść je tam w tej samej kolejności. W samych regułach wystarczy wtedy „Zawsze”.”
   - Gdy wypełniają całą grupę: „Wszystkie reguły tej grupy mają ten sam warunek: „Temperatura poniżej 36,5”. Możesz wpisać go w warunku grupy. W samych regułach wystarczy wtedy „Zawsze”.”
   - O regułach ze środka grupy gra milczy i nie zużywa na nie rady. Gdy pasują i początek, i koniec, rada mówi o początku.
   - Liczebnik odmienia zdanie: „Cztery pierwsze reguły tej grupy mają”, „5 pierwszych reguł tej grupy ma”, „22 pierwsze reguły tej grupy mają”. Tytuł podpowiedzi: „Wspólny warunek”.
   - Rada jest podpowiedzią samouczka przy pierwszej z tych reguł, na ekranie wyprawy i na ekranie Programy: raz na grę, a „Pokaż podpowiedzi od nowa” ją przywraca.
   - Warunek „Zawsze” się nie liczy: grupa z nim niczego nie skraca. Warunki są identyczne, gdy mają te same części w tej samej kolejności.
7. Zmienić decyzję D-305, według której edytor nie oznacza reguł, które nie ruszają, i decyzje z nią związane (*Decisions in play*), a w przewodniku wyglądu opisać znak i wyjaśnienie.

### Acceptance criteria

- Podpowiedź nie zatrzymuje wyprawy.
- Znak znika, gdy gracz usunie przyczynę, także zmianą w innej regule.
- Reguły z tym samym warunkiem, ale rozdzielone inną regułą, nie wywołują rady o grupie.
- Po wykonaniu rady o grupie, w każdym z trzech wariantów, program działa tak samo jak przed nią: w tych samych sytuacjach wygrywa ta sama reguła.
- Żaden z programów wzorcowych nie dostaje podpowiedzi o błędzie na swoich mapach i ze swoim zapasem ze skrzynki, chyba że błąd jest w nim naprawdę.

### Questions to settle

- Q1. Czy 15 sekund liczy się bez przerwy?
  - Answer: Nie. Liczą się od pierwszej chwili, w której problem było widać; pauza je zatrzymuje, a chwilowe zniknięcie problemu ich nie cofa.
  - Not chosen:
    - problem musi być widoczny 15 sekund bez przerwy — w programie, w którym problem miga, podpowiedź nie pokaże się nigdy
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-23: „1 a”
- Q2. Co, gdy wyprawa skończy się przed upływem 15 sekund, choć problem było już widać?
  - Answer: Znak staje od razu na koniec wyprawy, tylko przy problemie, który było w niej widać.
  - Not chosen:
    - bez znaku — kto gra szybko i ginie, nie dowie się niczego, a to jest przypadek z potrzeby zadania
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-23: „2 a”, „znak na koniec wyprawy stawiasz tylko przy problemie, który było w niej widać”
- Q3. Kiedy reguła wyżej „zawsze wygrywa”?
  - Answer: Gdy jest to jedna reguła „Wędruj”, której warunek jest spełniony zawsze, gdy spełniony jest warunek reguły niżej. Gdy jej warunek jest inny niż „Zawsze”, wyjaśnienie mówi zwykłym zdaniem, że wygrywa zawsze, gdy ta mogłaby ruszyć.
  - Not chosen:
    - tylko „Zawsze → Wędruj” — gra milczy przy „Zapas patyków poniżej 8 → Wędruj” nad „Zapas patyków poniżej 4 → Zbierz patyk”, choć ta druga też nigdy nie ruszy
    - także ta sama czynność powtórzona niżej z węższym warunkiem — osobne zdanie i znak przy regule, której brak niczego graczowi nie psuje; dostałby go program wzorcowy `forestWorkingS4B2M4F4`
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-23: „3 b”, „gdy warunek wyżej jest inny niż „Zawsze”, wyjaśnienie mówi zwykłym zdaniem, że tamta reguła wygrywa zawsze, gdy ta mogłaby ruszyć”
- Q4. Czy zgłaszać regułę, której przedmiotu nikt w programie nie zbiera?
  - Answer: Nie; taka reguła ma w wyprawie bursztynowy powód „brakuje 6 × patyk”.
  - Not chosen:
    - zgłaszać własnym zdaniem — fałszywe znaki tam, gdzie gracz celowo używa tylko zapasu ze skrzynki, jak kilka programów wzorcowych
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-23: „4 a”
- Q5. Jak długo znak stoi po wyprawie i gdzie gra go pamięta?
  - Answer: Tak długo jak „Wykonano {n}×”, w zapisie gry. Pole wchodzi do przenoszenia zapisów między wersjami, a starszy zapis bez niego wczytuje się bez znaku i bez komunikatu o stracie.
  - Not chosen:
    - aż gracz usunie przyczynę albo reguła ruszy, przez kolejne wyprawy i przy innych programach — znak przy każdym zapisanym programie, największa zmiana zapisu i najtrudniejsza do cofnięcia
    - tylko w pamięci strony — odświeżenie strony kasuje znak, a „Wykonano” obok zostaje
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-23: „5 a”, „pole wchodzi do przenoszenia zapisów między wersjami; starszy zapis bez niego wczytuje się bez znaku i bez komunikatu o stracie”
- Q6. Czy „Zakończ” przed upływem 15 sekund też stawia znak przy problemie, który było widać?
  - Answer: Tak, tak samo jak po śmierci i rozwiązaniu mapy.
  - Not chosen:
    - tylko po śmierci i rozwiązaniu mapy — kto przerywa wyprawę, bo program nie działa, nie dowie się dlaczego
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-23: „6 a”
- Q7. Kiedy gra radzi grupę, skoro przeniesienie reguł może zmienić ich kolejność?
  - Answer: Tylko wtedy, gdy te reguły stoją na początku albo na końcu grupy „Zawsze”; rada mówi, gdzie wstawić nową grupę: nad tą grupą, gdy stoją na początku, pod nią, gdy na końcu. Gdy wypełniają całą grupę, radzi zmienić jej warunek.
  - Not chosen:
    - rada przy regułach w każdym miejscu grupy, ze zdaniem „Zachowaj kolejność: program sprawdza grupy od góry.” — ostrzega, ale nie mówi, jak to zrobić
    - rada przy regułach w każdym miejscu grupy, w dwóch zdaniach przyjętych w rozmowie („Trzy reguły zaczynają się od „Temperatura poniżej 36,5”. Możesz włożyć je do grupy i napisać ten warunek raz.”) — gracz, który posłucha rady, może po cichu zepsuć działający program
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-23: „7 c”, „rada dla początkującej osoby nie może po cichu zepsuć działającego programu”; zawęża zakres, który Mariusz przyjął w rozmowie, a doradca dnia mu o tym powie

## Context

- Próg trzech reguł: pary „zbierz” i „idź po” z tym samym warunkiem stoją obok siebie także w dobrych programach wzorcowych.
- Sprawdzone próbnym skryptem na 42 programach z `tests/sim/reference-programs.mjs` (main 32172129): żadna reguła nie jest sprzeczna. Zasłonięte są tylko reguły zbierania włókna z „Zapas poniżej 0” w `forestWorkingS5B3M6F0` i `forestWorkingS5B3M6F0CampAtMoss`, o których gra milczy.
- Te dwa programy, `forestWorkingS4B2M4F4`, `slopeStoneKeeper` i `slopeToporekKeeper` zbierają najwyżej 3–5 patyków, a mają regułę „Wytwórz — ognisko”. Działają, bo zabierają 8 patyków ze skrzynki, więc milczenie o regule, która już ruszyła, chroni je przed fałszywym znakiem.
- Trzy reguły o identycznym warunku obok siebie w grupie „Zawsze” mają: `forestDecent` na początku grupy, `wastelandWrap`, `wastelandDenFight` i `wastelandDenGust` na końcu, więc dostałyby radę, a `forestDeepNaive` w środku, więc nie. Rada nie jest podpowiedzią o błędzie.
- Dziś przedmioty dają: „Zbierz” i „Obchód”, „Wytwórz”, łup po pokonanym stworzeniu i „Załóż”, które odkłada do plecaka to, co leżało na miejscu (`src/browser/sim/gear.ts`, `loot.ts`, `landing.ts`). Czynności z zadań o wytwarzaniu i o walce — „Skrzesaj”, „Naostrz”, „Załataj”, „Żar”, „Szron” — przedmiotów nie dają.
- Wymagania po kilka sztuk stoją w `src/browser/sim/data/campfire.ts` (`craft` 6, `light` 2) i w polach `recipe` w `src/browser/sim/data/items.ts`. Odmianę „patyki” i „patyków” daje pole `plural` (`few`, `many`).
- To, która reguła wygrywa i czemu inna nie może, daje `judgeProgram` w `src/browser/sim/program.ts`; „Wędruj” odmawia tylko wtedy, gdy obok nie ma żadnego pola.
- „Wykonano {n}×” trzyma `ruleCounts` w stanie gry (`src/browser/sim/game.ts`); podpowiedzi samouczka — `src/browser/sim/data/hints.ts` i `state.hints.shown`.
- Tekst z imieniem trzyma się D-530: imię w mianowniku i żadnego słowa zależnego od płci.
- Grupy nie zagnieżdżają się, więc reguły ze środka grupy „Zawsze”, przeniesione nad nią albo pod nią, zmieniają kolejność względem reszty; z początku i z końca grupy kolejność zostaje.
- Po „Zakończ” stan gry nie ma już wyprawy (`end` w `src/browser/sim/game.ts`, `run: null`), więc to, czego ocena znaku potrzebuje z wyprawy, np. mapa, musi zostać razem ze znakiem.
- Lista miejsc, w których wykonawca musiałby zgadywać, i jej krytyka: `a place in the main checkout`.

### Do porównania ze scalonym stanem przed startem cyklu

Przed tym cyklem wchodzą zadania a note link, a note link, a note link, a note link i a note link. Cykl porównuje cytaty i miejsca w kodzie z `main` po ich scaleniu. Gdy różni się tylko brzmienie albo miejsce, idzie za `main`. Gdy różnica zmienia to, co gra ma robić, zgłasza ją przed kodem.

- **Po zapisach między wersjami** (gałąź `task/zapisy-miedzy-wersjami` przy 7be50915, cykl jeszcze trwa): wersja zapisu jest tam 26, a D-310 ma powód „nie działa w tej wersji: {name}” przed innymi. Reguła albo warunek o nieznanej nazwie nie jest ani źródłem przedmiotu, ani regułą, która zasłania, i nie dostaje znaku. Nowe pole stanu gry idzie według reguły tamtego zadania o zmianie kształtu zapisu.
- **Po zgubionej odpowiedzi serwera:** wersja zapisu i brzmienie D-206 i D-213.
- **Po drobnych usterkach ekranów:** pole rodzaju w danych przedmiotów; z niego bierze się „wymaga” albo „wymagają” („Nogawice z włókna wymagają 6 włókien”). Gdy pola nie ma, cykl zgłasza to, zamiast dodawać własne. Lista usterek tamtego dokumentu jest jeszcze otwarta, więc cykl czyta jego końcową wersję.
- **Po wytwarzaniu rzemieślnika:** „Skrzesaj — ognisko” wymaga 2 patyków jak „Zapal — ognisko”; mag traci część wytwarzania, więc reguła „Wytwórz”, której postać nie może wykonać, nie jest źródłem przedmiotu; programy wzorcowe są zmienione, więc sprawdzenie z *Acceptance criteria* idzie na nowych.
- **Po skutkach w walce i czarach:** „Żar” i „Szron” należą do czynności walki, których zasłonięcie nie dotyczy; trzy nowe programy wzorcowe wchodzą do sprawdzenia.
- **Po wszystkich:** każda czynność, której ten dokument nie wymienia, a która daje przedmioty.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-305 — Does the program editor mark a program rule that does not fire? „The program editor shows no mark „⊘”, no count „N reguł nie zadziała” and no amber „0×” at a program rule or a rule group.”
  - Zmiana: w ręcznej wyprawie i po niej edytor oznacza regułę, która według programu, gałęzi, zapasu i mapy na pewno nie ruszy, i mówi dlaczego; przed pierwszą wyprawą nie oznacza niczego. Znaku z samego faktu, że reguła nie ruszyła, licznika „N reguł nie zadziała” i bursztynowego „0×” dalej nie ma.
- D-288 — „a click on it or on the header of a rule group puts the editing of that rule or group in place of the list of rules” i „Rows and headers hold no arrow and no deletion in any layout”
  - Zmiana: kliknięcie znaku rozwija wyjaśnienie, nie edycję. Test D-396 „the row of a rule holding no button” dostaje ten jeden wyjątek.
- D-306 — „A click with no movement anywhere on a program rule's row, on its text and on its empty strip alike, opens the editing of the rule (D-288)”
  - Zmiana: poza znakiem.
- D-295 — „A folded rule group shows its name, its condition and the number of its program rules”
  - Zmiana: także znak, gdy ma go któraś z jej reguł.
- D-482 — „at a later moment, such as a discovery, a chill, the campfire, a change of the copy or a program rule that cannot start, one step stands at the element it speaks of”
  - Zmiana: dochodzi rada o grupie, także na ekranie Programy, gdzie wyprawa nie trwa.
- D-93 — „during a manual map run every program rule of the copy the map run carries out shows how many times it fired in that map run”; bez zmian; znak żyje tak długo jak licznik (Q5), ale zmiana treści reguły zeruje licznik, a znak zdejmuje dopiero wtedy, gdy usuwa przyczynę.
- D-308 i D-310 — tło, pasek i powód reguły; bez zmian. Znak mówi o całym programie, pasek i powód o tej minucie.
- D-206 i D-213 — zapis stanu gry; bez zmian; nowe pole podnosi wersję kształtu, a D-96, według której gra mówi o stratach przy przejściu zapisu, nie dostaje nowego zdania.
- D-396 — „Every control of the phone layout […] has a touch target at least 48 px high and 48 px wide”
- D-499 — `accent` stoi tylko tam, gdzie wymienia go ta decyzja, więc znak i wyróżnienie obu reguł go nie biorą.
- D-530 — „The character's name enters a text of the tutorial (D-482) only in the nominative, and the text holds no word that changes with the sex of the character or of the player”
- D-04 — symulacja nie zna strony; wykrywanie z programu stoi w symulacji.
- Niezmiennik `rule-state-from-pick` — „The background, the bar and the reason a program rule or rule group shows […] come from the function of the simulation that picks the rule a character carries out”; to, że reguła chce ruszyć i nie może albo przegrywa z wyższą, bierze się z tej samej funkcji.

## Settlements to record

Candidates: 8 shown, 8 accepted — 2026-12-23

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | W ręcznej wyprawie i po niej edytor oznacza regułę, która według programu, gałęzi, zapasu i mapy na pewno nie ruszy — za niski próg zapasu, reguła zasłonięta, sprzeczne warunki — i mówi dlaczego; bez pewności milczy, a samo „Wykonano 0×” znaku nie daje. | sentence of D-305 | *To do*, punkty 1, 2 i 7; Q3 i Q4, z *Not chosen* | cykl oznaczałby każdą regułę, która nie ruszyła, albo zostawił D-305 sprzeczne z grą |
| 2 | Podpowiedź przychodzi po 15 prawdziwych sekundach od pierwszej chwili, w której problem było widać, a po wyprawie skończonej wcześniej od razu; wyprawy nie zatrzymuje. | sentence of D-305 | Q1 i Q2, z *Not chosen* | cykl zerowałby odliczanie przy każdym mignięciu albo pominął krótkie wyprawy |
| 3 | Znak stoi w zapisie gry tak długo jak „Wykonano {n}×” i znika wcześniej, gdy przyczyny już nie ma albo reguła ruszy. | sentence of D-305 | Q5, z *Not chosen* | cykl trzymałby znak przy programie na stałe albo w pamięci strony |
| 4 | Kliknięcie znaku w wierszu reguły rozwija pod nim wyjaśnienie i nie otwiera edycji; to jedyny przycisk w wierszu. | sentence of D-288; dopasowane zdania D-306 i D-396 | *To do*, punkt 4; „Założenia bez pytania przyjęte” | cykl otwierałby edycję albo postawił wyjaśnienie w oknie nad ekranem |
| 5 | Zwinięta grupa pokazuje w nagłówku znak, gdy ma go któraś z jej reguł. | sentence of D-295 | *To do*, punkt 4; „Założenia bez pytania przyjęte” | znak w zwiniętej grupie byłby niewidoczny |
| 6 | Gra raz radzi zapisać w grupie wspólny warunek co najmniej trzech sąsiednich reguł, inny niż „Zawsze”, gdy stoją na początku albo na końcu grupy „Zawsze” albo ją wypełniają, także na ekranie Programy; wykonana rada nie zmienia działania programu. | sentence of D-482 | *To do*, punkt 6; Q7, z *Not chosen*; „wiersz 6 po zmianie z 7 c” | cykl radziłby też przy regułach ze środka grupy i psuł działający program |
| 7 | Każdy rodzaj czynności mówi w danych albo w kodzie, czy może dołożyć przedmiot do plecaka, a rodzaj, który tego nie mówi, nie przechodzi kompilacji albo testów. | data or code: `src/browser/sim/` | *To do*, punkt 2 | nowa czynność dająca przedmioty po cichu wywołałaby fałszywe znaki |
| 8 | Wygląd znaku i wyjaśnienia: rola `warning`, miejsce w wierszu, rozwinięcie pod nim. | guidelines: styleguide | *To do*, punkty 4 i 7 | następny znak w wierszu dostałby inny wygląd |

## Out of scope

- Podpowiedzi z samego faktu, że reguła nie ruszyła w wyprawie.
- Gotowa poprawka w wyjaśnieniu i przycisk, który ją wpisuje.
- Reguła zasłonięta przez kilka reguł razem albo przez regułę innej czynności niż „Wędruj”.
