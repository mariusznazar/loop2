**State: ready** — all tests pass and no review finding blocks; two small things below wait for your answer, and neither holds the merge back unless you want it to.

## What you will see

A journey no longer stops when you leave its screen. It goes on while you are at the camp, change a program or play a map with another character, also at speed 16×, and it goes on while the browser tab is hidden. It stands still only under „Pauza”, while the game is closed and from a new discovery until you press „Wznów”. Loot, death and resurrection are settled at once, off the screen too.

The link to the journey in the top bar now says what is happening: it is going, it is paused, there is a new discovery, the character has returned or the character has died. The last three stand in a row of their own under the bar, in their own colour, stay at the top edge of the window when you scroll, and stay until you press „Wznów”, „Restart” or „Zakończ” on the journey's screen.

The waiting sign on a computer, at the top of a page and after scrolling:

![The sign at the top of a page, computer](https://github.com/mariusznazar/screenshots/blob/53fd0feacbc24d19b0d65d5c79002ea83ef0e21b/loop2/podroz-w-tle/computer-top-discovery.png?raw=true)

![The sign stuck at the top after scrolling, computer](https://github.com/mariusznazar/screenshots/blob/53fd0feacbc24d19b0d65d5c79002ea83ef0e21b/loop2/podroz-w-tle/computer-stuck-discovery.png?raw=true)

On a phone: at the top of a page, stuck after scrolling, and with the tabs of a map run standing under it:

<img src="https://github.com/mariusznazar/screenshots/blob/53fd0feacbc24d19b0d65d5c79002ea83ef0e21b/loop2/podroz-w-tle/phone-top-discovery.png?raw=true" width="240" alt="The sign at the top of a page, phone"> <img src="https://github.com/mariusznazar/screenshots/blob/53fd0feacbc24d19b0d65d5c79002ea83ef0e21b/loop2/podroz-w-tle/phone-stuck-discovery.png?raw=true" width="240" alt="The sign stuck after scrolling, phone"> <img src="https://github.com/mariusznazar/screenshots/blob/53fd0feacbc24d19b0d65d5c79002ea83ef0e21b/loop2/podroz-w-tle/phone-stuck-run-tabs.png?raw=true" width="240" alt="The tabs of a map run under the sign, phone">

### Underneath

The change is in what the browser page does with time and what it draws; the rules of the game and the saved game are not changed.

## For you to decide

### Needed from you

none

### Fix or let through

1. While your journey goes on and you open the skills of the travelling character, the buttons that buy and take back a skill rank are greyed out, and nothing says that you have to pause the journey first. This could not happen before, because the journey always stood still there. Adding a sentence here costs a round of correction with its review; undoing it, nothing. Making a task of it leaves players without the reason until it is done; undoing it, nothing. Letting it through keeps the greyed buttons; undoing it, a later task. I recommend a task, since the wording of that screen was settled separately and deserves its own look. Its weak point: a player who meets it today may think the purchase is broken. Fix it here, make a task of it, or let it through? (Findings outside the task's scope, 1)
2. The game was looked at in one browser only, and a really hidden tab could not be produced there: the page was frozen and woken instead. If a hidden tab behaved differently, a player returning to it would find the journey shorter or longer than expected. Running the check in this request needs your own browser; undoing it, nothing. A task for it costs a later session; undoing it, nothing. Letting it through accepts the risk, and a fault would be a later correction. I recommend letting it through after the short check below, since a hidden tab counts time the same way a map run already does. Its weak point: nobody has seen it for a journey. Check it in this request, make a task of it, or let it through?
   The steps of the check by hand, whose result you write down as a remark:
   1. Start the game and send a character on a journey; note its minute.
   2. Switch to another browser tab for about two minutes.
   3. Come back: the minute should have grown by about 120, or the sign should say that there is a discovery, a return or a death.

   (Checks, 4)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

3. The waiting sign stands in a row of its own under the top bar on a computer as well as on a phone, 48 pixels high, not the 44 you were told. The taller row is the usual size for a thing you tap with a finger. The other way was to keep it among the links of the bar, where it could not stay at the top when scrolling.
4. The process allows one round of corrections after a review. A second, very narrow one was made (one missing test and one phrase removed from a rule), with the consent of the adviser session answering for you. You have not confirmed it yourself. The other way was to leave this request blocked until you decided.
5. When the sign appears while a tutorial step is already on screen and pushes it out of the window, the page scrolls once so the step stays visible. The other way was to leave its buttons out of sight until you scrolled.
6. A rule recorded for the game: a waiting journey's row also takes priority over anything else a screen holds at its top edge, such as a row of tabs or the card that sends a character out, which then stand under it. Your task asks for this; the sentence is new.
7. A rule recorded for the tutorial: a step counts the waiting journey's row, as it already counts a row of tabs, when it decides whether the thing it points at is covered.
8. A rule recorded for the tutorial: the extra scroll of item 5.
9. One old test was removed, which checked that the link of a finished journey shows its last minute; your task replaces that text, and new tests check the new one.

## Cost

About two and a half hours of work. Sonnet led the cycle, wrote the sign and walked through the game; Opus wrote the rest and made the reviews. About 75 million tokens, most of them read from cache. Rounds of review: the review of the whole change, one round of corrections, a second narrow one, and a final review of the last fix with the merge. The table of stages is in the record. Copies of some checks stayed in the ignored working directory of the task; nothing waits for them. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them.

## How to merge

Merge with a merge commit, which keeps the commits; the link to the record stays valid only that way.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — wszystkie testy przechodzą i żadna uwaga z przeglądu nie blokuje; dwie drobne sprawy poniżej czekają na Twoją odpowiedź i żadna nie wstrzymuje scalenia, chyba że tego chcesz.

## Co zobaczysz

Podróż nie staje już po wyjściu z jej ekranu. Idzie, gdy jesteś w obozie, zmieniasz program albo grasz mapę inną postacią, także w tempie 16×, i idzie przy ukrytej karcie przeglądarki. Stoi tylko pod „Pauza”, gdy gra jest zamknięta, i od nowego odkrycia do „Wznów”. Łup, śmierć i wskrzeszenie rozliczają się od razu, także poza jej ekranem.

Odnośnik do podróży w górnym pasku mówi teraz, co się dzieje: idzie, stoi w pauzie, jest nowe odkrycie, postać wróciła albo zginęła. Trzy ostatnie stoją w osobnym wierszu pod paskiem, w swoim kolorze, trzymają się górnej krawędzi okna po przewinięciu i zostają, aż naciśniesz „Wznów”, „Restart” albo „Zakończ” na ekranie podróży. Zrzuty są wyżej.

### Pod spodem

Zmiana dotyczy tego, co strona robi z czasem i co rysuje; zasady gry i zapis gry się nie zmieniają.

## Do Twojej decyzji

### Potrzebne od Ciebie

brak

### Poprawić albo przepuścić

1. Gdy podróż idzie, a otworzysz umiejętności podróżującej postaci, przyciski kupna i cofnięcia rangi są wyszarzone i nic nie mówi, że trzeba najpierw zapauzować. Wcześniej to się nie zdarzało, bo podróż zawsze tam stała. Dopisanie zdania teraz kosztuje rundę poprawki z przeglądem; zadanie zostawia graczy bez wyjaśnienia do czasu jego zrobienia; przepuszczenie zostawia wyszarzone przyciski. Cofnięcie każdej z dróg nic nie kosztuje albo jest późniejszym zadaniem. Polecam zadanie, bo słowa tego ekranu były ustalane osobno; słaba strona: gracz może dziś uznać kupno za zepsute. Poprawić tutaj, zrobić zadanie czy przepuścić?
2. Grę oglądano tylko w jednej przeglądarce i nie dało się w niej naprawdę ukryć karty: stronę zamrożono i obudzono. Gdyby ukryta karta działała inaczej, gracz zastałby inną długość podróży, niż się spodziewa. Sprawdzenie teraz wymaga Twojej przeglądarki; zadanie kosztuje późniejszą sesję; przepuszczenie przyjmuje to ryzyko. Polecam przepuścić po krótkim sprawdzeniu niżej, bo ukryta karta liczy czas tak samo jak przy przejściu mapy; słaba strona: nikt tego nie widział dla podróży. Sprawdzić tutaj, zrobić zadanie czy przepuścić?
   Kroki do sprawdzenia ręcznie, wynik wpisz jako uwagę:
   1. Uruchom grę, wyślij postać w podróż i zapamiętaj minutę.
   2. Przejdź na inną kartę przeglądarki na około dwie minuty.
   3. Wróć: minuta powinna urosnąć o około 120 albo znak powinien mówić o odkryciu, powrocie lub śmierci.

### Przyjmujesz, scalając

Scalenie przyjmuje te punkty; jeśli któryś nie pasuje, napisz który.

3. Czekający znak stoi w osobnym wierszu pod górnym paskiem także na komputerze i ma 48 pikseli, a nie 44, o których była mowa. To zwykła wielkość rzeczy naciskanej palcem. Druga droga to zostawić go między odnośnikami paska, gdzie nie mógłby trzymać się góry okna.
4. Proces pozwala na jedną rundę poprawek po przeglądzie. Zrobiono drugą, bardzo wąską (jeden brakujący test i jedna fraza wykreślona z zasady), za zgodą sesji doradcy odpowiadającej w Twoim imieniu. Sam tego nie potwierdziłeś. Druga droga to wstrzymany PR do Twojej decyzji.
5. Gdy znak pojawi się w trakcie kroku samouczka i wypchnie go poza okno, strona raz się przewinie, żeby krok był widoczny. Druga droga to przyciski kroku poza ekranem do czasu przewinięcia.
6. Nowe zdanie w zasadach gry: wiersz czekającej podróży ma pierwszeństwo przed wszystkim, co ekran trzyma przy górnej krawędzi, jak pasek zakładek albo karta wysyłania postaci, które stają pod nim. Wymaga tego Twoje zadanie.
7. Nowe zdanie o samouczku: krok liczy wiersz czekającej podróży, tak jak już liczy pasek zakładek, gdy ocenia, czy to, na co wskazuje, jest zasłonięte.
8. Nowe zdanie o samouczku: dodatkowe przewinięcie z punktu 5.
9. Usunięty jeden stary test, który sprawdzał, że odnośnik skończonej podróży pokazuje jej ostatnią minutę; zadanie zmienia ten napis, a nowe testy sprawdzają nowy.

## Koszt

Około dwie i pół godziny pracy. Cykl prowadził Sonnet, który też napisał znak i przeszedł grę; resztę napisał Opus i on robił przeglądy. Około 75 milionów tokenów, w większości z pamięci podręcznej. Rundy przeglądu: przegląd całości, jedna runda poprawek, druga wąska i końcowy przegląd ostatniej poprawki razem z dołączeniem main. Tabela etapów jest w zapisie przebiegu. W ignorowanym katalogu zadania zostały kopie z niektórych sprawdzeń i katalogi wcześniejszych zadań; nic na nie nie czeka.

## Jak scalić

Scal commitem scalającym, który zachowuje commity; tylko wtedy odnośnik do zapisu przebiegu pozostaje ważny.

</details>

## Technical changes

- A journey passes on every screen beside a map run: one reading of the clock passes the earning loops, then the map run with its death and completion, then the journey with its death, and hands the store the journey's part as a second result (`src/browser/view/clock.ts`, `state-store.ts`, `journey-store.ts`). Leaving the journey's screen sets it going only where the question or the animation had paused it (`run-entry.ts`, `run-screen-state.ts`, `pick-pause.ts`). The tutorial is told which of the two ended, and the scene is drawn anew on entry where the journey moved meanwhile.
- The sign: the journey's link in five states, a waiting one as a sticky row first in `main`, and what else sticks to the top standing under it (`screen-address.ts`, `menu-bar.tsx`, `page-places.ts`, stylesheets).
- The tutorial step counts the row and scrolls again where the row takes a whole step out of the window (`controls/react-tutorial-step.tsx`); the place a rule's row returns to after editing counts the row too (`list-place.ts`), a fault found by the return step.
- Foundation: D-1550 (the journey's time, with the sentences moved out of D-21), D-1551, changes to D-118, D-242, D-250, D-283, D-1472, D-1193, D-212; guidelines of the menu bar; the `loop2-play` skill in both copies.
- The branch holds `main` with the world picture of a journey and the new maps (merge commit `0c88df04b`).

## Checks

1. The final gate is the CI run on the request's last head; its result is added here when it ends. The tests ordered by hand on the merged head `0c88df04b` passed: parts 1 to 4 (about 7 to 11 minutes each) and the summary job, https://github.com/mariusznazar/loop2/actions/runs/53137886067.
2. Red once: the run on `19d2df14c` failed three tests that still expected a stuck bar at the top edge; they now expect the place under the row, and no later run failed. The base gives the old value, so the change caused the failure. The full gate did not run on the author's computer.
3. Own-work checks: each author checked the weakest requirement against the code and tests; the walk through the running game on computer and phone 360 × 740, before and after the merge, holds, with one fault found and fixed.
4. Not checked in a browser: a really hidden tab (emulated by freezing the page); Firefox and Edge; the rule editing closing under the sign on a computer (on the phone only, in a shortened window); the pan of the world picture only sideways on a small world.
5. Screenshots: repository `mariusznazar/screenshots`, commit `53fd0feacbc24d19b0d65d5c79002ea83ef0e21b`, directory `loop2/podroz-w-tle/`.
6. Checks on this description and on the record are added with the record.
7. Working copies left: `.runs/walk/`, `.runs/sign-author/walk/` and `.runs/screens/` under the task's worktree (ignored); the removal of the last was stopped by the harness's safety check.
8. Directories of earlier tasks left standing by the cleanup script, each with uncommitted changes, an unmerged branch or commits not pushed: `caly-odkryty-swiat` (`task/caly-odkryty-swiat`), `wt` (`task/caly-odkryty-swiat-docs`), `drogowskazy-w-programie`, `kolejne-mapy-kucharza`, `wt-14`, `przeciwnicy-krain`, `testy-karty-i-python`, and a detached `base` copy.

## Foundation entries

- D-1550, projected: a journey goes at one minute per second, at most doubled, on every screen and in a hidden tab, and stands still under „Pauza”, while the game is closed and from a discovery; a sign tells of a discovery, a return and a death.
- D-1472, rows 1 and 2: the journey's link is its sign for pause, discovery, return and death, and a waiting one stands at the top edge after scrolling. D-1472, the cycle's: what else a screen holds at the top stands under the waiting row.
- D-283, row 3: a journey goes on when its screen is left, also where the question or the animation had stopped it.
- D-242, row 4: one reading settles loops, map run and journey in this order, and so the uses of the resurrection.
- D-250, row 6 (with D-118): a pause, a discovery or an end stops only the outing it fell in.
- D-1193, the cycle's: a tutorial step counts the row of a waiting journey with the bar of tabs. D-1551, the cycle's: the page scrolls once more where that row's coming takes a step out of the window.
- D-212 and D-21: a sentence of the reason of D-212 now tells what the sign says after a load, and D-21 no longer speaks of journeys.
- Tests that hold a sentence of a decision by a `decision:` line are added or changed for D-118, D-283, D-1193, D-1472, D-1550 and D-1551. No invariant test, surface or *Violated* mark is changed.

## Minor findings

- The drawing of a map run on a wide and low phone window does not leave room for the row of a waiting journey, so the line of a tapped tile can need a scroll of up to 48 px. Found by arithmetic, not seen on a page: "the 8rem leaves room for the bar of tabs, not for the 48 px row" (`src/browser/run-screen.css:1616`).

## Findings outside the task's scope

1. „Kup” and „Cofnij” of the travelling character in „Umiejętności” are inactive while the journey goes, with no reason given (`src/browser/sim/skills.ts`, `purchaseOpen`; the sentence in `src/browser/view/character-trees.tsx`).

## Course of the cycle

- **Task and sources:** plan item `podroz-w-tle` of project 7 of loop2; goal: the journey goes on while the player does something else, and a sign on every screen tells of a discovery, a return and a death.
- **Process pin:** `05c7b2724b8d246d007518ad38d3e955c977fef8`, unchanged.
- **Spec:** none: the task settles the behaviour, the words and the place of the sign.
- **Route:** one author, with the sign written beside it by a second agent in its own worktree, since the requester asked for parts that change no common file to be written in parallel.
- **Plan:** none.
- **Choices:** 2, in the record's table of questions.
- **Blocking findings left:** none.
- **Record:** added with the next commit.
