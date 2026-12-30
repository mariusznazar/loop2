**State: ready** — two items under "Fix or let through" wait for your answer; the final gate is the CI run below.

## What you will see

A **function** is a group of rules you write once, under a name, and then use in many programs as if it were one action.

- In the editing of a group a button turns the group into a function; the group then holds one rule, "when … do the function".
- The pick of actions has a new group with your functions. A use has its own condition; the rules inside keep theirs.
- During a map run a rule with a function is one row you can unfold. "Now", "Next" and the chronicle name the inner rule by a three-part number such as 3.1.2.
- The screen of programs has a list of functions: rename, edit, delete (not while something uses it). A function changed in one place changes everywhere; a button turns one use back into plain rules.
- Camp programs can have functions of their own kind.
- A saved game keeps your functions (save version 44); older saves are read without loss, and whatever cannot be read is named.

![The pick of actions with the group of functions](https://github.com/mariusznazar/screenshots/blob/86122b6392e0d1ae093fff17307b643a5bab688b/loop2/funkcje-w-programach/pick-functions.png?raw=true)
![A function unfolded on the screen of programs](https://github.com/mariusznazar/screenshots/blob/86122b6392e0d1ae093fff17307b643a5bab688b/loop2/funkcje-w-programach/unfolded-function-programy.png?raw=true)
![The list of functions](https://github.com/mariusznazar/screenshots/blob/c09edf25ce6d6036e49f91bf10b4f568fe4c5bce/loop2/funkcje-w-programach/funkcje-s10-desktop.png?raw=true)
![A map run on a phone, an inner rule named by its number](https://github.com/mariusznazar/screenshots/blob/e7ed78df4bd1b10152f78e84c5a03b5a7602fce5/loop2/funkcje-w-programach/slice-12-teraz-360.png?raw=true)
![The sentences about functions before a map run ends](https://github.com/mariusznazar/screenshots/blob/410efeb320dd25872f0358e4ba1ca1081a19693f/loop2/funkcje-w-programach/slice11-koniec-pytanie.png?raw=true)

### Underneath

A use runs exactly as if the rules of the function stood there, each under the condition of the use and its own; a test compares both forms of a program at the same random seed.

## For you to decide

### Needed from you

none

### Fix or let through

1. Three things were not tried by hand in a running game: a rule inside a function that is being carried out while another rule wins; a function in a fight or at the camp; and the new back button above a function, which reads "← Funkcja". If one looks wrong, a player sees it on first use; tests of the screens cover all three. Trying them now costs a session and a round of review; undoing it, nothing. A task costs a later session; undoing it, nothing. Letting it through costs nothing today and a later correction if something looks wrong. I recommend letting it through and trying them while you play, since tests hold all three. The weak point: a test does not see how a screen looks. Try them in this request, make a task of it, or let it through? The steps by hand:
   1. On the screen of programs turn a group of two rules into a function.
   2. Open that function from the list; the button above should read "← Funkcja" while you edit one of its rules.
   3. Start a map run with that program and unfold the row of the function; the rule being carried out should show no reason.
   4. Do the same with a camp program and a camp function.

2. An older fault, not of this change: on a phone, while a step of the tutorial stands, some rule rows are lower than a comfortable touch size or covered by the step. A player meets it in the first minutes of the game. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

3. **Decisions made for you by the advisor of the day, none confirmed by you:** unfolding a function is refused with a sentence where the joined condition would be too deep; a function used several times and changed during a map run gives one chronicle entry, under its first use; a function has an address of its own, so the back button works; where only a finished map run still uses a function, the sentence names "Zakończ" alone, not "Restart" as the task said, since a restart keeps the same program; and one sentence of the decision log got its missing exception (a click on the "!" mark also unfolds a row).
4. **Words and looks the task did not give, chosen by the cycle:** the sentences why a button is off; "Nie usuniesz: używa jej 1 program."; "Używa jej: …" for one, two and more users; a small triangle unfolds a row; "teraz" and "potem" stand on the folded row; lines under a folded row number a rule inside the function ("potem: 4."); a lost function is named "funkcja {name}"; the back button reads "← Funkcja"; the sentences about functions at saving and at "Zacznij od nowa", the messages about names and the description of a function.
5. **Two limits of behaviour:** an amber rule inside an unfolded function, while the use itself can start, starts no step of the tutorial hint; a saved game is not refused for naming a rule that was deleted while it was acting, since the game itself saves such a state.
6. **New rules in the decision log, written by the cycle:**
   - A function is a named list of plain rules, shared by all characters; it may be empty.
   - A use acts as if the rules of the function stood there, and everything that reads rules reads them.
   - Turning a group into a function moves its rules and leaves one rule in the group.
   - Unfolding one use into plain rules joins the conditions.
   - A used function cannot be deleted.
   - Saving a changed program as a new one makes new functions of the changed ones.
   - A function has a kind, and only programs of that kind use it.
   - In a map run a rule with a function is one row you can unfold, with the same signs as other rules.
   - Functions have a list of their own and can also be corrected in place inside a program.
   - The button that makes a function is visible from the start of the game.
   - "Programy" in "Zacznij od nowa" removes functions too.
   - Older rules about counts, numbering, the chronicle, judgings, the pick of actions, names, icons and lost things now cover functions as well.

## Cost

About 6 hours of agents' working time (under 3 without waiting for tools), 260 million tokens, most of them read from cache, on Sonnet 5.6 with Opus 5.6 for the planner, the risky slices and the reviews. 15 slices; six reviews of parts, one of the whole change and one of the closing step, with their fixes. The table of stages is in the record of the cycle, linked below.

## How to merge

Use a merge commit, not a squash or a rebase, so that the link to the record stays.

<details>
<summary>Po polsku</summary>

**Stan: gotowy** — na Twoją odpowiedź czekają dwa punkty z „Naprawić albo przepuścić”; bramką końcową jest przebieg CI wskazany niżej.

## Co zobaczysz

**Funkcja** to grupa reguł zapisana raz pod nazwą i używana w wielu programach jak jedna czynność.

- W edycji grupy przycisk robi z grupy funkcję; w grupie zostaje jedna reguła „gdy … zrób funkcję”.
- Lista czynności ma nową grupę z Twoimi funkcjami. Użycie ma własny warunek, reguły w środku zachowują swoje.
- W przejściu reguła z funkcją to jeden wiersz, który można rozwinąć. „Teraz”, „Potem” i kronika podają regułę ze środka numerem trzyczłonowym, np. 3.1.2.
- Ekran programów ma listę funkcji: zmiana nazwy, edycja, usuwanie (nie, gdy coś jej używa). Zmiana funkcji działa wszędzie; przycisk zamienia jedno użycie z powrotem w zwykłe reguły.
- Programy obozowe mogą mieć własne funkcje.
- Zapis gry przechowuje funkcje (wersja 44); starsze zapisy wchodzą bez strat, a to, czego nie da się odczytać, jest nazwane.

Pod spodem: użycie działa dokładnie tak, jakby reguły funkcji stały w tym miejscu; test porównuje obie postacie programu przy tym samym ziarnie losowania.

## Do Twojego rozstrzygnięcia

### Potrzebne od Ciebie

brak

### Naprawić albo przepuścić

1. Trzech rzeczy nikt nie sprawdził ręcznie w działającej grze: reguły z wnętrza funkcji wykonywanej, gdy wygrywa inna; funkcji w walce i w obozie; nowego przycisku „← Funkcja” nad funkcją. Jeśli coś wygląda źle, gracz zobaczy to przy pierwszym użyciu; testy ekranów obejmują wszystkie trzy. Sprawdzenie teraz kosztuje sesję i rundę przeglądu, zadanie na później — późniejszą sesję, przepuszczenie — dziś nic, a w razie błędu późniejszą poprawkę; cofnięcie żadnego wyboru nic nie kosztuje. Zalecam przepuścić i sprawdzić przy graniu; słaby punkt: test nie widzi, jak wygląda ekran. Sprawdzić w tym PR, zrobić z tego zadanie czy przepuścić? Kroki ręczne:
   1. Na ekranie programów zrób funkcję z grupy dwóch reguł.
   2. Otwórz funkcję z listy; przy edycji jej reguły przycisk u góry ma mówić „← Funkcja”.
   3. Zacznij przejście z tym programem i rozwiń wiersz funkcji; wykonywana reguła nie ma pokazywać powodu.
   4. Zrób to samo z programem i funkcją obozu.

2. Starsza usterka, nie z tej zmiany: na telefonie, gdy stoi krok samouczka, część wierszy reguł jest niższa niż wygodne pole dotyku albo zasłonięta krokiem. Gracz trafia na to w pierwszych minutach gry. Zrobić z tego zadanie?

### Przyjmujesz scalając

Scalenie przyjmuje te punkty; jeśli któryś nie pasuje, napisz który.

3. **Decyzje podjęte za Ciebie przez doradcę dnia, żadna niepotwierdzona:** „Rozwiń na reguły” jest wyłączone ze zdaniem, gdy połączony warunek byłby za głęboki; funkcja użyta kilka razy i zmieniona w przejściu daje jeden wpis kroniki, pod numerem pierwszego użycia; funkcja ma własny adres, więc działa przycisk „wstecz”; gdy funkcji używa tylko zakończone przejście, zdanie wymienia samo „Zakończ”, bez „Restart” z treści zadania, bo restart zachowuje ten sam program; jedno zdanie w dzienniku decyzji dostało brakujący wyjątek (kliknięcie znaku „!” też rozwija wiersz).
4. **Brzmienia i wygląd, których zadanie nie podało, wybrane przez cykl:** zdania, dlaczego przycisk jest wyłączony; „Nie usuniesz: używa jej 1 program.”; „Używa jej: …” dla jednego, dwóch i więcej użytkowników; wiersz rozwija mały trójkąt; „teraz” i „potem” stoją na zwiniętym wierszu; linie pod zwiniętym wierszem podają numer reguły w funkcji („potem: 4.”); utracona funkcja nazywa się „funkcja {nazwa}”; przycisk powrotu mówi „← Funkcja”; zdania o funkcjach przy zapisie i przy „Zacznij od nowa”, komunikaty o nazwach i opis funkcji.
5. **Dwie granice zachowania:** pomarańczowa reguła wewnątrz rozwiniętej funkcji, gdy samo użycie może ruszyć, nie uruchamia kroku podpowiedzi; zapis gry nie jest odrzucany za wskazanie reguły usuniętej w trakcie jej działania, bo gra sama taki stan zapisuje.
6. **Nowe reguły w dzienniku decyzji, spisane przez cykl:**
   - Funkcja to nazwana lista zwykłych reguł, wspólna dla wszystkich postaci; może być pusta.
   - Użycie działa tak, jakby reguły funkcji stały w tym miejscu, i wszystko, co czyta reguły, czyta też je.
   - Zrobienie funkcji z grupy przenosi jej reguły i zostawia w grupie jedną regułę.
   - Rozwinięcie jednego użycia w zwykłe reguły łączy warunki.
   - Używanej funkcji nie da się usunąć.
   - Zapis zmienionego programu jako nowego tworzy nowe funkcje ze zmienionych.
   - Funkcja ma rodzaj i używają jej tylko programy tego rodzaju.
   - W przejściu reguła z funkcją to jeden rozwijany wiersz z tymi samymi oznaczeniami co inne reguły.
   - Funkcje mają własną listę i można je też poprawiać na miejscu w programie.
   - Przycisk tworzący funkcję jest widoczny od początku gry.
   - „Programy” w „Zacznij od nowa” usuwa też funkcje.
   - Starsze reguły o licznikach, numeracji, kronice, ocenach, wyborze czynności, nazwach, ikonach i utraconych rzeczach obejmują teraz także funkcje.

## Koszt

Około 6 godzin pracy agentów (poniżej 3 bez czekania na narzędzia), 260 milionów tokenów, w większości z pamięci podręcznej, na Sonnet 5.6, a planista, ryzykowne kawałki i przeglądy na Opus 5.6. 15 kawałków; sześć przeglądów części, przegląd całości i przegląd kroku domykającego, wraz z poprawkami.

## Jak scalić

Zwykłym commitem scalającym, bez squash i rebase, żeby link do zapisu przebiegu nie zginął.

</details>

## Technical changes

- **The simulation:** functions, uses and their expansion (`src/browser/sim/program-functions.ts`, `function-acts.ts`, `function-copy.ts`), the program check, the game, the camp and the readers of rules.
- **The saved game, version 44:** `saved-game.ts` and the `carried-*.ts` modules; earlier versions carried, a function that cannot be read becomes a gone part in the rules that used it and is named in the notice.
- **The view:** the folded and unfolded row, editing in place, the pick group, the list on the screen of programs with its address, the sentences, the chronicle, the icon and plate colour.
- **Merges:** the parallel task of the cook's map was joined first as a local branch and then with `main`, which also brought the journey's world; conflicts were in the decision log, `programs.ts`, `rule-row.tsx` and one test. One fault at the seam was fixed (a folded function row gave a reason while its rule was under way).
- **Fixes of review findings:** commits `4330f7ef0`, `376632ad6`, `a283e651c`, `836e76cd2` and the correction of one sentence of D-1147 with its test (`8c89c0d4d`, `e018eef60`).

## Checks

- **The final gate** is the CI run on the last head of this request; its result is added here when it ends.
- **All tests on GitHub before the request opened:** run 52686362438 on `851c75e48` failed (three test files did not know the new screen), fixed; run 52691828910 on `a283e651c` passed; the run on the head before this request is linked in the record.
- **Not run on the agents' computer:** the full gate and whole test directories, as the task of the session said.
- **Review of a fix that failed:** the review of the fix of the closing step found one sentence of D-1147 too broad; the advisor of the day decided to correct it, and the correction was reviewed for that sentence and its test.
- **Walks in a real browser** (Chromium): making a function from a group, unfolding one use, the list and its address with reload and back, the end of a map run, the saving sentences, a save made by the code of `main` loaded by this code, the phone layout at 360 px. Not walked: a use under way while another rule wins, a fight, a camp function, Firefox and Edge.
- **Screenshots** use made-up accounts and stand in the screenshots repository.

## Foundation entries

All marked `the cycle's` unless a row of the plan gave the whole text.

- D-1140: a function is a named list of plain rules shared by all characters.
- D-1141: a use acts as if the rules of the function stood there.
- D-1142: what "Zrób z tego funkcję" does.
- D-1143: what "Rozwiń na reguły" does.
- D-1144: when a function cannot be deleted.
- D-1145: a changed function at a save as a new program.
- D-1146: kinds of functions.
- D-1147: the row of a rule with a function in a map run; narrows D-288, D-292, D-334, D-335 and D-500.
  - complies: "a rule with a function folded after the map run ended, until „Restart” or „Zakończ”"
  - violates: "the rules of the function standing unfolded on that screen with no act of the player"
- D-1148: where the player sees and changes functions.
- D-1149: "Zrób z tego funkcję" is visible from the start (row of the plan).
  - complies: "the button in the editing of a group of a new game"
  - violates: "the button hidden until the first solved map"
- D-1150: a reset of "Programy" removes functions.
- D-40: the plate of a use of a function.
  - complies: "the date of a row written in `text-label`; the button chosen in a group framed in `selected` with its text in `text-strong`, and the cell chosen in a picker framed in `selected`, the tile of the character picked in the card „Wyślij na wyprawę” among them; the tab chosen in its group shown by a line in `accent` at its bottom, its text in `text-strong`; a button under the pointer on the background `highlight`, its frame and its text role unchanged; the row of the program rule that wins now on `rule-winning`; the bar of a program rule whose condition does not hold in `condition-unmet`; on `highlight` at rest and under the pointer alike, lighter than the block it stands in, the clock in the header of the screen of a map run with no frame; in a bracket of a condition the frame of a row of a condition in the frame of a bracket, and that row on `highlight` under the pointer, darker than the bracket; the icon of a use of a function on `plate-function`"
  - violates: "the cell chosen in a picker framed in `accent`; the text of a disabled button written in `text-secondary`; the button chosen in a group shown by the background `highlight` alone; the row of the rule that wins now on `highlight`; `condition-unmet` used for the line between two sections; the clock of the screen of a map run with no background of its own; a control in a bracket of a condition framed in `control-border`; the frame of a bracket used for a control outside a bracket; the background of a plate under the icon of a thing or behind a text; `plate-function` under the icon of an action"
- D-90: rules stand in functions too.
  - complies: "every rule of a program standing in one of its rule groups"
  - violates: "a rule of a program standing outside every group"
- D-93: the count of a use is per use.
  - complies: "a saved program on Programy showing no count beside its rules"
  - violates: "„Wykonano 0×” beside each rule of a saved program"
- D-96: a lost function is named.
  - complies: "the card standing on a picture of the game, its sentence about the game read from the game's data; the sentence of a discarded saved game state in `warning`"
  - violates: "the sentence about the game written in the code of the view; the card on a plain background with no picture of the game; the sentence of a discarded saved game state in `text` or `danger`; a program with a gone thing of its trip plan left out of the notice"
- D-165: the number of a function.
  - complies: "a new function taking a number no function had"
  - violates: "a function told apart by its name"
- D-293: no time at a use, a time at each inner rule.
  - complies: "the time of its action in the row of each unfolded rule of a function"
  - violates: "a rule of a function with no time in its row"
- D-296: the button in the editing of a group.
  - complies: "in the phone layout at a page area 360 px wide a tap with no hold at the centre of a group's header and on its text opening the group and moving no group; the header holding its collapser at the start of the row and its text alone, save the mark a folded group may show (D-295), „Usuń z regułami” standing at the bottom of the editing of the group; the editing of a group standing in place of the list in the phone layout at a page area 360 px wide as in the computer layout; the button at the bottom of the editing of a group"
  - violates: "a tap at the centre of a group's header in the phone layout landing on its collapser and folding the group; in a header of two lines or more in the phone layout a strip above or below the collapser that is neither the collapser nor a part taking the tap of its own, so that a tap there folds the group; the button in the header of a group"
- D-309: signs of an attack inside a function.
  - complies: "in the minutes of an attack „Odskocz” under „Zdrowie poniżej 50 pkt” winning while the mage has 40 health, its row on `rule-winning`; the combat rule inside a function marked as winning"
  - violates: "the signs of an attack counted at the mage's full health; the row of the combat rule the turn would choose on `rule-running` or on `highlight`; the rules of a function left with their signs of the minute before the attack"
- D-990: a function with a resource the map lacks.
  - complies: "such a function taken into a rule, its rule passed over"
  - violates: "the edit refused for that function"
- Also changed to cover functions: D-23, D-92, D-126, D-131, D-164, D-166, D-169, D-171, D-172, D-206, D-281, D-290, D-291, D-292, D-308, D-310, D-334, D-335, D-386, D-439, D-440, D-442, D-527, D-546, D-547, D-991, D-992.
- Glossary: "function" added; "program rule", "content revision" and "editing of a rule" changed.
- Invariant added: `program-functions-as-rules`, held by a test.
- Styleguide rule added for the unfolding control of the row.
- Tests with new `decision:` lines: the function tests under `tests/sim/` and `tests/view/`; no invariant test was altered.

## Minor findings

- The pair of examples of D-296 keeps a part that a test now holds; a later comparison by hand reads it as untested (`foundations/decisions.md`, review of the closing step, 2).
- The new styleguide rule calls the unfolding control a triangle where the decision on the control gives a chevron (`guidelines/styleguide-browser-view.md`, same review, 3).

## Findings outside the task's scope

- An array with an own key `constructor` makes the load throw; no document from the server can hold one (`program-check.ts`, review of Slice 13).
- The limit of 64 KiB for a saved game with many functions was not measured (D-104; reviews of Slice 13 and of the whole change).
- On a phone, with a tutorial step standing, some rule rows are smaller than 48 px or covered (walk of Slice 12, also on `main` then).

## Course of the cycle

- **Task and sources:** the task "functions in programs" of the backlog, an independent task; frozen copy in the record.
- **Process pin:** `.the-way` at `9614d4fdd5249fff1970fb3b9b08330b78cdff22`, not moved.
- **Spec:** none; the task and its mockups settle the design.
- **Route:** planned, 15 slices.
- **Plan:** in the record.
- **Choices:** 15 rows in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** added by the next edit of this description.
</details>
