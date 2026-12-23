---
title: "Własny mag i wilk — Mariusz wybiera z kilku wariantów w ruchu, a wybrane wchodzą do gry"
status: draft
created: 2026-12-23
updated: 2026-12-23
tags: [zadanie, loop2]
related: ["(a note link: (P) Loop)", "(a note link: plan_projektu_5_loop2)", "(a note link: definicja_projektu_5_loop2)"]
---

# Własny mag i wilk — Mariusz wybiera z kilku wariantów w ruchu, a wybrane wchodzą do gry

Status: ready for cycle
Project relation: plan item: plan_projektu_5_loop2.md — wlasny-mag-i-wilk
Defect introduced by: none

## Description

### Need

- Cel zadania w planie (wiersz 4): „Mariusz wybiera na stronie przeglądu maga i wilka z kilku naszych wariantów w ruchu, a wybrane stoją w scenie, w Siedzibie i na ekranie Postać; gdy żaden go nie przekona, zostają obecni. Każdy wariant jest zbudowany tak, że da się na niego nałożyć ubranie i broń, i pokazuje jedną założoną rzecz.”
- Mag jest dziś z paczki Pixel Crawler, a wilk z paczki LPC Wolf. Na magu z paczki nie widać tego, co gracz mu założył, a obrazki kilku autorów dają grze mieszany wygląd.
- Mag i wilk są pierwsi, żeby wcześnie było wiadomo, czy własne rysunki się podobają (definicja, D-271, *Rationale*: „the mage and the wolf, drawn first, show early whether the way holds”). Od wyniku zależą zadania 5 (rzemieślnik, niedźwiedź i lis) i 9 (ubrania na postaci).

### To do

1. Powstają własne warianty maga i własne warianty wilka. Ile ich jest i jak mag i wilk dzielą style, mówi odpowiedź na Q2.
   - Warianty różnią się stylem widocznym na pierwszy rzut oka: proporcjami, konturem, ilością szczegółów. Sama zmiana kolorów nie jest osobnym wariantem.
   - Każdy wariant to komplet ruchów, które rysunek w grze ma w chwili tego zadania. Mag dziś stoi, biegnie, schyla się i pada po śmierci, a wilk stoi, biegnie, gryzie i pada.
   - Ruch, który inne zadanie dołożyło do gry wcześniej, na przykład cios albo unik, należy do kompletu. Mag przejmuje go z opisu ruchu. Wilk przejmuje tyle, ile da się zrobić z klatek, które ma, a pozę, której w nich brakuje, dorysowuje się każdemu wariantowi.
2. Każdy wariant jest rysunkiem gry: w duchu obrazków paczki Pixel Crawler, ale nieprzerysowanym z żadnej paczki i niezrobionym z pociętych albo przekolorowanych klatek dzisiejszego maga i wilka. Żadna nowa paczka nie wchodzi. Pliki to PNG z samymi pikselami. Światło daje scena, więc w rysunku nie ma cienia rzucanego na ziemię, poświaty ani pory dnia. Mag różni się od rzemieślnika, a wilk od niedźwiedzia i lisa, którzy są wtedy w grze, sylwetką, a nie samym kolorem (Q12). Wielkość wobec dzisiejszych podaje odpowiedź na Q4.
3. Mag jest złożony z osobnych części, głowy, tułowia, rąk i nóg, które ruch przesuwa, a wilk ma swoje ruchy w gotowych klatkach (Q1).
   - Na każdy wariant maga da się nałożyć czapkę, kaftan, nogawice, tarczę, nosidło i broń w ręce, w każdym jego ruchu. Ubranie rysuje się raz, w kilku ułożeniach, a nie osobno do każdej klatki.
   - Ubranie, w którym mag zaczyna, jest częścią rysunku, a założona rzecz je zakrywa.
   - Każdy wariant maga pokazuje na stronie przeglądu jedną założoną rzecz, obok tego samego maga bez niej. We wszystkich wariantach jest to ta sama rzecz; którą, mówi odpowiedź na Q3.
   - Innych ubrań to zadanie nie rysuje. Agent, który wariantów nie rysował, sprawdza, że budowa każdego maga ma miejsce na czapkę, nogawice, tarczę, nosidło i broń.
   - Wilk niczego nie nosi.
4. Warianty stoją w miejscu, które zakłada zadanie 2 (`assets/sprite-variants/`, kształt w *Context*), i widać je na stronie przeglądu obok obecnych rysunków. Każdy ruch ma na niej osobny rząd: w rzędach maga stoi obecny mag i jego warianty, w rzędach wilka obecny wilk i jego warianty.
   - każdy ruch powtarza się bez końca i zaczyna we wszystkich w tej samej chwili;
   - obie wielkości sceny, jeden i dwa razy, widać naraz;
   - w tle stoi mapa wybrana na górze strony, w jej świetle i pogodzie, a gdy zadanie 3 nie jest jeszcze scalone, las;
   - każdy ma stały podpis, którym Mariusz wskazuje wybór. Mag i wilk jednego stylu mają w podpisie ten sam numer albo tę samą literę, bo strona nie stawia ich obok siebie.

   Kodu strony to zadanie nie zmienia. Mag z założoną rzeczą jest na niej osobną, podpisaną pozycją przy swoim wariancie: ma własny katalog, podpis zaczynający się od podpisu tego wariantu, więc staje tuż za nim, i te same ruchy, bo brakujący strona pokazuje jako lukę.
5. **Tu cykl, czyli praca agentów nad tym zadaniem, zatrzymuje się i czeka na Mariusza.** Gdy wszystkie warianty są narysowane, przejrzane przez niezależnego agenta i widoczne na stronie, którą da się otworzyć z gałęzi tego zadania, cykl otwiera prośbę o scalenie jako szkic, który czeka na wybór, i na tym staje.
   - Gdy mapa z nocą jest już na `main` albo na gałęzi zadania 3 (`task/krajobrazy-map`), agent przed otwarciem prośby ogląda na niej każdy wariant, w szerokości telefonu, i słabo widoczny poprawia, zanim zobaczy go Mariusz (Q14). Gdy noc jest tylko na gałęzi zadania 3, robi to na próbnym połączeniu obu gałęzi w osobnym katalogu roboczym. Tego połączenia nie wypycha i po sprawdzeniu je usuwa, gałęzi zadania 3 nie zmienia ani nie dołącza do swojej, a poprawki wariantów zapisuje tylko na gałęzi tego zadania.
   - Prośba mówi Mariuszowi wprost, czy warianty były już sprawdzone w nocy. Jeśli nie, mówi, że nocne sprawdzenie nastąpi później i sprawa może do niego wrócić.
   - Prośba mówi zwykłymi słowami, jak otworzyć stronę z gałęzi tego zadania (`npm run drawings`), jakie podpisy są do wyboru i że na życzenie może powstać kopia strony do obejrzenia na telefonie. Kopii cykl sam nigdzie nie wrzuca.
   - Prośba nie poleca żadnego rysunku. Wybiera tylko Mariusz: ani wykonawca, ani recenzent, ani doradca dnia nie robią tego za niego.
   - Prośba mówi wprost, co znaczy zostawienie obecnego rysunku. Na obecnym magu ubrań nie będzie widać, a zadanie 9, które je pokazuje, wróci do Mariusza. Gdy zostaje tylko obecny mag, obecny zostaje też rzemieślnik, a gdy tylko obecny wilk, także niedźwiedź i lis, chyba że Mariusz poprosi o własne (Q9). Gdy zostają oboje, zadania 5 i 9 wracają do niego.
   - Przed wyborem z tego zadania nie scala się nic. Nic z niego nie scala się też przed zadaniem 2, nawet gdy Mariusz wybierze wcześniej. Gracz ma w tym czasie dzisiejszego maga i wilka.
   - Inne zadania na wybór nie czekają i scalają się w tym czasie, poza zadaniami 5 i 9, które w planie są po tym. Gdy któreś dołoży magowi albo wilkowi ruch, strona pokazuje przy wariantach podpisaną lukę, a wybrany rysunek dostaje ten ruch po wyborze, przed scaleniem.
6. Wybrany mag i wybrany wilk zastępują obecnych wszędzie, gdzie gra rysuje ich z plików sceny:
   - mag: scena, pasek obrazków na górze Siedziby, postać na ekranie Postać, małe obrazki postaci na karcie w Siedzibie, w nagłówku ekranu Postać i na kafelku karty „Wyślij na wyprawę”, a także obrazek na górze okna samouczka, które otwiera nową część gry;
   - wilk: scena.

   Wszystkie te miejsca pokazują tego samego maga, z tych samych plików. Nowy rysunek ma własne wymiary i liczbę klatek, więc dopasowuje się do niego to, co dziś liczy się od starego: gdzie postać staje przy każdym rekwizycie i przy ognisku, odstęp od zwierzęcia i od spotkanej postaci, linia stóp, wysokość plakietki nad głową, poświata Otuliny, punkt, do którego leci ikona, i wycinek na małych obrazkach postaci. Zapisane gry pokazują nowego maga od razu, bo zapis nie trzyma rysunku.

   Gdy zadanie 6 weszło wcześniej i jego broń ma wielkość, która nie pasuje do wybranego maga, poprawia ją to zadanie, nie zadanie 9 (Q10). Jeśli tą samą bronią uderza rzemieślnik, po poprawce dalej pasuje i do niego. Broń, która nie pasuje do przyszłego własnego rzemieślnika, poprawia zadanie 5 (Q13).

   Rzemieślnik stoi i wygląda po tej zmianie tak jak dotąd: w tych samych miejscach, na tej samej linii stóp, z plakietką na tej samej wysokości i z tym samym wycinkiem na małych obrazkach. Gdy nowy mag potrzebuje innych liczb niż dzisiejszy, dostaje własne.
7. Mariusz decyduje o magu i o wilku osobno, a zadanie wchodzi raz, gdy zapadła decyzja o obojgu (Q5):
   - wybrał wariant: wchodzi do gry, czyli przechodzi z miejsca na warianty do `assets/sprites/`, a jego niewybrane warianty znikają z repozytorium w tej samej zmianie, razem z materiałami, z których powstały. Kaftan wybranego maga zostaje w repozytorium jako materiał dla zadania 9, poza plikami gry (`assets/sprites/`) i poza miejscem na warianty, a ze strony przeglądu znika;
   - prosi o kolejne: dochodzą obok dotychczasowych, z nowymi podpisami, a cykl czeka dalej. Poprawka w jednym wariancie też jest prośbą o nową wersję: poprawiony staje obok starego. Ile nowych powstaje, mówi odpowiedź na Q15. Przy drugiej prośbie o nowe wersje tej samej postaci agent pyta Mariusza, czy wprowadzić drugą osobno. Jeśli tak, wybrana wchodzi od razu, a reszta idzie do nowego zadania, co wymaga zmiany planu;
   - nie chce żadnego wariantu jednego z dwojga: w grze zostaje jego obecny rysunek, a warianty znikają;
   - nie chce ani żadnego maga, ani żadnego wilka: prośba o scalenie zamyka się bez scalania i w grze nic się nie zmienia, a za jego zgodą zadanie zamyka się jako porzucone. Trzeba wtedy zmienić plan, bo część D-271 z tego zadania musi wpisać inne, i zdanie definicji o własnych rysunkach postaci. Ta sama zmiana planu daje innemu zadaniu wpisanie zasady o dorysowanych ruchach (Q11), która obowiązuje także wtedy.

   Po decyzji o obojgu i po scaleniu zadania 2 cykl dołącza aktualny `main`, wprowadza wybrane rysunki, dorysowuje im ruchy, które doszły w międzyczasie, przechodzi przegląd i testy i scala się bez ponownego pytania Mariusza (Q11). Prośba o scalenie wymienia to, co dorysowano po wyborze, i pokazuje to w ruchu, żeby Mariusz mógł to łatwo zmienić.

   Gdy zadanie 3 jest już scalone, agent ogląda przed scaleniem wybranego maga i wilka, ze wszystkimi ruchami, na mapie z nocą, w szerokości telefonu. Gdy któryś jest nieczytelny (Q14):
   - wykonawca poprawia światło sceny, tylko na mapach z nocą, a prośba o scalenie pokazuje zrzut tej samej mapy przed zmianą i po niej;
   - wybranego rysunku nie zmienia bez Mariusza;
   - gdy światło nie pomaga, scalenie czeka na słowo Mariusza.
8. Gdy wchodzi własny mag, znikają pliki `mage-*.png` z paczki. Gdy wchodzi własny wilk, znikają pliki `wolf-*.png`, a jeśli nie zostaje żaden inny obrazek paczki LPC Wolf, znika też jej wiersz z listy autorów w grze i wszystko, co w fundamencie, czyli w spisie decyzji i faktów w `foundations/`, i w opisie obrazków mówi, że gra jej używa. Ikona wilka na listach (`wolf-head`) to inny obrazek innego autora i zostaje.
9. Opisy i teksty dla agentów mówią o nowych rysunkach: opis obrazków w `README.md`, tabela przypisań obrazków w `tests/view/icons.test.mjs`, skill `loop2-scene-art` w `.claude/skills/` i w kopii w `.agents/skills/`, którego przykłady i testy biorą dziś `mage-idle.png` i `wolf-idle.png`, oraz komentarze w `src/browser/sim/data/scene.ts`. Przewodnik wyglądu (`guidelines/styleguide-browser-view.md`) opisuje styl wybranego maga i styl wybranego wilka: proporcje, kontur, paletę i liczbę odcieni, tak żeby zadanie 5 narysowało rzemieślnika w stylu maga, a niedźwiedzia i lisa w stylu wilka. Opisuje tylko rysunek, który wszedł do gry.

   Test kolorów stroju rzemieślnika („each colour of the outfit layers is held by a picture of the packs” w `tests/craftsman-sprites.test.mjs`) dalej sprawdza kolory paczek. Dziś zbiera je z każdego obrazka gry poza `craftsman-*`, więc policzyłby też kolory własnego maga i wilka; to zadanie wyłącza z niego własne rysunki. Zdania D-271, które ten plik cytuje w liniach `decision:`, idą za jej nowym brzmieniem.
10. Do fundamentu wchodzi ta część D-271, którą podaje *Decisions in play*, dopasowana do tego, co Mariusz wybrał, oraz to z tabeli *Settlements to record*, co dotyczy rysunku, który wszedł. Gdy zostaje obecny mag, nie wchodzą słowa o magu z części ani o stylu rzemieślnika, a gdy obecny wilk, słowa o jego klatkach ani o stylu niedźwiedzia i lisa. Akapit o rzemieślniku z paczki zostaje w brzmieniu podanym tam; usuwa go zadanie 5, gdy wchodzi własny rzemieślnik.

### Acceptance criteria

- W prośbie o scalenie stoją słowa Mariusza o magu i o wilku, z datą: który wariant wybrał albo że zostaje obecny. Bez nich zadanie się nie scala. Źródło: „wybór rysunków postaci i zwierząt należy do Mariusza, nie rozstrzygaj go” (zlecenie prowadzenia, 2026-12-23); że wybiera zawsze on, potwierdził sam Mariusz tego samego dnia: „3. a”.
- Agent, który wariantów nie rysował, porównał każdy z dzisiejszym magiem albo wilkiem i napisał, że nie jest z niego przerysowany. Źródło: definicja, D-271: „traced from no picture of a pack”.
- Po scaleniu gra jest grywalna: mag i wilk mają obraz w każdej czynności i chwili, które go miały przed zmianą, w obu wielkościach sceny, a na żadnym ekranie nie są ucięci ani przesunięci. Rzemieślnik stoi i wygląda tak jak przed zmianą. Źródło: dziennik planu, 2026-12-23: „każde zadanie zostawia po scaleniu grę grywalną”; o rzemieślniku: dopisek agenta, przyjęty przez doradcę dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzony przez Mariusza.
- Gdy zadanie 3 jest już scalone, wybrany mag i wilk i ich ruchy są czytelne na mapie z nocą, w szerokości telefonu, a agent pokazuje to w prośbie o scalenie. Jeśli nie są, w prośbie stoi słowo Mariusza, że mimo to wchodzą. Źródło: Q14 i odpowiedź na pytanie 1 dokumentu zadania 3 (doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza).

### Questions to settle

Żadne pytanie nie dotyczy tego, który rysunek jest lepszy: to wybiera Mariusz, gdy zobaczy warianty.

Na wszystkie pytania odpowiedział doradca dnia, czyli agent, który odpowiadał za Mariusza. Część tych odpowiedzi potwierdził potem sam Mariusz, a *Source* przy każdej mówi, czyja jest:

- Mariusz potwierdził Q2, Q3, Q4 i pierwsze zdanie odpowiedzi na Q10. Odpowiadał na cztery krótkie pytania, słowami „1. a / 2. a / 3. a / 4. a, chociaż nie rozumiem b” (2026-12-23). Dwa pierwsze dotyczyły wyglądu miejsc i kolorów, nie rysunków maga i wilka. Trzecie brzmiało w skrócie: trzy style maga z wilkiem, potem po trzy wersje rzemieślnika, niedźwiedzia i lisa; wielkość jak dziś; mag na próbę w kaftanie; wybiera zawsze Mariusz. Czwarte: walka cios po ciosie, broń w ręce, kamera bliżej, po zmianie programu powrót do pierwszej zmienionej tury, bez czekania na wybór postaci. Szczegóły, których w skrócie nie ma, pochodzą z pełnych pytań, na które odpowiadał doradca.
- Pozostałe odpowiedzi są tylko doradcy. Mariusz może każdą zmienić.

Numer w cytacie jest numerem z listy pytań, na którą ktoś odpowiadał, nie z tego dokumentu. Doradca dostał cztery listy: pierwszą, drugą, dodatkową z pięcioma pytaniami i ostatnią z dwoma. Dlatego „4 a” z drugiej listy i „4 a” z dodatkowej to różne odpowiedzi.

Liczba wariantów (Q2), rzecz na próbę (Q3) i wielkość (Q4) stoją tylko w odpowiedziach poniżej, a reszta dokumentu do nich odsyła. Zmiana którejś zmienia tylko jej odpowiedź.

- Q1. Czy nowy mag i wilk składają się z części, czy z gotowych klatek? (odpowiedź o budowie maga i wilka)
  - Answer: mag z części, wilk z gotowych klatek. Mag przejmuje wszystkie ruchy opisane osobno od rysunku i nosi ubrania. Są przez to dwa sposoby rysowania, a gdy ruch wilka wymaga nowej pozy, na przykład unik, trzeba ją dorysować; zwierzęta przejmują opisane ruchy tylko w części.
  - Not chosen:
    - oboje z części — zwierzę w biegu i skoku trudno tak złożyć, żeby wyglądało płynnie
    - oboje z gotowych klatek — same ubrania to około 140 rysunków dla jednej postaci, a każdy nowy ruch dokłada kolejne; ruchy walki przeszłyby na nią tylko w części
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „6 c” (druga lista)
- Q2. Ile wersji powstaje i czy mag i wilk idą parami?
  - Answer: trzy style, w każdym mag i wilk. Mariusz może wziąć maga z jednego, a wilka z drugiego. Rzemieślnik powstaje potem w stylu wybranego maga, a niedźwiedź i lis w stylu wybranego wilka.
  - Not chosen:
    - pięć stylów w parach — prawie dwa razy więcej rysowania i oglądania
    - trzech magów i trzy wilki, każdy we własnym stylu — postacie i zwierzęta prawie na pewno zostaną w dwóch różnych stylach
  - Source: doradca dnia za Mariusza, 2026-12-23: „7 a” (druga lista); potwierdził sam Mariusz, 2026-12-23: „3. a”. Regułę z ostatniego zdania dopisał agent, a przyjął tylko doradca, tą samą odpowiedzią; w krótkim pytaniu do Mariusza jej nie było, więc on jej jeszcze nie potwierdził
- Q3. Jaką założoną rzecz pokazuje każda wersja maga? (odpowiedź o założonej rzeczy)
  - Answer: kaftan. Zakrywa najwięcej i rusza się przy każdym schyleniu, więc jest najtrudniejszą próbą. Jest z włókna, bo to pierwszy kaftan, jaki gracz może zrobić.
  - Not chosen:
    - broń w ręce — nie wiadomo, czy ubranie zakryje strój początkowy; gdy walka wejdzie wcześniej, broń i tak będzie widać w ciosie
    - czapka — prawie niczego nie sprawdza
  - Source: doradca dnia za Mariusza, 2026-12-23: „8 a” (druga lista); potwierdził sam Mariusz, 2026-12-23: „3. a”. Że kaftan jest z włókna, dopisał agent, a przyjął tylko doradca, 2026-12-23: „Pięć dopisanych rzeczy może zostać.”
- Q4. Jak duży jest nowy mag i wilk? (odpowiedź o wielkości)
  - Answer: jak dziś, z różnicą kilku pikseli. Pasuje do drzew, ogniska i pozostałych postaci, a ubrania na telefonie są drobne.
  - Not chosen:
    - więksi o około jedną czwartą — do zadania 5 pozostałe postacie i zwierzęta są przy nich za małe, a miejsca przy rzeczach w scenie trzeba ustawić od nowa
    - różne wielkości w różnych wersjach — Mariusz porównuje naraz styl i wielkość, więc nie wiadomo, co zdecydowało
  - Source: doradca dnia za Mariusza, 2026-12-23: „9 a” (druga lista); potwierdził sam Mariusz, 2026-12-23: „3. a”
- Q5. Mariusz wybrał jedno z dwojga, a o drugie prosi jeszcze raz. Co wchodzi do gry? (pytanie wspólne z zadaniem 5)
  - Answer: zadanie czeka na decyzję o każdym i wchodzi raz. Przy drugiej prośbie o nowe wersje tej samej postaci agent pyta Mariusza, czy wprowadzić resztę osobno. Słowa „zostaje obecny” kończą sprawę i nie ma na co czekać.
  - Not chosen:
    - wybrane wchodzą od razu, reszta idzie do nowego zadania — przy każdym podziale nowe zadanie i nowy przegląd, a ubrania i tak czekają, dopóki nie zmieni się plan
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „10 a” (druga lista)
- Q6. Gdzie Mariusz ogląda warianty? (pytanie wspólne z zadaniem 2, tam Q1)
  - Answer: na stronie przeglądu, na komputerze, na którym powstaje gra, a do wyboru także na jej kopii na labie Mariusza (`lab.mariusznazar.com`), otwieranej linkiem na telefonie. Kopię wrzuca się dopiero, gdy Mariusz o nią poprosi albo się na nią zgodzi; nie robi tego żaden cykl zadania. Kto zna link, ten zobaczy szkice.
  - Not chosen:
    - tylko na komputerze — na telefonie widać rysunek dopiero w grze, po wyborze
    - w samej grze, pod adresem widocznym tylko dla konta Mariusza — warianty trafiałyby na serwer gry przed wyborem, więc każdą partię szkiców trzeba by najpierw scalić, i dochodzi pilnowanie dostępu
    - na komputerze, z telefonem w tej samej sieci domowej — działa tylko w domu i tylko gdy polecenie jest uruchomione, a zapora Windows może wymagać zgody
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „6 b. Kopię na lab wrzuca się dopiero, gdy Mariusz o nią poprosi albo się na nią zgodzi, nie samo z siebie.” (pierwsza lista)
- Q7. Co dzieje się z niewybranymi wariantami? (pytanie wspólne z zadaniem 2, tam Q2)
  - Answer: znikają z repozytorium w tej samej zmianie, która wprowadza wybrany rysunek do gry. Dopóki Mariusz nie wybierze, wszystkie zostają, także gdy poprosi o kolejne. Gdy żaden go nie przekona, w grze zostaje dzisiejszy rysunek, a warianty znikają dopiero, gdy powie, że żadnego nie chce.
  - Not chosen:
    - zostają na stronie na stałe, oznaczone jako odrzucone — przy każdej zmianie sceny trzeba pilnować, żeby stare szkice dalej się rysowały, a strona rośnie z każdym wyborem
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „D6 a” (pierwsza lista)
- Q8. Kiedy praca czeka na wybór Mariusza? (pytanie wspólne z zadaniem 5)
  - Answer: przed scaleniem: „Warianty postaci, zwierząt i rzeczy ogląda się przed scaleniem, z gałęzi zadania, które je narysowało, więc strona ma działać z każdego katalogu roboczego repozytorium.”
  - Source: dokument zadania 2, `strona_przegladu_rysunkow_loop2.md`, *Context*, sha256 27e485e4db12 (zdanie stoi bez zmian w przyjętej wersji 37311c5eec12); cytat przyjęty jako odpowiedź: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „cytat z dokumentu zadania 2 przyjęte” (druga lista)
- Q9. Mariusz wybrał własnego maga, a wilka zostawił obecnego, albo odwrotnie. Co rysuje zadanie 5? (pytanie zadania 5; tu wynika z niego treść prośby o wybór)
  - Answer: to, co ma wzór: po wyborze maga rzemieślnika, po wyborze wilka niedźwiedzia i lisa. Reszta zostaje obecna, chyba że Mariusz sam poprosi, więc prośba o wybór w tym zadaniu mówi mu, że może. Odrzucenie samego maga odsyła do niego zadanie 9, bo ubrania widać tylko na własnych postaciach.
  - Not chosen:
    - to, co ma wzór, a o pozostałe agent pyta przed startem zadania 5 — to samo pytanie wraca później
    - wszystkie trzy, w stylu tego jednego — możliwa praca w stylu, którego Mariusz przy drugim nie chciał
    - całe zadanie 5 wraca do Mariusza — czeka też to, co ma wzór
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „12 d” (druga lista)
- Q10. Co postać trzyma w ręce, gdy uderza? (pytanie zadania 6; tu wynika z niego poprawka wielkości broni)
  - Answer: tę rzecz, którą uderza, na czas ciosu. Pięć małych rysunków broni powstaje w zadaniu 6. Gdy wybrany mag wymaga innej ich wielkości, poprawia ją zadanie 4, nie 9.
  - Not chosen:
    - zawsze patyk — postać z włócznią uderza na obrazie patykiem
    - nic, sam ruch ręki — uderzenie trudno odróżnić od innych ruchów, a gdy broń pęknie, nie widać tego
  - Source: że postać trzyma to, czym uderza: doradca dnia za Mariusza, 2026-12-23: „4 a” (druga lista); potwierdził sam Mariusz, 2026-12-23: „4. a, chociaż nie rozumiem b”, gdzie b znaczyło walkę dopiero po wyborze postaci. Kto poprawia wielkość: tylko doradca dnia, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „4 a: gdy wybrany mag będzie wymagał innej wielkości broni, poprawia ją zadanie 4, nie 9.”
- Q11. Czy ruch dorysowany postaci albo zwierzęciu, których rysunek Mariusz już wybrał, wchodzi do gry bez ponownego pytania? (pytanie wspólne z zadaniem 5)
  - Answer: tak, na stałe, także w zadaniach 5, 7 i 8 i przy nowych czynnościach z projektu 3. Prośba o scalenie pokazuje go w ruchu, a Mariusz może kazać go zmienić. Gracze mogą przez to zobaczyć źle dorysowany ruch przed Mariuszem.
  - Not chosen:
    - tylko w tym zadaniu — każde późniejsze zadanie z nowym ruchem pyta od nowa albo zgaduje
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „3 a” (lista dodatkowa)
- Q12. Czy postacie i zwierzęta mają się różnić sylwetką także na późniejszych rysunkach? (pytanie zadania 5; tu wynika z niego warunek dla wariantów)
  - Answer: tak, na stałe: „Postacie różnią się od siebie sylwetką, a nie samym kolorem, i tak samo zwierzęta”. Następna postać nie może więc być magiem w innych kolorach. Do przewodnika wyglądu wpisuje tę zasadę zadanie 5.
  - Not chosen:
    - tylko w zadaniu 5 — następna postać może się zlewać z obecnymi
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „4 a” (lista dodatkowa)
- Q13. Kto poprawia broń, która nie pasuje do wielkości wybranego rzemieślnika? (pytanie zadania 5; tu wyznacza granicę poprawki z Q10)
  - Answer: zadanie 5, a w ręce maga broń wygląda potem tak jak przedtem. Jedna broń może więc mieć dwie wielkości.
  - Not chosen:
    - zadanie 9 — do tego czasu rzemieślnik uderza źle dopasowaną bronią
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „5 a” (lista dodatkowa)

- Q14. Co robimy, gdy wybrany mag albo wilk jest słabo widoczny nocą na telefonie?
  - Answer: agent ogląda nocą każdą wersję, zanim Mariusz wybiera, i poprawia słabo widoczną jeszcze przed pokazaniem. Jeśli mimo to wybrany rysunek jest nieczytelny po dorysowaniu ruchów, wykonawca poprawia światło sceny, tylko na mapach z nocą, i pokazuje w prośbie o scalenie zrzut tej samej mapy przed zmianą i po niej. Samego rysunku nie rusza bez Mariusza. Gdy światło nie pomaga, scalenie czeka na jego słowo. Zmiana światła zmienia też wygląd nocnego krajobrazu.
    - Przed wyborem działa to wtedy, gdy mapa z nocą jest już na `main` albo na gałęzi zadania 3. Jeśli jej nie ma, prośba o wybór mówi, że nocne sprawdzenie nastąpi później i sprawa może wrócić do Mariusza.
    - Przed scaleniem działa to tylko wtedy, gdy zadanie 3 jest już scalone. W przeciwnym razie noc sprawdza zadanie 3, już na nowych postaciach.
    - Mariusz jeszcze nie odpowiedział, czy noc w ogóle będzie. Gdy wybierze mapy bez nocy, to samo dotyczy najciemniejszej pary pory dnia i pogody, jaka zostanie.
  - Not chosen:
    - scalić i opisać problem w prośbie — gracze dostają postać, której nocą nie widać, a wymaganie z zadania 3 przestaje być spełnione
    - zawsze wracać do Mariusza — drugie czekanie także wtedy, gdy wystarczyłoby rozjaśnić światło
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „1 a” (ostatnia lista) i „światło wykonawca poprawia tylko na mapach z nocą, a w prośbie o scalenie pokazuje zrzut tej samej mapy przed zmianą i po niej. Mariusz jeszcze nie odpowiedział, czy noc w ogóle będzie; gdyby wybrał wariant bez nocy, ten punkt dotyczy najciemniejszej pary, jaka zostanie.”; o prośbie i o gałęzi zadania 3, przy przyjęciu dokumentu tego samego dnia, też jeszcze niepotwierdzone przez Mariusza: „ma mówić Mariuszowi wprost, czy warianty były już sprawdzone w nocy, a jeśli nie, że nocne sprawdzenie nastąpi później i sprawa może do niego wrócić. Jeśli mapa z nocą jest już wtedy na gałęzi krajobrazów, cykl sprawdza na niej warianty przed prośbą.”
- Q15. Ile nowych wersji powstaje, gdy Mariusz prosi o kolejne i nie podaje liczby?
  - Answer: znów trzy, chyba że poda liczbę albo wskaże, co zmienić w jednej wersji. Wtedy powstaje ta jedna, obok starej, i liczy się to jako prośba o nową wersję. Mogą przez to powstać o dwie za dużo.
  - Not chosen:
    - agent za każdym razem pyta o liczbę — dodatkowe pytanie i czekanie
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „2 a” (ostatnia lista)

## Context

- Definicja: `definicja_projektu_5_loop2.md`, sha256 a01e8053bc6b, odcisk 381f2098. Plan: `plan_projektu_5_loop2.md`. Kod i fundament czytane przy main 80866e7c, a strona przeglądu przy zapisie 2a75db40 jej gałęzi, `task/strona-przegladu-rysunkow`.
- Mariusz zatwierdził definicję przed jej zmianami z 2026-12-23. Zmiany przyjął za niego doradca dnia, a on sam potwierdził z nich tylko część. Brzmienia D-271 i D-540, z których korzysta to zadanie, zmiany nie ruszyły.
- Zadanie niesie z *In scope* część pozycji 5 i przygotowuje pozycję 6.
- **Kiedy cykl rusza.** Nowa scena (zadanie 1) jest już na main 80866e7c. Na scalenie strony przeglądu (zadanie 2) rysowanie nie czeka: „tak, żeby rysowanie wersji mogło ruszyć przed scaleniem strony” (doradca dnia, 2026-12-23, po słowach Mariusza z tego dnia: „pchać tyle naraz, ile się da, może być drożej, byle szybciej”).
  - Start: od zapisu 2a75db40 gałęzi `task/strona-przegladu-rysunkow` albo od późniejszego. To pierwszy zapis, w którym są miejsce na warianty, jego opis i program, który je sprawdza. Dalsze zapisy tej gałęzi cykl dołącza zwykłym scaleniem (merge). Zapisów, z których to zadanie skorzystało, zadanie 2 już nie przepisuje (rebase, amend), a do `main` wchodzi scaleniem, które je zachowuje, nie jednym zbiorczym zapisem (squash). Sesja zadania 2 potwierdziła to 2026-12-23. Program sprawdzający warianty, `scripts/drawing-variants.mjs`, może się jeszcze zmienić po przeglądzie. Tak samo zadanie 3 pracuje na zapisie 62c32fa5.
  - Nowe decyzje cykl numeruje od D-640.
  - Od razu da się zrobić pozycje 1–3 *To do* i ułożyć pliki wariantów w ich miejscu (4). Do obejrzenia pojedynczych klatek przed powstaniem strony służy skill `loop2-scene-art`.
  - Oglądanie wariantów na stronie (4) i prośba o wybór (5) czekają, aż strona działa na gałęzi tego zadania. Przy zapisie 2a75db40 jeszcze jej nie ma: są lista rysunków, tempo klatek i program sprawdzający warianty, a rysowanie na stronie, polecenie `npm run drawings`, serwer i sama strona są dopiero w planie cyklu zadania 2 (kroki 8, 9 i 12–14).
  - Pozycje 6–10 czekają na wybór Mariusza, na scalenie zadania 2 i na aktualny `main`.
  - Do kroku 12 cyklu zadania 2 sprawdzenie fundamentu przechodzi na tej gałęzi tylko z przełącznikiem `--skip-test-citations`, bo wpisy podają testy, których jeszcze nie ma. Pełny `npm test` nie może więc być wcześniej zielony.
- **Miejsce i kształt wariantów** (`assets/sprite-variants/README.md` i `scripts/drawing-variants.mjs`, zapis 2a75db40):
  - Mag leży w `assets/sprite-variants/characters/elementalMage/<podpis>/`, a wilk w `assets/sprite-variants/creatures/wolf/<podpis>/`. Podpis ma tylko litery bez polskich znaków, cyfry i łączniki, nie zmienia się, a podpisu usuniętego wariantu nie dostaje inny, dopóki wybór jest otwarty. Podpisy `1`, `1-kaftan`, `2` strona ustawi w tej kolejności.
  - Każdy ruch to jeden plik PNG z klatkami obok siebie: `idle.png`, `run.png`, `bend.png` i `death.png` maga, `idle.png`, `run.png`, `bite.png` i `death.png` wilka. `variant.json` podaje w `frames` liczbę klatek każdego ruchu, także gdy jest jedna, a u wilka w `sink`, o ile pikseli dolna krawędź klatki leży pod linią ziemi, gdy to nie 0.
  - Brakujący ruch strona pokaże jako podpisaną lukę. Każdy inny plik zatrzyma polecenie: materiał, z którego powstał wariant, nie może więc leżeć w tym katalogu, a ruchu, którego dane gry jeszcze nie znają, nie da się pokazać, dopóki nie wejdzie do nich z innym zadaniem.
  - PNG z dodatkowymi danymi poza pikselami też zatrzymuje polecenie (`scripts/png-check.mjs`).
- **Jak strona pokaże warianty** (`src/browser/drawings/drawings-list.ts` i `motion.ts`, zapis 2a75db40):
  - Środek klatki staje w jednym miejscu, a jej dolna krawędź na linii ziemi (u wilka niżej o `sink`). Postacie patrzą w prawo, zwierzęta w lewo, a śmierć postaci jest szara.
  - Klatka trwa 160 ms, a cały bieg i cały upadek zwierzęcia 300 ms, tak jak w grze. W jednym rzędzie wariant o mniejszej liczbie klatek czeka na ostatniej, aż skończy najdłuższy. Bieg maga trwa w grze 640 ms, więc z jego sześciu klatek widać cztery pierwsze.
  - Rząd, który nie mieści się na szerokość, przewija się w bok (dokument zadania 2, *To do* 8). Rząd maga ma siedem pozycji: obecnego, trzy warianty i trzy z kaftanem.
- Warianty ogląda się z gałęzi zadania, przed scaleniem (dokument zadania 2, *Context*). Każde scalenie do `main` od razu aktualizuje grę na serwerze (dziennik planu, 2026-12-23).
- Dzisiejsze rysunki (`src/browser/sim/data/scene.ts`, `SCENE_MAGES` i `SCENE_CREATURES`): mag ma klatki 64 × 64 px, 4 stania, 6 biegu, 4 schylania i 6 upadku, razem 20; wilk 64 × 32 px, 1 stania, 5 biegu, 5 gryzienia i 4 upadku, razem 15. Stojący mag ma 25 × 32 px, stojący wilk 63 × 31 px, stojący rzemieślnik 15 × 30 px (pomiar `sheet-frames.mjs measure`, 2026-12-23).
- Miejsca, które liczą się od rysunku maga: `SCENE.mageMiddle`, `clearingX` i `rightEdgeX`, `SCENE_FIGHT.mageFigure` i `gap` (odstęp od zwierzęcia i od spotkanej postaci), `mageAt` ogniska i rekwizytów, `mageFaces` rekwizytów, `SCENE_EFFECTS.body` i `feet`, `SCENE_MOMENTS.discovery.centreX`, `CAMP` i `CHARACTER_FIGURE` w `src/browser/sim/data/scene.ts`; wycinki małych obrazków to wartości `--portrait-*` i `--character-tile-*` w `src/browser/tokens.css`, liczone dla czterech klatek po 64 px, a wysokość plakietki to `BADGE_LIFT`, 0,56 wysokości klatki, i poświata Otuliny to `GLOW`, osobno dla postaci stojącej i leżącej, w `src/browser/view/scene-timeline.ts`. Te liczby są dziś wspólne dla maga i rzemieślnika. Linią stóp jest dolna krawędź klatki.
  - Miejsce spotkanej postaci (`src/browser/view/scene-archetype.ts`) zakłada, że klatki obu postaci są równie szerokie. Gdy nowy mag ma klatkę innej szerokości, trzeba zmienić i to.
  - Od rysunku wilka liczy się `SCENE_FIGHT.sink.wolf`; wartość `sink` z opisu wybranego wariantu trzeba tam przenieść.
  - Kod rysujący poznaje postać po adresie pliku (`CHARACTER_HREFS` w `src/browser/view/stage-things.ts`), żeby położyć pod nią poświatę Otuliny. Adresy bierze z `SCENE_MAGES`, więc mag z gotowych klatek działa bez zmiany, a mag, którego gra składałaby z kilku obrazków, już nie.
  - Nazwy plików `mage-*.png` i `wolf-*.png` albo ich liczby klatek podają też testy w `tests/view/` (sceny, Siedziby, ekranu Postać i karty wysyłania na wyprawę) i `tests/agent_workflow/test_scene_art_sheet_frames.py`.
- **Pliki, które zmieniają też sąsiednie zadania**; kto scala jako drugi, godzi obie zmiany:
  - zadanie 2: `src/browser/view/scene-timeline.ts` i `stage-things.ts`, `tests/view/scene-picture.test.mjs`, `foundations/decisions.md`, `foundations/invariants.md` i `foundations/part_map.md`, `guidelines/styleguide-browser-view.md`, skill `loop2-scene-art` w obu kopiach i `README.md`. To zadanie dołącza je z gałęzi strony, więc godzi je na bieżąco;
  - zadanie 3: `src/browser/sim/data/scene.ts`, `src/browser/tokens.css` (światło), D-271 i D-415, przewodnik wyglądu, skill `loop2-scene-art`, `README.md` i `tests/view/icons.test.mjs`;
  - zadanie 6: `src/browser/sim/data/scene.ts`, `scene-timeline.ts`, `stage-things.ts` i `scene-fight.ts` w `src/browser/view/`, `assets/sprites/` z obrazkami maga i wilka, D-271, przewodnik wyglądu i `README.md`. Jego cykl czeka na scalenie zadań 3, 11 i 12;
  - zadania 12 (ruch opisany osobno od rysunku) i 14 (rekwizyty zasobów): `src/browser/sim/data/scene.ts`, a najbardziej narażony na zderzenia jest `src/browser/view/scene-timeline.ts`. Oba wydzieliła zmiana planu z 2026-12-23 i mogą biec obok tego zadania. Sposób opisywania ruchu i rzeczy w ręce daje po niej zadanie 12, więc gdzie ten dokument mówi o sposobie opisywania ruchu z zadania 6, chodzi o zadanie 12.
- Rzeczy, które dziś da się założyć (`src/browser/sim/data/items.ts`): czapka z włókna, kaftan z włókna, ze skóry i z futra, nogawice z włókna, tarcza ze skóry, nosidło ze skóry, a w ręce broń i narzędzia, na przykład włócznia. W grze widać je na postaci dopiero po zadaniu 9.
- W próbie three.js (`a trial directory outside the repository`, pliki `src/browser/view/stage-puppet.ts` i `stage-poses.ts`) mag był złożony z części: nogi z szatą, tułów z brodą, kapelusz i dorysowane ręce, a jeden opis ruchu poruszał nimi o całe piksele. Wilk brał gotowe klatki paczki do biegu, gryzienia i upadku, a oberwanie wyszło z klatek, które już miał: przesuniętych, przechylonych i rozjaśnionych. Części maga wycięto tam z obrazka paczki, więc nie są własnym rysunkiem. Katalogu nie wolno zmieniać.
- Strój rzemieślnika jest dziś osobną warstwą nad każdą klatką, a skrypt łączy je w gotowe pliki przed zapisaniem zmiany w gicie (D-539).
- Do scalenia zadania 5 obok własnego maga stoi rzemieślnik z paczki, a obok własnego wilka niedźwiedź i lis z paczki; definicja przyjmuje, że style są przez pewien czas mieszane (D-271, *Rationale*).
- Obraz za kartą logowania dalej pokazuje dzisiejszego maga, bo D-271 w brzmieniu z definicji zostawia go bez zmian.
- Walka (zadanie 6) nie czeka na wybór maga i wilka (doradca dnia za Mariusza, 2026-12-23: „5 a” z drugiej listy; potwierdził sam Mariusz, 2026-12-23: „4. a, chociaż nie rozumiem b”), więc może wejść przed tym zadaniem albo po nim. Gdy wejdzie wcześniej, Mariusz widzi warianty maga także w ciosie, z bronią w ręce.
- Zadania 6, 7 i 8 dokładają ruchy równolegle: „w zadaniach 4–8 ten, kto scala jako drugi, daje każdy ruch postaciom i zwierzętom, które są wtedy w grze, i sprawdza go na nich” (dziennik planu, 2026-12-23).
- Różnice między wariantami (*To do* 1), opis stylu w przewodniku (9), zamknięcie zadania po odrzuceniu obojga i scalenie bez ponownego pytania (7) oraz zdanie o ubraniach w prośbie (5) zaproponował agent; przyjął je doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „Propozycje W1–W6, M1–M5 i R1–R5 […] przyjęte”.
- Scalenie bez ponownego pytania świadomie zawęża zasadę, że Mariusz wybiera z wersji pokazanych w ruchu: ruchów dorysowanych po wyborze nie widział przed scaleniem (Q11). Doradca dnia dodał, 2026-12-23: „prośba o scalenie pokazuje w ruchu to, co dorysowano po wyborze, żeby Mariusz mógł to łatwo zmienić”.
- Bez pytania o decyzję agent dopisał pięć rzeczy: kaftan z włókna (Q3), brak innych rysowanych ubrań i sprawdzenie miejsca na nie (*To do* 3), kaftan zostający dla zadania 9 (7), rzemieślnika bez zmian (6) i wpisywanie do spisu decyzji tylko tego, co dotyczy rysunku, który wszedł, z przeniesieniem zasady z Q11 po odrzuceniu obojga (7 i 10). Przyjął je doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „Pięć dopisanych rzeczy może zostać.”
- Usunięcie dzisiejszych plików maga i wilka nie psuje testu kolorów stroju rzemieślnika: wszystkie 10 kolorów stroju jest też w obrazkach polany i skrzyni (`camp-clearing.png` i `chest.png`; policzone na plikach przy main 80866e7c).
- Noc: ani na `main`, ani na gałęzi strony nie ma jeszcze map z nocą, a strona daje do wyboru tylko las w dzień. Zadanie 3, które noc wprowadza, biegnie równolegle od zapisu 62c32fa5. Jeśli prośba o wybór otworzy się, zanim mapa z nocą będzie choć na jego gałęzi, Mariusz wybiera z wersji, których nikt nie oglądał nocą, i prośba mu to mówi (*To do* 5). Gdy zadanie 3 scali się, zanim wejdzie to zadanie, noc sprawdza się przed scaleniem tego (*To do* 7), a gdy później, sprawdza ją zadanie 3 (Q14).
- „gdy Mariusz odrzuci własnego maga i wilka, zadania 5 i 9 wracają do niego — ubrania widać tylko na własnych postaciach” (dziennik planu, 2026-12-23).
- Lista autorów w grze: `PACK_CREDITS` w `src/browser/view/credits.ts`. O paczce LPC Wolf mówią też fakt `lpc-wolf-licence`, niezmiennik `sprite-credits`, tabela „External context” w `foundations/part_map.md` i testy w `tests/view/icons.test.mjs`.
- Wytyczne do przeczytania: `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-node-script.md`, gdy powstaje skrypt, `guidelines/testing.md` i `guidelines/styleguide-browser-view.md`. Każda dotykana część ma swoje wytyczne.

## Questions carried to cycle

- Plan nie przypisuje temu zadaniu żadnego otwartego pytania definicji.
- Jak z części maga powstaje to, co widać: gra składa je sama czy skrypt robi z nich wcześniej gotowe klatki. Wiążą: Siedziba, ekran Postać i scena pokazują tego samego maga z tych samych plików, a ubrania i opisane ruchy zadania 6 dają się na niego nałożyć. D-550 wymienia jako naruszenie „a figure of the scene put together in code while Siedziba shows it from a file”, więc jeśli gra składa maga sama, robi to wszędzie. Na stronie przeglądu wariant i tak stoi w gotowych klatkach. Jeśli zadanie 6 jest już scalone, cykl bierze jego sposób opisywania ruchu.
- Gdzie leżą materiały, z których powstają pliki wariantów, a potem wybranego maga i wilka, jeśli gra nie bierze ich wprost, i kaftan wybranego maga. Wiążą: w `assets/sprite-variants/` każdy plik poza ruchami i opisem zatrzymuje stronę; `assets/sprites/` trzyma tylko to, co bierze gra, bo stamtąd kopiuje je budowanie, a D-539 mówi dziś tylko o warstwach stroju.
- Czy wybrany mag potrzebuje innego wycinka na małych obrazkach postaci, czy wystarczy ustawić go w klatce tak jak dzisiejszego.
- Do której gałęzi skierować prośbę o wybór, dopóki zadanie 2 nie jest scalone, żeby było w niej widać zmiany tego zadania, a nie całą stronę przeglądu.

## Human actions

none

## Decisions in play

Obecne decyzje są cytowane z `foundations/decisions.md` przy main 80866e7c, decyzje strony przeglądu z jej gałęzi przy zapisie 2a75db40, a brzmienia z definicji spod tych samych nagłówków, odcisk 381f2098.

### D-271 — Where do the scene's pictures come from?

Z definicji. To zadanie wpisuje trzy pierwsze akapity poza częściami innych zadań: słowa „what they wear” dokłada zadanie 9, zdania o krajobrazach zadanie 3, zdanie o ruchu dorysowanym do postaci z paczki zadanie 6, a słowa o własnych rysunkach rzeczy zadanie 6, które rysuje broń (Q10), gdy wejdzie przed tym zadaniem. Ostatni akapit, o tym, co widok rysuje bez pliku, wpisało już zadanie 1, a słowo o pogodzie dokłada w nim zadanie 3. Kto scala jako drugi, bierze brzmienie po pierwszym. Nazwa paczki LPC Wolf stoi we wpisie tylko wtedy, gdy gra dalej ma jej obrazek.

> The game's own drawings are the source of its pictures: the characters, what they wear, the creatures, the things, the plants and the landscapes, drawn in the spirit of the pictures of the pack Pixel Crawler and traced from no picture of a pack; only a movement a kept figure of a pack lacks is drawn from that figure. A picture of a pack the game already uses — Pixel Crawler, LPC Wolf, „[LPC] bears, deer, lions and more” and Smoke & Fire Animated Particle [16x16] — stays until the human chooses the own drawing that takes its place from variants shown in motion beside it, and no further pack comes in.
>
> Every picture is kept in `assets/sprites/` outside the directory the account and save server serves and copied into it when the application is built, and a sprite file holds pixels alone. The game credits each pack whose licence asks for a credit as long as a picture of that pack, or one altered from it, stands in the game.
>
> The picture of each region on the screen Mapy and at the top of the page of a map, the clearing of Siedziba with its chest, one still picture whatever it holds, and the picture behind the login card stay as they are, composed of the pictures of Pixel Crawler, the regions differing by their pictures and Pustkowie standing on dry ground.

Z obecnej D-271 znikają zdania, które przestają być prawdą, także w jej *Verification* i *Rationale*, między innymi te, i tylko gdy wchodzi rysunek, o którym mówią:

> […] the game takes the pack LPC Wolf under its licence CC BY 3.0 […] and the mage of the scene is the mage of Pixel Crawler.

Akapit obecnej D-271 o rzemieślniku zostaje, dopóki zadanie 5 nie wprowadzi własnego, ale w nowym brzmieniu. Dotychczasowe przeczyłoby zdaniu, że do postaci z paczki dorysowuje się tylko brakujący ruch. Wpisuje je to z zadań 4 i 6, które wejdzie pierwsze (doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: propozycja R2 przyjęta). Zmienia się tylko początek i koniec pierwszego zdania:

> Until the human chooses the craftsman's own drawing, the craftsman of the scene is the base character of Pixel Crawler in its sheets of standing, running, gathering and dying, with an outfit drawn by hand as a layer of its own over each frame, in colours of the palettes of the packs, the one exception to the rule that only a missing movement is drawn from a figure of a pack. A script joins the body and the outfit into the craftsman's sprite files before the game takes them (D-539), so that the game draws them as it draws the mage's, and each frame stands in the frame of the scene as the mage's does.

Drugie zdanie porównuje rzemieślnika z magiem z paczki. Gdy wchodzi własny mag, cykl sprawdza oba porównania („as it draws the mage's”, „as the mage's does”) i usuwa to, które przestało być prawdą.

### Brzmienia z innych zadań, których to zadanie nie wpisuje, a które je wiążą

- „D-415 — Who picks the colours and the drawings of the scene, and who judges whether an effect is seen?” (na `main`, wpisało zadanie 1): „A picture of a pack — of a character, a creature, a thing or the forest — gives way only to a drawing the human chose (D-271).” Do tej decyzji to zadanie dopisuje jedno własne zdanie, o ruchu dorysowanym po wyborze: wiersz 4 tabeli w *Settlements to record*. Poprawkę światła na mapach z nocą (Q14) wykonawca robi na podstawie innego jej zdania: „The maker of a change to the scene picks the colours of its light, its effects and its frost”; słowa „its weather” dokłada w nim zadanie 3.
- „D-550 — What draws the scene of a map run?” (na `main`, wpisało zadanie 1): „Siedziba, the screen Postać and the scene show a figure from the same picture files.” Słowa „and what it wears” dokłada zadanie 9.
- „D-540 — Which figure does the scene show?” (wpisuje zadanie 9): „The clothes an archetype starts in are a part of its figure and no item: they take no slot and give no warmth, and a worn item covers them.”
- „D-349 — What size is the scene on the screen of a map run?” (na `main`, wpisało zadanie 1): „the characters, the creatures, the campfire and the props keep equal pixels”. Zastrzeżenie o kamerze stojącej bliżej dokłada zadanie 6.
- „D-315 — Where does the tint of the scene's light stand?” (na `main`, wpisało zadanie 1): „The light and the warmth of the scene fall on everything the scene draws and stand in no picture's file.”
- „D-601 — Where do the variants of a drawing wait, and when do they go?” (z gałęzi zadania 2): „Until the human chooses, the variants of a drawing stand in `assets/sprite-variants/`, outside `assets/sprites/`, and the present drawing stays in the game.” i „The change that brings the chosen variant into the game removes the variants not chosen from the repository. Where none convinces the human, the present drawing stays, and the variants go once the human says none is wanted.”
- „D-600 — What is the drawings page, and what does it show?” (z gałęzi zadania 2): „A copy of it reaches the human's own lab on the web only when the human asks for it or consents, and nothing `npm run build` writes holds the page or a variant of a drawing.” i „The page draws with the scene's own code, so a variant of a drawing looks on it as it looks in the game.”
- „D-273 — How are the files of `assets/sprites/` checked when a build takes them?” (w brzmieniu z gałęzi zadania 2): „Each of them refuses, naming it, a file there whose name ends in `.png` in any case of letters and that is no PNG image of pixels alone, and a permanent test holds that refusal.”

### Obecne decyzje, do których zadanie się stosuje

- D-18: „The game's content — game maps, items, creatures, character skills and their numbers — stands in data files.”
- D-272: „A picture of the game stands behind the login card, in a band at the top of Siedziba, as the scene, as the figure of a character in the header card of Postać, among the tiles of its gear (D-445), on its card on Siedziba and on its tile in the card „Wyślij na wyprawę”, on the strip of each region of Mapy, at the top of the page of a map and at the top of a window of the tutorial that opens a new part of the game.”
- D-316: „What attacks the character stands beside the mage through the minutes of the combat: it runs in from the right edge of the frame and stands on the right of the mage, facing it, or on its left where the mage stands at the right edge, and the mage turns toward it”.
- D-317: „The scene follows the system's setting for reduced motion: the frames stand still”. Każdy ruch ma więc klatkę, na której może stanąć.
- D-319: „The walk of the mage to its place lasts 640 ms and the frames of its sprite change every 160 ms, at every pace”.
- D-320: „Over the mage's head stands a badge on a solid `panel` background”.
- D-322: „the mage falls in the frames of its death sheet, toward the middle of the frame so that it lies inside the picture, and lies grey”.
- D-364: „It faces the prop of what it gathers, as the game's data gives its side”.
- D-389: „The picture band moves as the scene does, the fire in the frames of its flame and each character in the frames of its idle sheet, at the scene's fixed beat with no loop of drawing”.
- D-445: „the same picture as that character in the picture band of Siedziba (D-389), at twice its size, moving in the frames of its idle sheet at the scene's fixed beat with no loop of drawing”.
- D-539: „The layers of an outfit that are drawn by hand for a sprite file lie in `assets/sprite-sources/`, those of the craftsman in its directory `craftsman/`, and no build reads that directory.”
- D-540: „The scene shows the character of the map run by the frames of its archetype, which the game's data name for each archetype.”
- D-554: „Automatic tests hold what the scene is to show, and an agent looks at its appearance in a real browser, in a scene the graphics card draws.”

## Settlements to record

Candidates: 9 shown, 4 accepted — 2026-12-23

Wiersze 1 i 4 powtarzają wybór między pokazanymi drogami. Wiersze 2 i 3 to propozycje agentów. Wszystkie cztery przyjął doradca dnia za Mariusza, 2026-12-23; Mariusz żadnego jeszcze nie potwierdził.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Własny mag jest złożony z części, które ruch przesuwa, a ubranie rysuje się na nie raz, w kilku ułożeniach; własny wilk ma gotowe klatki, a pozę, której w nich brakuje, dorysowuje się. | decision | Q1, z *Not chosen* | Narysowałby maga klatka po klatce, a każde ubranie do każdej klatki od nowa. |
| 2 | Rzemieślnik powstaje w stylu wybranego maga, a niedźwiedź i lis w stylu wybranego wilka; styl obojga opisuje przewodnik wyglądu. | guidelines: styleguide | *To do* 9; Q2, ostatnie zdanie odpowiedzi; propozycja M2 z drugiej listy | Opisałby jeden wspólny styl albo żadnego, a zadanie 5 odgadywałoby go z obrazka. |
| 3 | Dopóki Mariusz nie wybierze własnego rzemieślnika, ręcznie dorysowany strój obecnego jest jedynym wyjątkiem od reguły, że do postaci z paczki dorysowuje się tylko brakujący ruch. | sentence of D-271 | *Decisions in play*, D-271, akapit o rzemieślniku; propozycja R2 z drugiej listy | Zostawiłby stary akapit, a D-271 przeczyłaby sama sobie. |
| 4 | Ruch dorysowany postaci albo zwierzęciu, których rysunek Mariusz już wybrał, wchodzi do gry bez ponownego pytania; prośba o scalenie pokazuje go w ruchu, a Mariusz może kazać go zmienić. | sentence of D-415 | Q11, z *Not chosen* | Zasada zostałaby tylko w tym dokumencie, a każde późniejsze zadanie z nowym ruchem pytałoby Mariusza albo zgadywało, że nie musi. |

## Out of scope

- Własny rzemieślnik, niedźwiedź i lis: zadanie 5.
- Rzeczy założone przez gracza widoczne na postaci w grze: zadanie 9. Tu założoną rzecz widać tylko na stronie przeglądu.
- Nowe ruchy walki, zbierania i pozostałych czynności: zadania 6, 7 i 8.
- Obraz za kartą logowania i ikona wilka na listach.
- Wrzucenie kopii strony na lab.
