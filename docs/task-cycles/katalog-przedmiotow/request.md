**State: ready** — the change is made and reviewed; five items under *Fix or let through* wait for your answer, and the final test run on this request's last commit decides whether it can be merged.

## What you will see

The game gets eighteen new items. Each is gained by gathering, by crafting or from a beaten creature, used by a program and used up.

**Food, fire and healing.** Gathered mushrooms and herbs lie on Las — wataha, Zbocze and Las — jar.

| Item (one — 2 to 4 — 5 and more) | What it gives | What it costs |
| --- | --- | --- |
| suszona jagoda — suszone jagody — suszonych jagód | 75 satiety in 5 minutes in one backpack place (a berry: 25) | made from 3 berries |
| grzyb — grzyby — grzybów | eaten in 3 minutes (a berry: 5) | 15 satiety; gathered |
| szczapa — szczapy — szczap | feeds a campfire for 40 minutes in one place (a stick: 20) | made from 2 sticks; cannot be lit in the hand |
| pochodnia — pochodnie — pochodni | burns 6 minutes and warms 0.2 °C a minute (a stick: 3 and 0.15) | 1 stick and 1 fibre |
| zioło — zioła — ziół | the material of the poultice | gathered |
| okład z ziół — okłady z ziół — okładów z ziół | heals 40 (a bandage: 25), fits a pocket | 2 herbs, 15 minutes |

**Loot.** A beaten wolf always leaves 1 skin and 1 fang, a beaten bear 1 fur. It goes into the backpack by itself; what does not fit is lost. The chronicle says „Bierze łup: {lista}”, „Bierze łup: {wzięte}; przepada, bo plecak pełny: {stracone}” or „Łup przepada, bo plecak pełny: {lista}”, for example „Bierze łup: skóra wilka, kieł wilka”.

| Item (three forms) | What it gives | What it costs |
| --- | --- | --- |
| skóra wilka — skóry wilka — skór wilka | material of the leather tunic and the shield | a backpack place |
| kieł wilka — kły wilka — kłów wilka | material of the fang knife | a backpack place |
| futro niedźwiedzia — futra niedźwiedzia — futer niedźwiedzia | material of the fur tunic | a backpack place |

**Weapons,** each kept as a piece with numbers of its own (the club: 12 damage, 20 blows).

| Item (three forms) | What it gives (base numbers) | What it costs |
| --- | --- | --- |
| kamienny nóż — kamienne noże — kamiennych noży | 30 blows, wears more slowly than the club | 8 damage; 2 stones; no repair |
| włócznia — włócznie — włóczni | 14 damage; repaired with rope once 10 blows are lost, like the club | 16 blows; stick, stone and rope |
| nóż z kła — noże z kła — noży z kła | 10 damage and 36 blows, better than the stone knife | 1 wolf fang; no repair |

**Clothing and the shield,** worn on the screen Postać. Clothing slows the cooling of the body (all worn pieces together by at most 70 %) and wears out by minutes of a map run; the shield lowers each blow of a creature and wears out by blows.

| Item (three forms) | What it gives (base numbers) | What it costs |
| --- | --- | --- |
| czapka z włókna — czapki z włókna — czapek z włókna | head, 8 % slower cooling, 480 minutes | 4 fibre |
| kaftan z włókna — kaftany z włókna — kaftanów z włókna | torso, 16 %, 600 minutes | 8 fibre |
| nogawice z włókna — nogawice z włókna — nogawic z włókna | legs, 12 %, 600 minutes | 6 fibre |
| kaftan ze skóry — kaftany ze skóry — kaftanów ze skóry | torso, 26 %, 900 minutes | 2 wolf skins |
| kaftan z futra — kaftany z futra — kaftanów z futra | torso, 40 %, 1200 minutes | 1 bear fur |
| tarcza ze skóry — tarcze ze skóry — tarcz ze skóry | second hand, 2 less damage of each blow, 20 blows | 3 sticks and 1 wolf skin |

**Also.** „Zjedz”, „Zasil” and „Zapal” now name their target, such as „Zjedz — Jagoda”; „Zapal — ognisko” stays. The screen Postać and the chest list show what each worn piece gives and how worn it is; the explanation of temperature gives the fall in the clothing worn. The descriptions of three skill branches (shorter eating, longer fire after feeding, stronger healing) speak of every food, fuel and healing item. **After the merge reaches a server, a saved game of the earlier version is discarded**, as every change of the saved game's shape does; the server keeps it as the previous save, and an account with that right can pull its programs, with the three old actions translated. No tutorial hint stands in the game yet, so none changes.

**Every map measured again** (the balance tool, 500 seeds, best reference program):

| Map | Solved | Harder than the map that opens it |
| --- | --- | --- |
| Skraj lasu | 100 % | opens first |
| Las | 99.4 % | yes |
| Las — głębiej | 92.8 % | yes |
| Las — wataha | 46.6 % | yes |
| Las — głębiej II / III / IV | 90 / 81.8 / 68.2 % | yes |
| Pustkowie | 0.2 % | yes |
| Zbocze | 0.2 % | yes |
| Las — jar | 8.8 % | yes |
| Martwa strefa | 2.8 % | yes |
| Las — matecznik | 0 % | yes (no solution, as its exception allows) |

No screenshot is shown here (see item 4).

### Underneath

New item rows, a new kind of revealing event for loot, two new simulation modules (loot, worn gear), a new version of the saved game, 18 icons from game-icons.net, and the foundation entries that describe it all.

## For you to decide

### Needed from you

none

### Fix or let through

1. Zbocze has become nearly unsolvable: the best program solved it on 21 of 500 seeds before this change and on 1 of 500 now. Anyone who plays Zbocze will rarely finish it. The cause, checked by measuring with the data changed in memory, is the wolf's loot: without it the map is back to 23 of 500. That skins and fangs take the backpack room the ten stones of its goal need is my guess, not traced run by run. Pustkowie also stands on 1 seed of 500. The day advisor told this cycle that you decided on 30 November that Zbocze's numbers are tuned when task 14 of the plan is refined. Ways: change Zbocze's numbers in this request (about an hour of measuring and a round of review; undoing it is cheap), leave it to that refinement (costs nothing now; until then the map is nearly closed), or let it through with no task. I recommend leaving it to that refinement, since you have already placed the tuning there; its weak point is that any later change that costs that one seed closes the map. Change it now, leave it to task 14, or let it through? (Findings outside the task's scope, 1)

2. On the screen Postać and in the chest a worn piece can read „610 z 610 min” or „13 z 16 ciosów”, where Polish speaks „ze” before such numbers. Every player with such a piece sees it. Fixing it needs a change of the approved sentence that fixes the weapon line's words, which this task did not carry, and then a short correction with its review (about an hour); undoing it is cheap. A task of its own costs a later session; letting it through leaves the awkward word. I recommend a task, since it touches an approved sentence; its weak point is that the wording stays slightly wrong until then. Fix it now, make a task, or let it through? (Minor findings, 1)

3. At its third rank the branch that shortens eating reads „3 min skrócenia”, but a mushroom, eaten in 3 minutes, can only lose 2, since eating never takes less than a minute. A player who eats mushrooms with all three ranks will feel one rank less. A fix means other words for the preview (a short correction with review); a task or letting it through costs nothing now. I recommend letting it through, since the branch about shortening making has the same floor; its weak point is that the number shown is then not true for the mushroom. Fix it now, make a task, or let it through? (Minor findings, 2)

4. No walk through the running game was made for two things, and no screenshot of the changed screens is shown (they were looked at, but showing them needs a push the cycle held back). The two unwalked things are pulling programs from the previous save after the version change, which the tests hold only below the screen, and the new descriptions of the two branches about fire and healing. If one is wrong, a player meets it on the first day after the update. Walking them in this request costs a session with a running game and a review; a task leaves them unseen until then; letting them through accepts that. I recommend letting them through, since the translation is held by tests and the words by a view test; the weak point is that a layout fault on a phone would go unseen. Walk them now, make a task, or let them through?
   The steps for checking by hand:
   1. With an account that may pull the previous save, play a version before this change and keep a program with eating, feeding and lighting.
   2. Update the game, start a new game and use the button that pulls programs from the previous save.
   3. The three actions should come back as „Zjedz — Jagoda”, „Zasil — Patyk” and „Zapal — Patyk”.
   4. Open the screen Postać and the branches of making a campfire and of tending wounds.
   5. Their descriptions should read in full on a phone, inside their frames.

   (Checks, 3)

5. The full test run on the state before this change was not made on this computer: the run was stopped partway for lack of memory. The list of tests failing before the change comes instead from the green server run on a tree identical to that state. A test that fails only on this computer would then be read as the change's fault until run on its own. Running it now costs a long test run and memory; a task makes little sense; letting it through costs nothing. I recommend letting it through; its weak point is the difference between this computer and the server. Run it now, make a task, or let it through? (Checks, 2)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

6. The numbers of the new items, recipes, resource densities and the cap of 70 % on clothing are the cycle's first choices: nothing fixes them, and the tables above show them.
7. Clothing adds its percents together up to the cap; the shield takes a fixed number off a blow, after a dodge, and practice of dodging counts only where the dodge itself removed damage. The simplest forms the task left open.
8. Loot is revealed by the first beaten attack of a creature, also when the backpack had no room, so that a lost skin still teaches the recipe.
9. The words of the loot entry (quoted above), of worn gear („Czapka z włókna — 443 z 463 min, −6 % chłodu”, „Tarcza ze skóry — 13 z 19 ciosów, zdejmuje 3 obrażenia”) and of the temperature explanation („… w tym, co postać ma na sobie”) are the cycle's. The branch about shorter eating now previews the minutes it takes off, not the berry's five.
10. The bear's fur is pictured by a paw and the fibre tunic by a poncho: no icon found shows a loose bear fur, and the planned shirt icon's author would have forced a change of the credits test.
11. The bar of time in the end-of-run window names eating, feeding and lighting without the item, since it counts minutes by action.
12. Only a weapon kept piece by piece may be marked for the binding that adds blows; a shield or clothing never gets them.
13. The foundation entries written by the cycle, beyond what you saw with the task (their identifiers and examples are in *Foundation entries*): the facts naming the eighteen icons' titles; the simulation chooses which stick burns while the kind of fuel is the program's target; worn clothing slows cooling by whole percents up to a cap; fire is lit with its spell on every thing to light, only on a revealed tile (with new examples); each new item has the event that reveals it, loot included, and a beaten attack reveals things even with a full backpack (with new examples); the new weapons strike, wear and are repaired as described and a shield lowers a blow (with new examples); loot of a beaten attack is lost with a stopped run; eating any food counts as practice; the rewritten actions are named in the pick, in the mage's movement and in refusals (with new examples); lighting and refusal words and prices stand at each target (with new examples); the branches about eating and lighting act on every target and the healing branch on every healing item (with new examples); feeding and eating numbers are those of the stick and the berry, cooling that of a body with no clothing; the gear takes nothing from the rewritten actions; every new item has its place in the gear or none; the clothing and shield places are targets of the empty-place condition; clothing, shields and weapons are kept piece by piece, loot, food, fuel and poultices counted; wear is counted in blows or minutes (with new examples); every item of the catalog gives a named gain over the game without it; making and using an item grows the existing skill of its kind; a beaten attack leaves its loot into the backpack by itself; clothing wears by minutes and a shield by blows, breaking silently (with new examples); the screen and card sentences on temperature, time and the pick follow these. The log gains a section „Catalog of items”.
14. Many tests that hold a sentence of the foundation changed, ten of them tests of the product's invariants: they use the new targets, items and icons, or hold more than before; none was weakened.

## Cost

About ten hours of wall time, from the evening of 3 December to the morning of 4 December. 44 agents; claude-sonnet-5-5 (the orchestrator and part of the agents) about 572 million tokens, claude-haiku-5-5 about 372 million, claude-opus-5-5 about 210 million, almost all of the input read from the cache, about 3.5 million tokens written. 33 planned parts, 32 made (one had nothing left to change). Reviews: five parts that take in outside data or files, two of them failing once and passing after their fix; the whole change, which failed after a further reading and passed after one fix; and the foundation pass, which passed. The table of stages stands in the committed record (see *Course of the cycle*). Copies of two agents' check logs stayed in the ignored working directory of the task, and one agent left a file in the computer's temporary folder that it could not delete; nothing waits for them.

## How to merge

Use a merge commit, so that the link to the cycle's record keeps working. The foundation has waited for a review through 78 merges since the tag of the last review (foundation-review/2026-11-13); the review is the skill `the-way-review-foundation`, started in a session in this repository, and the open line „Przegląd fundamentu loop2” stands in your backlog. Nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana jest zrobiona i przejrzana; pięć pozycji w *Napraw albo przepuść* czeka na Twoją odpowiedź, a o scaleniu rozstrzyga końcowy przebieg testów na ostatnim commicie tej prośby.

## Co zobaczysz

Gra dostaje osiemnaście nowych przedmiotów. Każdy zdobywa się zbieraniem, wytwarzaniem albo z pobitego stworzenia, używa go program i zużywa się.

**Jedzenie, opał i leczenie.** Grzyby i zioła leżą na Lesie — watasze, Zboczu i Lesie — jarze.

| Przedmiot (1 — 2–4 — 5 i więcej) | Co daje | Co kosztuje |
| --- | --- | --- |
| suszona jagoda — suszone jagody — suszonych jagód | 75 sytości w 5 minut w jednym miejscu plecaka (jagoda: 25) | 3 jagody |
| grzyb — grzyby — grzybów | zjadany w 3 minuty (jagoda: 5) | 15 sytości; zbierany |
| szczapa — szczapy — szczap | 40 minut ogniska w jednym miejscu (patyk: 20) | 2 patyki; nie da się jej zapalić w ręku |
| pochodnia — pochodnie — pochodni | pali się 6 minut i grzeje 0,2 °C na minutę (patyk: 3 i 0,15) | patyk i włókno |
| zioło — zioła — ziół | materiał okładu | zbierane |
| okład z ziół — okłady z ziół — okładów z ziół | leczy 40 (opatrunek: 25), pasuje do kieszeni | 2 zioła, 15 minut |

**Łup.** Pobity wilk zawsze zostawia skórę i kieł, pobity niedźwiedź futro. Sam trafia do plecaka, a nadmiar przepada. Kronika pisze „Bierze łup: {lista}”, „Bierze łup: {wzięte}; przepada, bo plecak pełny: {stracone}” albo „Łup przepada, bo plecak pełny: {lista}”.

| Przedmiot | Co daje | Co kosztuje |
| --- | --- | --- |
| skóra wilka — skóry wilka — skór wilka | materiał kaftana ze skóry i tarczy | miejsce w plecaku |
| kieł wilka — kły wilka — kłów wilka | materiał noża z kła | miejsce w plecaku |
| futro niedźwiedzia — futra niedźwiedzia — futer niedźwiedzia | materiał kaftana z futra | miejsce w plecaku |

**Broń,** sztuka po sztuce z własnymi liczbami (tłuk: 12 obrażeń, 20 ciosów).

| Przedmiot | Co daje (liczby bazowe) | Co kosztuje |
| --- | --- | --- |
| kamienny nóż — kamienne noże — kamiennych noży | 30 ciosów, zużywa się wolniej niż tłuk | 8 obrażeń; 2 kamienie; bez naprawy |
| włócznia — włócznie — włóczni | 14 obrażeń; naprawiana sznurem od 10 straconych ciosów jak tłuk | 16 ciosów; patyk, kamień i sznur |
| nóż z kła — noże z kła — noży z kła | 10 obrażeń i 36 ciosów, lepszy od kamiennego | kieł wilka; bez naprawy |

**Odzież i tarcza,** noszone na ekranie Postać. Odzież spowalnia wychładzanie (razem najwyżej o 70 %) i zużywa się minutami przejścia; tarcza zmniejsza każdy cios stworzenia i zużywa się ciosami.

| Przedmiot | Co daje (liczby bazowe) | Co kosztuje |
| --- | --- | --- |
| czapka z włókna — czapki z włókna — czapek z włókna | głowa, 8 % wolniej, 480 minut | 4 włókna |
| kaftan z włókna — kaftany z włókna — kaftanów z włókna | tułów, 16 %, 600 minut | 8 włókien |
| nogawice z włókna — nogawice z włókna — nogawic z włókna | nogi, 12 %, 600 minut | 6 włókien |
| kaftan ze skóry — kaftany ze skóry — kaftanów ze skóry | tułów, 26 %, 900 minut | 2 skóry wilka |
| kaftan z futra — kaftany z futra — kaftanów z futra | tułów, 40 %, 1200 minut | futro niedźwiedzia |
| tarcza ze skóry — tarcze ze skóry — tarcz ze skóry | druga ręka, o 2 mniej z każdego ciosu, 20 ciosów | 3 patyki i skóra wilka |

**Poza tym.** „Zjedz”, „Zasil” i „Zapal” nazywają cel, np. „Zjedz — Jagoda”; „Zapal — ognisko” zostaje. Ekran Postać i lista skrzynki mówią, co daje każda noszona rzecz i jak jest zużyta; objaśnienie temperatury podaje spadek w noszonej odzieży. Opisy trzech gałęzi (krótsze jedzenie, dłuższe palenie, mocniejsze leczenie) mówią o każdym jedzeniu, opale i leczeniu. **Gdy scalenie trafi na serwer, zapisana gra poprzedniej wersji przepada**, jak przy każdej zmianie kształtu zapisu; serwer trzyma ją jako poprzedni zapis, a konto z tym prawem może wciągnąć z niej programy, z przełożonymi trzema dawnymi czynnościami. W grze nie ma jeszcze podpowiedzi samouczka, więc żadna się nie zmienia.

**Pomiar wszystkich map** (przyrząd balansu, 500 ziaren, najlepszy program wzorcowy):

| Mapa | Rozwiązane | Trudniejsza od otwierającej |
| --- | --- | --- |
| Skraj lasu | 100 % | pierwsza |
| Las | 99,4 % | tak |
| Las — głębiej | 92,8 % | tak |
| Las — wataha | 46,6 % | tak |
| Las — głębiej II / III / IV | 90 / 81,8 / 68,2 % | tak |
| Pustkowie | 0,2 % | tak |
| Zbocze | 0,2 % | tak |
| Las — jar | 8,8 % | tak |
| Martwa strefa | 2,8 % | tak |
| Las — matecznik | 0 % | tak (bez rozwiązania, jak pozwala jego wyjątek) |

Zrzutów tu nie ma (pozycja 4).

### Pod spodem

Nowe wiersze przedmiotów, nowy rodzaj zdarzenia odsłaniającego dla łupu, dwa nowe moduły symulacji (łup, noszone wyposażenie), nowa wersja zapisu, 18 ikon z game-icons.net i wpisy fundamentu, które to opisują.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Napraw albo przepuść

1. Zbocze stało się prawie nierozwiązywalne: przed zmianą najlepszy program rozwiązywał 21 z 500 ziaren, teraz 1 z 500. Kto na nim gra, rzadko je ukończy. Przyczyna, sprawdzona pomiarem ze zmienionymi w pamięci danymi, to łup z wilka: bez niego wraca 23 z 500. Że skóry i kły zabierają w plecaku miejsce na dziesięć kamieni z celu mapy, to moje przypuszczenie, nie prześledzone przejście po przejściu. Pustkowie też stoi na 1 ziarnie z 500. Doradca dnia przekazał cyklowi, że 30 listopada zdecydowałeś, że liczby Zbocza stroi doprecyzowanie zadania 14 planu. Drogi: zmienić liczby Zbocza w tej prośbie (około godziny pomiaru i runda przeglądu; cofnięcie tanie), zostawić to tamtemu doprecyzowaniu (teraz nic nie kosztuje; do tego czasu mapa jest prawie zamknięta) albo przepuścić bez zadania. Polecam zostawić tamtemu doprecyzowaniu, bo tam już umieściłeś strojenie; słaby punkt: każda późniejsza zmiana, która zabierze to jedno ziarno, zamyka mapę. Zmienić teraz, zostawić zadaniu 14 czy przepuścić?
2. Na ekranie Postać i w skrzynce noszona rzecz może brzmieć „610 z 610 min” albo „13 z 16 ciosów”, gdzie po polsku mówi się „ze”. Widzi to każdy gracz z taką rzeczą. Naprawa wymaga zmiany zatwierdzonego zdania o brzmieniu wiersza broni, którego to zadanie nie niosło, i krótkiej poprawki z przeglądem (około godziny); cofnięcie tanie. Osobne zadanie kosztuje późniejszą sesję; przepuszczenie zostawia niezgrabne słowo. Polecam zadanie, bo dotyka zatwierdzonego zdania; słaby punkt: do tego czasu brzmi lekko źle. Naprawić teraz, założyć zadanie czy przepuścić?
3. Na trzecim poziomie gałąź skracająca jedzenie pokazuje „3 min skrócenia”, a grzyb, jedzony 3 minuty, może stracić tylko 2, bo jedzenie trwa najmniej minutę. Gracz z trzema poziomami przy grzybach poczuje o jeden mniej. Naprawa to inne słowa podglądu (krótka poprawka z przeglądem); zadanie albo przepuszczenie teraz nic nie kosztuje. Polecam przepuścić, bo gałąź skracająca wytwarzanie ma to samo minimum; słaby punkt: pokazana liczba nie jest prawdą dla grzyba. Naprawić teraz, założyć zadanie czy przepuścić?
4. Nie przeszliśmy w uruchomionej grze dwóch rzeczy i nie pokazujemy zrzutów zmienionych ekranów (obejrzane, ale pokazanie wymagało pusha, który cykl wstrzymał). Nieprzejdzione są: wciąganie programów z poprzedniego zapisu po zmianie wersji, które testy trzymają tylko pod ekranem, i nowe opisy dwóch gałęzi o ogniu i leczeniu. Błąd w którejś spotka gracza pierwszego dnia po aktualizacji. Przejście w tej prośbie kosztuje sesję z uruchomioną grą i przegląd; zadanie zostawia je niesprawdzone do czasu; przepuszczenie to akceptuje. Polecam przepuścić, bo przekład trzymają testy, a słowa test widoku; słaby punkt: błąd układu na telefonie pozostałby niewidoczny. Przejść teraz, założyć zadanie czy przepuścić?
   Kroki do sprawdzenia ręcznie:
   1. Kontem, które może wciągać programy z poprzedniego zapisu, w wersji sprzed zmiany zostaw program z jedzeniem, zasilaniem i zapalaniem.
   2. Po aktualizacji zacznij nową grę i użyj przycisku wciągania programów z poprzedniego zapisu.
   3. Trzy czynności powinny wrócić jako „Zjedz — Jagoda”, „Zasil — Patyk” i „Zapal — Patyk”.
   4. Otwórz ekran Postać i gałęzie wytwarzania ogniska i opatrywania małych ran.
   5. Ich opisy powinny na telefonie mieścić się w ramkach w całości.
5. Pełnego przebiegu testów na stanie sprzed zmiany nie zrobiliśmy na tym komputerze: przebieg zatrzymano w połowie z braku pamięci. Listę testów padających przed zmianą bierzemy z zielonego przebiegu na serwerze dla identycznych plików. Test, który pada tylko na tym komputerze, byłby wtedy czytany jako wina zmiany, dopóki nie uruchomimy go osobno. Uruchomienie teraz to długi przebieg i pamięć; zadanie nie ma sensu; przepuszczenie nic nie kosztuje. Polecam przepuścić; słaby punkt to różnica między tym komputerem a serwerem. Uruchomić teraz, założyć zadanie czy przepuścić?

### Przyjmujesz scalając

Scalając, przyjmujesz te pozycje; jeśli któraś nie pasuje, powiedz która.

6. Liczby nowych przedmiotów, przepisy, gęstości surowców i limit 70 % dla odzieży to pierwsze wybory cyklu: nic ich nie ustala, pokazują je tabele wyżej.
7. Procenty odzieży sumują się do limitu; tarcza odejmuje stałą liczbę od ciosu, po uniku, a wprawę uniku liczy się tylko, gdy sam unik zdjął obrażenia. To najprostsze postacie tego, co zadanie zostawiło otwarte.
8. Łup odsłania się przy pierwszej pobitej napaści stworzenia, także przy pełnym plecaku, więc utracona skóra i tak uczy przepisu.
9. Słowa wpisu o łupie (zacytowane wyżej), noszonych rzeczy („Czapka z włókna — 443 z 463 min, −6 % chłodu”, „Tarcza ze skóry — 13 z 19 ciosów, zdejmuje 3 obrażenia”) i objaśnienia temperatury („… w tym, co postać ma na sobie”) wybrał cykl. Gałąź skracająca jedzenie pokazuje teraz skrócone minuty, nie pięć minut jagody.
10. Futro niedźwiedzia pokazuje łapa, a kaftan z włókna poncho: nie znaleziono ikony luźnego futra niedźwiedzia, a autor planowanej koszuli wymusiłby zmianę testu podziękowań.
11. Pasek czasu w oknie końca przejścia nazywa jedzenie, zasilanie i zapalanie bez przedmiotu, bo liczy minuty według czynności.
12. Znak wiązania, który dodaje ciosy, może mieć tylko broń trzymana sztuka po sztuce; tarcza i odzież nigdy ich nie dostają.
13. Wpisy fundamentu napisane przez cykl, poza tym, co widziałeś z zadaniem (identyfikatory i przykłady w *Foundation entries*): fakty o tytułach osiemnastu ikon; symulacja wybiera, który patyk spłonie, a rodzaj opału nazywa program; noszona odzież spowalnia wychładzanie całymi procentami do limitu; czar zapala każdą rzecz do zapalenia tylko na odkrytym kafelku (z nowymi przykładami); każdy nowy przedmiot ma zdarzenie, które go odsłania, łup także, a pobita napaść odsłania go nawet przy pełnym plecaku (z przykładami); nowe bronie biją, zużywają się i są naprawiane jak opisano, a tarcza zmniejsza cios (z przykładami); łup przepada z przerwanym przejściem; jedzenie każdej żywności daje wprawę; przepisane czynności w wyborze, w ruchu maga i w odmowach (z przykładami); odmowy i ceny stoją przy każdym celu (z przykładami); gałęzie o jedzeniu i zapalaniu działają na każdy cel, a o leczeniu na każdy leczący przedmiot (z przykładami); liczby zasilania i jedzenia dotyczą patyka i jagody, a wychładzania ciała bez odzieży; przepisane czynności nie biorą z wyposażenia; każdy nowy przedmiot ma miejsce wyposażenia albo żadnego; miejsca odzieży i tarczy są celami warunku pustego miejsca; broń, odzież i tarcze są sztukami, a łup, jedzenie, opał i okłady liczone; zużycie liczy się ciosami albo minutami (z przykładami); każdy przedmiot katalogu daje nazwany zysk; wytwarzanie i używanie rozwija istniejące drzewo; pobita napaść sama zostawia łup w plecaku; odzież zużywa się minutami, tarcza ciosami, pękając bez wpisu (z przykładami); zdania ekranów o temperaturze, czasie i wyborze idą za tym. Dziennik decyzji dostaje dział „Catalog of items”.
14. Zmieniło się wiele testów trzymających zdania fundamentu, w tym dziesięć testów niezmienników: używają nowych celów, przedmiotów i ikon albo trzymają więcej niż dotąd; żaden nie osłabł.

## Koszt

Około dziesięciu godzin, od wieczora 3 grudnia do rana 4 grudnia. 44 agentów; claude-sonnet-5-5 (prowadzący i część agentów) około 572 mln tokenów, claude-haiku-5-5 około 372 mln, claude-opus-5-5 około 210 mln, prawie całe wejście z pamięci podręcznej, około 3,5 mln tokenów na wyjściu. 33 zaplanowane części, 32 zrobione (jednej nie było czego zmieniać). Przeglądy: pięć części biorących dane albo pliki z zewnątrz, dwie raz odrzucone i przyjęte po poprawce; całość, odrzucona po doczytaniu i przyjęta po jednej poprawce; przejście po fundamencie, przyjęte. Tabela etapów stoi w zacommitowanym zapisie cyklu. W ignorowanym katalogu roboczym zadania zostały logi sprawdzeń dwóch agentów, a jeden agent zostawił w katalogu tymczasowym komputera plik, którego nie mógł usunąć; nic na nie nie czeka.

## Jak scalić

Commitem scalającym, żeby link do zapisu cyklu działał dalej. Fundament czeka na przegląd od 78 scaleń od znacznika ostatniego przeglądu (foundation-review/2026-11-13); przegląd to skill `the-way-review-foundation`, uruchamiany w sesji w tym repozytorium, a otwarta linia „Przegląd fundamentu loop2” stoi w Twoim backlogu. Nic w tej prośbie na niego nie czeka.

</details>

## Technical changes

The change, 144 files, +7135 −1240 in 67 commits, in these groups:

- The foundation entries and the facts of the eighteen icons (commits b9c2e3c5..c8bbbed1), the three old actions made verbs with a target, saved game version 16 and the reader's translations (acea52f5, fa4e2d52, a499b4e5) with the tests that name them.
- Icons, item rows, revealing of loot (kind `beaten`), mushrooms and herbs on three maps, `src/browser/sim/loot.ts`, the shape of a piece by kind with the load of a saved game, `src/browser/sim/worn.ts` for clothing and the shield (42a70cf9..d06ffcff).
- The screens: worn gear on Postać and the chest, the chronicle's loot entry, the temperature explanation, branch words (ad0ee536..758fde21), tests that list items, guidelines and formatting (588701a0..8cce3534).
- The fix of the review of the whole change, a blocking finding and its Minor findings (62dbc0ce, 674b4a4d, 34b81964, 9e4b3e1d): the stale sentence of D-23 and its test, the preview of „Szybki posiłek”, the price of a non-target, the binding for weapons only, tighter piece types and tests, `.git-blame-ignore-revs`.
- The return step (7cf6f1a0): the *Verification* of six decisions brought in step with the tests, and a sentence of D-469.

## Checks

1. The final gate is the CI run on this request's last head; its result is written here once it ends. The cycle ran no full gate on the change on its own computer.
2. The list of tests failing before the change is empty: it comes from CI run https://github.com/mariusznazar/loop2/actions/runs/47191995168 on commit 3126346b, whose tree is the tree of the base 81bfa931 (node 4003/4003, Python directories OK, foundation check 0 errors, instruction check 0 errors 1 warning). The local run on the base was started and stopped partway for low memory (build, node tests and `tests/agent_workflow` had passed).
3. Not walked in the running product: the pull of previous programs (version 15 to 16) and the words of „Oszczędne dorzucanie” and „Mocniejszy zwój”. Screenshots of walks were inspected and not published, since the place the foundation settles needs a push.
4. Focused checks of each part passed on its commit; the reviewer of the whole change ran 23 focused test files, the foundation check (0 errors), the instruction check (0 errors, 0 warnings), Prettier, Ruff, ESLint, the size rule on base and head (nothing over a threshold) and StrykerJS on the loot and worn modules and changed ranges (9 survivors, one real gap fixed after). The review of the fix ran 21 test files, build and type check.
5. Own-work checks: each author report holds one. Those that found a gap: mushrooms and herbs held by no map (closed by the next part), no upper bound of drawn insulation against the load (bounded and tested), words of a worn piece showing „NaN” (fixed by the screens' part); the others found their requirement met.
6. Form check of this description: written after this description; check of private paths: written after this description; copy of the record, image, remarks and round checks: filled when the record is committed.
7. Working copies left: `.runs/executor-2/` (logs of the executor of slice 2) and `.runs/executor-5/` (its commit message and logs) in the task's worktree; a file of repository text in the system's temporary directory left by the reviewer of the whole change, which a guard of the computer kept it from deleting.

## Foundation entries

New section of the decision log: „Catalog of items” — what the items for food, fire, healing, fighting and wearing give over what their roles have without them. Rows of *Settlements to record*: 1 → D-480, D-340; 2 → D-58; 3 → D-144; 4 → D-469; 5 → D-479; 6 → D-481; 7 → D-401; 8 → styleguide, rule of the screen Postać; 9 → D-379; 10 → D-443.

- Facts `game-icons-*-title` of the eighteen new icons (the cycle's); invariant `icon-credits` rests on them (the cycle's).
- D-401 (row 7): the reader translates the three former actions with the same item as target.
- D-443 *Verification* (row 10): a previous save with a former action is read translated.
- D-23 (the cycle's): the simulation chooses which stick burns; the program names the kind of fuel.
- D-58 (the cycle's): worn clothing slows cooling by whole percents up to a cap.
- D-63 (the cycle's): Płomyk lights a campfire and every thing to light.
- D-72 (the cycle's): every thing to light is lit on a revealed tile alone.
- D-121 (the cycle's): the rewritten actions' names and what reveals each new item.
- D-128 (the cycle's): the first beaten attack of a creature is a revealing event.
- D-144 (the cycle's): new weapons are targets of „Uderz”; the shield lowers each blow.
- D-145 (the cycle's): weapons wear by strikes; the spear is repaired and renewed as the club.
- D-175, D-177, D-183, D-193 (the cycle's): lighting with a target; loot lost with a stopped run; eating any food counts.
- D-290, D-318, D-363, D-380 (the cycle's): the pick, the mage's places, the price and the refusals of the verbs with a target.
- D-293, D-310, D-333, D-337, D-340, D-450, D-454, D-459 (the cycle's): time at each food target, order of refusal reasons, card minutes without clothing, notes and explanation with clothing, the loot entry, empty places.
- D-379 (the cycle's): branches act on every target and every healing item; „Mocne wiązanie” on weapons marked for binding.
- D-387, D-455, D-456 (the cycle's): numbers of the stick and the berry, actions that take nothing from the gear, the place of each item.
- D-469 (the cycle's): clothing and shields are pieces; loot, food, fuel, poultices counted; only a weapon kept piece by piece is marked for binding.
- D-471 (the cycle's): wear is blows or minutes.
- D-478, D-479, D-480, D-481 (new, the cycle's): the gain of each item; the skill each making and use grows; the loot; the wear of clothing and the shield.

Pairs of examples the change added, word for word:

- D-23 — violates: a text field taking a condition as an expression; a kind of condition added to the closed list that takes a formula as text; a button that makes the character eat now; a program rule naming which of two sticks of the backpack to burn
- D-63 — complies: „Zapal — ognisko” and „Zapal — Patyk” started by a program rule outside combat, as any ordinary action of the character, and never as the action of a combat turn; violates: „Zapal — Patyk” carried out as a combat action.
- D-72 — complies: „Zapal — Pochodnia” passed over on the entrance not yet revealed and carried out once „Eksploruj” has revealed it; violates: a torch lit on a tile not yet revealed
- D-121 — complies: a revealed tile that holds a mushroom and an herb bringing both in its game minute; a wolf beaten by a character with a full backpack bringing the leather tunic and the shield; a bear beaten in a map run bringing its fur and the fur tunic in the game minute its turns resolve; violates: a mushroom that comes only with the first piece of it gathered and not with a revealed tile that holds it; a wolf beaten by a character with a full backpack bringing nothing, since no skin reached the backpack
- D-128 — complies: the simulation reading what reveals „Zasil” from the field of its entry in the data of the actions; a condition revealed by the first gathered stick added as an entry of the data of the conditions, with no change of the simulation's code; the wolf's skin revealed by `{ kind: "beaten"; creature: "wolf" }` standing in its row of the data, and brought by a wolf beaten by a character whose backpack is full; the fur tunic revealed in the game minute in which the turns of a bear beaten in a map run resolve; violates: a list in the simulation's code naming „Wędruj” and „Temperatura poniżej” as what the first chill reveals; a condition revealed by the first crafted campfire that takes a change of the simulation's code to be revealed; the skin revealed only by a piece of it taken into the backpack
- D-144 — complies: a dodge of the character answered by a dodge of the wolf, the reduction then taking 5 off the wolf's next bite; a reduction set in the last turn of an encounter gone at the first bite of the next; „Iskra” dealing 12 with the three ranks of „Mocniejsza iskra” bought; „Uderz — Włócznia” dealing the damage of the spear piece in the main hand
- D-145 — complies: „Napraw — Włócznia” refused at a spear that has lost 9 blows and giving back 10 blows to one that has lost 10; „Odnów — Włócznia” renewing the spear of the main hand; a stone knife losing one blow with each of its strikes; violates: „Napraw — Włócznia” waiting for another number of lost blows than „Napraw — Tłuk”
- D-175 — complies: an archetype added to the data with no nature energy, whose characters carry out no „Zapal — ognisko” and no „Zapal” with any target and pay nothing for them; violates: a character without nature energy carrying out „Zapal — Patyk”; a lighting of such a character paid with satiety or health in place of the energy
- D-177 — complies: a program rule „Zapal — ognisko” passed over with 5 nature energy and the next program rule carried out, the rule still standing in the program and carried out once the energy has come back to 10; „Zapal — Pochodnia” passed over with 5 nature energy and carried out with 10; violates: a program rule of Płomyk taken out of the program, or switched off, for want of nature energy; a torch lit with 5 nature energy
- D-193 — complies: a kick that deals damage adding one practice to „Kopanie” in the turn it lands; a mushroom eaten at full satiety adding one practice to „Jedzenie”; violates: a kick adding one practice for each point of damage it deals; a dried berry eaten adding no practice
- D-310 — complies: „Uderz — Patyk” outside combat with no stick reading „tylko w walce”; „Zbierz — Mech” on a tile with no moss in the minutes of an attack reading „trwa walka”; violates: „brakuje 1 × patyk” beside „Uderz — Patyk” outside combat; „tu nie leży mech” beside „Zbierz — Mech” in the minutes of an attack
- D-318 — complies: „Zasil — Szczapa” taking the mage to the place of the campfire; „Zbierz — Grzyb” leaving it where it stands; violates: „Zapal — Pochodnia” taking the mage to the campfire; a mage walking to a place of its own for „Zbierz — Zioło”
- D-340 — complies: the paragraph of an encounter with a beaten wolf giving its turns and its result and naming neither the skin nor the fang; a thing of the loot whose data begin its name with a capital letter written in lower case in the list of the entry; violates: the loot named in the paragraph of the encounter; a name in a list of the loot written with the capital letter its data give it
- D-363 — complies: the row of a rule with „Ucisk — Opatrunek” standing with the action's name and no price, and with „Zjedz”, „Zasil” and „Zapal” standing with their names and no price; „Zapal — Patyk (1 patyk, 10 energii natury)” as the action chosen in the panel with the stick; violates: the row of a rule with „Ucisk — Opatrunek” showing a price; the row of a rule with „Zasil — Patyk” showing a price
- D-379 — complies: „Obchód” bought for 3 points; „Zwinny odskok” bought to its second rank for 1 and then 1 point; the thresholds read by the simulation from the data of the character skills; „Mocne wiązanie” giving the spear 5 blows more for each rank, as it gives the club, and the knives none; „Sprawne ręce” making the stone knife, the spear and the fang knife 2 minutes sooner for each rank; „Szybki posiłek” shortening „Zjedz — Grzyb”, „Szybka ręka” shortening „Zapal — Pochodnia” and „Mocniejszy zwój” raising what the poultice gives back; violates: a rank of „Wprawne oko”, „Pełna garść”, „Szybka ręka” or „Zwinny odskok” bought for a price other than the one listed; „Wprawne oko” adding 4 percentage points; a threshold written into the code of the simulation rather than into the data; „Szybki posiłek” shortening „Zjedz — Jagoda” alone; „Mocne wiązanie” giving a knife blows more
- D-454 — complies: the tile of „Nogi” standing on the screen Postać with its name, empty, in data that fit no item to the legs; violates: the tile of „Nogi” shown on the screen Postać only where the data hold an item that fits the legs
- D-471 — complies: the blows a shield has taken counted at that shield, which keeps them as it is taken off into the chest; violates: a shield taken off into the chest with the blows it took set back to nothing
- D-481 — complies: a cap that breaks in a manual map run, the chronicle of that map run holding no entry of it; violates: a shield that enters its next map run with the blows it took set back to nothing; an entry of the chronicle at the break of a piece of clothing or of a shield

Invariant tests altered (inputs to the verbs with a target, new items and icons; none loosened): `tests/invariants/test_content_identifiers.py`, `test_icon_credits.py`, `test_map_run_repeatability.py`, `test_map_run_tiles.py`, `test_minute_span_split.py`, `test_program_closed_lists.py`, `test_program_rule_pick.py`, `test_program_world_reference.py`, `test_simulation_inputs.py` (drops the removed `itemFor`), `test_simulation_randomness.py`. Surfaces and Violated marks: none changed.

Tests holding a sentence of a decision by a line `decision:` that the change adds, drops or alters (75 files, new ones `catalog-food-fire`, `catalog-loot-weapons`, `catalog-wearables`, `clothing`, `eating-time`, `loot`, `shield`, `body-row-clothing`, `chronicle-loot`, `wearable-words`): in `tests/sim/` action-targets, actions, body, campfire, combat, content-revision, craft-and-tend, data, discovery, encounters, fox, gear-combat-wear, gear-combat, gear-condition, gear-state, gear-wear, judging-record, judging, piece-wear, pieces-transfer, pieces, pressure, previous-programs, repertoire, rule-signs, run-record, saved-game-pieces, saved-game-spells, saved-game-suppression, saved-game, sense-renew, skills, spells-actions, tending, tree-entry, trip, weapon-wear-runs, weapon-wear; in `tests/view/` character-gear, character-skills, chronicle-entries, chronicle, end-window-lines, gear-editor, gear-rule-panel, icons, item-verb-panel, pressure-pick, program-editor, repair-pick, rule-editor, rule-signs, scene-otulina, scene-picture, scene, spell-trees, spells-pick, status-row, tabs-area, terrain-picture, tile-list; and the invariant tests above.

## Minor findings

1. The lines of wear write „z” before every limit, where Polish speaks „ze” before some numbers: „Writing „ze 16” changes a binding sentence of an approved decision” — contested by the fix and accepted by the reviewer; `src/browser/view/gear-lines.ts`, D-467.
2. „At rank 3 the new „Szybki posiłek” preview reads „3 min skrócenia”, but a mushroom's 3 minutes can only lose 2” (review of the fix of the whole change); `src/browser/sim/data/skills.ts`, `quickMeal`.
3. „The message of commit `6043804a` claims credits that the next commit adds” — no history is rewritten; a squash would remove it.
4. „D-469 *Relations* stays `derives from D-18` alone, while the sentence this step adds … constrains the mark D-379 defines, and its *Rationale* … rests on D-473” (review of the return step); `foundations/decisions.md`, D-469.
5. „The case that now holds D-469's new sentence ends with … two asserts on that literal's own fields; they can fail on no rule of the product” (review of the return step, outside its range); `tests/sim/catalog-loot-weapons.test.mjs:172-174`.
6. A comment says a case catches a slot that nothing fits, which the data no longer have (same review); `tests/view/character-gear.test.mjs:163-164`.
7. A case is named „from a rank of „Zwinny odskok”” and lays two ranks (same review); `tests/sim/shield.test.mjs:104`.
8. Declined by the whole-change review to judge: the truth of the eighteen icon titles and the fit of each picture; the free numbers beyond the gains.
9. Left open in the review of slice 20 for the same reason: whether each icon suits its item.

## Findings outside the task's scope

1. Zbocze solved on 1 of 500 seeds after the change, 21 of 500 on the base `81bfa931`; with the wolf's loot taken away in memory 23 of 500, with mushrooms and herbs taken off 1 of 500, with both 21: the loot is the cause (verified), the room it takes from the 10 stones of the solving condition is a guess; Pustkowie 1 of 500, not measured on the base. Probe `reports/executor-30-zbocze-cause.mjs` of the record. The day advisor relays that you decided on 2026-11-30 that Zbocze's numbers are tuned in the refinement of task 14 after tasks 11 and 26.
2. „A burning item of a crafted saved game that names an item that cannot be lit (`src/browser/sim/saved-game.ts:1514-1520` reads any item of the data): the same at the base” (review of the whole change, declined).

## Course of the cycle

- **Task and sources:** plan item `katalog-przedmiotow` of project plan `plan_projektu_2_loop2.md`, task document accepted 2026-11-29 with its point 13 added 2026-11-30; dependencies (tasks 1 and 10) delivered; frozen copy in the record.
- **Process pin:** a1037baf8e346d9c380299f8d77023628953950d, unchanged.
- **Spec:** none: the task and its answers settle the behaviour; the numbers and words it leaves are free or the cycle's.
- **Route:** planned slices: far more than one author can hold.
- **Plan:** 30 slices after one repair of the plan, three added while the cycle ran (tests broken by earlier slices, formatting), slice 11 not made as nothing was left to change; [plan](plan.md).
- **Choices:** the rows of the questions table beyond those listed above, among them the models raised for four slices and corrections of *Verification* allowed in a slice's own turn from slice 26; [questions table](cycle.md).
- **Blocking findings left:** none.
- **Record:** written when the record is committed.
