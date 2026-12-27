---
title: "loop2: wygodniejsze pisanie programu — powielanie reguł i grup, osobno żywność i walka, czynność podpowiadana do warunku"
status: draft
created: 2026-12-26
updated: 2026-12-27
tags: [zadanie]
related: "the note of the project Loop"
---

## Po co to

- **Jak jest dziś:** podobne reguły, np. dla patyków i jagód, trzeba ustawiać od zera. Czynności jedzenia i walki leżą w jednej grupie, a pierwsza grupa reguł nazywa się „Program”, jak cały program.
- **Kto to odczuwa:** gracz przy każdej zmianie programu.
- **Co jeśli nic:** gra działa, ale pisanie programu męczy bardziej, niż powinno.

# loop2: wygodniejsze pisanie programu — powielanie reguł i grup, osobno żywność i walka, czynność podpowiadana do warunku

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Gracz ustawia podobne reguły od zera. Mariusz: „robię całą grupę dla jagód, potem ją duplikuję i tylko zmieniam obiekty, zamiast ustawiać 4 reguły drugi raz”.
- Pierwsza grupa reguł nazywa się „Program”, jak cały program. Mariusz: „żeby nie mylić, że to jest nazwa całego programu”.
- Jedzenie i walka leżą w jednej grupie wyboru czynności, „Żywność i walka”.
- Po ustawieniu warunku gracz szuka pasującej czynności od początku listy. Mariusz: „jeśli w warunku wybieram temperatura poniżej, to w czynności fajnie by było otwierać domyślnie Ogień; jeśli warunek dotyczy sytości, to żywność; jesli warunek dotyczy małego zapasu czegoś, to można od razu w czynności wrzucić zbieranie, albo wytwarzanie tej rzeczy; jeśli warunek tu leży mniej, to domyślna akcja - idź do tej rzeczy”.

### To do

1. Regułę i całą grupę reguł da się skopiować.
   - Na dole edycji reguły, obok „Usuń regułę”, stoi „Kopiuj regułę”, a na dole edycji grupy, obok „Usuń z regułami”, „Kopiuj z regułami”. Działają na ekranie Programy i na ekranie przejścia mapy, na komputerze i na telefonie.
   - Kopia staje od razu pod oryginałem: reguła w tej samej grupie, grupa zaraz za swoją grupą.
   - Kopia grupy ma ten sam warunek i te same reguły w tej samej kolejności. Zmiana kopii nie zmienia oryginału.
   - Licznik „Wykonano” kopii zaczyna od zera, a liczniki oryginału zostają.
   - Po „Kopiuj regułę” otwiera się edycja kopii. Po „Kopiuj z regułami” wraca lista z rozwiniętą kopią grupy w widoku.
   - Kopia grupy nazywa się jak oryginał z dopiskiem „(2)”, a gdy grupa o tej nazwie już jest w programie, „(3)” i dalej, tak jak przy kopiowaniu programu (D-169): „Jagody” daje „Jagody (2)”.
   - Reguła albo grupa z elementem, który nie działa w tej wersji gry, nie daje się skopiować: przycisk jest nieaktywny, a obok stoi zdanie, że najpierw trzeba wymienić albo usunąć ten element.
2. Pierwsza grupa nowego programu nazywa się „Grupa 1”, w nowej grze i po „Nowy program”.
   - Grupa, którą gra sama zakłada przy pierwszym zmarznięciu albo w kroku pierwszej reguły samouczka, gdy program nie ma żadnej grupy, nazywa się „Grupa” z kolejnym numerem, tak jak po „+ grupa”.
   - Grupy „Program” w zapisanych programach zostają bez zmian. Program dalej nazywa się „Program”, „Program 2” i tak dalej.
3. Grupa wyboru czynności „Żywność i walka” dzieli się na „Żywność” i „Walka”, które stoją na jej miejscu, w tej kolejności.
   - „Żywność” ma jedną czynność, „Zjedz”.
   - „Walka” ma wszystkie pozostałe w dzisiejszej kolejności, tylko „Opatrz” stoi między „Ucisk” a „Załóż”.
4. W regule dodanej przyciskiem „+ reguła” ustawiony warunek podpowiada czynność według tabeli. „Wpisuje” znaczy, że reguła od razu ma tę czynność z tą rzeczą. „Otwiera” znaczy, że czynność reguły się nie zmienia, a jej wybór otwiera się na tej grupie.

   | Warunek | Poniżej / mniej niż / nie ma / puste | Co najmniej / jest / zajęte |
   |---|---|---|
   | Temperatura | otwiera Ogień | nic |
   | Sytość | otwiera Żywność | nic |
   | Zdrowie | otwiera Walkę | nic |
   | Energia natury | nic | otwiera Czary |
   | Miejsce wyposażenia | otwiera Walkę | nic |
   | Zapas | zależy od rzeczy, niżej | zależy od rzeczy, niżej |
   | Wolne miejsca w plecaku | otwiera Zbieranie | otwiera Zbieranie |
   | Tu leży | wpisuje „Idź” do tej rzeczy | wpisuje „Zbierz” tę rzecz, dla rudy „Odłup” |
   | Czas palenia ogniska | otwiera Ogień | nic |
   | Ognisko tutaj | otwiera Ogień | otwiera Ogień |
   | Zdrowie przeciwnika | otwiera Walkę | otwiera Walkę |
   | Czas do możliwej napaści | otwiera Walkę | nic |
   | Zawsze | nic | — |

   - „Zapas poniżej”: rzecz, którą zbiera się z kafelka, wpisuje „Zbierz”, ruda „Odłup”; rzecz z przepisem otwiera Wytwarzanie; skóra wilka, kieł wilka i futro niedźwiedzia otwierają Walkę.
   - „Zapas co najmniej” niczego nie wpisuje: jedzenie otwiera Żywność, patyk, szczapa i pochodnia Ogień, opatrunek, okład z ziół i każda inna rzecz, którą da się założyć, Walkę, a pozostałe Wytwarzanie.
   - „Nic” zostawia czynność i podpowiedzianą wcześniej grupę bez zmian.
   - Gdy ostatnio zmieniony warunek wskazuje rzecz, a gracz sam kliknie czynność, która tę rzecz przyjmuje i może ją teraz wziąć, czynność zaczyna od tej rzeczy: „Zapas poniżej 2 szt. · Opatrunek” i „Wytwórz” dają „Wytwórz — Opatrunek”. W pozostałych przypadkach zaczyna od pierwszej dostępnej rzeczy, jak dziś.
5. Podpowiedź liczy się od nowa przy każdej zmianie rodzaju warunku, kierunku albo rzeczy. Przy kilku warunkach decyduje ten zmieniony ostatnio.
   - Wpisywanie czynności i otwieranie grupy kończy się, gdy gracz sam wybierze czynność albo jej rzecz, także tę, którą reguła już ma, albo zamknie edycję.
   - Rzecz z warunku zaznacza się dalej przy każdym kliknięciu czynności, aż do zamknięcia edycji, także gdy gracz sam wybrał wcześniej inną rzecz: „Zjedz” kliknięte przez pomyłkę, a potem „Wytwórz” dają „Wytwórz — Opatrunek”. W regule otwartej ponownie, starej, przeniesionej albo skopiowanej, a także w warunku grupy, podpowiedzi nie ma.
   - Usunięcie warunku zostawia czynność i podpowiedzianą grupę bez zmian.
   - Czynności, której nie można teraz wybrać z tą rzeczą (D-289), gra nie wpisuje, tylko otwiera jej grupę.
   - Wybór czynności nie rozwija się sam: gracz otwiera go kliknięciem, jak dziś.

### Questions to settle

- 1. Czy gra sama wpisuje czynność do reguły, czy tylko otwiera wybór w pasującym miejscu?
  - Answer: a) wpisuje, gdy warunek wskazuje rzecz, a w pozostałych otwiera pasującą grupę, z wyjątkami z pytania 3. Słaby punkt: w trakcie wyprawy reguła działa od razu, zanim gracz skończy ją ustawiać; dziś działa wtedy „Eksploruj”.
  - Not chosen:
    - b) gra tylko otwiera grupę — dwa kliknięcia więcej w każdej regule o zapasie
  - Source: doradca dnia za Mariusza, 2026-12-27: „1 a”; niepotwierdzone przez Mariusza
- 2. W których regułach działa podpowiedź?
  - Answer: a) tylko w regule dopiero co dodanej przyciskiem „+ reguła”, dopóki gracz sam nie wybierze czynności albo nie zamknie edycji; przy kilku warunkach liczy się ustawiony ostatnio. Słaby punkt: w skopiowanej regule zmiana rzeczy w warunku nie zmienia czynności.
  - Not chosen:
    - b) przy każdej zmianie warunku, także w starych regułach — gra nadpisuje czynność, którą gracz sam wybrał
  - Source: doradca dnia za Mariusza, 2026-12-27: „2 a”; niepotwierdzone przez Mariusza
- 3. Co gra podpowiada do każdego warunku, także przy „co najmniej”?
  - Answer: tabela z punktu 4 *To do*. Przy „Zapas co najmniej” oraz przy „Zapas poniżej” dla rzeczy z przepisem gra tylko otwiera grupę, bo „Zjedz”, „Opatrz” i „Wytwórz” zużywają rzeczy.
  - Not chosen:
    - „Zapas co najmniej” wpisuje „Zjedz”, „Opatrz” albo „Załóż” — „Zgadnięta czynność mogłaby zjeść zapas, zanim gracz skończy ustawiać regułę.”
    - „Zapas poniżej” wpisuje „Wytwórz” — przepis zużywa składniki, także te, które daje tylko pokonane zwierzę
    - „Zapas co najmniej” nie podpowiada nic — gracz sam szuka „Zjedz” od początku listy
  - Source: doradca dnia za Mariusza, 2026-12-27: „3 a z jedną zmianą […] przy „Zapas co najmniej” gra niczego nie wpisuje, tylko otwiera pasującą grupę […] Sprawdź tylko, czy „Wytwórz” nie zużywa po drodze czegoś, czego gracz mógłby żałować; jeśli tak, tam też tylko otwieraj grupę.”; niepotwierdzone przez Mariusza. Sprawdzenie: przepisy w `src/browser/sim/data/items.ts` (pole `recipe`) przy 0e9d3ced
- 4. Gdzie stoi kopiowanie reguły i grupy, co gracz widzi po nim i jak nazywa się kopia grupy?
  - Answer: a) „Kopiuj regułę” na dole edycji reguły i „Kopiuj z regułami” na dole edycji grupy. Kopia staje pod oryginałem; po skopiowaniu reguły otwiera się edycja kopii, po skopiowaniu grupy wraca lista z rozwiniętą kopią; „Jagody” daje „Jagody (2)”. Słaby punkt: kopiowania nie widać na liście.
  - Not chosen:
    - b) przycisk „⋯” przy każdym wierszu listy — zabiera szerokość tekstu w telefonie i przywraca przyciski w wierszach (D-297)
  - Source: Mariusz, 2026-12-27, przekazane dosłownie przez doradcę dnia: „1. a / 2. a / 3. b”, co w tej numeracji znaczy 4 a
- 5. Czy kopia grupy ma od razu zamianę jednej rzeczy na drugą?
  - Answer: a) nie, zwykła kopia, a rzeczy gracz zmienia sam. Słaby punkt: zostaje szacunkowo około 6 kliknięć na regułę.
  - Not chosen:
    - b) „Zamień rzecz” w edycji grupy — nowy element ekranu i zasady dla reguł, w których zamiana nie ma sensu, np. „Zjedz — Patyk”
  - Source: Mariusz, 2026-12-27, przekazane dosłownie przez doradcę dnia: „1. a / 2. a / 3. b”, co w tej numeracji znaczy 5 a
- 6. Jak podzielić „Żywność i walka” i gdzie trafiają „Opatrz” i „Załóż”?
  - Answer: b) „Żywność” (samo „Zjedz”) i „Walka” (reszta, z „Opatrz” i „Załóż”). Słaby punkt: „Opatrz” leży w Walce, choć w walce nie działa.
  - Not chosen:
    - a) „Żywność i leczenie” (Zjedz, Opatrz) i „Walka” — ubrania na mróz też zakłada się z grupy „Walka”
    - c) „Ciało” (Zjedz, Opatrz, Załóż) i „Walka” — znika słowo „żywność”
  - Source: Mariusz, 2026-12-27, przekazane dosłownie przez doradcę dnia: „1. a / 2. a / 3. b”, co w tej numeracji znaczy 6 b
- 7. Czy zadanie 2 projektu 6, `wybor-rzeczy-w-regule`, wchłonąć tutaj?
  - Answer: a) nie, zostaje w projekcie 6 i idzie po tym zadaniu. Słaby punkt: drugi cykl rusza te same pliki edytora i jego testy, a do tego czasu lista rzeczy zostaje długa.
  - Not chosen:
    - b) wchłonąć — zadanie wyraźnie rośnie, dochodzi rodzaj każdej z 32 rzeczy, trzeba zmienić przyjęty plan projektu 6, a zadanie nie może iść równolegle z piecem
  - Source: doradca dnia za Mariusza, 2026-12-27: „7 a”; niepotwierdzone przez Mariusza
- 8. Jaka rzecz jest od razu zaznaczona, gdy w regule z otwartą podpowiedzią gracz kliknie „Wytwórz”, „Zjedz”, „Opatrz” albo „Załóż”?
  - Answer: a) rzecz z warunku, tylko w świeżo dodanej regule i tylko gdy czynność tę rzecz przyjmuje. Słaby punkt: ta sama czynność zaznaczy inną rzecz w nowej regule niż w starej.
  - Not chosen:
    - b) pierwsza dostępna rzecz z listy, jak dziś — gracz za każdym razem szuka rzeczy na długiej liście, a do tego czasu działa reguła z niechcianą rzeczą
  - Source: doradca dnia za Mariusza, 2026-12-27: „8 a”; niepotwierdzone przez Mariusza
- 9. Co z kopiowaniem reguły albo grupy, w której jest element niedziałający w tej wersji gry?
  - Answer: a) przycisk kopiowania jest nieaktywny, a obok stoi zdanie, że najpierw trzeba wymienić albo usunąć niedziałający element. Słaby punkt: jedna zepsuta reguła blokuje kopię całej grupy.
  - Not chosen:
    - b) kopia razem z elementem — zmiana D-547 i kontroli programu, a gracz ma dwa zepsute miejsca zamiast jednego
  - Source: doradca dnia za Mariusza, 2026-12-27: „9 a”; niepotwierdzone przez Mariusza
- 10. Jak nazywa się pierwsza grupa i od czego liczy kopia?
  - Answer: „Grupa 1”, także grupa zakładana przez grę; grupy „Program” w zapisanych programach zostają, bo gra nie odróżni ich od nazwy wpisanej przez gracza; licznik kopii od zera.
  - Source: doradca dnia za Mariusza, 2026-12-27: „Założenia bez pytania („Grupa 1”, stare nazwy „Program” zostają, licznik kopii od zera) też przyjmuję.”; niepotwierdzone przez Mariusza
- 11. Czy rzecz z warunku jest zaznaczana tylko przy pierwszym kliknięciu czynności w nowej regule, czy przy każdym do zamknięcia edycji?
  - Answer: a) przy każdym kliknięciu czynności, aż do zamknięcia edycji nowej reguły, także po ręcznym wyborze innej rzeczy. Słaby punkt: gdy gracz celowo zmienił czynność, rzecz z warunku może nie pasować i wybiera inną jednym kliknięciem.
  - Not chosen:
    - b) tylko przy pierwszym kliknięciu — po jednej pomyłce gracz znów szuka rzeczy na długiej liście
  - Source: doradca dnia za Mariusza, 2026-12-27: „11 a”; „rzecz z warunku zaznacza się dalej przy każdym kliknięciu czynności, aż do zamknięcia edycji”; niepotwierdzone przez Mariusza

## Context

- Źródło uwag: `the author's daily note of 2026-12-25`, „Notatki podręczne”.
- Stan kodu czytany na `origin/main` przy 0e9d3ced, czyli z nazwami warunków i przełącznikiem kierunku z PR 277.
- Makiety, poza gitem, w `the refinement's mockup directory in the main checkout`: `kopiowanie.png` (pytanie 4) i `grupy.png` (pytanie 6).
- Nazwa „Program” pierwszej grupy stoi w dwóch miejscach: `emptyProgram` w `src/browser/sim/programs.ts` i `withFirstChillRule` w `src/browser/sim/understanding.ts`.
- Grupy czynności stoją w `ACTION_GROUPS`, a przypisanie w polu `group` każdej czynności (`src/browser/sim/data/actions.ts`); kolejność w grupie to kolejność danych. Nazwę „Żywność i walka” czytają też testy i skill `loop2-play`, sekcja „Compose a game state”.
- Dziś wybór czynności otwiera się na grupie czynności, którą reguła ma, więc w nowej regule zawsze na „Ruch” (`actionPickGroups` w `src/browser/view/rule-picks.ts`).
- Nowa reguła to „Zawsze → Eksploruj” i od razu jest częścią programu (D-124, D-306), więc w ręcznej wyprawie działa w trakcie ustawiania, a każda jej zmiana zeruje passę (D-302), jak dziś.
- Kontrola programu odmawia podwojenia elementu, którego gra już nie ma (`refuseAddedGoneParts` w `src/browser/sim/program-check.ts`; D-547).
- Kronika opisuje skopiowaną regułę i grupę dzisiejszymi zdaniami „Dodano regułę …” i „Dodano grupę …” (D-342).
- „Odłup” jest wpisywane, choć próba zużywa 10 użyć kilofa; kilof służy głównie do tego (doradca dnia, 2026-12-27: „„Odłup” zostaje wpisywane”).
- Zadanie nie zmienia mapy ani liczb gry, więc według `AGENTS.md` nie wymaga pomiaru balansu przed scaleniem.
- Wytyczne kodowania, testowania i wyglądu obejmują obie dotknięte części, `browser-view` i `simulation`; luk nie znaleziono.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-91: „A new game starts with one empty rule group named „Program”, whose condition is „Zawsze”.” Zmiana: grupa nazywa się „Grupa 1”.
- D-167: „a new program holds one empty rule group named „Program”, whose condition is „Zawsze”.” Zmiana: grupa nazywa się „Grupa 1”.
- D-123: „where either holds no rule group, the game adds the rule group „Program” with the condition „Zawsze” and writes the rule into it”. Zmiana: dodana grupa nazywa się „Grupa” z kolejnym numerem.
- D-290: „The pick of an action sets the actions in six named groups”; „Each pick shows the names of its groups in a row over the cells of one group at a time, the group of the value the rule holds shown when the pick opens”. Zmiana: siedem grup zamiast sześciu, z „Żywność” o jednej czynności i „Opatrz” w „Walka”, a w regule dopiero co dodanej wybór otwiera się na grupie podpowiedzianej przez warunek.
- D-124: „„+ reguła” adds a program rule at the end of its rule group and opens the editing of the rule (D-288) with the pick of its condition open, „Zawsze → Eksploruj” standing there until the player picks otherwise”. Zmiana: czynność może zmienić także podpowiedź do warunku ustawionego przez gracza.
- D-306: „Each pick changes the rule at once”; „one pick stands open at a time”. Zmiana: w regule dopiero co dodanej wybór warunku, jego kierunku albo rzeczy może zmienić też czynność, a czynność wybrana przez gracza zaczyna od rzeczy z warunku. Wybór czynności dalej nie otwiera się sam.
- D-289: „what is discovered but may not be picked stands greyed with its reason”. Bez zmiany: takiej czynności gra nie wpisuje.
- D-288 i D-296: edycja reguły i grupy, z „Usuń regułę” i „Usuń z regułami” na dole. Zmiana: obok nich stoją „Kopiuj regułę” i „Kopiuj z regułami”.
- D-297: „No arrow and no key moves a program rule or a rule group”. Bez zmiany.
- D-299: „The pick of the rule panel holds no search field and no row of recent picks.” Bez zmiany.
- D-302: „Zmiana zeruje passę tego przejścia.” Bez zmiany.
- D-342: „Each change of the copy a map run carries out gives an entry of the chronicle”. Bez zmiany.
- D-547: „the check of a program refuses an edit that adds one, doubles one or changes its name”. Bez zmiany: takiej reguły ani jej grupy nie da się skopiować.

## Settlements to record

Candidates: 10 shown, 9 accepted — 2026-12-27

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Regułę i grupę kopiuje się przyciskiem na dole ich edycji, nie w wierszu listy. | sentence of D-288 | pytanie 4 | czy dodać „⋯” do wierszy |
| 2 | Kopia staje pod oryginałem, kopia reguły otwiera swoją edycję, a kopia grupy bierze nazwę z dopiskiem „(2)”, jak kopia programu. | decision | pytanie 4 | czy kopia idzie na koniec listy i jak się nazywa |
| 3 | Warunek wpisuje czynność albo otwiera jej grupę tylko w regule dopiero co dodanej, dopóki gracz sam jej nie wybierze; przy kilku warunkach liczy się ustawiony ostatnio. | decision | pytanie 2 | czy podpowiedź zmienia czynność w starej regule |
| 4 | Gra sama wpisuje tylko „Zbierz”, „Odłup” i „Idź”; przy czynnościach, które zużywają rzeczy z plecaka, tylko otwiera grupę. | decision | pytania 1 i 3 | czy wpisać „Zjedz” albo „Wytwórz” |
| 5 | Co podpowiada każdy warunek w każdym kierunku. | data or code: `src/browser/sim/data/conditions.ts` | pytanie 3, tabela w punkcie 4 *To do* | co otworzyć przy „co najmniej” |
| 6 | W takiej regule każda czynność kliknięta przez gracza zaczyna od rzeczy z warunku, jeśli ją przyjmuje, aż do zamknięcia edycji, także po ręcznym wyborze innej rzeczy. | sentence of D-306 | pytania 8 i 11 | czy zaczyna od pierwszej rzeczy z listy |
| 7 | „Żywność” ma samo „Zjedz”, a „Opatrz” i „Załóż” stoją w „Walka”. | sentence of D-290 | pytanie 6 | gdzie położyć „Opatrz” i „Załóż” |
| 8 | Pierwsza grupa programu nazywa się „Grupa 1”, a nazwy w zapisanych programach zostają. | sentence of D-91 | pytanie 10 | czy zmienić nazwę także w zapisanych programach |
| 9 | Reguły ani grupy z elementem, który nie działa w tej wersji, nie da się skopiować. | sentence of D-547 | pytanie 9 | czy podwoić niedziałający element |

## Out of scope

- Podział rzeczy na rodzaje i wyszukiwanie rzeczy w wyborze reguły: zostaje w projekcie 6 jako zadanie 2, `wybor-rzeczy-w-regule`.
- Zamiana jednej rzeczy na drugą w całej kopii grupy (pytanie 5).
