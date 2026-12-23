---
title: Mechanizm zamówień — gra liczy sztuki zrobione na mapie i nie wpuszcza na nią wymienionych rzeczy
status: draft
created: 2026-12-23
updated: 2026-12-23
tags: [zadanie]
related: ["(a note in the author's backlog)", "(a note in the author's backlog)", "(a note in the author's backlog)", "(a note in the author's backlog)"]
---

# Mechanizm zamówień — gra liczy sztuki zrobione na mapie i nie wpuszcza na nią wymienionych rzeczy

Status: ready for cycle
Project relation: plan item: plan_projektu_3_loop2.md — mechanizm-zamowien
Defect introduced by: none

## Description

### Need

- Cel zadania w planie (wiersz 14): „Dane mapy mogą prosić o sztuki przedmiotu zrobione na niej w tym przejściu i wymienić rzeczy, których postać na nią nie wniesie: gra liczy takie sztuki, póki postać je ma, zeruje licznik przy zmianie programu, pokazuje go w przejściu i na stronie mapy, uprzedza przed wysłaniem i trzyma licznik w zapisie gry; żadna mapa gry jeszcze o to nie prosi, więc sprawdzają to testy na mapach podłożonych na czas testu, a pierwsze mapy, które z tego korzystają, stawia zadanie 9.”
- „Zamówienie” to mapa, której warunek prosi o sztuki przedmiotu zrobione na niej w tym przejściu.
- **Gracz nie zobaczy po tym zadaniu niczego nowego.** Żadna mapa gry nie jest jeszcze zamówieniem i żadna nie ma listy rzeczy, których się nie wnosi. Mapy, teksty, programy i wyniki zostają takie, jakie są. Zamówienia pojawią się w grze z zadaniem 9.
- Jedno gracz może odczuć: rośnie wersja zapisu gry, więc przy pierwszym wczytaniu starszego zapisu trwające przejście i pętla się kończą, jak przy każdej zmianie wersji (D-206, punkt 5 *To do*).
- Dziś warunek mapy zna passę, czyli minuty bez utraty zdrowia od zimna i głodu, pokonane napaści i sztuki przedmiotu w plecaku (`SolvingDef`, `src/browser/sim/data/maps.ts`, dba8ff75). Nie odróżnia sztuki zrobionej na mapie od przyniesionej.
- Zadanie jest przygotowawcze: niesie część pozycji 8 z *In scope* definicji (zatwierdzonej 2026-12-22, odcisk 7bb02a96), „liczy się na nich to, co postać zrobiła albo wydobyła na tej mapie, a nie rzeczy przyniesione”, a zadanie 9 stawia na nim pierwsze mapy.

### To do

1. Warunek rozwiązania mapy umie prosić o sztuki przedmiotu zrobione na tej mapie w tym przejściu, na przykład o 3 toporki. Rzecz przyniesiona gotowa się nie liczy, a naprawa, naostrzenie i załatanie nie są zrobieniem sztuki. Warunek nazywa przedmiot i liczbę, nigdy czynność, narzędzie ani archetyp (D-136). Gra kończy przejście w minucie, w której warunek jest spełniony.
   - Na koniec postać musi mieć wszystkie policzone sztuki, w plecaku albo na sobie (Q8 b). Sztuka zużyta, złamana albo wyrzucona przestaje się liczyć i licznik spada, na przykład z 3/4 na 2/4; gdy to było spełnione wymaganie, przestaje być spełnione.
   - Gra odróżnia sztukę zrobioną tutaj od przyniesionej. Sztuka rzeczy trzymanej po egzemplarzu (toporek, ubranie, nóż) nosi znak, że powstała w tym przejściu, i zachowuje go w plecaku i na postaci. Sznury są samą liczbą, więc gra pamięta, ile z nich powstało tutaj, a gdy sznur ubywa, najpierw ubywa niepoliczony. Znak i liczba należą do przejścia. Zakończone przejście trzyma je dalej, więc pasek po rozwiązaniu albo śmierci pokazuje stan ostatniej minuty (D-133). Nie przechodzą do skrzynki ani do wyposażenia postaci poza przejściem: tam sztuka jest zwykłą rzeczą.
   - Zmiana programu, która zeruje passę, zeruje też licznik zamówienia, a przełączenie na inny program tak samo (Q7 a): sztuki zostają przy postaci bez znaku i się nie liczą. Zajmują miejsce w plecaku.
   - „Wyrzuć” bierze na takiej mapie najpierw sztukę, która się nie liczy, a wśród równych tę, która przyszła pierwsza; tak samo jest przy sznurach (Q15). Na innych mapach działa jak dziś. „Załóż” i dobranie do pustego miejsca biorą sztukę jak dziś, tę, która przyszła pierwsza (D-474).
   - Warunek reguły „Mam co najmniej” działa jak dziś (D-376, D-455): liczy każdą sztukę w plecaku, także tę, która się do zamówienia nie liczy, a noszonej nie liczy. Po zmianie programu z 3 toporkami w plecaku gracz widzi więc na pasku „Zrobione tutaj: toporek 0/3”, a reguła „Mam co najmniej 3 — toporek” dalej jest spełniona.
   - Zamówienie stoi w warunku obok passy i pozostałych wymagań. Mapa jest rozwiązana w minucie, w której wszystkie są spełnione razem. Rana od wilka passy nie zeruje, a zimno i głód zerują passę, licznika sztuk nie (D-136, D-131).
   - Warunek umie wymienić kilka różnych przedmiotów, każdy z własną liczbą, bo komplet z włókna to czapka, kaftan i nogawice (Q5 b).
2. Dane mapy mogą wymienić rzeczy, których postać nie wniesie na nią ze skrzynki (Q12). Lista jest ustawieniem mapy, nie zasadą zamówień; dzisiejsze mapy jej nie mają, a szczebel, czyli odmiana mapy, która zmienia tylko jej liczby, bierze ją z mapy, z której wyrasta. Szczebel zamówienia zmienia liczbę sztuk, nie przedmiot, jak dziś przy sztukach w plecaku (D-464). Działa w przejściu ręcznym, w pętli i w ocenie na 12 ziarnach (D-439). Rzeczy założone na postać wchodzą zawsze, także gdy są na liście (D-187). Rzecz z listy nie zajmuje miejsca w limicie wejścia ani w plecaku.
3. Zamówienie może prosić o rzecz trzymaną po egzemplarzu, bo ta nosi znak, a z rzeczy, które gra trzyma jako samą liczbę, tylko o sznur. Nosidła mechanizm nie obejmuje, bo gra trzyma je jako samą liczbę i nosi na plecach; opatrunku, okładu, suszonej jagody, szczapy i pochodni też nie. Zadanie nie dodaje przedmiotów, umiejętności, gałęzi ani map i nikomu nie odmawia wejścia na mapę.
4. Zamówienie widać tam, gdzie dziś widać pozostałe wymagania mapy: postęp na pasku w nagłówku przejścia, a wymaganą liczbę w „Cel” na stronie mapy. Pasek ma napis „Zrobione tutaj: {przedmiot} {zrobione}/{ile}”, na przykład „Zrobione tutaj: toporek 2/3”, i staje po pozostałych wymaganiach (Q11, 11.1 a).
   - Karta „Wyślij na wyprawę” na stronie mapy mówi przy wybranej postaci, która nie umie zrobić rzeczy z zamówienia, na przykład „Mag nie robi toporków, więc tej mapy nie rozwiąże.” Zdanie wynika z tego, co postać umie, nie z nazwy archetypu (11.3 a): stoi wtedy, gdy umiejętności, która rozwija się przy robieniu tej rzeczy, nie ma w predyspozycjach archetypu postaci albo mapa ją gasi (D-120). Brak materiału i czynność jeszcze nieodkryta zdania nie wywołują. Zdanie stoi w roli `warning`, jak inne ostrzeżenia tej karty (D-188). Nazwę rzeczy zdanie bierze z formy `plural.many` przedmiotu, a przy komplecie z danych mapy: „Mag nie robi ubrań z włókna, więc tej mapy nie rozwiąże.”
   - Strona mapy wymienia, czego nie da się wnieść: „Na tę mapę nie wniesiesz: kamień, patyk, sznur, włókno.” Gdy plan wyprawy wybranej postaci zawiera taką rzecz, zdanie stoi także przy wysyłaniu i przy „Restart” (11.6 a, brzmienie z Q20 b).
   - Uwaga w panelu reguły brzmi na mapie z zamówieniem „Zmiana zeruje passę i licznik zamówienia.” (D-302), a na innych mapach jak dziś. Światło sceny, najdłuższa passa w oknie końca i wpis kroniki o przerwanej passie zostają jak dziś (D-316, D-135, D-368, D-341), bo każde zamówienie ma passę (Q6 b).
   - Przy komplecie w nagłówku stoi jeden pasek „Zrobione tutaj: komplet 1/3”, z nazwą kompletu z danych mapy, a „Cel” wymienia czapkę, kaftan i nogawice osobno.
   - Gdy postać zrobi więcej, niż mapa żąda, pasek jednego przedmiotu pokazuje prawdziwą liczbę, na przykład „toporek 5/4”, i jest pełny, jak dziś pasek sztuk w plecaku (`requirementText` i `requirementShare`, `src/browser/view/status-row.ts`). Pasek kompletu liczy z każdej części najwyżej tyle, ile mapa żąda, więc nie przekracza 3/3.
   - Pod paskami zamówienia w „Cel” stoi raz dzisiejsze zdanie „w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz” (D-327), bo sztuki też trzeba mieć na koniec. Zamówienie bierze samo to zdanie, bez wiersza „{n} × {przedmiot} w plecaku”, w którym ono dziś stoi (`holdRow`, `src/browser/view/map-lines.ts`): „w plecaku” byłoby nieprawdą, bo liczą się też sztuki na postaci.
   - Wiersz mapy w listach „Co daje” i „Postęp” dostaje po pozostałych wymaganiach fakt „{n} × {Przedmiot} do zrobienia”, na przykład „4 × Toporek do zrobienia”, a przy kilku różnych przedmiotach jeden fakt z nazwą kompletu z danych mapy, „komplet do zrobienia” (Q19 a). O rzeczach, których się nie wnosi, wiersz nie mówi. Cykl dopisuje ten fakt w `guidelines/styleguide-browser-view.md`, w punkcie „Wiersz mapy w listach”.
5. Zapis gry dostaje dla trwającego przejścia znak przy egzemplarzu zrobionym na mapie i liczbę zrobionych na niej sznurów, a wersja zapisu rośnie o jeden. Zmiana idzie według listy „Co robi autor zmiany kształtu zapisu” w `guidelines/coding-saved-game.md`. Dla tego zadania wynika z niej:
   - Pełny zapis bieżącej wersji w teście dostaje trwające przejście i pętlę z oznaczoną sztuką i z policzonymi sznurami. Zapis wersji, która przestaje być bieżąca, zostaje w teście w całości, z tym, co ma z niego zostać.
   - Czytnik starszego zapisu wymienia znak i liczbę jako **pomijane**, w przejściu ręcznym i w pętli. Przy zmianie wersji trwające przejście i pętla się kończą, więc nie ma czego liczyć dalej. Gotowe sztuki z plecaka idą do skrzynki, ile się zmieści, a na następnej wyprawie są rzeczami przyniesionymi i do zamówienia się nie liczą.
   - Rozwiązane zamówienie nie przepada: przejście, które skończyło się rozwiązaniem mapy, najpierw się rozlicza, a do tego znak nie jest potrzebny.
   - Wiersza ze starą nazwą nie ma, bo zadanie niczego z danych gry nie usuwa ani nie przemianowuje.
6. Cykl poprawia w fundamencie wpisy, które zmienia jego kod: D-131, D-133, D-179, D-187 (także uzasadnienie i drogi odrzucone), D-188, D-302, D-327, D-329, D-439, D-469, D-474, D-484, niezmienniki `trip-transfer` i `trip-plan-progress` oraz w D-448 same słowa o pracy wykonanej na mapie. Brzmienie stoi w *Decisions in play*.
   - Z D-136 cykl wpisuje do dziennika to, co jego kod czyni prawdą: cały wpis w brzmieniu z definicji poza dwoma kawałkami, które nazywa *Decisions in play*. W *Verification* zamiast `TODO` stoją testy, które to zadanie pisze. Autorem wpisu w tabeli planu zostaje zadanie 9.
   - Decyzje o pomiarze map (D-438, D-477, D-468 i reszta D-448) poprawia zadanie 9 razem z kodem pomiaru; dopóki nie ma mapy zamówienia, w grze nic się z nimi nie rozjeżdża.
   - Nowe decyzje, gdy cykl jakieś zapisze, biorą numery od D-730 do D-749.
7. Dochodzi test, którego dziś brakuje: ocena na 12 ziarnach bierze rzemieślnika bez energii natury (D-175, D-439). Test ocenia rzemieślnika programem z regułą „Energia natury poniżej”, dobranym tak, że wynik byłby inny, gdyby ocena dała mu energię natury. Dziś robi to dobrze kod (`hasNatureEnergy` w `src/browser/sim/judging.ts`), ale żaden test tego nie trzyma.

### Acceptance criteria

Żadna mapa gry nie prosi jeszcze o takie sztuki, więc kryteria sprawdzają testy na mapach podłożonych na czas testu, a nie zbudowana gra.

- Mag na mapie, która prosi o 3 toporki, z 3 toporkami wniesionymi ze skrzynki, ma licznik na zerze i mapy nie rozwiązuje. Rzemieślnik, który robi 3 toporki na tej samej mapie, rozwiązuje ją.
- Rzemieślnik, który zrobił na miejscu całe zamówienie i złamał albo wyrzucił jedną sztukę, mapy nie rozwiązuje, dopóki nie zrobi następnej. Po zmianie programu i po przełączeniu na inny licznik stoi na zerze, choć sztuki leżą w plecaku.
- To samo zachodzi dla sznurów, z których część postać przyniosła, a część zrobiła, i dla kompletu z trzech ubrań, z których część ma na sobie.
- Szczebel podłożonego zamówienia prosi o ten sam przedmiot w innej liczbie i ma tę samą listę rzeczy, których się nie wnosi.
- Postać, której plan wyprawy wymienia rzecz z listy mapy, wchodzi bez niej, a gracz czyta o tym przed wysłaniem. Ubranie i toporek założone na postać wchodzą.
- Przejście ręczne i pętla zapisane w połowie zamówienia i wczytane w tej samej wersji mają ten sam licznik.
- Dane map gry się nie zmieniają, a na żadnej dzisiejszej mapie nie zmienia się warunek, napis, przebieg przejścia ani wynik programu.

### Questions to settle

Numery Q, także wymieniane w treści odpowiedzi (Q13, Q14), są numerami z dokumentu zadania 9 (`mapy_rzemieslnika_loop2.md`, wersja przyjęta sha256 310695ff4304), z którego te odpowiedzi przeszły. PLAN-5 i PLAN-6 są pytaniami o podział między zadania 14 i 9.

- PLAN-5. Czy w planie przepisać zasadę „liczą się tylko sztuki zrobione na tej mapie, które postać ma na koniec” (D-136) z zadania 9 na zadanie 14?
  - Answer: b — nie. Autorem D-136 w tabeli planu zostaje zadanie 9, a zadanie 14 wpisuje swoją część. Decyzje o pomiarze map poprawia zadanie 9, razem z kodem pomiaru.
  - Not chosen:
    - a) przepisać na zadanie 14 — „zmiana planu, a resztę i tak dopisują późniejsze zadania.”
  - Source: human — doradca dnia dla Mariusza, 2026-12-23: „2 a: autorem D-136 w tabeli zostaje zadanie 9, a zadanie 14 wpisuje swoją część. Litery według Twojej wiadomości, nie tury 39. […] Potwierdzam też czytanie „w tej samej zmianie”: decyzje o pomiarze map poprawia zadanie 9 razem z kodem pomiaru. Dopóki nie ma mapy zamówienia, w grze nic się z nimi nie rozjeżdża; dokument 14 ma to mówić jednym zdaniem.”; `.runs/project-refinement/mapy-rzemieslnika.md`, Turn 40; litery tutaj są z Turn 39
- PLAN-6. Czy nauka mierzenia map rzemieślnikiem zostaje przy mapach, czy przechodzi do mechanizmu?
  - Answer: a — zostaje w zadaniu 9, przy mapach.
  - Not chosen:
    - b) przechodzi do zadania 14 — „potrzebne jest Twoje słowo, że wolno oprzeć tę część na niescalonym kodzie; zadanie 14 rośnie, a uwagi do zadania 5 mogą kazać ją poprawiać; przechodzi do niego też zapis reszty decyzji D-438”
  - Source: human — doradca dnia dla Mariusza, 2026-12-23: „1 a: nauka mierzenia map rzemieślnikiem zostaje w zadaniu 9.”; ta sama rozmowa, Turn 40
- Jakie numery biorą nowe decyzje tego zadania?
  - Answer: od D-730 do D-749.
  - Source: human — doradca dnia dla Mariusza, 2026-12-23: „Numery decyzji: D-730 do D-749. Start po części 31 wytwarzania, sygnał o niej dostaniesz ode mnie.”; ta sama rozmowa, Turn 40
- Q19. Co pokazuje wiersz mapy z zamówieniem w listach „Co daje” i „Postęp”? Wiersz ma dziś linię krótkich faktów, na przykład „8 h · 10 × Kamień” (`rowFacts`, `src/browser/view/catalog-lines.ts`), a przyjęty dokument nie mówi, co stoi tam dla sztuk zrobionych na mapie i dla rzeczy, których się nie wnosi.
  - Answer: a — „4 h · 4 × Toporek do zrobienia”, a przy trzech ubraniach „4 h · komplet do zrobienia”. O rzeczach, których się nie wnosi, mówi dopiero strona mapy.
  - Not chosen:
    - b) to co a, a do tego „⊘ nie wniesiesz: kamień, patyk, sznur, włókno” — „długi fakt, a fakty z zasady nie łamią się w środku, więc na telefonie trzeba by dla niego zrobić wyjątek.”
    - c) jak przy sztukach w plecaku: „4 h · 4 × Toporek”, a przy ubraniach trzy fakty „1 × …” — „nie widać różnicy między „zrób tutaj” a „miej w plecaku”, więc ktoś przyjdzie z gotowymi toporkami.”
    - d) sama passa: „4 h” — „wiersz przemilcza to, o co mapa naprawdę prosi.”
  - Source: human — doradca dnia dla Mariusza, 2026-12-23: „1 a, 2 b, 3 a: przyjmuję dokument mechanizmu zamówień 9660030cfff5 z tymi odpowiedziami.”; `.runs/project-refinement/mechanizm-zamowien.md`, Turn 4 i 5
- Q20. Co mówi mapa, która ma listę rzeczy, których się nie wnosi, a nie jest zamówieniem? Takie będą mapy wydobycia z zadania 12: mają własną listę, a proszą o wydobyty materiał, nie o zrobione sztuki. Zdanie przyjęte w Q11 brzmiało „Na to zamówienie nie wniesiesz: […]”.
  - Answer: b — jedno zdanie wszędzie: „Na tę mapę nie wniesiesz: kamień, patyk, sznur, włókno.”
  - Not chosen:
    - a) dwa zdania: na zamówieniu „Na to zamówienie nie wniesiesz: …”, na innej mapie „Na tę mapę nie wniesiesz: …” — „drugi napis i test, z którego do zadania 12 nic nie korzysta.”
    - c) zostaje „Na to zamówienie nie wniesiesz: …”, a poprawi je zadanie 12 — „gdy zadanie 12 o tym zapomni, gra powie nieprawdę.”
  - Source: human — doradca dnia dla Mariusza, 2026-12-23: „1 a, 2 b, 3 a: przyjmuję dokument mechanizmu zamówień 9660030cfff5 z tymi odpowiedziami.”; `.runs/project-refinement/mechanizm-zamowien.md`, Turn 4 i 5; „Przy 2 b sprawdź też zdanie przy wysyłaniu, przy „Restart” i w D-188 oraz D-327, żeby wszędzie stało to samo brzmienie, a w Q11 dopisz, że 11.6 zmienia tylko słowa.”
- Czy zadania 9 i 11 dzielić, żeby ich części szły wcześniej?
  - Answer: tylko zadanie 9: mechanizm zamówień osobno, mapy później.
  - Not chosen:
    - a) oba, 9 i 11 — „Dwa dodatkowe cykle z pełnymi pomiarami skończyłyby się już w normalnym trybie, a pomiary i tak idą pojedynczo.”
    - c) żadnego z nich — „11, 8 i 9 czekają jak dziś.”
  - Source: human — doradca dnia dla Mariusza, 2026-12-23: „2b. Dzielisz tylko zadanie 9: mechanizm zamówień osobno, mapy później. Powód: Mariusz chce szybkiego, droższego trybu tylko dziś i w nocy, a od jutra znowu taniej.”; paczka `.runs/project-refinement/czary-na-galezi-wytwarzania-2026-12-23.md`, część 4, pytanie 2
- Kiedy cykl może ruszyć, skoro zadanie 5 nie jest scalone?
  - Answer: po części 31 planu cyklu zadania 5, z jego gałęzi, a scala się po nim. Zadanie 14 nie zależy w planie od zadania 5, bo mechanizm nie potrzebuje wytwarzania; wspólne są tylko pliki.
  - Source: human — doradca dnia dla Mariusza, 2026-12-23: „jeśli mechanizm zamówień naprawdę nie potrzebuje wytwarzania, usuń tę zależność w planie. Jeśli potrzebuje tylko jego danych, możesz zapisać w planie start z gałęzi wytwarzania po części 31 i scalanie po nim, tak jak projekt 5 zrobił to z magiem i wilkiem.”; „tak żeby mógł ruszyć zaraz po części 31.”; plan, *Change log*, 2026-12-23
- Q3. Co ma się stać, gdy na mapę rzemieślnika wejdzie mag?
  - Answer: b — liczy się tylko praca wykonana na tej mapie; mag może wejść, ale mapy nie rozwiąże. Słowa Mariusza: „może na ten moment zróbmy tak, że jednak liczy się tylko praca wykonana na danej mapie i będą dedykowane dla rzemieślnika”. Magiczne wydobycie jest odłożone, nie odrzucone, więc warunek mapy nie wymienia archetypu.
  - Not chosen:
    - a) liczą się też rzeczy przyniesione — „Najtańsze, ale mag ma wtedy łatwiej: wnosi gotowe tłuki, a rzemieślnik pracuje ponad dwie godziny gry.”
    - c) zamówienia jak b, a wydobycie przejdzie też mag kilofami od rzemieślnika, które pękają — „Dwie zasady, a każdą mapę trzeba osobno wyważyć.”
    - d) jak a, ale mapa gasi czary — „Mag dalej wnosi gotowe tłuki.”
  - Source: human — Mariusz, 2026-12-22, ta sama paczka, pytanie 3; „W tym przejściu” potwierdził doradca dnia dla Mariusza, 2026-12-22: „zgadza się z tym, jak dziś rozwiązuje się każdą mapę”
- Q5. O jakie rzeczy proszą pierwsze zamówienia i nad czym na każdej mapie program ma się zastanowić? (dla Mariusza)
  - Answer: b — cztery różne zamówienia: sznury, toporki, komplet z włókna i noże z kłów wilka.
  - Not chosen:
    - a) trzy zamówienia, bez noży — jedna mapa mniej do wyważenia; „Kły trzeba wywalczyć. Koszt: jeszcze jedna mapa, na której głównie walczysz.”
    - c) same toporki na coraz trudniejszych mapach — „Najtaniej. Koszt: po pierwszej mapie zmieniasz w programie głównie liczby.”
  - Source: human — Mariusz, 2026-12-22: „1b / 2d / 3b / 4a / 5b”; paczka `.runs/project-refinement/runda-9-zamowienia-paczka-mariusz.md`, pytanie 1
- Q12. Czy na zamówienie można przyjść z materiałem ze skrzynki? (dla Mariusza; stoi przed Q6, bo z przyniesionym materiałem zamówienie trwa mniej niż półtorej godziny gry)
  - Answer: to, czego nie da się wnieść, jest listą w danych mapy, nie stałą zasadą zamówień. Na liście czterech pierwszych zamówień stoi cały ich materiał, jak w drodze a; jedzenie, krzesiwo, opatrunki i to, co postać ma na sobie, wchodzą.
    - Wskazówka dla zadań 12 i 13: na mapy bardziej złożone, zwłaszcza przy piecu, wolno wnieść półprodukty i rzadkie składniki, a zakazane jest tylko to, wokół czego kręci się mapa. Listy ustalą ich doprecyzowania.
  - Not chosen:
    - b) wejście z pustym plecakiem — „prawie cały czas idzie na jedzenie i opał, a w prostych próbach rzadko się udawało.”
    - c) najwyżej kilka sztuk, dowolnych — „trzy przyniesione sznury i trochę jedzenia prawie zawsze wystarczały na 3 toporki bez ognia.”
    - d) wszystko wolno — „zamówienie staje się krótkim składaniem.” Mariusz najpierw wybrał tę drogę („2d”), potem ją zmienił.
    - zakaz materiału jako stała zasada każdego zamówienia — przy bardziej złożonych rzeczach wniesienie półproduktów „może być konieczne”.
  - Source: human — Mariusz, 2026-12-22: „albo może faktycznie nie pozwalajmy przynieść wszystkiego”, „z drugiej strony przy bardziej skomplikowanych elementach tego typu to może być konieczne” i „ok” na listę dla każdej mapy; treść ustalenia: doradca dnia dla Mariusza, 2026-12-22, „to, czego nie da się wnieść, jest ustawieniem mapy w danych, a nie stałą zasadą zamówień”
- Q6. Czy zamówienie prosi też o godziny bez utraty zdrowia albo o pokonane wilki? (dla Mariusza; część pytania planu „Czy na mapie dedykowanej dla rzemieślnika liczy się rzecz zrobiona […]?”)
  - Answer: b — zamówienie i kilka godzin bez utraty zdrowia od zimna i głodu.
  - Not chosen:
    - a) samo zamówienie — „da się skończyć zmarzniętym, byle żywym.”
    - c) samo zamówienie, a na niektórych mapach także pokonane wilki — „na tych mapach walka znowu jest celem.”
  - Source: human — Mariusz, 2026-12-22: „1b / 2d / 3b / 4a / 5b”; paczka `.runs/project-refinement/runda-9-zamowienia-paczka-mariusz.md`, pytanie 3
- Q7. Co dzieje się z policzonymi sztukami, gdy gracz w trakcie przejścia zmieni program? (dla Mariusza; ta sama pozycja planu)
  - Answer: a — licznik wraca do 0; sztuki zostają, ale się nie liczą.
  - Not chosen:
    - b) policzone zostaje — „mapę da się przejść ręcznie, zmieniając program przy każdym kłopocie.”
  - Source: human — Mariusz, 2026-12-22: „1b / 2d / 3b / 4a / 5b”; paczka `.runs/project-refinement/runda-9-zamowienia-paczka-mariusz.md`, pytanie 4
- Q8. Czy liczy się sztuka zrobiona na mapie, którą postać potem zużyła, złamała albo wyrzuciła? (dla Mariusza; ta sama pozycja planu)
  - Answer: b — nie; na koniec postać musi mieć wszystkie zrobione sztuki, w plecaku albo na sobie.
  - Not chosen:
    - a) liczy się w chwili zrobienia — „gotowe rzeczy można też wyrzucać, żeby zrobić miejsce w plecaku.”
  - Source: human — Mariusz, 2026-12-22: „1b / 2d / 3b / 4a / 5b”; paczka `.runs/project-refinement/runda-9-zamowienia-paczka-mariusz.md`, pytanie 5; doradca dnia dla Mariusza: „na końcu postać musi mieć wszystkie zrobione sztuki, w plecaku albo na sobie.”
- Q11. Jakimi słowami gra pokazuje zamówienie, co robią światło sceny i napisy o passie na mapie bez passy, i czy strona mapy uprzedza przed wejściem magiem i przed rzeczami, których nie da się wnieść? (dla doradcy dnia)
  - Answer: 11.1 a, 11.3 a, nazwy z 11.4 i 11.6 a. Punkt 11.2 i większość 11.5 odpadły, bo każde zamówienie ma passę (Q6 b).
    - 11.1 a — „Zrobione tutaj: toporek 2/3”. Przy komplecie ubrań w nagłówku stoi jeden pasek „Zrobione tutaj: komplet 1/3”, a „Cel” wymienia czapkę, kaftan i nogawice osobno.
    - 11.3 a — strona mapy uprzedza: „Mag nie robi toporków, więc tej mapy nie rozwiąże.”
    - 11.4 — „Las — polana” (sznury), „Zbocze — rumowisko” (toporki), „Zbocze — przełęcz” (ubrania). Czwarta mapa, noże, ma nazwę z Q13.
    - 11.5, tylko uwaga przy regule — „Zmiana zeruje passę i licznik zamówienia.” (Q7 a).
    - 11.6 a — „Na to zamówienie nie wniesiesz: kamień, patyk, sznur, włókno.” na stronie mapy, a gdy plan wyprawy je zawiera, także przy wysyłaniu i przy „Restart”. Q20 zmienia w 11.6 tylko słowa, na „Na tę mapę nie wniesiesz: […]”; to, gdzie i kiedy zdanie stoi, zostaje.
  - Not chosen:
    - 11.1 b) „Toporek 2/3” — gracz z toporkiem ze skrzynki nie wie, czemu licznik stoi.
    - 11.2 b) światło chłodne aż do rozwiązania — scena nie pokazuje postępu.
    - 11.3 b) bez uprzedzenia — gracz traci magiem kilka godzin gry, zanim zauważy.
    - 11.5 b) napisy jak dziś — gracz czyta o passie, której mapa nie liczy.
    - 11.6 b) tylko na stronie mapy — z planu wyprawy coś po cichu wypada.
  - Source: human — doradca dnia dla Mariusza, 2026-12-22: „11.1 a, 11.2 a, 11.3 a, 11.4 nazwy przyjęte, 11.5 a, 11.6 a. 11.2, 11.5 i 11.6 w zależności od odpowiedzi Mariusza, tak jak opisuje paczka.”
- Czy definicja projektu dostaje dziesięć poprawek po sprawdzeniu, w tym zerowanie licznika przy przełączeniu programu? (dla doradcy dnia; zmienia zatwierdzoną definicję)
  - Answer: a — wszystkie dziesięć. Przełączenie na inny program zeruje licznik zrobionych sztuk tak samo jak zmiana programu.
  - Not chosen:
    - b) tylko dwie poprawki, które usuwają sprzeczność — resztę musiałoby dopilnować to zadanie.
    - c) żadnej — „D-438 każe na Zboczu i na „Las — jar” robić coś innego, niż mówią przyjęte odpowiedzi”.
  - Source: human — doradca dnia dla Mariusza, 2026-12-22: „DEF-7 a, wszystkie dziesięć poprawek. […] 6: przełączenie programu zeruje licznik tak samo jak zmiana. Wynika to z jego 4 a („tak jak dziś z wilkami”) i z dzisiejszej zasady passy.”; paczka `.runs/project-refinement/definicja-3-zamowienia-poprawki.md`
- Q15. Którą sztukę bierze „Wyrzuć” na mapie z zamówieniem? (dla doradcy dnia; zmienia D-474)
  - Answer: a — najpierw sztukę, która się nie liczy. Jedna zasada dla ubrań, toporków, noży i sznurów.
  - Not chosen:
    - b) jak dziś, tę, która leży w plecaku najdłużej — „przypadek rzadki, ale gracz nie zrozumie, czemu licznik spadł.”
  - Source: human — doradca dnia dla Mariusza, 2026-12-22: „I a, II a, III a, IV a, V a.”; paczka `.runs/project-refinement/runda-9-definicja-paczka-doradca.md`, część V
- Co zmiana kształtu zapisu gry ma zrobić ze starszym zapisem?
  - Answer: starszy zapis przechodzi do nowej wersji według listy „Co robi autor zmiany kształtu zapisu”; co z niej wynika dla tego zadania, mówi punkt 5 *To do*. „Odsyłaj do niej, zamiast ją przepisywać: po scaleniu stanie w guidelines/coding-saved-game.md. W każdym dokumencie napisz tylko to, co z niej wynika dla jego zadania”
  - Source: human — doradca dnia dla Mariusza, 2026-12-22; `zadanie_loop2_postac_i_programy_miedzy_wersjami_zapisu.md` (sha256 a8d632a4c7ae), *Context* i *To do* 4

## Context

- **Skąd jest ten dokument.** To wydzielona część przyjętego dokumentu zadania 9 (sha256 310695ff4304). Podział punktów stoi w `.runs/project-refinement/mapy-rzemieslnika.md`, Turn 38 i 39. Nowe są tylko kryteria przyjęcia, zdania o starcie z gałęzi i szczeblach, pytania o podział, Q19 i Q20 oraz trzy dopowiedzenia: o co zamówienie może prosić (punkt 3), kiedy postać „nie umie zrobić” rzeczy (punkt 4) i co liczy ostrzeżenie o przyciętym planie (D-188).
- **Start cyklu.** Cykl zaczyna na commicie gałęzi `task/wytwarzanie-rzemieslnika`, na którym stoi część 31 planu tamtego cyklu (`.runs/worktrees/wytwarzanie-rzemieslnika/.runs/task-cycles/wytwarzanie-rzemieslnika/plan.md`), albo na późniejszym. Dalsze commity tamtej gałęzi dochodzą przez merge, bez przepisywania historii. Zadanie scala się dopiero po zadaniu 5. Sygnał, że część 31 jest gotowa, daje doradca dnia.
  - Drugi powód startu po części 31: „Naostrz” i „Załataj” przychodzą z częściami 26 i 27, więc dopiero na takim commicie da się przetestować, że ostrzenie i łatanie nie są zrobieniem sztuki. Naprawę da się sprawdzić już na `main`. Licznik od tych czynności nie zależy.
  - Umiejętność prowadzenia cyklu zakłada gałąź od `main` (`.the-way/task-cycle/skill/SKILL.md`), więc zlecenie startu nazywa inną podstawę i przytacza słowa człowieka z *Questions to settle*.
  - Przy dba8ff75 ostatnie commity tamtej gałęzi należą do części 20 i 21, więc warunek startu nie jest jeszcze spełniony.
- **Zadanie 7 (czary) idzie w tym samym czasie, z tej samej gałęzi**, i też podnosi wersję zapisu. Na gałęzi wytwarzania wersja to 27 (`SAVED_GAME_VERSION`, `src/browser/sim/saved-game.ts`), a każde z obu zadań podnosi ją o jeden. Oba cykle biorą numer z `main` tuż przed scaleniem, a to, które scala się później, wciąga `main` i poprawia swój zapis testowy.
- **Przerwy dla graczy.** Wytwarzanie, czary i mechanizm zamówień podnoszą wersję zapisu, a każde takie wejście kończy graczom trwające przejście i pętlę. Mariusz prosił o jak najmniej takich przerw, więc doradca dnia scala czary i mechanizm w miarę możliwości jedno po drugim. Źródło: human — doradca dnia dla Mariusza, 2026-12-23: „czary i mechanizm scalę w miarę możliwości jedno po drugim. Oba cykle biorą numer wersji z main tuż przed scaleniem.”
- **Wspólne pliki:**
  - z zadaniem 5, częściami 22–31: `types.ts`, `landing.ts`, `saved-game.ts` w `src/browser/sim/` i testy zapisu (`tests/sim/saved-game-fixture.mjs`, `tests/sim/carried-fields.test.mjs`); z częściami 37 i 40: `src/browser/sim/data/maps.ts`. `pieces.ts` zmieniły już wcześniejsze części;
  - z zadaniem 7: `saved-game.ts`, `src/browser/sim/data/maps.ts` i `combat.ts`, bo wynik walki niesie kopię plecaka i wyposażenia, a znak ma ją przetrwać. Jego dokument wymienia te trzy; cykl zadania 7 nie ma jeszcze planu, więc lista może się wydłużyć.
- **Zadania, które przyjdą później:** 8 (zaklinanie) dokłada do tego samego egzemplarza zaklęcie, które czytnik zapisu przenosi, a znak pomija, i też zmienia D-327; zderzenie rozwiązuje cykl scalany później. 11 dokłada „Rzuć”, które bierze sztukę, która przyszła pierwsza (D-474), więc rzucony nóż zrobiony na miejscu ma przestać się liczyć. Tego zadanie 14 nie sprawdzi, bo „Rzuć” jeszcze nie ma; sprawdza to zadanie 9.
- **Miejsca w kodzie** (dba8ff75): wymagania i ich spełnienie w `src/browser/sim/solving.ts`; warunek szczebla w `solvingOf`, `src/browser/sim/data/maps.ts`, które musi znać nowy rodzaj wymagania, a mapę szczebla składa `composeRung` w tym samym pliku; egzemplarz `Piece`, `madeInBackpack` i `samePiece` w `src/browser/sim/pieces.ts`; `copyPiece` w `src/browser/sim/character.ts` robi kopię z całym rekordem, a `samePiece` porównuje rodzaj, liczby i zużycie, więc znaku sama nie zobaczy; „Wyrzuć” w `dropped`, `src/browser/sim/landing.ts`; zerowanie passy w `src/browser/sim/programs.ts`; wejście i ostrzeżenie o przyciętym planie w `sendTake` i `tripEntryCut`, `src/browser/sim/trip.ts`, i w `src/browser/view/trip-lines.ts`; „Cel” i „Odbiera” w `src/browser/view/map-lines.ts`; uwaga przy regule w `src/browser/view/rule-editing.tsx`.
- Ostrzeżenie „przy »Restart«” stoi dziś w trzech miejscach: w nagłówku przejścia, w menu „⋯” na telefonie (oba `src/browser/view/run-header.tsx`) i w oknie końca (`src/browser/view/end-window.tsx`).
- **Mapa podłożona na czas testu** ma już wzorce: `tests/sim/trip.test.mjs`, test „zero map entry cap still allows gathering […]”, `tests/view/held-items-bar.test.mjs`, funkcja `onMapAsking`, i `tests/view/map-page.test.mjs`.
- **Pomiar balansu.** Pełny pomiar `progression` przed scaleniem nie jest potrzebny: zadanie nie zmienia niczego z listy w `AGENTS.md` (krzywe wprawy, rzędy i ceny gałęzi, leczenie, programy wzorcowe).
- Plan wyprawy może trzymać rzecz, której gra już nie ma (D-547), a wejście na mapę i ostrzeżenie o przyciętym planie ją pomijają (`workingEntries`). Lista rzeczy, których mapa nie wpuszcza, działa na tym, co zostaje.
- Koncepcja gry przewiduje taki warunek: „wytworzone N sztuk X”, obok minut i pokonanych (`koncepcja_projektowa.md`, „mapa czeladnicza”).
- W planie zadanie nie zależy od żadnego innego; zależy od niego zadanie 9, a przez nie 12, 13 i 10.
- Cykl czyta wytyczne: `guidelines/coding.md`, `coding-content-data.md`, `coding-simulation-module.md`, `coding-saved-game.md`, `coding-browser-module.md`, `styleguide-browser-view.md` i `testing.md`.

## Questions carried to cycle

### Do porównania z gałęzią przed pierwszym testem

Dokument porównano z gałęzią `task/wytwarzanie-rzemieslnika` przy dba8ff75 (części 1–21). Cykl porównuje go jeszcze raz z commitem, na którym zaczyna, a przed scaleniem z `main` po zadaniu 5. Gdy różnica nie zmienia tego, co gra ma robić (brzmienie, nazwa, miejsce, liczba opisująca stan), idzie za kodem, a zmiany z *Decisions in play* dopisuje do nowego brzmienia. Gdy zmienia, staje przed kodem i pyta.

- Części 22–31 zmienią jeszcze:
  - `types.ts` i `landing.ts` (25–29): nowe czynności „Skrzesaj”, „Naostrz” i „Załataj”. „Załataj” bierze z plecaka włókno, „Naostrz” kamień, a „Skrzesaj” patyki; żadna nie jest zrobieniem sztuki;
  - `saved-game.ts` (29): nowe pole przejścia pod wersją 27, losowanie krzesiwa, które czytnik wymienia jako pomijane;
  - `data/items.ts` (23): krzesiwo, rzecz trzymana po egzemplarzu, więc znak widzi je jak toporek;
  - brzmienie D-469 stoi już na gałęzi z krzesiwem i z oznaczeniami do ostrzenia i łatania; część 26 i 27 mogą je poprawić.
- Części 32–40 idą już obok tego cyklu: 37 i 40 zmieniają `data/maps.ts`, a 40 może przestawić liczby map i miejsce spotkania z rzemieślnikiem. Mechanizmu to nie rusza.
- Długość wpisów wobec granicy 600 słów i 3 zdań na akapit: na gałęzi przy dba8ff75, po zmianach z tego dokumentu, D-327 ma 538 słów, a D-329 598. Gdy inne zadanie dopisze do nich coś wcześniej i granica pęknie, cykl dzieli wpis, bez zmiany treści.

### Pytania o kod

- Skąd zdanie „Mag nie robi toporków […]” bierze to, czy postać umie zrobić rzecz. Na gałęzi robienie rzeczy rozwija umiejętność (`grownBy` w `src/browser/sim/data/skills.ts`), a archetyp ma ją w predyspozycjach albo nie (D-120); słowo archetypu daje `archetypeWords` w `src/browser/view/archetype-words.ts`.
- Czy czytnik starszego zapisu pomija trwające przejście i pętlę w całości. Gdy tak, znak i liczba nie potrzebują osobnego wpisu na liście pomijanych w `tests/sim/carried-fields.test.mjs`.
- Wersja zapisu na `main` tuż przed scaleniem: z niej cykl bierze swój numer, także wtedy, gdy zadanie 7 podniosło ją w tym czasie (*Context*).

## Human actions

none

## Decisions in play

Brzmienie wpisów z `foundations/decisions.md` i `foundations/invariants.md` na gałęzi `task/wytwarzanie-rzemieslnika` przy dba8ff75, chyba że napisano inaczej.

Wpis, który definicja projektu zmienia (odcisk 7bb02a96), w brzmieniu rzutowanym:

- D-136 — How is a map solved, and what opens the next one? — realizują zadania 9, 12, 13 i 14; autorem w planie jest zadanie 9, a to zadanie wpisuje swoją część (PLAN-5): oba akapity, *Verification*, *Rationale*, *Rejected* i *Meaning (pl)* z definicji, poza dwoma kawałkami. Przykład z *complies* „a map whose data name, apart from its solving condition, the archetype with which the balance instrument measures it” wpisuje zadanie 9, a słowa o wydobytym materiale („or of a material extracted” i „albo zostało wydobyte”) zadanie 12, które go wnosi.
  > The condition that solves a map stands in the map's data — a streak, a number of attacks beaten, a number of pieces of an item in the backpack at the completion, an amount of work the character did on the map, alone or together — and a map opens when the map its data names as its opener is solved. A streak counts the successive game minutes in which the character loses no health to cold or hunger: a game minute with such a loss sets it to zero, wounds taken in combat do not, and every change, in a map run that has not ended, of the program rules or rule groups the map run carries out, and every switch of the character to another program during that map run, sets it to zero, on every map, while a change of the trip plan alone leaves it.
  >
  > Work that a condition asks for counts only where the character did it on that map in that map run, so that a thing brought ready into the map run counts nothing toward it. Of the pieces of an item made there it counts those the character still has at the completion, in the backpack or in the gear, so that a piece used up, broken or thrown away counts no more; and every change or switch of the program that sets the streak to zero sets the count of these pieces to zero too, the pieces made before it staying with the character and counting nothing. The condition names what the work brings about on the map, such as pieces of an item made or of a material extracted, and neither the action, the tool nor the archetype that brings it about.

Decyzje i niezmienniki, które to zadanie zmienia:

- D-131 — Which changes of the program a map run carries out reset its solving progress?
  > Of the edits of the copy a map run carries out, an edit after which the copy's rules or rule groups differ from those before it, the discard of the copy's unsaved changes included, sets the streak and the number of beaten attacks of the map run in progress to zero — adding, deleting or reordering a program rule, changing its condition or action, and changing a rule group — also while the map run is paused; an act of the program editor after which the copy is the same as before it, an edit or discard changing the trip plan alone, a save of the copy and an edit of a saved program leave the streak as it stands, together with the number of beaten attacks. Every switch of the character to another program sets the streak and the number of beaten attacks of the map run to zero, also where that program holds the same rules. A map run starts with zero beaten attacks, and a game minute with health lost to cold or hunger leaves their count as it stands.
- D-133 — Where does the player see a map run's streak and a map's solving condition?
  > During a map run the header shows a bar with numbers for the requirements present in the map's solving condition: „Passa {streak}/{required}” for a streak, „Pokonane napaści {count}/{required}” for beaten attacks and „{Przedmiot} w plecaku {count}/{required}” for pieces of an item in the backpack, such as „Kamień w plecaku {count}/{required}”, in that order when more than one is present. A requirement that is met shows its name, its numbers and the fill of its bar in the role `positive`, and the bar stands on the screen after the end of the map run too, on the state of its stopped game minute and with the streak as it stands then, such as „Passa 0/480” after a death of cold. The page of each open map shows the sentence of its solving condition from the map's data in its section „Cel”, under the bars of its requirements (D-327), as „480 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu”.
  >
  > The bar of a requirement in the header has its track in `highlight`; the fill of a met requirement stands in `positive`, a role of the kind text, with a contrast ratio of at least 3:1 against what it stands on, and while the requirement is not met its fill stands in `text`, though it is no text.
- D-302 — What does the rule panel of the copy say of the streak?
  > The rule panel of the copy a map run carries out reads „Zmiana zeruje passę tego przejścia.”, and it says nothing of the firing counts.
- D-327 — What does the page of a map hold?
  > The page of a map opens with the picture of the map's region (D-272), on which stand the name of the map at the size of the title of a screen, beside it the tag of its state, „✓ rozwiązana” in `positive` once solved and „● czeka” in `accent` before, and under it the name of the region. Under the picture the computer layout holds the section „Cel” in a left column with „Teren” and „Co tu jest” side by side under it, and the card „Wyślij na wyprawę” in a right column (D-329), and the phone layout holds them one under the other in that order (D-396). Each number of the page comes from the map's data through the functions of D-333, and a part the map lacks stands nowhere.
  >
  > „Cel” holds the short sentence of what the map demands, written by hand in its data, under it a bar for each requirement of the solving condition, its track in `highlight`, with its name and „0 / {required}”, in the order and with the names of the bar in the header of a map run (D-133), the streak in hours, or in minutes where it is not a whole number of hours, the pieces of an item with the item's icon and „w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz”, and under the bars the sentence of the solving condition (D-133). „Teren” holds the grid, the entry, the step, with „— drożej niż zwykle” or „— taniej niż zwykle” beside a step other than the usual one, and the minutes without fire with the temperature of the surroundings (D-333). „Co tu jest” holds each resource with its icon, name, approximate number of tiles that hold it, stock and renewal, or „nie odnawia się” in `warning`, and after them each creature that attacks there with its icon, its name in `danger`, its health and blow, the chance of an attack in a minute, the quiet time and one total number, the mean gap between attacks counted with it, and, at the creature a map's data name for the record, the number of D-440.
  >
  > On a map with a cap or a skill it suppresses, the section „Odbiera” stands after „Teren” and „Co tu jest”, with the entry cap and the exit cap, each in `warning`. „Odbiera” holds after the caps „gasi: {umiejętność}” in `warning` for each skill the map suppresses, named from the data. In the computer layout „Odbiera” stands under the pair of „Teren” and „Co tu jest”, across the whole width of the left column.
- D-179 — How do items go into a map run and out of it?
  > The trip plan is a field of the program, both its lists are bound at the start of a map run — the list of what comes out as a frozen snapshot — and at a completion only what that list names goes to the chest. Reality cuts the trip plan down and never up: what the chest lacks does not go into the backpack, what the backpack lacks does not come back, and where items compete for one budget — the backpack, the map's cap, the free room in the chest — as many go in from the top of the list as fit. The backpack is the cap on both sides, a map may add a stricter cap of its own down to zero, and a trip plan over the map's cap does not keep the character from entering the map: it goes in cut, and the player is told so beforehand.
  >
  > Of the pieces of a kind kept piece by piece that a list names, „Zabierz” takes from the chest the pieces that came first to it, and „Wynieś” brings to the chest the pieces that came first to the backpack, the newer pieces beyond the count of the list being lost (D-183, D-474).
- D-187 — How does a map cap equipment and loot?
  > A map's data can set two independent whole-piece caps from zero up, one for entry and one for exit, each optionally unset. The entry cap clips the trip plan when the character enters and the exit cap at completion; gathering during the run is bounded by the backpack's height (D-64), which the map's caps leave unchanged. The caps clip no gear: the gear of the character goes into a map run and out of it whole and counts toward neither cap.
- D-188 — Where does the player learn that a map cuts the trip plan?
  > On the page of a map, in the card „Wyślij na wyprawę” for the picked character (D-329), „Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej {n} sztuk.” in `warning` stands when its entry cap is below the smaller of the take list's requested total in that character's chosen program and the height of the character's backpack (D-64). The same line stands on the screen of a map run beside „Restart” for the current copy and map; when the backpack's height itself clips the plan and the map does not, this line is absent.
- D-329 — What does the card „Wyślij na wyprawę” of the page of a map hold, and in what order? — pierwszy akapit
  > The card „Wyślij na wyprawę”, framed in `accent`, stands in the computer layout in the right column of the page of a map, held in the window while the page scrolls, and holds from the top a tile for each character in the order of D-54, with its picture, its name, the line of where it is and of its resurrection (D-217) and at its right the round mark of the pick, then the list of the program the picked character enters with (D-170), beside it the judging remembered for that program (D-440), „Wejdzie: …” in `text-secondary` always, „Wejdzie: nic” included, the warning of a clipped plan (D-188), the main button „Wejdź jako {imię} →”, and under it the line of the practice of the map in `text-secondary` beside „Oceń na 12 ziarnach” and, at a character that has completed the map, „Puść w pętlę” (D-490), with the warning of an empty list „Wynieś” (D-326) beside it and the warning of seeds left unsolved (D-243) above it. The player picks one character by a click or tap on its tile, which then stands framed in `selected`, while the tile of a character in an earning loop or in the manual map run (D-55) stands dimmed and takes no pick; the card opens with the first character of D-54 that takes a pick, and the pick lives while the screen Mapy stands. „Wejdź jako {imię} →” opens the screen of the map run of the picked character, „Puść w pętlę” leaves the player on the page, and a team with no character has in the card the sentence „Drużyna nie ma jeszcze postaci. Załóż ją w Siedzibie.”
- D-439 — How does the game judge a program before an earning loop? — drugi akapit
  > A program can be judged on every map open to the player, a map not yet solved included, and for a character in an earning loop or in a manual map run, and the judging changes nothing of either. The character enters each of the twelve runs with the take list of the program cut by what lies in the chest, by the height of the character's backpack (D-64) and by the map's entry cap, all twelve starting with the same equipment, and nothing leaves the chest. A judging discovers nothing: it runs with what the player has discovered, writes nothing into the Understanding and adds no rule to the program.
- D-469 — Which items are single pieces with numbers of their own? — pierwszy akapit
  > The game's data say of each kind of item whether it is counted or kept piece by piece. A piece of a kind kept piece by piece carries numbers of its own, so that two swords are two different swords; a counted item, such as a stick or a berry, is a count of pieces alike. Clothing, shields and the hatchet, a tool, are kept piece by piece, as the club is, and loot, food, fuel and poultices are counted.
- D-474 — In what order do the chest and the backpack keep pieces, and which piece does the game take where it picks?
  > The chest and the backpack keep the pieces of a kind kept piece by piece in the order they came into them, a piece that comes in taking the last place, and where the game itself picks a piece of such a kind it takes the first: at „Zabierz” (D-179), at the refill of an empty slot of the gear (D-457), at „Załóż — {rzecz}” (D-458) and at „Wyrzuć — {rzecz}” (D-484). At „Wynieś” the pieces that came first to the backpack go to the chest and the newer pieces beyond them are lost (D-179, D-183). The pick of a slot on the screen Postać and the chest of Siedziba show the pieces of one kind in that order (D-461, D-475).
- D-484 — What does „Wyrzuć — {rzecz}” do?
  > „Wyrzuć — {rzecz}” is an ordinary action of the character, carried out outside combat, that takes 1 game minute and takes one piece of its item out of the backpack, never out of the gear. The piece is lost: it is left on no tile and goes into no chest. Where the backpack holds no piece of the item, the program passes over a rule with „Wyrzuć — {rzecz}” and picks a later one.
- D-448 — How may a map differ from the map that opens it? — pierwszy akapit; drugi i trzeci oraz resztę zmian tej decyzji ma zadanie 9
  > A map may differ from the map that opens it by its numbers alone, and it gives the next stage of the progression. Only a wall asks for something new that improves the result; a map may also bring a new rule into its solving condition, which every player meets — combat, or a number of pieces of an item in the backpack — and such a map is neither a wall nor a map that differs by its numbers alone.
- niezmiennik `trip-transfer`, `foundations/invariants.md`
  > At each map-run start equipment is removed from the chest in take-list order up to stock, the backpack's height (D-64) and entry cap, and at completion items are deposited once from the entry-bound bring snapshot in its order up to backpack stock, the backpack's height, exit cap and free chest room.
- niezmiennik `trip-plan-progress`, `foundations/invariants.md`
  > Editing or discarding changes to the copy's trip plan alone leaves the run's streak, count of beaten attacks and program-rule firing counts as they stood.

Brzmienie zmian, wyprowadzone z odpowiedzi człowieka i przyjęte z dokumentem zadania 9:

- D-131, nowy akapit na końcu: "Each such edit, discard and switch, the switch to a program that holds the same rules included, sets to zero also the count of the pieces made on the map (D-136), which starts a map run at zero and which a game minute with health lost to cold or hunger leaves as it stands."
- D-133, nowy akapit na końcu: "For pieces of an item made on the map (D-136) the header shows, after the other bars, „Zrobione tutaj: {przedmiot} {count}/{required}”, such as „Zrobione tutaj: toporek 2/3”. Where the condition asks for several items made there, the header shows one bar for them all, named in the map's data, such as „Zrobione tutaj: komplet 1/3”, its count the sum of the pieces of each item up to the number asked of that item."
- D-302, w jedynym zdaniu: "„Zmiana zeruje passę tego przejścia.”," → "„Zmiana zeruje passę tego przejścia.”, or, on a map whose condition asks for pieces made there (D-136), „Zmiana zeruje passę i licznik zamówienia.”,"
- D-327, w zdaniu o sekcji „Odbiera”: "On a map with a cap or a skill it suppresses," → "On a map with a cap, a list of items that do not go in (D-187) or a skill it suppresses,"
- D-327, nowy akapit na końcu: "For pieces of an item made on the map (D-136) „Cel” holds a bar „Zrobione tutaj: {przedmiot}” with the item's icon for each item the condition asks for, and once under them „w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz”. Where the character picked in the card „Wyślij na wyprawę” cannot make one of them, the card says so in `warning`, as „Mag nie robi toporków, więc tej mapy nie rozwiąże.”, from what the character can do and not from the name of its archetype."
- D-448, w zdaniu o nowej regule: "— combat, or a number of pieces of an item in the backpack —" → "— combat, a number of pieces of an item in the backpack, or work done on the map (D-136) —"
- D-179, w zdaniu „Reality cuts the trip plan down”: "what the chest lacks does not go into the backpack," → "what the chest lacks does not go into the backpack, what the map's list keeps out (D-187) does not either,"
- D-187, nowy akapit na końcu: "A map's data can also list items that do not go from the chest into a map run on it, each map with a list of its own or none, and the list keeps out no piece the gear holds. A thing the list keeps out takes no place in the entry cap or in the backpack."
- D-187, *Rationale*: "this keeps two boundaries to check even where current maps leave them unset" → "this keeps two boundaries to check even where current maps leave the exit cap unset"
- D-187, *Rationale*: "Accepted with it: code, tests and a message that the player does not see while no current map sets a cap;" → "Accepted with it: code and tests of the exit cap, which no current map sets;"
- D-187, *Rejected*: wychodzi "a cap set on one of the current maps — a new balance number outside the predecessor game's data;", bo pułap wejścia mają Pustkowie, Pustkowie — legowisko i Las — matecznik.
- D-188, w pierwszym zdaniu: "the smaller of the take list's requested total in that character's chosen program and the height" → "the smaller of the take list's requested total in that character's chosen program, without the items the map's list keeps out (D-187), and the height"
- D-188, nowy akapit na końcu: "On a map whose data list items that do not go in (D-187), the section „Odbiera” of its page (D-327) holds „Na tę mapę nie wniesiesz: {rzeczy}.” with the whole list. Where the take list of the picked character's chosen program names one of these items, the sentence stands also in the card „Wyślij na wyprawę” and, for the current copy, beside „Restart”, in `warning`, again with the whole list."
- D-329, w pierwszym zdaniu: "the warning of a clipped plan (D-188)," → "the warnings of D-188 and D-327,"
- D-439, w zdaniu o liście „Zabierz”: "and by the map's entry cap," → "and by the map's entry cap and its list of items that do not go in (D-187),"
- D-474, nowy akapit na końcu: "On a map that asks for pieces made there (D-136), „Wyrzuć — {rzecz}” takes a piece that does not count before one that counts, and among those the one that came first."
- D-484, nowy akapit na końcu: "On a map that asks for pieces made there (D-136), „Wyrzuć — {rzecz}” takes a piece that does not count before one that counts (D-474). Of a counted item, such as the cord, it and every other action that takes pieces of that item out of the backpack there take those that do not count first."
- D-469, w drugim zdaniu: "is a count of pieces alike." → "is a count of pieces alike, beside which a map run on a map that asks for pieces of that item made there keeps how many of them were made there (D-136)."
- `trip-transfer`: "in take-list order up to stock," → "in take-list order, passing over each item the map's list keeps out (D-187), up to stock,"
- `trip-plan-progress`: "count of beaten attacks and program-rule firing counts" → "count of beaten attacks, count of pieces made on the map (D-136) and program-rule firing counts"

Decyzje, których zadanie trzyma się bez zmiany:

- D-316 — What does the scene show, and from what does it draw? — akapit o świetle
  > The tint of its light (D-315), never blue and never greying the scene as the pause does, follows the streak: it goes evenly from a cool grey-green at streak 0 to a trace of the cool tint, 20 %, at the streak the map's condition asks for, stays there while the streak grows on, and is full warm gold only at a completion, and it leaves the brightness of the picture as it is and has no effect in the game. A loss of the streak while the map run goes on takes the tint back to the cool one over 2 s as a change of the scene's state, not an effect, which in the player's pause and at a discovery, where time stands still (D-322), begins where the scene goes on, while at a death, at a completion, at the start of a map run, after „Restart” and after a load the tint stands at once where the streak, or the completion, puts it.
- D-135 — Does the game show the longest streak of a map run?
  > A manual map run keeps the longest streak it reached, and the end-of-run window (D-368) shows it against the map's condition, as „najdłuższa passa {longest}/{required}” with its bar in the form of the bar of the solving condition in the header (D-133).
- D-368 — What does the end-of-run window say, and how does it open and close? — pierwszy akapit
  > When a manual map run ends in a character's death or a completion, the end-of-run window opens of itself over the screen of the map run, covering it with its header but not the menu bar nor the row of warnings under it, and under „Koniec przejścia” it answers in this order what happened, what it cost or gave, why and what next: the cause as a title — after a death „{archetyp} zamarzł”, „{archetyp} umarł z głodu” or „{archetyp} zginął w walce”, {archetyp} being the word of the character's archetype as D-334 gives it, after a completion the completion text of the map from its data, such as „Las rozwiązany”, in the role `positive` — with the longest streak the map run reached against the map's condition as „najdłuższa passa 116/480” with its bar in the form of the bar of the header (D-135, D-133), the discovery of that game minute where there is one (D-122), the line of what the end gave or cost (D-185, D-216), the sections of why and the buttons of what next.
- D-341 — When does a loss of the streak give an entry of the chronicle, and how does it read?
  > A loss of the streak gives an entry of the chronicle only where a streak above zero falls to zero, in the game minute of the loss, that of a death of cold or hunger included, reading „Passa {passa} przerwana: {przyczyna}” in the role `danger`, {passa} being the streak before the loss and {przyczyna} „zdrowie spadło od zimna”, „zdrowie spadło od głodu”, „zdrowie spadło od zimna i głodu”, „zmiana programu” or „przełączenie na inny program”. A change of the program that sets the streak to zero gives in its game minute two entries, the change and the loss of the streak, each under its own filter, and a game minute of lost health while the streak stands at zero gives none.
- D-120 — What does an archetype open to a character?
  > An archetype opens character skills, not actions: an action is open to a character when the character skill that its pair of verb and target grows is among the predispositions of the character's archetype and, for an action opened by a branch, the character has bought that branch. An action that no character skill grows, such as a move onto a neighbouring tile, is open to every character, and an archetype never filters items.
  >
  > On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126).
- D-175 — What does a mage pay for spells with? — zdanie o postaci bez energii natury
  > A character without nature energy has no spells and pays nothing for them, and in its map run the condition „Energia natury poniżej” never holds, whatever number it asks for, while the condition stays in its repertoire.
- D-325 — What does the screen Mapy show? — pierwszy akapit
  > Under `#/mapy` the screen Mapy shows the catalog of the game's maps, with the title „Mapy”, a search beside it and the tabs „Krainy”, „Co daje” and „Postęp”, and under `#/mapy/{map}` the page of that map in place of the catalog, with the link „← Mapy” above it, which leads back to `#/mapy` (D-327, D-329). The tab „Krainy” shows each region of the game's data in the order of the data, with its name as a section heading, a counter of its solved maps over all its maps in the game's data, those not yet opened included, a bar of that share, its fill in `positive` on a track in `highlight`, and under them the strip of the region, on which each map of the region stands as a circle (D-331, D-149). „Co daje” and „Postęp” are lists, „Co daje” of the open maps grouped by the resources they give and „Postęp” of the open maps of each region in the order of the data with an empty place with no name after them for each map not yet opened, a row of either list being a link to `#/mapy/{map}` with the state circle, the name and the short demand of the map.
- D-376 — What numbers does a condition on the body, the backpack, the campfire and the tile accept? — drugi akapit
  > The condition on the number of pieces of a thing in the backpack that making asks for, „mam co najmniej N sztuk”, holds while the count it reads is at the number or above it, its range and its step standing in its row of the game's data. It is „Mam co najmniej”, from 1 to 50 pieces in steps of 1, with 1 at first.
- D-455 — Is the gear a backpack? — pierwszy akapit
  > The gear is no backpack: a piece in the gear takes no room of the backpack's cap (D-64), is counted by no condition „Zapas poniżej” and by no badge of the backpack on the screen of a map run (D-311), and is taken by none of the actions that take pieces from the backpack — „Zasil”, „Zapal”, „Skrzesaj — ognisko”, „Skrzesaj”, „Wytwórz — ognisko”, „Wytwórz”, „Zjedz” and „Opatrz”. „Wyrzuć — {rzecz}” (D-484), which takes a piece from the backpack too, takes none from the gear.
- D-464 — How does a rung stand in the game's data? — pierwszy akapit
  > A rung stands in the game maps' data as a row of its own that names the map that opens it and gives only those numbers of the map's data in which the rung differs from that map — the grid, the entrance, the ambient temperature, the game minutes to enter a tile, the density, stock and renewal of a resource, the chance and cooldown of an attacker, the solving condition and the caps of what is carried in and out — and takes all the rest from that map save the figure of an archetype (D-541), which no rung carries; it changes no creature, whose data stay as they stand. A rung has the same resources in the same order, the same attackers and the same kinds of solving condition as the map that opens it, which its row matches by identifier and by kind and changes in their numbers alone, and a resource the rung is not to give takes the density 0, so that no map run places it. Its sentence of the solving condition (D-133), its one short sentence of what it demands (D-327) and its completion text (D-132) are written by hand in its row, the completion text naming the rung by the name the game composes (D-465), as „Las — głębiej II rozwiązany”.
- D-206 — What happens to a saved game state of another version? — trzy pierwsze akapity
  > A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one. A saved game state of an older version, from 24 up, is carried into the game in parts, for every player: a reader of its own, beside the load, puts what it understands into a new game, passes over the rest and names to the player what was lost (D-96). The game discards a saved game state of any other version, or one whose version or whose game cannot be read, loading none of it as a game, and starts the player anew; the server keeps the document that a save of a higher version replaces as the previous save (D-399), which an account with the previous-save privilege can restore (D-544).
  >
  > Carried are the characters with their gear, practice, branches and completed maps, the chest, the spent uses of the resurrection, the Understanding, the opened maps, the programs with their trip plans and the characters' picks of them, the hints shown, the pace and the counters of numbers. A bad or unknown value takes with it only the thing it belongs to — a piece, a skill, a program — and not the character that holds it, and a character is lost only where the data lack its archetype, its gear then going to the chest.
  >
  > The version rises with every change of the shape, and also with a change that leaves the shape as it is but after which an older document describes a game the rules no longer make, in which something new would never come to the player.
- D-213 — Which file is the exemplar for saved-game code? — drugi akapit
  > The load refuses a document only where it is badly formed — a key missing, foreign or not its own, a number of a wrong type or out of its range, an identifier the game's data do not hold, a reference the simulation follows that leads nowhere, a hole in a list, or a count of pieces other than the pieces in the places they stand in — and it loads as it stands a well-formed game state that today's rules and data of the game would not make, trimming and repairing nothing. The agreement of fields of the same document with each other that reads no game data belongs to the build of the document, and a document whose fields disagree so is refused. The one exception is the refusal of a game state in which the game cannot go on, today only the Understanding without „Zawsze” or „Eksploruj” and the Understanding without any archetype, and a further such refusal takes a change of this decision.

## Settlements to record

Candidates: 14 shown, 14 accepted — 2026-12-23

Wiersze 1–13 przeszły z dokumentu zadania 9, gdzie człowiek przyjął je razem z dokumentem (sha256 310695ff4304); w nawiasie w pierwszej kolumnie stoi numer, który tam miały. Wiersz 14 powtarza wybór człowieka z Q19. Wiersz 13 jest połową tamtego wiersza 25; druga połowa zostaje w zadaniu 9. Tego, co mówi już D-136 w brzmieniu z definicji, tabela nie powtarza.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 (1) | Dane mapy mogą wymienić rzeczy, których postać nie wniesie na nią ze skrzynki; każda mapa ma własną listę albo żadnej, a rzeczy założone wchodzą. Wybór człowieka. | sentence of D-187, D-179, D-327 i D-439 i niezmiennika `trip-transfer` | Q12, z *Not chosen* | zakaz jako stałą zasadę zamówień albo limit sztuk |
| 2 (3) | „Wyrzuć” bierze na mapie z zamówieniem najpierw sztukę, która się nie liczy. Wybór człowieka. | sentence of D-474 i D-484 | Q15 (a), z *Not chosen* | kolejność przyjścia, przy której licznik spada bez powodu |
| 3 (4) | Zamówienie pokazuje pasek „Zrobione tutaj: {przedmiot} {zrobione}/{ile}” po pozostałych wymaganiach, a kilka różnych przedmiotów w nagłówku jeden pasek, w „Cel” osobne. Wybór człowieka. | sentence of D-133 i D-327 | Q11 (11.1 a), z *Not chosen* | napis „Toporek 2/3” albo trzy paski w nagłówku |
| 4 (5) | Karta wysyłania uprzedza, gdy wybrana postać nie umie zrobić rzeczy z zamówienia; zdanie wynika z umiejętności postaci. Wybór człowieka. | sentence of D-327 i D-329 | Q11 (11.3 a), z *Not chosen* | stronę bez uprzedzenia albo zakaz wejścia |
| 5 (6) | Strona mapy wymienia, czego nie da się wnieść, a gdy plan wyprawy to zawiera, zdanie stoi też przy wysyłaniu i przy „Restart”. Wybór człowieka. | sentence of D-188 i D-329 | Q11 (11.6 a), z *Not chosen* | samą stronę mapy |
| 6 (7) | Uwaga w panelu reguły brzmi na mapie z zamówieniem „Zmiana zeruje passę i licznik zamówienia.” Wybór człowieka. | sentence of D-302 | Q7 (a) i Q11 (11.5), z *Not chosen* | dzisiejszą uwagę o samej passie |
| 7 (11) | Licznik sztuk zrobionych na mapie zeruje każda zmiana reguł, odrzucenie zmian i przełączenie na inny program; zmiana samego planu wyprawy, zimno i głód go nie ruszają. | sentence of D-131 i niezmiennik `trip-plan-progress` | Q7 (a); punkt 1 *To do* | licznik zerowany razem z passą także od zimna |
| 8 (12) | Wykonana praca jest trzecim przykładem nowej reguły w warunku mapy, obok walki i sztuk w plecaku. | sentence of D-448 | definicja, uwaga „przy zmianie D-136” | czytanie zamówienia jako ściany |
| 9 (13) | Rzeczy liczonej samą liczbą, jak sznur, ubywa najpierw z niepoliczonych, przy każdej czynności, która ją zużywa. | sentence of D-484 i D-469 | Q15 (a); punkt 1 *To do* | sznury policzone zużyte przed przyniesionymi |
| 10 (16) | Znak sztuki i liczba sznurów należą do przejścia: nie przechodzą z niego do skrzynki ani do wyposażenia postaci, a czytnik starszego zapisu je pomija. | data or code: `src/browser/sim/saved-game.ts` | lista „Co robi autor zmiany kształtu zapisu”; punkt 5 *To do* | sztukę ze skrzynki, która liczy się na następnej wyprawie |
| 11 (17) | „Zamówienie” to mapa, której warunek prosi o sztuki przedmiotu zrobione na niej w tym przejściu. | glossary term | *Need* i punkt 4 *To do* | zamówienie jako zlecenie od kupca |
| 12 (24) | Koszt pułapu, którego żadna mapa nie używa, dotyczy tylko pułapu wyjścia. | sentence of D-187, *Rationale* i *Rejected* | przegląd fundamentu, F-61 (`foundation_review_2026-12-22.md`) | że mapie nie wolno dać pułapu wejścia |
| 13 (25) | Test trzyma, że ocena na 12 ziarnach bierze rzemieślnika bez energii natury. | data or code: `tests/sim/judging.test.mjs` | uwaga loop2#231-6; punkt 7 *To do* | że wystarczą dzisiejsze testy |
| 14 | Wiersz mapy w listach pokazuje zamówienie jako „{n} × {Przedmiot} do zrobienia”, a kilka przedmiotów jako „komplet do zrobienia”. Wybór człowieka. | guidelines: styleguide | Q19 (a), z *Not chosen* | sam czas passy albo napis jak przy sztukach w plecaku |

## Out of scope

- Mapy zamówień, ich listy rzeczy, teksty, strojenie, programy wzorcowe i pełny pomiar, a także test danych, który rozwija ich przepisy do surowców — zadanie 9.
- Przyrząd balansu mierzący mapę rzemieślnikiem i reszta zmian D-438, D-448, D-477 i D-468 — zadanie 9 (PLAN-5 b, PLAN-6 a).
- Ocena Mariusza, czy granie rzemieślnikiem wciąga — prosi o nią zadanie 9; po tym zadaniu nie ma w co zagrać.
- Licznik wydobytego materiału — zadanie 12. Rzeczy z pieca — zadanie 13.
- Zaklęcie na egzemplarzu — zadanie 8. „Rzuć” i inne gałęzie, które nie są liczbą — zadanie 11.
