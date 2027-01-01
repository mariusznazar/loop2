**State: ready** — three items under *Fix or let through* wait for your answer.

## What you will see

Two things a player sees change. The badge over the character's head now says „Wędruj · dalej od obozu” when the rule tells it to walk away from the camp, on a map and on a journey. On a computer, pointing at another tile no longer moves the table of tiles under the picture: the card keeps the room of the longest tile description, so under a short one some room stays empty. The phone is unchanged.

Everything else is tidying with no change to the game: each rule of the journey now stands in one place, a few gaps in tests and records are filled, and two lines in the instruction for playing the game are corrected.

The card with the drawing of a map, with its shortest and its longest description:

![map card, shortest](https://github.com/mariusznazar/screenshots/blob/aa1a297149f649cae90c50019f9cae09e15715a1/loop2/porzadek-po-calej-podrozy/card-map-shortest.png?raw=true)
![map card, longest](https://github.com/mariusznazar/screenshots/blob/aa1a297149f649cae90c50019f9cae09e15715a1/loop2/porzadek-po-calej-podrozy/card-map-longest.png?raw=true)

The card of the surroundings on a journey, the same two cases:

![journey card, shortest](https://github.com/mariusznazar/screenshots/blob/aa1a297149f649cae90c50019f9cae09e15715a1/loop2/porzadek-po-calej-podrozy/card-journey-shortest.png?raw=true)
![journey card, longest](https://github.com/mariusznazar/screenshots/blob/aa1a297149f649cae90c50019f9cae09e15715a1/loop2/porzadek-po-calej-podrozy/card-journey-longest.png?raw=true)

### Underneath

The game plays as before: every reference program gave identical results on 500 seeds before and after. Those programs play maps and never a journey, so the journey rests on tests and review.

## For you to decide

### Needed from you

none

### Fix or let through

1. The work was split into three parts made at the same time, as you asked, and I divided it myself: no separate agent wrote or checked a plan of the parts. A clash between the parts would reach the person who merges; the review of the whole change looked for one and found none. Running a plan review now costs one more agent session and changes nothing unless it finds a clash; undoing it, nothing. Making a task of it costs a later session; undoing it, nothing. Letting it through costs nothing. I recommend letting it through, since the parts changed no common file and the whole change was reviewed together. Its weak point: one review is one pair of eyes. Do it in this request, make a task of it, or let it through?
2. A few cases were not tried in the running game: the badge under the „Gdziekolwiek” direction, a rule changed in the middle of a step, a tile tapped with a finger on a phone, the Firefox and Edge browsers, a journey far enough for two-digit tile numbers, and the window of the large map. A fault there would be seen by a player. Trying them now costs a session with a browser and a review round; undoing it, nothing. Making a task of it leaves them unchecked until someone plays; undoing it, nothing. Letting it through accepts that; undoing it, a later fix. I recommend letting it through, since tests hold the badge words and the card's size. Its weak point: tests do not see a real screen. Do it in this request, make a task of it, or let it through?
   The steps of the check by hand:
   1. Start a journey and set the walking rule to any direction; the badge should read only „Wędruj”.
   2. While the character walks away from the camp, change the rule; the badge should keep the direction of the step under way.
   3. On a computer in Firefox or Edge, point at several tiles; the table under the picture should not move.
3. The review of the whole change read 25 selected decisions whole and most of the rest only by their question; the end of that list of questions was cut off while it read. A decision hidden there could be contradicted without anyone noticing. Reading the rest costs one short agent session; undoing it, nothing. Making a task of it costs a later session; undoing it, nothing. Letting it through accepts the small risk; undoing it, a correction. I recommend letting it through, since a second agent compared the records with the code and found nothing to correct. Its weak point: that agent searched by words and could miss a rule worded otherwise. Do it in this request, make a task of it, or let it through?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

4. On a journey the card keeps four rows, because a tile far off with negative two-digit numbers needs all four. Near the camp this leaves about 63 px empty under a short description, a little more than the task reckoned. Sizing by the tiles already known would let the card grow on the way, so it was not chosen.
5. The rule that the card keeps its room is written in the look guide of the game and not as a new decision, since the task said no new decision is needed.
6. The record of one earlier decision about what journeys teach now says that nobody knows which other way was weighed, where it named one that nobody had considered.
7. Three tests now name the decision they hold: the break by an attack on a journey, the creature record kept by the browser, and the walk onto the camp ending a journey. The last one also got a new name and checks one thing more.

## Cost

About 35 minutes of work; 45 million tokens, 43 million of them read from cache (Sonnet 41 million, Opus 4 million); one review round with one fix. The table of stages is in the record of the cycle. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them and you may remove them by hand.

## How to merge

Merge with a merge commit, which keeps the commits; the link to the record of the cycle survives only then.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — trzy punkty w „Napraw albo przepuść” czekają na odpowiedź.

## Co zobaczysz

Gracz widzi dwie zmiany. Plakietka nad głową postaci pisze „Wędruj · dalej od obozu”, gdy reguła każe iść dalej od obozu, na mapie i w podróży. Na komputerze wskazanie innego kafelka nie przesuwa już tabeli kafelków pod rysunkiem: karta trzyma miejsce na najdłuższy opis, więc pod krótkim zostaje trochę pustego. Telefon bez zmian.

Reszta to porządki bez zmian w grze: każda zasada podróży stoi teraz w jednym miejscu, uzupełnione są luki w testach i zapisach, a w instrukcji grania poprawione dwie rzeczy. Zrzuty karty z najkrótszym i najdłuższym opisem stoją wyżej, w części angielskiej: dwa z mapy, dwa z podróży.

### Pod spodem

Gra przebiega jak przedtem: każdy program odniesienia dał na 500 ziarnach identyczne wyniki przed zmianą i po niej. Te programy grają mapy, a nigdy podróż, więc podróż opiera się na testach i przeglądzie.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Napraw albo przepuść

1. Pracę podzieliłem na trzy części robione równocześnie, jak prosiłeś, i podzieliłem ją sam: żaden osobny agent nie napisał ani nie sprawdził planu tych części. Zderzenie części trafiłoby do tego, kto scala; przegląd całości go szukał i nie znalazł. Przegląd planu teraz to jedna sesja agenta więcej; cofnięcie nic nie kosztuje. Zadanie z tego to późniejsza sesja; cofnięcie nic. Przepuszczenie nic nie kosztuje. Rekomenduję przepuścić, bo części nie zmieniały wspólnych plików, a całość przejrzano razem. Słaby punkt: jeden przegląd to jedna para oczu. Zrobić w tej prośbie, założyć zadanie czy przepuścić?
2. Kilku przypadków nie próbowano w uruchomionej grze: plakietki przy kierunku „Gdziekolwiek”, zmiany reguły w trakcie kroku, dotknięcia kafelka palcem na telefonie, przeglądarek Firefox i Edge, podróży tak dalekiej, że numery kafelków są dwucyfrowe, i okna dużej mapy. Usterkę tam zobaczyłby gracz. Próba teraz to sesja z przeglądarką i runda przeglądu; cofnięcie nic. Zadanie zostawia je niesprawdzone, aż ktoś zagra. Przepuszczenie to przyjąć; cofnięcie to późniejsza poprawka. Rekomenduję przepuścić, bo testy trzymają słowa plakietki i rozmiar karty. Słaby punkt: testy nie widzą prawdziwego ekranu. Zrobić w tej prośbie, założyć zadanie czy przepuścić?
   Kroki sprawdzenia ręcznie:
   1. Wyrusz w podróż i ustaw wędrówkę w dowolnym kierunku; plakietka powinna pisać samo „Wędruj”.
   2. Gdy postać idzie dalej od obozu, zmień regułę; plakietka powinna trzymać kierunek trwającego kroku.
   3. Na komputerze w Firefoksie albo Edge wskaż kilka kafelków; tabela pod rysunkiem nie powinna się ruszać.
3. Przegląd całości przeczytał w całości 25 wybranych decyzji, a większość pozostałych tylko po pytaniu; koniec tej listy pytań został mu ucięty. Ukryta tam decyzja mogłaby zostać złamana niezauważenie. Doczytanie to krótka sesja agenta; cofnięcie nic. Zadanie to późniejsza sesja. Przepuszczenie to przyjąć małe ryzyko; cofnięcie to korekta. Rekomenduję przepuścić, bo drugi agent porównał zapisy z kodem i nie znalazł nic do poprawy. Słaby punkt: szukał po słowach i mógł przeoczyć zasadę sformułowaną inaczej. Zrobić w tej prośbie, założyć zadanie czy przepuścić?

### Przyjmujesz scalając

Scalenie przyjmuje te punkty; jeśli któryś nie pasuje, powiedz który.

4. W podróży karta trzyma cztery wiersze, bo daleki kafelek z ujemnymi dwucyfrowymi numerami potrzebuje czterech. Blisko obozu zostaje pod krótkim opisem około 63 px pustego, trochę więcej niż liczyło zadanie. Liczenie po kafelkach już poznanych kazałoby karcie rosnąć w drodze, więc go nie wybrano.
5. Zasada, że karta trzyma miejsce, stoi w przewodniku wyglądu gry, a nie jako nowa decyzja, bo zadanie mówiło, że nowej decyzji nie potrzeba.
6. Zapis jednej wcześniejszej decyzji o tym, czego uczą podróże, mówi teraz, że nie wiadomo, jaką inną drogę rozważano, zamiast drogi, której nikt nie rozważał.
7. Trzy testy nazywają teraz decyzję, którą trzymają: przerwanie przez atak w podróży, rekord stwora pamiętany przez przeglądarkę i wejście na obóz kończące podróż. Ostatni dostał też nową nazwę i sprawdza jedną rzecz więcej.

## Koszt

Około 35 minut pracy; 45 milionów tokenów, z czego 43 miliony z pamięci podręcznej (Sonnet 41 milionów, Opus 4 miliony); jedna runda przeglądu z jedną poprawką. Tabela etapów jest w zapisie cyklu. Stoją jeszcze katalogi wcześniejszych zadań, bo skrypt nie umiał ocenić, czy są zbędne; nic tu na nie nie czeka i można je usunąć ręcznie.

## Jak scalić

Scal commitem scalającym, który zachowuje commity; tylko wtedy przetrwa odnośnik do zapisu cyklu.

</details>

## Technical changes

- Journey rules each in one place (commit 9565110af): distance and farthest distance in `journey-tiles.ts`, whether a journey goes on in `loop-state.ts`, what the journeys add in `journey-opening.ts`, the start-of-run test in the new `run-started.ts`, the minute of the clock in `screen-address.ts` (only an export added at that trust boundary); comments and two tests.
- The badge and the card (7ff2029bc, a3460d1ee, 147d4ca2a): `scene-picture.ts`, `map-card.tsx`, `tile-list.ts`, `run-screen.css`, a new browser test `tests/browser/map-card-room.test.mjs`.
- Records and the play instruction (348001b10, 31722419c, e5fa732af).
- The fix of the four Minor findings of the review (7dd5eacf3, 6ff583d88, 0f7e23166): one import line, the direction words built once, a line in the styleguide, a rewrapped paragraph.

## Checks

- The final gate is the CI run on the request's last head; its result is added here after the run ends.
- Game unchanged: sweep of all 78 reference programs, seeds 1-500, before (99facb883) and after (147d4ca2a); every run exit 0, `cmp` of the result files identical. Later commits change no simulation code. The sweep plays no journey.
- Focused tests of the three parts, of the review (446 tests, browser test of the card, size rule, lint, format, build) and of the fix (181 tests): passed. StrykerJS on the changed rules: 45 killed, 4 survived with no effect on a result, 13 not covered and checked by breaks by hand.
- Own-work checks: each part broke its own requirement on purpose and saw the matching test fail.
- Screens: badge on computer and phone, card height over every tile on a map and a journey, seen in the running game; screenshots above. Phone layout of the card read from the page, with no pixel comparison.
- Review of the whole change: PASS, no blocking finding, four Minor, all fixed; the review of the fix: PASS.
- Return step: nothing to correct.
- Directories of earlier tasks kept: `balans-projektu-6` (`task/balans-projektu-6`, not merged into main), `testy-karty-i-python` (`task/testy-karty-i-python`, uncommitted changes), `base` (detached, a base copy named for no task).
- Form, private path, image, remarks and unread-material checks: added here with the record.

## Foundation entries

- D-1476, `row 1`: the outline of the arrow to the camp takes the colour of the role `tile-hidden` for contrast, and there it does not mean a place not yet known. Relation "narrows D-41".
- D-128, `the cycle's`: for an action or a condition that no event reveals and the journeys teach, what other way was weighed is unknown (only *Rejected* changed).
- Tests holding a decision sentence, with their `decision:` line added: D-142 (`tests/sim/journey-attacks.test.mjs`), D-532 (`tests/view/maps-record.test.mjs`), D-1530 (`tests/sim/journey-run.test.mjs`, test renamed and one assertion added). The *Verification* of D-1530 loses its unchecked part.

## Minor findings

none

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** one independent task, the repairs from the review of the journey code; base 99facb883.
- **Process pin:** 05c7b2724.
- **Spec:** none; no open design choice.
- **Route:** three slices with disjoint files made at the same time, divided by the orchestrator, as the requester asked.
- **Plan:** none.
- **Choices:** in the record's table of questions.
- **Blocking findings left:** none.
- **Record:** added after this commit.
