---
title: "loop2: funkcje w programach — grupa reguł zapisana raz i używana w wielu programach"
status: draft
created: 2026-12-30T00:27
updated: 2026-12-30
tags: [zadanie]
related: "a note of the author's"
---

# Funkcje w programach: grupa reguł zapisana raz i używana w wielu programach

> Wdrożenie idzie przed walką z zapowiedzią i obok pierwszej mapy kucharza, która scala się pierwsza. Opis powstał na `main` f3b324a5b. Listę „Do sprawdzenia z kodem” w sekcji Context przejdź po dołączeniu `main` z mapą kucharza; punkty o walce sprawdza zadanie z walką.

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Te same grupy reguł stoją skopiowane w kilku programach: w programie „Eksperymenty” 9 z 13 grup to dokładne kopie grup „Podstawowego maga”, więc każdą poprawkę trzeba zrobić kilka razy.
- Odczuwa to Mariusz, gdy poprawia program albo pisze nowy dla innej postaci.
- Bez zmiany da się grać dalej, ale programy rosną z każdą nową mechaniką.
- Udane, gdy „Podstawowy mag” (12 grup, 35 reguł) po przepisaniu na funkcje jest krótszy i czytelniejszy, a poprawkę wspólnej części robi się w jednym miejscu.
- Nieudane, gdy przy regule z funkcją nie widać, co postać robi i dlaczego, albo Mariusz dalej kopiuje całe grupy.

### To do

1. Gracz ma funkcje: nazwane, uporządkowane listy zwykłych reguł, wspólne dla wszystkich postaci, tak jak programy. Funkcja nie ma własnego warunku, nie zawiera grup i nie używa innej funkcji.
2. Czynnością reguły w programie może być użycie funkcji. Gdy warunek reguły i jej grupy jest spełniony, postać przegląda reguły funkcji od góry i robi pierwszą, którą może wykonać. Gdy żadnej nie może, program idzie do następnej reguły. Wynik jest taki sam, jakby reguły funkcji stały w tym miejscu programu.
3. Funkcja niczego nie pamięta: przy każdym wyborze czynności program sprawdza wszystko od początku, także w każdej turze walki. Raz zaczęta funkcja nie musi dobiec do końca.
4. Reguła funkcji, której postać nie umie wykonać, jest pomijana z tym samym powodem, co zwykła reguła.
5. W edycji grupy stoi przycisk „Zrób z tego funkcję”, na ekranie Programy i w przejściu, na komputerze i na telefonie. Powstaje funkcja z regułami grupy i jej nazwą, a gdy nazwa jest zajęta — z pierwszym wolnym „(n)”. Grupa zostaje w programie pod swoją nazwą z warunkiem „Zawsze” i jedną regułą: dawny warunek grupy → funkcja. Liczniki „Wykonano” przeniesionych reguł zaczynają od zera. Funkcja utworzona w przejściu istnieje tylko w nim i jest tam w wyborze czynności; na listę gracza trafia po zapisie programu, a „Porzuć zmiany” ją usuwa. Gdy jej nazwa zostanie w tym czasie zajęta, przy zapisie dostaje pierwsze wolne „(n)”.
6. „Zrób z tego funkcję” jest nieaktywne, ze zdaniem dlaczego, gdy grupa jest pusta, gdy zawiera już użycie funkcji i gdy ma element, który nie działa w tej wersji gry.
7. W wyborze czynności stoi grupa „Funkcje” z funkcjami gracza. Nie ma jej, dopóki gracz nie ma żadnej funkcji, ani przy edycji reguły funkcji.
8. Funkcję można zmienić: dodać, usunąć, przestawić i poprawić jej reguły oraz zmienić nazwę, którą rządzą zasady nazw programów. Zmiana działa we wszystkich programach, które jej używają, a przy funkcji stoi zdanie takie jak „Używają jej: Podstawowy mag (reguła 3.1), Eksperymenty (reguła 2.4). Zmiana działa w obu.” Funkcja może zostać pusta; program wtedy ją pomija. Przycisku „Nowa funkcja” ani „Kopiuj” przy funkcji nie ma: funkcja powstaje z grupy albo przy zapisie nowego programu.
9. „Rozwiń na reguły” zamienia jedno użycie funkcji w zwykłe reguły w tym samym miejscu. Każda dostaje warunek dawnej reguły połączony słowem „i” z własnym. Warunek „którykolwiek” wchodzi do połączenia w nawiasie. „Zawsze” znika tylko wtedy, gdy jest całym warunkiem. Funkcja i pozostałe jej użycia zostają bez zmian, a liczniki nowych reguł zaczynają od zera. Przycisk stoi w edycji reguły, na ekranie Programy i w przejściu. Jest nieaktywny, ze zdaniem dlaczego, gdy warunek reguły albo funkcja ma element, który nie działa w tej wersji gry.
10. Funkcji, której używa program z listy albo program trwającego przejścia, nie da się usunąć. Przycisk „Usuń” jest nieaktywny, a obok stoi „Nie usuniesz: używają jej 2 programy.” z właściwą liczbą. Przejście zakończone blokuje usunięcie do „Restart” albo „Zakończ”; gdy funkcji używa tylko ono, stoi o tym osobne zdanie. Pętla nie blokuje, bo gra na własnej kopii. Nieużywaną funkcję można usunąć.
11. W przejściu reguła z funkcją jest jednym zwiniętym wierszem, a pod nim stoi reguła funkcji, która działa teraz, i ta, która będzie następna. Po rozwinięciu widać wszystkie reguły funkcji z numerami 3.1.1, 3.1.2 i dalej, z tymi samymi oznaczeniami co zwykłe reguły: teraz, potem, warunek niespełniony oraz spełniony, ale nie może ruszyć, z powodem. Rozwinięcie zostaje, dopóki gracz sam nie zwinie; zmiana czynności go nie zamyka. Pasek wiersza jest zielony, gdy któraś reguła funkcji może ruszyć. Gdy warunek jest spełniony, ale żadna nie może, pasek jest bursztynowy, a wiersz podaje powód pierwszej od góry reguły, której warunek jest spełniony. Linie o działającej i następnej regule stoją tylko wtedy, gdy należą do tej funkcji. „Wykonano” przy regule z funkcją to suma jej reguł z tego użycia, liczona osobno dla każdego użycia. Zmiana warunku reguły z funkcją zeruje liczniki jej reguł w tym użyciu.
12. „Teraz”, „Potem”, kronika i okno końca przejścia podają numer i czynność reguły ze środka funkcji. Znak reguły, która na pewno nie ruszy, stoi przy regule ze środka, a przy zwiniętej funkcji także na jej wierszu.
13. Wszystko, co gra dziś czyta z reguł programu, czyta też reguły funkcji: ocena programu na dwunastu ziarnach, zdania karty wysłania o regułach, których postać nie wykona, i rzeczy, na które czeka pętla.
14. Funkcja ma rodzaj „na mapę” albo „obóz”, taki jak program, z którego grupy powstała, i nigdy go nie zmienia. Program widzi w wyborze czynności tylko funkcje swojego rodzaju. Funkcja obozowa zawiera tylko to, co wolno w programie obozowym, i ma na liście znak „obóz”.
15. Zapisana zmiana reguł funkcji kasuje zapamiętane oceny wszystkich programów, które jej używają. Zmiana nazwy ich nie kasuje.
16. Zapis gry przechowuje funkcje, a numer wersji zapisu rośnie. Starszy zapis wchodzi bez strat, z pustą listą funkcji. Funkcja, której nie da się odczytać, zostawia w regule element „nie działa w tej wersji: {nazwa}”.
17. Zapis użycia funkcji ma kształt, do którego a note of the author's dołoży wartości pustych miejsc bez zmiany znaczenia funkcji już zapisanych.
18. W trakcie przejścia gracz rozwija regułę z funkcją i na miejscu zmienia, dodaje, przestawia i usuwa jej reguły, tak jak zwykłe reguły programu. Gdy program używa tej funkcji kilka razy, zmiana jest widoczna w każdym użyciu. Zmiana funkcji zrobiona w trakcie przejścia działa od razu tylko w tym przejściu i jest niezapisaną zmianą programu. Zeruje postęp przejścia tak samo jak zmiana reguły, a „Porzuć zmiany” ją cofa.
19. „Zapisz w programie” zapisuje program i tylko te funkcje, które różnią się od stanu ze startu przejścia albo z ostatniego zapisu; do tego samego stanu wraca „Porzuć zmiany”. Obok stoi, które inne programy też się zmienią; gdy nie ma takich, zdania nie ma. Poprawka funkcji, której program po zmianach już nie używa, przepada przy zapisie i nie rusza innych programów; mówi o tym zdanie w tym samym miejscu. Funkcja dodana do programu w przejściu wchodzi w wersji zapisanej w chwili dodania. „Zapisz jako nowy program” oraz zachowanie programu „(z wyprawy)” tworzą dla zmienionych funkcji nowe funkcje z „(n)” w nazwie i nie ruszają starych. Funkcja zmieniona tylko na ekranie Programy zostaje wtedy wspólna, w nowej wersji.
20. Zmiana funkcji zapisana na ekranie Programy nie rusza trwającego przejścia ani pętli i nie zeruje ich postępu. W obozie działa od razu. Przy przyciskach zapisu stoi wtedy zdanie z nazwą funkcji, jak dziś przy programie zmienionym poza przejściem; że zapis zastąpi tamte zmiany, mówi tylko przy funkcji zmienionej także w przejściu.
21. Na ekranie Programy pod listą programów stoi osobna lista „Funkcje”. Wybrana funkcja otwiera się po prawej jak program, z listą programów, które jej używają. Tam też zmienia się jej nazwę i ją usuwa. Na ekranie Programy regułę z funkcją można też rozwinąć w programie i poprawić na miejscu, tak jak w przejściu; zmiana działa wtedy od razu we wszystkich programach, więc przy rozwiniętej regule stoi zdanie „Używają jej: …”.
22. Funkcja ma wszędzie jedną ikonę: trzy reguły spięte złotą klamrą, na morskim polu `#1f5f66`, którego nie ma żaden rodzaj czynności. Gotowa siatka 16 × 16 z kolorami stoi w `ikony_funkcje_rysunki.json` obok tego opisu.
23. „Mapy” i „Postacie” w oknie „od nowa” nie ruszają funkcji, a „Programy” usuwa je razem z programami; zdanie w oknie to mówi. Przejście i pętle grają dalej na swoich kopiach, a „Zapisz jako nowy program” tworzy wtedy wszystkie funkcje, których używa to przejście.
24. „Zrób z tego funkcję” jest widoczne od początku gry, bez warunku na postęp gracza.

### Acceptance criteria

- Program zapisany z funkcjami i ten sam program rozwinięty na zwykłe reguły dają przy tym samym ziarnie identyczny przebieg i wynik, na mapie, w walce i w obozie.
- Programy wzorcowe bez funkcji dają te same wyniki co przed zmianą, więc zadanie nie wymaga pomiaru map.
- Dwa użycia jednej funkcji w jednym programie mają osobne liczniki i znaki.
- Po rozwinięciu funkcji w przejściu gracz widzi dokładnie, która jej reguła działa, a kolejne zmiany czynności nie zwijają listy.
- W trakcie przejścia regułę funkcji da się zmienić, dodać, przestawić i usunąć bez wychodzenia z ekranu przejścia; zmiana działa od razu w tym przejściu, a do funkcji trafia dopiero po „Zapisz w programie”.

### Questions to settle

- 1. Co dzieje się ze zmianą funkcji zrobioną w trakcie przejścia mapy?
  - Answer: Działa od razu tylko w tym przejściu. Do funkcji trafia dopiero po „Zapisz w programie”, a przy przycisku stoi, które inne programy też się zmienią.
  - Not chosen:
    - zmiana działa wszędzie od razu — nieudana próba psuje inne programy, a „Porzuć zmiany” jej nie cofnie
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „1 a”
- 2. Co robi „Zapisz jako nowy program”, gdy w przejściu zmieniono funkcję?
  - Answer: Powstaje nowa funkcja „Nazwa (2)”, której używa nowy program. Stara funkcja i stare programy zostają nietknięte. Tak samo jest przy programie „(z wyprawy)”, który gra zachowuje sama. Przyjęty koszt: powstaje kopia funkcji.
  - Not chosen:
    - zmienia się wspólna funkcja — „nowy program” po cichu zmienia stare
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „2 a”
- 3. Czy zmiana funkcji zapisana poza przejściem zeruje postęp trwającego przejścia?
  - Answer: Nie. Przejście i pętle grają na własnych kopiach. Zmiana kasuje zapamiętane oceny wszystkich programów, które używają tej funkcji.
  - Not chosen:
    - zeruje postęp — bez korzyści, bo przejście i tak gra starą wersją
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „3 a”
- 4. Czy funkcja jest wspólna dla programów na mapę i obozowych, czy ma swój rodzaj?
  - Answer: Funkcja ma rodzaj, „na mapę” albo „obóz”, jak program, i używają jej tylko programy tego rodzaju. Powód: „Zapas” na mapie czyta plecak, a w obozie skrzynkę. Przyjęty koszt: wspólne jedzenie pisze się dwa razy. Zmienia to punkt 9 wspólnego opisu.
  - Not chosen:
    - jedna funkcja dla obu rodzajów, gdy wszystkie jej reguły są w obozie dozwolone — zmianę takiej funkcji trzeba blokować, dopóki używa jej obóz, a „Zapas” zmienia znaczenie zależnie od miejsca
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „4 a”
- 5. Czy pięć odpowiedzi z sekcji Context („Pięć pytań o mechanikę”) jest przyjętych?
  - Answer: Tak, wszystkie.
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „5 a”
- 6. Czy przyjęte są założenia z To do 3, 5, 6, 7, 9 i 10, których nie było w opisie wspólnym?
  - Answer: Tak, wszystkie.
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „6 a”
- 7. Co z poprawką funkcji z przejścia, gdy program przestał jej używać przed zapisem?
  - Answer: Przepada razem z ostatnią regułą, która jej używała. Zdanie przy przycisku zapisu o tym mówi.
  - Not chosen:
    - zapisuje się do funkcji — zapis tego programu zmienia inne programy przez funkcję, której on już nie używa
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „1 a”
- 8. Czy na ekranie Programy regułę z funkcją da się rozwinąć i poprawić na miejscu?
  - Answer: Tak, na obu ekranach tak samo. Przyjęty koszt: na Programach poprawka od razu zmienia wszystkie programy z tą funkcją.
  - Not chosen:
    - tylko na liście „Funkcje” — czytając program, nie widać, co postać zrobi
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „2 a”
- 9. Jaki powód podaje zwinięty wiersz, gdy funkcja nie może nic zrobić?
  - Answer: Powód pierwszej od góry reguły, której warunek jest spełniony. Przyjęty koszt: to nie zawsze najważniejszy powód.
  - Not chosen:
    - sam bursztynowy pasek — trzeba rozwinąć, żeby się dowiedzieć
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „3 a”
- 10. Której wersji funkcji zmienionej tylko na ekranie Programy używa „Zapisz jako nowy program”?
  - Answer: Wspólnej funkcji w nowej wersji. Przyjęty koszt: nowy program może działać inaczej niż to przejście.
  - Not chosen:
    - kopia „(2)” ze starą wersją — każda poprawka na Programach mnoży kopie
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „4 a”
- M1. Do Mariusza: jak wygląda reguła z funkcją w trakcie przejścia?
  - Answer: Jeden zwinięty wiersz, który gracz może rozwinąć i zobaczyć wszystkie reguły funkcji ze znakiem, która działa. Doprecyzowanie doradcy dnia, niepotwierdzone przez Mariusza: rozwinięcie zostaje, dopóki gracz sam nie zwinie, a zwinięty wiersz pokazuje też regułę, która działa teraz.
  - Not chosen:
    - działająca funkcja sama się rozwija — lista skacze przy każdej zmianie czynności
  - Source: Mariusz, 2026-12-30, przekazane przez doradcę dnia: „może być a, ale rozumiem, że rozwinięcie i zobaczenie wszystkich reguł i tam będzie widać dokładniej która reguła działa prawda?”; doradca dnia potwierdził, że tak
- M2. Do Mariusza: gdzie gracz ogląda swoje funkcje?
  - Answer: Na ekranie Programy, na osobnej liście „Funkcje” pod programami. W trakcie przejścia gracz zmienia funkcję wprost z programu.
  - Not chosen:
    - bez listy, tylko z reguły, która używa funkcji — funkcji, której nic nie używa, nie da się znaleźć ani usunąć
  - Source: Mariusz, 2026-12-30, przekazane przez doradcę dnia: „a przy czym rozumiem, że edycję funkcji będzie można zrobić z poziomu programu podczas przejścia?”; doradca dnia potwierdził, że tak
- M3. Do Mariusza: jaką ikonę ma funkcja?
  - Answer: Reguły spięte klamrą, na morskim polu.
  - Not chosen:
    - kartka z listą i strzałką — w małym rozmiarze strzałka jest drobna
    - zwój — może wyglądać na czar albo przedmiot
  - Source: Mariusz, 2026-12-30, przekazane przez doradcę dnia: „mi się najbardziej podoba c”
- M4. Do Mariusza: od kiedy gracz widzi funkcje?
  - Answer: Od początku gry.
  - Not chosen:
    - po pierwszej rozwiązanej mapie — dodatkowy warunek, a gracz może przeoczyć przycisk, gdy się pojawi
  - Source: Mariusz, 2026-12-30, przekazane przez doradcę dnia: „a”

## Context

- Cały dokument przyjął doradca dnia za Mariusza, 2026-12-30, w granicach odpowiedzi; to nie jest przyjęcie Mariusza. On sam odpowiedział na M1–M4.
- Wspólny opis obu zadań o funkcjach: a note of the author's. To zadanie robi punkty 1, 2, 3 bez wybierania pustych miejsc oraz 5, 6, 7, 8 i 9 z sekcji „Jak to działa”.
- Mariusz zaakceptował 2026-12-30 funkcje jako kierunek, podział na dwa zadania i sekcję „Ustalone z Mariuszem”. Punkty z „Jak to działa” widział i nie zgłosił uwag, ale osobno ich nie potwierdził.
- Odrzucone wcześniej: osobny projekt, jedno duże zadanie i gotowa czynność „Zdobądź” od gry, która zabiera część łamigłówki.
- Makiety leżą w `.runs\refine\funkcje\`: `m1a.png` i `m1a-telefon.png` (zwinięty wiersz; pokazują tylko następną regułę, bez działającej), `m1b.png` (wygląd po rozwinięciu), `m2a.png`, `m2b.png`, `m3.png`. Katalog jest poza gitem. Makiety mają trzy błędy, których nie przenosić: „5 reguły” zamiast „5 reguł”, „Wykonano 0×” przy regule 3.1, choć jej reguła 3.1.2 ma „1×”, i wiersz funkcji bez uchwytu do przenoszenia na telefonie.
- Ikonę narysował agent opisujący zadanie, ręcznie, bez obcego obrazka. Jak powstała, mówi pole `made` w pliku siatki. Jasny kolor pasków to `#f0e6cc`, który ikony gry już mają; na makiecie był o włos inny, `#f1e6cf`.
- Wejście do kodu: `src/browser/sim/types.ts` (kształt programu), `src/browser/sim/program.ts` (wybór reguły, funkcja `judgeProgram`), `src/browser/sim/programs.ts` (program i jego kopia w przejściu), `src/browser/sim/program-check.ts` (co wolno zapisać), `src/browser/sim/saved-game.ts` (zapis gry).
- Dziś liczniki i znaki reguł są przypisane do numeru reguły w programie. Ta sama funkcja użyta dwa razy wymaga rozróżnienia użyć.
- Obóz nie ma kopii programu: czyta program zapisany, więc zapisana zmiana funkcji działa w nim od razu.

**Pięć pytań o mechanikę** (z a note of the author's; przyjęte w pytaniu 5):

1. Rodzaj: żaden z siedmiu. Funkcja jest sposobem zapisania programu, nie rzeczą świata gry. Dwa zadania o funkcjach tworzą własny etap.
2. Dane i kod: w danych stoją tylko słowa, ikona i opis. Osobny kod uzasadnia zasada widoczna dla gracza: funkcja działa tak, jakby jej reguły stały w tym miejscu.
3. Nowa reguła: żadna, która zmienia zachowanie postaci. Nowe jest to, że jedna reguła używa reguł wspólnych dla wielu programów.
4. Mapa: żadna nie uczy funkcji i przez funkcje nie wygrywa inny program.
5. Co zastępuje: kopiowanie tych samych grup między programami. Nie usuwa żadnego elementu gry; „Kopiuj z regułami” zostaje.

**Do sprawdzenia z kodem** po dołączeniu `main` z mapą kucharza (punkty o walce sprawdza zadanie z walką):

- Nowe czynności i warunki kucharza (dojście do wędrowców, karmienie, sytość wędrowców) działają w funkcji, a w obozie są zakazane także w środku funkcji.
- Licznik karmienia wędrowców zeruje każda zmiana, która dziś zeruje passę, więc ma go zerować też zmiana funkcji w przejściu.
- Mapa kucharza zmienia wiersz trwającej reguły tak, że nie podaje on powodu; to samo ma dotyczyć reguły ze środka funkcji.
- Warunek „Przeciwnik szykuje” działa w środku funkcji, a wybór czynności w turze o trzech krokach przegląda też funkcje.
- Znaki reguł w walce i powrót do wcześniejszej tury po zmianie programu uwzględniają zmianę funkcji, jeśli walka taki powrót wprowadza.
- Przeniesienie zapisu zamienia „Kopnij w łapę” na „Kopnij”; sprawdź, czy kolejność kroków przenoszenia pasuje do nowej listy funkcji.
- Numer wersji zapisu, brzmienie i numery decyzji cytowanych niżej, miejsca plików wymienionych wyżej.
- Grupy w wyborze czynności, zajęte ikony i kolory pól czynności.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Cytaty z `foundations/decisions.md` na f3b324a5b.

- D-20: „The program chooses again at the next free game minute, and before the character's action in each combat turn.” Bez zmiany; dotyczy też zmiany funkcji.
- D-23: „Rule groups stand one level deep”. Zmiana: czynnością reguły może być użycie funkcji, a reguły funkcji wchodzą do kolejności wyboru w jej miejscu.
- D-90: „the game has no program rule standing outside a rule group”. Zmiana: reguły stoją też w funkcjach.
- D-92: „One firing of a program rule is the start of its action”. Zmiana: reguła z funkcją pokazuje sumę wykonań swoich reguł w tym użyciu.
- D-93: „during a manual map run every program rule of the copy the map run carries out shows how many times it fired in that map run”. Zmiana: dotyczy też reguł funkcji, osobno dla każdego użycia.
- D-126: „The simulation passes over a program rule whose condition, action or the target of either lies outside the character's repertoire”. Zmiana: tak samo w środku funkcji.
- D-131: „an edit of a saved program leave the streak as it stands”. Zmiana: zmiana reguł funkcji w przejściu zeruje jak zmiana reguły, a zapisana poza przejściem — nie.
- D-164: „A change made during a map run goes into the copy and reaches the program only when the player saves it there or as a new program”. Zmiana: to samo dotyczy funkcji; przejście i pętla biorą kopię programu razem z funkcjami.
- D-165: „Each program of the player carries a number the game gives it when the program is created”. Zmiana: funkcja dostaje własny numer według tej samej zasady.
- D-166: „The screen Programy holds on the left the list of the player's programs and on the right the program editor with the program picked there”. Zmiana: pod listą programów staje lista „Funkcje”, a po prawej może być otwarta funkcja.
- D-168: „Deleting the program the copy of the map run belongs to leaves the map run going on with the copy”. Bez zmiany; funkcje użyte w tym przejściu zostają.
- D-169: „the game takes no name another program bears, comparing names regardless of letter case”. Zmiana: ta sama zasada wśród funkcji.
- D-171: „„Zapisz jako nowy program” offers the first free name of a program”. Zmiana: niezapisaną zmianą jest też zmiana funkcji; zapis jako nowy program tworzy nowe funkcje ze zmienionych.
- D-172: „Zapisany program {name} ma zmiany, których nie ma w tym przejściu.” Zmiana: podobne zdanie dla funkcji zmienionej poza przejściem.
- D-206: „The version rises with every change of the shape”. Zmiana: przenoszone są też funkcje.
- D-288: „A rule's row reads as a sentence, and a click on it or on the header of a rule group puts the editing of that rule or group in place of the list of rules”. Zmiana: wiersz z funkcją można też rozwinąć i otworzyć edycję jej reguł, na obu ekranach.
- D-290: „The pick of an action sets the actions in seven named groups”. Zmiana: dochodzi grupa „Funkcje”.
- D-291: „Each action has one icon”. Zmiana: użycie funkcji też ma ikonę, jedną dla wszystkich funkcji, na polu w nowym kolorze.
- D-292: „each program rule the number of its group and its own number in that group, such as „2.1””. Zmiana: reguła funkcji ma numer 3.1.2.
- D-293: „Beside a program rule's action, in its row and in the rule panel, stands the time one carrying out of the action takes”. Zmiana: przy użyciu funkcji czasu nie ma, stoi przy jej regułach.
- D-296: „„Kopiuj z regułami”, which copies it with them (D-987), beside it”. Zmiana: obok staje „Zrób z tego funkcję”.
- D-305: „At a program rule that surely will not start in the manual map run”. Zmiana: ocenia też reguły funkcji razem z warunkiem użycia.
- D-308: „A rule whose condition holds and whose action cannot be carried out names the reason”. Zmiana: rozwinięte reguły funkcji mają te same oznaczenia, a zwinięty wiersz podaje regułę, która działa teraz, i następną.
- D-309: „the signs of the copy show what the first combat turn would choose now”. Zmiana: także w środku funkcji.
- D-310: „A program rule whose condition holds and whose action cannot be carried out names one reason”. Zmiana: tak samo w środku funkcji.
- D-334 i D-335: „at its right the number of the program rule the action comes from”. Zmiana: numer reguły ze środka funkcji.
- D-402: „„Programy” leaves one empty map program, the map run and the loops going on with their copies”. Zmiana: „Programy” usuwa też funkcje.
- D-439: „The game runs a program on twelve fixed seeds of a map”. Zmiana: z funkcjami, których program używa.
- D-440: „A change of the rules, the rule groups or the trip plan of a program erases the judgings remembered for it”. Zmiana: także zmiana reguł funkcji, której program używa.
- D-442: „one higher at each save into the program after which its rules, its rule groups with their order or its trip plan differ from what they were”. Zmiana: także po zapisie zmienionej funkcji.
- D-491: „joined by AND and OR, with brackets to any depth”. Bez zmiany; „Rozwiń na reguły” korzysta z nawiasów.
- D-546: „the game keeps it as a new program at the end of the list”. Zmiana: zmienione funkcje zostają przy nim jako nowe funkcje.
- D-547: „its place always reads „nie działa w tej wersji: {name}””. Zmiana: dotyczy też utraconej funkcji.
- D-987: „The duplicate holds what the original holds”. Bez zmiany: kopia reguły z funkcją używa tej samej funkcji.
- D-988: „A condition suggests an action only in a rule just added by „+ reguła””. Bez zmiany: warunek nie podpowiada funkcji.
- D-990: „takes a resource that the map of the map run lacks only in a condition or an action of the kind in which the copy before the edit already names it”. Zmiana: funkcji z taką rzeczą wolno użyć, a jej reguła zostaje pominięta.
- D-991: „it never changes afterwards”. Zmiana: funkcja też ma stały rodzaj i służy tylko programom tego rodzaju.
- D-992: „the program check refuses every other”. Zmiana: te same listy obowiązują w funkcji obozowej.

## Settlements to record

Candidates: 24 shown, 24 accepted — 2026-12-30

Wiersze przyjął doradca dnia, nie Mariusz. Wiersze 7–15 i 20–23 powtarzają wybory z pytań; z nich 12–15 opierają się na słowach Mariusza. Pozostałe wyprowadził agent.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Funkcja to nazwana, uporządkowana lista zwykłych reguł, wspólna dla wszystkich postaci; nie ma własnego warunku, nie zawiera grup i nie używa innej funkcji. | decision | To do 1; a note of the author's, „Ustalone z Mariuszem” 1, 2 i 4 | czy funkcja może mieć grupy albo używać innej funkcji |
| 2 | Użycie funkcji w regule działa tak, jakby reguły funkcji stały w tym miejscu programu, a funkcja niczego nie pamięta między wyborami. | decision | To do 2 i 3; pytanie 6 | czy zaczęta funkcja biegnie do końca |
| 3 | Program zapisany z funkcjami i ten sam program rozwinięty na zwykłe reguły dają przy tym samym ziarnie identyczny przebieg. | invariant | Acceptance criteria 1 | czy wolno wprowadzić różnicę, na przykład w kolejności losowań |
| 4 | „Zrób z tego funkcję” zamienia reguły grupy w funkcję, a grupa zostaje z warunkiem „Zawsze” i jedną regułą: dawny warunek → funkcja. | decision | To do 5 i 6; pytanie 6 | czy grupa znika i gdzie trafia jej warunek |
| 5 | „Rozwiń na reguły” zamienia jedno użycie w zwykłe reguły, każda z warunkiem dawnej reguły połączonym „i” z własnym. | decision | To do 9; pytanie 6 | czy rozwinięcie zmienia działanie programu i pozostałe użycia |
| 6 | Funkcji, której używa zapisany program albo trwające przejście, nie da się usunąć. | decision | To do 10; pytanie 6 | czy usunąć funkcję razem z regułami, które jej używają |
| 7 | Zmiana funkcji zrobiona w trakcie przejścia działa tylko w tym przejściu, dopóki gracz nie zapisze programu; przy zapisie stoi, które inne programy też się zmienią. | sentence of D-164 | pytanie 1 | czy zmiana od razu zmienia wszystkie programy |
| 8 | „Zapisz jako nowy program” i zachowanie programu „(z wyprawy)” tworzą nowe funkcje ze zmienionych, a stare funkcje i programy zostają nietknięte. | decision | pytanie 2 | czy nowy program zmienia wspólną funkcję |
| 9 | Zmiana reguł funkcji w przejściu zeruje postęp jak zmiana reguły, a zmiana zapisana poza przejściem go nie zeruje. | sentence of D-131 | pytanie 3; To do 18 | kiedy zmiana funkcji zeruje passę |
| 10 | Zapisana zmiana reguł funkcji kasuje zapamiętane oceny wszystkich programów, które jej używają; zmiana nazwy nie. | sentence of D-440 | pytanie 3; To do 15 | czy ocena zostaje przy programie, którego treści gracz wprost nie zmienił |
| 11 | Funkcja ma rodzaj, „na mapę” albo „obóz”, i używają jej tylko programy tego rodzaju. | decision | pytanie 4 | czy obóz używa funkcji pisanych na mapę |
| 12 | W przejściu reguła z funkcją jest jednym zwiniętym wierszem z działającą i następną regułą; gracz może ją rozwinąć i zobaczyć wszystkie reguły z tymi samymi oznaczeniami, a rozwinięcie zostaje, dopóki sam nie zwinie. | decision | pytanie M1 | czy funkcja sama się rozwija albo zwija |
| 13 | Funkcje stoją na osobnej liście „Funkcje” pod programami na ekranie Programy, a w trakcie przejścia gracz zmienia je na miejscu w programie. | decision | pytanie M2 | gdzie funkcja się otwiera i czy da się ją zmienić w przejściu |
| 14 | Funkcja ma jedną ikonę, reguły spięte klamrą, na polu w osobnym, morskim kolorze. | data or code: `assets/icons/` i `src/browser/tokens.css` | pytanie M3 | który rysunek i które z dzisiejszych pól |
| 15 | „Zrób z tego funkcję” jest widoczne od początku gry. | decision | pytanie M4 | czy ukryć przycisk przed nowym graczem |
| 16 | „Wykonano” przy regule z funkcją to suma wykonań jej reguł w tym użyciu; każde użycie liczy osobno. | sentence of D-93 | To do 11 | czy dwa użycia mają wspólny licznik |
| 17 | Reguły funkcji mają numery 3.1.1, 3.1.2 i dalej, a „Teraz”, „Potem” i kronika podają numer reguły ze środka funkcji. | sentence of D-292 | To do 11 i 12 | czy podać numer reguły używającej funkcji |
| 18 | Funkcja, której nie da się odczytać ze starszego zapisu, zostawia w regule element „nie działa w tej wersji: {nazwa}”. | sentence of D-547 | To do 16 | czy usunąć regułę albo cały program |
| 19 | Funkcja to grupa reguł zapisana raz pod nazwą i używana w programach jak czynność. | glossary term | a note of the author's, „Ustalone z Mariuszem” 1 | czy nazwać ją inaczej albo pomylić z funkcją w kodzie |
| 20 | Poprawka funkcji, której program po zmianach już nie używa, przepada przy zapisie, a zdanie przy przycisku o tym mówi. | sentence of D-164 | pytanie 7 | czy zapis zmienia funkcję, której program nie używa |
| 21 | Regułę z funkcją można rozwinąć i poprawić na miejscu także na ekranie Programy. | sentence of D-288 | pytanie 8 | czy na Programach funkcję zmienia się tylko z listy |
| 22 | Gdy żadna reguła funkcji nie może ruszyć, zwinięty wiersz podaje powód pierwszej od góry reguły, której warunek jest spełniony. | sentence of D-310 | pytanie 9 | czy wiersz podaje powód i który |
| 23 | Funkcja zmieniona tylko na ekranie Programy pozostaje wspólna także przy „Zapisz jako nowy program”. | sentence of D-171 | pytanie 10 | czy nowy program dostaje kopię ze starą wersją |
| 24 | „Programy” w oknie „Zacznij od nowa” usuwa też funkcje, a przejście i pętle grają dalej na swoich kopiach. | sentence of D-402 | To do 23 | czy funkcje zostają bez programów |

## Out of scope

- Puste miejsca w funkcjach: robi je a note of the author's.
- Funkcja w funkcji.
- Gotowe funkcje od gry i wymiana funkcji między graczami.
- Podpowiedź, że reguły się powtarzają i warto zrobić z nich funkcję: robi ją a note of the author's.
- Samouczek pisania programu, który wyjaśni też grupy i funkcje: osobne zadanie.
