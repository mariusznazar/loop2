**State: ready** — nothing is needed to go on, but items 1 to 6 under *Fix or let through* wait for your answer, the first about what Martwa strefa really rewards.

## What you will see

Two new maps stand in a new region „Pustkowie”, the last one in the catalog.

- **Pustkowie** opens after Las. It is frosty (5 °C), it holds berries only, not a single stick, and you carry in at most 10 pieces. You solve it with a streak of 196 minutes. It asks for the spell „Otul”; without it you can still bring wood.
- **Martwa strefa** opens after Las — jar. It is warm (37 °C), it holds the four resources of Las and no stone, and you solve it with a streak of 540 minutes together with three beaten wolf attacks. A wolf attacks more often than on any other map (3.4 % a minute after 29 quiet minutes). It puts out all six spell trees of the mage: you light no fire there and cast no spell, and the bought branches of those trees do nothing there either.
- The map card of Martwa strefa lists „gasi: {skill}” for each of the six trees. In a map run there, a rule with a spell is skipped and shows „wygaszone na tej mapie”, the rule window greys the spells with the same reason, and the times and prices shown there ignore the branches that do not act.
- An old fault is fixed on every map: the game discarded its own saved game when a manual map run was completed in the very minute a walk ended.
- The balance instrument now gathers supplies for a comparison by playing the maps, so the comparisons on Las — jar and Martwa strefa finally hold the club.

The measurement of every map on seeds 1 to 500: both new maps can be solved and are harder than the maps that open them, every map already in the game keeps both, and Las — matecznik is still solved by no program. Both new maps are very hard for the measured character: Pustkowie is solved on 0.2 % of the seeds, Martwa strefa on 6 %, against 6.4 % for Las — jar, which opens it. On each of the three walls the program with the thing does better than the best one without it: Pustkowie 0.2 % against 0 %, Martwa strefa 6.8 % against 2.8 %, Las — jar 7 % against 6.4 %.

![The card of Pustkowie](https://github.com/mariusznazar/screenshots/blob/a94fd46083c635865b84f054e3248b295aa6b15c/loop2/mapy-maga/karta-pustkowie-passa-196-1280.png?raw=true)
![The card of Pustkowie on a phone](https://github.com/mariusznazar/screenshots/blob/a94fd46083c635865b84f054e3248b295aa6b15c/loop2/mapy-maga/karta-pustkowie-passa-196-360.png?raw=true)
![The card of Martwa strefa](https://github.com/mariusznazar/screenshots/blob/60431ff8e60fa9c78e6dfab770d4d14b59db52d8/loop2/mapy-maga/karta-martwa-strefa-szansa-34-1280.png?raw=true)
![The card of Martwa strefa on a phone](https://github.com/mariusznazar/screenshots/blob/60431ff8e60fa9c78e6dfab770d4d14b59db52d8/loop2/mapy-maga/karta-martwa-strefa-szansa-34-360.png?raw=true)
![The rule window on Martwa strefa](https://github.com/mariusznazar/screenshots/blob/cfaa92f740f9efa8b3f0cc7d08d935f91fe6bd18/loop2/mapy-maga/martwa-strefa-wybor-czynnosci-1280.png?raw=true)
![The rule window on Martwa strefa on a phone](https://github.com/mariusznazar/screenshots/blob/cfaa92f740f9efa8b3f0cc7d08d935f91fe6bd18/loop2/mapy-maga/martwa-strefa-wybor-czynnosci-360.png?raw=true)

### Underneath

The two maps are data; the putting out of skills by a map is a new rule of the simulation, covered in the load of a saved game; the balance instrument gained a way to gather a missing item from another map, a list of programs that also hold the thing compared, and a rule for how such a program is written.

## For you to decide

### Needed from you

none

### Fix or let through

1. **On Martwa strefa the bandages give almost the whole advantage; the club gives little.** A player who prepares for the map will feel that dressing wounds pays, while the club barely does. In the comparison the program with both wins 34 of 500 seeds, and 26 of those wins end without a club in hand; without any stone, so without a club, the same program wins 30 seeds. The club is made in only 22 of 500 runs. So the map asks for the thing it was meant to ask for only in part. Doing something in this request means rethinking what makes the club pay on this map, with a new measurement and a review; it is no small step, and the measuring program was already rewritten once and may not be rewritten again. Making a task of it costs a later session; undoing it, nothing. Letting it through leaves a map that mostly rewards bandages. I recommend making a task, since the question is about the map's design; its weak point: until then the club is a thing you carry here for little. Do it in this request, make a task of it, or let it through? (Balance measurement)
2. **Pustkowie barely rewards „Otul”, and wood with „Czysty płomień” beats it by far.** Only the program that warms itself with „Otul” solves the map, on 1 of 500 seeds, and no other program solves any, so „better with the thing” is met by one seed. An experiment gave the program that carries wood the branch „Czysty płomień”, which the measured character cannot afford: it solved 94.6 %. A player who bought that branch will probably pass Pustkowie without „Otul” far more easily than with it. The task rules out changing the map's numbers for this comparison; doing something here means rethinking the map or what the measurement buys, a new measurement of every map and a review; undoing it, a correction. Making a task of it costs a later session. Letting it through leaves the map as measured. I recommend a task, since the question is what the map should ask and how the instrument buys passive branches; its weak point: players meet the map as it is until then. Do it in this request, make a task of it, or let it through? (Balance measurement)
3. **Some things were not tried in a browser or by a deeper test tool.** Nobody played either new map to the end in a browser, ran an earning loop or a death on them there, looked at Firefox, Edge or a real phone, or ran the tool that checks whether tests notice small mistakes in the code on most of the changed files of the simulation (only the file of the new rule's judgement, and the saved game by hand). If something is wrong there, the first player to meet it finds it. Running them costs a session with a long composed state and about an hour of the tool; undoing it, nothing. Making a task of it costs a later session. Letting it through accepts that risk. I recommend letting it through, since the measurement plays the same simulation as the game and the tests hold the new rule; its weak point: nobody has seen the new maps played to their end by a person. Do it in this request, make a task of it, or let it through? (Checks, 4)
4. **A chosen but greyed cell in the rule window shows no sign that it is chosen.** On Martwa strefa a rule with a spell holds a greyed cell that looks like any other greyed cell, though the rule keeps it; the fault is older than this change, which only makes it more frequent, and the walk of the running game found it. Making a task of it costs a later session and a small change of the style with a test; undoing it, cheap. Letting it through leaves the player to read the rule's row, which still names the action. I recommend a task, since it concerns every greyed cell of the game; its weak point: players meet it first on this map. Make a task of it? (Findings outside the task's scope, 2)
5. **On a phone, a link on a card of a map is smaller than a finger needs.** While a map run is unfinished, the card's link „Wróć do niego i je zakończ, żeby wysłać postać.” is 17 pixels tall, under the 48 pixels a touch target asks; the walk of the running game found it, and whether the exception for a link inside a sentence covers it was not checked. A player on a phone may miss the link. Making a task of it costs a later session; letting it through leaves it. I recommend a task, since the fix belongs to the screen of the card, not to this change; its weak point: until then the miss stays. Make a task of it? (Findings outside the task's scope, 4)
6. **The review of the whole change did not read every decision of the foundation in full.** It read 13 of the 131 it selected whole and judged the rest by their one-line summaries; of the decision on the map card it did not read the unchanged middle of its list of checks. A conflict hidden there would reach the product unnoticed. Reading the rest costs a fresh reviewer and about an hour; undoing it, nothing. A task costs the same later. Letting it through accepts the usual practice of the cycle, which also searched the foundation by the new names. I recommend letting it through; its weak point: the unread part is where a quiet contradiction would hide. Do it in this request, make a task of it, or let it through? (Checks, 5)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

7. **The measuring program of Martwa strefa was rewritten once, after its first result, by a rule decided in your name by the day's advisor.** At first the program with the club and bandages solved 0.2 % against 5.4 % without them, and it starved while making things; the task asked to stop there. The advisor answered: a rule that takes time from survival (making, gathering for the thing, dressing outside combat) stands below every rule of the program it is built on; a rule that is itself survival thanks to the thing or the spell (a strike with the club in combat, „Otul” against the cold) stands above its plain counterpart. Only the order changed, no threshold. This replaces for this once the task's „written once and not tuned to a result”. The program that warms with „Otul” stays as it was. The same rule now stands in the instrument's instructions for programs of later maps.
8. **Numbers of the two maps that differ from the predecessor game, and why.** Pustkowie: the streak is 196 minutes instead of 480, since with 480 no program solved a single seed; 196 is the smallest cut that passes among those measured. It lays no stone, which belongs to Zbocze. Martwa strefa: the wolf attacks with 3.4 % a minute and 29 quiet minutes instead of 1.5 % and 90, since otherwise the map came out easier than Las — jar; its solving asks a streak of 540 minutes beside the three attacks. Each was the smallest measured change that passes; Martwa strefa passes by two seeds of 500, so a small later change could tip it over. Frost, warmth, the cap of what you carry in and the wolf's own strength stay.
9. **The new measuring program of Martwa strefa** takes two stones from the chest and nothing else and makes the club, the rope and the bandages on the map.
10. **Where Pustkowie stands among the maps:** after the Las — głębiej rungs, before Zbocze, so after solving Las the buttons „Otwarte” list them in that order. The other reading would put it after the jar.
11. **The price and time shown for an action in the rule window on Martwa strefa ignore the bought branches that do not act there.** Showing the cheaper price would promise something the map does not give.
12. **The fix of the old saving fault widens what the game loads on every map,** not only on the new ones; without it the new maps' own saves were thrown away.
13. **Records of the foundation you did not see in the task, written by the cycle:** a new rule that the balance instrument, only where no single map can gather a program's whole list of supplies, lets a second map feed the first with real map runs, one level deep (its pair of examples is quoted below); a changed rule that a comparison's row without the thing leaves out the programs you name as holding it; the order of the maps in the test of the data, now naming both new maps; one new sentence that a spell with nothing to point at reads „nie znasz jeszcze celu” rather than „wygaszone na tej mapie”; and rewritten lists of what tests check for the seven rules the change touched. (Foundation entries)
14. **Two tests that guard unbreakable rules of the game changed only by listing the two new maps,** and one such test gained a case on Martwa strefa; the checks they make are unchanged. (Foundation entries)

## Cost

About 10 hours 19 minutes of work (4 hours 1 minute without waiting for tools), 589 million tokens, almost all read from cache: 379 million on the orchestrator's model (Sonnet 5.5, which also ran the middle class), 173 million on the strongest allowed (Opus 5.5), 37 million on the smallest (Haiku 5.5). One round of review on the design, one on the saved-game part, one on the whole change with one fix; the reviews of the final steps and of the last two changes passed; the first CI run was red on two tests, fixed and reviewed. Several long balance measurements ran, about half an hour each. The table of stages is in the record linked under *Course of the cycle*.

No copy of an agent's check was left behind. One directory of an earlier task still stands because the cleaning script could not remove it; nothing waits for it and you may remove it by hand.

## How to merge

Use a merge commit that keeps the commits, since the link to the record of this cycle survives only then.

The foundation has waited for a review through 76 merges since the tag of the last review; the review is the skill `the-way-review-foundation`, started in a session in this repository, and the backlog already holds its line, „Przegląd fundamentu loop2”. Nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowa** — nic nie jest potrzebne, żeby iść dalej, ale punkty 1–6 z „Napraw albo przepuść” czekają na Twoją odpowiedź; pierwszy o tym, co Martwa strefa naprawdę nagradza.

## Co zobaczysz

W katalogu stoją dwie nowe mapy w nowym regionie „Pustkowie”, ostatnim na liście.

- **Pustkowie** otwiera się po Lesie. Jest mroźne (5 °C), ma tylko jagody, ani jednego patyka, a wnosisz najwyżej 10 sztuk. Rozwiązujesz je passą 196 minut. Pyta o czar „Otul”; bez niego można wnieść drewno.
- **Martwa strefa** otwiera się po Lesie — jar. Jest ciepła (37 °C), ma cztery zasoby Lasu bez kamienia, a rozwiązujesz ją passą 540 minut razem z trzema pokonanymi napaściami wilka. Wilk napada tu częściej niż gdzie indziej (3,4 % na minutę po 29 minutach spokoju). Mapa wygasza wszystkie sześć drzew czarów maga: nie rozpalisz ognia ani nie rzucisz czaru, a wykupione gałęzie tych drzew też tam nie działają.
- Karta Martwej strefy ma wiersze „gasi: {umiejętność}” dla sześciu drzew. W przejściu reguła z czarem jest pomijana i pokazuje „wygaszone na tej mapie”, okno reguły wyszarza czary z tym samym powodem, a pokazane czasy i ceny nie liczą gałęzi, które tu nie działają.
- Naprawiony stary błąd na wszystkich mapach: gra odrzucała własny zapis, gdy ręczne przejście kończyło się w tej samej minucie co marsz.
- Przyrząd balansu zbiera teraz zapas porównania, grając mapy, więc porównania na jarze i Martwej strefie wreszcie mają tłuk.

Pomiar wszystkich map na ziarnach 1–500: obie nowe mapy da się rozwiązać i są trudniejsze od map, które je otwierają; mapy już w grze zachowują jedno i drugie; Lasu — matecznika dalej nie rozwiązuje żaden program. Obie nowe mapy są bardzo trudne dla mierzonej postaci: Pustkowie 0,2 % ziaren, Martwa strefa 6 % (wobec 6,4 % Lasu — jar, który ją otwiera). Na każdej z trzech ścian program z rzeczą wychodzi lepiej niż najlepszy bez niej: Pustkowie 0,2 % wobec 0 %, Martwa strefa 6,8 % wobec 2,8 %, jar 7 % wobec 6,4 %. Zrzuty ekranu stoją wyżej, w części angielskiej.

### W skrócie

Mapy to dane; wygaszanie umiejętności przez mapę to nowa reguła symulacji, objęta też wczytywaniem zapisu gry; przyrząd balansu dostał zbieranie brakującej rzeczy z innej mapy, listę programów, które też mają porównywaną rzecz, i zasadę pisania takiego programu.

## Do rozstrzygnięcia

### Potrzebne od Ciebie

none

### Napraw albo przepuść

1. **Na Martwej strefie niemal całą przewagę dają opatrunki, a tłuk prawie nic.** Gracz przygotowujący się na tę mapę odczuje, że opatrywanie się opłaca, a tłuk ledwo. W porównaniu program z obiema rzeczami wygrywa 34 z 500 ziaren i 26 z tych wygranych kończy się bez tłuka w ręku; bez żadnego kamienia, czyli bez tłuka, ten sam program wygrywa 30 ziaren. Tłuk powstaje tylko w 22 z 500 przejść. Mapa pyta więc o to, o co miała pytać, tylko częściowo. Zrobienie czegoś w tej prośbie to przemyślenie, co sprawia, że tłuk się tu opłaca, z nowym pomiarem i przeglądem; to nie jest drobiazg, a program pomiarowy przepisano już raz i drugi raz nie wolno. Zadanie kosztuje późniejszą sesję; cofnięcie nic. Przepuszczenie zostawia mapę nagradzającą głównie opatrunki. Polecam zadanie, bo to pytanie o projekt mapy; słaby punkt: do tego czasu tłuk nosi się tu po niewiele. Zrobić w tej prośbie, zrobić zadanie czy przepuścić?
2. **Pustkowie ledwo nagradza „Otul”, a drewno z „Czystym płomieniem” bije go na głowę.** Mapę rozwiązuje tylko program grzejący się „Otulem”, na 1 z 500 ziaren, a żaden inny na żadnym, więc „z rzeczą lepiej” spełnia jedno ziarno. Próba dała programowi z drewnem gałąź „Czysty płomień”, której mierzona postać nie ma za co kupić: rozwiązał 94,6 %. Gracz, który ją wykupił, przejdzie Pustkowie bez „Otula” prawdopodobnie dużo łatwiej niż z nim. Zadanie zabrania stroić liczby mapy pod to porównanie; zrobienie czegoś to przemyślenie mapy albo tego, co kupuje pomiar, nowy pomiar wszystkich map i przegląd; cofnięcie to poprawka. Zadanie kosztuje późniejszą sesję. Przepuszczenie zostawia mapę, jak zmierzona. Polecam zadanie, bo pytanie brzmi, o co mapa ma pytać i jak przyrząd kupuje gałęzie bierne; słaby punkt: do tego czasu gracze grają mapę taką, jaka jest. Zrobić w tej prośbie, zrobić zadanie czy przepuścić?
3. **Kilku rzeczy nie sprawdzono w przeglądarce ani głębszym narzędziem testowym.** Nikt nie zagrał żadnej z nowych map do końca w przeglądarce, nie puścił na nich pętli ani nie doprowadził tam do śmierci, nie sprawdził Firefoksa, Edge ani prawdziwego telefonu i nie uruchomił narzędzia sprawdzającego, czy testy zauważają drobne błędy, na większości zmienionych plików symulacji (sprawdzono tak tylko plik nowej reguły, a zapis gry ręcznie). Jeśli coś tam nie gra, znajdzie to pierwszy gracz. Koszt sprawdzenia: sesja z długim złożonym stanem i około godziny narzędzia; cofnięcie nic nie kosztuje. Zadanie kosztuje późniejszą sesję. Przepuszczenie przyjmuje to ryzyko. Polecam przepuścić, bo pomiar gra tę samą symulację co gra, a testy trzymają nową regułę; słaby punkt: nikt nie widział nowych map zagranych do końca przez człowieka. Zrobić w tej prośbie, zrobić zadanie czy przepuścić?
4. **Wybrana, ale wyszarzona komórka w oknie reguły nie pokazuje, że jest wybrana.** Na Martwej strefie reguła z czarem trzyma wyszarzoną komórkę wyglądającą jak każda inna wyszarzona, choć reguła ją pamięta; błąd jest starszy niż ta zmiana, która tylko czyni go częstszym, i znalazło go przejście działającej gry. Zadanie kosztuje późniejszą sesję i małą zmianę stylu z testem; cofnięcie tanie. Przepuszczenie zostawia graczowi odczyt z wiersza reguły, który nadal nazywa czynność. Polecam zadanie, bo dotyczy to każdej wyszarzonej komórki w grze; słaby punkt: gracze spotkają to najpierw na tej mapie. Zrobić z tego zadanie?
5. **Na telefonie link na karcie mapy jest mniejszy, niż potrzebuje palec.** Przy niezakończonym przejściu link „Wróć do niego i je zakończ, żeby wysłać postać.” ma 17 pikseli wysokości, poniżej 48 pikseli celu dotyku; znalazło to przejście działającej gry, a nie sprawdzono, czy obejmuje go wyjątek dla linku w zdaniu. Gracz na telefonie może w niego nie trafić. Zadanie kosztuje późniejszą sesję; przepuszczenie zostawia tak. Polecam zadanie, bo poprawka należy do ekranu karty, nie do tej zmiany; słaby punkt: do tego czasu pudło zostaje. Zrobić z tego zadanie?
6. **Przegląd całej zmiany nie przeczytał w całości każdej decyzji fundamentu.** Przeczytał w całości 13 ze 131 wybranych, resztę ocenił po jednozdaniowych streszczeniach; z decyzji o karcie mapy nie przeczytał niezmienionego środka listy sprawdzeń. Ukryta tam sprzeczność weszłaby niezauważona. Doczytanie to świeży recenzent i około godziny; cofnięcie nic nie kosztuje. Zadanie kosztuje to samo później. Przepuszczenie to zwykła praktyka cyklu, który i tak przeszukał fundament po nowych nazwach. Polecam przepuścić; słaby punkt: właśnie w nieprzeczytanej części mogłaby siedzieć cicha sprzeczność. Zrobić w tej prośbie, zrobić zadanie czy przepuścić?

### Przyjmujesz przez scalenie

Scalenie przyjmuje te pozycje; jeśli któraś Ci nie odpowiada, powiedz która.

7. **Program pomiarowy Martwej strefy przepisano raz, po pierwszym wyniku, zasadą, którą w Twoim imieniu rozstrzygnął doradca dnia.** Najpierw program z tłukiem i opatrunkami rozwiązywał 0,2 % wobec 5,4 % bez nich i głodował, robiąc rzeczy; zadanie kazało się wtedy zatrzymać. Doradca odpowiedział: „reguła, która zabiera czas przetrwaniu (wytwarzanie, zbieranie na rzecz, opatrywanie poza walką), stoi pod wszystkimi grupami programu bazowego; reguła, która sama jest przetrwaniem dzięki rzeczy albo czarowi (cios tłukiem w walce, Otul przeciw zimnu), stoi w swojej grupie przetrwania nad bazowym odpowiednikiem.” Zmieniła się tylko kolejność, żaden próg. To raz zastępuje zdanie zadania „pisany raz, bez dobierania progów pod wynik”. Program grzejący się „Otulem” został bez zmian. Ta sama zasada stoi teraz w instrukcji przyrządu dla programów map dodanych później.
8. **Liczby obu map inne niż w starej grze i dlaczego.** Pustkowie: passa 196 minut zamiast 480, bo przy 480 żaden program nie rozwiązywał ani jednego ziarna; 196 to najmniejsze cięcie z mierzonych, które przechodzi. Nie ma kamienia, który należy do Zbocza. Martwa strefa: wilk napada z szansą 3,4 % na minutę i 29 minutami spokoju zamiast 1,5 % i 90, bo inaczej mapa wychodziła łatwiejsza niż jar; rozwiązanie wymaga passy 540 minut obok trzech napaści. Każda to najmniejsza mierzona zmiana, która przechodzi; Martwa strefa przechodzi o dwa ziarna z 500, więc mała późniejsza zmiana może to przechylić. Mróz, ciepło, pułap wnoszenia i siła samego wilka zostają.
9. **Nowy program pomiarowy Martwej strefy** bierze ze skrzynki tylko dwa kamienie, a tłuk, sznur i opatrunki robi na mapie.
10. **Miejsce Pustkowia w kolejności map:** po stopniach Lasu — głębiej, przed Zboczem, więc po rozwiązaniu Lasu przyciski „Otwarte” stoją w tej kolejności. Inne odczytanie stawiałoby je za jarem.
11. **Cena i czas czynności w oknie reguły na Martwej strefie nie liczą wykupionych gałęzi, które tam nie działają.** Pokazanie tańszej ceny obiecywałoby coś, czego mapa nie daje.
12. **Naprawa starego błędu zapisu poszerza to, co gra wczytuje, na wszystkich mapach,** nie tylko nowych; bez niej gra wyrzucała zapisy nowych map.
13. **Zapisy fundamentu, których nie widziałeś w zadaniu, napisane przez cykl:** nowa reguła, że przyrząd balansu tylko wtedy, gdy żadna mapa sama nie zbierze całej listy zapasów programu, pozwala drugiej mapie zasilać pierwszą prawdziwymi przejściami, na jeden poziom (para przykładów niżej); zmieniona reguła, że wiersz porównania „bez rzeczy” pomija programy wskazane jako też mające rzecz; kolejność map w teście danych z obiema nowymi mapami; jedno nowe zdanie, że czar bez celu pokazuje „nie znasz jeszcze celu”, a nie „wygaszone na tej mapie”; i przepisane listy tego, co sprawdzają testy, dla siedmiu dotkniętych decyzji.
14. **Dwa testy pilnujące niełamalnych reguł gry zmieniły się tylko o wpisanie dwóch nowych map,** a jeden taki test dostał przypadek na Martwej strefie; to, co sprawdzają, się nie zmieniło.

## Koszt

Około 10 godzin 19 minut pracy (4 godziny 1 minuta bez czekania na narzędzia), 589 milionów tokenów, prawie całość z pamięci podręcznej: 379 milionów na modelu orkiestratora (Sonnet 5.5, który prowadził też klasę średnią), 173 miliony na najmocniejszym dozwolonym (Opus 5.5), 37 milionów na najmniejszym (Haiku 5.5). Jedna runda przeglądu projektu, jedna części zapisu gry, jedna całej zmiany z poprawką; przeglądy końcowych kroków i dwóch ostatnich zmian przeszły; pierwsza bramka CI padła na dwóch testach, poprawionych i przejrzanych. Było kilka długich pomiarów balansu, po około pół godziny. Tabela etapów jest w zapisie przebiegu podlinkowanym na końcu.

Żadna kopia robocza agenta nie została. Jeden katalog wcześniejszego zadania nadal stoi, bo skrypt sprzątający nie dał rady go usunąć; nic na niego nie czeka, możesz go usunąć ręcznie.

## Jak scalić

Scal commitem scalającym, który zachowuje commity — tylko tak przetrwa link do zapisu przebiegu.

Fundament czeka na przegląd przez 76 scaleń od tagu ostatniego przeglądu; przegląd to skill `the-way-review-foundation`, uruchamiany w sesji w tym repozytorium, a w backlogu już stoi jego linia „Przegląd fundamentu loop2”. Nic w tej prośbie na niego nie czeka.

</details>

## Technical changes

- **Foundation, before any code** (`888be596`): D-120, D-289, D-308, D-310, D-327, D-466, D-468 changed, D-477 new; five test files requoted in comment lines only.
- **Data and overlays** (slices 1, 2, 14, 17; `3862efae`, `83781fd8`, `31272157`, `d68d784f`, `ec5bad19`): the two overlays removed, a made-up map `balance/overlays/example.json` in their place; maps `wasteland` and `deadZone` with the field `suppresses`; their final numbers (streak 196; wolf attack 0.034 a minute after 29 quiet minutes; streak 540 with three beaten attacks).
- **Simulation** (slices 3 to 6 and 9, with the fixes; `2f778b92` to `72b00af4`, `4904f3fe`, `8b3ce975`, `359aa790`, `4a65de58`): the solving condition moved to `solving.ts` (size limit); a suppressed skill leaves the repertoire and its branches act on nothing; the reason „wygaszone na tej mapie” and the order of the reasons; the load of a saved game refuses on a suppressing map what only a suppressed skill gives; a manual run completed as a walk ended now loads on every map.
- **Screens** (slices 7, 8; `7f110de1`, `268dd646`, `ba51cdf2`): the rule window greys suppressed actions with their reason, prices and times without suppressed branches; the card's „gasi:” lines.
- **Balance instrument** (slices 10 to 12, 15 and 16; `a603d0b0`, `40bf2bd7` to `3b5f41ce`, `b423115d`): a new reference program of Martwa strefa, last on the list, its rules ordered by the principle of item 7; the stock of a program's list fed by a supplier map; the flag `--holder-programs`; tests that list the maps take the new ones.
- **Documents** (slice 13, the fix and the return steps; `44d1c60f`, `3f415df7`, `61661d4b`, `ecc18af8`, `a8915f5b`): the balance skill (both copies); the guidelines of the saved game, testing and the styleguide; *Verification* fields of seven decisions.
- **Fix of the red first CI run** (`449f0e7d`): the end-of-run window's tests expect Pustkowie after Las and Martwa strefa after Las — jar.

## Checks

1. **Final gate:** the CI run on the last head of this branch; the cycle has no local time of it. The pushes that start it waited for the signal `start` of the day's advisor, as you asked. **The first run, on the head `9f0f3aa0` (https://github.com/mariusznazar/loop2/actions/runs/47168650744), was red after 3 minutes 17 seconds:** of 4002 tests of the node stage 2 failed, in `tests/view/end-window-lines.test.mjs` and `tests/view/end-window.test.mjs`, whose end-of-run window did not expect the button „Otwarte: Pustkowie →” after Las; the stages after the node tests did not run on that head. The fix `449f0e7d` (tests only, reviewed `PASS`) also corrected a second stale expectation the run could not reach (Las — jar opens Martwa strefa). Before the next push, on the cycle's system, 80 Python test files ran one at a time (459 tests, no failure) with the foundation and instruction-files checks (exit 0), as the day's advisor allowed; the 16 files of `tests/deploy/`, the three container tests and the whole `npm test` were not run there. The result of the run on the new head is written here after the run.
2. **Gate on the base** (`0f1152a8`): not run; the base is a merge commit whose tree equals that of the branch it merged, so the list of failing tests came from the final gate of the earlier cycle (https://github.com/mariusznazar/loop2/pull/191, CI on `042cd4ac`, passed): none failing.
3. **Measurement of every map** (mode `progression`, seeds 1-500, build of `ec5bad19`; tables below): passed; the review of the last changes re-ran the chain of Martwa strefa on `a8915f5b` with the same rows. Runs stopped unfinished at 30 minutes, each rerun to its end unless named: the first comparison of Martwa strefa on `31272157` and on `ec5bad19`; the comparisons of the jar and Martwa strefa on the base of slice 14 did not run there.
4. **Not checked:** neither new map played to its end, no earning loop or death on them, no Firefox, Edge or real phone; StrykerJS run only on `understanding.ts` (92.6 % and 91.7 %; the survivors judged equivalent or without a case in today's data) and, by hand mutants, on `saved-game.ts`; not on `run.ts`, `combat.ts`, `spells.ts`, `game.ts`, `program.ts`; on `data/maps.ts` only on its last changed line, for which it makes no mutant of a number.
5. **Reading of the review of the whole change:** 13 of the 131 decisions of its index read whole, the rest by their binding sentences; D-327 read without the unchanged middle of its *Verification*; the styleguide read in part; no glossary entry opened.
6. **Focused checks of the cycle:** each slice's focused tests with their commands and exit codes are in the reports of the record; the foundation check and the instruction-files check on the head exit 0; every report names its own-work check, and the walks of slices 4, 5, 7, 8, 9, 14, 17 and of the fix of the whole change are in the reports. No focused test fails on the head.
7. **Screenshots:** the card of Pustkowie (commit `a94fd460` of the screenshots repository), of Martwa strefa (`60431ff8`) and the rule window on Martwa strefa (`cfaa92f7`), 1280 px and 360 px with touch.
8. **Working copies left:** none.
9. **Directories of earlier tasks kept:** `czary-maga`, branch `task/czary-maga`, removal failed (git removed the checkout, the directory still stands).
10. **Process checks:** on the original of the record, the remarks check (last run exit 0, 50 items) and the check of the form of the rounds (exit 0); on the committed copy: written and checked after this commit. This description: written and checked after this commit.

## Foundation entries

- D-120 — `row 1`: on a map whose data list a skill as suppressed, a character uses neither its actions nor its branches there, as if the skill were not among its archetype's predispositions.
- D-310 — `row 2`, `row 11`: a rule with such an action reads „wygaszone na tej mapie”, after „jeszcze nieodkryte: {name}” and „gałąź niewykupiona”.
- D-289 — `row 3`: the rule panel greys such an action with that reason. A further sentence is `the cycle's`: a suppressed action with nothing to point at reads „nie znasz jeszcze celu”.
- D-308 — `row 4`: such a rule shows as outside the repertoire.
- D-327 — `row 5`: the card's part „Odbiera” holds „gasi: {umiejętność}” in `warning` for each suppressed skill.
- Rows 6 to 10 — data and comments of the two maps, no entry.
- D-466 — `the cycle's`: its *Verification* names Pustkowie after Las — głębiej IV and Martwa strefa after Las — jar.
- D-468 — `the cycle's`: both rows of a comparison take their stock by the check's function, which feeds a candidate by its supplier where no one map completes the list; the row without the thing leaves out the programs named as holding it.
- D-477 — `the cycle's`, new: the stock of a program's list comes from one-map attempts from an empty chest, and only where none completes the list from one fed attempt, one level deep, taken only where strictly better. Its pair of examples: *complies* — „a supplier whose own stock came from a fed attempt filling the chest by runs of its map alone”; *violates* — „the runs of a supplier fed in their turn by runs of its own supplier”.
- *Verification* of D-120, D-289, D-308, D-310, D-327, D-468 and D-477 — `the cycle's`: names the tests that now hold their sentences and keeps pairs only for parts no test holds.
- **Invariant tests:** `tests/invariants/test_content_identifiers.py` (content-identifiers) and `tests/invariants/test_map_run_tiles.py` (map-run-tiles) list the two maps, the driver of the second counting Las — jar as solved so Martwa strefa can be sent to; `tests/balance/agreement.test.mjs` (instrument-game-agreement) gains a case on Martwa strefa.
- **Tests with lines `decision:` added or altered:** new `tests/sim/suppression.test.mjs`, `suppression-effects.test.mjs`, `suppression-reasons.test.mjs`, `saved-game-suppression.test.mjs`, `dead-zone-program.test.mjs`, `tests/view/suppressed-pick.test.mjs`, `tests/balance/progression-feed.test.mjs`; changed `tests/balance/progression.test.mjs`, `cli.test.mjs`, `tests/sim/data.test.mjs`, `action-targets.test.mjs`, `pressure.test.mjs`, `tests/view/map-lines.test.mjs`, `map-catalog.test.mjs`, `maps-record.test.mjs`, `maps-screen.test.mjs`, `catalog-lines.test.mjs`. The foundation check lists no invariant for a corrected sentence.

## Minor findings

1. Review of the fix of the whole change, N-1: the new case of the shared judgement changes the game's skill data in place during the run and restores it, against the testing guideline that cases share only unmodified data (`tests/sim/suppression-reasons.test.mjs:104-114`).
2. Review of the fix of the whole change, N-2: „every pair suppressed” has no test for a kind of action that takes an item; StrykerJS leaves `every` → `some` alive (`src/browser/sim/understanding.ts:123`), equivalent on today's data.
3. Review of the return step, M-1: the skill still says the widened maps are measured „before it”, while the code measures Las — jar first (both copies of the balance skill).
4. Review of the return step, M-2: D-468's example names only Zbocze and Las — głębiej II for Las — jar, without Pustkowie; „such as” keeps it true.
5. Review of the whole change, M-6, withdrawn after the author's objection: `src/browser/view/program-editor.ts` stands near the 800 lines of code D-425 allows; the next change of the rule panel moves a part out first.

## Findings outside the task's scope

1. A pair of action grown by two skills, one of them suppressed, would make the load refuse practice the game pays; no pair of today's data has two (`src/browser/sim/skills.ts:207-214`, `src/browser/sim/saved-game.ts`).
2. A chosen greyed cell of the pick shows no chosen frame (`src/browser/styles.css:662-667`), though D-289 says such a value shows as picked and greyed; seen by the walk of slice 7 on Martwa strefa.
3. The balance skill still says the map check runs „24 programs” while the list holds 29 (older than this change; seen by the return step).
4. On the phone layout the card's link „Wróć do niego i je zakończ, żeby wysłać postać.” measures 283 × 17 px, under the 48 px of the touch target, while a map run is unfinished; seen by the walk of slice 17; whether D-396's exemption for a link in a sentence covers it was not checked.
5. Review of the fix of the red CI run: the comment above the test at `tests/view/end-window.test.mjs:567-569` describes a case the test does not check (older than this change).

## Balance measurement

Numbers changed against the predecessor game: see item 8. The comparisons with the thing each row holds or lacks (labels `P1`… are the programs' places in the list of reference programs):

| Map | Program | The thing | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- | --- |
| Pustkowie | P1 | without Otul | 0 % | — | cold 500 | 0 |
| Pustkowie | P27 | with Otul | 0.2 % | 366 | cold 483, hunger 16 | 0 |
| Martwa strefa | P9 | without the club and the bandages | 2.8 % | 540 | combat 476, hunger 10 | 0 |
| Martwa strefa | P29 | with the club and the bandages | 6.8 % | 540 | combat 446, hunger 20 | 0 |
| Las — jar | P10 | without the club | 6.4 % | 586 | combat 396, cold 72 | 0 |
| Las — jar | P26 | with the club | 7 % | 586 | combat 362, cold 103 | 0 |

Pustkowie: stock from Skraj lasu, Las, Las — głębiej; the row without Otul is the first of the programs that all solve nothing. Martwa strefa: stock from the chain widened with Pustkowie, Zbocze and Las — głębiej II; the row with the things took 12 runs on Zbocze fed by Skraj lasu, so its stock holds the two stones; its programs with spells stay in the row without the things, the map putting the spells out. Las — jar: the row with the club holds the stone (14 runs on Zbocze fed by Skraj lasu).

**The club and the bandages on Martwa strefa** (the comparison's character, seeds 1-500): the program with them solves 34 map runs, 8 of them ending with a club; it makes the club in 22 of 500 runs, dresses in 58 and dies of hunger in 20. Without any stone, in the map's own check, it solves 30 (6 %). Before the program was rewritten (item 7) it solved 1 run and died of hunger in 124.

**The rule of building a reference program that holds a thing or a spell** (item 7; both copies of the balance skill): a rule that takes time from survival (making, gathering for the thing, dressing outside combat) stands below every group of the base program; a rule that is itself survival thanks to the thing or the spell (a strike with the club in combat, „Otul” against the cold) stands in its survival group above the base counterpart.

The probe on Pustkowie, the program that carries wood (P22): without „Czysty płomień” 0 %; with the branch asked of the comparison's practice 0 % (2 points, price 3); with the rank granted 94.6 % (473 of 500).

<details>
<summary>The two tables of the mode progression, every map, programs by label only</summary>

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Skraj lasu | P1 | 0 % | — | cold 497, hunger 3 | 0 |
| Skraj lasu | P2 | 16.8 % | 840 | hunger 415, cold 1 | 0 |
| Skraj lasu | P3 | 96.4 % | 975 | cold 17, hunger 1 | 0 |
| Skraj lasu | P4 | 97 % | 712 | cold 15 | 0 |
| Skraj lasu | P5 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P6 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P7 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P8 | 96.4 % | 975 | cold 17, hunger 1 | 0 |
| Skraj lasu | P9 | 97 % | 712 | cold 15 | 0 |
| Skraj lasu | P10 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P11 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P12 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P13 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P14 | 0 % | — | hunger 499, cold 1 | 0 |
| Skraj lasu | P15 | 0 % | — | hunger 499, cold 1 | 0 |
| Skraj lasu | P16 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P17 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P18 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P19 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P20 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P21 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P22 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P23 | 97.4 % | 733 | cold 13 | 0 |
| Skraj lasu | P24 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P25 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P26 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P27 | 100 % | 480 | none | 0 |
| Skraj lasu | P28 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P29 | 0 % | — | cold 500 | 0 |
| Las | P1 | 0 % | — | cold 498, hunger 2 | 0 |
| Las | P2 | 7.4 % | 850 | hunger 313, cold 150 | 0 |
| Las | P3 | 50.4 % | 923 | cold 75, hunger 171 | 2 |
| Las | P4 | 71.8 % | 754 | cold 141 | 0 |
| Las | P5 | 62.4 % | 775 | cold 188 | 0 |
| Las | P6 | 93.8 % | 480 | cold 31 | 0 |
| Las | P7 | 94 % | 480 | cold 30 | 0 |
| Las | P8 | 50.4 % | 923 | cold 75, hunger 171 | 2 |
| Las | P9 | 92.2 % | 480 | cold 39 | 0 |
| Las | P10 | 99.4 % | 480 | cold 3 | 0 |
| Las | P11 | 62.4 % | 775 | cold 188 | 0 |
| Las | P12 | 0 % | — | cold 500 | 0 |
| Las | P13 | 0 % | — | cold 498, hunger 2 | 0 |
| Las | P14 | 0 % | — | hunger 350, cold 150 | 0 |
| Las | P15 | 0 % | — | hunger 351, cold 149 | 0 |
| Las | P16 | 0 % | — | cold 500 | 0 |
| Las | P17 | 93.8 % | 480 | cold 31 | 0 |
| Las | P18 | 93.8 % | 480 | cold 31 | 0 |
| Las | P19 | 64.8 % | 633 | cold 176 | 0 |
| Las | P20 | 93.8 % | 480 | cold 31 | 0 |
| Las | P21 | 0 % | — | cold 500 | 0 |
| Las | P22 | 0 % | — | cold 500 | 0 |
| Las | P23 | 94 % | 480 | cold 30 | 0 |
| Las | P24 | 99.4 % | 480 | cold 3 | 0 |
| Las | P25 | 95.8 % | 480 | cold 13, hunger 8 | 0 |
| Las | P26 | 98.6 % | 586 | cold 7 | 0 |
| Las | P27 | 99.4 % | 480 | cold 3 | 0 |
| Las | P28 | 99.4 % | 480 | cold 3 | 0 |
| Las | P29 | 0 % | — | cold 500 | 0 |
| Las — głębiej | P1 | 0 % | — | combat 407, cold 93 | 0 |
| Las — głębiej | P2 | 0 % | — | combat 288, cold 77, hunger 135 | 0 |
| Las — głębiej | P3 | 0 % | — | combat 384, cold 41, hunger 75 | 0 |
| Las — głębiej | P4 | 0 % | — | combat 397, cold 103 | 0 |
| Las — głębiej | P5 | 0 % | — | combat 385, cold 115 | 0 |
| Las — głębiej | P6 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P7 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P8 | 2 % | 865 | cold 137, combat 241, hunger 112 | 0 |
| Las — głębiej | P9 | 35 % | 586 | cold 191, combat 134 | 0 |
| Las — głębiej | P10 | 91.6 % | 654 | combat 24, cold 18 | 0 |
| Las — głębiej | P11 | 1 % | 852 | cold 345, combat 150 | 0 |
| Las — głębiej | P12 | 0 % | — | combat 160, cold 340 | 0 |
| Las — głębiej | P13 | 0 % | — | cold 386, combat 114 | 0 |
| Las — głębiej | P14 | 0 % | — | combat 252, cold 113, hunger 135 | 0 |
| Las — głębiej | P15 | 0 % | — | combat 395, cold 59, hunger 46 | 0 |
| Las — głębiej | P16 | 0 % | — | combat 160, cold 340 | 0 |
| Las — głębiej | P17 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P18 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P19 | 0 % | — | combat 391, cold 109 | 0 |
| Las — głębiej | P20 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P21 | 0 % | — | cold 393, combat 107 | 0 |
| Las — głębiej | P22 | 0 % | — | combat 374, cold 126 | 0 |
| Las — głębiej | P23 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P24 | 91.6 % | 654 | combat 24, cold 18 | 0 |
| Las — głębiej | P25 | 28 % | 1382 | cold 129, hunger 93, combat 138 | 0 |
| Las — głębiej | P26 | 76.8 % | 667 | combat 61, cold 55 | 0 |
| Las — głębiej | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej | P28 | 92.8 % | 654 | combat 23, cold 13 | 0 |
| Las — głębiej | P29 | 0 % | — | cold 396, combat 104 | 0 |
| Las — wataha | P1 | 0 % | — | combat 479, cold 21 | 0 |
| Las — wataha | P2 | 0 % | — | combat 457, cold 22, hunger 21 | 0 |
| Las — wataha | P3 | 0 % | — | combat 474, cold 11, hunger 15 | 0 |
| Las — wataha | P4 | 0 % | — | combat 480, cold 20 | 0 |
| Las — wataha | P5 | 0 % | — | combat 479, cold 21 | 0 |
| Las — wataha | P6 | 0 % | — | combat 492, cold 8 | 0 |
| Las — wataha | P7 | 0 % | — | combat 492, cold 8 | 0 |
| Las — wataha | P8 | 0 % | — | combat 225, cold 206, hunger 69 | 0 |
| Las — wataha | P9 | 30.6 % | 969 | combat 186, cold 161 | 0 |
| Las — wataha | P10 | 45.4 % | 1014 | combat 249, cold 24 | 0 |
| Las — wataha | P11 | 0 % | — | combat 174, cold 326 | 0 |
| Las — wataha | P12 | 0 % | — | cold 411, combat 89 | 0 |
| Las — wataha | P13 | 0 % | — | combat 277, cold 223 | 0 |
| Las — wataha | P14 | 0 % | — | combat 452, cold 27, hunger 21 | 0 |
| Las — wataha | P15 | 0 % | — | combat 479, cold 18, hunger 3 | 0 |
| Las — wataha | P16 | 0 % | — | combat 426, cold 74 | 0 |
| Las — wataha | P17 | 0 % | — | combat 492, cold 8 | 0 |
| Las — wataha | P18 | 0 % | — | combat 492, cold 8 | 0 |
| Las — wataha | P19 | 0 % | — | combat 478, cold 22 | 0 |
| Las — wataha | P20 | 0 % | — | combat 492, cold 8 | 0 |
| Las — wataha | P21 | 0 % | — | combat 153, cold 347 | 0 |
| Las — wataha | P22 | 0 % | — | combat 483, cold 17 | 0 |
| Las — wataha | P23 | 0 % | — | combat 492, cold 8 | 0 |
| Las — wataha | P24 | 45.4 % | 1014 | combat 249, cold 24 | 0 |
| Las — wataha | P25 | 5.6 % | 1117 | combat 312, cold 107, hunger 53 | 0 |
| Las — wataha | P26 | 27.8 % | 1016 | combat 310, cold 51 | 0 |
| Las — wataha | P27 | 0 % | — | combat 500 | 0 |
| Las — wataha | P28 | 47.4 % | 1014 | combat 249, cold 14 | 0 |
| Las — wataha | P29 | 0 % | — | combat 148, cold 352 | 0 |
| Las — głębiej II | P1 | 0 % | — | combat 423, cold 77 | 0 |
| Las — głębiej II | P2 | 0 % | — | combat 339, cold 58, hunger 103 | 0 |
| Las — głębiej II | P3 | 0 % | — | combat 400, cold 35, hunger 65 | 0 |
| Las — głębiej II | P4 | 0 % | — | combat 421, cold 79 | 0 |
| Las — głębiej II | P5 | 0 % | — | combat 403, cold 97 | 0 |
| Las — głębiej II | P6 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P7 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P8 | 0.4 % | 912 | combat 207, cold 176, hunger 115 | 0 |
| Las — głębiej II | P9 | 35 % | 790 | cold 186, combat 139 | 0 |
| Las — głębiej II | P10 | 87.8 % | 763 | combat 38, cold 23 | 0 |
| Las — głębiej II | P11 | 0.6 % | 884 | cold 373, combat 124 | 0 |
| Las — głębiej II | P12 | 0 % | — | combat 237, cold 263 | 0 |
| Las — głębiej II | P13 | 0 % | — | cold 406, combat 94 | 0 |
| Las — głębiej II | P14 | 0 % | — | combat 314, cold 83, hunger 103 | 0 |
| Las — głębiej II | P15 | 0 % | — | combat 422, cold 48, hunger 30 | 0 |
| Las — głębiej II | P16 | 0 % | — | combat 257, cold 243 | 0 |
| Las — głębiej II | P17 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P18 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P19 | 0 % | — | combat 414, cold 86 | 0 |
| Las — głębiej II | P20 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P21 | 0 % | — | cold 432, combat 68 | 0 |
| Las — głębiej II | P22 | 0 % | — | combat 393, cold 107 | 0 |
| Las — głębiej II | P23 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P24 | 87.8 % | 763 | combat 38, cold 23 | 0 |
| Las — głębiej II | P25 | 22 % | 1412 | cold 129, hunger 84, combat 177 | 0 |
| Las — głębiej II | P26 | 71 % | 807 | combat 89, cold 56 | 0 |
| Las — głębiej II | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej II | P28 | 90 % | 761 | combat 32, cold 18 | 0 |
| Las — głębiej II | P29 | 0 % | — | cold 423, combat 77 | 0 |
| Las — głębiej III | P1 | 0 % | — | combat 459, cold 41 | 0 |
| Las — głębiej III | P2 | 0 % | — | combat 403, cold 39, hunger 58 | 0 |
| Las — głębiej III | P3 | 0 % | — | combat 442, cold 19, hunger 39 | 0 |
| Las — głębiej III | P4 | 0 % | — | combat 459, cold 41 | 0 |
| Las — głębiej III | P5 | 0 % | — | combat 451, cold 49 | 0 |
| Las — głębiej III | P6 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P7 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P8 | 0 % | — | cold 190, combat 228, hunger 82 | 0 |
| Las — głębiej III | P9 | 35 % | 885 | cold 176, combat 149 | 0 |
| Las — głębiej III | P10 | 78.2 % | 830 | combat 82, cold 27 | 0 |
| Las — głębiej III | P11 | 0 % | — | cold 407, combat 93 | 0 |
| Las — głębiej III | P12 | 0 % | — | cold 339, combat 161 | 0 |
| Las — głębiej III | P13 | 0 % | — | combat 123, cold 377 | 0 |
| Las — głębiej III | P14 | 0 % | — | combat 389, cold 53, hunger 58 | 0 |
| Las — głębiej III | P15 | 0 % | — | combat 461, cold 29, hunger 10 | 0 |
| Las — głębiej III | P16 | 0 % | — | combat 356, cold 144 | 0 |
| Las — głębiej III | P17 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P18 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P19 | 0 % | — | combat 448, cold 52 | 0 |
| Las — głębiej III | P20 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P21 | 0 % | — | cold 441, combat 59 | 0 |
| Las — głębiej III | P22 | 0 % | — | combat 453, cold 47 | 0 |
| Las — głębiej III | P23 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P24 | 78.2 % | 830 | combat 82, cold 27 | 0 |
| Las — głębiej III | P25 | 11.8 % | 1272 | cold 112, combat 249, hunger 80 | 0 |
| Las — głębiej III | P26 | 55.4 % | 853 | combat 158, cold 65 | 0 |
| Las — głębiej III | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej III | P28 | 81.8 % | 830 | cold 24, combat 67 | 0 |
| Las — głębiej III | P29 | 0 % | — | cold 442, combat 58 | 0 |
| Las — głębiej IV | P1 | 0 % | — | combat 473, cold 27 | 0 |
| Las — głębiej IV | P2 | 0 % | — | combat 437, cold 30, hunger 33 | 0 |
| Las — głębiej IV | P3 | 0 % | — | combat 462, cold 13, hunger 25 | 0 |
| Las — głębiej IV | P4 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej IV | P5 | 0 % | — | combat 472, cold 28 | 0 |
| Las — głębiej IV | P6 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P7 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P8 | 0 % | — | combat 222, cold 205, hunger 73 | 0 |
| Las — głębiej IV | P9 | 32 % | 933 | combat 176, cold 164 | 0 |
| Las — głębiej IV | P10 | 65.4 % | 899 | combat 150, cold 23 | 0 |
| Las — głębiej IV | P11 | 0 % | — | combat 125, cold 375 | 0 |
| Las — głębiej IV | P12 | 0 % | — | cold 395, combat 105 | 0 |
| Las — głębiej IV | P13 | 0 % | — | combat 236, cold 264 | 0 |
| Las — głębiej IV | P14 | 0 % | — | combat 429, cold 38, hunger 33 | 0 |
| Las — głębiej IV | P15 | 0 % | — | combat 475, cold 22, hunger 3 | 0 |
| Las — głębiej IV | P16 | 0 % | — | combat 401, cold 99 | 0 |
| Las — głębiej IV | P17 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P18 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P19 | 0 % | — | combat 471, cold 29 | 0 |
| Las — głębiej IV | P20 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P21 | 0 % | — | combat 106, cold 394 | 0 |
| Las — głębiej IV | P22 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej IV | P23 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P24 | 65.4 % | 899 | combat 150, cold 23 | 0 |
| Las — głębiej IV | P25 | 5 % | 1295 | combat 308, cold 113, hunger 54 | 0 |
| Las — głębiej IV | P26 | 43.4 % | 899 | combat 226, cold 57 | 0 |
| Las — głębiej IV | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej IV | P28 | 68.2 % | 897 | cold 16, combat 143 | 0 |
| Las — głębiej IV | P29 | 0 % | — | combat 105, cold 395 | 0 |
| Pustkowie | P1 | 0 % | — | cold 500 | 0 |
| Pustkowie | P2 | 0 % | — | cold 500 | 0 |
| Pustkowie | P3 | 0 % | — | cold 500 | 0 |
| Pustkowie | P4 | 0 % | — | cold 500 | 0 |
| Pustkowie | P5 | 0 % | — | cold 500 | 0 |
| Pustkowie | P6 | 0 % | — | cold 500 | 0 |
| Pustkowie | P7 | 0 % | — | cold 500 | 0 |
| Pustkowie | P8 | 0 % | — | cold 500 | 0 |
| Pustkowie | P9 | 0 % | — | cold 500 | 0 |
| Pustkowie | P10 | 0 % | — | cold 500 | 0 |
| Pustkowie | P11 | 0 % | — | cold 500 | 0 |
| Pustkowie | P12 | 0 % | — | cold 500 | 0 |
| Pustkowie | P13 | 0 % | — | cold 500 | 0 |
| Pustkowie | P14 | 0 % | — | cold 500 | 0 |
| Pustkowie | P15 | 0 % | — | cold 500 | 0 |
| Pustkowie | P16 | 0 % | — | cold 500 | 0 |
| Pustkowie | P17 | 0 % | — | cold 500 | 0 |
| Pustkowie | P18 | 0 % | — | cold 500 | 0 |
| Pustkowie | P19 | 0 % | — | cold 500 | 0 |
| Pustkowie | P20 | 0 % | — | cold 500 | 0 |
| Pustkowie | P21 | 0 % | — | cold 500 | 0 |
| Pustkowie | P22 | 0 % | — | cold 500 | 0 |
| Pustkowie | P23 | 0 % | — | cold 500 | 0 |
| Pustkowie | P24 | 0 % | — | cold 500 | 0 |
| Pustkowie | P25 | 0 % | — | cold 500 | 0 |
| Pustkowie | P26 | 0 % | — | cold 500 | 0 |
| Pustkowie | P27 | 0.2 % | 366 | cold 483, hunger 16 | 0 |
| Pustkowie | P28 | 0 % | — | cold 500 | 0 |
| Pustkowie | P29 | 0 % | — | cold 500 | 0 |
| Zbocze | P1 | 0 % | — | combat 189, cold 311 | 0 |
| Zbocze | P2 | 0 % | — | hunger 204, combat 67, cold 229 | 0 |
| Zbocze | P3 | 0 % | — | hunger 109, combat 178, cold 213 | 0 |
| Zbocze | P4 | 0 % | — | combat 209, cold 291 | 0 |
| Zbocze | P5 | 0 % | — | combat 146, cold 354 | 0 |
| Zbocze | P6 | 0 % | — | combat 325, cold 173, hunger 2 | 0 |
| Zbocze | P7 | 0 % | — | combat 327, cold 171, hunger 2 | 0 |
| Zbocze | P8 | 0 % | — | hunger 115, combat 124, cold 260 | 1 |
| Zbocze | P9 | 0 % | — | cold 337, combat 83, hunger 1 | 79 |
| Zbocze | P10 | 0 % | — | hunger 307, combat 117, cold 76 | 0 |
| Zbocze | P11 | 0 % | — | combat 113, cold 371, hunger 16 | 0 |
| Zbocze | P12 | 0 % | — | cold 500 | 0 |
| Zbocze | P13 | 0 % | — | cold 340, combat 160 | 0 |
| Zbocze | P14 | 0 % | — | hunger 214, cold 258, combat 28 | 0 |
| Zbocze | P15 | 0 % | — | combat 151, hunger 122, cold 227 | 0 |
| Zbocze | P16 | 0 % | — | cold 500 | 0 |
| Zbocze | P17 | 0 % | — | combat 326, cold 172, hunger 2 | 0 |
| Zbocze | P18 | 0 % | — | combat 326, cold 172, hunger 2 | 0 |
| Zbocze | P19 | 0 % | — | cold 478, combat 22 | 0 |
| Zbocze | P20 | 0 % | — | combat 325, cold 173, hunger 2 | 0 |
| Zbocze | P21 | 0 % | — | combat 102, cold 398 | 0 |
| Zbocze | P22 | 0 % | — | combat 148, cold 352 | 0 |
| Zbocze | P23 | 0 % | — | combat 329, cold 169, hunger 2 | 0 |
| Zbocze | P24 | 0 % | — | hunger 307, combat 117, cold 76 | 0 |
| Zbocze | P25 | 4.2 % | 2738 | hunger 161, cold 190, combat 98 | 30 |
| Zbocze | P26 | 0 % | — | hunger 304, cold 81, combat 115 | 0 |
| Zbocze | P27 | 0 % | — | combat 455, cold 44, hunger 1 | 0 |
| Zbocze | P28 | 0 % | — | hunger 206, combat 111, cold 183 | 0 |
| Zbocze | P29 | 0 % | — | combat 102, cold 398 | 0 |
| Las — matecznik | P1 | 0 % | — | combat 382, cold 118 | 0 |
| Las — matecznik | P2 | 0 % | — | combat 263, cold 133, hunger 104 | 0 |
| Las — matecznik | P3 | 0 % | — | combat 350, hunger 80, cold 70 | 0 |
| Las — matecznik | P4 | 0 % | — | combat 380, cold 120 | 0 |
| Las — matecznik | P5 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P6 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P7 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P8 | 0 % | — | combat 350, hunger 80, cold 70 | 0 |
| Las — matecznik | P9 | 0 % | — | combat 380, cold 120 | 0 |
| Las — matecznik | P10 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P11 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P12 | 0 % | — | combat 160, cold 340 | 0 |
| Las — matecznik | P13 | 0 % | — | combat 160, cold 340 | 0 |
| Las — matecznik | P14 | 0 % | — | combat 216, cold 180, hunger 104 | 0 |
| Las — matecznik | P15 | 0 % | — | combat 216, cold 180, hunger 104 | 0 |
| Las — matecznik | P16 | 0 % | — | combat 160, cold 340 | 0 |
| Las — matecznik | P17 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P18 | 0 % | — | combat 330, cold 170 | 0 |
| Las — matecznik | P19 | 0 % | — | combat 287, cold 213 | 0 |
| Las — matecznik | P20 | 0 % | — | combat 330, cold 170 | 0 |
| Las — matecznik | P21 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P22 | 0 % | — | combat 362, cold 138 | 0 |
| Las — matecznik | P23 | 0 % | — | combat 367, cold 133 | 0 |
| Las — matecznik | P24 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P25 | 0 % | — | combat 343, cold 157 | 0 |
| Las — matecznik | P26 | 0 % | — | combat 336, cold 164 | 0 |
| Las — matecznik | P27 | 0 % | — | combat 492, cold 8 | 0 |
| Las — matecznik | P28 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P29 | 0 % | — | combat 375, cold 125 | 0 |
| Las — jar | P1 | 0 % | — | combat 479, cold 21 | 0 |
| Las — jar | P2 | 0 % | — | combat 457, cold 22, hunger 21 | 0 |
| Las — jar | P3 | 0 % | — | combat 474, cold 11, hunger 15 | 0 |
| Las — jar | P4 | 0 % | — | combat 480, cold 20 | 0 |
| Las — jar | P5 | 0 % | — | combat 479, cold 21 | 0 |
| Las — jar | P6 | 0 % | — | combat 492, cold 8 | 0 |
| Las — jar | P7 | 0 % | — | combat 492, cold 8 | 0 |
| Las — jar | P8 | 0 % | — | cold 285, combat 200, hunger 15 | 0 |
| Las — jar | P9 | 4.4 % | 586 | combat 362, cold 116 | 0 |
| Las — jar | P10 | 6.4 % | 586 | combat 396, cold 72 | 0 |
| Las — jar | P11 | 0 % | — | cold 314, combat 186 | 0 |
| Las — jar | P12 | 0 % | — | combat 426, cold 74 | 0 |
| Las — jar | P13 | 0 % | — | cold 219, combat 281 | 0 |
| Las — jar | P14 | 0 % | — | combat 452, cold 27, hunger 21 | 0 |
| Las — jar | P15 | 0 % | — | combat 479, cold 18, hunger 3 | 0 |
| Las — jar | P16 | 0 % | — | combat 426, cold 74 | 0 |
| Las — jar | P17 | 0 % | — | combat 492, cold 8 | 0 |
| Las — jar | P18 | 0 % | — | combat 492, cold 8 | 0 |
| Las — jar | P19 | 0 % | — | combat 478, cold 22 | 0 |
| Las — jar | P20 | 0 % | — | combat 492, cold 8 | 0 |
| Las — jar | P21 | 0 % | — | cold 351, combat 149 | 0 |
| Las — jar | P22 | 0 % | — | combat 483, cold 17 | 0 |
| Las — jar | P23 | 0 % | — | combat 492, cold 8 | 0 |
| Las — jar | P24 | 6.4 % | 586 | combat 396, cold 72 | 0 |
| Las — jar | P25 | 0 % | — | combat 430, cold 60, hunger 10 | 0 |
| Las — jar | P26 | 4.4 % | 586 | combat 351, cold 127 | 0 |
| Las — jar | P27 | 0 % | — | combat 500 | 0 |
| Las — jar | P28 | 6.4 % | 586 | combat 413, cold 55 | 0 |
| Las — jar | P29 | 0 % | — | cold 354, combat 146 | 0 |
| Martwa strefa | P1 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P2 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P3 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P4 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P5 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P6 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P7 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P8 | 0.2 % | 540 | combat 441, hunger 58 | 0 |
| Martwa strefa | P9 | 2.8 % | 540 | combat 476, hunger 10 | 0 |
| Martwa strefa | P10 | 2.8 % | 540 | combat 486 | 0 |
| Martwa strefa | P11 | 0.4 % | 540 | combat 488, hunger 10 | 0 |
| Martwa strefa | P12 | 0 % | — | combat 327, hunger 173 | 0 |
| Martwa strefa | P13 | 0 % | — | combat 499, hunger 1 | 0 |
| Martwa strefa | P14 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P15 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P16 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P17 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P18 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P19 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P20 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P21 | 1.4 % | 540 | combat 473, hunger 20 | 0 |
| Martwa strefa | P22 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P23 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P24 | 2.8 % | 540 | combat 486 | 0 |
| Martwa strefa | P25 | 2.6 % | 540 | combat 487 | 0 |
| Martwa strefa | P26 | 2.6 % | 540 | combat 485, hunger 2 | 0 |
| Martwa strefa | P27 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P28 | 2.8 % | 540 | combat 486 | 0 |
| Martwa strefa | P29 | 6 % | 540 | combat 450, hunger 20 | 0 |

Each map was measured with the practice and ranks from the first solvings of the maps before it, each by that map's best program, and with the stock its program takes, brought out by manual runs of solved maps (Skraj lasu: no manual run; Las: 4 manual runs; Las — głębiej: 4 manual runs; Las — wataha: 4 manual runs; Las — głębiej II: 4 manual runs; Las — głębiej III: 4 manual runs; Las — głębiej IV: 4 manual runs; Pustkowie: no manual run; Zbocze: 4 manual runs; Las — matecznik: no manual run; Las — jar: 4 manual runs; Martwa strefa: 100 manual runs, the stock not gathered in full).

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 100 % | yes | — | — | — | — |
| Las | 99.4 % | yes | Skraj lasu | 100 % | 99.4 % | yes |
| Las — głębiej | 92.8 % | yes | Las | 99.4 % | 92.8 % | yes |
| Las — wataha | 47.4 % | yes | Las — głębiej | 92.8 % | 47.4 % | yes |
| Las — głębiej II | 90 % | yes | Las — głębiej | 92.8 % | 90 % | yes |
| Las — głębiej III | 81.8 % | yes | Las — głębiej II | 90 % | 81.8 % | yes |
| Las — głębiej IV | 68.2 % | yes | Las — głębiej III | 81.8 % | 68.2 % | yes |
| Pustkowie | 0.2 % | yes | Las | 99.4 % | 0.2 % | yes |
| Zbocze | 4.2 % | yes | Las — głębiej | 92.8 % | 4.2 % | yes |
| Las — matecznik | 0 % | no | Las — wataha | 47.4 % | 0 % | yes |
| Las — jar | 6.4 % | yes | Las — wataha | 47.4 % | 6.4 % | yes |
| Martwa strefa | 6 % | yes | Las — jar | 6.4 % | 6 % | yes |

</details>

## Course of the cycle

- **Task and sources:** task „mapy maga” (plan item 13 of the second project plan; depends on tasks 1, 3, 12 and 24, all delivered); the task document accepted 2026-11-29, item 9 added by the day's advisor on 2026-11-30; the advisor's answers of 2026-12-03 to the stop of Martwa strefa; base `0f1152a8` of `main` after `git fetch` (the local `main` stood behind and was not used).
- **Process pin:** `45802dc2`, not moved.
- **Spec:** written for one open choice, how the comparison composes a program's supplies and which programs its row without the thing leaves out; reviewed `FAIL` twice, the last finding settled by the cycle (the new program takes stone alone).
- **Route:** planned slices: the change crosses the data, the simulation, the load of a saved game, two screens, the instrument and the foundation.
- **Plan:** 14 slices and the foundation entries; a fifteenth added after slice 8 for tests that list the maps, a sixteenth and seventeenth after the stop of Martwa strefa and the advisor's answers; further amendments gave failing checks an owner.
- **Choices:** 36 rows of the questions table (answers to agents, the plan's choices and the advisor's answers) beyond the items above.
- **Blocking findings left:** none in any code review: I-1 of the saved-game slice and I-1 of the whole change were fixed and passed their reviews; the last two changes passed theirs.
- **Record:** written after the record's commit.
