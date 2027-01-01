---
title: "„Zbocze — chata” i „Pustkowie — rozbity wóz”: dwie ostatnie mapy kucharza, pemikan i polewka ziołowa"
status: draft
created: 2026-12-31
updated: 2027-01-01
tags: [zadanie]
related: notes of the author's backlog
---

# „Zbocze — chata” i „Pustkowie — rozbity wóz”: dwie ostatnie mapy kucharza, pemikan i polewka ziołowa

Status: ready for cycle
Project relation: plan item: plan_projektu_6_loop2.md — kolejne-mapy-kucharza
Defect introduced by: none

## Description

### Need

- Cel zadania w planie: „Dochodzą dwie ostatnie mapy kucharza; w katalogu map stoją razem 4, które różnią się tym, kogo się na nich karmi i skąd bierze się jedzenie, a gracz, który je rozwiązał, ma komplet 6 potraw, z których żadna nie jest najlepsza na wszystko.”
- Kucharz ma „Las — rozstaje” (wdrożona) i „Las — wykrot” (opisana w `mapa_z_miesem_loop2.md`) oraz cztery potrawy: zupę jagodową, wywar z mchu, grzyby z jagodami i gulasz. Z map przyjętych przez Mariusza brakuje mieszkańców chaty na zboczu i wędrowców na pustkowiu, a z potraw tej na zdrowie i tej, która syci na długo.

### To do

Liczby są wartościami początkowymi w danych gry; trudność ustala pomiar przy wdrożeniu, a ostateczne liczby zadanie 15 planu.

**Pierwszy krok, przed mapami: rysunki tła karmionych.** Każda grupa karmionych ma w danych własne rysunki tła, każdy ze stanami, jeśli je ma. Pień należy tak do wędrowców, chata z oknem do mieszkańców, a wóz do handlarzy; rysie nie mają żadnego. Scena, strona rysunków, wczytywanie obrazków i cień czytają tę jedną listę, a żadne z tych miejsc nie sprawdza samo, czyj jest pień. „Las — rozstaje” i „Las — wykrot” wyglądają po tym kroku tak samo jak przed nim.

1. **Mapa „Zbocze — chata”**. Region „Zbocze”, rodzaj miejsca `slope`, własny układ krajobrazu z istniejących rysunków. 5 na 5 pól, −12 °C, 8 minut na przejście na sąsiednie pole, wejście losowane, noc, lekki śnieg. Otwiera ją „Las — rozstaje”. Nikt nie napada, szczebli nie ma.
   - Zasoby: patyki (gęstość 0,6, po 8 na polu, odnowienie 40 minut), jagody (0,2, 4, 90), grzyby (0,6, 8, 40), zioła (0,3, 5, 60).
   - Ze skrzynki nie wchodzi żadne jedzenie, tusza ani mięso, jak na dotychczasowe mapy z karmieniem.
   - Cel: 120 minut passy postaci i 120 minut z rzędu, przez które nikt z mieszkańców nie jest głodny. Zdania mapy:
     - warunek: „120 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 120 minut z rzędu, przez które żaden mieszkaniec chaty nie jest głodny”;
     - cel: „Dwie godziny bez jednej zmiany programu i z mieszkańcami chaty najedzonymi przez dwie godziny z rzędu. Jest ich troje, a jagód rośnie tu mało.”;
     - po rozwiązaniu: „Zbocze — chata rozwiązana”.
2. **Mapa „Pustkowie — rozbity wóz”**. Region „Pustkowie”, rodzaj miejsca `wasteland`, własny układ krajobrazu z istniejących rysunków. 5 na 5 pól, −15 °C, 5 minut na przejście, wejście losowane, świt, bezchmurnie. Otwiera ją „Zbocze — chata”. Nikt nie napada, szczebli nie ma.
   - Zasoby: tylko jagody (0,3, 6, 60). Patyków nie ma, więc opał przynosi się z domu.
   - **Ze skrzynki wchodzą gotowe potrawy**, wszystkie sześć. Każde inne jedzenie, tusza i mięso nie wchodzą.
   - Cel: 360 minut passy postaci i 360 minut z rzędu, przez które nikt z handlarzy nie jest głodny. Zdania mapy:
     - warunek: „360 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 360 minut z rzędu, przez które żaden handlarz nie jest głodny”;
     - cel: „Sześć godzin bez jednej zmiany programu i z handlarzami najedzonymi przez sześć godzin z rzędu. Prawie nic tu nie rośnie, więc potrawy i opał przynieś z domu.”;
     - po rozwiązaniu: „Pustkowie — rozbity wóz rozwiązany”.
3. **Mieszkańcy chaty**: dziadek, matka i córka, troje. Stoją przed chatą. Każde ma rysunek „najedzone” i „głodne”. Chata jest rysunkiem za nimi, z dwoma stanami okna: świeci się, a gaśnie, gdy ktokolwiek z nich jest głodny. Pnia tu nie ma. Wzorem są obrazki `chata-…`, `dziadek-…`, `matka-…` i `corka-…` w `the drawings folder of the mockups in the author's private notes`, a całość pokazuje `a file of the author's private notes`.
4. **Handlarze**: dwaj mężczyźni w kapturach, jeden stoi, drugi siedzi na skrzynce, przy rozbitym wozie. Każdy ma rysunek „najedzony” i „głodny”; wóz ma jeden.
   - Wóz od razu czyta się jako wóz, który się rozpadł, także w układzie na telefon: przechylona skrzynia z desek, resztka podartej plandeki na obręczach, duże koło ze szprychami, drugie koło leży obok, złamany dyszel, skrzynka i tobołek. Sań nie ma. Wzorem są `woz-z-plandeka.png`, `handlarz-stojacy-…` i `handlarz-siedzacy-…` w `the drawings folder of the mockups in the author's private notes`.
   - Układ krajobrazu zostawia dla wozu wolną prawą stronę obrazu.
5. **Karmienie działa jak na „Las — rozstaje”**: jedno stałe pole, środkowe, widoczne od wejścia; każdy ma własną sytość, od 100, i jest głodny poniżej 30; „Nakarm” idzie do najbardziej głodnego, a przy równej sytości kolejno do dziadka, matki i córki oraz do handlarza stojącego i siedzącego; głód zeruje tylko licznik celu, a zimno na karmionych nie działa. Ludzie na obu mapach jedzą to, co wędrowcy, czyli bez surowego mięsa.
   - W programie są „podopieczni”, a napisy mapy mówią „mieszkańcy” i „handlarze”, jak „Do nakarmienia: 3 mieszkańców”.
   - Chatę, wóz i ludzi widać, tak jak wędrowców, tylko gdy kucharz stoi na ich polu.
6. **Na polu karmionych na tych dwóch mapach nie rośnie nic do jedzenia ani zioła**, bo stoją one na obrazie tam, gdzie karmieni. Patyki rosnąć mogą. Rzecz, którą los tam położy, przepada, tak jak dziś na polu zbyt bliskim pieca. Losowanie pól „Las — rozstaje”, „Las — wykrot” i wszystkich pozostałych map się nie zmienia.
7. **Przepisy**. Pierwsze ręczne rozwiązanie „Zbocze — chata” daje przepis na pemikan, a „Pustkowie — rozbity wóz” na polewkę ziołową, tak samo jak na dotychczasowych mapach kucharza.
8. **Potrawa „pemikan”**. Z 2 sztuk mięsa i 3 jagód; 80 sytości, je się ją 5 minut. Przez 480 minut gry sytość spada o 75% wolniej. To skutek zupy z innymi liczbami, więc działa też w obozie. Pod sytością stoi „pemikan {n} min”.
9. **Potrawa „polewka ziołowa”**. Z 2 ziół i 1 grzyba; 30 sytości, je się ją 5 minut. Przez 240 minut gry zdrowie wraca pięć razy szybciej niż samo z siebie, czyli o 0,2 na minutę więcej: 0,25 zamiast 0,05.
   - Gałąź „Szybkie gojenie” dodaje swoje osobno: polewka mnoży samą podstawę.
   - Zdrowie wraca tak jak dziś tylko wtedy, gdy postać nie jest wychłodzona ani zagłodzona. W walce nie wraca, a minuty potrawy stoją.
   - Pod zdrowiem stoi „polewka {n} min”, a objaśnienie zdrowia zostawia dzisiejszą liczbę powrotu i dodaje zdanie: „Polewka ziołowa działa jeszcze przez {n} min i dodaje do tego powrotu 0,2 na minutę.”
   - W obozie daje samą sytość, bo tam nie ma zdrowia.
10. **Obie potrawy** gotuje kucharz zwykłym „Ugotuj” i „Ugotuj w garnku”, na mapie i w obozie. Działa tylko ostatnio zjedzona. Wchodzą na mapy, które wymagają potrawy, a nie wchodzą na „Las — rozstaje”, „Las — wykrot” i „Zbocze — chata”.
11. **Ikony**, według skilla `loop2-scene-art`: polewka jako miska z ziołem (A), pemikan jako kostka mięsa w płótnie (A), mieszkańcy na rysunku mapy jako chata pod śniegiem, handlarze z obecną ikoną wędrowców. Ikona chaty stoi tylko na rysunku mapy, a „Idź — podopieczni” ma jedną ikonę na wszystkich mapach. Wzorem są obrazki 16 × 16 `ikona-….png` w `the drawings folder of the mockups in the author's private notes`.
12. **Przyrząd do pomiaru balansu.** Obie mapy mierzy kucharz i dla każdej powstaje program wzorcowy. Program na chatę gotuje zupę i grzyby z jagodami; program na pustkowie przynosi pemikan. Wyniki dotychczasowych map się nie zmieniają. Skill `loop2-balance` wymienia obie mapy.
13. **Zapis gry.** Zmiana, której zapis potrzebuje, wchodzi do pierwszej wolnej wersji. Nowe decyzje biorą numery od D-1350 do D-1369.

### Acceptance criteria

- Krótki pomiar obu map (skill `loop2-balance`, „The short check of a new or changed map”) mówi, że da się je rozwiązać. Gdy mówi „no”, obowiązuje kolejność z tej sekcji skilla: powtórka na 500 ziarnach, potem najmniejsza zmiana liczb mapy, a gdy to nie wystarcza, pytanie do człowieka. Na chacie pierwszą zmianą jest więcej jagód.
- Gdy mapa nie jest trudniejsza niż ta, która ją otwiera, wykonawca próbuje najwyżej dwa razy na mapę, za każdym razem zmieniając jedną liczbę zasobu, a nie temperaturę, czas z celu ani sytość z potraw. Zostaje wersja o najmniejszym udziale wygranych, którą da się rozwiązać, a wynik stoi w opisie prośby o scalenie.
- Na „Pustkowie — rozbity wóz” da się wnieść każdą z sześciu potraw, a świeżej ani suszonej jagody, grzyba, mięsa i tuszy nie.
- W żadnym losowaniu na polu karmionych dwóch nowych map nie leży jagoda, grzyb ani zioło, a pola wszystkich starych map wychodzą z tych samych ziaren takie same jak przed zmianą.
- Potrawa zjedzona po polewce kończy jej działanie, a po pemikanie jego.

### Questions to settle

Doradca dnia odpowiedział 2026-12-31 na pytania 10 i 11, za Mariusza, niepotwierdzone przez niego. Na 1–9 odpowiedział Mariusz przez doradcę dnia.

- 1. Na czym polega mapa z chatą na zboczu?
  - Answer: a — trzy osoby przez 2 godziny, mało jagód, dużo grzybów, więc trzeba gotować dwie potrawy. Słaby punkt: duży skok trudności po pierwszej mapie; 2 godziny brzmią łatwiej niż 4.
  - Not chosen:
    - b — trzy osoby przez 4 godziny, w próbach prawie nie do przejścia.
    - c — dwie osoby przez 3 godziny, prawie powtórka pierwszej mapy.
  - Source: Mariusz przez doradcę dnia, 2026-12-31, „spoko, a”
- 2. Na czym polega mapa z wędrowcami na pustkowiu?
  - Answer: a — wolno wnieść gotowe potrawy, dwie osoby przez 6 godzin. Słaby punkt: wyjątek od zasady D-1092, a bez nosidła brakuje miejsca na opał.
  - Not chosen:
    - b — zakaz zostaje i gotuje się z jagód na miejscu, w próbach nie do przejścia.
    - c — jak a, przez 4 godziny, nowa potrawa mniej się liczy.
  - Source: Mariusz przez doradcę dnia, 2026-12-31, „a”
- 3. W jakiej kolejności otwierają się mapy i która daje który przepis?
  - Answer: a — rozstaje → chata (pemikan) → pustkowie (polewka). Słaby punkt: przed pustkowiem trzeba zdobyć mięso na innej mapie.
  - Not chosen:
    - b — chata daje polewkę, a pustkowie pemikan, czyli dopiero po mapie, na której jest potrzebny.
  - Source: Mariusz przez doradcę dnia, 2026-12-31, „weźmy na razie a”
- 4. Jaka jest potrawa, która syci na długo?
  - Answer: a — „pemikan”, w miejsce przyjętej „pieczeni z niedźwiedzia”, bo ruszt odłożono, a mięso jest jedno. Słaby punkt: słowo mało znane, a potrawa mocna.
  - Not chosen:
    - b — nazwa „mięso w jagodach”.
    - c — głód tylko dwa razy wolniej.
  - Source: Mariusz przez doradcę dnia, 2026-12-31, „a”
- 5. Co daje polewka ziołowa?
  - Answer: a — zdrowie wraca pięć razy szybciej poza walką. Słaby punkt: na mapach bez napaści mało przydatna.
  - Not chosen:
    - b — wolniejsze wychładzanie, czyli powtórka wywaru z mchu.
  - Source: Mariusz przez doradcę dnia, 2026-12-31, „a”
- 6. Kto mieszka w chacie i jak wygląda?
  - Answer: a — dziadek, matka i córka stoją przed chatą, okno gaśnie z głodu. Słaby punkt: nowy, duży rysunek.
  - Not chosen:
    - b — dziadek i babcia na pniu, wnuczka stoi; bardzo podobni do wędrowców.
  - Source: Mariusz przez doradcę dnia, 2026-12-31, „a”
- 7. Kogo karmi się na pustkowiu?
  - Answer: dwaj w kapturach z wariantu b, bez sań, przy rozbitym wozie narysowanym od nowa, w wersji z podartą plandeką. Nazywają się „handlarze” (doradca dnia za Mariusza, niepotwierdzone). Słaby punkt: wóz ma dużo drobnych szczegółów.
  - Not chosen:
    - a — on i ona przy przewróconym wózku — wózek wygląda jak taczka.
    - b — ci sami dwaj przy saniach — sanie stoją na ziemi bez śniegu.
    - wóz w wersji A, przechylona skrzynia bez plandeki — na telefonie głównie brązowa bryła z kołem.
    - wóz w wersji C, pęknięty na pół — koło zachodzi na siedzącego handlarza.
  - Source: Mariusz przez doradcę dnia, 2026-12-31, „a może tych dwóch ziomków z b przy wózku z a (tylko ten wózek wygląda bardziej jak jakaś dziwaczna taczka niż rozpadnięty wózek”; wersja wozu: „b”
- 8. Jaka pora dnia i pogoda?
  - Answer: a — chata w nocy przy lekkim śniegu, pustkowie o bezchmurnym świcie. Słaby punkt: w nocy słabiej widać twarze.
  - Not chosen:
    - b — zmierzch bezchmurny i zmierzch pochmurny — mapy podobne do siebie; zmiana tania.
  - Source: Mariusz przez doradcę dnia, 2026-12-31, „a”
- 9. Nazwy map i ikony?
  - Answer: a — „Zbocze — chata”, „Pustkowie — rozbity wóz”, miska z ziołem, kostka w płótnie, chata pod śniegiem, obecna ikona wędrowców. Słaby punkt: kolejna miska wśród potraw.
  - Not chosen:
    - b — „Pustkowie — trakt”, kubek z ziołem, sakiewka — sakiewka nie pokazuje jedzenia; zmiana tania.
  - Source: Mariusz przez doradcę dnia, 2026-12-31, „a”
- 10. Co, gdy pomiar pokaże, że mapa nie jest trudniejsza od tej, która ją otwiera?
  - Answer: a — najwyżej dwie próby na mapę, każda zmienia jedną liczbę. Słaby punkt: mapa może wejść za łatwa i czekać na pomiar na końcu projektu.
  - Not chosen:
    - b — strojenie do skutku przed scaleniem — scalenie może długo stać; zmiana tania.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-31, „10 a”
- 11. Czy karmienie, przepisy i potrawy w obozie działają jak dotąd?
  - Answer: Tak, według punktów 5, 7, 8, 9 i 12; w obozie pemikan spowalnia głód jak zupa, a polewka daje samą sytość.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-31, „11 w nowym brzmieniu — zgoda”

## Context

- Rusza po scaleniu zadań `tusze_i_mieso_loop2.md`, `przeglad_porzadku_po_tuszach_loop2.md` z jego naprawami i `mapa_z_miesem_loop2.md`, a także po przeglądzie porządku, który tamten założy po następnym etapie, jeśli wskaże to zadanie. Mięsa, „Opraw”, gulaszu, słowa „podopieczni” i danych o tym, co kto je, w `main` jeszcze nie ma.
- Rusza też po scaleniu `zadanie_loop2_porzadek_po_mapie_z_miesem.md`. Po nim rodzaj skutku potrawy bez wpisu na karcie wiedzy, w wierszu działającej potrawy albo w objaśnieniach to błąd typów, więc przyspieszenie powrotu zdrowia z polewki dostaje wpis w każdym z tych miejsc.
- Miejsca pierwszego kroku na `main` 3e171456c: `SCENE_FED.log` w `src/browser/sim/data/scene.ts:317-321`, `fedOf` w `src/browser/view/scene-picture.ts:268-280`, `fedGroup` w `src/browser/drawings/drawings-list.ts:648-651`, `src/browser/view/scene-pictures.ts:43`, `src/browser/view/stage-light.ts:61`. Powtórzenie jest wypisane w tabeli „Znane powtórzenia” w `ramy_mechanik_loop2.md`; jego wiersz znika razem z tym krokiem.
- Przegląd po tuszach przenosi zasadę, kiedy mapa daje przepis, do własnego pliku, a zadanie z tuszami każe liczyć listę rzeczy niewnoszonych na mapę z karmieniem z danych rzeczy. Oba nowe przepisy i wyjątek dla „Pustkowie — rozbity wóz” wchodzą więc tam, a nie do ręcznych list.
- Kod i decyzje sprawdzone 2026-12-31 na `main` 41339c38b, z nowymi mapami maga.
- Cztery mapy kucharza: jagody zbierane na miejscu dla dwojga wędrowców (rozstaje), mięso dla rysiów (wykrot), głównie grzyby dla trojga mieszkańców (chata), potrawy z domu dla dwojga handlarzy (pustkowie).
- Sześć potraw i ich skutki: głód wolniej (zupa), zimno wolniej (wywar), energia natury (grzyby z jagodami), „Uderz” (gulasz), głód dużo wolniej i na długo (pemikan), zdrowie (polewka). Pemikan jest mocniejszy od zupy, ale wymaga mięsa i zajmuje przez 8 godzin miejsce jedynej działającej potrawy.
- Pięć pytań z `ramy_mechanik_loop2.md`:
  1. Rodzaj: dwie mapy z celem, dwa przepisy i dwa działania na czas; wszystkie istnieją.
  2. W danych: mapy, karmieni, obie potrawy. W kodzie: powrót zdrowia przyspieszany potrawą, pole karmionych bez jedzenia i chata ze stanem okna.
  3. Nowa reguła: „Działanie potrawy” przy polewce mówi, kiedy zjeść następną po walce; na chacie program pilnuje zapasu dwóch potraw.
  4. Uczą ich te mapy: chata gotowania dwóch potraw, pustkowie pakowania plecaka. Polewki żadna z czterech map nie wymaga; przydaje się tam, gdzie ktoś napada.
  5. Niczego nie zastępują.
- Nowy skutek polewki: samo wracanie zdrowia i jego przyspieszanie są już w grze (gałąź „Szybkie gojenie”), a nowe jest to, że daje je potrawa. Od okładu z tych samych 2 ziół różni się tym, że okład leczy 40 od razu, a polewka do 48 punktów więcej w 4 godziny (razem 60 zamiast 12).
- Próby na kopii gry, prostymi programami, 40–60 przejść na wariant (`.runs\refine\kolejne-mapy-kucharza\`, skrypty `t1.mjs`–`t10.mjs`). To orientacja, nie pomiar, i nie uwzględnia pola karmionych bez jedzenia:
  - chata z liczbami z punktu 1: zupa i grzyby z jagodami 25%, sama zupa 5% albo mniej; „Las — rozstaje” w tych samych warunkach 90%. Przy jagodach 0,5, 6, 50 sama zupa wygrywała 75%, więc jagody są pierwszą liczbą do zmiany, gdy chata wyjdzie za trudna;
  - trzy osoby przez 180 i 240 minut: 0–8%;
  - pustkowie z liczbami z punktu 2 i nosidłem: 3 porcje pemikanu 95%, 6 zup 0%. Bez nosidła 0% w każdym wariancie, bo miejsca starcza na 11 patyków.
- Wejście na „Pustkowie — rozbity wóz” w praktyce wymaga nosidła od rzemieślnika. Mariusz wie o tym od doradcy dnia; liczby sprawdza pomiar przy wdrożeniu.
- Makiety w vaulcie, w `a place in the author's private notes`: `wybrane.png` (obie mapy, najedzeni i głodni), `chata-pola.png`, `pustkowie-woz.png` (trzy wersje wozu i wielkość na telefonie; wybrana B), `ikony-do-wyboru.png` (wybrane A i chata), a w `rysunki\` każdy wybrany rysunek osobno, piksel w piksel.
- Miejsca w kodzie: karmieni w `src/browser/sim/data/fed-people.ts` i `SCENE_FED` w `src/browser/sim/data/scene.ts`, którego komentarz mówi dziś, że mapa z karmionymi nie ma ziół ani grzybów; losowanie pól w `src/browser/sim/layout.ts`, gdzie los pada także na pole, na którym rzecz leżeć nie może; powrót zdrowia w `bodyMinute` w `src/browser/sim/body.ts`; skutek potrawy (`slows`, `hastens`) w `src/browser/sim/data/items.ts`.
- Szczegóły, których nie ma w pytaniach (gęstości zasobów, numer pola, brzmienie wierszy, stosunek polewki do „Szybkiego gojenia”), są propozycją autora opisu; przyjmuje się je razem z całym dokumentem.

## Questions carried to cycle

- Pierwszy krok cyklu, zanim powstanie kod: czy to, co z tusz, przeglądu po nich i mapy z mięsem weszło na `main`, zmienia coś w tym opisie? Porównać numery decyzji, wersję zapisu, zajęte pary pory dnia i pogody oraz miejsca w kodzie z „Context”. Rozjazd, który zmienia zachowanie gry, wraca do człowieka.
- Czy przyrząd do pomiaru daje kucharzowi pemikan na „Pustkowie — rozbity wóz”: czy zapas z map stojących w danych przed nią zawiera mięso, i nosidło? Jeśli nie, cykl rozszerza zasadę zapasu tylko o to.

## Human actions

none

## Decisions in play

Definicja `definicja_projektu_6_loop2.md`, odcisk 32dc28f6.

- D-1092 — May food from the chest go into a map that asks for feeding? — zmienia się: „Pustkowie — rozbity wóz” wpuszcza potrawy, a inne mapy z karmieniem nadal nic.
- D-187 — lista rzeczy, których nie wolno wnieść — zostaje. D-1290 — potrawy na mapach, które ich wymagają — zostaje; nowe potrawy tam wchodzą. D-1291 — zostaje; żadna z tych map o potrawę w warunku nie prosi.
- D-136 — jak rozwiązuje się mapę — zmienia się: w brzmieniu z zadania 18 karmi się „from what grows or is won there”, a dochodzą potrawy przyniesione z domu tam, gdzie mapa je wpuszcza.
- D-1090 — gdzie stoją karmieni i czego potrzebują — zmienia się: na nowych mapach na ich polu nie rośnie nic do jedzenia ani zioło. D-22 — kolejność losowania — zostaje.
- D-1091, D-1093, D-1095 — kogo karmi „Nakarm” i nazwy czynności — zostają w brzmieniu, które da im zadanie z mapą z mięsem („podopieczni”).
- D-1094 — strona mapy — zasada zostaje; dochodzą mieszkańcy i handlarze.
- D-1097 — How does the scene show those fed on a map? — zmienia się: z karmionymi może stać rzecz, a jej rysunek zależy od tego, czy ktoś jest głodny.
- D-1023 — How does one dish differ from another? — zmienia się: dochodzą pemikan i polewka z liczbami; „none is the best for everything” zostaje.
- D-1006 — kiedy gracz poznaje przepis — zasada zostaje; dochodzą dwa przepisy.
- D-1027 — wiersz działającej potrawy — zmienia się: „pemikan” pod sytością, „polewka” pod zdrowiem i zdanie w objaśnieniu. D-1028 — zostaje.
- D-387 — powrót zdrowia i spadek sytości — zmienia się: powrót zdrowia przyspiesza też działająca potrawa.
- D-448 — mapa trudniejsza od tej, która ją otwiera — zostaje. D-438, D-477, D-982, D-1098 — pomiar i zapas kucharza — zostają, z zastrzeżeniem drugiego pytania dla cyklu.
- D-1292 — jak przyrząd gotuje potrawę do zapasu — zostaje; pemikan powstaje z mięsa i jagód z wcześniejszych map.
- D-449, D-485 — liczby i szczeble — zostają.
- D-466 — miejsce w danych — zasada zostaje: „Zbocze — chata” stoi zaraz po „Las — rozstaje”, a „Pustkowie — rozbity wóz” zaraz po niej; lista w tej decyzji dostaje zdanie o obu.
- D-621 — jedna para pory dnia i pogody na rodzaj miejsca — zostaje; obie pary są wolne, licząc też nowe mapy maga.
- D-314, D-622, D-620, D-1300 — krajobraz, światło i gwiazdy — zostają. D-1029 — temperatura — zostaje: inne mapy Zbocza bez grani i przełęczy mają od −10 do −14 °C, a Pustkowia od −13 do −22 °C.
- D-27, D-271, D-415, D-1060 — ikony i rysunki — zostają.

## Settlements to record

Candidates: 7 shown, 7 accepted — 2026-12-31

Wiersze 1–6 powtarzają wybory Mariusza; wiersz 7 i dokument w całości przyjął doradca dnia za Mariusza, niepotwierdzone przez niego.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Chata: troje mieszkańców przez 120 minut, a jagód jest tak mało, że potrzebne są dwie potrawy. | decision | pytanie 1 | 240 minut jak na pierwszej mapie |
| 2 | Na „Pustkowie — rozbity wóz” wchodzą gotowe potrawy ze skrzynki, a żadne inne jedzenie. | sentence of D-1092 i D-136 | pytanie 2 | pełny zakaz |
| 3 | „Las — rozstaje” otwiera chatę, a chata pustkowie; chata daje pemikan, pustkowie polewkę. | decision; sentence of D-1006 | pytanie 3 | otwieranie przez mapy Zbocza i Pustkowia |
| 4 | Pemikan: 2 mięsa i 3 jagody, 80 sytości, sytość spada o 75% wolniej przez 480 minut, także w obozie. | sentence of D-1023 | pytania 4 i 11 | „pieczeń z niedźwiedzia” |
| 5 | Polewka: 2 zioła i 1 grzyb, 30 sytości, zdrowie wraca pięć razy szybciej przez 240 minut; w obozie sama sytość. | sentence of D-1023 i D-387 | pytania 5 i 11 | leczenie od razu, jak okład |
| 6 | Okno chaty gaśnie, gdy ktokolwiek z mieszkańców jest głodny. | sentence of D-1097 | pytanie 6 | chata bez stanów |
| 7 | Na polu karmionych nowych map nie rośnie nic do jedzenia ani zioło; stare mapy się nie zmieniają. | sentence of D-1090 | pytania 1 i 11 | mapa bez grzybów i ziół albo przesuwanie rysunków |

## Out of scope

- Ruszt i pieczone mięso.
- Szczeble obu map i napaści na nich.
- Działanie zimna na karmionych.
- Pełny pomiar wszystkich map i ostateczne liczby (zadanie 15), w tym to, czy pemikan nie jest za mocny na „Las — młodnik”, „Zbocze — hala” i w obozie.
