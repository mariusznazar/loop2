---
title: "Własny rzemieślnik, niedźwiedź i lis — w stylu wybranego maga i wilka, wybrani przez Mariusza"
status: draft
created: 2026-12-23
updated: 2026-12-23
tags: [zadanie]
related: ["the project's note", "the plan of project 5", "the definition of project 5", "the mage and wolf task"]
---

# Własny rzemieślnik, niedźwiedź i lis — w stylu wybranego maga i wilka, wybrani przez Mariusza

Status: ready for cycle
Project relation: plan item: plan_projektu_5_loop2.md — wlasny-rzemieslnik-niedzwiedz-i-lis
Defect introduced by: none

## Description

### Need

- Cel zadania w planie (wiersz 5): „Rzemieślnik, niedźwiedź i lis stoją w grze w naszym rysunku, wybranym przez Mariusza, w stylu wybranego maga i wilka; gdy któryś go nie przekona, zostaje obecny.”
- Gdy zadanie 4 wprowadzi własnego maga i wilka, obok nich zostaną trzy figury w innym rysunku: rzemieślnik złożony z postaci paczki Pixel Crawler i ręcznie narysowanego stroju oraz niedźwiedź i lis z paczki „[LPC] bears, deer, lions and more”.
- Lis nie ma dziś własnego ugryzienia ani śmierci: gryzie dwiema klatkami chodu na zmianę, a pada jako klatka chodu odwrócona do góry nogami, bo paczka daje mu tylko chód (`README.md`, opis `fox-bite.png` i `fox-death.png`).
- Na rzemieślniku z paczki nie będzie widać założonych rzeczy: zadanie 9 (ubrania i broń noszone na postaci) pokazuje je tylko na postaci, której własny rysunek Mariusz wybrał.

### To do

1. Powstają warianty rzemieślnika, niedźwiedzia i lisa, ale tylko tych figur, które mają wzór: rzemieślnika, gdy w zadaniu 4 Mariusz wybrał własnego maga, a niedźwiedzia i lisa, gdy wybrał własnego wilka (Q3).
   - Figura bez wzoru zostaje obecna i nikt o nią drugi raz nie pyta. Rysuje się ją tylko wtedy, gdy Mariusz sam o nią poprosi; styl podaje wtedy on, a gdy prosi i stylu nie poda, agent o niego pyta.
   - Mariusz może poprosić o nią przed startem tego zadania albo wtedy, gdy ono czeka na jego wybór. W obu przypadkach rysuje ją to zadanie, w tylu wariantach co pozostałe, i czeka także na decyzję o niej.
   - Ile wariantów ma każda figura, mówi odpowiedź na Q2.
   - Każdy wariant to komplet ruchów, które rysunek tej figury ma w grze w chwili tego zadania. Dziś są to: u rzemieślnika stanie, bieg, schylanie i śmierć, u zwierząt stanie, bieg, ugryzienie i śmierć.
   - Ruch, który inne zadanie dołożyło do gry wcześniej, na przykład cios albo unik, należy do kompletu. Rzemieślnik przejmuje go z opisu ruchu. Niedźwiedź i lis przejmują tyle, ile da się zrobić z klatek, które mają, a pozę, której w nich brakuje, dorysowuje się każdemu wariantowi.
2. Każdy wariant spełnia te warunki:
   - figura, która ma wzór, jest w jego stylu: rzemieślnik w stylu wybranego maga, a niedźwiedź i lis w stylu wybranego wilka, tak jak ten styl opisuje po zadaniu 4 przewodnik wyglądu (`guidelines/styleguide-browser-view.md`). Figura bez wzoru, narysowana na prośbę Mariusza, jest w stylu, który on podał. Warianty jednej figury różnią się więc budową, strojem i kolorami, nie stylem;
   - jest rysunkiem gry, nieprzerysowanym z żadnej paczki i niezrobionym z pociętych albo przekolorowanych klatek dzisiejszej figury, także z postaci, na której stoi dzisiejszy rzemieślnik. Żadna nowa paczka nie wchodzi;
   - jest plikiem PNG z samymi pikselami. Światło daje scena, więc w rysunku nie ma cienia rzucanego na ziemię, poświaty ani pory dnia;
   - ma wielkość według tej samej zasady co mag i wilk, liczoną od dzisiejszego rysunku tej figury. Zasadę podaje dokument zadania 4 (`wlasny_mag_i_wilk_loop2.md`, *Questions to settle*, odpowiedź o wielkości);
   - lis gryzie i pada własnym ruchem, nie przestawionymi klatkami chodu;
   - stoi stopami na tej samej linii co mag i mieści się cały w obrazie sceny w każdym miejscu, w którym scena go stawia, zwrócony w obie strony;
   - rzemieślnik różni się od maga, a każde zwierzę od dwóch pozostałych sylwetką, nie samym kolorem (Q6). Każdy wariant porównuje się z figurami, które są wtedy w grze, i z wariantami pozostałych figur.
3. Rzemieślnik jest zbudowany tak jak własny mag z zadania 4, a niedźwiedź i lis tak jak własny wilk (tam odpowiedź o budowie maga i wilka).
   - Na każdy wariant rzemieślnika da się nałożyć czapkę, kaftan, nogawice, tarczę, nosidło i broń w ręce, w każdym jego ruchu. Ubranie, w którym zaczyna, jest częścią rysunku, a założona rzecz je zakrywa.
   - Każdy wariant rzemieślnika pokazuje na stronie przeglądu tę samą założoną rzecz co warianty maga, obok tego samego rzemieślnika bez niej. Rzecz podaje dokument zadania 4 (*Questions to settle*, odpowiedź o założonej rzeczy).
   - Założona rzecz wygląda tak samo jak na wybranym magu: ma ten sam krój i kolory, a przerysowuje się ją na budowę każdego wariantu, bo w grze to jeden przedmiot. Gdy Mariusz nie wybrał własnego maga, a o rzemieślnika poprosił, rzecz jest ta sama, ale jej wygląd rysuje to zadanie, jeden dla wszystkich wariantów rzemieślnika.
   - Innych ubrań to zadanie nie rysuje. Agent, który wariantów nie rysował, sprawdza, że budowa każdego rzemieślnika ma miejsce na pozostałe rzeczy z pierwszego punktu.
   - W grze założonych rzeczy jeszcze nie widać; dokłada je zadanie 9. Niedźwiedź i lis niczego nie noszą.
4. Warianty stoją w miejscu, które zrobiło na nie zadanie 2, poza `assets/sprites/`. Mariusz ogląda je na stronie przeglądu z tamtego zadania, w ruchu, w jednym rzędzie z obecnym rysunkiem, każdy ze stałym podpisem. Rzemieślnik z założoną rzeczą jest na niej osobną, podpisaną pozycją przy swoim wariancie. Kodu strony to zadanie nie zmienia.
5. **Tu cykl, czyli praca agentów nad tym zadaniem, zatrzymuje się i czeka na Mariusza.** Gdy wszystkie warianty są narysowane, przejrzane przez niezależnego agenta i widoczne na stronie, cykl otwiera prośbę o scalenie jako szkic, który czeka na wybór, i na tym staje.
   - Gdy zadanie 3 jest już scalone, agent przed otwarciem prośby ogląda każdy wariant na mapie z nocą, w szerokości telefonu, i słabo widoczny poprawia, zanim zobaczy go Mariusz (Q8).
   - Prośba mówi zwykłymi słowami, jak otworzyć stronę z gałęzi tego zadania, jakie podpisy są do wyboru i że na życzenie może powstać kopia strony do obejrzenia na telefonie. Kopii cykl sam nigdzie nie wrzuca.
   - Prośba nie poleca żadnego rysunku. Wybiera tylko Mariusz: ani wykonawca, ani recenzent, ani doradca dnia nie robią tego za niego.
   - Prośba mówi, że na obecnym rzemieślniku założonych rzeczy nie będzie widać. Gdy którejś z trzech figur zadanie nie rysowało, prośba mówi też której, że Mariusz może o nią poprosić, podając styl, i że wybrane już figury poczekają wtedy na decyzję o niej.
   - Przed wyborem z tego zadania nie scala się nic, więc gracze widzą obecne figury.
   - Inne zadania na wybór nie czekają, poza zadaniem 9. Gdy któreś dołoży w tym czasie ruch, strona pokazuje przy wariantach podpisaną lukę, a wybrany rysunek dostaje ten ruch po wyborze, przed scaleniem.
6. Mariusz decyduje osobno o każdej figurze, którą zadanie narysowało, a zadanie wchodzi raz, gdy zapadła decyzja o każdej z nich (Q1):
   - wybrał wariant: wchodzi do gry, a niewybrane warianty tej figury znikają z repozytorium w tej samej zmianie. Kaftan wybranego rzemieślnika, czyli założona rzecz z punktu 3, zostaje w repozytorium jako materiał dla zadania 9, poza plikami gry (`assets/sprites/`), a ze strony przeglądu znika;
   - prosi o kolejne: dochodzą obok dotychczasowych, z nowymi podpisami, a cykl czeka dalej. Poprawka w jednym wariancie też jest prośbą o nową wersję: poprawiony staje obok starego. Ile nowych powstaje, mówi odpowiedź na Q9. Przy drugiej prośbie o nowe wersje tej samej figury agent pyta Mariusza, czy wprowadzić resztę osobno. Jeśli tak, wybrane wchodzą od razu, a ta figura idzie do nowego zadania, co wymaga zmiany planu;
   - mówi, że figura zostaje obecna: to też decyzja i kończy czekanie na nią. Jej warianty znikają, a jej dzisiejszy rysunek się nie zmienia;
   - zostawia każdą figurę, którą zadanie narysowało: prośba o scalenie zamyka się bez scalania, w grze nic się nie zmienia, a zadanie zamyka się za jego zgodą jako porzucone. Dwie stałe zasady obowiązują także wtedy, więc wpisuje je kto inny: tę z Q10 zadanie 9, jeśli mag albo wilk został wybrany, a tę z Q6 zadanie, które wskaże zmiana planu, bo dziś plan żadnego nie wskazuje.
7. Po decyzji o każdej figurze cykl dołącza aktualną główną gałąź `main`, wprowadza wybrane rysunki, dorysowuje im ruchy, które doszły w międzyczasie, przechodzi przegląd i testy i scala się bez ponownego pytania Mariusza (Q5). Prośba o scalenie wymienia to, co dorysowano po wyborze, i pokazuje to w ruchu, żeby Mariusz mógł to łatwo zmienić.

   Rysunku, który Mariusz wybrał, nie zmienia się bez niego (Q10). Dotyczy to także maga i wilka wybranych w zadaniu 4.

   Gdy zadanie 3 jest już scalone, agent ogląda przed scaleniem każdą wybraną figurę, ze wszystkimi ruchami, na mapie z nocą, w szerokości telefonu. Gdy któraś jest nieczytelna (Q8):
   - wykonawca poprawia światło sceny, tylko na mapach z nocą, a prośba o scalenie pokazuje zrzut tej samej mapy przed zmianą i po niej. Po takiej poprawce ogląda też pozostałe postacie i zwierzęta z gry, bo światło jest wspólne;
   - wybranego rysunku nie zmienia bez Mariusza;
   - gdy światło nie pomaga, scalenie czeka na słowo Mariusza.
8. Wybrany rzemieślnik zastępuje obecnego wszędzie, gdzie gra go pokazuje, z tych samych plików:
   - w scenie, we wszystkich ruchach, także jako postać spotkana na mapie (D-541);
   - w pasku obrazków na górze Siedziby, na karcie postaci w Siedzibie i na jej kafelku w karcie „Wyślij na wyprawę”;
   - na ekranie Postać, w nagłówku i pośród miejsc wyposażenia;
   - na obrazku na górze okna samouczka, które otwiera nową część gry: stoi tam środek paska Siedziby z postaciami z obozu, więc i rzemieślnik, gdy gracz go ma.

   W każdym z tych miejsc rysunek jest w równych pikselach, poza chwilą, gdy kamera przybliża walkę, a poza oknem samouczka widać całą figurę, nieuciętą. W oknie samouczka, które pokazuje tylko środek paska, nic nie ucina jej bardziej niż obecnej. Zapisane gry pokazują nowego rzemieślnika od razu, bo zapis nie trzyma rysunku.

   Gdy zadanie 6 weszło wcześniej i jego broń ma wielkość, która nie pasuje do wybranego rzemieślnika, poprawia ją to zadanie, a w ręce maga broń wygląda dalej tak samo (Q7).
9. Wybrany niedźwiedź i wybrany lis zastępują obecnych w scenie, we wszystkich ruchach: wbiegają, walczą, padają, leżą pokonani na ostatnim obrazie odkrycia albo rozwiązania mapy, odbiegają i stoją przy postaci po jej śmierci.
10. Miejsca i odstępy liczone dziś od starego rysunku dopasowuje się do nowego: gdzie figura staje, odstęp między postacią a zwierzęciem, linię stóp, wysokość plakietki nad głową i wycinek na małych obrazkach. Mag, wilk i każda figura, która zostaje obecna, stoją i wyglądają po tej zmianie tak jak przed nią, poza światłem nocnych map, jeśli trzeba było je poprawić (Q8). Gdy nowa figura potrzebuje innych liczb niż pozostałe, dostaje własne.
11. W tej samej zmianie znikają z `assets/sprites/` pliki zastąpionych figur. Gdy wchodzi własny rzemieślnik, znikają też materiały, z których złożono obecnego (Q4):
    - osiem plików w `assets/sprite-sources/craftsman/` i skrypt `scripts/craftsman-sprites.mjs`;
    - testy w `tests/craftsman-sprites.test.mjs` tego skryptu i kolorów stroju. Dwa testy z tego pliku dotyczą gotowego rysunku: „the standing craftsman lies in columns 16-47 and rows 30-63 of each frame” i „the craftsman's lowest pixel lies on the last row of every frame, the mage's line of feet”. To, czego pilnują — że karty postaci nie ucinają figury i że stoi ona na linii stóp — dalej sprawdza test, z miarami nowego rysunku.

    Gdy rzemieślnik zostaje obecny, a wchodzi własny niedźwiedź albo lis, test kolorów stroju („each colour of the outfit layers is held by a picture of the packs” w tym samym pliku) zostaje i dalej sprawdza kolory paczek: to zadanie wyłącza z niego także własnego niedźwiedzia i lisa, tak jak zadanie 4 własnego maga i wilka.
12. Lista autorów w grze mówi prawdę o tym, co zostało. Dziś jeden wpis, „Niedźwiedź i lis”, obejmuje oba zwierzęta:
    - gdy zostaje jedno, wpis nazywa tylko je i opisuje tylko jego zmiany;
    - gdy nie zostaje żadne, wpis znika razem z paczką „[LPC] bears, deer, lions and more”: z wyliczenia paczek w D-271, z faktu o jej licencji (`lpc-bears-deer-lions-licence`), z niezmiennika `sprite-credits`, z tabeli „External context” w `foundations/part_map.md` i z tabeli przypisań obrazków w `tests/view/icons.test.mjs`. Fakt o podpisie wymaganym przez licencję CC BY 4.0 (`cc-by-4-credit`) znika razem z nią, jeśli nic innego się na nim nie opiera.

    Ikony tych trzech figur na listach (`anvil`, `bear-head`, `fox-head`) to inne obrazki innych autorów i zostają.
13. Do fundamentu, czyli do spisu decyzji i faktów w `foundations/`, i do przewodnika wyglądu wchodzi to, co przy wyborze Mariusza podaje *Decisions in play*, oraz to z tabeli *Settlements to record*, co dotyczy rysunku, który wszedł, albo jest zasadą dla każdego rysunku.

    Zasada, że wybranego rysunku nie zmienia się bez Mariusza (Q10), wchodzi do D-415. W uzasadnieniu tej decyzji (*Rationale*) cykl zaznacza, czyje to słowa: Mariusz potwierdził tylko to, że rysunki wybiera zawsze on, a reszta zasady jest odpowiedzią doradcy dnia. Jeśli Mariusz potwierdzi do tego czasu więcej, uzasadnienie mówi, co.

    Gdy to zadanie wprowadza pierwszą własną postać albo pierwsze własne zwierzę, bo w zadaniu 4 maga albo wilka Mariusz nie wybrał, wpisuje też to, czego zadanie 4 wtedy nie wpisało: jak taka figura jest zbudowana i jaki ma styl.
14. Teksty opisują nowe rysunki:
    - opis obrazków w `README.md`, tabela przypisań obrazków w `tests/view/icons.test.mjs` i komentarze w `src/browser/sim/data/scene.ts`, a linie `decision:` w testach cytują D-271 w nowym brzmieniu;
    - punkty rozdziału „The screen of a map run” w `guidelines/styleguide-browser-view.md` o arkuszach stworzeń i o schylaniu;
    - gdy znikają materiały obecnego rzemieślnika, także wiersz `scripts/craftsman-sprites.mjs` w `guidelines/coding-node-script.md`, pozycja `tests/craftsman-sprites.test.mjs` w `guidelines/testing.md` i w `foundations/part_map.md`, a gdy katalog zostaje pusty, także `assets/sprite-sources/**` tamże.
15. Jeśli zadanie 6 (walka cios po ciosie), 7 (zbieranie) albo 8 (pozostałe czynności) scaliło się wcześniej, także w czasie czekania na wybór, wybrane figury mają jego ruchy, a wykonawca sprawdza je na nich w grze. Jeśli scala się później, robi to ono.

### Acceptance criteria

- W prośbie o scalenie stoją słowa Mariusza o każdej figurze, którą zadanie narysowało, z datą: który wariant wybrał albo że zostaje obecna. Bez nich zadanie się nie scala. Źródło: „wybór rysunków postaci i zwierząt należy do Mariusza, nie rozstrzygaj go” (zlecenie prowadzenia, 2026-12-23); że wybiera zawsze on, potwierdził sam Mariusz tego samego dnia: „3. a”.
- Agent, który wariantów nie rysował, porównał każdy z dzisiejszym rysunkiem tej figury i napisał, że nie jest z niego przerysowany. Źródło: definicja, D-271: „traced from no picture of a pack”.
- Po scaleniu gra jest grywalna: rzemieślnik, niedźwiedź i lis mają obraz w każdej czynności i chwili, które go miały przed zmianą, w obu wielkościach sceny, i na żadnym ekranie nie są ucięci ani przesunięci. Mag, wilk i figury, które zostały, stoją i wyglądają tak jak przed zmianą, poza światłem nocnych map, jeśli trzeba było je poprawić. Źródło: dziennik planu, 2026-12-23: „każde zadanie zostawia po scaleniu grę grywalną”; drugie zdanie dopisał agent, na wzór dokumentu zadania 4.
- Gdy zadanie 3 jest już scalone, wybrane figury i ich ruchy są czytelne na mapie z nocą, w szerokości telefonu, a agent pokazuje to w prośbie o scalenie. Jeśli nie są, w prośbie stoi słowo Mariusza, że mimo to wchodzą. Źródło: Q8 i odpowiedź na pytanie 1 dokumentu zadania 3 (doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza).

### Questions to settle

Żadne pytanie nie dotyczy tego, który rysunek jest lepszy: to wybiera tylko Mariusz, gdy zobaczy warianty.

Na wszystkie pytania odpowiedział doradca dnia, czyli agent, który odpowiadał za Mariusza. *Source* przy każdej odpowiedzi mówi, czyja jest:

- Sam Mariusz potwierdził tylko Q2 i to, że rysunki wybiera on. Odpowiadał na cztery krótkie pytania, słowami „1. a / 2. a / 3. a / 4. a, chociaż nie rozumiem b” (2026-12-23). Trzecie brzmiało w skrócie: trzy style maga z wilkiem, potem po trzy wersje rzemieślnika, niedźwiedzia i lisa; wielkość jak dziś; mag na próbę w kaftanie; wybiera zawsze Mariusz.
- Pozostałe odpowiedzi są tylko doradcy. Mariusz może każdą zmienić.

Numer w cytacie jest numerem z listy pytań, na którą ktoś odpowiadał, nie z tego dokumentu. Doradca dostał pięć list: pierwszą, drugą, dodatkową z pięcioma pytaniami, ostatnią z dwoma o magu i wilku oraz osobną z dwoma o tym zadaniu. Dlatego „1 a” albo „3 a” z różnych list to różne odpowiedzi.

Liczba pierwszych wariantów stoi tylko w odpowiedzi na Q2, a reszta dokumentu do niej odsyła. Wielkość, założoną rzecz i budowę figur podaje dokument zadania 4.

- Q1. Kiedy praca czeka na wybór Mariusza i co wchodzi do gry, gdy wybrał część figur, a o resztę prosi jeszcze raz? (pytanie wspólne z zadaniem 4, tam Q5 i Q8)
  - Answer: czeka przed scaleniem: „Warianty postaci, zwierząt i rzeczy ogląda się przed scaleniem, z gałęzi zadania, które je narysowało, więc strona ma działać z każdego katalogu roboczego repozytorium.” Zadanie czeka na decyzję o każdej figurze i wchodzi raz. Słowa „zostaje obecny” kończą sprawę tej figury. Przy drugiej prośbie o nowe wersje tej samej figury agent pyta Mariusza, czy wprowadzić resztę osobno.
  - Not chosen:
    - wybrane wchodzą od razu, a reszta idzie do nowego zadania — przy każdym podziale nowe zadanie i nowy przegląd, a ubrania i tak czekają, dopóki nie zmieni się plan
  - Source: pierwsze zdanie: dokument zadania 2 (`strona_przegladu_rysunkow_loop2.md`), *Context*, sha256 27e485e4db12; cytat przyjęty jako odpowiedź: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „cytat z dokumentu zadania 2 przyjęte” (druga lista). Reszta: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „10 a” (druga lista)
- Q2. Ile wariantów rzemieślnika, niedźwiedzia i lisa dostaje Mariusz do wyboru?
  - Answer: po trzy każdej figury, którą zadanie rysuje.
  - Not chosen:
    - po dwa, a kolejne na prośbę — o jedną trzecią mniej pracy, ale większa szansa na drugą turę
    - po jednym, a następny po odmowie — za pierwszym razem nie ma z czego wybierać, a definicja mówi o wersjach w liczbie mnogiej
  - Source: doradca dnia za Mariusza, 2026-12-23: „11 a” (druga lista); potwierdził sam Mariusz, 2026-12-23: „3. a”
- Q3. Co to zadanie rysuje, gdy w zadaniu 4 Mariusz wybierze własnego maga, a wilka zostawi obecnego, albo odwrotnie?
  - Answer: to, co ma wzór: po wyborze maga rzemieślnika, po wyborze wilka niedźwiedzia i lisa. Reszta zostaje obecna, chyba że Mariusz sam o nią poprosi; że może, pisze agent w prośbie o wybór w zadaniu 4. Na stałe mogą więc zostać obok siebie nasze postacie i zwierzęta z paczki albo odwrotnie.
  - Not chosen:
    - to, co ma wzór, a o pozostałe agent pyta Mariusza przed startem — to samo pytanie wraca później
    - wszystkie trzy w stylu tego jednego — możliwa praca w stylu, którego Mariusz przy drugim nie chciał
    - całe zadanie wraca do Mariusza — czeka też to, co ma wzór
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „12 d” (druga lista). Że rzemieślnik idzie za stylem maga, a niedźwiedź i lis za stylem wilka, dopisał agent, a przyjął tylko doradca, odpowiedzią „7 a” z tej samej listy; w krótkim pytaniu do Mariusza tej reguły nie było, więc on jej jeszcze nie potwierdził
- Q4. Co dzieje się z materiałami, z których złożono dzisiejszego rzemieślnika, gdy Mariusz wybierze własnego?
  - Answer: znikają z repozytorium: osiem plików, skrypt i jego test. D-539, która każe je trzymać, zostaje wycofana albo skrócona do zdania o miejscu takich materiałów. Dla gracza nic się nie zmienia, a powrót prowadzi przez historię gita.
  - Not chosen:
    - zostają — trzeba utrzymywać skrypt dla rysunku, którego nikt nie widzi
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „Propozycje W1–W6, M1–M5 i R1–R5 […] przyjęte” (druga lista), propozycja R1
- Q5. Czy ruch dorysowany postaci albo zwierzęciu, których rysunek Mariusz już wybrał, wchodzi do gry bez ponownego pytania? (pytanie wspólne z zadaniem 4, tam Q11)
  - Answer: tak, na stałe, także w zadaniach 5, 7 i 8 i przy nowych czynnościach z projektu 3. Prośba o scalenie pokazuje go w ruchu, a Mariusz może kazać go zmienić. Gracze mogą przez to zobaczyć źle dorysowany ruch przed Mariuszem.
  - Not chosen:
    - tylko w zadaniu 4 — każde późniejsze zadanie z nowym ruchem pyta od nowa albo zgaduje
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „3 a” (lista dodatkowa)
- Q6. Czy postacie i zwierzęta mają się różnić sylwetką także na późniejszych rysunkach? (pytanie wspólne z zadaniem 4, tam Q12)
  - Answer: tak, na stałe: „Postacie różnią się od siebie sylwetką, a nie samym kolorem, i tak samo zwierzęta”. Następna postać nie może więc być magiem w innych kolorach. Do przewodnika wyglądu wpisuje tę zasadę to zadanie.
  - Not chosen:
    - tylko w tym zadaniu — następna postać może się zlewać z obecnymi
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „4 a” (lista dodatkowa)
- Q7. Kto poprawia broń, która nie pasuje do wielkości wybranego rzemieślnika? (pytanie wspólne z zadaniem 4, tam Q13)
  - Answer: to zadanie, a w ręce maga broń wygląda potem tak jak przedtem. Jedna broń może więc mieć dwie wielkości.
  - Not chosen:
    - zadanie 9 — do tego czasu rzemieślnik uderza źle dopasowaną bronią
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „5 a” (lista dodatkowa)
- Q8. Co robimy, gdy wybrany rzemieślnik, niedźwiedź albo lis jest słabo widoczny nocą na telefonie? (w zadaniu 4, Q14, to samo pytanie o maga i wilka)
  - Answer: agent ogląda nocą każdą wersję, zanim Mariusz wybiera, i poprawia słabo widoczną jeszcze przed pokazaniem. Jeśli mimo to wybrany rysunek jest nieczytelny po dorysowaniu ruchów, wykonawca poprawia światło sceny, tylko na mapach z nocą, i pokazuje w prośbie o scalenie zrzut tej samej mapy przed zmianą i po niej. Samego rysunku nie rusza bez Mariusza. Gdy światło nie pomaga, scalenie czeka na jego słowo. Zmiana światła zmienia też wygląd nocnego krajobrazu.
    - Działa to tylko wtedy, gdy zadanie 3 jest już scalone. W przeciwnym razie noc sprawdza zadanie 3, już na nowych postaciach.
    - Mariusz jeszcze nie odpowiedział, czy noc w ogóle będzie. Gdy wybierze mapy bez nocy, to samo dotyczy najciemniejszej pary pory dnia i pogody, jaka zostanie.
  - Not chosen:
    - scalić i opisać problem w prośbie — gracze dostają postać, której nocą nie widać, a wymaganie z zadania 3 przestaje być spełnione
    - zawsze wracać do Mariusza — drugie czekanie także wtedy, gdy wystarczyłoby rozjaśnić światło
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „1 a” (ostatnia lista) i „światło wykonawca poprawia tylko na mapach z nocą, a w prośbie o scalenie pokazuje zrzut tej samej mapy przed zmianą i po niej. Mariusz jeszcze nie odpowiedział, czy noc w ogóle będzie; gdyby wybrał wariant bez nocy, ten punkt dotyczy najciemniejszej pary, jaka zostanie.” Doradca odpowiadał na pytanie o maga i wilka; że to samo obowiązuje tutaj, dopisał agent
- Q9. Ile nowych wersji powstaje, gdy Mariusz prosi o kolejne i nie podaje liczby? (pytanie wspólne z zadaniem 4, tam Q15)
  - Answer: znów trzy, chyba że poda liczbę albo wskaże, co zmienić w jednej wersji. Wtedy powstaje ta jedna, obok starej, i liczy się to jako prośba o nową wersję. Mogą przez to powstać o dwie za dużo.
  - Not chosen:
    - agent za każdym razem pyta o liczbę — dodatkowe pytanie i czekanie
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „2 a” (ostatnia lista)
- Q10. Czy ktoś może zmienić rysunek, który Mariusz już wybrał?
  - Answer: nie bez Mariusza, także wtedy, gdy rysunek jest słabo widoczny nocą. Dorysować mu nowy ruch wolno bez pytania (Q5). To samo obowiązuje zadania 7, 8 i 9. Zasada wchodzi na stałe do spisu decyzji (D-415), a wpisuje ją to zadanie. Gdy zamknie się ono jako porzucone, a mag albo wilk został wybrany, wpisuje ją zadanie 9. Późniejsza drobna poprawka wybranego rysunku zawsze czeka więc na Mariusza.
  - Not chosen:
    - zasada tylko w planie i w dokumentach zadań 5, 7, 8 i 9 — po projekcie agent może poprawić wybrany rysunek bez pytania
  - Source: sama zasada: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza, przy przyjęciu dokumentu zadania 4: „Zasadę „wybranego rysunku nie zmienia się bez Mariusza” z punktu 9 wpisz też do dokumentu zadania 5, a do planu jako uwagę dla zadań 7, 8 i 9, żeby późniejsze zadanie jej nie zgubiło.” Punkt 9 to pozycja z listy dopisków agenta do dokumentu zadania 4. Wpis na stałe: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „2 a” (lista o tym zadaniu) i „gdy zadanie 5 zamknie się jako porzucone, a mag albo wilk został wybrany, zasadę wpisuje zadanie 9. Dopisz to do uwagi w planie. W uzasadnieniu D-415 zaznacz, że Mariusz potwierdził tylko to, że wybiera zawsze on; reszta jest odpowiedzią doradcy.”
- Q11. Gdzie Mariusz ogląda warianty? (pytanie wspólne z zadaniem 2, tam Q1)
  - Answer: na stronie przeglądu, na komputerze, na którym powstaje gra, a do wyboru także na jej kopii na labie Mariusza (`lab.mariusznazar.com`), otwieranej linkiem na telefonie. Kopię wrzuca się dopiero, gdy Mariusz o nią poprosi albo się na nią zgodzi; nie robi tego żaden cykl zadania. Kto zna link, ten zobaczy szkice.
  - Not chosen:
    - tylko na komputerze — na telefonie widać rysunek dopiero w grze, po wyborze
    - w samej grze, pod adresem widocznym tylko dla konta Mariusza — warianty trafiałyby na serwer gry, zanim Mariusz wybierze, i dochodzi pilnowanie dostępu
    - na komputerze, z telefonem w tej samej sieci domowej — działa tylko w domu i tylko gdy polecenie jest uruchomione, a zapora Windows może wymagać zgody
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „6 b. Kopię na lab wrzuca się dopiero, gdy Mariusz o nią poprosi albo się na nią zgodzi, nie samo z siebie.” (pierwsza lista)
- Q12. Co dzieje się z niewybranymi wariantami? (pytanie wspólne z zadaniem 2, tam Q2)
  - Answer: znikają z repozytorium w tej samej zmianie, która wprowadza wybrany rysunek do gry. Dopóki Mariusz nie wybierze, wszystkie zostają, także gdy poprosi o kolejne. Gdy żaden go nie przekona, w grze zostaje dzisiejszy rysunek, a warianty znikają dopiero, gdy powie, że żadnego nie chce.
  - Not chosen:
    - zostają na stronie na stałe, oznaczone jako odrzucone — przy każdej zmianie sceny trzeba pilnować, żeby stare szkice dalej się rysowały, a strona rośnie z każdym wyborem
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „D6 a” (pierwsza lista)
- Q13. Na jakim tle i w jakim świetle stoją warianty? (pytania zadania 2, tam Q3 i Q4)
  - Answer: na mapie, którą Mariusz wybiera na górze strony, w jej świetle i pogodzie, przy passie 0 albo wymaganej przez mapę, wybieranej przełącznikiem. Do scalenia zadania 3 jest tylko las.
  - Not chosen:
    - zawsze na zaśnieżonym lesie — jak postać wygląda w innym miejscu, widać dopiero w grze
    - zawsze przy passie 0, bez przełącznika — jak kolory wyglądają w cieple długiej passy, widać dopiero w grze
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „D7 b” (pierwsza lista) i, na osobne pytanie o passę, „b. Strona służy właśnie do wyboru kolorów postaci, a maga i wilka może wybierać przed krajobrazami. Po otwarciu strona pokazuje początek przejścia.”
- Q14. Czy spis decyzji mówi, jak zbudowane są własny rzemieślnik, niedźwiedź i lis?
  - Answer: tak: rzemieślnik z części jak mag, a niedźwiedź i lis z gotowych klatek jak wilk. Zdanie wymienia tylko figury, które naprawdę weszły do gry.
  - Not chosen:
    - spis mówi tylko o magu i wilku — kto później dołoży ubranie albo ruch, musi zajrzeć do kodu
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „1 a” (lista o tym zadaniu) i „zdanie wymienia tylko figury, które naprawdę weszły do gry, tak jak w zadaniu 4”

## Context

- Definicja: `definicja_projektu_5_loop2.md`, sha256 a01e8053bc6b, odcisk 381f2098. Plan: `plan_projektu_5_loop2.md`, wiersz 5. Kod i fundament czytane przy main fd2272d1.
- Mariusz zatwierdził definicję przed jej zmianami z 2026-12-23. Zmiany przyjął za niego doradca dnia, a on sam potwierdził z nich tylko część.
- Od zadania 4 to zadanie bierze: styl wybranego maga i wilka, sposób, w jaki zbudowane są postać i zwierzę, rzecz, którą warianty pokazują jako założoną, zasadę wielkości, kształt danych i plików własnego rysunku, miejsce na jego materiały źródłowe oraz sposób, w jaki Siedziba i ekran Postać go pokazują. Te odpowiedzi stoją w dokumencie zadania 4, sha256 d276977226c3, przyjętym w całości przez doradcę dnia za Mariusza, 2026-12-23. Przed startem cyklu ten dokument porównuje się z tym, co zadanie 4 zostawiło w kodzie.
- Gdy Mariusz odrzuci i maga, i wilka, zadanie wraca do niego, zamiast ruszyć (dziennik planu, 2026-12-23: „gdy Mariusz odrzuci własnego maga i wilka, zadania 5 i 9 wracają do niego”). Jeśli wtedy nie ruszy wcale, zasadę o sylwetkach (Q6) wpisuje zadanie, które wskaże zmiana planu, a zasada z Q10 nie ma czego pilnować, bo ani mag, ani wilk nie jest wybrany. Gdy odrzuci samego maga, a wilka wybierze, to zadanie rysuje niedźwiedzia i lisa, a do Mariusza wraca zadanie 9, bo ubrania widać tylko na własnych postaciach.
- Jest przypadek, którego źródła nie rozstrzygają: Mariusz wybrał tylko wilka, a potem zostawił obecnego niedźwiedzia i obecnego lisa. To zadanie zamyka się wtedy jako porzucone, więc zasadę z Q10 ma wpisać zadanie 9, ale ono wraca do Mariusza, bo nie ma własnej postaci. Jeśli zadanie 9 wtedy nie ruszy, do spisu decyzji nie wpisze jej nikt. Zostaje w dzienniku planu i w dokumentach zadań 7 i 8, które mają ją u siebie zapisać.
- Na to zadanie czeka w planie zadanie 9, czyli ubrania na postaci.
- Zadania 6–8 na to zadanie nie czekają. Że walka (zadanie 6) nie czeka na wybór postaci, odpowiedział doradca dnia za Mariusza, 2026-12-23: „5 a” (druga lista), a potwierdził sam Mariusz tego samego dnia: „4. a, chociaż nie rozumiem b”.
- Dzisiejszego rzemieślnika, niedźwiedzia i lisa przygotowuje do walki zadanie 6. To przygotowanie przepada dla figury, którą Mariusz zastąpi własną, a opis ruchów zostaje. Próba three.js nie dowodzi, że jeden opis ruchu porusza różnymi postaciami: opisane ruchy walki miał w niej z postaci tylko mag, a rzemieślnik brał gotowe klatki (`src/browser/view/stage.ts` w `the repository-wt\proba-threejs`; katalogu nie wolno zmieniać).
- „w zadaniach 4–8 ten, kto scala jako drugi, daje każdy ruch postaciom i zwierzętom, które są wtedy w grze, i sprawdza go na nich” (dziennik planu, 2026-12-23).
- Repozytorium jest publiczne, więc wypchnięte warianty są jawne.
- Zadanie scala się od razu do `main`, a scalenie aktualizuje grę na serwerze (Mariusz, 2026-12-23: „graczy nie ma za dużo, więc lecimy z b”).
- Wielkość dzisiejszych figur, pierwsza klatka stania, w pikselach obrazka: mag 25 × 32, rzemieślnik 15 × 30, wilk 63 × 31, niedźwiedź 59 × 51, lis 55 × 31 (zmierzone `sheet-frames.mjs measure`, 2026-12-23). To punkt odniesienia dla zasady wielkości z punktu 2 *To do*.
- Obrazki figur nazywają dane gry: `SCENE_MAGES`, `SCENE_CREATURES` i `SCENE_FIGHT` w `src/browser/sim/data/scene.ts`. Poza sceną rzemieślnika rysują `camp-picture.ts`, `character-figure.tsx` i `character-portrait.tsx` w `src/browser/view/`. Zadania 1 i 4 mogą to zmienić.
- Karty postaci wycinają z klatki stania kolumny 16–47 i rzędy 30–63 (`tests/craftsman-sprites.test.mjs`), a odstęp od zwierzęcia liczy się od kolumn 20–44 klatki maga (`SCENE_FIGHT.mageFigure`). Każde zwierzę ma już dziś własną liczbę rzędów, o którą jego klatka schodzi pod linię ziemi (`SCENE_FIGHT.sink`), a liczby postaci są wspólne dla maga i rzemieślnika, chyba że rozdzieli je zadanie 4.
- Test kolorów stroju zbiera dziś kolory z każdego obrazka gry poza `craftsman-*`. Usunięcie plików niedźwiedzia i lisa go nie psuje: wszystkie 10 kolorów stroju jest też w obrazkach polany, skrzyni i lasu (dokument zadania 4, *Context*; policzone na plikach przy main fd2272d1).
- O niedźwiedziu z paczki jej autor pisze „a little jankier than the others” (dzisiejsza D-271, *Rationale*).
- Dzisiejszego rzemieślnika składa `scripts/craftsman-sprites.mjs` z ośmiu plików w `assets/sprite-sources/craftsman/`: czterech pasków ciała wyciętych z paczki i czterech warstw stroju (D-539).
- Autorów paczek podaje `PACK_CREDITS` w `src/browser/view/credits.ts`; stamtąd bierze ich też strona przeglądu.
- Własne ugryzienie i upadek lisa (punkt 2 *To do*), zdanie o ubraniach w prośbie i zamknięcie zadania, gdy wszystkie trzy figury zostają (punkty 5 i 6), zaproponował agent; przyjął je doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „Propozycje W1–W6, M1–M5 i R1–R5 […] przyjęte”.
- Kilka rzeczy agent dopisał tu bez pytania, na wzór tego, co doradca dnia przyjął w zadaniu 4 dla maga i wilka: sprawdzenie nocą (Q8), brak innych rysowanych ubrań i sprawdzenie miejsca na nie (punkt 3), kaftan zostający dla zadania 9 (6), mag, wilk i pozostałe figury bez zmian (10), własne rysunki poza testem kolorów (11) i wpisywanie tylko tego, co dotyczy rysunku, który wszedł (13).
- Bez pytania agent dopisał też trzy rzeczy, których zadanie 4 nie ma: ten sam wygląd kaftana na magu i na rzemieślniku, kaftan narysowany w tym zadaniu, gdy własnego maga nie ma (punkt 3), oraz to, że figurę bez wzoru, o którą Mariusz poprosi w czasie czekania, rysuje to zadanie (1 i 5). Przyjął je doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „Trzy dopisane rzeczy mogą zostać.”
- Wytyczne do przeczytania: `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-node-script.md`, gdy powstaje albo znika skrypt, `guidelines/testing.md` i `guidelines/styleguide-browser-view.md`. Każda dotykana część ma swoje wytyczne.

## Questions carried to cycle

- Plan nie przypisuje temu zadaniu żadnego otwartego pytania definicji.
- Gdzie leżą materiały, z których powstają pliki wybranych figur, jeśli gra nie bierze ich wprost, i kaftan wybranego rzemieślnika. Wiążą: `assets/sprites/` trzyma tylko to, co bierze gra, a miejsce jest to samo, które zadanie 4 wybrało dla maga i wilka. Jeśli Mariusz nie wybrał tam ani maga, ani wilka i miejsca nie ma, wybiera je ten cykl.

## Human actions

none

## Decisions in play

Obecne decyzje są cytowane z `foundations/decisions.md` przy main fd2272d1, a brzmienia oznaczone „z definicji” z jej *Projected foundation changes*, odcisk 381f2098. Plan wymienia to zadanie tylko przy D-271.

### D-271 — Where do the scene's pictures come from?

Plan daje temu zadaniu z tej decyzji akapit o rzemieślniku i nazwę paczki niedźwiedzia i lisa (dziennik planu, 2026-12-23).

Akapit o rzemieślniku dzisiaj:

> The craftsman of the scene is the base character of Pixel Crawler in its sheets of standing, running, gathering and dying, with an outfit drawn by hand as a layer of its own over each frame, in colours of the palettes of the packs. A script joins the body and the outfit into the craftsman's sprite files before the game takes them (D-539), so that the game draws them as it draws the mage's, and each frame stands in the frame of the scene as the mage's does.

Z definicji, zdania, które ten akapit spotyka obok siebie po zadaniu 4:

> The game's own drawings are the source of its pictures: the characters, what they wear, the creatures, the things, the plants and the landscapes, drawn in the spirit of the pictures of the pack Pixel Crawler and traced from no picture of a pack; only a movement a kept figure of a pack lacks is drawn from that figure. A picture of a pack the game already uses — Pixel Crawler, LPC Wolf, „[LPC] bears, deer, lions and more” and Smoke & Fire Animated Particle [16x16] — stays until the human chooses the own drawing that takes its place from variants shown in motion beside it, and no further pack comes in.
>
> […] The game credits each pack whose licence asks for a credit as long as a picture of that pack, or one altered from it, stands in the game.

Gdy to zadanie rusza, pierwsze zdanie akapitu brzmi już inaczej; wpisuje je to z zadań 4 i 6, które wejdzie pierwsze (dziennik planu, 2026-12-23; propozycja R2, przyjęta przez doradcę dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzona przez Mariusza). Dzięki temu akapit nie przeczy zdaniu „only a movement a kept figure of a pack lacks is drawn from that figure”:

> Until the human chooses the craftsman's own drawing, the craftsman of the scene is the base character of Pixel Crawler in its sheets of standing, running, gathering and dying, with an outfit drawn by hand as a layer of its own over each frame, in colours of the palettes of the packs, the one exception to the rule that only a missing movement is drawn from a figure of a pack.

Co wpisuje to zadanie:

- Mariusz wybrał własnego rzemieślnika: akapit znika w całości, a z *Verification*, *Rationale* i *Rejected* znika to, co mówi o rzemieślniku z paczki.
- Rzemieślnik zostaje obecny: akapit zostaje w brzmieniu, które zastanie, i to zadanie go nie zmienia.
- Mariusz wybrał własnego niedźwiedzia i własnego lisa: z wyliczenia paczek znika „[LPC] bears, deer, lions and more”, a z *Based on* fakt o jej licencji (propozycja R4, przyjęta przez doradcę dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzona przez Mariusza). Gdy zostaje choć jedno z tych zwierząt, nazwa zostaje.

### D-539 — Where do the layers of a joined sprite lie, and what joins them?

> The layers of an outfit that are drawn by hand for a sprite file lie in `assets/sprite-sources/`, those of the craftsman in its directory `craftsman/`, and no build reads that directory. The strips of the body the outfit is drawn over, cut unchanged from the pack Pixel Crawler, stand in the repository beside the layers, and the script that joins them reads them there when it gets no argument and from a directory named to it as its one argument.
>
> That script is run by hand before the commit, never by the build, and joins the body and the outfit into the finished files of `assets/sprites/` with the picture code of the skill `loop2-scene-art`.

Definicja tej decyzji nie wymienia, a plan nie ma dla niej wiersza w *Projected entries*; zmianę opisuje dziennik planu, 2026-12-23. Gdy rzemieślnik zostaje obecny, decyzja obowiązuje bez zmian. Gdy wchodzi własny, zmienia ją odpowiedź na Q4:

- gdy w `assets/sprite-sources/` leżą materiały własnych rysunków, z zadania 4 albo z tego, z D-539 zostaje tylko zdanie o miejscu takich materiałów, a znika to, co mówi o rzemieślniku, o paskach ciała z paczki i o skrypcie;
- gdy nie leży tam nic, decyzja zostaje wycofana.

### D-540 — Which figure does the scene show?

Dziś; zadanie jej nie zmienia:

> The scene shows the character of the map run by the frames of its archetype, which the game's data name for each archetype. What the decisions of the foundation give the mage as the figure of the scene, of the picture band of Siedziba and of the screen Postać — where it goes for an action, how it walks, what stands over its head, where it stands in the frame — holds for the figure of every archetype.

Z definicji, wpisuje zadanie 9; wiąże budowę rzemieślnika (punkt 3 *To do*):

> Once its own drawing is chosen (D-271), the figure wears, in the scene and in every picture of a player's character that D-272 places, save the one in a window of the tutorial, what the character has on its gear […]. The clothes an archetype starts in are a part of its figure and no item: they take no slot and give no warmth, and a worn item covers them.

### D-415 — Who picks the colours and the drawings of the scene, and who judges whether an effect is seen?

Z definicji; te zdania wpisuje zadanie 1:

> The maker of a change to the scene picks the colours of its light, its weather, its effects and its frost […]
>
> A picture of a pack — of a character, a creature, a thing or the forest — gives way only to a drawing the human chose (D-271).

Na podstawie pierwszego wykonawca poprawia światło na mapach z nocą (Q8). Zadanie 4 dopisuje do tej decyzji zdanie o ruchu dorysowanym po wyborze (Q5; tam wiersz 4 tabeli *Settlements to record*). To zadanie dopisuje zdanie z wiersza 5 swojej tabeli, bez powtarzania tamtego o ruchu. W *Rationale* dopisuje, że Mariusz sam potwierdził tylko to, że rysunki wybiera zawsze on (2026-12-23), a że wybranego rysunku nie zmienia się bez niego, także gdy jest słabo widoczny nocą, i że nowy ruch wchodzi bez pytania, odpowiedział za niego doradca dnia. Definicji to nie zmienia.

### Pozostałe brzmienia z definicji, które zadanie wiążą, a których nie wpisuje

- D-316: „What attacks the character runs in from the right edge of the frame and stands on the right of the character, facing it, or on its left where the character stands at the right edge, and the character turns toward it. A defeated creature falls where it stood and is gone, and where a discovery or a completion comes in that game minute it lies on the last image of the moment and is gone when the moment ends; a creature that departs runs off to the right edge it came from and stands on no such image; after a death of the character, or the solving of the map before the fight is resolved, the creature stays beside the character, standing still.”
- D-316, o postaci spotkanej: „The figure of an archetype the player meets (D-541) stands at the stop of that discovery beside the place where the scene draws the character, on its right or, where the figure does not fit in the frame there, on its left, the two facing each other […]. Where a creature attacks the character in the same game minute, the creature stands where it stands at every attack and the figure on the other side of the character or, where it does not fit in the frame there, behind the creature, no figure standing on another.”
- D-349: „the characters, the creatures, the campfire and the props keep equal pixels whenever the camera does not stand closer”.
- D-315: „The light and the warmth of the scene fall on everything the scene draws and stand in no picture's file.”
- „(new) — What draws the scene of a map run?”: „Siedziba, the screen Postać and the scene show a figure and what it wears from the same picture files.”

### Obecne decyzje, do których zadanie się stosuje

- D-272: „A picture of the game stands behind the login card, in a band at the top of Siedziba, as the scene, as the figure of a character in the header card of Postać, among the tiles of its gear (D-445), on its card on Siedziba and on its tile in the card „Wyślij na wyprawę”, on the strip of each region of Mapy, at the top of the page of a map and at the top of a window of the tutorial that opens a new part of the game.”
- D-317: „The scene follows the system's setting for reduced motion: the frames stand still”. Każdy ruch ma więc klatkę, na której może stanąć.
- D-389: „The picture band moves as the scene does, the fire in the frames of its flame and each character in the frames of its idle sheet, at the scene's fixed beat with no loop of drawing”.
- D-445: „the same picture as that character in the picture band of Siedziba (D-389), at twice its size, moving in the frames of its idle sheet at the scene's fixed beat with no loop of drawing”.
- D-541: „another archetype enters it when exploring reveals a tile on which a figure of that archetype stands”.
- Niezmienniki `sprite-file-content`, `sprite-credits` i `loop2-container-sprites`: każdy nowy plik jest obrazem PNG z samymi pikselami, ma swoje źródło w opisie w `README.md`, a serwer go podaje.

## Settlements to record

Candidates: 5 shown, 5 accepted — 2026-12-23

Wiersze 1 i 2 powtarzają propozycje R1 i R4 z drugiej listy, a wiersze 3, 4 i 5 wybór między pokazanymi drogami. Wszystkie przyjął doradca dnia za Mariusza, 2026-12-23; Mariusz żadnego jeszcze nie potwierdził.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Gdy wchodzi własny rzemieślnik, z repozytorium znikają materiały, z których złożono obecnego, a z D-539 zostaje najwyżej zdanie o miejscu takich materiałów. | sentence of D-539 | Q4, z *Not chosen* | Zostawiłby pliki, skrypt i test, bo D-539 każe je trzymać. |
| 2 | Gdy wchodzą własny niedźwiedź i własny lis, paczka „[LPC] bears, deer, lions and more” znika z listy użytych paczek i z podziękowań. | sentence of D-271 | punkt 12 *To do*; propozycja R4 z drugiej listy | Usunąłby tylko akapit o rzemieślniku, a decyzja dalej wymieniałaby paczkę, której gra nie używa. |
| 3 | Postacie różnią się od siebie sylwetką, a nie samym kolorem, i tak samo zwierzęta, także na późniejszych rysunkach. | guidelines: styleguide | Q6, z *Not chosen* | Zastosowałby to do trzech figur, a następna postać mogłaby być przekolorowanym magiem. |
| 4 | Własny rzemieślnik jest złożony z części tak jak własny mag, a własny niedźwiedź i lis mają gotowe klatki tak jak własny wilk; zdanie wymienia tylko te figury, których własny rysunek wszedł do gry. | decision | Q14, z *Not chosen*; dokument zadania 4, odpowiedź o budowie maga i wilka | Zostawiłby wpis z zadania 4, który mówi tylko o magu i wilku. |
| 5 | Rysunku, który Mariusz wybrał, nie zmienia się bez niego, także gdy jest słabo widoczny nocą; dorysować mu nowy ruch wolno bez pytania. | sentence of D-415 | Q10, z *Not chosen* | Zastosowałby to tylko w tym zadaniu, a poza nim zasada stałaby jedynie w dzienniku planu i w dokumentach zadań 7, 8 i 9. |

## Out of scope

- Mag i wilk: rysuje je zadanie 4.
- Ubrania, tarcza, nosidło i broń widoczne w grze: zadanie 9. Tu założoną rzecz widać tylko na stronie przeglądu.
- Nowe ruchy walki, zbierania i pozostałych czynności: zadania 6, 7 i 8.
- Wrzucenie kopii strony przeglądu na lab.
- Rysunki postaci archetypów, których gra jeszcze nie ma.
