---
title: "loop2: przeciwnik zapowiada ruch, a program na niego odpowiada"
status: draft
created: 2026-12-29
updated: 2026-12-29
tags: [zadanie]
related: "a private note"
---

# Przeciwnik zapowiada ruch, a program na niego odpowiada

> Tuż przed wdrożeniem sprawdź ten opis z kodem po porządkach: po usunięciu kółek zależności (a private note) i po zmianie, po której nowej czynności nie da się dodać do gry do połowy (a private note). Opis powstał na `main` e78eadf3c.

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Dziś niedźwiedź i lis mają jedną regułę, „uderz”, a wilk poza tym odskakuje przy małym zdrowiu, więc program nie ma na co reagować i o walce decydują zdrowie i siła ciosu.
- Odczuwa to gracz, który pisze program do walki i ma na nią mały wpływ.
- Bez zmiany nowe umiejętności i rzeczy do walki dalej zmieniają tylko liczby.

### To do

1. Każda tura walki ma trzy kroki: zwierzę zapowiada ruch, postać robi swoje, zwierzę wykonuje zapowiedziany ruch. Tak samo jest, gdy postać została napadnięta. Zwierzę pokonane czynnością postaci nie wykonuje ruchu.
2. Zwierzę powtarza w kółko stały ciąg ruchów z danych gry, bez losowania i bez warunków, od pierwszego ruchu w każdej walce. Liczby startowe:

   | Zwierzę | Zdrowie | Ciąg ruchów |
   |---|---|---|
   | wilk | 36 | ugryzienie 6 (zwykły cios) → skok 16 (mocny cios) → krąży (osłona) |
   | niedźwiedź | 90 | cios łapą 9 (zwykły cios) → cios łapą 9 (zwykły cios) → przygniecenie 30 (mocny cios) |
   | lis | 48 | ukąszenie 9 (zwykły cios) → uskakuje (osłona) |

3. „Odskocz” sprawia, że mocny cios w tej turze chybia w całości: nie rani i niczego nie zużywa: ani tarczy, ani napierśnika, ani Otuliny z „Drugą skórą”, ani osłabienia z „płomyka” na broni. Zwykłego ciosu nie zmniejsza. Wprawę daje tylko odskok, po którym mocny cios chybił.
4. W zwierzę w osłonie nie trafiają „Uderz”, „Rzuć” i „Iskra”: nie ranią, nie dają wprawy i nie uruchamiają mocy zaklętej broni. „Uderz” nie zużywa wtedy broni. Rzucona broń przepada jak zawsze, a „Iskra” zabiera energię.
5. „Kopnij” w zwierzę w osłonie rani je jak zwykle i przewraca: zwierzę traci następną turę. W innej chwili „Kopnij” tylko rani.
6. „Traci tury” to jeden skutek, niezależnie od źródła: przewrócenie, „Zawierucha” (2 tury), „Szron” (1 tura) i szron z broni (1 tura). Liczy się od następnej tury, więc ruch już zapowiedziany dochodzi do skutku. Zwierzę, które traci turę, niczego nie zapowiada, a potem wraca do ruchu, który wypadłby w tej turze: stracona tura odkłada ruch, a go nie kasuje. Póki skutek trwa, „Zawieruchy” i „Szronu” nie da się rzucić, a szron z broni czeka.
7. „Żar”, „Szron” i „Zawierucha” działają także na zwierzę w osłonie. Ogień z „Żaru” zabiera zdrowie tuż przed ruchem zwierzęcia, jak dziś: pierwszy raz w turze rzucenia, także w turze, którą zwierzę traci. Tak samo ogień z broni.
8. „Rzuć” zadaje dwa razy tyle, co rzucona broń, zamiast trzech.
9. Ochrona tarczy i napierśnika to jedna suma odejmowana od ciosu. Tarcza sama może zatrzymać cały cios, a napierśnik nie zdejmuje go do zera, jak dziś.
10. Gałęzie umiejętności:
    - „Parowanie”, „Kop w łapę” i „Zwinny odskok” znikają, a z nimi czynność „Kopnij w łapę” i jej ikona, także rysunek z zadania a private note, jeśli weszło ono wcześniej;
    - „Podcięcie” ma jedną rangę za 3 punkty: kopnięte w osłonie zwierzę traci dwie tury zamiast jednej;
    - „Kontra” rani tylko wtedy, gdy odskok uniknął mocnego ciosu, dalej bez tarczy w ręce, i otwiera się od poziomu 1 zamiast 4;
    - „Dłuższy szron” daje jedną straconą turę więcej za rangę;
    - „Kruchy lód” wzmacnia „Iskrę” w zwierzę, które traci tury, niezależnie od powodu;
    - „Rozbłysk”: „Iskra” trafia także w zwierzę w osłonie, a pierwszeństwo w turze znika.
11. Warunek „Przeciwnik szykuje” z wyborem „zwykły cios”, „mocny cios” albo „osłonę” jest w programie. Jest spełniony, gdy zwierzę zapowiedziało w tej turze ruch tego rodzaju. Poza walką i w turze, którą zwierzę traci, nie jest spełniony żaden z trzech. Nowy warunek zaczyna od „zwykły cios”, pierwszego na liście.
12. Warunek odkrywa pierwsza napaść dowolnego zwierzęcia, razem z „Uderz”, „Kopnij” i „Odskocz”.
13. Zapowiedź widać na scenie po pozie zwierzęcia, z klatek, które gra już ma (wybór w *Context*), i po małym znaku nad jego głową, jednym na rodzaj ruchu: wykrzyknik, dwa wykrzykniki albo tarcza. Ten sam znak, własny i kolorowy, w pikselach, stoi przy warunku w regule. Znak stoi przez całą turę, aż do wykonania ruchu. Przy ograniczonych animacjach stoi nieruchomo nad obrazami czynności, bez osobnego obrazu zapowiedzi. Stracone tury mają jeden znak, dzisiejsze gwiazdki ogłuszenia, niezależnie od źródła. Widoczna zmiana: po „Szronie” nie ma już na zwierzęciu osobnego znaku lodu, a w kronice zdań o szronie. Oba znaki nie zasłaniają się.
14. Przy napaści, zanim zaczną się tury, kronika podaje cały ciąg ruchów zwierzęcia z rodzajem każdego, a scena pokazuje pierwszą zapowiedź, także w pauzie po pierwszej napaści. Potem kronika podaje w każdej turze zapowiedź przed czynnością postaci, np. „Wilk szykuje się do skoku”, a po niej, czy cios trafił, chybił albo odbił się od osłony, i czy zwierzę się przewróciło. Każdy ruch ma w danych własne słowa, więc „cios łapą” nie czyta się „gryzie”. Turę straconą z dowolnego powodu opisuje jedno zdanie: „{zwierzę} traci turę”.
15. Tura trwa na ekranie 1,5 sekundy przy tempie 1×, a przy szybszym tyle razy krócej, ile razy szybsze jest tempo. Zegar gry na ekranie zwalnia, gdy tury potrzebują więcej czasu niż 5 minut gry. Gdy potrzebują mniej, idzie zwykłym tempem, a po ostatniej turze stoi jej ostatni obraz. Po zmianie programu w walce scena wraca do pierwszej zmienionej tury i pokazuje dalsze w pełnej długości. Po wczytaniu gry wchodzi w turę odpowiadającą minionej części walki. Turę zbyt krótką, by ją zobaczyć, scena dalej pomija. Walka dalej kosztuje 5 minut gry, a jej tury są znane od napaści.
16. Zapis starszej gry jest przenoszony: „Kopnij w łapę” w programach zamienia się w „Kopnij”, a drzewo, w którym kupiono usuniętą gałąź albo drugą rangę „Podcięcia”, wraca puste ze wszystkimi punktami. Powiadomienie po przeniesieniu mówi raz jednym zdaniem, że walka się zmieniła: samo „Uderz” już nie wystarcza, a warunek „Przeciwnik szykuje” pozwala odpowiedzieć na zapowiedź. Zdanie widzi tylko gracz, który zna już jakieś zwierzę, i stoi ono przed zdaniem o przerwanym wytwarzaniu, które jest ostatnie.
17. Programy wzorcowe map z walką dostają reguły na mocny cios i osłonę. Szybki pomiar tych map przechodzi przed scaleniem, a liczby z punktu 2 są poprawione tak, by dobry program tracił w walce najwyżej tyle, co dziś: osobno dla każdego zwierzęcia, tym samym sprzętem, bez leczenia, dzisiejszy najlepszy program wobec nowego.

### Questions to settle

- Czy jeden dobry program ma wystarczać na wszystkie zwierzęta, czyli czy warunek pyta o rodzaj ruchu, czy o konkretny ruch? (M1, Mariusz)
  - Answer: Jeden dobry program wystarcza na wszystkie zwierzęta. Warunek „Przeciwnik szykuje…” pyta o rodzaj ruchu: zwykły cios, mocny cios albo osłona.
  - Not chosen:
    - warunek o konkretny ruch, np. „skok wilka” — na każde zwierzę osobne reguły, a lista rośnie z każdym nowym
    - jeden program wygrywa z każdym zwierzęciem, a dopasowany traci mniej — drugi nowy warunek „Przeciwnik to…” i wyjątek od „kopnij w osłonę”, a w wyliczeniu wyraźny zysk tylko u niedźwiedzia
  - Source: Mariusz, 2026-12-29, przekazane przez doradcę dnia: „ok, a”
- Jak długo trwa tura na ekranie i czy przyspiesza razem z tempem gry? (M2, Mariusz)
  - Answer: Tura trwa 1,5 sekundy przy najwolniejszym tempie, a przy szybszych odpowiednio krócej.
  - Not chosen:
    - 1,5 sekundy przy każdym tempie — każdą walkę widać w całości, ale szybkie przewijanie zwalnia przy każdym ataku
  - Source: Mariusz, 2026-12-29, przekazane przez doradcę dnia: „a”
- Po czym widać na scenie i w kronice, co zwierzę szykuje? (M3, Mariusz)
  - Answer: Poza zwierzęcia i mały znak nad głową, jeden na każdy rodzaj ruchu, ten sam przy warunku w programie, a w kronice zdanie o zapowiedzi.
  - Not chosen:
    - sama poza — na telefonie łatwo ją przeoczyć
    - napis pod sceną, bez nowych póz — walkę się czyta, a nie ogląda
  - Source: Mariusz, 2026-12-29, przekazane przez doradcę dnia: „jesli chodzi o walkę to b”
- Które rysunki trzech znaków? (Mariusz)
  - Answer: Wykrzyknik przy zwykłym ciosie, dwa wykrzykniki przy mocnym, tarcza przy osłonie. Rysunki i kolory stoją w *Context*.
  - Not chosen:
    - jeden ślad pazura, trzy ślady, tarcza — jeden ślad w powiększeniu przypomina patyk
    - kieł, otwarte szczęki, zwinięta kula — trudniej odróżnić na telefonie
    - obrazki z gotowego zbioru i wersje jednokolorowe — odpadły z wyborem kolorowych, własnych ikon
  - Source: Mariusz, 2026-12-29, przekazane przez doradcę dnia: „zestaw 2, wykrzykniki i tarcza, wybór Mariusza”
- Czy zwierzętom wystarczą pozy, które gra już ma? (Mariusz, z obrazka `.runs\project-refinement\walka\telefon-pozy.png`)
  - Answer: Wystarczą. Niedźwiedź szykuje przygniecenie w pozie A, czyli w szóstej klatce arkusza `assets/sprites/bear-poses.png`.
  - Not chosen:
    - poza B, dziesiąta klatka tego arkusza — wygląda jak potknięcie, a nie zapowiedź
    - dorysować niedźwiedzia na tylnych łapach — jeszcze jeden rysunek i wybór; zostaje pomysłem na później
  - Source: Mariusz, 2026-12-29, przekazane przez doradcę dnia: „na razie wystarczą”
- Od którego poziomu Uniku kupuje się „Kontrę”, skoro po usunięciu „Zwinnego odskoku” drzewo nie ma nic do kupienia przed poziomem 4? (6, doradca dnia)
  - Answer: Od poziomu 1, ceny rang 2 i 2 bez zmian.
  - Not chosen:
    - zostaje na poziomie 4 — zdobyte wcześniej punkty Uniku leżą bez użytku
  - Source: doradca dnia za Mariusza, 2026-12-29, niepotwierdzone przez Mariusza: „6 a”
- Ile kosztuje „Podcięcie”, które ma teraz jedną rangę zamiast dwóch po 2 punkty? (7, doradca dnia)
  - Answer: 3 punkty, jak inne gałęzie, które zmieniają zasadę, a nie liczbę.
  - Not chosen:
    - 2 punkty, jak dzisiejsza pierwsza ranga — odstaje od ceny gałęzi, które zmieniają zasadę
  - Source: doradca dnia za Mariusza, 2026-12-29, niepotwierdzone przez Mariusza: „7 a”
- Co gracz wie o ruchach zwierzęcia, zanim zaczną się tury, zwłaszcza w pauzie po pierwszej napaści, gdy pisze pierwszą regułę? (8, doradca dnia)
  - Answer: Kronika przy napaści podaje cały ciąg ruchów zwierzęcia z rodzajem każdego, a scena pokazuje już pierwszą zapowiedź.
  - Not chosen:
    - tylko pierwsza zapowiedź — resztę gracz poznaje dopiero w walce
  - Source: doradca dnia za Mariusza, 2026-12-29, niepotwierdzone przez Mariusza: „8 a”, „gra już dziś podaje zasady zwierzęcia przy napaści, więc to utrzymanie obecnego zachowania”
- Czy mocny cios, który chybił po odskoku, zużywa Otulinę z „Drugą skórą” i osłabienie z „płomyka”? (9, doradca dnia)
  - Answer: Nie: chybiony cios niczego nie zużywa.
  - Not chosen:
    - zużywa, jak dziś cios zbity odskokiem do zera — wyjątek od zasady, że cios chybia w całości
  - Source: doradca dnia za Mariusza, 2026-12-29, niepotwierdzone przez Mariusza: „9 a”
- Czy zadanie usuwa i łączy umiejętności, które nowa walka zastępuje? (M4, Mariusz)
  - Answer: Tak, według całej tabeli z propozycji, a „Zwinny odskok” znika bez zastępstwa.
  - Not chosen:
    - cała tabela, a „Zwinny odskok” zmniejsza zwykły cios o połowę — jedna zasada więcej: dochodzi 8 zamiast 7
    - nic nie usuwać — nie znika żadna zasada, a dochodzi 5 i nowy warunek
  - Source: Mariusz, 2026-12-29, przekazane przez doradcę dnia: „tak jak rekomendujesz”
- Czy tury dalej liczą się razem w piątej minucie, czy jedna tura to jedna minuta gry? (1, doradca dnia)
  - Answer: Jak dziś: walka kosztuje 5 minut gry, tury są znane od ataku, a zegar gry na ekranie zwalnia na czas walki.
  - Not chosen:
    - jedna tura to jedna minuta gry, liczona na bieżąco — stan walki trafia do zapisu gry, długa walka dłużej spala ognisko, cofnięcie drogie
  - Source: doradca dnia za Mariusza, 2026-12-29, niepotwierdzone przez Mariusza: „1 a”
- Co z Kopaniem, które po połączeniu nie ma gałęzi nieliczbowej, wymaganej przez D-770? (2, doradca dnia)
  - Answer: Wyjątek dla Kopania w D-770. Warunek odpowiedzi, wybór usuwania w M4, jest spełniony.
  - Not chosen:
    - przewracanie dopiero po kupieniu Podcięcia — nowy gracz nie ma dobrej odpowiedzi na osłonę poza leczeniem, cofnięcie średnie
  - Source: doradca dnia za Mariusza, 2026-12-29, niepotwierdzone przez Mariusza: „2 a (tylko przy M4 a)”
- Co dzieje się z programami i kupionymi gałęziami, które gracze już mają? (3, doradca dnia)
  - Answer: Przeniesienie według D-206: „Kopnij w łapę” zamienia się w „Kopnij”, drzewo z usuniętą gałęzią wraca puste ze wszystkimi punktami. Gra mówi raz, jednym zdaniem i wprost, że samo „Uderz” już nie wystarcza i że nowy warunek pozwala odpowiedzieć na zapowiedź.
  - Not chosen:
    - reguły z „Kopnij w łapę” znikają z programów, a gra je wymienia — dziura w programie, cofnięcie średnie
  - Source: doradca dnia za Mariusza, 2026-12-29, niepotwierdzone przez Mariusza: „3 a”, „jedno zdanie o zmianie walki ma mówić wprost, że samo „Uderz” już nie wystarcza i że nowy warunek pozwala odpowiedzieć na zapowiedź”
- Kiedy gracz poznaje warunek „Przeciwnik szykuje…”? (4, doradca dnia)
  - Answer: Przy pierwszej napaści, razem z Uderz, Kopnij i Odskocz.
  - Not chosen:
    - po pierwszej pokonanej napaści — pierwszy niedźwiedź zabija program bez odskoku, cofnięcie tanie
  - Source: doradca dnia za Mariusza, 2026-12-29, niepotwierdzone przez Mariusza: „4 a”
- Jak ustawiamy trudność map z walką i który projekt przejmuje pełny pomiar? (5, doradca dnia)
  - Answer: Walka jest osobnym etapem. Zadanie robi szybki pomiar map z walką, a pełny pomiar map wchodzi na koniec tego etapu, przed tym, jak Mariusz zagra; na GitHubie, jeśli pomiar tam będzie już w `main`.
  - Not chosen:
    - pełny pomiar doklejony do końca cudzego projektu — odrzucone słowami „Nie doklejaj go do cudzego projektu”
  - Source: doradca dnia za Mariusza, 2026-12-29, niepotwierdzone przez Mariusza: „walka będzie osobnym etapem, więc pełny pomiar map wchodzi na jego koniec […] Szybki pomiar map z walką zrób w samym zadaniu”

## Context

- Przed walką wchodzą funkcje w programach (a private note). Reguły ze środka funkcji mają działać w walce i pokazywać te same oznaczenia co zwykłe, także po zmianie programu w trakcie walki.
- Propozycja ruchów, przebieg walki tura po turze, tabela uproszczeń i pełne brzmienie pytań z wariantami: `.runs\project-refinement\walka\propozycja.md`. Gdzie różni się od *To do*, wiąże *To do*.
- Bilans kodu po M4: skutki pamiętane między turami 6 → 3, kroki, przez które przechodzi cios zwierzęcia, 5 → 2, kolejności tury 2 → 1, czynności walki 11 → 10, osobne zasady: znika 9, dochodzi 7. Trzeci skutek i jeden z dwóch kroków to płomyk z broni.
- Policzone tym samym modelem, tłuk bez tarczy, stracone zdrowie przy samym „Uderz” i przy dobrym programie: wilk 22 i 6, niedźwiedź śmierć i 63, lis 27 i 18. Model nie liczy leczenia, „Iskry”, „Żaru”, „Szronu” ani wpływu na mapy.
- Szybki pomiar przed scaleniem to decyzja z pytania 5; zasada repozytorium w `AGENTS.md` („such a change that adds or changes no map makes no measurement before its merge”) go nie wymaga.
- Pełnego pomiaru map na koniec etapu walki pilnuje doradca dnia i zleca go na GitHubie po scaleniu tego zadania.
- Założenia agenta, przyjęte 2026-12-29 przez doradcę dnia, nie przez Mariusza: „zwykły cios” na początku warunku (11), znak bez osobnego obrazu przy ograniczonych animacjach i gwiazdki jako jedyny znak straconych tur (13), zdanie „traci turę” (14), zachowanie sceny przy krótkiej walce i po wczytaniu (15), kto widzi zdanie o zmianie walki (16), miara „najwyżej tyle, co dziś” (17).
- Styl ikon wybrał Mariusz, 2026-12-29, przekazane przez doradcę dnia: rzeczy i czynności własne, kolorowe, w pikselach. Znak zapowiedzi jest więc kolorowy także przy warunku.
- Uzgodnione z zadaniem o ikonach: znak ma najwyżej 16 × 16 pikseli i światło z lewej góry, na scenie ciemną obwódkę, a przy warunku żadnej (jasną krawędź, gdy ginie na tle); przy warunku pokazuje się w 16 albo 32 px. Znak przy niedostępnym warunku wygląda tak, jak zadanie o ikonach ustali dla niedostępnych czynności.
- Znak przy warunku nie ma kolorowego pola, które w grze dostają ikony czynności, bo nie jest czynnością (doradca dnia, 2026-12-29).
- Pozy zapowiedzi, klatki arkuszy `*-poses.png` liczone od pierwszej: wilk — ugryzienie 1, skok 5, krąży 4; niedźwiedź — cios łapą 1, przygniecenie 6; lis — ukąszenie 1, uskakuje 4.
- Cały dokument przyjął doradca dnia w imieniu Mariusza, w trybie samodzielnym, 2026-12-29. To nie jest przyjęcie Mariusza; on sam wybrał M1–M4, znaki, styl ikon i pozy.
- Lista decyzji zostawionych wykonawcy, z krytyką i werdyktami: `.runs\decisions-list\zadanie_loop2_walka_z_zapowiedzia.md`.
- Mariusz, notatka a private note, akapit od „Mam wrażenie, że element, który najsłabiej nam jak na razie działa to walka”: tura trwa wizualnie 1–2 sekundy, widać ruch przeciwnika, program na niego odpowiada unikiem albo obroną, a w swojej turze postać atakuje. „Wtedy dużo większe znaczenie będzie miało to z jakim przeciwnikiem walczymy i jak jest ułożony nasz program do walki.” Ostatnie zdanie jest urwane.
- Mariusz, 2026-12-29, wybór „a”: przeciwnik zapowiada następny ruch, każdy ma 2–3 ruchy, dochodzi jeden warunek „Przeciwnik szykuje…”, odpowiada się tym, co już jest w grze, bez losowania; do tego pokazywanie tur po 1–2 sekundy. Nie wybrał uniku z szansą powodzenia ani samego lepszego pokazania dzisiejszej walki.
- Mariusz uważa, że mechanik jest za dużo, więc nowa zasada ma uprościć walkę, a nie dołożyć listę wyjątków.
- Wdrożenie dopiero po porządkach w kodzie (a private note, a private note) i po wyborze Mariusza ze spisu mechanik.
- Policzone małym modelem poza kodem gry: dziś „Zawsze → Uderz” traci tyle zdrowia, co najlepszy układ Uderz, Kopnij i Odskocz, w 12 układach na 12 (bez leczenia, czarów i gałęzi).
- Kod dzisiejszej walki: `src/browser/sim/combat.ts`, `src/browser/sim/combat-spells.ts`, `src/browser/sim/data/creatures.ts`.
- Rysunki trzech znaków, `#` to piksel znaku, światło z lewej góry:

  zwykły cios: jasna krawędź #fff3b0, środek #ffd84f, ciemna krawędź #ff8f1f

  ```text
  .....#####......
  .....#####......
  .....#####......
  .....#####......
  .....#####......
  ......###.......
  ......###.......
  ......###.......
  ................
  ......###.......
  .....#####......
  .....#####......
  ......###.......
  ```

  mocny cios: jasna krawędź #ff9aa8, środek #d8405c, ciemna krawędź #8f2440

  ```text
  .#####...#####..
  .#####...#####..
  .#####...#####..
  .#####...#####..
  .#####...#####..
  ..###.....###...
  ..###.....###...
  ..###.....###...
  ................
  ..###.....###...
  .#####...#####..
  .#####...#####..
  ..###.....###...
  ```

  osłona: jasna krawędź #d6efff, środek #6ec4ff, ciemna krawędź #2f74b5

  ```text
  .......##.......
  .....######.....
  .##############.
  .##############.
  .##############.
  .##############.
  .##############.
  ..############..
  ..############..
  ...##########...
  ....########....
  .....######.....
  ......####......
  .......##.......
  ```

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-140: „the side that attacked strikes first”; „A creature acts by pairs of condition and action kept in its data, of the same form as program rules”; „a slowing takes the first, the third, the fifth and every further odd one of those turns”. Zmiana: tura ma trzy kroki, zwierzę ma stały ciąg ruchów, spowolnienie i trwałe osłabienie znikają, stracone tury to jeden skutek liczony od następnej tury.
- D-141: „An encounter is scheduled for five game minutes after its attack minute M, with its turns resolved together in M+5”. Bez zmiany w tym zdaniu. Zmiana w zdaniu „the creature's blows count against Otulina with „Druga skóra” there” i w sprawdzeniu „a blow a dodge brought to 0 included”: cios, który chybił, się nie liczy.
- D-143: „The first attack of any creature brings „Uderz”, „Kopnij”, „Odskocz”, „Zdrowie” and „Zdrowie przeciwnika” into the Understanding”. Zmiana: dochodzi „Przeciwnik szykuje”, znika „Kopnij w łapę”.
- D-144: „„Odskocz”, which sets one pending reduction of a base 5 damage”; „The encounter holds one pending reduction”; „A shield in the second hand lowers the damage of each blow of a creature by the reduction of its piece”. Zmiana: czekające osłabienie znika, odskok unika mocnego ciosu, ochrona to jedna suma, dochodzi osłona i przewrócenie.
- D-146: „The current data limits an encounter to 40 combat turns”. Bez zmiany.
- D-147: „before the turns it gives the creature's starting health and program formatted from its action pairs, and after them it gives each action and its outcome in order”. Zmiana: zamiast programu zwierzęcia zapowiedź w każdej turze; znikają zdania „grzęźnie w szronie”, „brnie przez szron”, „otrząsa się ze szronu” i „zbiera się z ziemi”, a jedno zdanie o straconej turze je zastępuje. Przed turami zamiast reguł zwierzęcia stoi ciąg jego ruchów.
- D-150: „„Kopnij w łapę” grows „Kopanie””. Zmiana: to zdanie znika.
- D-151: „with the creature using its ordered data pairs”. Zmiana: warunki sprawdza tylko postać.
- D-193: „a dodge has its effect when it removes some damage from an enemy strike”. Zmiana: gdy mocny cios chybił.
- D-206: „The version rises with every change of the shape, and also with a change that leaves the shape as it is but after which an older document describes a game the rules no longer make”. Bez zmiany: wersja rośnie.
- D-96: powiadomienie po przeniesieniu gry podaje „in this order, only those sentences that are true”. Zmiana: dochodzi zdanie o walce.
- D-309: „the signs of the copy show what the first combat turn would choose now”. Zmiana: znika zdanie o „Kopnij w łapę”.
- D-376: „Where there is nothing to ask about, both directions of a condition are false”. Bez zmiany; nowy warunek trzyma się tej zasady.
- D-379: „„Zwinny odskok” 1 more taken from a blow by a dodge, price 2”; „„Druga skóra”, „Rozbłysk” and „Zawierucha”, price 3 each”. Zmiana: „Zwinny odskok” znika, cena „Rozbłysku” zostaje.
- D-481: „A shield wears one blow at each blow of a creature that reaches it with damage above 0”. Bez zmiany.
- D-496: „„Unik przed ciosem” „Zwinny odskok” 1 and „Kontra” 4”; „„Walka bronią jednoręczną” „Mocniejszy cios” 1 and „Parowanie” 5”. Zmiana: „Zwinny odskok” i „Parowanie” znikają, a „Kontra” stoi na poziomie 1.
- D-498: „„Parowanie” −2 damage of the creature's blow that a strike with „Uderz” weakens, prices 2, 3; „Podcięcie” −2 damage of the creature's blow that „Kopnij” weakens, prices 2, 2; „Kontra” +2 damage to the creature at each „Odskocz”, prices 2, 2”. Zmiana: jak w punkcie 10 *To do*.
- D-545: „The tree of a skill of a carried character (D-206) comes back empty, its points given back, only where today's data no longer allow every rank the character bought in it”. Bez zmiany.
- D-581: „„Dłuższy szron” +2 turns of the slowing”; „with „Kruchy lód”, an „Iskra” that hits a slowed creature deals it 3 more damage”. Zmiana: jedna stracona tura za rangę; „Kruchy lód” przy każdej straconej turze.
- D-582: „„Szron” sets it slowed for a base 2 of its turns”; „„Zawierucha” cast again during its stunning sets the lost turns anew to two”. Zmiana: „Szron” zabiera 1 turę; „Zawieruchy” nie da się rzucić ponownie, póki zwierzę traci tury.
- D-770: „Every tree of a character skill has at least one branch that is no number”. Zmiana: wyjątek dla „Kopania”.
- D-771: „„Kopnij w łapę” […] lowers each blow of the creature, from its next one to the end of the encounter, by a third”. Zmiana: decyzja znika.
- D-772: „„Kop w łapę” of „Kopanie” opens „Kopnij w łapę” (D-771)”. Zmiana: to zdanie znika.
- D-774: „It deals three times the damage of the piece thrown”; „The piece is lost, whatever comes of the encounter”. Zmiana: dwa razy; drugie zdanie zostaje.
- D-791: „„Płomyk” takes 4 damage off the creature's nearest blow”; „a slowing for 1”. Zmiana: szron z broni zabiera jedną turę; „płomyk” zostaje i czeka dalej, gdy cios chybił.
- D-830: „The turns divide the time of the fight among them, so here a movement is played faster the more turns there are”. Zmiana: tura ma stałą długość przy danym tempie, a czas walki zależy od liczby tur; znikają też zdania „the turns still to be shown divide the time that is left” i „the turns divide its whole time as usual”, zastąpione punktem 15 *To do*.
- D-831: „the scene plays the action of each side together with the other side's answer to it, in the order the fight took them”; „Where the character acts first and its spell takes the turn of the creature away in that same turn”. Zmiana: tura zaczyna się od zapowiedzi, a czar ani moc broni nie zabierają ruchu tej samej tury. Zdanie „with no threat before them” przy ograniczonych animacjach zostaje, ale nad obrazami stoi znak.
- D-833: „the lost turns of „Zawierucha”, the fire of „Żar” and the slowing of „Szron” each with another”; „The cut of the creature's blows that „Kopnij w łapę” leaves (D-771) has its own sign too”. Zmiana: stracone tury mają jeden znak, znak kopa w łapę znika, dochodzą trzy znaki zapowiedzi.
- D-834: „The game's data give each creature a description of its own for each thing it does or meets in a fight”. Bez zmiany; dochodzą zapowiedzi i nowe ruchy.
- D-1021: „its protection adding to that of a shield (D-144), and alone it never lowers to 0 a blow that would take at least 1 without it”. Bez zmiany.
- D-43 i D-27: ikona jest maską w kolorze tekstu obok; ikony pochodzą „from game-icons.net or the product's own drawings that a human chose”. Zmiana w D-43: znak zapowiedzi przy warunku ma własne kolory, a nie kolor tekstu. Zadanie o ikonach zmienia D-43 dla wszystkich ikon: jeśli wejdzie wcześniej, tu nic nie zostaje, a jeśli później, to zadanie wpisuje do D-43 wyjątek dla trzech znaków. Tak samo z D-27 („The game's icons are SVG files”), jeśli znaki są plikami PNG.

## Settlements to record

Candidates: 18 shown, 18 accepted — 2026-12-29

Wiersze przyjął doradca dnia, nie Mariusz. Wiersze 6–11 i 13–18 powtarzają wybory z pytań, pozostałe wyprowadził agent.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Tura walki to zapowiedź zwierzęcia, czynność postaci i wykonanie zapowiedzianego ruchu. | sentence of D-140 | To do 1 | czy napastnik dalej bije pierwszy |
| 2 | Zwierzę powtarza stały ciąg ruchów z danych, bez losowania; ruch jest zwykłym ciosem, mocnym ciosem albo osłoną. | decision | Context, wybór Mariusza „a” z 2026-12-29; To do 2 | czy zostawić reguły zwierząt z warunkami |
| 3 | Odskok unika całego mocnego ciosu i nie zmniejsza zwykłego. | sentence of D-144 | To do 3; M4 | czy odskok dalej zdejmuje 5 |
| 4 | W osłonę nie trafiają broń, rzut i „Iskra”, a kopnięcie przewraca. | decision | To do 4 i 5 | co robi „Iskra” i rzut w osłonę |
| 5 | Stracone tury to jeden skutek, liczony od następnej tury i nieodnawiany, póki trwa. | sentence of D-140 | To do 6; M4 | czy czar przerywa zapowiedziany ruch |
| 6 | Warunek pyta o rodzaj ruchu, nie o konkretny ruch ani zwierzę. | decision | M1 | czy zrobić listę ruchów każdego zwierzęcia |
| 7 | Warunek „Przeciwnik szykuje” odkrywa pierwsza napaść. | sentence of D-143 | pytanie 4 | czy odkryć go po pierwszej wygranej |
| 8 | Tura trwa 1,5 sekundy przy tempie 1×, a przy szybszym odpowiednio krócej. | sentence of D-830 | M2 | czy dalej dzielić 5 sekund na wszystkie tury |
| 9 | Zapowiedź pokazują poza, znak nad głową i zdanie w kronice; ten sam znak stoi przy warunku. | decision | M3 | czy wystarczy sama poza |
| 10 | „Parowanie”, „Kop w łapę” i „Zwinny odskok” znikają bez zastępstwa. | sentence of D-498 | M4 | czy zostawić którąś z tych gałęzi |
| 11 | „Podcięcie”, „Kontra”, „Rozbłysk”, „Dłuższy szron” i „Kruchy lód” działają jak w punkcie 10. | sentence of D-498 | M4; To do 10 | jak przełożyć je na nową turę |
| 12 | „Rzuć” zadaje dwa razy tyle, co rzucona broń. | sentence of D-774 | M4; To do 8 | czy zostawić trzy razy |
| 13 | Drzewo „Kopanie” może mieć same gałęzie z liczbą. | sentence of D-770 | pytanie 2 | jaką gałąź bez liczby dodać |
| 14 | Przeniesiona gra zamienia „Kopnij w łapę” w „Kopnij” i raz mówi, że samo „Uderz” już nie wystarcza. | sentence of D-96 | pytanie 3 | czy usunąć te reguły z programów |
| 15 | „Kontra” otwiera się od poziomu 1 Uniku. | sentence of D-496 | pytanie 6 | czy zostawić ją na poziomie 4 |
| 16 | „Podcięcie” ma jedną rangę za 3 punkty. | sentence of D-498 | pytanie 7 | jaką cenę wpisać |
| 17 | Kronika przy napaści podaje cały ciąg ruchów zwierzęcia, a scena pierwszą zapowiedź. | sentence of D-147 | pytanie 8 | czy pokazać tylko pierwszy ruch |
| 18 | Cios, który chybił, niczego nie zużywa. | sentence of D-141 | pytanie 9 | czy liczyć go do Otuliny, jak dziś |

## Out of scope

- Zmiana kodu gry w trakcie doprecyzowania.
- Nowa poza niedźwiedzia na tylnych łapach.
- Cechy wyróżniające zwierzęta. Kierunek na później, pokazany Mariuszowi przez doradcę dnia przy M1: następne zwierzęta projektuje się od razu z cechą, która je wyróżnia. To zadanie nic w tym nie robi.
- Moce zaklętej broni, „płomyk” i „szron”: czy zostają, rozstrzyga spis mechanik.
- Pełny pomiar wszystkich map. Wchodzi na koniec etapu walki.
