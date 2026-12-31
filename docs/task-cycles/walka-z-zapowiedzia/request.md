**State: ready** — the fight with announced blows and reactions is made, reviewed and ready to merge; some questions below may be answered, none blocks.

## What you will see

A fight now goes in rounds. The creature first announces its blow; you see it by its pose, a sign over its head and a line of the chronicle. Then comes your turn, where the wolf may dodge and the bear may strike back, and then the creature's turn, where your program may dodge. Each turn takes one second at normal pace.

- One program answers both turns; each rule of a fight says whose turn it works in. A new condition asks what the creature prepares, another asks how much stamina is left.
- Actions cost strength: a mage pays with nature energy, everyone else with stamina. Under the scene you see what you and the creature have left.
- The fox now lives on the maps where the wolf was at the start, and the wolf where the fox was. The fox has 30 health and bites for 4 and 10; it never defends. Fights on the first maps are more frequent: about 6 to 9 in one run of a map.
- A saved game from before is carried over and says once what changed.

![A mage fights a wolf, computer](https://github.com/mariusznazar/screenshots/blob/9bbb5ad79cdb39c4b8f947ea7c7f6e17781c6127/loop2/walka-z-zapowiedzia/elementalMage-forestPack-desktop.png?raw=true)
![A mage fights a wolf, phone](https://github.com/mariusznazar/screenshots/blob/9bbb5ad79cdb39c4b8f947ea7c7f6e17781c6127/loop2/walka-z-zapowiedzia/elementalMage-forestPack-phone.png?raw=true)
![A craftsman fights a bear, computer](https://github.com/mariusznazar/screenshots/blob/9bbb5ad79cdb39c4b8f947ea7c7f6e17781c6127/loop2/walka-z-zapowiedzia/craftsman-wastelandDen-desktop.png?raw=true)
![A craftsman fights a bear, phone](https://github.com/mariusznazar/screenshots/blob/9bbb5ad79cdb39c4b8f947ea7c7f6e17781c6127/loop2/walka-z-zapowiedzia/craftsman-wastelandDen-phone.png?raw=true)
![The editor of a rule picks the announced blow](https://github.com/mariusznazar/screenshots/blob/9bbb5ad79cdb39c4b8f947ea7c7f6e17781c6127/loop2/walka-z-zapowiedzia/rule-editor-announced-move.png?raw=true)
![Each rule of a fight says whose turn it works in](https://github.com/mariusznazar/screenshots/blob/9bbb5ad79cdb39c4b8f947ea7c7f6e17781c6127/loop2/walka-z-zapowiedzia/turn-captions-attack-phone.png?raw=true)
![The notice above a carried game](https://github.com/mariusznazar/screenshots/blob/9bbb5ad79cdb39c4b8f947ea7c7f6e17781c6127/loop2/walka-z-zapowiedzia/slice-21-notice-phone.png?raw=true)

### Underneath

The engine of a fight, its record in the saved game (version 47) and the carrying of every older game are rebuilt; every map was measured and all of them can be solved.

## For you to decide

### Needed from you

none

### Fix or let through

1. The last three fixes were not looked at in a running game: the blow you dodge is now shown before the animal flinches, a mage's nature energy changes turn by turn in a fight, and its explanation names every action that costs it. If one is wrong, a mage or a player who dodges sees it in the first fight. Checking now costs a short browser session and a round of review; undoing it, nothing. A task for it costs a later session; undoing it, nothing. Letting it through costs nothing now, since each fix has a test; a fault would need a correction later. I recommend letting it through, as you will see all three the first time you play; its weak point: tests do not judge how it looks. Check in this request, make a task, or let it through?
   1. Start the game locally and take a mage into a map with a wolf.
   2. Give the program a rule that dodges and let a wolf attack.
   3. When a dodge succeeds, you should see the wolf's bite miss before the wolf flinches, and the nature energy falling turn by turn.
   4. Open the explanation of nature energy: it should name the strike, the throw and the dodge.
2. The check that breaks the code on purpose to see whether tests notice was run only on the main part of the fight engine, not on the screen or the saved game. A missed gap would let a later change break something with all tests green. Running the rest costs some hours of machine time and a round of review; a task costs the same later; letting it through costs nothing now. I recommend letting it through, since the saved game and its carrying were tried by separate reviewers with thousands of crafted saves; the weak point is that the screen code had no such trial. (Checks, 3) Run it in this request, make a task, or let it through?
3. On the phone, a rule low on the list can move under your finger by about 100 pixels when a fight starts or ends: every rule that cannot act in a fight gains a line saying a fight is on, and grows from 51 to 76 pixels. The game did this before, but fights are now more frequent. A short list at the very end of the page also moves by 26 pixels. Changing it means deciding where that reason stands, which costs a small design round and a review; a task costs the same later; letting it through leaves the jump. I recommend a task, since it is a choice of looks; the weak point: until then you may tap the wrong rule at the start of a fight. Fix it in this request, make a task, or let it through?
4. Measuring all maps on the remote machine takes about 35 to 40 minutes each time and was run several times. A task could split it into more parallel jobs; whether it can be split further is not known, so the task starts by finding out. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

5. The numbers on the screen stand without their maximum (“24”, not “24/24”), in the same style as your own values; the bar shows the proportion. You saw the form “12/24” before. Accepted for you by the day's advisor from screenshots.
6. Your row of values has no name; it is told apart from the creature's by its place, its four frames and the creature's name below. When a fight starts or ends and the page is not scrolled down, the tabs and buttons under the creature's row move by its height; keeping them still would need an empty strip outside fights.
7. The fox has more health than the wolf (30 against 24) and is still the easier one; you chose this so that fights are less frequent.
8. Four maps are not harder than the maps that open them: the two pack maps, the wolf trail and one clearing. They are evened in the measurement at the end of the project. One wolf map is harder than the one before it only by a hair (99.8 % against 100 % solved).
9. Attacks on the first maps and on the wolf ravine are more frequent than before, so that the maps still grow harder.
10. The dice of this game decide only whether a dodge succeeds.
11. A number the task left open was chosen on the way: the saved game takes version 47, after two other changes took 45 and 46.
12. Entries of the project’s written rules that you did not see at the task, each with its meaning:
   - the cycle's
   - cycle
   - the cycle's (rows 1, 5) row 1, cycle
   - row 18 cycle
   - the cycle's (row 7) cycle
   - cycle
   - cycle
   - the cycle's (row 17) cycle
   - the cycle's
   - the cycle's cycle
   - cycle
   - cycle
   - cycle
   - the cycle's cycle
   - the cycle's cycle
   - the cycle's cycle
   - cycle
   - cycle
   - cycle
   - row 8
   - row 6
   - cycle
   - the cycle's
   - the cycle's (row 15)
   - row 7, cycle
   - An offensive spell’s effect is counted in the turns of the creature.
   - the cycle's cycle
   - the cycle's cycle
   - row 14
   - the cycle's
   - cycle
   - the cycle's cycle
   - row 12
   - the cycle's cycle
   - the cycle's
   - cycle
   - A creature repeats one fixed sequence of blows with no draw; the wolf dodges, the bear counterattacks, the fox does neither.
   - the cycle's (row 6) row 10, cycle
   - the cycle's (row 9) row 11, cycle
   - the cycle's (row 14) cycle
   - the cycle's
   - row 2, cycle
   - row 3
   - rows 4 and 13, cycle
   - row 9, cycle
   - cycle

## Cost

About 18 hours of work of the session, most of it waiting for agents, tests and measurements on one day and night; 641 million tokens (612 million of them read from cache), on Sonnet 5.6 for most work and Opus 5.6 for the strongest slices and reviews; 73 agents, and reviews of seven risky parts, of the whole change and of the documentation, each failure fixed once. A table of stages is in the record linked below. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them and you may remove them by hand.

## How to merge

Merge with a merge commit, so that the record of the cycle stays reachable.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — walka z zapowiedziami i reakcjami jest zrobiona, przejrzana i gotowa do scalenia; na część pytań niżej można odpowiedzieć, żadne nie blokuje.

## Co zobaczysz

Walka idzie teraz rundami. Zwierzę najpierw zapowiada cios: widać to po pozie, znaku nad głową i zdaniu w kronice. Potem jest Twoja tura, w której wilk może uskoczyć, a niedźwiedź oddać cios, a po niej tura zwierzęcia, w której Twój program może uskoczyć. Przy zwykłym tempie każda tura trwa sekundę.

- Na obie tury odpowiada jeden program; przy każdej regule walki stoi, w czyjej turze działa. Nowy warunek pyta, co szykuje zwierzę, drugi, ile zostało wytrzymałości.
- Czynności kosztują siły: mag płaci energią natury, pozostali wytrzymałością. Pod sceną widać, ile zostało Tobie i zwierzęciu.
- Lis mieszka teraz na początkowych mapach, gdzie był wilk, a wilk tam, gdzie był lis. Lis ma 30 zdrowia i gryzie za 4 i 10; nigdy się nie broni. Na pierwszych mapach walk jest więcej: około 6–9 na jedno przejście mapy.
- Wcześniejszy zapis gry jest przenoszony i raz mówi, co się zmieniło.

![Mag walczy z wilkiem, komputer](https://github.com/mariusznazar/screenshots/blob/9bbb5ad79cdb39c4b8f947ea7c7f6e17781c6127/loop2/walka-z-zapowiedzia/elementalMage-forestPack-desktop.png?raw=true)
![Mag walczy z wilkiem, telefon](https://github.com/mariusznazar/screenshots/blob/9bbb5ad79cdb39c4b8f947ea7c7f6e17781c6127/loop2/walka-z-zapowiedzia/elementalMage-forestPack-phone.png?raw=true)
![Rzemieślnik walczy z niedźwiedziem, komputer](https://github.com/mariusznazar/screenshots/blob/9bbb5ad79cdb39c4b8f947ea7c7f6e17781c6127/loop2/walka-z-zapowiedzia/craftsman-wastelandDen-desktop.png?raw=true)
![Rzemieślnik walczy z niedźwiedziem, telefon](https://github.com/mariusznazar/screenshots/blob/9bbb5ad79cdb39c4b8f947ea7c7f6e17781c6127/loop2/walka-z-zapowiedzia/craftsman-wastelandDen-phone.png?raw=true)
![Edytor reguły wybiera zapowiedziany cios](https://github.com/mariusznazar/screenshots/blob/9bbb5ad79cdb39c4b8f947ea7c7f6e17781c6127/loop2/walka-z-zapowiedzia/rule-editor-announced-move.png?raw=true)
![Przy regule walki stoi, w czyjej turze działa](https://github.com/mariusznazar/screenshots/blob/9bbb5ad79cdb39c4b8f947ea7c7f6e17781c6127/loop2/walka-z-zapowiedzia/turn-captions-attack-phone.png?raw=true)
![Zdanie nad przeniesioną grą](https://github.com/mariusznazar/screenshots/blob/9bbb5ad79cdb39c4b8f947ea7c7f6e17781c6127/loop2/walka-z-zapowiedzia/slice-21-notice-phone.png?raw=true)

### Pod spodem

Przebudowane są silnik walki, jej zapis w grze (wersja 47) i przenoszenie wszystkich starszych zapisów; zmierzone są wszystkie mapy i każdą da się przejść.

## Do Twojej decyzji

### Potrzebne od Ciebie

brak

### Naprawić albo przepuścić

1. Trzech ostatnich poprawek nikt nie obejrzał w działającej grze: unikany cios jest teraz pokazywany przed wzdrygnięciem zwierzęcia, energia natury maga zmienia się w walce z tury na turę, a jej objaśnienie wymienia każdą czynność, która ją zabiera. Jeśli któraś jest zła, mag albo gracz z unikiem zobaczy to w pierwszej walce. Sprawdzenie teraz to krótka sesja w przeglądarce i runda przeglądu; cofnięcie nic nie kosztuje. Zadanie na to to późniejsza sesja; cofnięcie nic nie kosztuje. Przepuszczenie nic dziś nie kosztuje, bo każda poprawka ma test; błąd wymagałby później korekty. Polecam przepuścić, bo wszystkie trzy zobaczysz przy pierwszej grze; słaby punkt: testy nie oceniają wyglądu. Sprawdzić w tym PR, zrobić zadanie czy przepuścić?
   1. Uruchom grę lokalnie i weź maga na mapę z wilkiem.
   2. Daj programowi regułę z unikiem i poczekaj na napaść wilka.
   3. Gdy unik się uda, najpierw powinno być widać chybione ugryzienie, potem wzdrygnięcie wilka, a energia natury powinna spadać z tury na turę.
   4. Otwórz objaśnienie energii natury: powinno wymieniać uderzenie, rzut i odskok.
2. Sprawdzenie, które celowo psuje kod i patrzy, czy testy to zauważą, przeszło tylko na głównej części silnika walki, nie na ekranie ani zapisie gry. Przeoczona luka pozwoliłaby późniejszej zmianie coś zepsuć przy zielonych testach. Reszta to kilka godzin pracy maszyny i runda przeglądu; zadanie kosztuje tyle samo później; przepuszczenie dziś nic nie kosztuje. Polecam przepuścić, bo zapis gry i jego przenoszenie sprawdzali osobni recenzenci na tysiącach spreparowanych zapisów; słaby punkt: kod ekranu takiej próby nie miał. (Checks, 3) Uruchomić w tym PR, zrobić zadanie czy przepuścić?
3. Na telefonie reguła nisko na liście może przeskoczyć pod palcem o około 100 pikseli, gdy zaczyna się albo kończy walka: każda reguła niemożliwa w walce dostaje linię, że trwa walka, i rośnie z 51 do 76 pikseli. Gra robiła tak już wcześniej, ale walk jest teraz więcej. Krótka lista na samym końcu strony przesuwa się też o 26 pikseli. Zmiana wymaga decyzji, gdzie ma stać ten powód, czyli małej rundy projektu i przeglądu; zadanie kosztuje tyle samo później; przepuszczenie zostawia przeskok. Polecam zadanie, bo to wybór wyglądu; słaby punkt: do tego czasu na początku walki można dotknąć złej reguły. Naprawić w tym PR, zrobić zadanie czy przepuścić?
4. Pomiar wszystkich map na zdalnej maszynie trwa za każdym razem około 35–40 minut, a był uruchamiany kilka razy. Zadanie mogłoby go podzielić na więcej równoległych części; czy da się go dalej dzielić, nie wiadomo, więc zadanie zaczyna od sprawdzenia tego. Zrobić z tego zadanie?

### Akceptujesz przez scalenie

Scalenie oznacza akceptację tych punktów; jeśli któryś Ci nie pasuje, napisz który.

5. Liczby na ekranie stoją bez maksimum („24”, nie „24/24”), tak jak Twoje własne wartości; proporcję pokazuje pasek. Wcześniej widziałeś zapis „12/24”. Przyjął to za Ciebie doradca dnia na podstawie zrzutów.
6. Twój rządek wartości nie ma nazwy; od rządka zwierzęcia odróżnia go miejsce, cztery ramki i nazwa zwierzęcia niżej. Gdy walka się zaczyna lub kończy, a strona nie jest przewinięta w dół, zakładki i przyciski pod rządkiem zwierzęcia przesuwają się o jego wysokość; żeby stały, poza walką musiałby tam być pusty pas.
7. Lis ma więcej zdrowia niż wilk (30 wobec 24), a i tak jest łatwiejszy; wybrałeś to, żeby walk było mniej.
8. Cztery mapy nie są trudniejsze od tych, które je otwierają: dwie watahy, wilczy trop i jeden wyrąb. Wyrównuje się je w pomiarze na końcu etapu. Jeden jar jest trudniejszy od poprzedniego tylko o włos (99,8% wobec 100% przejść).
9. Napaści na pierwszych mapach i w jarze z wilkiem są częstsze niż dotąd, żeby mapy dalej rosły w trudność.
10. Losowanie decyduje tylko o tym, czy unik się uda.
11. Wersja zapisu gry to 47, bo dwie inne zmiany zajęły 45 i 46.
12. Zapisy w zasadach projektu, których nie widziałeś przy zadaniu, każdy z sensem:
   - The clock of a map run may pass slower in a fight.
   - The draw of a dodge is a kind of its own.
   - A turn is announcement, action, move; lost turns are one effect that puts a move off. A round is an announcement and two turns with reactions.
   - A blow that missed counts against nothing. An edit leaves the dodge draws; the turns take the energy of other actions too.
   - The first attack brings the new condition too. The first attack brings „Wytrzymałość”.
   - „Odskocz” is a 70 % reaction to any blow; „Kontra” at each success; „Iskra” 12.
   - The limit counts 40 rounds.
   - The chronicle gives the whole sequence at the attack and each announcement and its outcome. The paragraph tells the defence, the reactions and the two dodge failures.
   - The sentence on „Kopnij w łapę” goes.
   - Only the character chooses by conditions. What „Wytrzymałość” compares and when conditions are read.
   - „Uderz”, „Rzuć”, „Odskocz” take nature energy.
   - An unaffordable action of a fight is passed over with its reason.
   - The stamina cell stands in a fight alone.
   - A dodge gives practice when a strong blow missed by it. A dodge has effect when any blow missed by it.
   - „Kopnij w łapę” leaves the pick of actions; „Przeciwnik szykuje” stands in Inne. Place of „Wytrzymałość” in Ciało.
   - The signs of the first turn read the first announced move. The defence rule stands on `rule-winning` too.
   - Examples name the fox.
   - Examples name the fox.
   - „Potem” names the rule of the character's turn.
   - „Rozbłysk” makes „Iskra” take stamina.
   - Fox on Las - głębiej, wolf on Las - jar.
   - The description of „Odskocz” gives its chance.
   - „Walka bronią jednoręczną” and „Kopanie” have no two amounts more; five skills have them.
   - „Kontra” opens at level 1.
   - „Kopnij” alone throws nothing over; „Podcięcie” and „Kontra” restated.
   - Skutek czaru ofensywnego liczy się w turach zwierzęcia.
   - „Dłuższy szron” is one more lost turn a rank; „Kruchy lód” acts at any lost turn. Examples name „Podcięcie”.
   - „Szron” takes one turn and is refused, as „Zawierucha” is, while turns are lost. Examples name „Podcięcie”.
   - Every tree has a branch that is no number.
   - The sentence on „Kop w łapę” goes; six trees.
   - A throw always hits.
   - The frost takes one turn; no power acts at a guard. No power acts at a dodged blow.
   - A turn lasts 1 second, two a round.
   - A turn opens on the announcement. The round opens with the announcement; a turn shows an action and its reaction.
   - Every lost turn has the stars.
   - The breastplate and shield lower a counterattack.
   - Zwierzę powtarza stały ciąg ciosów bez losowania; wilk robi uniki, niedźwiedź kontratakuje, lis nie robi ani jednego, ani drugiego.
   - The condition asks for the kind of the announced move. The third pick is „obronę”; it may hold with the kind of blow.
   - Pose, sign and chronicle show the announced move, and the sign stands at the condition. Two signs side by side; a new kind of defence gets none by itself.
   - The carried game says once that the fight changed and turns „Kopnij w łapę” into „Kopnij”. New sentence above a carried game.
   - Where the game gives one blow of a creature, it is that of its strongest move.
   - An action of a fight uses up the one resource of the archetype; an action it does not reach is passed over; resources return at the end of a round.
   - Only a dodge is drawn, from seed, attack minute, round and side.
   - A creature defends against „Uderz” and „Kopnij” while it has the stamina; a dodged blow does nothing but costs; a counterattack is a blow of the creature.
   - One list of rules; the turn decides which rules act; a caption says whose turn.
   - Stamina stands in the body row in a fight, the creature's row under it; cell and explanation.

## Koszt

Około 18 godzin pracy sesji, w większości czekania na agentów, testy i pomiary w ciągu dnia i nocy; 641 milionów tokenów (612 milionów z pamięci podręcznej), głównie Sonnet 5.6, a Opus 5.6 na najtrudniejszych kawałkach i przeglądach; 73 agentów, przeglądy siedmiu ryzykownych części, całej zmiany i dokumentacji, każdy błąd poprawiony raz. Tabela etapów jest w zapisie cyklu (link niżej). Stoją jeszcze katalogi wcześniejszych zadań, bo skrypt nie umiał stwierdzić, że są niepotrzebne; nic tu na nie nie czeka i możesz je usunąć ręcznie.

## Jak scalić

Scal zwykłym commitem scalającym, żeby zapis cyklu pozostał dostępny.

</details>

## Technical changes

- The fight engine is rebuilt into rounds with two turns and reactions (`src/browser/sim/combat.ts`, `fight-resources.ts`, `random.ts`); the data of creatures, actions, maps and branches changes with it.
- The screen shows the announced blow, the reactions, both sides’ strength and the turns (`src/browser/view/`), and the editor picks the new conditions.
- The saved game takes the record of a round at version 47 and carries every older version (`saved-game.ts`, `carried-save.ts`).
- After the review of the whole change: the mage’s explanation of nature energy, the clock’s cost after a long frozen gap, dead code and fallbacks, one comparison of the saved end with the last round, and tests (commits 1a5cced3b, 06006d895, c05aa1b29).

## Checks

- The final gate is the CI run on the last head of this request; its result is written here once it ends.
- All tests also passed in CI on the branch before the reviews’ fixes: https://github.com/mariusznazar/loop2/actions/runs/52893490753 (commit a2f062c19, success).
- Mutation testing: run only in part, on `combat.ts` ranges, `fight-resources.ts` and the dodge draw in `random.ts` (100 % on the last two); not on the rest.
- Balance: 37 maps with an attacker measured, all solvable: https://github.com/mariusznazar/loop2/actions/runs/52839198342; the short check of the seven changed maps: https://github.com/mariusznazar/loop2/actions/runs/52893494259, the second set of seeds for the wolf ravine: https://github.com/mariusznazar/loop2/actions/runs/52893497839. Every rule of the best program is usable on all maps measured. Not harder than the opener: Las — wataha, wataha II, wilczy trop, wyręb.
- Walks in the browser: fights of wolf, bear and fox in both layouts; not checked there: the three last fixes (item 1), a mage against the fox, keyboard entry on the phone, the clock frame by frame at the fastest pace, and a reload of a fight saved on `main`.
- Screens: the screenshots above are from real fights made with prepared saved games, taken before the last fixes.

- Directories of earlier tasks left standing: funkcje-w-programach (branch task/funkcje-w-programach, its directory is missing), testy-karty-i-python (branch task/testy-karty-i-python, uncommitted changes), base (detached, a base copy named for no task).

## Foundation entries

New: D-1240, D-1242, D-1243, D-1244, D-1245, D-1260 to D-1264. Withdrawn: D-771; D-1241 was written and withdrawn within this task. Changed invariant: `program-rule-pick` (its sentence names the two turns; its test changed with it). Glossary: „combat turn” changes its meaning and „round of a fight” is new. All other entries are marked the cycle’s or rows of the plan’s table:

- D-21: the cycle's
- D-22: cycle
- D-140: the cycle's (rows 1, 5) row 1, cycle
- D-141: row 18 cycle
- D-143: the cycle's (row 7) cycle
- D-144: cycle
- D-146: cycle
- D-147: the cycle's (row 17) cycle
- D-150: the cycle's
- D-151: the cycle's cycle
- D-175: cycle
- D-177: cycle
- D-178: cycle
- D-193: the cycle's cycle
- D-290: the cycle's cycle
- D-309: the cycle's cycle
- D-327: cycle
- D-328: cycle
- D-335: cycle
- D-379: row 8
- D-388: row 6
- D-487: cycle
- D-495: the cycle's
- D-496: the cycle's (row 15)
- D-498: row 7, cycle
- D-580: An offensive spell’s effect is counted in the turns of the creature.
- D-581: the cycle's cycle
- D-582: the cycle's cycle
- D-770: row 14
- D-772: the cycle's
- D-774: cycle
- D-791: the cycle's cycle
- D-830: row 12
- D-831: the cycle's cycle
- D-833: the cycle's
- D-1021: cycle
- D-1240: A creature repeats one fixed sequence of blows with no draw; the wolf dodges, the bear counterattacks, the fox does neither.
- D-1242: the cycle's (row 6) row 10, cycle
- D-1243: the cycle's (row 9) row 11, cycle
- D-1244: the cycle's (row 14) cycle
- D-1245: the cycle's
- D-1260: row 2, cycle
- D-1261: row 3
- D-1262: rows 4 and 13, cycle
- D-1263: row 9, cycle
- D-1264: cycle

## Minor findings

- Slice review: the icon test takes the shapes and colours of the signs from the task, not from the foundation (`tests/view/icons.test.mjs`).
- Return step: the case holding two parts of D-1262 on the counterattack has no `decision:` line (`tests/sim/fight-turns.test.mjs:495`).
- Return step: D-581 *Verification* still calls unchecked what tests with its lines check.
- Return step: comments in `tests/sim/simulation-randomness.test.mjs` and `run-record.test.mjs` still name a wolf as the attacker of Las — głębiej.

## Findings outside the task's scope

- A crafted saved game marking `refill: true` on an action with no item makes the paragraph of the fight throw (`src/browser/view/combat-line.ts`, `refillWords`); older than this task.
- D-450’s *Verification* says none although tests check it.

## Course of the cycle

- **Task and sources:** two task descriptions of one cycle, the reactions one binding where they differ; changes after the freeze: the fox’s numbers, the saved-game version.
- **Process pin:** d1746f451396b8a38e49c22eb75156fcd703d8ed, not moved.
- **Spec:** none; the choices were settled in the two descriptions.
- **Route:** planned, since the change did not fit one agent; a first plan was rewritten with a review when the reactions task came.
- **Plan:** 47 slices in the table of the record.
- **Choices:** in the questions table of the record; D-493’s collision was answered by the day advisor, unconfirmed by the author. 
- **Blocking findings left:** none.
- **Record:** added once the record is committed.
