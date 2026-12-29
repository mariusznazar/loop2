---
title: "Czekaj na komplet — postać rusza dopiero wtedy, gdy w skrzynce jest wszystko z listy „Zabierz”"
status: draft
created: 2026-12-28
updated: 2026-12-28
tags: [zadanie]
related: ["a note in the author's private notes", "a note in the author's private notes", "a note in the author's private notes", "a note in the author's private notes", "a note in the author's private notes"]
---

# Czekaj na komplet — postać rusza dopiero wtedy, gdy w skrzynce jest wszystko z listy „Zabierz”

Status: ready for cycle
Project relation: plan item: plan_projektu_6_loop2.md — czekaj-na-komplet
Defect introduced by: none

## Description

### Need

- Cel zadania w planie: „Gracz przestawia w programie „Wchodź z tym, co jest” na „Czekaj na komplet”: postać rusza dopiero wtedy, gdy w skrzynce jest wszystko z listy, do tego czasu pracuje w obozie, przycisk ręcznego wejścia mówi, czego brakuje, a Siedziba mówi, na co postać czeka i czy ktoś to robi.”
- Dziś postać zawsze wchodzi z tym, co akurat leży w skrzynce (D-179), więc program, który opiera się na narzędziu albo zapasie jedzenia, rusza bez nich, a pętla powtarza to bez końca.

### To do

1. **Przełącznik.** W części „Plan wyprawy” programu na mapę, nad listą „Zabierz”, stoi przełącznik „Wchodź z tym, co jest” / „Czekaj na komplet”. Nowy program i każdy program ze starszego zapisu mają „Wchodź z tym, co jest” i działają jak dziś. Gdy część jest zwinięta, a ustawione jest czekanie, w jej linii stoi „czeka na komplet”. Przełącznik należy do planu wyprawy: kopiuje się z programem, a jego zmiana liczy się jak każda zmiana planu (D-440, D-442). Program obozowy go nie ma.
2. **Co jest kompletem.** Komplet to te rzeczy z listy „Zabierz”, które weszłyby, gdyby skrzynka miała wszystko: bez rzeczy, których mapa nie wpuszcza, i bez pozycji, których gra już nie zna, przycięte w kolejności listy do limitu mapy i do plecaka tej postaci. Gdy nic takiego nie zostaje, komplet jest gotowy od razu.
   - Rzeczy liczy się w sztukach ze skrzynki, bez względu na ich zużycie, razem z tymi, które „zostaw co najmniej N” chroni przed obozem. Rzeczy, które postać ma na sobie, się nie liczą.
   - Komplet liczy się na nowo w każdej minucie, więc zakup stopnia albo zmiana wyposażenia, która zmienia plecak, zmienia też komplet.
3. **Wejście ręczne i „Restart”.** Przy „Czekaj na komplet” i niepełnym komplecie „Wejdź jako {imię} →” jest nieaktywny, tak samo „Wejdź →” na dole ekranu telefonu, a pod przyciskiem i na pasku telefonu stoi „Brakuje do kompletu: krzesiwo 1, jagoda 6.” zamiast „Wejdzie: …”, w tej samej roli `text-secondary`. Zdanie stoi bezpośrednio pod przyciskiem i jest z nim połączone dla czytnika ekranu, więc czytnik czyta je razem z przyciskiem. Tak samo działa „Restart” w nagłówku przejścia, w oknie końca przejścia i w menu „⋯” telefonu, według przełącznika programu, który postać ma w tym przejściu. Rzeczy z trwającego przejścia nie są w skrzynce, więc się nie liczą. Ręczne wejście nie ustawia się w kolejce: postać nie wejdzie sama, gdy komplet się znajdzie.
4. **„Puść w pętlę” bez kompletu.** Przycisk działa. Obok niego stoi „Komplet nie jest gotowy: postać zacznie od czekania w obozie.”, a pętla zaczyna się czekaniem. Postać zostaje wtedy w obozie z tą sytością, energią i czynnością, które ma. Gdy komplet jest, rusza od razu, jak dziś.
5. **Czekanie pętli.** Po końcu każdego przejścia pętla najpierw odkłada łup do skrzynki, a potem sprawdza komplet. Gdy jest gotowy, następne przejście zaczyna się od razu, jak dziś. Gdy nie, postać jest w obozie i żyje tam według zadania „praca w obozie”: pracuje według programu obozowego, a bez niego siedzi i je.
   - Gdy komplet się znajdzie, postać kończy czynność w toku, a potem bierze cały komplet naraz i rusza. Do tej chwili niczego sobie nie odkłada, więc ktoś może jej coś zabrać i wtedy czeka dalej.
   - Gra nie zapamiętuje, że komplet był gotowy. Sprawdza go od nowa w kolejce tej postaci w minucie, w której czynność się kończy, a gdy postać nic nie robi, w każdej minucie, zawsze przed zaczęciem następnej czynności. Przejście liczy się od następnej minuty.
   - Czekanie nie ma końca samo z siebie. Kończy je komplet albo „Zatrzymaj”, które działa od razu i wypłaca wprawę zebraną w pętli (D-245). Pętla trzyma program z chwili startu, więc zmiana listy albo przełącznika w programie działa dopiero po „Zatrzymaj” i nowym starcie.
   - Po „Zatrzymaj” w czasie czekania postać zostaje w obozie, jaka jest: sytość, energia i czynność w toku się nie zmieniają. Zasada „pracy w obozie” o sytości z końca ostatniego przejścia dotyczy tylko pętli zatrzymanej w trakcie przejścia.
   - Śmierć, która nie zatrzymuje pętli, też prowadzi do sprawdzenia kompletu.
   - Czekanie nie przerywa liczby przejść z rzędu bez śmierci.
6. **Kilka postaci czeka na to samo.** W jednej minucie postacie sprawdzają komplet w kolejności listy drużyny. Rusza pierwsza, która ma cały komplet; nikt nie rezerwuje rzeczy. Pętla, która kończy przejście, najpierw odkłada łup, a zaraz potem bierze swoje, także to, na co czeka ktoś inny. Pętla z „Wchodź z tym, co jest” może więc zabierać czekającej postaci rzeczy raz za razem, a „zostaw co najmniej N” przed tym nie chroni.
7. **Obóz a czekanie.** Obóz je i zużywa rzeczy, na które ktoś czeka, jak każde inne. Chroni je tylko „zostaw co najmniej N”, które wyprawy pomija. Gdy sztuk jest mniej niż N, obóz nie bierze żadnej, więc przy jedzeniu praca w obozie może stanąć, także praca tego, kto robi brakującą rzecz.
   - Gdy obóz używa brakującej rzeczy, a „zostaw co najmniej N” jest przy niej niższe niż liczba w komplecie, przy tej rzeczy stoi „obóz też tego używa — możesz ustawić „zostaw co najmniej 10””. Obóz używa rzeczy, gdy jakaś postać w obozie ma regułę, która bierze ją ze skrzynki albo ją zużywa (je, pali, bierze jako składnik, a także krzesiwo i latarenka przy rozpalaniu), a przy jedzeniu także wtedy, gdy jest w nim postać bez programu. Gdy tej rzeczy nie ma w skrzynce ani jednej sztuki, zdanie brzmi „obóz też tego używa — gdy rzecz będzie w skrzynce, ustaw „zostaw co najmniej N””.
8. **Stan ciała.** Postać wraca do obozu według zasad „pracy w obozie”: z sytością i energią natury z końca ostatniego domkniętego przejścia. Liczą się tylko przejścia od ostatniego wyjścia z obozu; gdy żadnego nie domknęła, wraca z tym, z czym ostatnio wyszła. Na mapę wchodzi z pełną sytością, ciepłem, zdrowiem i energią natury.
9. **Karta postaci w Siedzibie i ekran Postać.** Czekająca postać ma wiersz „Pętla: {mapa} · czeka na komplet od 2 godz. · domknięte {k}” z „Zatrzymaj”, pod nim wiersz na każdą brakującą rzecz, w kolejności listy „Zabierz”, a pod nimi wiersz pracy w obozie:
   - „krzesiwo 0 z 1 — robi Bartek”, „jagoda 4 z 10 — przynosi Celina”, „skóra wilka 0 z 1 — nikt tego nie robi ani nie przynosi”; ostatni w kolorze ostrzeżenia;
   - „W obozie · robi: sznurek” albo powód postoju, jak w „pracy w obozie”.
   - Czas czekania poniżej godziny stoi w minutach, a od godziny w pełnych godzinach, w dół; tak samo w raporcie. Gdy komplet jest już gotowy, a postać kończy czynność, zamiast rzeczy stoi „komplet gotowy, kończy pracę”.
10. **Po czym gra poznaje, że ktoś to robi.** Z programów, nie z tego, co postać robi w tej chwili:
    - „robi {imię}”: postać jest w obozie, a jej program obozowy ma regułę „Wytwórz” tej rzeczy, którą ona umie wykonać; może to być sama czekająca, wtedy „robi sama”;
    - „przynosi {imię}”: inna postać jest w pętli, a lista „Wynieś” jej programu ma tę rzecz;
    - przy „robi {imię}” stoi „(praca stoi)”, gdy praca tej postaci stoi, a przy „przynosi {imię}” „(też czeka)”, gdy jej pętla czeka na swój komplet;
    - kilka osób wymienia się po przecinku, w kolejności drużyny, najpierw robiące, potem przynoszące: „robi Bartek, Dorota, przynosi Celina”; kto robi i przynosi, stoi raz, jako robiący.
11. **Czekająca postać w reszcie gry** jest w obozie: stoi przy ognisku na obrazku w Siedzibie, jej karta nie ma zielonej ramki ani zielonej kropki, a zmiana wyposażenia i kupiony albo cofnięty stopień działają jak u każdej postaci w obozie; zdanie „Postać jest w pętli. Zmiana działa od następnego przejścia.” wtedy nie stoi.
    - Dalej ma pętlę. Na karcie „Wyślij na wyprawę” jej kafel jest przygaszony, z „Pętla: {mapa} · czeka na komplet”, i nie da się go wybrać.
    - Na jej karcie w Siedzibie i na ekranie Postać nie ma „Wybierz mapę →”.
    - Gdy pętle zamyka przeniesienie starszego zapisu albo „Zacznij od nowa” z polem „Mapy”, czekająca pętla wypłaca zebraną wprawę; plecaka nie ma, więc nic nie oddaje.
12. **Ocena na 12 ziarnach** przy „Czekaj na komplet” liczy 12 prób z pełnym kompletem, także ta, którą robi „Puść w pętlę”. Brakujące sztuki rzeczy, które różnią się liczbami, mają w ocenie zwykłe liczby swojego rodzaju, bez zużycia. Pod wynikiem stoi „Oceniono z pełnym kompletem, bo postać na niego czeka.”, a gdy czegoś nie ma, dalej „Dziś brakuje: krzesiwo 1.”, liczone na bieżąco ze skrzynki. Znak „szczelny” nie gaśnie wtedy, gdy w skrzynce brakuje rzeczy, a dopisku „oceniono z zapasem, którego dziś nie ma w skrzynce” nie ma. Przy „Wchodź z tym, co jest” ocena zostaje jak dziś.
13. **Raport po powrocie.** Wiersz pętli dostaje czas czekania i to, czego brakowało na końcu nieobecności: „480 min · czekała na komplet 3 godz., brakuje: krzesiwo 1 · skrzynka: …”; bez „brakuje”, gdy na końcu nie czekała. Zdanie nad zakładkami liczy pętlę, która czekała przez całą nieobecność, osobno: „Bez ciebie 1 pętla czekała na komplet, 2 chodziły bez przeszkód.”. Kolejność: pętle, które stanęły, które czekały, które chodziły; kolory zdania jak dziś. Kolejny powrót przed „Zamknij” dodaje czas czekania do tego samego wiersza. Rzeczy zabrane przy starcie po czekaniu wchodzą do „skrzynka: …” tej postaci. Wiersz pracy w obozie stoi pod wierszem pętli.
14. **Doliczanie i zapis gry.** Czekanie, praca w obozie i start po czekaniu liczą się przy zamkniętej grze minuta po minucie razem z innymi postaciami. Przełącznik, czekająca pętla, chwila, od której czeka, i czas czekania w raporcie wchodzą do nowej wersji zapisu. Gra zapisuje stan także wtedy, gdy pętla rusza po czekaniu.
15. **Przycisk wejścia widoczny (dopisek doradcy dnia, niepotwierdzony przez Mariusza).** Ta sama karta „Wyślij na wyprawę” przy trzech postaciach i liście reguł, których postać nie wykona, spycha „Wejdź jako {imię} →” poniżej ekranu 1280 × 720 (dół przycisku na 878 px, bez listy 719 px; pomiar z PR 289). Zmieniając kartę, zmniejsz kafle postaci albo odstępy tak, żeby przycisk był widoczny. Skrócenie listy do dwóch wierszy nie wystarcza (857–868 px). Gdy to wymaga przebudowy karty, zostaw jak jest i napisz to w PR.

### Acceptance criteria

- Postać z pętlą, której brakuje jednej rzeczy z trzech, nie rusza ani nie bierze dwóch pozostałych; gdy trzecia trafi do skrzynki, rusza z całym kompletem.
- Przy „Wchodź z tym, co jest” ręczne przejście, pętla, ocena i pomiar balansu dają z tego samego ziarna ten sam wynik co przed zmianą.
- Gdy nie trwa ręczne przejście mapy, stan po doliczeniu jest identyczny jak po grze otwartej cały czas, także gdy dwie postacie czekają na tę samą rzecz, a trzecia ją robi albo przynosi.
- To samo wtedy, gdy komplet znajdzie się w trakcie czynności czekającej postaci: raz zostaje cały do jej końca i postać rusza, a raz ktoś zabiera z niego rzecz przed końcem i postać czeka dalej. Wynik jest ten sam także wtedy, gdy gra zostanie zamknięta w środku tej czynności.
- Doliczanie 12 postaci po 30 dniach trwa najwyżej 5 s na komputerze Mariusza, w Node, w dwóch układach: połowa czeka na komplet, którego nikt nie robi, oraz połowa czeka i pracuje w obozie, a pętle przynoszą i zabierają rzeczy z ich kompletów (D-247).

### Questions to settle

Pytania rozstrzygnięte wcześniej, w planie i definicji:

- Co „Czekaj na komplet” znaczy dla „Restart” i dla oceny programu na 12 ziarnach (D-439)?
  - Answer: „Restart” działa jak ręczne wejście: gdy czegoś brakuje, przycisk mówi czego. Ocena liczy 12 prób z pełnym kompletem, a jej wynik mówi, że tak liczono i czego dziś brakuje.
  - Not chosen:
    - „Restart” i ocena z tym, co jest — ocena opisuje wejście, które się nie zdarzy.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-26, `plan_projektu_6_loop2.md`, „Open questions”

Pytania z 2026-12-28; warianty i rachunek w `the main checkout/.runs\project-refinement\czekaj-na-komplet\pytania.md`.

Rozstrzygnięte przez Mariusza:

- 1. Czy karta czekającej postaci podpowiada, że obóz też używa brakującej rzeczy?
  - Answer: Tak: przy tej rzeczy stoi „obóz też tego używa — możesz ustawić „zostaw co najmniej 10””. Przyjęty koszt: dłuższa karta, a przy jagodach zdanie stoi prawie zawsze.
  - Not chosen:
    - Bez podpowiedzi — nie widać, czemu postać czeka już drugi dzień.
    - Gra sama odkłada to, na co ktoś czeka — obóz głoduje obok jagód; podobną rezerwę Mariusz odrzucił przy „pracy w obozie”.
  - Source: Mariusz, 2026-12-28, „1b”, po pokazaniu pełnych wariantów; przekazał doradca dnia
- 2. Czy postać, dla której komplet się znalazł, kończy czynność w toku?
  - Answer: Kończy i dopiero wtedy rusza. Przyjęty koszt: przez ten czas ktoś może zabrać część kompletu i postać czeka dalej.
  - Not chosen:
    - Rusza od razu, a zaczęta praca przepada — postać, która czeka krótko i często, prawie nigdy niczego w obozie nie skończy.
  - Source: Mariusz, 2026-12-28, „2a”, po pokazaniu pełnych wariantów; przekazał doradca dnia
- 3. Co Siedziba pokazuje przy czekającej postaci?
  - Answer: Wiersz na każdą brakującą rzecz, z tym, kto ją robi albo przynosi. Przyjęty koszt: przy długiej liście karta rośnie, najbardziej na telefonie.
  - Not chosen:
    - Jeden wiersz „czeka na: krzesiwo, jagoda”, a liczby i imiona na ekranie Postać — żeby zobaczyć, czy ktoś to robi, trzeba wejść głębiej.
  - Source: Mariusz, 2026-12-28, „3a”, po pokazaniu pełnych wariantów; przekazał doradca dnia
- 4. Po czym Siedziba poznaje, że ktoś robi rzecz, na którą postać czeka?
  - Answer: Z programów, nie z bieżącej czynności. Przyjęty koszt: napis czasem obiecuje za dużo, bo reguła może nigdy nie dojść do głosu.
  - Not chosen:
    - Tylko z tego, co ktoś robi w tej chwili — napis miga, a przez większość czasu stoi „nikt”.
  - Source: Mariusz, 2026-12-28, „4a”, po pokazaniu pełnych wariantów; przekazał doradca dnia

Rozstrzygnięte przez doradcę dnia:

- 5. Co robi „Puść w pętlę”, gdy kompletu nie ma?
  - Answer: Pętla rusza i zaczyna się od czekania w obozie, a obok przycisku stoi o tym zdanie.
  - Not chosen:
    - Przycisk nieaktywny — pierwszego kompletu gracz pilnowałby sam, choć po to jest pętla.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28
- 6. Kto pierwszy, gdy kilka postaci czeka na to samo?
  - Answer: Kto stoi wyżej na liście drużyny; nikt nic nie rezerwuje. Przyjęty koszt: ostatni może czekać bez końca.
  - Not chosen:
    - Kto czeka najdłużej — nowa kolejność tylko dla tego przypadku, którą trzeba graczowi wytłumaczyć.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28
- 7. Jakie liczby ma w ocenie sztuka, której w skrzynce brakuje?
  - Answer: Zwykłe dla swojego rodzaju, bez zużycia.
  - Not chosen:
    - Najsłabsze możliwe — ocena często zaniżałaby wynik.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28
- 8. Co o czekaniu mówi raport po powrocie?
  - Answer: Wiersz pętli podaje czas czekania i to, czego brakuje, a zdanie nad zakładkami liczy osobno pętle, które czekały całą nieobecność.
  - Not chosen:
    - Raport bez zmian — „chodziła bez przeszkód” stałoby przy pętli, która całą noc czekała.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28
- 9. Gdzie stoi przełącznik i gdzie gra mówi, czego brakuje do wejścia?
  - Answer: Przełącznik nad listą „Zabierz”; przycisk nieaktywny, a zdanie o brakach bezpośrednio pod nim i połączone z nim dla czytnika ekranu. Tak czytamy słowa definicji „przycisk mówi, czego brakuje”; definicja się nie zmienia.
  - Not chosen:
    - Braki w samym przycisku — kilka rzeczy nie zmieści się na przycisku telefonu.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28
- 10. Z jaką sytością wraca do obozu postać, która już raz czekała?
  - Answer: Liczą się tylko przejścia od ostatniego wyjścia z obozu; gdy żadnego nie domknęła, wraca z tym, z czym wyszła.
  - Not chosen:
    - Z końca ostatniego domkniętego przejścia, nawet sprzed czekania — śmierć bywałaby darmowym posiłkiem.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28
- 11. Czy znak „szczelny” gaśnie, gdy brakuje rzeczy z kompletu?
  - Answer: Nie gaśnie.
  - Not chosen:
    - Gaśnie jak dziś — przy czekaniu znikałby prawie zawsze, choć ocena dalej jest prawdziwa.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28
- 12. Jaka jest postać po „Zatrzymaj” w czasie czekania?
  - Answer: Taka, jaka jest w obozie: sytość, energia i czynność w toku zostają.
  - Not chosen:
    - Stan z końca ostatniego domkniętego przejścia — sytość skakałaby w chwili kliknięcia.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28
- 13. Czy przyjęte są ustalenia 2–7, 10 i 11, nowe zdania D-439 i D-440 oraz cały ten opis?
  - Answer: Tak, w całości.
  - Source: doradca dnia za Mariusza, w trybie, który Mariusz mu powierzył, niepotwierdzone przez Mariusza, 2026-12-28, „a — przyjmuję A, B i C”

- 14. Co mówi podpowiedź o „zostaw co najmniej N”, gdy rzeczy nie ma w skrzynce, więc liczby nie da się teraz ustawić?
  - Answer: Stoi także wtedy, a zdanie mówi, kiedy da się to zrobić (punkt 7). Przy co najmniej 1 sztuce brzmienie bez zmiany.
  - Not chosen:
    - Podpowiedź tylko przy co najmniej 1 sztuce — przy 0 nie widać, że obóz zjada tę rzecz.
    - Ustawianie N dla rzeczy, której nie ma — nowy element interfejsu poza zakresem.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29
- 15. Czy rozpalanie ogniska też liczy się jako używanie rzeczy przez obóz?
  - Answer: Tak, każda reguła, która bierze rzecz ze skrzynki albo ją zużywa, także krzesiwo i latarenka.
  - Not chosen:
    - Tylko jedzenie, paliwo i składniki — latarenka zużyłaby się w obozie bez słowa na karcie.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29

## Context

Stan odwołań: `origin/main` b36ae9aa2 (po „pracy w obozie”, piecu, kucharzu z latarenką, wyborze rzeczy w regule i karcie z regułami, których postać nie wykona). Ścieżki względem `src/browser/`.

- Wejście ręczne, „Restart”, pętla, ocena i linia „Wejdzie: …” biorą rzeczy przez `sendTake` w `sim/trip.ts`. Pętla zaczyna następne przejście w `takeEnd` (`sim/loop.ts`), „Restart” to `restart` (`sim/game.ts`), ocena to `judgeOnSeeds` (`sim/judging.ts`).
- `takeEnd` oddaje obozowi sytość i energię po każdym domkniętym przejściu (`returnedToCamp`, `sim/camp-state.ts`); start po czekaniu musi wołać `leftCamp`, tak jak `startLoop`.
- O obozie mówi `inCamp` (`view/character-status.ts`), obrazek ma własne `atCamp` (`view/camp-picture.ts`). Z `inCamp` korzystają też `takesPick` (`view/send-lines.ts`), `campLines` w `view/headquarters.tsx` (decyduje, czy Siedziba rysuje się od nowa) i `view/tutorial-tracker.ts`. Poszerzenie `inCamp` pozwoliłoby wybrać czekającą postać i zdjęłoby ramkę; przycisku „Wybierz mapę →” nie dałoby, bo karta z pętlą nie ma go wcale.
- Zmianę skrzynki w raporcie liczy `catchUpPart` (`sim/loop.ts`) tylko przy końcach przejść, więc rzeczy wzięte przy starcie po czekaniu trzeba doliczyć osobno. Zapis gry po czekaniu potrzebuje własnego wyzwalacza, bo dziś wisi na `loopRunEnded` (`view/state-store.ts`).
- `loop.run` czytają: `sim/closed-outings.ts`, `sim/gear.ts`, `view/send-lines.ts`, `view/team-lines.ts`, `view/away-report.ts`, `sim/saved-game.ts`, `sim/carried-save.ts`.
- `passTogether` (`sim/loop.ts`) chodzi już po każdej minucie dla obozu (`sim/camp-minutes.ts`); komplet postaci, która kończy czynność, sprawdza się między wylądowaniem czynności a wyborem następnej.
- Sztukę o zwykłych liczbach rodzaju, bez zużycia, daje `pieceOfKind` w `sim/pieces.ts`.
- Obóz bierze rzeczy także na ognisko: latarenka się zużywa, krzesiwo też, patyki idą na rozpalenie i „Zasil”. „Zostaw co najmniej N” je wiąże; wypraw i pętli nie dotyczy.
- Powrót do obozu z sytością i energią (punkt 8) opisuje D-1010; zdanie z wiersza 11 „Settlements to record” należy do tego wpisu.
- Poza wpisami z „Decisions in play” wiążą: D-1002, D-1004, D-1007, D-1008, D-1009, D-1011, D-1015, D-1016, D-1020. D-243 mówi też, że ocena „Puść w pętlę” bierze to, co pętla wzięłaby ze skrzynki, a D-439 powtarza ten powód w uzasadnieniu; oba zdania zmienia to zadanie.
- Pasek telefonu nie pokazuje „Wejdzie: …”, więc zdanie o brakach to na nim nowa linia obok „nie wykona n z m reguł”.
- Wiersz pracy w obozie brzmi z liczbą mnogą („robi: sznury”). Wiersz obozu w raporcie pod wierszami pętli już istnieje.
- Zapis gry ma dziś wersję 38; numer nowej ustala się przed PR, bo równoległe zadania też ją podnoszą.
- Zadanie 11 planu (spiżarnia) od tego nie zależy: które wejdzie drugie, sprawdza, że komplet liczy rzeczy ze skrzynki i ze spiżarni (`plan_projektu_6_loop2.md`, „Change log”).
- Pomiaru balansu przed scaleniem nie ma: zadanie nie dodaje mapy, a pełny pomiar robi zadanie 15.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Definicja `definicja_projektu_6_loop2.md`, odcisk 4e34c308. Zadanie zapisuje w całości cztery wpisy:

- D-179 — How do items go into a map run and out of it? — dochodzi akapit:
  > The trip plan holds a switch: with „Wchodź z tym, co jest”, which a new program has, a map run starts with what the chest gives, and with „Czekaj na komplet” only once the chest holds everything of the list „Zabierz” that the map lets in and the backpack holds. A character whose earning loop waits so works at the camp by its camp program, and the button of a manual entry says what is missing in place of letting the character in. Siedziba says what a waiting character waits for and whether anyone makes it.
- D-239 — How fast does the earning loop go?
  > Each map run of an earning loop is a map run of its own, followed at once by the next as long as the earning loop goes on, save where the switch „Czekaj na komplet” of its trip plan has it wait at the camp (D-179).
- D-241 — How does the game state hold earning loops?
  > In every game state the browser view holds or a saved game state admits, the map run of an earning loop is going on or the earning loop waits for the things of its list „Zabierz” (D-179): the function that reaches its end deals with that end at once.
  - Pierwsze zdanie wpisu mówi dalej, że każda pętla ma „its map run going on”; cykl dopasowuje je do ostatniego, bez zmiany sensu.
- Słownik, „at the camp”:
  > A character is at the camp when it is in no manual map run, going, paused or ended and waiting for „Restart” or „Zakończ”, and in no map run of an earning loop, a character whose earning loop waits for the things of its list „Zabierz” included.

Decyzje fundamentu, które zadanie zmienia:

- D-439 — dziś: „The character enters each of the twelve runs with the take list of the program cut by what lies in the chest”. Przy „Czekaj na komplet” wchodzi z pełnym kompletem. Odrzucona tam droga „equipment from nowhere on every map, with a warning beside the result where the chest lacks it” miała powód: „the earning loop takes only what lies in the chest”; przy czekaniu pętla bez kompletu nie rusza, więc powód odpada. Dochodzi zdanie:
  > Where the trip plan of the program holds „Czekaj na komplet” (D-179), the character enters each of the twelve runs with the whole take list as the map and the backpack let it in, whatever the chest lacks, a missing piece of a kind kept piece by piece being a new one with the numbers of its kind, and the result says so and what the chest lacks today.
- D-440 — dziś: „Where the chest holds less of an item than the judging took, […] the badge goes out”. Dochodzi zdanie:
  > Where the trip plan of the program holds „Czekaj na komplet” (D-179), the badge stays and that sentence does not stand, whatever the chest lacks, since the earning loop does not start without it.
- D-329 — karta „Wyślij na wyprawę”: „„Wejdzie: …” in `text-secondary` always”; przy niepełnym komplecie zamiast tego stoi, czego brakuje, a główny przycisk jest nieaktywny.
- D-243 — „Puść w pętlę”: pętla może zacząć się od czekania, a jej ocena liczy pełny komplet.
- D-244 — wiersz pętli „Pętla: {mapa} · przejście {n} · minuta {m} · domknięte {k}”: przy czekaniu ma inne brzmienie, a pod nim stoją brakujące rzeczy.
- D-246 — raport: czas czekania w wierszu pętli i osobna liczba w zdaniu nad zakładkami.
- D-447 i D-389 — „W obozie” i obrazek znaczą dziś postać poza pętlą; obejmą też czekającą. D-447 wiąże z obozem także ramkę, kropkę i „Wybierz mapę →”: czekająca ma wygląd postaci w obozie, własny wiersz i „Zatrzymaj”, a „Wybierz mapę →” nie ma.
- D-505 — kafel postaci w pętli: „Pętla: {mapa}”, przy czekaniu z „ · czeka na komplet”.
- D-453 i D-460 — zmiana wyposażenia postaci w pętli „acts from its next map run”; u czekającej, która nie ma przejścia, działa od razu.
- D-462 — „Postać jest w pętli. Zmiana działa od następnego przejścia.”: nie stoi u czekającej.
- D-200 i D-492 — stopień działa „from that character's next map run”: czekająca jest pod tym względem w obozie.
- D-546 — zamknięcie pętli przy przeniesieniu zapisu i „Mapy”: czekająca pętla nie ma przejścia, wypłaca samą wprawę.
- D-985 — „at its next sending the loop takes what is left”: przy „Czekaj na komplet” pętla czeka.
- D-180 i D-182 — część „Plan wyprawy” i plan nowego programu: dochodzi przełącznik, na początku „Wchodź z tym, co jest”.
- D-207 — dochodzi zapis, gdy pętla rusza po czekaniu.

Decyzje, które zostają i wiążą:

- D-64, D-181, D-187, D-547 — plecak, limit mapy, rzeczy niewpuszczane i pozycje, których gra nie zna.
- D-188 — ostrzeżenia o przyciętym planie stoją dalej, obok zdania o brakach.
- D-240 i niezmiennik `catch-up-state` — wspólne doliczanie w kolejności listy drużyny.
- D-245, D-189 i niezmiennik `loop-practice-payment` — wypłata wprawy przy „Zatrzymaj”.
- Niezmiennik `trip-transfer` — co wchodzi i w jakiej kolejności.
- D-206, D-442 — przenoszenie starszych zapisów i liczenie zmian programu.
- D-474 — gra bierze sztuki, które przyszły pierwsze.

## Settlements to record

Candidates: 11 shown, 11 accepted — 2026-12-28

Wiersze 1, 8 i 9 to wybór Mariusza. Wiersze 2–7, 10 i 11 przyjął doradca dnia za Mariusza, niepotwierdzone przez Mariusza (pytanie 13).

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Czekająca postać kończy czynność w toku, a komplet sprawdza się od nowa w minucie jej końca; gra nie pamięta, że był gotowy. | sentence of D-239 | pytanie 2 (Mariusz) | start od razu albo komplet zapamiętany jako gotowy |
| 2 | Rzeczy z kompletu nikt nie rezerwuje; w jednej minucie postacie sprawdzają go w kolejności listy drużyny. | sentence of D-179 | pytanie 6 (doradca) | rezerwa albo kolejność według czasu czekania |
| 3 | Komplet to lista „Zabierz” przycięta jak przy wejściu, liczona w sztukach ze skrzynki bez względu na zużycie; pusty jest gotowy od razu. | sentence of D-179 | „To do” 2 | rzeczy niewpuszczane blokują start na zawsze |
| 4 | „Puść w pętlę” bez kompletu zaczyna pętlę od czekania. | sentence of D-243 | pytanie 5 (doradca) | przycisk nieaktywny |
| 5 | „Restart” przy „Czekaj na komplet” wymaga kompletu jak ręczne wejście, według przełącznika programu z tego przejścia. | sentence of D-179 | plan, „Open questions” (doradca) | „Restart” z tym, co jest |
| 6 | Ocena liczy z pełnym kompletem, a brakująca sztuka ma zwykłe liczby swojego rodzaju. | sentence of D-439, brzmienie w „Decisions in play” | plan, „Open questions”, i pytanie 7 (doradca) | ocena przycięta do skrzynki |
| 7 | Znak „szczelny” nie gaśnie, gdy w skrzynce brakuje rzeczy z kompletu. | sentence of D-440, brzmienie w „Decisions in play” | pytanie 11 (doradca) | znak gaśnie jak dziś |
| 8 | Karta czekającej postaci ma wiersz na każdą brakującą rzecz; kto ją robi albo przynosi, gra bierze z programów, nie z bieżącej czynności. | sentence of D-244 | pytania 3 i 4 (Mariusz) | tylko pierwszy brak albo napis, który miga |
| 9 | Gdy obóz używa brakującej rzeczy, karta podpowiada „zostaw co najmniej N”; gra sama nic nie odkłada. | sentence of D-244 | pytanie 1 (Mariusz) | czekanie bez podanej przyczyny albo rezerwa |
| 10 | Raport podaje czas czekania i liczy osobno pętle, które czekały całą nieobecność. | sentence of D-246 | pytanie 8 (doradca) | czekająca pętla liczona jako „bez przeszkód” |
| 11 | Po czekaniu liczą się tylko przejścia od ostatniego wyjścia z obozu, a „Zatrzymaj” w czasie czekania nie zmienia stanu postaci. | sentence wpisu „What does a character at the camp do, and what stops its work?” | pytania 10 i 12 (doradca) | darmowy posiłek po śmierci albo skok sytości |

## Out of scope

- Praca w obozie, wspólne ognisko i „zostaw co najmniej N” (`praca_w_obozie_loop2.md`).
- Spiżarnia (zadanie 11), obraz obozu (10) i liczby gry (15).
- Czekanie ręcznie wysłanej postaci, która sama weszłaby na mapę.
- Osobny przełącznik dla pojedynczej pozycji listy „Zabierz”.
