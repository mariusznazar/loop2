---
title: "loop2: balans na końcu projektu 6"
status: draft
created: 2027-01-01
updated: 2027-01-01
tags: [zadanie]
related: the author's private notes on the project
---

## Po co to

- **Jak jest dziś:** po nowej walce cztery starsze mapy nie są trudniejsze od map, które je otwierają, a z map kucharza tak samo „Pustkowie — rozbity wóz”. Wprawy i jedzenia w obozie nikt nie policzył.
- **Kto to odczuwa:** gracz, bo następna mapa bywa łatwiejsza od poprzedniej.
- **Co jeśli nic:** projekt 6 się nie zamknie, bo zasady gry wymagają jednego pełnego pomiaru na jego końcu.

# loop2: balans na końcu projektu 6

Status: ready for cycle
Project relation: plan item: plan_projektu_6_loop2.md — balans-projektu-6
Defect introduced by: none

## Description

### Need

- Projekt 6 zmienił rozgrywkę, a wszystkie mapy razem mierzy się raz, na jego końcu; bez tego projektu się nie zamyka.

### To do

Kolejność jest wiążąca: przyrząd, szybki pomiar, poprawki, sprawdzenia osobne, pełny pomiar. Pomiary `progression` biegną na GitHubie, nie lokalnie.

1. **Wyjątek po nazwie kucharza znika** z `balance/counted-programs.mjs` (stała `COOK` i funkcja `gives`), przed pierwszym pomiarem. To, że mapy mierzone samym kucharzem nic nie dają innym postaciom, przyrząd bierze z osobnego znaku w danych mapy albo postaci, a nie z nazwy. Samo `measuredBy` nie wystarcza: mapy rzemieślnika też mierzy inna postać niż mag, a dają zapasy innym (D-982). Wyniki się nie zmieniają.
2. **Pełny pomiar da się podzielić na grupy map.** Przy `--full` razem z `--maps` każdy program do ostatniego ziarna grają tylko mapy wymienione w `--maps`; wcześniejsze, z których one korzystają, liczą się jak w szybkim pomiarze. `--full` bez `--maps` działa jak dziś.
   - Żadna mapa pełnego pomiaru nie bierze ani nie zapisuje wyników zapisanych (`--saved`), także ta liczona szybko.
   - Dowód na jednej małej grupie: `--full --maps <grupa>` na commicie sprzed zmiany przyrządu i na commicie z nią, przy tych samych danych gry, daje ten sam plik co do znaku, poza odciskami. Ziarna są te same, więc losowość niczego tu nie usprawiedliwia. Gdy się różni, zmiana przyrządu wypada i pełny pomiar idzie w trzech grupach według postaci, która mierzy mapę, bez zmiany kodu.
   - Skill `loop2-balance` (obie kopie, `.claude` i `.agents`), części „The quick and the full measurement”, „A measurement on GitHub” i „The measurement at the end of a project”, mówi, jak podzielić mapy, puścić grupy obok siebie i gdzie położyć wyniki: wszystkie pliki grup jednego commitu razem w `.runs/pomiary/full/`. Grupy razem obejmują każdą mapę dokładnie raz.
3. **Szybki pomiar wszystkich map** przed poprawkami, w całości, bez podziału. Trzy warunki każdej mapy jak w skillu: da się ją przejść, jest trudniejsza od otwierającej, najlepszy program używa wszystkich swoich reguł.
4. **Starsze mapy po nowej walce.** Poprawia się „Las — wyręb” i „Las — wilczy trop”, a z nimi „Las — wyręb II” i „Las — wilczy trop II”, żeby dalej były od nich trudniejsze. Zmienia się na nich tylko częstość napaści (`chancePerMinute`, `cooldownMinutes`), najmniejszą zmianą, po której mapa jest trudniejsza od otwierającej i dalej da się ją przejść.
   - Siła zwierząt i zasady walki zostają, tak samo liczby każdej innej starszej mapy.
   - Najpierw rośnie `chancePerMinute`, krokiem 0,001; `cooldownMinutes` maleje dopiero, gdy to nie wystarcza. O „trudniejsza” rozstrzyga jedno przejście z 500 (D-448).
   - „Las — wilczy trop II” bierze częstość napaści z „Las — wilczy trop”, więc zmienia się razem z nim; własną częstość dostaje tylko, gdy inaczej nie jest trudniejszy.
   - Najwyżej dwie rundy szybkiego pomiaru.
   - „Las — wataha” i „Las — wataha II” zostają bez zmian, a wyjątek z ich wynikiem wchodzi do D-448.
   - Gdy po dwóch rundach częstość nie wystarcza albo psuje warunek innej mapie, mapa wraca do dzisiejszych liczb, a wyjątek z najlepszym uzyskanym wynikiem wchodzi do D-448. Na ten wyjątek zgoda już jest, więc prośba o scalenie się przez niego nie blokuje.
5. **„Pustkowie — rozbity wóz”** ma być trudniejsze od „Zbocze — chata”, która je otwiera.
   - Najpierw sprawdzić, czy niski wynik chaty nie bierze się ze słabego programu wzorcowego `slopeHutTwoDishes`; jeśli tak, poprawić program, nie mapę.
   - Lepszy program zostaje. Liczy się też na wozie, więc obie mapy mierzy się po nim od nowa.
   - Jeśli wóz dalej nie jest trudniejszy, na chacie przybywa jagód, najmniejszą zmianą: najpierw `stock`, potem `density`. Chata dalej jest trudniejsza od „Las — rozstaje”. Wozu się nie zmienia.
6. **„Las — trzy niedźwiedzie”** zostaje bez zmian, jeśli przechodzi pomiar. Jeśli nie przechodzi, wykonawca niczego nie zmienia i pyta doradcę dnia.
7. **Inna mapa, która nie przechodzi:** obowiązuje część skilla „What the end of a project may correct”. Za zmianę tego projektu albo spoza projektu liczy się to, co weszło po pełnym pomiarze z `03cca193` (27.12.2026), ostatnim przed nową walką.
8. **Sprawdzenia, których pomiar map nie obejmuje.** Liczby zmienia się tylko po przekroczeniu progu, najmniejszą zmianą liczb projektu 6. Progi przyjął agent, do zmiany po wyniku.
   - Wprawa w obozie: dla każdej umiejętności, która rośnie w obozie, czas do kolejnych progów wobec pętli (tryb `loop`) na tej mapie i tym programem wzorcowym, które tę umiejętność rozwijają najszybciej. Próg: w obozie ponad 2 razy szybciej.
   - Jedzenie w obozie, z pemikanem: jeden mag w pętli żywi samymi świeżymi jagodami jedną postać w obozie, poza nim samym, a dwie lub trzy dopiero dzięki suszeniu, potrawom i mięsu. Próg: samymi świeżymi jagodami więcej niż jedną albo ze wszystkim więcej niż trzy.
   - Pemikan na „Las — młodnik” i „Zbocze — hala”: ten sam pomysł programu z pemikanem i z zupą. Programy próbne stoją na gałęzi tymczasowej i nie wchodzą do `main`. Próg: z pemikanem mapa nie jest trudniejsza od otwierającej.
   - Plecak na „Zbocze”, „Zbocze II” i „Zbocze III”: każda liczba miejsc od 15 do 23. Próg liczy się tylko dla liczb, na które postać mierząca mapę ma już wprawę z map przed nią: mapa nie jest wtedy trudniejsza od otwierającej. Większe liczby stoją w opisie prośby jako informacja. Po przekroczeniu progu wykonawca niczego nie zmienia i pyta doradcę dnia, bo 8 stopni „Mocnych pleców” wybrał Mariusz.
9. **Pełny pomiar w grupach** na poprawionym, wypchniętym stanie, i porównanie z szybkim z tego samego stanu. Bliskie pary i spadki zapasu trudności według części „The margins of the maps”; porównanie z `03cca193`.
10. **Opis prośby o scalenie** podaje każdą poprawioną liczbę i wynik mapy przed i po, osobno programy, oraz wyniki punktu 8. Osobno pokazuje, że „Las — wataha” po nowej walce skoczyła z 46,6% do 98,8% wygranych, razem z rachunkiem wariantu a z pytania 7, żeby Mariusz mógł o niej zdecydować.
11. Z `zadanie_loop2_pomiary_po_projekcie_3.md` wypada punkt 4, bo ten pomiar go zastępuje; robi to sesja prowadząca po scaleniu. Z tabeli „Znane powtórzenia” w the author's note on the rules of mechanics wypada wiersz o `COOK`.

### Acceptance criteria

- Każda mapa spełnia trzy warunki albo ma zapisany w D-448 wyjątek z punktu 4; „Las — wataha” i „Las — wataha II” mają go na pewno.
- Pełny i szybki pomiar tego samego stanu zgadzają się tak, jak wymaga skill.

### Questions to settle

- 1. Jak podzielić pełny pomiar?
  - Answer: b — w grupie pełny rachunek dostają tylko jej mapy, wcześniejsze liczą się szybko; grupy biegną obok siebie na GitHubie. Słaby punkt: dodatkowy kod, a całość dotąd mieściła się w limicie 6 godzin.
  - Not chosen:
    - a — trzy grupy według postaci bez zmiany kodu — najdłuższa ma ok. 88% całego rachunku; wraca, gdy dowód z punktu 2 zawiedzie
    - c — jeden pomiar bez podziału — po 6 godzinach wynik przepada
  - Source: doradca dnia za Mariusza, 2027-01-01: „1 b […] po poprawce liczb pomiar i tak trzeba powtórzyć, więc zmiana przyrządu się zwraca. Warunek: na jednej małej grupie wynik nowym sposobem zgadza się ze starym w granicach losowości; gdy nie, wraca a”; niepotwierdzone przez Mariusza
- 2. Czym poprawić cztery starsze mapy, które po nowej walce przestały być trudniejsze?
  - Answer: a — częstszymi napaściami, tylko na tych czterech; zmienia D-449. Słaby punkt: D-449 odrzuciło poprawianie starych map pod przyrząd; tu przywracamy trudność, którą zabrała walka.
  - Not chosen:
    - b — silniejszy wilk wszędzie — rusza wszystkie mapy z wilkiem i nową walkę
    - c — zostawić i zapisać wyjątek w D-448 — cztery mapy nie stanowią kroku naprzód
  - Source: doradca dnia za Mariusza, 2027-01-01: „tylko te cztery mapy i najmniejsza zmiana częstości napaści; siły wilka i lisa ani zasad walki nie ruszać. Jeśli sama częstość nie wystarczy, zostaje wyjątek z wynikiem, bez dalszego strojenia”; niepotwierdzone przez Mariusza
- 3. Czym poprawić „Pustkowie — rozbity wóz”?
  - Answer: a — ułatwić chatę jagodami, po sprawdzeniu jej programu wzorcowego.
  - Not chosen:
    - b — utrudnić wóz mrozem albo czasem — wymaga jeszcze więcej opału i potraw z domu, a już dziś potrzebuje nosidła
  - Source: doradca dnia za Mariusza, 2027-01-01: „najpierw sprawdzić, czy 28% nie bierze się ze słabego programu wzorcowego; jeśli tak, poprawić program, nie mapę”; niepotwierdzone przez Mariusza
- 4. Co z „Las — trzy niedźwiedzie”?
  - Answer: a — zostaje, jeśli przejdzie pomiar; bez tego najpierw pytanie do doradcy dnia. Słaby punkt: program z „Las — naganka” dalej na nią wystarcza.
  - Not chosen:
    - b — kontratak 20 zamiast 15 tylko na tej mapie — nowe ustawienie w danych mapy
  - Source: Mariusz przez doradcę dnia, 2026-12-31: „zostawmy”; doradca dnia za Mariusza, 2027-01-01: „przy 4 bez przejścia pomiaru najpierw wracacie do mnie”; niepotwierdzone przez Mariusza
- 5. Kiedy wynik liczenia obozu, pemikanu i plecaka zmienia liczby?
  - Answer: a — po przekroczeniu progów z punktu 8. Słaby punkt: próg 2 razy nie ma oparcia w pomiarze.
  - Not chosen:
    - b — same wyniki w opisie prośby — projekt czeka na decyzję Mariusza
  - Source: doradca dnia za Mariusza, 2027-01-01: „progi zapisz jako przyjęte przez agenta, do zmiany po wyniku”; niepotwierdzone przez Mariusza
- 6. Czy ten pomiar zamyka też pełny pomiar projektu 3?
  - Answer: a — tak. Słaby punkt: projekt 3 zamknie się pomiarem bez swojej ostatniej mapy, odkrywki rzemieślnika; przejdzie ona krótkie sprawdzenie i wejdzie do następnego pełnego pomiaru.
  - Not chosen:
    - b — dwa osobne pomiary — kilka godzin liczenia prawie tej samej gry
  - Source: doradca dnia za Mariusza, 2027-01-01: „6 a”; niepotwierdzone przez Mariusza
- 7. Które dalsze mapy wolno zmienić, gdy poprawa czterech starszych psuje następne?
  - Answer: b — tylko „Las — wyręb II” i „Las — wilczy trop II”; obie watahy bez zmian, z wyjątkiem i wynikiem; najwyżej dwie rundy szybkiego pomiaru. Zawęża odpowiedź 2. Słaby punkt: „Las — wataha” dalej jest łatwiejsza od „Las — głębiej”, która ją otwiera.
  - Not chosen:
    - a — także „Las — wataha III”, „Las — jar”, jar II, jar III i „Martwa strefa”, najwyżej cztery rundy po ok. 40 minut — do 11 znanych graczowi map zmienia trudność, a rundy mogą nie wystarczyć. Wataha musiałaby spaść poniżej 90,8%, a jar, który ona otwiera, ma 95,4%; wataha II poniżej 98,8%, a wataha III ma 98,8%
    - c — tylko cztery mapy — najpewniej wyjątki dla obu watah i wyrębu: wyręb musi spaść poniżej 57,4%, a wyręb II ma 91,2%
  - Source: doradca dnia za Mariusza, 2027-01-01: „7 b: wyręb, wilczy trop, wyręb II i wilczy trop II; obie watahy bez zmian, z wyjątkiem i wynikiem. Najwyżej dwie rundy szybkiego pomiaru.”; niepotwierdzone przez Mariusza

## Context

- Udział wygranych najlepszego programu wobec mapy otwierającej, mierzonych jedną postacią. „Przed walką” to pełny pomiar `03cca193`, „dziś” to `092ce3bf`; oba w `.runs/pomiary/full/`.

| Mapa | Przed walką | Dziś |
|---|---|---|
| Las — wataha | 46,6% wobec 92,8% | 98,8% wobec 90,8% |
| Las — wyręb | 51% wobec 68,2% | 92,4% wobec 57,4% |
| Las — wilczy trop | 12% wobec 22% | 42,6% wobec 29,8% |
| Las — wataha II | 42% wobec 46,6% | 100% wobec 98,8% |
| Las — trzy niedźwiedzie | — | 89,4% wobec 92,4% |

- „Pustkowie — rozbity wóz” wygrywa 44% z postacią chaty, a chata 28%; chata z postacią „Las — rozstaje” 18% wobec 84% (ziarna 1–100, przebieg 53124112423).
- Nową walkę wniosło https://github.com/mariusznazar/loop2/pull/319; odłożyło wyrównanie tych czterech map do pomiaru na końcu projektu.
- Dwa ostatnie pełne pomiary, na 50 mapach, trwały 2 h 31 min i 4 h 44 min. Szybkie pomiary trwają ok. 35–40 minut. Map jest dziś 53, programów wzorcowych 78.
- Rachunek grup policzono z kodu jako liczbę par „mapa i program”, bez zbierania zapasów: całość 2236, mapy maga 1960, kucharza 1956, rzemieślnika 1416. Czas 1,5–2 h przy czterech grupach to szacunek, niezmierzony.
- Plecak na Zboczu, 100 ziaren, jeden program: 78% przy 15 miejscach, 100% przy 18, 20 i 25.
- Żelaznego kotła nie sprawdzamy, bo kuchnię polową odłożono.
- Zmiany projektu 7 scalone w trakcie nie uruchamiają pomiaru od nowa, chyba że ruszają przejście mapy.
- Cykl rusza po przeglądzie porządku po mapach kucharza (`loop2-przeglad-po-kolejnych-mapach-kucharza`) i po jego naprawach.
- Cały opis przyjął 2027-01-01 doradca dnia za Mariusza: „tak, cały opis przyjęty z 7 b i z tymi doprecyzowaniami”; niepotwierdzone przez Mariusza.

## Questions carried to cycle

- Czy wprawa rosnąca w obozie wymaga innych progów? (z definicji projektu) — rozstrzyga wynik punktu 8 według jego progu.

## Human actions

none

## Decisions in play

- D-980, zmienia się: „The full measurement plays every reference program it measures on every map it measures to the last seed, takes no saved result and saves none.” Po zmianie pełny pomiar zawężony do map gra tak tylko te mapy, a wcześniejsze liczy jak szybki.
- D-449, zmienia się: „every other map keeps its numbers when a new map overturns the check for it”. Po zmianie, gdy trudność starszej mapy zabrała zmiana zasad gry, na końcu projektu wolno poprawić częstość napaści na tej mapie.
- D-448, zmienia się: „A map is harder than the map that opens it”. Po zmianie nazywa wyjątki: „Las — wataha”, „Las — wataha II” i mapy, którym nie pomogą dwie rundy z punktu 4.
- D-438, bez zmian: „each next map can be solved with what the maps before it gave”.
- D-488, bez zmian: „a map fails where its best reference program has in its content a rule whose action a branch opens that the character built for the map did not buy”.
- D-982, bez zmian: „A map measured with the cook alone is neither a candidate map nor a supplier for a map measured with another archetype, that of the craftsman included.”
- D-1030, zmienia się: „One machine counts a whole measurement, and its result comes back as a file.” Po zmianie pełny pomiar może iść w grupach na kilku maszynach, a każda oddaje swój plik.
- D-429, bez zmian: „The results of the measurements of the balance instrument do not enter the repository.”
- D-1023, zmienia się tylko, gdy punkt 8 zmieni liczby pemikanu: „for 480 game minutes satiety falls 75 % slower”.
- D-64, zostaje: „over 8 ranks up to 23”.
- D-1003, zostaje: „An action that ends in effect at the camp adds its practice (D-193) to its character at once”.

## Settlements to record

Candidates: 5 shown, 5 accepted — 2027-01-01

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Pełny pomiar można podzielić na grupy map puszczane obok siebie: w grupie każdy program do końca grają tylko jej mapy, a wcześniejsze liczą się jak w szybkim pomiarze. | sentence of D-980 | pytanie 1 | czy wcześniejsze mapy też liczyć w pełni |
| 2 | Pełny pomiar na GitHubie może iść na kilku maszynach, każda liczy swoją grupę map. | sentence of D-1030 | pytanie 1 | jedna maszyna na cały pomiar |
| 3 | Gdy zmiana zasad gry zabrała trudność starszej mapie, na końcu projektu poprawia się częstość napaści na tej mapie, najmniejszą zmianą, a nie siłę zwierząt. | sentence of D-449 | pytanie 2 | silniejszy wilk albo wyjątek od razu |
| 4 | Poprzednim pełnym pomiarem jest ten z końca poprzedniego projektu albo ostatni przed zmianą, którą się poprawia; pełny pomiar zrobiony w trakcie innego zadania nie przesuwa tej granicy. | skill or instruction file: `loop2-balance`, „What the end of a project may correct” | punkt 7 | najnowszy plik, po którym nowej walki nie wolno by poprawić |
| 5 | „Las — wataha” i „Las — wataha II” zostają łatwiejsze od map, które je otwierają, choć zasada wymaga odwrotnie. | sentence of D-448 | pytanie 7 | dalsze strojenie obu watah |

## Out of scope

- Poprawa „Las — wataha” i „Las — wataha II”; zdecyduje o niej Mariusz po zobaczeniu liczb.
- Siła zwierząt, zasady walki i nowe ustawienia w danych map.
- Zakres warunku „Działanie potrawy” do 480 minut i brakujące patyki na „Pustkowie — rozbity wóz”; idą do poprawek po przeglądzie map kucharza.
- Pozostałe punkty zadania o pomiarach po projekcie 3.
