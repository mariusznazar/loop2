**State: ready** — the change is made and reviewed; three items below under *Fix or let through* wait for your answer.

## What you will see

Characters who are not on a map now work at the camp, by a camp program of their own:

- They eat from the chest, light the shared campfire and feed it, make things, and gain practice at once. The fire burns 12 times longer than on a map, and one lighting gives 8 hours.
- The camp takes no thing below the number you set in the new field „Zostaw co najmniej” in the details of a thing of the chest.
- Time at the camp passes with no loop running and with the game closed. A minute there is a real minute. A long absence is computed under the notice „Przeliczam zdarzenia”.
- The card of a character says what it does there, or why its work stopped. No character dies at the camp, and no action under way is broken off.
- The report after an absence has one line for each character who worked there.
- A character goes to a map fed and healthy, and comes back with the satiety and nature energy it ended the run with. Older saved games start every character full and the fire out.

The card of a character (Siedziba, phone layout, four states of work):

![Four characters at the camp: making, standing, hungry](https://github.com/mariusznazar/screenshots/blob/05cd114ddf2f96089ae2ea90b7a9b1bdeb10a017/loop2/praca-w-obozie/camp-lines-headquarters-360.png?raw=true)

The report after an absence, a loop line with the camp line under it (phone), and camp lines alone where the work stood (computer):

![A loop line with the line of the camp under it](https://github.com/mariusznazar/screenshots/blob/2589ed7ee75059207c94e1dcedef7cfbd260f79b/loop2/praca-w-obozie/camp-report-under-loop-phone.png?raw=true)

![Lines of the camp alone, the work stood the whole time](https://github.com/mariusznazar/screenshots/blob/2589ed7ee75059207c94e1dcedef7cfbd260f79b/loop2/praca-w-obozie/camp-report-stood-desktop.png?raw=true)

The new field „Zostaw co najmniej” (computer with a wrong entry, then phone):

![The field with a wrong entry](https://github.com/mariusznazar/screenshots/blob/863c4f2a97c29d717277ebd1730611701fb847c1/loop2/praca-w-obozie/slice15-leave-desktop.png?raw=true)

![The field in the phone layout](https://github.com/mariusznazar/screenshots/blob/863c4f2a97c29d717277ebd1730611701fb847c1/loop2/praca-w-obozie/slice15-leave-phone.png?raw=true)

The screenshots were taken before the furnace change of the main branch was merged in; that merge changed no screen of the camp.

**How long it takes to compute 30 days with 12 characters** (the limit is 5 seconds; measured without a browser on a quiet computer, after the merge):

| Case | Seconds |
|---|---|
| All 12 at the camp and working (the script keeps the supplies up; a real chest of 60 pieces does not last 30 days) | 1.7–2.2 |
| All 12 at the camp with a real chest, so almost all the time standing | 0.2 |
| All 12 in loops on „Skraj lasu” | 2.5–3.0 |
| Six in loops and six at the camp | 1.4–1.7 |

A made-up load that no real chest can feed (every character feeding the fire each minute) takes 6.9 seconds. In a browser slowed four times, 12 loops over 30 days kept the notice on screen for 28 seconds; the page stayed responsive.

The shortcut that lets a standing character be skipped is held by a test that compares it, on several chance seeds and mixed teams, with computing every minute: the chest, the fire, the characters, the practice and the report come out the same. A lighting that fails for want of sticks, a flint or nature energy is held by a test to spend nothing.

### Underneath

The camp is computed minute by minute in the same pass as the loops, a standing character choosing again only after something it looks at changed. The saved game is version 37.

## For you to decide

### Needed from you

none

### Fix or let through

1. The project's usual tool that plants small faults in the code to see whether the tests notice them was not run over this change as the product runs it. A reviewer ran its own stand-in over parts of the change; an early try ran the computer out of memory, so it was limited and repeated. If a test is weak somewhere it did not look, a later change could break the camp without any test turning red. Running it now costs a few hours of the computer and a review of whatever it finds; undoing it, nothing. Making a task of it costs a later session; undoing it, nothing. Letting it through costs nothing today; undoing it, the same run later. I recommend letting it through, since the parts that read a saved game and compute the passing of time were covered by the stand-in. Its weak point: the screens and several parts of the simulation were not covered. Run it in this request, make a task of it, or let it through? (Checks, 3)

2. Some cases were never seen in a running game: the card of a character right after a loop brought it back, and right after a finished trip to a map; a real phone; Firefox and Edge; a screen reader. If one is wrong, the player sees it first. Checking them in this request costs a session and a review of any correction; undoing it, nothing. Making a task costs a later session; undoing it, nothing. Letting it through accepts that risk; undoing it, a later correction. I recommend that you check the first two by hand, since they are quick. Its weak point: the card shows no hunger numbers, so a wrong value would not show there. Check in this request, make a task of it, or let it through?
   The steps of the check by hand, whose result you write down as a remark:
   1. Start the game with `npm run local`, create a character and give it a camp program that eats berries, with berries in the chest.
   2. Send it on a map, finish the run, press „Zakończ” and open the headquarters; the card should say „W obozie” and then its work.
   3. Put it into a loop, wait until one run ends, press „Zatrzymaj”; the card should again say „W obozie” and then its work.

   (Checks, 4)

3. The review of the whole change read 13 of the 520 decisions its selection listed in full, and did not read the headings of the oldest ones. A conflict with an old decision it did not open could reach you unnoticed. Having a fresh reviewer read the rest costs about an hour and a half of the strongest model; undoing it, nothing. Making a task costs a later session; undoing it, nothing. Letting it through costs nothing today; undoing it, a correction if a conflict shows up. I recommend letting it through, since the decisions touching the change were read by the agents of the slices and by the return step. Its weak point: they chose what to read by the same selection. Read the rest in this request, make a task of it, or let it through?

4. One check of a reviewer, the planted-fault run over the part that computes the passing of time, took 23 minutes; no open task speeds it up. It was the reviewer's stand-in script, not a check of the project. Make a task of it? (Checks, 5)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

5. Choices the task did not settle. „Zasil” starts only at a burning fire, so a stick cannot light it for free. A reason of a stop appears only where a rule of the program held and was refused; a hungry character with no matching rule shows „W obozie”. The wording of the reasons and of the current action is the cycle's. „Przeliczam zdarzenia” shows only after loading the game, not after the computer slept. A wrong number in the new field gets „Wpisz liczbę całkowitą od 0 do 60.”. A thing being made is named in the plural.
6. Where the card cannot give a reason. An action that ended with nothing while another started at once is named in the report alone. A camp program whose only rule names the sword, which needs a furnace, shows just „W obozie”; the game never writes such a program.
7. Answers given for you by the day's advisor, which you have not confirmed: the measurement covers both a topped-up and a real chest; when several characters light the dead fire in one minute, the ones who lose spend nothing and nothing is reported; a lighting rule while the fire burns passes to the next rule with no stop.
8. A value above its limit in a saved game is read as full and not refused.
9. Changed decision about pauses: it said that the other characters' loops go on while your map run is paused or finished; it now says that the loops and the work at the camp go on.
10. Entries of the project's records the cycle wrote beyond what you saw in the task: with what satiety a character comes back to the camp; what a reset does to the camp (the campfire burns on unless everything is reset); no act and no half-computed result is shown while the game computes an absence; a game saved during that computing keeps its old save time; the camp saves every 5 minutes; the field „Zostaw co najmniej” holds one number for each kind of thing; no sentence stands any more above the camp program's editor; the loop clock counts the camp's minutes; a lighting burns 8 hours (an earlier wording read as 12 hours); the report's camp line became an entry of its own because the older one was full; a piece made at the camp draws its numbers from the camp's own chance; and at the camp some older rules give way (a character with no program eats by itself, nothing is discovered, the flint comes from the chest, every character may feed the fire).
11. Two rules that tests check were widened and their tests with them: the chance of the simulation now has a second source for the camp, and the campfire too must be the same after computing an absence as after playing through it. The tests of the save version and of reading older saves gained the new version.

## Cost

About 9 hours of work, at least 6 hours 40 minutes of it waiting for tools, and 242 million tokens, 230 million of them read from a cache (Sonnet 144 million, Opus 77 million, Haiku 21 million), up to the opening of this request. Reviews: one of the second slice with one fix, one of the whole change with one fix, one of the final records step with one fix, one of the merge. The table of stages is in the record linked at the end.

## How to merge

Merge with a merge commit, so that the link to the record of the cycle survives.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana jest zrobiona i przejrzana; trzy pozycje poniżej w „Poprawić czy przepuścić” czekają na Twoją odpowiedź.

### Co zobaczysz

Postacie, które nie są na mapie, pracują teraz w obozie według własnego programu obozowego:

- Jedzą ze skrzynki, rozpalają wspólne ognisko i dokładają do niego, wytwarzają rzeczy i od razu dostają wprawę. Ogień pali się 12 razy dłużej niż na mapie, a jedno rozpalenie daje 8 godzin.
- Obóz nie bierze rzeczy poniżej liczby ustawionej w nowym polu „Zostaw co najmniej” w szczegółach rzeczy w skrzynce.
- Czas w obozie płynie też bez żadnej pętli i przy zamkniętej grze. Minuta trwa tam minutę rzeczywistą. Długa nieobecność liczy się pod napisem „Przeliczam zdarzenia”.
- Karta postaci mówi, co ona robi albo dlaczego praca stoi. Nikt w obozie nie ginie, a czynność w toku nie jest przerywana.
- Raport po nieobecności ma jedną linię na każdą postać, która tam pracowała.
- Na mapę postać wchodzi najedzona i zdrowa, a wraca z sytością i energią natury, z którymi skończyła wyprawę. Starsze zapisy gry zaczynają z pełnymi postaciami i zgaszonym ogniskiem.

Zrzuty karty postaci, raportu i nowego pola są wyżej, w części angielskiej. Zrobiono je przed scaleniem zmiany z piecem, która nie zmieniła żadnego ekranu obozu.

**Ile trwa doliczenie 30 dni przy 12 postaciach** (limit to 5 sekund; pomiar bez przeglądarki, na spokojnym komputerze, po scaleniu):

| Układ | Sekundy |
|---|---|
| Wszystkie 12 w obozie i pracują (skrypt dosypuje zapasy, bo prawdziwa skrzynka na 60 sztuk nie starcza na 30 dni) | 1,7–2,2 |
| Wszystkie 12 w obozie przy prawdziwej skrzynce, więc prawie cały czas stoją | 0,2 |
| Wszystkie 12 w pętlach na „Skraju lasu” | 2,5–3,0 |
| Sześć w pętlach i sześć w obozie | 1,4–1,7 |

Sztuczne obciążenie, którego żadna prawdziwa skrzynka nie wyżywi (każda postać co minutę dokłada do ognia), trwa 6,9 sekundy. W przeglądarce spowolnionej czterokrotnie 12 pętli przez 30 dni trzymało napis przez 28 sekund, a strona się nie zacinała.

Skrót, dzięki któremu stojącej postaci nie liczy się co minutę, sprawdza test porównujący go na kilku ziarnach losowości i mieszanych drużynach z liczeniem minuta po minucie: skrzynka, ogień, postacie, wprawa i raport wychodzą takie same. Nieudane rozpalanie (brak patyków, krzesiwa albo energii natury) nic nie zużywa i sprawdza to test.

#### Pod spodem

Obóz liczy się minuta po minucie razem z pętlami, a stojąca postać wybiera na nowo dopiero po zmianie czegoś, na co patrzy. Zapis gry ma wersję 37.

### Do Twojej decyzji

#### Potrzebne od Ciebie

none

#### Poprawić czy przepuścić

1. Zwykłe w projekcie narzędzie, które psuje po kawałku kod i sprawdza, czy testy to zauważą, nie przeszło po tej zmianie w normalny sposób. Recenzent puścił po częściach zmiany własny zastępczy skrypt; pierwsza próba zjadła pamięć komputera, więc ją ograniczono i powtórzono. Jeśli gdzieś, gdzie nie zaglądał, test jest słaby, późniejsza zmiana może popsuć obóz bez czerwonego testu. Uruchomienie teraz kosztuje kilka godzin komputera i przegląd tego, co znajdzie. Zadanie na później kosztuje sesję. Przepuszczenie dziś nie kosztuje nic. Polecam przepuścić, bo odczyt zapisu gry i upływ czasu były objęte zastępczym skryptem. Słaby punkt: ekrany i część symulacji nie były. Uruchomić teraz, zrobić zadanie czy przepuścić?

2. Kilku przypadków nikt nie widział w działającej grze: karta postaci tuż po powrocie z pętli i po skończonej wyprawie, prawdziwy telefon, Firefox i Edge, czytnik ekranu. Jeśli coś tam jest źle, pierwszy zobaczy to gracz. Sprawdzenie teraz kosztuje sesję i przegląd poprawek; zadanie, sesję później; przepuszczenie przyjmuje to ryzyko. Polecam, żebyś dwa pierwsze sprawdził ręcznie, bo to chwila. Słaby punkt: karta nie pokazuje liczb sytości, więc zła wartość tam nie wyjdzie. Sprawdzić w tym PR, zrobić zadanie czy przepuścić?
   Kroki ręcznego sprawdzenia, wynik wpisz jako uwagę:
   1. Uruchom grę poleceniem `npm run local`, stwórz postać i daj jej program obozowy jedzący jagody, z jagodami w skrzynce.
   2. Wyślij ją na mapę, skończ wyprawę, naciśnij „Zakończ” i otwórz siedzibę; karta powinna pokazywać „W obozie” i pracę.
   3. Puść ją w pętlę, poczekaj na koniec jednego przejścia, naciśnij „Zatrzymaj”; karta znów powinna pokazywać „W obozie” i pracę.

3. Przegląd całej zmiany przeczytał w całości 13 z 520 decyzji ze swojej listy i nie przeczytał nagłówków najstarszych. Sprzeczność ze starą, nieotwartą decyzją mogłaby przejść niezauważona. Doczytanie przez świeżego recenzenta to około półtorej godziny najmocniejszego modelu; zadanie, sesję później; przepuszczenie dziś nie kosztuje nic. Polecam przepuścić, bo decyzje dotykające zmiany czytali wykonawcy i krok porządkujący zapisy. Słaby punkt: wybierali je z tej samej listy. Doczytać teraz, zrobić zadanie czy przepuścić?

4. Jedno sprawdzenie recenzenta (psucie kodu w części liczącej upływ czasu) trwało 23 minuty i żadne otwarte zadanie go nie przyspiesza. Był to jego skrypt zastępczy, nie sprawdzenie projektu. Zrobić z tego zadanie?

#### Przyjmujesz scalając

Scalenie przyjmuje te pozycje; jeśli któraś Ci nie pasuje, powiedz która.

5. Wybory, których zadanie nie rozstrzygało. „Zasil” zaczyna się tylko przy palącym się ogniu, więc patyk nie rozpali go za darmo. Powód postoju pojawia się tylko, gdy reguła programu pasowała i została odrzucona; głodna postać bez pasującej reguły pokazuje „W obozie”. Brzmienie powodów i bieżącej czynności ustalił cykl. „Przeliczam zdarzenia” pojawia się tylko po wczytaniu gry, nie po uśpieniu komputera. Zła liczba w nowym polu daje „Wpisz liczbę całkowitą od 0 do 60.”. Wytwarzana rzecz jest nazwana w liczbie mnogiej.
6. Gdzie karta nie poda powodu. Czynność zakończoną niczym, po której od razu rusza następna, nazywa tylko raport. Program obozowy z jedyną regułą robienia miecza (wymaga pieca) pokazuje samo „W obozie”; gra takiego programu nie zapisuje.
7. Odpowiedzi udzielone za Ciebie przez doradcę dnia, których nie potwierdziłeś: pomiar obejmuje skrzynkę dosypywaną i prawdziwą; gdy kilka postaci rozpala w tej samej minucie, przegrane nic nie zużywają i nic nie jest raportowane; reguła rozpalania przy palącym się ogniu przechodzi do następnej reguły bez postoju.
8. Wartość w zapisie gry ponad limit jest czytana jako pełna, a nie odrzucana.
9. Zmieniona decyzja o pauzie (D-250): było, że przy zatrzymanej albo skończonej Twojej wyprawie idą dalej pętle innych postaci; jest, że idą dalej pętle i praca w obozie.
10. Zapisy w dokumentach projektu, które cykl dopisał ponad to, co widziałeś w zadaniu: z jaką sytością postać wraca do obozu; co robi z obozem reset (ognisko pali się dalej, chyba że resetujesz wszystko); w trakcie liczenia nieobecności gra nie pokazuje wyniku i nie przyjmuje działań; zapis gry zrobiony w trakcie liczenia zachowuje stary czas zapisu; obóz zapisuje się co 5 minut; „Zostaw co najmniej” to jedna liczba na rodzaj rzeczy; nad edytorem programu obozowego nie stoi już zdanie; zegar pętli liczy minuty obozu; rozpalenie daje 8 godzin (wcześniejszy zapis czytał się jako 12); linia obozu w raporcie ma osobny wpis, bo starszy był pełny; rzecz zrobiona w obozie losuje liczby z losowości obozu; w obozie ustępują niektóre starsze zasady (postać bez programu je sama, nic się nie odkrywa, krzesiwo jest ze skrzynki, dokładać może każda postać).
11. Poszerzono dwie reguły pilnowane testami, razem z testami: losowość symulacji ma drugie źródło dla obozu, a ognisko też musi być po doliczeniu takie jak po grze otwartej. Testy wersji zapisu i czytania starszych zapisów objęły nową wersję.

### Koszt

Około 9 godzin pracy, w tym co najmniej 6 godzin 40 minut czekania na narzędzia, i 242 miliony tokenów, z czego 230 milionów z pamięci podręcznej (Sonnet 144 mln, Opus 77 mln, Haiku 21 mln), do otwarcia tego PR. Przeglądy: drugiego plastra z jedną poprawką, całej zmiany z jedną, kroku porządkującego zapisy z jedną, scalenia. Tabela etapów jest w zapisie cyklu podlinkowanym na końcu.

### Jak scalić

Commitem scalającym (merge commit), żeby link do zapisu cyklu przetrwał.

</details>

## Technical changes

- **Saved game.** `GameState.camp` (characters, campfire, „leave at least”, report); version 37; versions 36 and older carried with every character full and the campfire out (`saved-game.ts`, `carried-save.ts`, `camp-state.ts`).
- **The camp's work.** New `camp-pick.ts`, `camp-landing.ts`, `camp-minutes.ts`, `data/camp.ts`; `loop.ts` passes the camp and the loops in one pass and with no earning loop; a standing character picks again only after a change.
- **Catch-up and saving.** A long catch-up runs in parts under a notice (`view/catching-up.tsx`, `view/clock.ts`); the open game saves changed work at the camp every 5 minutes (`view/state-store.ts`).
- **Screens.** Camp line on the cards (`view/camp-lines.ts`), in the report (`view/camp-report.ts`), the field in the chest details (`view/chest-leave.tsx`); the sentence that characters do not work at the camp yet is gone.
- **Also, asked at the start.** A test that an opened map that is no text marks the list unreadable (`carried-save.ts`, the remark of the request before).
- **Fix of the whole-change review:** the simulation no longer names an item by its identifier (it made the gate red); a carried game gives a completed run's satiety back; the page no longer scrolls under the notice; camp test helpers merged.
- **The return step** wrote the decisions D-1010 and D-1011 and merged repeated code.
- **Merge of main** (the craftsman's furnace): the task's decisions renumbered from D-993–D-1002 to D-1002–D-1011; a sword under way at the camp in a loaded save now ends in nothing.

## Checks

1. The final gate is the CI run on the last head of this request; its result follows here. No full gate ran locally, as asked.
2. On the merge commit: all 7709 tests of `tests/sim` and `tests/view` passed; typecheck, build, ESLint, Prettier on the changed code, `foundation_check.py` and `check_instructions.py` exit 0; the size and simulation-isolation tests pass. On 59 reference programs the map runs of the change before the merge equal the base's.
3. The product's mutation testing was not run on the finished change. The one Stryker run of the review of the whole change failed in its initial run on a test that the fix then mended. The reviewers' stand-in script covered parts of `saved-game.ts`, `loop.ts`, `carried-save.ts`, `camp-state.ts`, `chest-leave.ts`, `reset-scope.ts`; its first runs had no memory limit and their results were discarded. Runs of slices 5 and 7 held more than 25 mutants at once, above the limit set for this computer.
4. Walks in headless Chromium, computer and phone layouts, were made for the screens before the merge. Unchecked: the card after a loop return and after a completed run, a real phone, Firefox, Edge, a screen reader.
5. Long check: the reviewer's mutation script over `loop.ts`, lines 588–767, 23 minutes, on cc456451.
6. Own-work checks of the slices are in their reports in the record.
7. Working copies left: none. Directories of earlier tasks left standing: `piec-rzemieslnika` (branch `task/piec-rzemieslnika`, commits not on origin when checked), `testy-karty-i-python` (branch `task/testy-karty-i-python`, uncommitted changes), `base` (detached, a base copy named for no task).
8. Checks of this description and of the record's copy: listed here with the record's link.

## Foundation entries

- D-1002 (projected): a minute at the camp is a real minute.
- D-1003 (projected): work at the camp pays practice at once.
- D-1004 (projected, rows; the cycle's for its precedence over D-23 and D-60): how a character works at the camp and what stops it.
- D-1005 (projected): a character enters every map fed, warm and healthy.
- D-1006 (projected; the cycle's for its precedence over D-118, D-121 and its pair): work at the camp discovers nothing. The pair: complies — "the first flint of the game made at the camp bringing neither „Skrzesaj” nor its tree into the Understanding"; violates — "a making at the camp that reveals an action and stops game time".
- D-1007 (rows; the cycle's for its precedence over D-379, D-387): fuel burns 12 times longer, a lighting gives 8 hours.
- D-1008 (row): the camp takes with no reserve until the player sets one.
- D-1009 (the cycle's, split from D-246): the camp's line of the report.
- D-1010 (the cycle's): the satiety and nature energy a character comes back with.
- D-1011 (the cycle's): what a reset does to the camp.
- D-250 (the cycle's): the camp's work goes on through a pause and an end screen. Its pair now: complies — "a manual map run stopped at a discovery while another character's earning loop passes its game minutes and ends a map run; the screen after a death standing while a character at the camp ends a making"; violates — "earning loops standing still while a manual map run waits at a discovery; the work at the camp standing still while the screen after a completion stays".
- D-22 (projected; the cycle's for the piece made at the camp), D-240 (row and projected; the cycle's for the sentence on acts during a catch-up), D-248 (the cycle's: the save time of a save made during a catch-up), D-560 (row; the cycle's for its precedence over D-119, D-120, D-193, D-451, D-469, D-561), D-503, D-166, D-446, D-207 (the cycle's), D-242 (projected), D-447 (row).
- Invariants `simulation-randomness` and `catch-up-state` (projected), widened; their tests changed with them. Tests of `save-version` and `saved-game-reader` gained version 37; `simulation-inputs` gained cases. None weakened. Lines `decision:` were added or re-quoted in tests of the camp, and in older tests that quoted a changed sentence.
- Glossary: the loop clock (the cycle's).

## Minor findings

- Comments of removed freeze helpers stay in eleven test files of `tests/sim` and `tests/view`, standing over other code.
- Two comments of `src/browser/view/game-saver.ts` and the glossary entry *save time* do not say what a save made during a catch-up carries.
- Two comment lines of `src/browser/sim/camp-pick.ts` (near lines 153 and 210) are longer than their neighbours.

## Findings outside the task's scope

- A hand-made saved game with a satiety at the camp of 1e308 loads, turns into infinity after a minute and is refused at its next load (`saved-game.ts`, `body.ts`). Only the owner's own crafted save reaches it.

## Course of the cycle

- **Task and sources:** work at the camp, a plan item of project 6; the task document frozen at the start.
- **Process pin:** bc3ad67ededbeea53e6687c27bc387b96603abf7, unchanged.
- **Spec:** none; the task settles the behaviour, and a measurement at the start settled the form of the computation.
- **Route:** planned slices, since the change spans the simulation, the saved game and the screens.
- **Plan:** 15 slices after one agent writing the records; in the record.
- **Choices:** the questions table of the record holds the other choices.
- **Blocking findings left:** none.
- **Record:** added with the next commit.
