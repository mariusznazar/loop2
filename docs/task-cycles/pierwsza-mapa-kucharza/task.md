---
title: "Pierwsza mapa kucharza — dwoje zagubionych wędrowców do nakarmienia i przepis na nową potrawę"
status: draft
created: 2026-12-29
updated: 2026-12-29
tags: [zadanie]
related: ["another note of the author's backlog", "another note of the author's backlog", "another note of the author's backlog", "another note of the author's backlog", "another note of the author's backlog"]
---

# Pierwsza mapa kucharza — dwoje zagubionych wędrowców do nakarmienia i przepis na nową potrawę

Status: ready for cycle
Project relation: plan item: plan_projektu_6_loop2.md — pierwsza-mapa-kucharza
Defect introduced by: none

## Description

### Need

- Cel zadania w planie: „W katalogu map stoi pierwsza mapa kucharza, na której postać utrzymuje innych najedzonych przez podaną liczbę minut z rzędu z tego, co tam rośnie i co da się zdobyć, a jej pierwsze rozwiązanie daje przepis na nową potrawę, którą da się potem ugotować.”
- Po zadaniu „potrawy kucharza” kucharz gotuje dwie potrawy, ale żadna mapa nie prosi o jego pracę i nie ma skąd wziąć następnego przepisu.

### To do

Liczby są wartościami początkowymi w danych gry; ostateczne ustawia zadanie 15 planu.

1. **Mapa „Las — rozstaje”.** Region „Las”, rodzaj miejsca „las” (`forest`), własny układ krajobrazu, 5 na 5 pól, −5 °C, 5 minut na przejście na sąsiednie pole, wejście losowane, bez napaści. Otwiera ją „Las — głębiej”, a ona sama niczego nie otwiera. Szczebli nie dostaje.
   - Zasoby: jagody (gęstość 0,7, po 8 na polu, odnowienie 40 minut), patyki (0,5, 8, 40), mech (0,4, 6, 60).
   - Popołudnie, lekki śnieg; żadna mapa rodzaju „las” nie ma dziś tej pary.
2. **Wędrowcy.** Dwoje, na jednym stałym polu, środkowym, tym samym w każdym przejściu. Gracz widzi ich od wejścia, zanim odsłoni ich pole; samo pole i jego zasoby odsłania się jak każde inne.
   - Każdy ma własną sytość: zaczyna od 100 i traci tyle, co postać, w tym samym kroku minuty co ona. Głodny jest poniżej 30, jak postać. Zimno na nich nie działa.
   - To starszy mężczyzna z kosturem i dziewczynka w za dużym płaszczu; każde ma rysunek „najedzony” i „głodny”, a rysunek zmienia się z sytością każdego z osobna. Siedzą na pniu: on łysy, z długą białą brodą, w oliwkowym płaszczu, ona z warkoczem, w rdzawym płaszczu wyraźnie za dużym, z rękawami dłuższymi niż ręce. Głodne kuli się na pniu, a twarz mu blednie. Wzorem jest szkic `<main checkout>/.runs\project-refinement\pierwsza-mapa-kucharza\wedrowcy-wybrani.png`; siatki pikseli stoją obok w `wedrowcy.py` i `wedrowcy_wybrani.py`.
   - Gdy któreś zgłodnieje, nie traci zdrowia ani nie odchodzi: zeruje się tylko licznik celu z punktu 8, a po nakarmieniu liczy się od nowa.
3. **„Idź — wędrowcy”** w grupie „Ruch”, zaraz po „Idź — piec”. Prowadzi na ich pole od pierwszej minuty, także przez pola nieodsłonięte, i rządzi się tymi samymi zasadami co „Idź — piec”; w oknie końca liczy się do „W drodze”. Gdy się nie da, reguła mówi „nie ma tu wędrowców” albo „już przy wędrowcach”.
4. **„Nakarm — {jedzenie}”** w grupie „Żywność”, po „Ugotuj w garnku”, a gdy jest już „Opraw” z zadania 6, zaraz po nim. Celem jest każda rzecz, którą da się zjeść, także potrawa. Trwa 5 minut i podaje jedną porcję z plecaka temu, kto ma w chwili podania najniższą sytość, a przy równej pierwszemu w kolejności z danych.
   - Działa tylko na polu wędrowców i z porcją w plecaku; gdy brakuje obu, reguła podaje najpierw brak wędrowców na polu. Porcja schodzi na końcu, a napaść przerywa karmienie bez jej straty.
   - Porcja daje wędrowcowi sytość z danych gry, najwyżej do 100, bez premii z gałęzi postaci. Potrawa działa na niego jak na postać: ostatnio zjedzona zastępuje poprzednią, a zupa spowalnia mu głód. Wywar i grzyby z jagodami dają mu samą sytość, ale też zastępują zupę, a ich minuty widać przy wędrowcu.
   - Karmić może każda postać. Każda podana porcja rozwija „Jedzenie”, o 1. Mapę rozwiązuje więc każda postać, a karta wysyłania nikogo nie odsyła do kucharza.
5. **Warunek „Sytość wędrowców”** w grupie „Ciało”, zaraz po „Sytość”: poniżej albo co najmniej N, od 0 do 100, na początku 50. Czyta najniższą sytość wśród wędrowców, a na mapie bez wędrowców nie zachodzi w żadnym kierunku. W nowej regule „poniżej” otwiera grupę „Żywność”, a „co najmniej” nic nie podpowiada.
6. **Obóz.** „Idź — wędrowcy”, „Nakarm” i „Sytość wędrowców” nie wchodzą do programu obozowego.
7. **Co widać w przejściu.** Sytość każdego z wędrowców i działająca na niego potrawa z minutami stoją na ekranie przejścia przez cały czas, także na telefonie i zanim postać do nich dojdzie. Kronika zapisuje podanie porcji i chwilę, w której ktoś zgłodniał. Nazywają się „Starzec” i „Dziewczynka”, np. „Dziewczynka jest głodna”.
8. **Cel mapy.** Nowy rodzaj celu, zapisany w danych mapy: liczba minut z rzędu, przez które żaden wędrowiec nie jest głodny. Na tej mapie to 240 minut, obok passy postaci też 240 minut.
   - Licznik rośnie o 1 w każdej minucie, po której każdy wędrowiec ma co najmniej 30 sytości, także w walce, a w minucie, po której ktoś ma mniej, spada do zera.
   - Zeruje go też każda zmiana programu, która zeruje passę postaci. Utrata zdrowia przez postać zeruje tylko passę, a głód wędrowca tylko ten licznik.
   - Cel ma pasek w nagłówku przejścia i w sekcji „Cel” na stronie mapy, zaraz po passie, oraz własny napis w wierszu mapy w katalogu; strona mapy mówi, ilu wędrowców jest do nakarmienia.
   - Okno końca ręcznego przejścia pokazuje pod paskiem najdłuższej passy drugi pasek: najdłuższy ciąg minut, przez które wędrowcy byli najedzeni.
   - Zdania mapy w danych wymieniają oba wymagania, passę i najedzonych wędrowców.
9. **Tylko jedzenie z mapy.** Na tę mapę nie wchodzi ze skrzynki żadne jedzenie: jagoda, suszona jagoda, grzyb, zupa jagodowa, gorący wywar z mchu ani nowa potrawa. Służy do tego istniejąca lista rzeczy, które nie wchodzą na mapę. Patyki, mech i latarenka wchodzą. Test pilnuje, że na liście stoi każda rzecz z danych gry, którą da się zjeść. Listę o tusze i mięso, razem z testem, który pilnuje także tusz, uzupełnia zadanie 6. Strona mapy wymienia te rzeczy istniejącym zdaniem „Na tę mapę nie wniesiesz: …”.
10. **Przepis.** Dane mapy nazywają potrawę, której przepis daje. Pierwsze ręczne rozwiązanie wnosi ją do wiedzy całego konta, a okno końca mówi, że gracz poznał przepis, osobnym zdaniem „Poznano przepis: grzyby z jagodami.”; „Odkryto: …” tej potrawy wtedy nie powtarza. Razem z przepisem wchodzi sama potrawa: gotowanie i kucharza poznaje się jak dotąd. Pętla ani praca w obozie przepisu nie dają. Strona mapy pokazuje nagrodę od początku, np. „Nagroda: przepis na …”, a po poznaniu przepisu dopisuje „poznany”.
11. **Nowa potrawa: grzyby z jagodami.** Gotuje ją kucharz z 2 grzybów i 1 jagody. Przez 180 minut gry energia natury wraca dwa razy szybciej, czyli o 1 zamiast 0,5 na minutę, na dotychczasowych warunkach: poza walką i od 60 sytości. Postaci bez energii natury daje samą sytość.
    - Daje 45 sytości, a jedzenie trwa 5 minut. W obozie działa tak samo jak na mapie: energia maga wraca dwa razy szybciej, od 60 sytości.
    - W tekstach gry liczy się porcje: „1 porcja grzybów z jagodami”, „2 porcje grzybów z jagodami”, „5 porcji grzybów z jagodami”.
    - U postaci bez energii natury też zastępuje działającą potrawę, a jej minuty czyta „Działanie potrawy”.
    - Pod energią natury stoi drugi wiersz „grzyby {n} min”, tak jak „zupa {n} min” pod sytością.
    - Do poznania przepisu nikt jej nie ugotuje i nie stoi w wyborze programu jako znana. Potem gotuje się ją, zabiera i je jak dwie pierwsze, na mapie i w obozie, także „dużym garnkiem”.
    - Pierwszy kawałek cyklu, bez zmiany gry: składniki potrawy stają się listą, na razie z jednym składnikiem. Dopiero potem dochodzi nowa potrawa z dwóch.
12. **Odkrycia.** Pierwsza minuta na mapie z wędrowcami odsłania „Idź — wędrowcy”, „Nakarm” i „Sytość wędrowców”, tak jak mapa z piecem odsłania piec.
13. **Ikony i ruch.** Własne rysunki w pikselach według zasad ikon w skillu `loop2-scene-art`, które wprowadza `a note of the author's backlog`, nie z game-icons.net. Gotowe siatki 16 × 16 z kolorami są w `ikony_mapa_kucharza_rysunki.json` obok tego opisu:
    - „Nakarm”: jedząca twarz, na brązowym polu „Ogień i jedzenie”;
    - „Idź — wędrowcy”: postać w zamieci ze strzałką, na zielonym polu „Ruch i zbieranie”;
    - wędrowcy na mapie: ta sama postać w zamieci, bez pola;
    - potrawa: cały grzyb i dwie jagody.
    - Warunek „Sytość wędrowców” nie ma ikony, jak inne warunki.
    - Przy karmieniu postać staje przy wędrowcach, zwrócona do nich, i podaje porcję; ruch może być jednym z istniejących.
14. **Zapis gry.** Sytość wędrowców, działające na nich potrawy, licznik celu i jego najdłuższy ciąg wchodzą do nowej wersji zapisu, dla ręcznego przejścia i dla pętli.
15. **Przyrząd do pomiaru balansu mierzy tę mapę kucharzem.**
    - Kucharz dostaje latarenkę zrobioną z tego, co dały wcześniejsze mapy, a nie dostaje kamienia na krzesiwo.
    - Powstaje program wzorcowy kucharza na tę mapę i taki, który pozwala zmierzyć nim „Las — głębiej”, bo z nią porównuje się nową mapę. Ten drugi musi „Las — głębiej” rozwiązywać, razem z dwiema napaściami wilka, bo z tej mapy kucharz mierzony na nowej bierze praktykę (D-438).
    - Wyniki dotychczasowych map się nie zmieniają, więc nowa mapa nie daje zapasu mapom mierzonym magiem ani rzemieślnikiem.
    - Skill `loop2-balance` mówi o nowej mapie i o mierzeniu kucharzem.
16. **Powód przy trwającej regule.** Reguła z plakietką „teraz” nie pokazuje powodu, dla którego nie mogłaby ruszyć. Dziś, gdy ognisko zgaśnie w trakcie gotowania, wiersz pokazuje naraz „teraz” i „nie pali się tu ognisko”.
    - Dotyczy każdej trwającej reguły, nie tylko gotowania. Powód wraca, gdy czynność się skończy, a reguła dalej nie może ruszyć.
    - Zmienia się tylko wiersz reguły w `src/browser/view/rule-row.tsx`; ocena reguł w zasadach gry zostaje.
17. **Krótkie ułamki w objaśnieniu temperatury.** Objaśnienie na ekranie wyprawy pokazuje najwyżej dwie cyfry znaczące ułamka, na przykład „0,026 °C na minutę” zamiast „0,02604”; liczby w zasadach gry zostają dokładne. Przy okazji komentarz nad `insulationCap` w `src/browser/sim/data/balance.ts` wymienia też wywar, bo ten sam limit go obejmuje. Źródło: uwagi z PR 298, doradca dnia, niepotwierdzone przez Mariusza.

### Acceptance criteria

- Krótki pomiar nowej mapy (skill `loop2-balance`, „The short check of a new or changed map”), uruchomiony przez wspólną kolejkę `.runs/heavy/heavy.py`, mówi, że da się ją rozwiązać. Gdy mówi „no”, obowiązuje kolejność z tej sekcji skilla: pomiar na ziarnach 1–500, najmniejsza zmiana liczb mapy, a gdy to nie wystarcza, zablokowana prośba o scalenie z pytaniem.
- Gdy ten pomiar pokaże, że mapa jest łatwiejsza niż „Las — głębiej”, wykonawca próbuje najwyżej dwa razy, za każdym razem zmieniając jedną liczbę mapy; potem wpisuje wynik do prośby o scalenie i nie dodaje wilków. Zostają wtedy liczby z próby, która wyszła najbliżej „Las — głębiej”, a prośba o scalenie wymienia, czym różnią się od opisu.
- Przejście i pomiar programu wzorcowego na każdej dotychczasowej mapie dają z tego samego ziarna ten sam wynik co przed zmianą.

### Questions to settle

Rozstrzygnięte wcześniej, w planie:

- Kogo karmi kucharz na pierwszej mapie?
  - Answer: Zagubionych wędrowców w lesie: dwie osoby, dość jagód; mapa uczy nowego celu.
  - Not chosen:
    - cztery mapy z samymi ludźmi, bez zwierząt — mięso nie ma wtedy własnej mapy.
  - Source: Mariusz, 2026-12-26, „a”, `a note of the author's backlog`, pytanie 2

Odpowiedzi Mariusza:

- 1. Co się dzieje, gdy wędrowcy zgłodnieją?
  - Answer: a — liczenie zaczyna się od nowa, jak przy passie postaci; zmiana programu też zeruje licznik. Zdanie definicji zmienione z „do podanej minuty” na „przez podaną liczbę minut z rzędu”. Słaby punkt: głód wędrowców kosztuje tylko czas.
  - Not chosen:
    - b — wędrowcy odchodzą i przejście kończy się porażką — gra musi dostać nowy rodzaj końca w oknie końca, w pętli, w raporcie i w ocenie programu.
    - c — wędrowcy tracą zdrowie i mogą umrzeć — najwięcej pracy i ponury ton jak na mapę, która ma uczyć.
  - Source: Mariusz przez doradcę dnia, 2026-12-29, „a”
- 2. Kto może karmić wędrowców?
  - Answer: b — każda postać.
  - Not chosen:
    - a — tylko kucharz — trudno wytłumaczyć, czemu mag nie poda komuś jagody.
  - Source: Mariusz przez doradcę dnia, 2026-12-29, „b”; koszt podany w pytaniu: mag z rozwiniętym zbieraniem przejdzie mapę na surowych jagodach i dostanie przepis bez grania kucharzem
- 3. Jak długo trzeba ich utrzymać?
  - Answer: a — 4 godziny gry. Słaby punkt: mapa może wyjść za łatwa i gotowanie nie będzie konieczne; zmiana to jedna liczba.
  - Not chosen:
    - b — 6 godzin — bez zupy praktycznie się nie da, a z zupą jest ciasno.
    - c — 8 godzin — dla kucharza po długim rozwijaniu, nie na pierwszą mapę.
  - Source: Mariusz przez doradcę dnia, 2026-12-29, „a”
- 4. Na co przepis daje ta mapa?
  - Answer: a — grzyby z jagodami: na początek z 2 grzybów i 1 jagody, przez 3 godziny gry energia natury wraca dwa razy szybciej. Słaby punkt: nic nie daje kucharzowi ani rzemieślnikowi.
  - Not chosen:
    - b — polewka ziołowa, po której zdrowie wraca szybciej poza walką — okład z tych samych 2 ziół od razu leczy 40, więc różnicę słabiej czuć.
  - Source: Mariusz przez doradcę dnia, 2026-12-29, „niech będzie a”
- 5. Kim są wędrowcy na obrazku?
  - Answer: a — starszy mężczyzna z kosturem i dziewczynka w za dużym płaszczu. Słaby punkt: dwie zupełnie nowe sylwetki to więcej rysowania.
  - Not chosen:
    - b — dwoje dorosłych podróżnych z tobołkami — łatwo ich pomylić z postaciami gracza.
    - c — własny pomysł Mariusza — nie padł.
  - Source: Mariusz przez doradcę dnia, 2026-12-29, „a”

Odpowiedzi doradcy dnia:

- 6. Jak pilnujemy, żeby liczyło się tylko jedzenie z mapy?
  - Answer: a — na tę mapę nie da się wnieść ze skrzynki żadnego jedzenia ani potrawy. Słaby punkt: każde przyszłe jedzenie trzeba dopisać do listy, więc pilnuje tego test.
  - Not chosen:
    - b — jedzenie wchodzi, ale liczą się tylko porcje z miejsca — trzeba oznaczać porcje, a dwie takie same jagody działają inaczej.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „6 a”
- 7. Gdzie są wędrowcy i jak się do nich dochodzi?
  - Answer: a — na jednym stałym polu, widocznym od wejścia, z czynnością „Idź — wędrowcy”; karmi się na ich polu. Słaby punkt: mniej odkrywania.
  - Not chosen:
    - b — trzeba ich najpierw znaleźć — losowy układ mapy decyduje, czy kucharz zdąży przed głodem.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „7 a”
- 8. Jak działa karmienie?
  - Answer: a — „Nakarm — {jedzenie}” podaje jedną porcję najbardziej głodnemu, w 5 minut, a „Sytość wędrowców” czyta najniższą sytość; potrawa działa na wędrowca jak na postać. Słaby punkt: nie da się świadomie dać zupy jednemu, a jagody drugiemu.
  - Not chosen:
    - b — gracz wskazuje, kogo karmi — każda reguła podwaja się na dwie osoby.
    - c — jedna porcja karmi wszystkich — liczba karmionych przestaje mieć znaczenie.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „8 a”
- 9. Co rozwija karmienie?
  - Answer: b — „Jedzenie”, po 1 za podaną porcję, bo karmić może każda postać (pytanie 2).
  - Not chosen:
    - a — „Gotowanie” — mają je tylko kucharze, więc pasowało do odrzuconego wariantu 2 a.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „9 a (gdy Mariusz wybierze 2 b, to 9 b)”
- 10. Jaka to mapa i co ją otwiera?
  - Answer: a — „Las — rozstaje”, otwiera ją „Las — głębiej”; 5 na 5 pól, dużo jagód, patyki i mech, bez napaści. Słaby punkt: „Las — głębiej” ma wilki, więc nowa mapa może wyjść od niej łatwiejsza.
  - Not chosen:
    - b — to samo z rzadkimi wilkami — walka zasłania nowy cel.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „10 a”; „gdy pomiar pokaże, że »rozstaje« wychodzą łatwiejsze niż »Las — głębiej«, najwyżej dwie próby jedną liczbą, a potem wynik do PR, bez dodawania wilków”
- 11. Czy gracz widzi nagrodę, zanim rozwiąże mapę?
  - Answer: a — tak, na stronie mapy, a po pierwszym rozwiązaniu mówi o niej okno końca. Słaby punkt: zdradza potrawę wcześniej.
  - Not chosen:
    - b — dopiero w oknie końca — nie widać, po co tam iść.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „11 a”
- 12. Który wygląd wędrowców?
  - Answer: postacie z wariantu A, siedzące na pniu z wariantu B; głód widać tak wyraźnie jak w A, a płaszcz dziewczynki jest wyraźnie za duży.
  - Not chosen:
    - A w całości — oboje stoją — Mariusz woli, żeby był pień.
    - B w całości — oboje w kapturach, na pniu — różnicę między najedzonym a głodnym widać najsłabiej.
    - C — on w futrzanej czapce, ona na tobołku — „pień jest lepszy od tobołka”.
  - Source: Mariusz przez doradcę dnia, 2026-12-29, „nie mam preferencji, wydaje mi się, że pień jest lepszy od tobołka, a wygląd postaci najbardziej mi pasuje z A”; siła głodu i większy płaszcz: doradca dnia
- 13. Ile sytości dają grzyby z jagodami i czy działają w obozie?
  - Answer: a — 45 sytości, jedzenie 5 minut, a w obozie energia maga też wraca dwa razy szybciej. Słaby punkt: praca maga w obozie robi się wydajniejsza, a tego nikt nie zmierzył.
  - Not chosen:
    - b — te same liczby, ale w obozie sama sytość — trudno to wytłumaczyć, bo energia w obozie wraca.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „13 a”
- 14. Jak gra liczy porcje potrawy, której nazwa jest w liczbie mnogiej?
  - Answer: a — nazwa zostaje, a liczy się porcje. Słaby punkt: dłuższy napis na telefonie, a dwie pierwsze potrawy liczą się bez słowa „porcja”.
  - Not chosen:
    - b — nazwa „potrawka z grzybów i jagód” — to nie jest nazwa, na którą zgodził się Mariusz.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „14 a”
- 15. Które ikony?
  - Answer: 1c jedząca twarz dla „Nakarm”, 2b postać w zamieci dla wędrowców i „Idź — wędrowcy”, 3a żołądek dla warunku, a dla potrawy jedna ikona złożona z grzyba i jagody; gdyby złożenie się nie udało, zostaje 4a, przekrojony grzyb.
  - Not chosen:
    - 1a danie pod pokrywą, 1b miska z pałeczkami; 2a kostur, 2c kaptur; 3b sztućce; 4b kępka grzybów — bez podanego powodu.
    - 4c bulgocząca misa — „by pasowała też do mnóstwa innych rzeczy”.
  - Source: Mariusz przez doradcę dnia, 2026-12-29, „1c, 2b, 3a”; o potrawie: „nie lepiej byłoby grzybek i jagódkę? bo tu mi pasuje najbardziej bulgocząca misa, ale bulgocząca misa by pasowała też do mnóstwa innych rzeczy”; zapasowe 4a: doradca dnia
  - Zmiana, 2026-12-29: motywy 1c, 2b oraz grzyb z jagodami zostają, ale jako własne rysunki; 3a odpada, bo warunki nie mają ikon. Źródło: doradca dnia za Mariusza, niepotwierdzone przez Mariusza. Gotowe rysunki 96–99 przyjął Mariusz, 2026-12-29, przez doradcę dnia: „mogą być”.
- 16. Które liczby zostają, gdy po dwóch próbach mapa dalej jest łatwiejsza od „Las — głębiej”?
  - Answer: a — liczby z próby, która wyszła najbliżej „Las — głębiej”. Słaby punkt: trudność z krótkiego pomiaru jest przybliżona.
  - Not chosen:
    - b — liczby początkowe z opisu — do gry wchodzi najłatwiejsza wersja.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „16 a”
- 17. Jak okno końca ogłasza przepis i co strona mapy pokazuje po jego poznaniu?
  - Answer: a — osobne zdanie „Poznano przepis: grzyby z jagodami.”, a na stronie mapy dopisek „poznany”. Słaby punkt: trochę więcej kodu i testów.
  - Not chosen:
    - b — zwykłe „Odkryto: …” i strona bez zmian — nie pada słowo „przepis”, a strona dalej obiecuje coś, co gracz już ma.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „17 a”
- 18. Jak gra nazywa wędrowców przy sytości i w kronice?
  - Answer: a — „Starzec” i „Dziewczynka”. Słaby punkt: brzmi bezosobowo.
  - Not chosen:
    - b — imiona wybrane przez Mariusza — trzeba zapamiętać, kto jest kim.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „18 a”
- Rzeczy przyjęte bez wariantów: wędrowcy zaczynają najedzeni i głodnieją jak postać, a zimno na nich nie działa; cel prosi też o passę kucharza przez ten sam czas; przepis dostaje całe konto raz, za ręczne rozwiązanie, a potrawę gotuje się na mapie i w obozie; przyrząd uczy się mierzyć kucharzem i nie zmienia wyników dotychczasowych map; przed scaleniem idzie tylko krótki pomiar tej mapy.
  - Answer: Zgoda.
  - Source: doradca dnia, jako jego własna zgoda, niepotwierdzona przez Mariusza, 2026-12-29

## Context

- Zadanie czeka na `a note of the author's backlog` (decyzja doradcy dnia, 2026-12-29), bo używa jego zasad ikon i pól czynności.
- Cały dokument przyjął doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29: „Opis oznacz jako gotowy od razu”.
- Zadanie czeka na `another note of the author's backlog` (decyzja doradcy dnia, 2026-12-29), które zmienia skalę temperatur map. „Las — rozstaje” dostaje −5 °C, tyle co „Las — polana”, bo to też otwarte miejsce w lesie ze śniegiem; postać bez ciepłych rzeczy wytrzyma tam bez ognia 57 minut gry zamiast 40. Odpowiedź 10 a podawała 12 °C w starej skali; zastępuje ją −5 °C. Temperaturę −5 °C zaproponował agent; listę temperatur pozostałych map przyjął Mariusz (2026-12-29), a pomiar może ją jeszcze poprawić.
- Zależy od `a note of the author's backlog`, które jest już na `main`; opis sprawdzony wcześniej, na gałęzi `task/potrawy-kucharza`, e29fa9ab2. Potrawy zachowały numery D-1023 do D-1027.
- Szczegóły z punktów 2–8 i 12, których nie ma w pytaniach (kolejność powodów, remis sytości, liczby warunku, miejsca w grupach, odkrycia, kronika), są propozycją autora opisu wziętą z pieca, warunku „Sytość” i potraw; przyjmuje się je razem z całym dokumentem.
- Rachunek jedzenia (dane gry, bez uruchamiania gry): sytość spada o 0,6 na minutę, głód zaczyna się poniżej 30, zebranie jagody trwa 10 minut z szansą 70%, podanie 5 minut, jagoda daje 25 sytości, a zupa z 3 jagód 50 i do 54 oszczędzonej.
- Wzorem miejsca na stałym polu jest piec: `furnace` w `src/browser/sim/data/map-defs.ts` i `src/browser/sim/furnace.ts`.
- Rodzaje celu mapy liczy `solvingRequirements` w `src/browser/sim/solving.ts`; lista rzeczy, które nie wchodzą na mapę, to `keepsOut` w danych mapy.
- Potrawa ma dziś w danych jeden składnik (`dish.of`) i zwalnia tylko głód albo stygnięcie (`DishNeed`) w `src/browser/sim/data/items.ts`; każdy wariant pytania 4 dodaje nowy rodzaj skutku, a wybrany 4 a także drugi składnik.
- Według D-466 wiersz nowej mapy stoi w danych zaraz po „Zbocze III”, a przed „Las — polana”.
- `balance/craftwork.mjs`: `givenTo` daje kamień na krzesiwo każdej postaci bez energii natury, a `existsOnMap` rzuca błędem dla rzeczy, którą robi tylko mag, więc dla latarenki.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Definicja `definicja_projektu_6_loop2.md`, odcisk 32dc28f6.

- D-1006 — When does the player learn a recipe of a dish? — zapisuje to zadanie, we wpisie, który ma dziś tylko drugie zdanie:
  > The first completion of a map of the cook brings the recipe that the map's data name into the Understanding, while the two dishes known from the start come with the meeting of the cook (D-1017). Work at the camp discovers nothing.
- D-136 — How is a map solved, and what opens the next one? — całość zapisuje zadanie 18; po tym zadaniu prawdziwe jest zdanie o karmieniu ludzi, bez zwierząt. Reszta dzisiejszego wpisu zostaje. Nowy akapit z definicji:
  > A condition may also ask that those whom the character feeds on the map, people or animals, stay fed for a number of game minutes in a row that the map's data give, from what grows or is won there. That count falls to zero in a game minute after which one of them is hungry, and with every change or switch of the program that sets the streak to zero.
- D-1023 — How does one dish differ from another? — wpis istnieje i zostaje w całości; to zadanie dodaje trzecią potrawę z jej liczbami:
  > Each dish is better than the others in a context of its own and none is the best for everything. Several dishes may give the same effect from different ingredients.
- D-438, D-477, D-982 — pomiar mapy i zapas — D-982 zmienia się: dziś mapa mierzona tylko innym archetypem nie daje zapasu magowi, a rzemieślnikowi by dawała; mapa mierzona tylko kucharzem nie daje go też rzemieślnikowi. Dochodzi latarenka dla kucharza.
- D-448 — mapa jest trudniejsza od tej, która ją otwiera — zostaje; po dwóch nieudanych próbach nowa mapa może wejść jako łatwiejsza, na mocy odpowiedzi na pytanie 10, i poprawia ją zadanie 15.
- D-449 — liczby mapy nie są wymaganiem gry — zostaje.
- D-466 — miejsce mapy w danych — zasada zostaje; zdanie, które wylicza kolejność map Lasu, dostaje nową mapę.
- D-485 — liczba szczebli — zostaje; nowa mapa szczebli nie ma.
- D-187 — lista rzeczy, które nie wchodzą na mapę — zostaje.
- D-131, D-133, D-135, D-327, D-368, D-369 — zerowanie celu, paski celu, strona mapy i okno końca — zmieniają się: dochodzi nowy rodzaj celu, a na stronie mapy i w oknie końca przepis.
- D-24 — z czego składa się mapa — zmienia się: dochodzą karmieni i przepis.
- D-71 — kolejność skutków w minucie — zmienia się: sytość wędrowców spada w kroku sytości postaci.
- D-120, D-126, D-310 — kto umie czynność i jaki powód widzi — zostają.
- D-118, D-121, D-122 — odkrycia i zatrzymanie gry — D-121 zmienia się według punktu 12.
- D-249 — pętla niczego nie odkrywa — zostaje, także dla przepisu.
- D-290, D-376, D-988 — grupy, liczby i podpowiedzi — zmieniają się według punktów 3–5.
- D-479 — co rośnie od czynności — zmienia się: podanie porcji rozwija „Jedzenie” każdej postaci.
- D-1024, D-1025, D-1026 — ogień do gotowania, liczenie potraw, drzewo „Gotowanie” — zostają; nowa potrawa im podlega.
- D-1027 — wiersz działającej potrawy — zmienia się: dochodzi wiersz pod energią natury.
- D-377, D-1007 — powrót energii natury, na mapie i w obozie — zmieniają się: przyspiesza go nowa potrawa.
- D-621 — jedna para pory dnia i pogody na mapę danego rodzaju — zostaje.
- D-992 — zamknięte listy programu obozowego — zostają, poza nową potrawą, którą obejmuje „every dish”.
- D-993, D-998 — piec widoczny od wejścia i jego odkrycie — zostają; są wzorem.
- D-308 — co wiersz reguły mówi w trakcie przejścia — zmienia się według punktu 16: powód stoi przy regule, która nie może ruszyć i nie trwa. Uzasadnienie D-527 mówi, że przy trwającej regule może stać powód; to zdanie wypada.
- D-314, D-720 — krajobraz i ruch czynności — zostają; dochodzą układ, wędrowcy i ruch karmienia.
- D-27, D-271, D-601 — ikony i rysunki wybiera człowiek — zostają.
- D-206 — starsze zapisy — zostaje.

## Settlements to record

Candidates: 10 shown, 10 accepted — 2026-12-29

Wiersz 1 i „karmić może każda postać” w wierszu 2 to wybory Mariusza. Resztę przyjął doradca dnia za Mariusza, niepotwierdzone przez Mariusza.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Gdy ktoś z karmionych zgłodnieje, licznik celu spada do zera, a przejście trwa dalej; karmiony nie traci zdrowia ani nie odchodzi. | sentence of D-136 | pytanie 1 | koniec przejścia albo śmierć karmionego |
| 2 | Karmić może każda postać, a każda podana porcja rozwija „Jedzenie”. | sentence of D-479 | pytania 2 i 9 | karmienie tylko dla kucharza i rozwijanie „Gotowania” |
| 3 | Karmieni stoją na jednym stałym polu mapy, widocznym od wejścia, i karmi się ich na tym polu. | decision | pytanie 7 | losowe pole, które trzeba najpierw odkryć |
| 4 | „Nakarm” podaje jedną porcję najbardziej głodnemu, a potrawa działa na karmionego jak na postać. | decision | pytanie 8 | wskazywanie osoby albo jedna porcja dla wszystkich |
| 5 | Na mapę, która prosi o karmienie, nie wchodzi ze skrzynki żadne jedzenie. | decision | pytanie 6 | oznaczanie porcji z mapy i z domu |
| 6 | Przepis, który daje mapa, widać na jej stronie, zanim gracz ją rozwiąże. | sentence of D-1006 | pytanie 11 | nagroda dopiero w oknie końca |
| 7 | Potrawa, która przyspiesza powrót energii natury, działa w obozie tak samo jak na mapie. | sentence wpisu „How does one dish differ from another?” | pytanie 13 | sama sytość w obozie, jak przy wywarze |
| 8 | Pierwsza minuta na mapie z karmionymi odsłania „Idź — wędrowcy”, „Nakarm” i „Sytość wędrowców”, niezależnie od postaci. | sentence of D-121 | „To do” 12 | odsłanianie po dojściu do wędrowców |
| 9 | Mapa mierzona tylko kucharzem nie daje zapasu mapom mierzonym innym archetypem. | sentence of D-982 | „To do” 15 | zapas rzemieślnika z mapy kucharza, więc inne wyniki starych map |
| 10 | Trwająca reguła nie pokazuje powodu, dla którego nie mogłaby ruszyć. | sentence of D-308 | uwaga z PR 294; doradca dnia za Mariusza, niepotwierdzone, 2026-12-29 | powód ukryty tylko przy gotowaniu albo zmiana oceny reguł |

## Out of scope

- Tusze i mięso (zadanie 6), druga mapa kucharza (zadanie 18), pozostałe mapy i potrawy (zadanie 7), kuchnia (odłożona, lista pomysłów).
- Szczeble tej mapy.
- Pełny pomiar wszystkich map i ostateczne liczby (zadanie 15).
