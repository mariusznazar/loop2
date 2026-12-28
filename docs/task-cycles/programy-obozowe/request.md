**State: ready** — the change is reviewed, and one item below waits for your answer: cases of the walk through the game that were not tried by hand.

## What you will see

On the screen Programy, once a character has discovered the first action that works at the camp, the button „Nowy program obozowy” stands right after „Nowy program”. Camp programs stand on the same list as the others, with the mark „obóz”, and are named „Obóz”, „Obóz 2” and on. A new one starts with the rule „Sytość poniżej 30 → Zjedz — Jagoda”, once you know the berry, hunger and eating. Its rules offer only eating, lighting and feeding the campfire and making things, with conditions on hunger, nature energy, the stock in the chest („Zapas w skrzynce”, up to 60), and how long the fire burns (up to 1440 minutes). A camp program has no trip plan.

On the screen Postać, the card at the top ends with two lists: „Program na mapę” and „Program w obozie”, the second starting at „bez programu”. The map program is the same one that the card „Wyślij na wyprawę” shows. The game says that characters do not work at the camp yet. An older save keeps each character's program as before.

![The screen Postać with both lists, computer](https://github.com/mariusznazar/screenshots/blob/4e522ab9f1a77d78955de2dc487f6fef1b2b19d3/loop2/programy-obozowe/postac-komputer.png?raw=true)
![The screen Postać with both lists, phone](https://github.com/mariusznazar/screenshots/blob/4e522ab9f1a77d78955de2dc487f6fef1b2b19d3/loop2/programy-obozowe/postac-telefon.png?raw=true)
![The editor of a camp program, computer](https://github.com/mariusznazar/screenshots/blob/4e522ab9f1a77d78955de2dc487f6fef1b2b19d3/loop2/programy-obozowe/program-obozowy-komputer.png?raw=true)
![The editor of a camp program, phone](https://github.com/mariusznazar/screenshots/blob/4e522ab9f1a77d78955de2dc487f6fef1b2b19d3/loop2/programy-obozowe/program-obozowy-telefon.png?raw=true)
![A rule of a camp program being written, computer](https://github.com/mariusznazar/screenshots/blob/4e522ab9f1a77d78955de2dc487f6fef1b2b19d3/loop2/programy-obozowe/edytor-komputer.png?raw=true)
![A rule of a camp program being written, phone](https://github.com/mariusznazar/screenshots/blob/4e522ab9f1a77d78955de2dc487f6fef1b2b19d3/loop2/programy-obozowe/regula-telefon.png?raw=true)

### Underneath

A program now has a kind, each character keeps two assignments, and the saved game has a new version that carries older saves over.

## For you to decide

### Needed from you

none

### Fix or let through

1. Four things were not tried by hand in the running game: „Zacznij od nowa” with camp programs, „Przywróć poprzedni zapis”, saving the edited copy as a new program or switching programs during a map run, and two browser tabs on one save. Other browsers than Chromium, a screen reader and the test server were not tried either. Tests hold the first three; if one of them is wrong anyway, a player loses an assignment or sees the wrong program. Trying them in this request costs one more agent session and, if something fails, a round of correction; making a task costs a later session; letting it through costs nothing today, and undoing it is a correction after someone notices. I recommend letting it through, since automatic tests cover the three paths that change data. Its weak point: tests draw no real screen. Try them in this request, make a task of it, or let it through?
   The check by hand, if you want to do it yourself:
   1. Open the game, make a camp program and pick it for a character on the screen Postać.
   2. Use „Zacznij od nowa” with only the field for maps ticked: both programs should stay on the list, and the character should keep both picks.
   3. Send the character on a map, change a rule of the running program and save it as a new program: the list „Program na mapę” should now show the new one.

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

2. When the furnace change merges, „Wytwórz” in a camp program must leave out things that need the furnace. Today no thing needs it and nothing in the game's data marks it, so no test will catch a miss. Whichever of the two changes merges second has to add it.
3. Entries of the game's written decisions that you did not see in the task: a program kept from a closed map run is assigned to no character; the camp condition on the stock is grouped under „Skrzynka”, and „+ reguła” stays inactive until there is something to add; sentences that spoke of „the program last used” now speak of the assigned or map program; the two lists stand at the bottom of the card, side by side on a computer and one under the other on a phone (an added pair of examples, given below); camp programs are named „Obóz”, „Obóz 2”; in an older save each character gets the program picked before, else the last used one.
4. Tests that hold sentences of those decisions were added or re-pointed. No test of an invariant was changed, and no check was weakened.
5. Loading a save now refuses a camp program holding an action or a condition the camp does not take, an exception to the rule that a well-formed save is loaded as it stands. No save the game makes today is affected. If a later change shortens the camp's lists without a new save version, affected saves are carried over instead, which ends their map run and loops. The other way was to check only the edits a player makes; it was left out to keep the code as reviewed.

## Cost

About 4 hours of working time, of which about 39 minutes without waiting for tools; about 63 million tokens (59 million read from cache), 348 thousand of them output; the strongest model did the writing and the reviews. Three review rounds found missing tests or a missing exception in a decision, and each took one fix. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them, and you may remove them by hand. The table of stages is in the record linked at the end.

## How to merge

Merge with a merge commit, which keeps the commits, so that the link to the record survives.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana przeszła recenzje; na Twoją odpowiedź czeka jedna pozycja: przypadki, których nikt nie przeklikał w grze.

## Co zobaczysz

Na ekranie Programy, gdy postać odkryła pierwszą czynność działającą w obozie, zaraz za „Nowy program” stoi przycisk „Nowy program obozowy”. Programy obozowe leżą na tej samej liście co pozostałe, ze znakiem „obóz”, i nazywają się „Obóz”, „Obóz 2” i dalej. Nowy zaczyna z regułą „Sytość poniżej 30 → Zjedz — Jagoda”, jeśli znasz jagodę, sytość i jedzenie. Reguły pozwalają tylko jeść, krzesać i zasilać ognisko oraz wytwarzać, z warunkami na sytość, energię natury, „Zapas w skrzynce” (do 60) i czas palenia ogniska (do 1440 minut). Program obozowy nie ma planu wyprawy.

Na ekranie Postać karta na górze kończy się dwiema listami: „Program na mapę” i „Program w obozie”; druga zaczyna od „bez programu”. Program na mapę to ten sam, który pokazuje karta „Wyślij na wyprawę”. Gra mówi, że postacie jeszcze nie pracują w obozie. Starszy zapis zachowuje program każdej postaci jak dotąd. Zrzuty z komputera i telefonu są wyżej.

### Pod spodem

Program ma teraz rodzaj, każda postać ma dwa przypisania, a zapis gry dostał nową wersję, która przenosi starsze zapisy.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić albo przepuścić

1. Czterech rzeczy nikt nie przeklikał w działającej grze: „Zacznij od nowa” przy programach obozowych, „Przywróć poprzedni zapis”, zapisania zmienionej kopii jako nowego programu i przełączenia programu w trakcie przejścia oraz dwóch kart przeglądarki na jednym zapisie. Nie sprawdzono też innych przeglądarek niż Chromium, czytnika ekranu i serwera testowego. Trzech pierwszych pilnują testy; gdyby mimo to coś było źle, gracz straci przypisanie albo zobaczy nie ten program. Przeklikanie w tym PR to jeszcze jedna sesja agenta i ewentualnie runda poprawek; osobne zadanie to późniejsza sesja; przepuszczenie nic dziś nie kosztuje, a cofnięcie to poprawka po zauważeniu błędu. Rekomenduję przepuścić, bo trzy ścieżki zmieniające dane mają testy. Słaby punkt: testy nie rysują prawdziwego ekranu. Sprawdzić w tym PR, zrobić z tego zadanie czy przepuścić?
   Sprawdzenie ręczne, jeśli chcesz sam:
   1. Załóż program obozowy i wybierz go postaci na ekranie Postać.
   2. Użyj „Zacznij od nowa” z zaznaczonym tylko polem map: oba programy zostają na liście, a postać ma oba wybory.
   3. Wyślij postać na mapę, zmień regułę w trwającym programie i zapisz go jako nowy: lista „Program na mapę” pokazuje nowy.

### Przyjmujesz scalając

Scalenie przyjmuje te pozycje; jeśli któraś nie pasuje, powiedz która.

2. Po scaleniu pieca „Wytwórz” w programie obozowym musi pomijać rzeczy wymagające pieca. Dziś żadna rzecz go nie wymaga i dane gry tego nie oznaczają, więc żaden test nie wychwyci przeoczenia. Dopisuje to ta z dwóch zmian, która scali się druga.
3. Wpisy w zapisanych decyzjach gry, których nie widziałeś w zadaniu: program zachowany z zamkniętej wyprawy nie jest przypisany nikomu; warunek o zapasie stoi w grupie „Skrzynka”, a „+ reguła” jest nieaktywna, póki nie ma czego dodać; zdania o „ostatnio użytym” mówią teraz o przypisanym albo o programie na mapę; obie listy są na dole karty, obok siebie na komputerze i jedna pod drugą na telefonie (z dodaną parą przykładów, niżej po angielsku); programy obozowe nazywają się „Obóz”, „Obóz 2”; w starszym zapisie postać dostaje program wybrany przed wysłaniem, a jeśli go nie ma, ostatnio użyty.
4. Dodano albo przepięto testy pilnujące zdań z tych decyzji. Żaden test niezmiennika się nie zmienił i żadnego sprawdzenia nie osłabiono.
5. Wczytanie zapisu odrzuca teraz program obozowy z czynnością albo warunkiem spoza listy obozowej; to wyjątek od reguły, że poprawnie zbudowany zapis wczytuje się tak, jak leży. Żadnego zapisu tworzonego dziś przez grę to nie dotyczy. Gdyby późniejsza zmiana skróciła listy obozowe bez nowej wersji zapisu, takie zapisy zostaną przeniesione jak starsze, co kończy przejście mapy i pętle. Druga droga to sprawdzać tylko zmiany robione przez gracza; nie wybrałem jej, żeby nie ruszać zrecenzowanego kodu.

## Koszt

Około 4 godzin pracy, z tego około 39 minut bez czekania na narzędzia; około 63 mln tokenów (59 mln z pamięci podręcznej), w tym 348 tys. wyjściowych; pisał i recenzował najmocniejszy model. Trzy rundy recenzji znalazły brakujące testy albo niezapisany wyjątek w decyzji i każda dostała jedną poprawkę. Katalogi wcześniejszych zadań nadal stoją, bo skrypt nie umiał stwierdzić, że są zbędne; nic tutaj na nie nie czeka i możesz je usunąć ręcznie.

## Jak scalić

Scalić przez merge commit, który zachowuje commity, żeby odnośnik do zapisu cyklu przetrwał.

</details>

## Technical changes

- Simulation: a program has a kind (map or camp); each character holds a map and a camp assignment in place of the two former fields for the picked and last used program; the camp's closed lists of actions and conditions are checked in the program check and at load; saved game version 35 with carrying of older versions (commit `e1f5b9c9`).
- View: the screens Programy and Postać, the rule pick for a camp program (`da129402`).
- Tests for gaps found by the own checks and the reviews (`5f49d350`, `6a2ed802`, `818de4c0`); the return step's corrections of the decision log (`77a273e2`); the exception to the strict load written into the decision and the saved-game guideline (`4c95b8d3`).

## Checks

- Final gate: the CI run on the last head; its result is added here once it ends. No full gate ran on the cycle's own system, as the requester ruled; the Docker tests run in CI only.
- Own-work checks: editor picks against the program check, 210 edits with a save round trip, 0 wrong; nine deliberately broken lines each failed the test written for it.
- Review of the whole change: mutation testing run by the reviewer finished; survivors are fixed.
- Walk through the running game (computer and phone, Chromium): 14 cases right, no error found; the cases not tried are in item 1.
- Screenshots: inspected, six of them above.
- The reviewer of the whole change first left nine bearing decisions partly read; it read them whole before this request, which gave the third round.
- Longer than 15 minutes: one focused test run of the reviewer, 16 minutes with 2 processes beside mutation testing, not a check of the gate and not repeated as such.
- Form check of this description: exit 0. Check of private paths on this description: exit 0.
- Directories of earlier tasks left standing: `piec-rzemieslnika` (branch `task/piec-rzemieslnika`, uncommitted changes and not merged; another session works there), `testy-karty-i-python` (branch `task/testy-karty-i-python`, uncommitted changes), `base` (detached, a base copy named for no task).

## Foundation entries

- D-991 (new, row 1): a program is of a map or of the camp; the kind is chosen when it is made, never changes, and both kinds share one list with the mark „obóz”.
- D-992 (new, rows 3 and 4; the group „Skrzynka” and the inactive „+ reguła” are the cycle's): a camp program takes five actions and five conditions, and its stock is the one of the chest, up to 60.
- D-170 (row 2): each character has a map program and a camp program, both assigned on Postać, the first also in the card „Wyślij na wyprawę”.
- D-167 (rows 5 and 6): a new camp program starts with the rule about hunger, and only the last map program must stay.
- D-164, D-165, D-171, D-180, D-182, D-243, D-384, D-402 (the cycle's): sentences about the program last used or any program speak of the assigned or map program; a camp program has no trip plan.
- D-166, D-446 (the cycle's): the sentence that the camp does nothing yet stands above the camp editor and under its list; both lists stand at the bottom of the header card. Pair of D-446 — complies: „the two select lists in two columns of equal width in the computer layout and in one column in the phone layout”; violates: „the two select lists one under the other in the computer layout, or side by side in the phone layout”.
- D-169 (the cycle's): camp programs are named „Obóz”, „Obóz 2” and on.
- D-206 (the cycle's): in an older save every program is of a map, and the picked or else last used one becomes the assigned one.
- D-546 (the cycle's): a program kept from a closed map run is assigned to no character.
- D-447: only its verification changed.
- D-992 also narrows D-213 (the load refuses a camp program outside the camp's lists) and D-547 (a map action or condition in a carried camp program is kept under its name).
- Glossary „camp program” (row 7), and „program” made to fit.
- Tests with a line naming a decision were added or changed across the simulation and view tests; no invariant test changed.

## Minor findings

- A test of the camp's action descriptions copies their words from the data and cites no source, so rewording them would fail it though nothing broke. Reviewer: „`tests/sim/camp-programs.test.mjs`, „the actions whose words speak of a map have words of their own at the camp (…)”: the three descriptions are copied from `src/browser/sim/data/camp-programs.ts` and the test cites no foundation entry”.
- Two tests that hold the notice naming a kept program do not say which decision they hold. Reviewer: „the tests that hold „the notice or the sentence above the game names it” have no line `decision:` for D-546” (`tests/view/carried-notice.test.mjs:132-134`, `tests/view/page-reset-scope.test.mjs`).

## Findings outside the task's scope

- Present before this change, seen by the author in a test environment only: opening the run screen from another screen right after a run starts reports „flushSync was called from inside a lifecycle method”. The cause was not looked for.

## Course of the cycle

- **Task and sources:** camp programs and two assignments per character; item `programy-obozowe` of the plan of project 6; the definition approved 2026-12-26.
- **Process pin:** `bc3ad67ededbeea53e6687c27bc387b96603abf7`.
- **Spec:** none; the task and its settlements leave no open design choice.
- **Route:** one author without a plan, the change being one coupled change.
- **Plan:** none.
- **Choices:** the cycle's choices are the ones above; none other.
- **Blocking findings left:** none.
- **Record:** added after the record is committed.
