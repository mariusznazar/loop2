**State: ready** — the change is made, reviewed and joined with the current main branch; the day's advisor answered both open items with let through, which you have not confirmed.

## What you will see

On a journey the scene now shows the land the character stands in: Las at a clear noon, Pustkowie at a cloudy noon, Martwa strefa in the heat of noon. At a border between two lands one picture passes into the other over a second and a half, the same at both paces. Only the background, the light and the weather change; the character, the campfire and the things by it stay sharp.

At a discovery or a death on the first tile of a new land the passage finishes during the stop, and "Pauza" holds it half way. After a load, after coming back to the screen and with reduced motion the new land stands at once. The pictures of all three lands load at the start of a journey, so nothing is fetched at a border.

Computer: Las, the passage from Las into Pustkowie, Pustkowie, the passage from Pustkowie into Martwa strefa, Martwa strefa.

![Las on a computer](https://github.com/mariusznazar/screenshots/blob/0de2424a61e7df0c849ecc2fd0c7e3b311d97d92/loop2/krajobrazy-krain/komputer-las.png?raw=true)
![Passage from Las into Pustkowie on a computer](https://github.com/mariusznazar/screenshots/blob/0de2424a61e7df0c849ecc2fd0c7e3b311d97d92/loop2/krajobrazy-krain/komputer-przejscie-las-pustkowie.png?raw=true)
![Pustkowie on a computer](https://github.com/mariusznazar/screenshots/blob/0de2424a61e7df0c849ecc2fd0c7e3b311d97d92/loop2/krajobrazy-krain/komputer-pustkowie.png?raw=true)
![Passage from Pustkowie into Martwa strefa on a computer](https://github.com/mariusznazar/screenshots/blob/0de2424a61e7df0c849ecc2fd0c7e3b311d97d92/loop2/krajobrazy-krain/komputer-przejscie-pustkowie-martwa-strefa.png?raw=true)
![Martwa strefa on a computer](https://github.com/mariusznazar/screenshots/blob/0de2424a61e7df0c849ecc2fd0c7e3b311d97d92/loop2/krajobrazy-krain/komputer-martwa-strefa.png?raw=true)

Phone, 360 by 740: the same five.

![Las on a phone](https://github.com/mariusznazar/screenshots/blob/0de2424a61e7df0c849ecc2fd0c7e3b311d97d92/loop2/krajobrazy-krain/telefon-las.png?raw=true)
![Passage from Las into Pustkowie on a phone](https://github.com/mariusznazar/screenshots/blob/0de2424a61e7df0c849ecc2fd0c7e3b311d97d92/loop2/krajobrazy-krain/telefon-przejscie-las-pustkowie.png?raw=true)
![Pustkowie on a phone](https://github.com/mariusznazar/screenshots/blob/0de2424a61e7df0c849ecc2fd0c7e3b311d97d92/loop2/krajobrazy-krain/telefon-pustkowie.png?raw=true)
![Passage from Pustkowie into Martwa strefa on a phone](https://github.com/mariusznazar/screenshots/blob/0de2424a61e7df0c849ecc2fd0c7e3b311d97d92/loop2/krajobrazy-krain/telefon-przejscie-pustkowie-martwa-strefa.png?raw=true)
![Martwa strefa on a phone](https://github.com/mariusznazar/screenshots/blob/0de2424a61e7df0c849ecc2fd0c7e3b311d97d92/loop2/krajobrazy-krain/telefon-martwa-strefa.png?raw=true)

All three borders were walked in both directions on the computer and in a phone-sized window, and every frame was measured: no jump, empty frame or flash. At the double pace over ten borders the longest frame during a passage took 42 ms.

### Underneath

During a passage the scene draws the whole picture of both lands and lays one over the other. The scene of an ordinary map looks as before, compared pixel for pixel on four maps.

## For you to decide

### Needed from you

none

### Fix or let through

1. Some cases were not tried in a browser on the phone layout: "Pauza" half way, discovery, death, "Restart", leaving and coming back, reduced motion. A browser tab in the background, a scene scrolled out of view and turning back during a passage are held by tests only, and no real phone was used. If one of them is wrong, the player sees a jump or a stuck picture at a border. Checking them now costs one more browser session and a review if something needs a fix; undoing it, nothing. A task for later costs a later session; undoing it, nothing. Letting it through costs nothing now; undoing it, a later correction. I recommend letting it through, since the same code runs on both layouts and the computer walk passed. Its weak point: a real phone has a weaker graphics card, which no check here imitated. Do it in this request, make a task of it, or let it through? (Checks, 3)
   The steps of the check by hand, whose result you write down as a remark:
   1. On your phone, send the character on a journey and watch until the picture changes to another land.
   2. Press "Pauza" while two lands show through each other, wait, then press "Wznów"; the picture should go on from where it stood.
   3. Switch to another app during a journey and come back; the land of the character should stand at once.

2. The first picture of a journey takes longer, because all three lands are drawn once so that the first border does not stutter: about 30 to 70 ms more on this computer and about a quarter of a second more with the processor slowed four times. It happens at the start or load of a journey, while the still picture is shown. On a weak phone the still picture may stand noticeably longer. Drawing the other lands one per later frame costs one round of work and review; undoing it, nothing. A task for later waits for a complaint from a real phone; undoing it, nothing. Letting it through costs nothing; undoing it, that same round later. I recommend letting it through until a real phone shows it. Its weak point: the graphics card was not slowed in the measurement, so the phone figure is unknown. Do it in this request, make a task of it, or let it through? (Course of the cycle, Choices)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

3. Las on a journey uses the map named Las at noon, as the task names it, although by the order of the game's data the first map of that land is Skraj lasu in the morning. The other reading would have shown a morning forest.
4. The passage starts and ends gently, like the camera's move, and the effect of a discovery or death lasts at least as long as the passage, so a shorter effect stands on its last image a little longer.
5. A new recorded decision says that at a discovery or death the passage finishes during the stop, "Wznów" lets it run on and "Pauza" holds it half way. It stands apart because the older decision about the stopped scene is full; where the two disagree, the new one wins. This rests on the answer to your task's third question, given by the day's advisor and not confirmed by you. (Foundation entries)
6. The recorded decision about the journey's landscape carries a pair of examples the cycle added: both lands seen through each other with a sharp character is right; a fading character, an empty sky between lands or a faster passage at the double pace is wrong. (Foundation entries)
7. Tests that hold recorded decisions gained lines and assertions for the new rules, and one older test that expected the instant change at a border was replaced. (Foundation entries)

## Cost

About 1 h 28 min of working time, more than half of it waiting for tools. About 42 million tokens, 40 million of them read from cache; the author, the reviewers and the probe ran on Claude Opus 5.6 and the orchestrator on Claude Sonnet 5.6. One review round of fixes, one review of the foundation step and one of the merge, all reviews passing at the end. Table of stages: see the record link under *Course of the cycle*. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them and you may remove them by hand.

## How to merge

Merge with a merge commit, which keeps the commits; the link to the record survives only then. The other change to the same scene files is already on the main branch and is joined into this one.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana jest zrobiona, przejrzana i połączona z aktualną gałęzią główną; doradca dnia odpowiedział na oba otwarte punkty „przepuścić”, czego nie potwierdziłeś.

## Co zobaczysz

W podróży scena pokazuje krainę, w której stoi postać: Las w bezchmurne południe, Pustkowie w pochmurne południe, Martwą strefę w upalne południe. Na granicy krain jeden obraz przenika w drugi przez półtorej sekundy, w obu tempach tak samo. Zmieniają się tylko tło, światło i pogoda; postać, ognisko i rzeczy przy niej są cały czas wyraźne.

Przy odkryciu albo śmierci na pierwszym kafelku nowej krainy przejście kończy się w czasie postoju, a „Pauza” zatrzymuje je w pół drogi. Po wczytaniu, po powrocie na ekran i przy ograniczeniu ruchu nowa kraina stoi od razu. Obrazki wszystkich trzech krain ładują się na początku podróży, więc na granicy nic się nie doczytuje.

Zrzuty z komputera i telefonu (każda kraina i dwa przejścia) są wyżej, w części angielskiej.

Wszystkie trzy granice przeszedłem w obie strony na komputerze i w oknie wielkości telefonu, z pomiarem każdej klatki: nie ma skoku, pustej klatki ani błysku. W tempie 2× przez dziesięć granic najdłuższa klatka w przejściu trwała 42 ms.

### Pod spodem

W czasie przejścia scena rysuje cały obraz obu krain i nakłada jeden na drugi. Scena zwykłej mapy wygląda jak przed zmianą, co sprawdzono piksel po pikselu na czterech mapach.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. Części przypadków nie obejrzano w układzie telefonu: „Pauza” w pół drogi, odkrycie, śmierć, „Restart”, wyjście i powrót, ograniczenie ruchu. Karta w tle, scena przewinięta poza okno i zawrócenie w trakcie przejścia są sprawdzone tylko testami, a prawdziwego telefonu nikt nie użył. Gdyby coś z tego było źle, gracz zobaczy na granicy skok albo stojący obraz. Sprawdzenie teraz kosztuje jeszcze jedną sesję w przeglądarce i przegląd, gdyby coś trzeba było poprawić; cofnięcie: nic. Zadanie na później kosztuje późniejszą sesję; cofnięcie: nic. Przepuszczenie dziś nic nie kosztuje; cofnięcie: późniejsza poprawka. Polecam przepuścić, bo w obu układach działa ten sam kod, a przejście na komputerze wyszło dobrze. Słaby punkt: prawdziwy telefon ma słabszą kartę graficzną, czego żadne sprawdzenie nie udawało. Sprawdzić w tym PR-ze, zrobić z tego zadanie czy przepuścić?
   Kroki do sprawdzenia ręcznie, wynik wpisz jako uwagę:
   1. Na telefonie wyślij postać w podróż i patrz, aż obraz zmieni się na inną krainę.
   2. Gdy widać obie krainy naraz, kliknij „Pauza”, odczekaj i kliknij „Wznów”; obraz powinien iść dalej od tego miejsca.
   3. W czasie podróży przełącz się na inną aplikację i wróć; kraina postaci powinna stać od razu.

2. Pierwszy obraz podróży rysuje się dłużej, bo wszystkie trzy krainy rysują się raz, żeby pierwsza granica się nie zacięła: na tym komputerze o około 30–70 ms, a z procesorem spowolnionym czterokrotnie o około ćwierć sekundy. Dzieje się to na początku albo po wczytaniu podróży, gdy w miejscu sceny stoi nieruchomy obrazek. Na słabym telefonie obrazek może stać zauważalnie dłużej. Rysowanie pozostałych krain po jednej w kolejnych klatkach to jedna runda pracy z przeglądem; cofnięcie: nic. Zadanie na później czeka na skargę z prawdziwego telefonu; cofnięcie: nic. Przepuszczenie nic nie kosztuje; cofnięcie: ta sama runda później. Polecam przepuścić, dopóki prawdziwy telefon tego nie pokaże. Słaby punkt: w pomiarze nie spowolniono karty graficznej, więc liczba dla telefonu jest nieznana. Poprawić w tym PR-ze, zrobić z tego zadanie czy przepuścić?

### Przyjmujesz scaleniem

Scalenie przyjmuje te punkty; jeśli któryś nie pasuje, powiedz który.

3. Las w podróży bierze mapę „Las” w południe, jak nazywa ją zadanie, choć według kolejności w danych gry pierwszą mapą tej krainy jest Skraj lasu, rankiem. Drugie odczytanie pokazałoby poranny las.
4. Przejście zaczyna i kończy się łagodnie, jak ruch kamery, a efekt odkrycia albo śmierci trwa co najmniej tyle, co przejście, więc krótszy efekt trochę dłużej stoi na ostatnim obrazie.
5. Nowa zapisana decyzja mówi, że przy odkryciu albo śmierci przejście kończy się w czasie postoju, „Wznów” puszcza je dalej, a „Pauza” zatrzymuje w pół drogi. Stoi osobno, bo starsza decyzja o zatrzymanej scenie jest pełna; gdzie się różnią, wygrywa nowa. Opiera się na odpowiedzi na trzecie pytanie z opisu zadania, danej przez doradcę dnia i niepotwierdzonej przez Ciebie.
6. Zapisana decyzja o krajobrazie podróży ma dopisaną parę przykładów: obie krainy widoczne przez siebie przy wyraźnej postaci to dobrze; blednąca postać, pusta kartka nieba między krainami albo szybsze przejście w tempie 2× to źle.
7. Testy pilnujące zapisanych decyzji dostały nowe wiersze i sprawdzenia dla nowych reguł, a jeden starszy test, który oczekiwał zmiany od razu na granicy, został zastąpiony.

## Koszt

Około 1 godz. 28 min pracy, z tego ponad połowa to czekanie na narzędzia. Około 42 milionów tokenów, 40 milionów z pamięci podręcznej; autor, recenzenci i próba modelu pracowali na Claude Opus 5.6, a prowadzący na Claude Sonnet 5.6. Jedna runda poprawek, przegląd ostatniego kroku i przegląd połączenia z gałęzią główną; na końcu wszystkie przeglądy przeszły. Katalogi wcześniejszych zadań nadal stoją, bo skrypt nie mógł stwierdzić, że nie są potrzebne; nic tu na nie nie czeka.

## Jak scalić

Scal commitem scalającym, który zachowuje commity; tylko wtedy link do zapisu przebiegu przetrwa. Druga zmiana w tych samych plikach sceny jest już na gałęzi głównej i została tu dołączona.

</details>

## Technical changes

- The scene of a journey holds one stage scene per land and composes two of them during a passage (`src/browser/view/stage.ts`, `scene-passage.ts`, `scene-readings.ts`, `scene-host.ts`, `stage-finish.ts`); the timing of the camera's move is shared with it (`scene-going.ts`).
- Each land names the map it is shown as (`shownAs` in `src/browser/sim/data/lands.ts`), read by the scene and the strip of the journey (`map-landscape.ts`, `journey-strip.tsx`).
- Foundation, guidelines and the `loop2-play` skill (both copies).
- Merge of the main branch (`8351689ce`): two conflicts, both sides kept; a test added for a fight put by hand into the middle of a passage, which no player can reach today. After it one passage was looked at in the browser on the computer and at 360 × 740.
- Fix after the review: test lines and assertions, two comments, the second copy of the skill. Return step: one stronger test and one file header.

## Checks

1. Final gate: the CI run on the last head of this request; its result is added below when it ends. The run on the head before the merge of the main branch passed (run 53120468439). The review of the merge passed with no finding; the author ran 1252 tests of the files concerned without the shared queue and the memory check they were asked to use.
2. Before the request opened, the CI workflow ran on the branch twice: on the first head two checks failed (the two copies of the `loop2-play` skill differed; a token-value invariant read the word "canvas" in a shader comment as a colour) and both were fixed; on `f6bab8b31` it passed (run 53119055592). Neither run is the final gate. Neither the whole test set nor the full gate was run on the machine where the change was made.
3. Walk in the running game: computer and 360 × 740, all three borders both ways, frame by frame; "Pauza", discovery, death, "Restart", leaving and returning, reduced motion and blocked pictures on the computer (blocked pictures on both). Not walked on the phone: the six cases of item 1. Held by tests only: background tab, scrolled-out scene, turning back mid-passage. Not checked at all: a lost graphics context during a passage. In one crossing the dashed frame round the scene shifted by two pixels after the passage; the canvas was identical and the cause was not looked for.
4. Own-work checks: the author broke the built code in 12, 5 and other places and the tests caught all but two, one with no visible effect (the forgotten passage) and one scrolled-out case that got a test. No screenshot is compared with a saved one.
5. Form check `request_check.py` exit 0; private-path check on this description exit 0 and on the record copy exit 0 (1 run); image check on the copy exit 0 (1 run); remarks check on the original `--apply` exit 0 and on the copy exit 0; unread-material check on the original exit 0.
6. Directories of earlier tasks kept: kolejne-mapy-kucharza (`task/kolejne-mapy-kucharza`, no merge git can see), wt-10 (`task/kolejne-mapy-kucharza-s10`, commits not on origin), wt-15 (`task/kolejne-mapy-kucharza-s15`, no merge git can see), testy-karty-i-python (`task/testy-karty-i-python`, uncommitted changes), base (detached, goes with its directory).

## Foundation entries

- D-1490 (the cycle's): a journey shows the land the character stands in, and at a border one picture passes into the next over 1.5 s while the character stays sharp. Added pair:
  - complies: half way over a border the trees of both lands seen through each other, and the character before them as sharp as before the step
  - violates: a character that fades with the forest; the empty sky of the page seen between two lands; a passage at 2× twice as fast as at 1×
- D-1491 (the cycle's, row 2, narrows D-322): at a discovery and a death the passage ends during the stop; "Wznów" lets it run on, "Pauza" holds it midway. It prevails over D-322 by the answer to question 3 of the task: "Kończy się podczas postoju, razem z efektem tej chwili. Przyjęty koszt: przez chwilę coś się rusza, choć czas stoi; dziś wolno tak tylko kamerze, która wraca z walki."
- D-532 (row 3): the scene remembers outside the game state from which land its picture passes and how far.
- D-551 (row 4): on a journey the still picture changes at once at a border.
- D-552 (row 4): the scene of a journey loads the pictures of every land at the start.
- D-622 (row 5): a land takes the layout, hour and weather of the first map of its own kind of place.
- Tests holding sentences of decisions by a `decision:` line, added or changed: `tests/sim/land-bounds.test.mjs` (D-622), `tests/view/journey-scene.test.mjs` (D-1490), `tests/view/journey-scene-host.test.mjs` (D-532, D-552, D-1490, D-1491). The test "a step into another land loads its landscape at once and draws the scene in it" was replaced, as the task contradicts it.

## Minor findings

1. The *Verification* of D-532 lists what nothing checks but leaves out the number of a creature's record, which only tests of D-440 and D-441 hold: "One `decision: D-532` line at one of those tests would close it." (review of the fix; `foundations/decisions.md`)
2. The corrected header comment of `src/browser/view/scene-readings.ts:2-6` was not reflowed. (review of the return step)

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** the plan item `krajobrazy-krain` of project plan 7, frozen in the record; base `62b15e56e`.
- **Process pin:** `05c7b2724b8d246d007518ad38d3e955c977fef8`.
- **Spec:** none; the task and its settlements left no open design choice.
- **Route:** one author on the strongest class, no plan.
- **Plan:** none.
- **Choices:** 4 other choices (the map a land is shown as; both lands drawn twice during a passage; all lands drawn with the first picture; the effect of a stop lasting at least as long as the passage), in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** [the record of the cycle](https://github.com/mariusznazar/loop2/tree/b941de4aaa5be2461d7e84577cf2f4e72e1cb5b7/docs/task-cycles/krajobrazy-krain); the table of stages is its `stages.md`.
