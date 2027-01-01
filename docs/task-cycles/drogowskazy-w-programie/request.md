**State: ready** — the change is made and reviewed; three items under "Fix or let through" wait for your answer.

## What you will see

On a journey your program can now steer the character. A rule with „Wędruj” asks where to go: anywhere, as before, or farther from the camp. Three new conditions stand at the end of the group „Teren”: how far from the camp the character stands, how far it has reached in this journey, and which of the three lands it is in. The second one stays met on the way back, so a program of two rules can go out to the twelfth tile and come home without circling there. Players who have already solved the map that opens the journeys get all of this when their game loads.

On a game map „farther from the camp” behaves like „anywhere”, the two distance conditions are never met, and the land condition reads the land of the map. A rule that requires two different lands at once carries the mark of a rule that will never start. Programs without the new words give the same runs as before. The saved game gets version 56.

Computer:

![The new conditions in the pick](https://github.com/mariusznazar/screenshots/blob/8e2ae4597708cbd4fa7c8d42620d5996dc519ff2/loop2/drogowskazy-w-programie/merged/computer-pick-cells.png?raw=true)

![The second step of „Wędruj”](https://github.com/mariusznazar/screenshots/blob/8e2ae4597708cbd4fa7c8d42620d5996dc519ff2/loop2/drogowskazy-w-programie/merged/computer-wander-direction.png?raw=true)

![The program in the editor](https://github.com/mariusznazar/screenshots/blob/8e2ae4597708cbd4fa7c8d42620d5996dc519ff2/loop2/drogowskazy-w-programie/merged/computer-editor.png?raw=true)

![The journey](https://github.com/mariusznazar/screenshots/blob/8e2ae4597708cbd4fa7c8d42620d5996dc519ff2/loop2/drogowskazy-w-programie/merged/computer-journey.png?raw=true)

Phone:

![The conditions on a phone](https://github.com/mariusznazar/screenshots/blob/8e2ae4597708cbd4fa7c8d42620d5996dc519ff2/loop2/drogowskazy-w-programie/merged/phone-pick-cells.png?raw=true)

![The program on a phone](https://github.com/mariusznazar/screenshots/blob/8e2ae4597708cbd4fa7c8d42620d5996dc519ff2/loop2/drogowskazy-w-programie/merged/phone-editor.png?raw=true)

![The end of the journey on a phone](https://github.com/mariusznazar/screenshots/blob/8e2ae4597708cbd4fa7c8d42620d5996dc519ff2/loop2/drogowskazy-w-programie/merged/phone-end.png?raw=true)

### Underneath

The game now remembers during a journey the farthest tile reached, and the new words are part of the saved program; older saved games are carried over.

## For you to decide

### Needed from you

none

### Fix or let through

1. Some places where the new words show were not looked at in the running game: a rule inside a function, a rule used in a fight, the mark on a rule that names two lands, the window of discoveries after solving the map that opens the journeys, and the Firefox and Edge browsers and a real phone. A game map and conditions of a rule group were tried only before the latest changes of the main branch were joined. If something looks wrong there, a player sees it first. Checking now costs one more browser session and, if something is found, a round of fix and review; undoing it, nothing. Making a task of it leaves these places unseen until that task runs; undoing it, nothing. Letting it through costs nothing today, and a fault found later is a separate fix. I recommend letting it through, since the tests cover the rules behind these places. The weak point: the tests do not see how a screen looks. Do it in this request, make a task of it, or let it through? (Checks, 1)
   1. Open the program editor of a function and add a rule with „Jestem w” and one with „Odległość od obozu”; the words should fit their places.
   2. Make a rule with „Jestem w: Las” and „Jestem w: Pustkowie” together; it should carry the mark with a sentence about two lands.
   3. With a fresh game, solve „Las — głębiej”; the window should name „Wędruj — dalej od obozu”, „Idź — obóz” and the three conditions.
2. One large group of tests of the saved game was stopped by the agent on this computer after 45 minutes, with 271 passes and no failure up to then, while other work ran beside it. The same tests passed on GitHub, so nothing is known to be wrong; the cost is that a person or agent working here waits very long for them. A task to speed up the tests of carrying older saved games costs its own session; undoing it, nothing. Whether they can run side by side is not known, so that task would start by finding out. Leaving it costs the same wait at every later change of the saved game. I recommend making the task, since every change of the saved game pays this wait. The weak point: the time may come from the load of the computer and not from the tests. Make a task of it? (Checks, 2)
3. Four small things a player or you may notice, none of them fixed. The badge over the character's head says „Wędruj” for both directions. Under a chosen „Wędruj — dalej od obozu” the description still speaks of the nearest unrevealed tile. A rule that asks for a distance of at least 20 and a farthest distance below 20 never starts and carries no mark. And one test of starting the game on this computer failed once on GitHub because its port was taken, which can turn a run red by chance. Fixing them now costs one round of fix and review; undoing it, nothing. A task costs a later session; undoing it, nothing. Letting them through costs nothing today and each stays as described. I recommend one task for the first three and one for the test, since none changes what the character does. The weak point: the player meets the badge on every journey. Fix them in this request, make a task, or let them through? (Findings outside the task's scope, 1 to 4)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

4. The saved game gets version 56 and not the next number after the one the branch started on, because two other changes took 54 and 55 and reached the main branch first; version 54 was never run on a server, so no saved example of it is kept.
5. A rule that already holds „farther from the camp” still asks for the direction after a reset of the maps closed the journeys, so that you can turn it back; hiding the step there would leave the rule uneditable.
6. Entries of the product's written record of decisions that you did not see in the task: where the three conditions stand in the pick; the sentence of item 5; the one entry that describes how a program steers a journey, widened to the third condition, with an example of what agrees and what breaks it; and two separate entries for the mark at two lands and for the numbers of the distance, which did not fit the entries the task named. (Foundation entries)
7. Tests that hold sentences of the record were added or widened, among them tests that the older saved games and a reset give the new words. No existing rule of the product was dropped. (Foundation entries)

## Cost

5 hours 41 minutes of working time of the agents, of which 5 hours were waiting for tools and tests. About 93 million tokens, most of them read from the cache: Claude Sonnet 5.6 about 80 million, Claude Opus 5.6 about 14 million. One round of fix and review of findings. The table of stages is in the record of the cycle (link under "Course of the cycle"). Directories of earlier tasks still stand on this computer because the script could not tell they were no longer needed; nothing in this request waits for them and you may remove them by hand.

## How to merge

Merge with a merge commit, so that the commits stay and the link to the record of the cycle keeps working.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana jest zrobiona i przejrzana; trzy pozycje w „Popraw albo przepuść” czekają na Twoją odpowiedź.

## Co zobaczysz

W podróży program może teraz prowadzić postać. Reguła z „Wędruj” pyta, dokąd iść: gdziekolwiek, jak dotąd, albo dalej od obozu. Na końcu grupy „Teren” stoją trzy nowe warunki: jak daleko od obozu stoi postać, jak daleko już doszła w tej podróży i w której z trzech krain jest. Drugi z nich zostaje spełniony w drodze powrotnej, więc program z dwóch reguł dochodzi do dwunastego kafelka i wraca, bez krążenia w tym miejscu. Kto rozwiązał już mapę otwierającą podróże, dostaje to wszystko przy wczytaniu gry.

Na zwykłej mapie „dalej od obozu” działa jak „gdziekolwiek”, dwa warunki odległości nigdy nie są spełnione, a warunek krainy czyta krainę mapy. Reguła wymagająca dwóch różnych krain naraz dostaje znak, że nigdy nie ruszy. Programy bez nowych słów dają te same przejścia co przedtem. Zapis gry dostaje wersję 56. Zrzuty z komputera i telefonu są wyżej.

### Pod spodem

Gra pamięta w podróży najdalszy osiągnięty kafelek, a nowe słowa są częścią zapisanego programu; starsze zapisy są przenoszone.

## Do Twojej decyzji

### Potrzebne od Ciebie

brak

### Popraw albo przepuść

1. Kilku miejsc z nowymi słowami nikt nie obejrzał w działającej grze: reguły w funkcji, reguły w walce, znaku przy dwóch krainach, okna odkryć po rozwiązaniu mapy otwierającej podróże oraz Firefoksa, Edge'a i prawdziwego telefonu. Zwykłą mapę i warunki grupy reguł sprawdzono tylko przed ostatnim dołączeniem głównej gałęzi. Jeśli coś tam źle wygląda, pierwszy zobaczy to gracz. Sprawdzenie teraz to jeszcze jedna sesja w przeglądarce i ewentualnie runda poprawki; cofnięcie nic nie kosztuje. Zadanie zostawia te miejsca nieobejrzane do czasu jego wykonania; cofnięcie nic nie kosztuje. Przepuszczenie dziś nic nie kosztuje, a błąd znaleziony później to osobna poprawka. Polecam przepuścić, bo zasady stojące za tymi miejscami są pod testami. Słaby punkt: testy nie widzą, jak wygląda ekran. Zrobić w tej prośbie, zrobić z tego zadanie czy przepuścić? (Checks, 1)
   1. Otwórz edytor funkcji i dodaj regułę z „Jestem w” i z „Odległość od obozu”; napisy powinny mieścić się w swoich miejscach.
   2. Złóż regułę z „Jestem w: Las” i „Jestem w: Pustkowie” naraz; powinna dostać znak ze zdaniem o dwóch krainach.
   3. W świeżej grze rozwiąż „Las — głębiej”; okno powinno wymienić „Wędruj — dalej od obozu”, „Idź — obóz” i trzy warunki.
2. Jedną dużą paczkę testów zapisu agent przerwał na tym komputerze po 45 minutach, mając 271 zaliczonych i żadnego błędu, przy innej pracy obok. Te same testy przeszły na GitHubie, więc nic nie jest znane jako zepsute; kosztem jest długie czekanie każdego, kto tu pracuje. Zadanie przyspieszające testy przenoszenia starszych zapisów to osobna sesja; cofnięcie nic nie kosztuje. Nie wiadomo, czy da się je puścić obok siebie, więc zadanie zaczęłoby od sprawdzenia tego. Zostawienie kosztuje to samo czekanie przy każdej kolejnej zmianie zapisu. Polecam zadanie, bo płaci to każda zmiana zapisu. Słaby punkt: czas mógł wynikać z obciążenia komputera, a nie z testów. Zrobić z tego zadanie? (Checks, 2)
3. Cztery drobiazgi, które gracz albo Ty możecie zauważyć, żaden niepoprawiony. Plakietka nad głową postaci pisze „Wędruj” dla obu kierunków. Pod wybranym „Wędruj — dalej od obozu” opis dalej mówi o najbliższym nieodkrytym kafelku. Reguła z odległością co najmniej 20 i najdalszą odległością poniżej 20 nigdy nie rusza i nie ma znaku. Jeden test uruchamiania gry raz nie przeszedł na GitHubie, bo port był zajęty, co może przypadkiem zaczerwienić przebieg. Poprawienie teraz to jedna runda poprawki; cofnięcie nic nie kosztuje. Zadanie to późniejsza sesja; cofnięcie nic nie kosztuje. Przepuszczenie dziś nic nie kosztuje i wszystko zostaje, jak opisane. Polecam jedno zadanie na pierwsze trzy i jedno na test, bo żadna z tych rzeczy nie zmienia tego, co robi postać. Słaby punkt: plakietkę gracz widzi w każdej podróży. Poprawić w tej prośbie, zrobić zadanie czy przepuścić? (Findings outside the task's scope, 1–4)

### Przyjmujesz, scalając

Scalenie przyjmuje te pozycje; jeśli któraś nie pasuje, napisz która.

4. Zapis gry dostaje wersję 56, a nie następną po tej, od której gałąź wystartowała, bo 54 i 55 zajęły dwie inne zmiany, które weszły na główną gałąź wcześniej; wersji 54 nie uruchomił żaden serwer, więc nie ma jej przykładowego zapisu.
5. Reguła, która ma już „dalej od obozu”, dalej pyta o kierunek po wyzerowaniu map, które zamknęło podróże, żeby dało się ją przestawić; bez tego kroku nie można by jej edytować.
6. Wpisy w spisie decyzji produktu, których nie było w opisie zadania: miejsce trzech warunków w wyborze; zdanie z punktu 5; wpis o tym, czym program prowadzi podróż, rozszerzony o trzeci warunek, z przykładem zgodnym i niezgodnym; oraz dwa osobne wpisy o znaku przy dwóch krainach i o liczbach odległości, które nie zmieściły się we wpisach wskazanych w zadaniu. (Foundation entries)
7. Dodano albo rozszerzono testy pilnujące zdań z tego spisu, między innymi to, że starsze zapisy i wyzerowanie dają nowe słowa. Żadnej zasady produktu nie usunięto. (Foundation entries)

## Koszt

5 godzin 41 minut pracy agentów, z czego 5 godzin to czekanie na narzędzia i testy. Około 93 milionów tokenów, głównie z pamięci podręcznej: Claude Sonnet 5.6 około 80 milionów, Claude Opus 5.6 około 14 milionów. Jedna runda poprawki po przeglądzie. Na tym komputerze stoją dalej katalogi wcześniejszych zadań, których skrypt nie uznał za zbędne; nic w tej prośbie na nie nie czeka.

## Jak scalić

Scal commitem scalającym, żeby commity zostały i link do zapisu przebiegu działał.

</details>

## Technical changes

The words of a journey reach the program, the simulation and the view, by commit.

- `6d44ee31f`: the direction of „Wędruj” (`sim/data/wander-directions.ts`, `sim/wander.ts`), the conditions `campDistanceBelow`, `farthestBelow` and `inLand`, the farthest tile kept with the run, the checks of the program, the picks and sentences of the view, the example in the skill `loop2-play`.
- `30ef0e038`, `f15fd862d`: the fix of what the first run on GitHub found (closed lists in tests, lint and format).
- `bb25ff4f4`: tests and small texts for the findings of the review of the whole change, its Minor findings among them.
- `816db6d8f`, `ef2ada77f`, `0ce070aa9`, `76ab191fe`: merges of the main branch; the last one moves the saved game to version 56 beside the saved games of version 55.
- `ab3fbf219`: the return step, lines of *Verification* and `decision:` lines.

## Checks

The final gate is the CI run on the last head of this request; its result is written here once it ends.

1. Not looked at in a browser: function rules, combat rules, the mark at two lands, the discovery window at the solving of „Las — głębiej”, Firefox, Edge, a real phone. Group conditions and a run on a game map were walked only before the merges of the main branch. The walk on the merged state passed on the computer and on the phone 360 × 740 and met no attack.
2. A local batch `node --test --test-concurrency=2` over `carried*`, `camp-programs`, `journey-*`, `understanding*`, `reset*` and `saved-game*` files was stopped unfinished after about 45 minutes with 271 passes (`carried-version-groups` alone at 23 minutes), other work beside it; these files passed in CI.

- CI before this request, run by hand: 53143325297 success; 53151356682 on `76ab191fe` failed on attempt 1 in `tests/invariants/test_local_start_access.py::test_the_certificate_holds_for_the_address_the_game_stands_at` (`EADDRINUSE`) and passed on attempt 2 of the same commit; 53158121749 on `ab3fbf219` success.
- Comparison of runs, base against change: every reference program on every map, seeds 1 to 10, 38760 runs identical (before the merges).
- Saved documents crafted by the reviewers (hostile `land`, `away`, numbers): nothing threw and every carried game loaded again.
- The form check of this description and the checks of the record are listed with the record's link.
- Directories of earlier tasks left standing: `kolejne-mapy-kucharza` (`task/kolejne-mapy-kucharza`) and `wt-19` (`task/kolejne-mapy-kucharza-s19`) — no merge seen on the main branch, the second also with uncommitted changes; `krajobrazy-krain` (`task/krajobrazy-krain`) — uncommitted changes and no merge seen at the time of the script's run; `testy-karty-i-python` (`task/testy-karty-i-python`) — uncommitted changes; `base` (detached) — a base copy named for no task.

## Foundation entries

- D-118 (rows 4 and 6): the words of a journey are learned with „Idź — obóz” and given to older saved games with no announcement.
- D-290 (the cycle's): the three conditions close the group „Teren”.
- D-375 (row 5): „Dalej od obozu” goes to a farther neighbour, an unrevealed one first, and anywhere on a game map.
- D-443 (row 1): a „Wędruj” rule says anywhere or farther from the camp and writes the second in full. Its added sentence on a rule kept after a reset is the cycle's.
- D-548 (row 6): a load where „Las — głębiej” is solved adds the new words.
- D-988 (row 7): the two distance conditions suggest „Ruch”, „Jestem w” suggests nothing.
- D-1575 (projected, the cycle's as widened to the third condition): a journey is steered by the actions of a game map, the camp target, the direction and the conditions, and turning back is no state of a journey.
  - complies: a character that walked toward the camp going out again once its rules say so
  - violates: a mark in the journey that keeps a character walking home once it turned
- D-1576 (row 2): „Jestem w” has no opposite direction.
- D-1577 (row 3, the cycle's as a separate entry): two different lands required at once carry the mark of a rule that will not start.
- D-1578 (row 8, the cycle's as a separate entry): the distance takes 0 to 200, starts at 10, has no unit and is never met where there is no camp.
- D-1579 (row 9): „Najdalej w tej podróży” compares the largest distance of the journey under way, so it stays met on the way back.
- *Verification* of D-375, D-443 and D-1577 names the parts no test holds.
- Tests holding sentences by `decision:` lines, added or widened: `tests/sim/journey-signposts.test.mjs`, `tests/view/journey-signposts.test.mjs`, `tests/sim/carried-journey.test.mjs`, `tests/sim/journey-opening.test.mjs`, `tests/sim/camp-walk.test.mjs`, `tests/sim/land-bounds.test.mjs`, `tests/sim/data.test.mjs`, `tests/view/rule-pick-view.test.mjs`. The closed-list tests gained the three kinds of condition.

## Minor findings

- No permanent test holds the three new conditions in a fight; `tests/sim/journey-signposts.test.mjs` reads them only between fights, and the behaviour is right today (review of the merges; `src/browser/sim/program.ts`, `kindHolds`).
- The review of the fix noted that one `decision:` line of D-1575 quoted a half its test did not show (`tests/sim/journey-signposts.test.mjs:105`); the return step moved it and its review found it settled.

## Findings outside the task's scope

1. The badge over the character shows „Wędruj” for both directions, while D-320 gives the action and its target (`src/browser/view/scene-picture.ts`, `badgeWords`).
2. Under a picked „Wędruj — dalej od obozu” the action's description still reads „Przechodzi na sąsiedni kafelek, najchętniej jeszcze nieodkryty.” (the walk of the author, program editor).
3. „Odległość od obozu co najmniej 20” together with „Najdalej w tej podróży poniżej 20” can never hold, and the rule gets no mark (review of the whole change).
4. `tests/invariants/test_local_start_access.py`: the local start can meet a taken port and fail by chance (the report of the fix); propose a task that gives the test a free port.

## Course of the cycle

- **Task and sources:** the plan's task "signposts in a program" of project 7 (words of a journey in the program), amended once during the cycle by a third condition, as the human of the product chose.
- **Process pin:** `05c7b2724b8d246d007518ad38d3e955c977fef8`, unchanged.
- **Spec:** none; the task leaves no open design choice.
- **Route:** one author without a plan, reviews of the whole change, of its fix, of the merges and of the return step.
- **Plan:** none.
- **Choices:** 3 questions answered, in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** written after the request opened.
