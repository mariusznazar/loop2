**State: ready** — items under *Fix or let through* wait for your answers; what you only accept by merging waits for nothing.

## What you will see

- **A new version no longer wipes your game.** A saved game from version 24 up is carried over: characters, chest, discoveries, programs and trip plans. Only what the new version does not understand is lost.
- **A notice tells you what happened.** It says your things stayed, then only what is true: outings and loops ended, trees came back empty with their points, what was lost, which programs hold something that no longer works, and the name of the program made from unsaved changes of a run. It stands until you close it.
- **A program keeps what the game no longer has.** The thing stays in its place under its old name with „nie działa w tej wersji: {name}”. Its rule is passed over, the rest of the program works.
- **A damaged save of today's version is rescued** as far as it can be, instead of being thrown away whole.
- **„Zacznij od nowa” replaces „Zacznij od zera”.** A window lets you tick characters, chest, maps, discoveries, programs, or everything, and says what will go. What does not fit in the chest is named in a notice of its own until you close it.
- **„Przywróć poprzedni zapis” replaces pulling programs from the previous save.** It swaps the present game and the previous one, after a question. Every reset puts the present game away first.
- Carrying works for every player. Reset and restore are offered to accounts with the same permission as before.
- The instruction for restoring the server's backup now says that an older save is carried over, not replaced by a new game.

The window „Zacznij od nowa”, on a computer and on a phone. It is taller than a screen 720 or 740 pixels high, so you scroll to reach the buttons.

![Window on a computer](https://github.com/mariusznazar/screenshots/blob/c28377d79075fa20adc878d13748e2120647fc52/loop2/zapisy-miedzy-wersjami/window-desktop.png?raw=true)
![Window on a phone](https://github.com/mariusznazar/screenshots/blob/c28377d79075fa20adc878d13748e2120647fc52/loop2/zapisy-miedzy-wersjami/window-phone.png?raw=true)

The notice after a saved game of version 24 is carried over. The thing „hammerstone” on these two pictures does not exist: its identifier was invented for the test save.

![Notice on a computer](https://github.com/mariusznazar/screenshots/blob/c28377d79075fa20adc878d13748e2120647fc52/loop2/zapisy-miedzy-wersjami/notice-desktop.png?raw=true)
![Notice on a phone](https://github.com/mariusznazar/screenshots/blob/c28377d79075fa20adc878d13748e2120647fc52/loop2/zapisy-miedzy-wersjami/notice-phone.png?raw=true)

The notice of a loss after a reset of a part, on a computer and on a phone.

![Loss notice on a computer](https://github.com/mariusznazar/screenshots/blob/c28377d79075fa20adc878d13748e2120647fc52/loop2/zapisy-miedzy-wersjami/reset-loss.png?raw=true)
![Loss notice on a phone](https://github.com/mariusznazar/screenshots/blob/c28377d79075fa20adc878d13748e2120647fc52/loop2/zapisy-miedzy-wersjami/reset-loss-phone.png?raw=true)

### Underneath

A second, forgiving reader stands beside the strict load: it takes the parts it understands into a fresh game, and the strict load has the last word. Tests fail when a later change adds a saved field or removes a thing of the game without saying what the reader does with it.

## For you to decide

### Needed from you

none

### Fix or let through

1. **Nobody has tried the carrying on your own saved game.** The tests use documents made for them. If something of yours is carried wrongly, you meet it at your first entry after the break. An agent cannot run this check, since the game is on the server under your account. The ways: check it yourself after the deployment (some minutes; the server keeps your old game as the previous save; undoing: nothing); make a task of it (the check waits, and the old game may be pushed out of the one place the server has for it, which cannot be undone); let it through (the same risk). I recommend checking it yourself, since it is the case the change was made for. Its weak point: the check can only happen after the merge. Will you check it, make a task of it, or let it through?
   1. This holds if you have not entered the game on the server since the craftsman's meeting was merged, so that your save is still of version 24.
   2. After the deployment, open the game and sign in. You should see the notice „Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.”
   3. Read the sentences after it: they name everything the game says was lost.
   4. Compare your characters, chest, opened maps and programs with what you remember.
   5. If something is wrong, press neither „Przywróć poprzedni zapis” nor any reset yet, and report it: the server holds one previous save, your old game, and either button writes another game there. „Przywróć poprzedni zapis” brings your old game back as the new version reads it.

2. **Parts of the reset and restore were never tried in a running game:** a reset of discoveries, characters or everything while a run is going on, a run stopped at a discovery, and touch on a phone. If one is wrong, whoever resets finds out on the spot; the game from before stays as the previous save. All combinations were checked in the simulation: 279 resets, none refused by the load. The ways: try them in this request (one session with the running game and a review; undoing: nothing); make a task of it (stays untried until then; undoing: nothing); let it through (a fault would show in play). I recommend letting it through, since the fault found here was in the simulation's state, which is now checked for every combination. Its weak point: that fault showed only in the real game after a reload. Try them now, make a task, or let it through? (Checks, 4)
   1. Sign in with a test account that has the permission, never your own game.
   2. Send a character on a map and, while the run goes on, reset with „Odkrycia” ticked.
   3. Reload the page. No notice about a damaged save should appear.
   4. Press „Przywróć poprzedni zapis”. The run should be back.
   5. Repeat on a phone, touching the fields and buttons.

3. **The mutation check** (a tool that breaks the code on purpose to see whether a test notices) **did not finish.** It was stopped after about 29 minutes on the check of programs, did not complete on the reading of outings, and was not run over the whole change. Some code may have no test that would catch a later break; players feel nothing today. Running it now costs more than 30 minutes of machine time and may be stopped again; undoing: nothing. Making a task costs a later session: speeding up the mutation check of the simulation's files. It already runs four processes in parallel, so whether more would help is not known and the task starts by finding out. No open task does this. Letting it through leaves the gap. I recommend making the task, since another run would likely stop the same way. Its weak point: until then nothing measures those tests. Run it now, make a task of it, or let it through? (Checks, 3)

4. **The review of the whole change did not read everything.** It read 12 of the 19 decisions about saving the game whole, only the index lines of the rest of that group or parts of them, did not go through the 433 decisions its index lists by heading alone, and did not read the guideline files whole. A rule broken by the change could have gone unnoticed; whoever later works on saving would meet it. A fresh reviewer now costs one more review, and a round of fixing if it finds something; undoing: nothing. A task costs the same later. Letting it through costs nothing today. I recommend letting it through, since the walk and the fuzz of 26 501 damaged documents covered the behaviour. Its weak point: neither compares the code with written rules. Read the rest now, make a task, or let it through? (Checks, 6)

5. **Eleven of the agents that wrote parts of the change did not report the check of their own work** (naming the requirement most likely unmet and testing it), and the cycle did not send them back for it. A requirement one of them missed, and the reviews missed too, would show to a player in the list of programs, the window of the reset, the restore or a carried game. The ways: have a fresh agent make the check for those parts in this request (one more session and a review; undoing: nothing); make a task of it (the same cost later); let it through (nothing today, the risk stays until it shows in play). I recommend letting it through, since the review of the whole change judged those parts and the tests pass. Its weak point: that review did not read everything either. Run it now, make a task of it, or let it through?

6. **Small things you or a player can notice.** The window „Zacznij od nowa” needs scrolling on common screens. A damaged save can name two lost programs alike, and a purposely crafted one can freeze its owner's game for half a minute. While a tutorial hint stands open, „Zamknij” of a notice does not answer until the hint is passed. Fixing them now costs one fix and one review; a task costs a later session; letting them through costs nothing but the annoyance. I recommend letting them through, since none loses anything. Its weak point: the tall window is seen at every reset. Fix in this request, make a task of it, or let it through? (Minor findings)

7. **Two remarks of the earlier review of the foundation were not made:** splitting the server's storage file, which has not grown past the size limit, and a mutation run over the reading of a saved game. Neither is felt by a player. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

8. **Two departures from the process, both agreed by the day advisor, who decided for you while you slept.** The process allows one fix after a review. First: after the fix of the reading of outings, the review found that things of an unreadable outing were dropped without a name; one extra round named them. Second: after the fix of the review of the whole change, the loss after a partial reset showed as a success and vanished at a change of screen; one extra round made it a notice of its own. The alternative was a blocked request both times.

   The review of the whole change also found that a reset during a map run wrote a save the game refused, and the game from before the reset was then lost. It is fixed. How it was checked, in the reviewer's words:

   > Checked in the real game (local start, Chromium, computer layout), after the fix a032b6f3, on commit c3c2f8e2: a reset of „Mapy” during a map run of Las stopped between two game minutes, with unsaved changes of the program's copy, an earning loop beside it and a nearly full chest.
   > After the reset and a reload the game opened with no notice of a damaged save, and the previous save still held the game from before the reset. „Przywróć poprzedni zapis” then brought the map run and the loop back.
   > The same reset and reload, with no loop and no changed copy, was repeated on f400095e with the same result.
   > Not walked: the other scopes, a run stopped at a discovery, the phone layout and touch. All 31 scopes, a discovery included, were checked in the simulation only: 279 resets, none refused by the load. The game state was built by the game's own functions, not played by hand.

9. **An open finding, accepted by the day advisor for you: lost practice of an outing is not named in three cases** — a manual run going on, the time of a loop since the last save, and a loop of a character the game no longer has. The task accepts the loss, and the notice says only that outings and loops ended. A further sentence was not added, since it would change the notice the task gives.
10. **A notice of a loss stays until you close it**, unlike other sentences of the page, which leave at a change of screen (ruled by the day advisor). The same holds for the sentence about a save that could not be loaded. A closed one does not return; an unclosed one may be gone after a reload, since no field was added to the save for it.
11. **Unsaved changes of a run's program are kept** as a new program „{name} (z wyprawy)” (the day advisor's ruling, written into the task).
12. **A gone action is written with a capital**, „Wytwórz — Tłuk”, as a rule reads today, while the task's example has lower case.
13. **Choices the task did not fix.** A new shared checkbox was added. „Przywróć poprzedni zapis” is always shown to who may use it, and says when there is nothing to restore. A partial reset and a restore write no server event, as the server cannot tell them from another save. A reset of everything now fails when the present game cannot be saved, instead of losing the last minutes in silence. A restored game forgets the remembered ratings of programs. A death not yet settled is settled when a game is carried, so an update never spares the penalty.
14. **Rules of the project written during the cycle that you have not seen:**
    - There is a shared checkbox that can be locked and explained.
    - A mark on a save means it replaces the stored game with another one.
    - Every thing removed from the game leaves its old name or its successor.
    - A backpack is lost only when the player ends a run; an update or reset gives it back.
    - The lists of discoveries also change at carrying and at a reset.
    - Two words are defined or widened: the carrying, and what the game knows as discovered.
    - A version of the save also rises when an old save describes a game the rules no longer make.
    - The strict load takes every state the game makes except one with a death not yet settled.
    - The load refuses a save without either of the two starting discoveries (moved from a withdrawn rule).
    - A trial restore of the backup is still not required when the version changes.
    - The notice does not name lost practice and time.
    - An outing whose end cannot be read gives nothing back, and names what no character wears.
    - A loss after a partial reset is a notice of its own.

    Five remarks of the earlier review of the foundation that you accepted were made on the way, and one more was already met. Two existing rules about checking the game were compared with the change; none of their binding sentences is altered.
15. **Tests that guard fixed rules changed.** The checks of the old reader of programs went with it, and new ones guard the new reader and the old names. Two fixed rules were reworded while their tests were left as they were: the backpack is lost at a death or when the player ends, restarts or stops (not when the game closes a run for you); the lists of discoveries change in play by discoveries, at carrying, and at a reset.

## Cost

9 h 53 min of work by the orchestrator and its agents, of which 4 h 22 min without waiting for tools. 506.1 million tokens: Haiku 5.5 239.0, Sonnet 5.6 217.1, Opus 5.6 50.0 million; 483.8 million of them read from cache, 3.0 million output. 16 review rounds: 11 with a fix, the review of the design among them, and 5 that passed with none. The time and tokens leave out the finishing of the record and of this request and the fix of the red CI run. Table of stages: [stages](https://github.com/mariusznazar/loop2/blob/89f7c4dfa82653882896c4051f4963a04901b332/docs/task-cycles/zapisy-miedzy-wersjami/stages.md)

Directories of two earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them, and you may remove them by hand.

## How to merge

Merge with a merge commit, keeping the commits, so that the link to the record survives. Merge the whole branch: pulling programs was removed first and the restore added last, so a part of it would leave the game without either.

The foundation has waited for a review through 117 merges since the last one. The review is the skill `the-way-review-foundation`, started in a session in this repository; the backlog already holds the line „Przegląd fundamentu loop2”. Nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — punkty z części „Poprawić czy przepuścić” czekają na Twoje odpowiedzi; to, co tylko przyjmujesz scaleniem, na nic nie czeka.

## Co zobaczysz

- **Nowa wersja nie kasuje już gry.** Zapis od wersji 24 wzwyż przechodzi: postacie, skrzynka, odkrycia, programy i plany wypraw. Przepada tylko to, czego nowa wersja nie rozumie.
- **Komunikat mówi, co się stało.** Mówi, że Twoje rzeczy zostały, a potem tylko to, co jest prawdą: wyprawy i pętle się zakończyły, drzewa wróciły puste z oddanymi punktami, co przepadło, które programy mają coś, co przestało działać, i jak nazywa się program z niezapisanych zmian wyprawy. Stoi, aż go zamkniesz.
- **Program zachowuje to, czego gra już nie ma.** Element stoi na swoim miejscu pod starą nazwą z dopiskiem „nie działa w tej wersji: {nazwa}”. Jego reguła jest pomijana, reszta programu działa.
- **Uszkodzony zapis bieżącej wersji jest ratowany**, ile się da, zamiast przepadać w całości.
- **„Zacznij od nowa” zastępuje „Zacznij od zera”.** W oknie zaznaczasz postacie, skrzynkę, mapy, odkrycia, programy albo wszystko, a okno mówi, co zniknie. To, co nie mieści się w skrzynce, stoi w osobnym komunikacie, aż go zamkniesz.
- **„Przywróć poprzedni zapis” zastępuje wciąganie programów.** Po pytaniu zamienia miejscami obecną i poprzednią grę. Każdy reset najpierw odkłada obecną grę.
- Przenoszenie działa dla każdego gracza. Reset i przywracanie widzą konta z tym samym uprawnieniem co dotąd.
- Instrukcja odtwarzania kopii serwera mówi teraz, że starszy zapis przechodzi, a nie że zaczyna się nowa gra.

Okno „Zacznij od nowa” na komputerze i na telefonie. Jest wyższe niż ekran o wysokości 720 lub 740 pikseli, więc do przycisków trzeba przewinąć.

![Okno na komputerze](https://github.com/mariusznazar/screenshots/blob/c28377d79075fa20adc878d13748e2120647fc52/loop2/zapisy-miedzy-wersjami/window-desktop.png?raw=true)
![Okno na telefonie](https://github.com/mariusznazar/screenshots/blob/c28377d79075fa20adc878d13748e2120647fc52/loop2/zapisy-miedzy-wersjami/window-phone.png?raw=true)

Komunikat po przeniesieniu zapisu z wersji 24. Rzecz „hammerstone” na tych dwóch obrazkach nie istnieje: jej identyfikator wymyślono na potrzeby zapisu testowego.

![Komunikat na komputerze](https://github.com/mariusznazar/screenshots/blob/c28377d79075fa20adc878d13748e2120647fc52/loop2/zapisy-miedzy-wersjami/notice-desktop.png?raw=true)
![Komunikat na telefonie](https://github.com/mariusznazar/screenshots/blob/c28377d79075fa20adc878d13748e2120647fc52/loop2/zapisy-miedzy-wersjami/notice-phone.png?raw=true)

Komunikat o stracie po resecie części gry, na komputerze i na telefonie.

![Strata na komputerze](https://github.com/mariusznazar/screenshots/blob/c28377d79075fa20adc878d13748e2120647fc52/loop2/zapisy-miedzy-wersjami/reset-loss.png?raw=true)
![Strata na telefonie](https://github.com/mariusznazar/screenshots/blob/c28377d79075fa20adc878d13748e2120647fc52/loop2/zapisy-miedzy-wersjami/reset-loss-phone.png?raw=true)

### Pod spodem

Obok ścisłego wczytania stoi drugi, wyrozumiały czytnik: bierze to, co rozumie, do świeżej gry, a ostatnie słowo ma ścisłe wczytanie. Testy nie przechodzą, gdy późniejsza zmiana doda pole zapisu albo usunie element gry i nie powie, co czytnik ma z nim zrobić.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. **Nikt nie sprawdził przenoszenia na Twojej własnej grze.** Testy używają zapisów zrobionych dla nich. Jeśli coś Twojego przejdzie źle, zobaczysz to przy pierwszym wejściu po przerwie. Agent nie może tego sprawdzić, bo gra leży na serwerze na Twoim koncie. Drogi: sprawdzasz sam po wdrożeniu (kilka minut; serwer trzyma starą grę jako poprzedni zapis; cofnięcie: nic); robisz z tego zadanie (sprawdzenie czeka, a stara gra może zostać wypchnięta z jedynego miejsca, jakie ma na serwerze, czego nie da się cofnąć); przepuszczasz (to samo ryzyko). Polecam sprawdzić samemu, bo to właśnie dla tego przypadku jest ta zmiana. Słaby punkt: sprawdzić można dopiero po scaleniu. Sprawdzisz, zrobisz z tego zadanie czy przepuszczasz?
   1. To dotyczy sytuacji, gdy od scalenia spotkania rzemieślnika nie wchodziłeś do gry na serwerze, więc zapis jest nadal w wersji 24.
   2. Po wdrożeniu otwórz grę i zaloguj się. Powinien stać komunikat „Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.”
   3. Przeczytaj zdania za nim: wymieniają wszystko, co gra uznaje za utracone.
   4. Porównaj postacie, skrzynkę, otwarte mapy i programy z tym, co pamiętasz.
   5. Gdy coś się nie zgadza, nie naciskaj na razie „Przywróć poprzedni zapis” ani żadnego resetu i zgłoś to: serwer trzyma jeden poprzedni zapis, Twoją starą grę, a każdy z tych przycisków wpisuje tam inną grę. „Przywróć poprzedni zapis” przywraca starą grę tak, jak czyta ją nowa wersja.

2. **Części resetu i przywracania nigdy nie próbowano w uruchomionej grze:** resetu odkryć, postaci albo wszystkiego w trakcie wyprawy, wyprawy zatrzymanej na odkryciu i dotyku na telefonie. Gdyby coś było źle, resetujący zobaczy to od razu; gra sprzed resetu zostaje jako poprzedni zapis. Wszystkie kombinacje sprawdzono w symulacji: 279 resetów, żadnego wczytanie nie odrzuciło. Drogi: próbujemy w tej prośbie (jedna sesja z uruchomioną grą i przegląd; cofnięcie: nic); zadanie (do tego czasu niesprawdzone; cofnięcie: nic); przepuszczasz (błąd wyszedłby w grze). Polecam przepuścić, bo znaleziony tu błąd siedział w stanie symulacji, który jest teraz sprawdzany dla każdej kombinacji. Słaby punkt: tamten błąd wyszedł dopiero w prawdziwej grze po przeładowaniu. Próbować teraz, zrobić zadanie czy przepuścić? (Checks, 4)
   1. Zaloguj się na konto testowe z uprawnieniem, nigdy na swoją grę.
   2. Wyślij postać na mapę i w trakcie wyprawy zrób reset z zaznaczonym „Odkrycia”.
   3. Przeładuj stronę. Nie powinien pojawić się komunikat o uszkodzonym zapisie.
   4. Naciśnij „Przywróć poprzedni zapis”. Wyprawa powinna wrócić.
   5. Powtórz na telefonie, dotykając pól i przycisków.

3. **Sprawdzenie mutacyjne** (narzędzie, które celowo psuje kod i patrzy, czy test to zauważy) **nie doszło do końca.** Zatrzymano je po około 29 minutach na sprawdzaniu programów, nie dokończyło się na czytaniu wypraw i nie puszczono go na całej zmianie. Część kodu może nie mieć testu, który złapałby późniejsze zepsucie; gracz dziś nic nie czuje. Uruchomienie teraz kosztuje ponad 30 minut pracy komputera i może znów zostać przerwane; cofnięcie: nic. Zadanie kosztuje późniejszą sesję: przyspieszenie sprawdzenia mutacyjnego plików symulacji. Działa ono już w czterech procesach równolegle, więc nie wiadomo, czy więcej pomoże, i zadanie zaczyna od ustalenia tego. Żadne otwarte zadanie tego nie robi. Przepuszczenie zostawia lukę. Polecam zrobić zadanie, bo kolejne uruchomienie pewnie skończy się tak samo. Słaby punkt: do tego czasu nikt nie mierzy tych testów. Uruchomić teraz, zrobić zadanie czy przepuścić? (Checks, 3)

4. **Przegląd całej zmiany nie przeczytał wszystkiego.** Przeczytał w całości 12 z 19 decyzji o zapisie gry, z pozostałych z tej grupy tylko wiersze spisu albo fragmenty, nie przeszedł 433 decyzji, które spis podaje samym nagłówkiem, i nie czytał w całości plików z wytycznymi. Złamana przez zmianę reguła mogła przejść niezauważona; natknie się na nią ktoś, kto później ruszy zapis. Świeży recenzent teraz to jeszcze jeden przegląd i ewentualna poprawka; cofnięcie: nic. Zadanie kosztuje to samo później. Przepuszczenie dziś nic nie kosztuje. Polecam przepuścić, bo przejście po grze i 26 501 losowo uszkodzonych zapisów sprawdziły zachowanie. Słaby punkt: żadne z nich nie porównuje kodu z zapisanymi regułami. Doczytać teraz, zrobić zadanie czy przepuścić? (Checks, 6)

5. **Jedenastu wykonawców części zmiany nie zgłosiło sprawdzenia własnej pracy** (wskazania wymagania, które najpewniej nie jest spełnione, i przetestowania go), a cykl nie odesłał im raportów do uzupełnienia. Wymaganie, które któryś pominął, a przeglądy też przeoczyły, gracz zobaczyłby na liście programów, w oknie resetu, przy przywracaniu albo w przeniesionej grze. Drogi: świeży agent robi to sprawdzenie dla tych części w tej prośbie (jeszcze jedna sesja i przegląd; cofnięcie: nic); zadanie (ten sam koszt później); przepuszczasz (dziś nic, ryzyko zostaje, aż wyjdzie w grze). Polecam przepuścić, bo przegląd całej zmiany ocenił te części, a testy przechodzą. Słaby punkt: ten przegląd też nie przeczytał wszystkiego. Sprawdzić teraz, zrobić zadanie czy przepuścić?

6. **Drobiazgi, które Ty albo gracz możecie zauważyć.** Okno „Zacznij od nowa” wymaga przewijania na zwykłych ekranach. Uszkodzony zapis może nazwać dwa utracone programy tak samo, a celowo spreparowany może na pół minuty zawiesić grę jego właściciela. Póki stoi otwarta podpowiedź samouczka, „Zamknij” komunikatu nie reaguje. Poprawka teraz to jedna poprawka i jeden przegląd; zadanie to późniejsza sesja; przepuszczenie kosztuje tylko tę niewygodę. Polecam przepuścić, bo nic z tego niczego nie gubi. Słaby punkt: wysokie okno widać przy każdym resecie. Poprawić w tej prośbie, zrobić zadanie czy przepuścić? (Minor findings)

7. **Dwóch uwag wcześniejszego przeglądu fundamentu nie wprowadzono:** podziału pliku serwera z zapisami, który nie przekroczył limitu rozmiaru, i sprawdzenia mutacyjnego czytania zapisu gry. Gracz żadnej nie odczuje. Zrobić z tego zadanie?

### Przyjmujesz scaleniem

Scalając, przyjmujesz te punkty; jeśli któryś Ci nie pasuje, napisz który.

8. **Dwa odstępstwa od procesu, oba uzgodnione z doradcą dnia, który decydował za Ciebie, gdy spałeś.** Proces pozwala na jedną poprawkę po przeglądzie. Pierwsze: po poprawce czytania wypraw przegląd znalazł, że rzeczy z wyprawy o nieczytelnym końcu znikały bez nazwania; jedna dodatkowa runda je nazwała. Drugie: po poprawce po przeglądzie całej zmiany strata po częściowym resecie wyglądała jak sukces i znikała przy zmianie ekranu; jedna dodatkowa runda zrobiła z niej osobny komunikat. Inaczej w obu razach prośba byłaby zablokowana.

   Przegląd całej zmiany znalazł też, że reset w trakcie wyprawy zapisywał stan, którego gra nie przyjmowała, i gra sprzed resetu przepadała. To jest naprawione. Jak to sprawdzono, słowami recenzenta (tłumaczenie):

   > Sprawdzone w prawdziwej grze (lokalne uruchomienie, Chromium, układ komputerowy), po poprawce a032b6f3, na commicie c3c2f8e2: reset „Mapy” w trakcie wyprawy na mapę Las zatrzymanej między dwiema minutami gry, z niezapisanymi zmianami w kopii programu, z pętlą zarobkową obok i prawie pełną skrzynką.
   > Po resecie i przeładowaniu gra otworzyła się bez komunikatu o uszkodzonym zapisie, a poprzedni zapis nadal trzymał grę sprzed resetu. „Przywróć poprzedni zapis” przywrócił potem wyprawę i pętlę.
   > Ten sam reset i przeładowanie, bez pętli i bez zmienionej kopii, powtórzono na f400095e z tym samym wynikiem.
   > Nie przechodzono: innych zakresów, wyprawy zatrzymanej na odkryciu, układu telefonu i dotyku. Wszystkie 31 zakresów, łącznie z odkryciem, sprawdzono tylko w symulacji: 279 resetów, żadnego wczytanie nie odrzuciło. Stan gry zbudowały funkcje samej gry, nie ręczna rozgrywka.

9. **Otwarte znalezisko, przyjęte za Ciebie przez doradcę dnia: utracona wprawa z wyprawy nie jest nazwana w trzech przypadkach** — w trwającej wyprawie ręcznej, za czas pętli od ostatniego zapisu i w pętli postaci, której gra już nie ma. Zadanie godzi się na tę stratę, a komunikat mówi tylko, że wyprawy i pętle się zakończyły. Dodatkowego zdania nie dodano, bo zmieniałoby komunikat ustalony w zadaniu.
10. **Komunikat o stracie stoi, aż go zamkniesz**, inaczej niż pozostałe zdania strony, które znikają przy zmianie ekranu (rozstrzygnięcie doradcy dnia). Tak samo zdanie o zapisie, którego nie dało się wczytać. Zamknięty nie wraca; niezamknięty może zniknąć po przeładowaniu, bo nie dodano dla niego pola w zapisie.
11. **Niezapisane zmiany programu z wyprawy są zachowane** jako nowy program „{nazwa} (z wyprawy)” (rozstrzygnięcie doradcy dnia, wpisane do zadania).
12. **Czynność, której już nie ma, jest pisana wielką literą**, „Wytwórz — Tłuk”, tak jak dziś czyta się reguła, choć przykład w zadaniu ma małą.
13. **Wybory, których zadanie nie ustaliło.** Dodano nowe wspólne pole wyboru. „Przywróć poprzedni zapis” jest zawsze widoczny dla uprawnionych i mówi, gdy nie ma czego przywrócić. Częściowy reset i przywrócenie nie zapisują zdarzenia na serwerze, bo serwer nie odróżnia ich od innego zapisu. Reset wszystkiego kończy się teraz niepowodzeniem, gdy obecnej gry nie da się zapisać, zamiast po cichu gubić ostatnie minuty. Przywrócona gra zapomina zapamiętane oceny programów. Nierozliczona śmierć jest rozliczana przy przenoszeniu, więc aktualizacja nie daruje kary.
14. **Reguły projektu zapisane w cyklu, których nie widziałeś:**
    - Jest wspólne pole wyboru, które można zablokować i opisać.
    - Oznaczenie zapisu znaczy, że zastępuje on zapisaną grę inną.
    - Każda rzecz usunięta z gry zostawia starą nazwę albo następcę.
    - Plecak przepada tylko wtedy, gdy wyprawę kończy gracz; aktualizacja i reset go oddają.
    - Listy odkryć zmieniają się też przy przenoszeniu i resecie.
    - Zdefiniowano albo poszerzono dwa pojęcia: przeniesienie oraz to, co gra uznaje za odkryte.
    - Wersja zapisu rośnie też wtedy, gdy stary zapis opisuje grę, jakiej reguły już nie tworzą.
    - Ścisłe wczytanie przyjmuje każdy stan tworzony przez grę poza tym z nierozliczoną śmiercią.
    - Wczytanie odrzuca zapis bez któregoś z dwóch początkowych odkryć (przeniesione z wycofanej reguły).
    - Po zmianie wersji nadal nie jest wymagane próbne odtworzenie kopii.
    - Komunikat nie nazywa utraconej wprawy ani czasu.
    - Wyprawa, której końca nie da się odczytać, niczego nie oddaje i nazywa to, czego żadna postać nie nosi.
    - Strata po częściowym resecie to osobny komunikat.

    Po drodze wprowadzono pięć uwag wcześniejszego przeglądu fundamentu, które przyjąłeś, a jeszcze jedna była już spełniona. Dwie istniejące reguły o sprawdzaniu gry porównano ze zmianą; żadne ich wiążące zdanie się nie zmienia.
15. **Zmieniły się testy pilnujące stałych reguł.** Sprawdzenia starego czytnika programów odeszły razem z nim, a nowe pilnują nowego czytnika i starych nazw. Dwie stałe reguły przeformułowano, a ich testów nie ruszono: plecak przepada przy śmierci albo gdy gracz kończy, restartuje lub zatrzymuje (nie gdy wyprawę zamyka za niego gra); listy odkryć zmieniają się w grze przez odkrycia, przy przenoszeniu i przy resecie.

## Koszt

9 h 53 min pracy orkiestratora i jego agentów, z tego 4 h 22 min bez czekania na narzędzia. 506,1 mln tokenów: Haiku 5.5 239,0, Sonnet 5.6 217,1, Opus 5.6 50,0 mln; z tego 483,8 mln odczytane z pamięci podręcznej, 3,0 mln wygenerowane. 16 rund przeglądu: 11 z poprawką, w tym przegląd projektu, i 5 zaliczonych bez poprawki. Czas i tokeny nie obejmują domknięcia zapisu cyklu i tej prośby ani poprawki po czerwonym przebiegu CI. Tabela etapów: [stages](https://github.com/mariusznazar/loop2/blob/89f7c4dfa82653882896c4051f4963a04901b332/docs/task-cycles/zapisy-miedzy-wersjami/stages.md)

Katalogi dwóch wcześniejszych zadań nadal stoją, bo skrypt nie mógł ustalić, że są już niepotrzebne; nic w tej prośbie na nie nie czeka i możesz usunąć je ręcznie.

## Jak scalić

Scal commitem scalającym, z zachowaniem commitów, żeby link do zapisu cyklu przetrwał. Scal całą gałąź: najpierw usunięto wciąganie programów, a przywracanie dodano na końcu, więc część gałęzi zostawiłaby grę bez obu.

Fundament czeka na przegląd od 117 scaleń. Przegląd to skill `the-way-review-foundation`, uruchamiany w sesji w tym repozytorium; na liście zadań stoi już linia „Przegląd fundamentu loop2”. Nic w tej prośbie na niego nie czeka.

</details>

## Technical changes

- **What a program can hold, and the old names.** A program keeps a thing the game no longer has, so the saved game moves to version 26; a data file holds former names and a test register demands them (`e05a44b7`..`db5c613b`, `0f33923b`; `src/browser/sim/data/former-names.ts`, `gone-parts.ts`).
- **The reader.** An old or refused save is carried part by part and passed through the strict load (`cd177436`..`dd32fc46`; `src/browser/sim/carried-*.ts`). The reader of previous programs and the pull are removed.
- **The notice, the reset and the restore.** Sentences of the report, the notice until closed, the save before a swap, the reset by scope, the window with a new shared checkbox, the restore (`25175830`..`fd293e0e`). The server decides the permission in one place (`78b56570`); no new route.
- **Guidelines and instructions.** The author's rule for a change of the save's shape, the deploy skill's restore reference, names of the controls (`089367dd`..`b1e96c43`).
- **Fixes after the review of the whole change.** A reset made mid-run no longer writes a refused save, the window's two false lines, the unnamed loss (`a032b6f3`), Minor findings (`c3c2f8e2`, revertible alone; not reverted), the loss as its own notice (`f400095e`).
- **Fix after the red CI run.** The second copy of the play skill, under `.agents/`, now matches the one under `.claude/` (`0c2b649b`).
- **Return step.** Foundation matched with the code and a test for the tree of a held action (`14fed964`, `d85b5b56`, `c1172ff4`).

## Checks

1. **The final gate is CI on the last head**; the full gate was not run on this computer. The first run, on `955b1609`, was red: [run](https://github.com/mariusznazar/loop2/actions/runs/51244990025), check `tests` failure after 8m6s; one test failed, `test_loop2_play_skill` `test_both_copies_are_byte_identical` (the two copies of the instruction for playing the game differed), and the 5883 Node tests of the run passed. Fixed in `0c2b649b`, reviewed PASS; that test file passed locally, 8 of 8 (1 failed and 0 passed run of it in CI). The run on the new head was not waited for when this was written; its result stands on the request's page. The base is covered by the CI run of `npm test` on `f1f239e8`, same tree as `32172129`, success: https://github.com/mariusznazar/loop2/actions/runs/51118810650
2. **Node tests, last full run:** `node --test "tests/**/*.test.mjs"`, 5882 of 5882 pass, after the fixes (`f400095e`). One test was added after it (`c1172ff4`); its file passed, 39 of 39. `npm run build` and `npm run typecheck` exit 0. `foundation_check.py` exit 0, 0 errors, two listed sentences (`trip-run-end`, `understanding-order`). `check_instructions.py` exit 0.
3. **Long check, unfinished.** `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/document-checks.ts,src/browser/sim/program-check.ts"` on `5cffabc4`, review of slice 3: stopped unfinished after about 29 minutes; other gate runs beside it were not counted. StrykerJS on `carried-outings.ts` did not complete (initial run timed out). StrykerJS over the whole change was not run. Other slice reviews ran it on their files.
4. **Walk of the running game.** Seen: a reset of „Mapy” in a run with a changed copy and a loop, a reset of „Programy”, saves of version 24 and 23 loaded and restored, the loss notice with „Zamknij”. For the version cases only the version number was set in a local database, so the game inside had today's shape; older shapes are covered by test documents. Unchecked: the cases of item 2. Screenshots: window and notice on computer and phone, loss notice on both; on the computer the window is about 828 px high, on the phone about 875 px.
5. **Fuzz** of the reader: 26 501 mutated documents, none threw; 5 300 of the results through the strict load, none refused (on `450e7852`).
6. **Reading of the review of the whole change:** 12 of 19 listed decisions of the saving section read whole; D-203, D-205, D-208, D-212 and D-386 only by index line; D-204, D-206, D-96, D-213 and D-547 in part; guideline files not whole.
7. **Review of the fix of the return step** (`c1172ff4`): PASS, both findings fixed, no new finding.
8. **Form of the description, private paths, record copy, images, remarks and rounds:** `request_check.py` exit 0 and `private_paths_check.py` exit 0 on the description; on the copy of the record `private_paths_check.py` exit 0, `image_files_check.py` exit 0 (six screenshots left out of the copy), `remarks_check.py` exit 0 and `record_form_check.py` exit 0; on the original `remarks_check.py` exit 0 (third run) and `record_form_check.py` exit 0.
9. **Own-work check not stated** in the reports of the executors of slices 1, 2, 14, 17, 20, 28, 31, 32, 33, 36 and 37; the invariant test of slice 20 was seen failing only by slice 21.
10. **Working copies left:** none. **Directories of earlier tasks kept:** `testy-karty-i-python` (branch `task/testy-karty-i-python`, uncommitted changes), `base` (detached, a base copy named for no task).

## Foundation entries

Changed, projected by the task: D-96 (the notice of a carried game), D-206 (saves from version 24 are carried), D-213 (a refused current save goes to the reader), D-400 (who may reset and restore), D-402 („Zacznij od nowa”). New, projected: D-544 (restore swaps the games; D-401 withdrawn), D-545 (when a carried tree is emptied), D-546 (how outings end), D-547 (a gone element), D-548 (what carrying adds).

Changed by rows of the plan: D-04 (row 1, moment of a carried or restored game), D-118 (row 4), D-167 (row 5), D-169 (row 6, free names), D-173 (row 7), D-181 (row 8), D-195 (row 9), D-204 (row 10), D-207 (row 12, saves and standing still), D-208 (row 13), D-280 (row 15), D-310 (row 16, the reason of a gone element), D-399 (row 17), D-403 (row 20), D-435 (row 21), D-441 (row 22), D-442 (row 23), D-443 (row 24), D-491 (row 25), D-507 (row 26), D-514 (row 27), D-532 (row 28). Invariants: `save-version` (row 35), `previous-save-slot` (row 36), `saved-game-reader` new and `previous-save-programs-reader` withdrawn (row 37), `former-identifiers` new (row 38). Glossary: previous save (row 39), previous-save privilege (row 40), element that does not work in this version (row 41).

The cycle's:

- D-44 — the shared controls gain a lockable checkbox with a line of explanation.
- D-210 — rationale names the restore instead of the pull.
- D-286 — a sentence of a loss stands until closed (ruling of the day advisor); the loss after a partial reset is such a notice; D-402 says so too.
- D-96 — practice and time of an ended outing are not named.
- D-546 — an outing whose end cannot be read gives nothing back and names what no character wears.
- D-549 — a removed element leaves its former name or successor.
- `trip-run-end` — now: the player's ending, restarting or stopping loses the carried items.
- `understanding-order` — now: the lists change during a game by a discovery, by the carrying and by a reset.
- Glossary: carrying (new), Understanding (also what carrying added).
- Accepted remarks of the foundation review: D-234 rationale (F-38), D-403 withdrawn for D-213 (F-40), `save-version` (F-41 part a), D-206 new paragraph (#183-5), D-386 exception (#195-10), with rationales of D-386 and D-221. #231-14 was already met. Not made: F-39 (split `database.ts`), #227-2 (mutation run over `saved-game.ts`).

Parts of pairs of examples that tests hold moved under `tests:` in decisions of this change. D-255 and D-256 were compared with the change: no binding sentence altered. No new topical section.

Invariant tests: the lines of `previous-save-programs-reader` moved to `saved-game-reader` with the new tests; tests of the removed reader marked `save-version` went with it; `former-identifiers` has a new test. `trip-run-end` and `understanding-order`: sentences changed, their tests left as they were. No surface altered, no *Violated* mark set or cleared. Tests holding sentences of decisions by `decision:` lines were added, altered or dropped across the test files of the reader, the reset, the restore, the gone parts, the saved game, the server's saving and the view.

## Minor findings

1. A damaged save: two nameless lost programs are both named „Program 2”, a name a kept program can bear; a crafted list of 60 000 broken entries took 31 s. Reviewer: "remains, damaged or crafted documents only" (`src/browser/sim/carried-programs.ts`).
2. Some behaviour has no test that would notice a break. Reviewer: "partly fixed; the author lists what is left": the `at < seen` and `ownerPlace` mutants, a piece kind mismatch, a skill under a gone key, `judgingResets`, `changedSlots`, a carried game after a conflict, the selector of `closeSentence`, trip positions, waiting practice and renames in the full documents.
3. The test of the saved fields is slow, about 115 s (`tests/sim/carried-fields.test.mjs`). "Remains."
4. Structure below the size threshold: `carried-save.ts` is long, `database.ts` stands at 799 of 800 counted lines. Accepted by the reviewer.
5. Guideline tables were re-padded by the formatter, which hides the real edits. Accepted by the reviewer.
6. A decision older than this change writes „Wytwórz — tłuk” in lower case for an action of today (`foundations/decisions.md`, about line 14756). The other lower-case examples left the pairs.
7. Two files import twice from one module (`trip-editor.ts`, `trip-plan.tsx`).
8. The type and the role are still called `CarriedLoad` and `carried`, though they now serve a reset as well.
9. A test still describes the removed pull in its name and comment (`tests/sim/content-revision.test.mjs:190`), from the review of slice 3.
10. The comment at the save mark lists its cases in another shape than the decision (`src/server/database.ts:110`), from the review of slice 24.
11. A gone element with no former name would show its internal English identifier; seen only with an identifier invented for the screenshot (`screenshots-report`), and the register test demands a former name for a real removal.

Pairs of examples not moved under tests: items of D-44, D-173, D-181, D-208, D-441, D-443, D-491, D-507 and the remaining items of the decisions above.
12. The report of the fix of the red CI run says the `the-way-*` skills stand only under `.agents/skills`; they stand under `.claude/skills` too. Reviewer of that fix: "the result of the fix is unaffected" (`reports/ci-fix-review-report.md`).

## Findings outside the task's scope

1. D-96 says the notice names every lost thing, while a gone hint, an unknown pace and a program choice that leads nowhere are dropped in silence. Reviewer of the return step: "older than this range"; no place named beyond D-96.

## Course of the cycle

- **Task and sources:** the frozen task accepted 2026-12-22, with Q15 added during the cycle; relation independent; base `32172129`.
- **Process pin:** `49639a422dcbe4d2b8e4b1ed68c20b922b8250ad`.
- **Spec:** written, since four design choices were open; [spec](https://github.com/mariusznazar/loop2/blob/89f7c4dfa82653882896c4051f4963a04901b332/docs/task-cycles/zapisy-miedzy-wersjami/spec.md).
- **Route:** planned slices; the change spans simulation, view, server and foundation.
- **Plan:** [plan](https://github.com/mariusznazar/loop2/blob/89f7c4dfa82653882896c4051f4963a04901b332/docs/task-cycles/zapisy-miedzy-wersjami/plan.md); 37 slices, all made.
- **Choices:** the cycle's other choices stand in the questions table of the record: 14 rows, [questions](https://github.com/mariusznazar/loop2/blob/89f7c4dfa82653882896c4051f4963a04901b332/docs/task-cycles/zapisy-miedzy-wersjami/cycle.md#questions-and-autonomous-choices).
- **Blocking findings left:** none.
- **Record:** [the record of the cycle](https://github.com/mariusznazar/loop2/tree/89f7c4dfa82653882896c4051f4963a04901b332/docs/task-cycles/zapisy-miedzy-wersjami)
