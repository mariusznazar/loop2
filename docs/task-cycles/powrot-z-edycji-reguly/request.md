**State: ready** — reviewed and ready to merge once CI passes; item 1 and item 2 below wait for your answer.

## What you will see

When you close the editing of a rule or a group, the list of rules stands where you left it. If the row you return to would not be seen whole there, it stands in the middle of the window. What you created or changed has a thin amber frame for about a second. Where you deleted a rule or a group, an amber line shows for about a second. An editing with no change shows nothing. With the system's setting for reduced motion the frame and the line do not fade. It works on the screen of programs, on the screen of a map run and in the rules of a function, on a computer and on a phone.

![The frame on a changed rule, computer](https://github.com/mariusznazar/screenshots/blob/126b979c06d7ff2427109b4af907bfc6fdb3bebc/loop2/powrot-z-edycji-reguly/komputer-przejscie-ramka.png?raw=true)
![The line after a deletion, computer](https://github.com/mariusznazar/screenshots/blob/126b979c06d7ff2427109b4af907bfc6fdb3bebc/loop2/powrot-z-edycji-reguly/komputer-programy-linia.png?raw=true)
![The frame, phone](https://github.com/mariusznazar/screenshots/blob/126b979c06d7ff2427109b4af907bfc6fdb3bebc/loop2/powrot-z-edycji-reguly/telefon-przejscie-ramka.png?raw=true)
![The line in an emptied group, phone](https://github.com/mariusznazar/screenshots/blob/126b979c06d7ff2427109b4af907bfc6fdb3bebc/loop2/powrot-z-edycji-reguly/telefon-programy-pusta-grupa.png?raw=true)

### Underneath

The screen remembers where the list stood and what the rule looked like as the editing opened, and compares both as you close it. The saved game does not change.

## For you to decide

### Needed from you

none

### Fix or let through

1. Three things were not looked at on screen: the frame while a step of the tutorial stands over the list, the reason „tu nie pasuje” inside an unfolded function during a map run on a computer (it was seen on a phone), and everything on a real phone. If one of them looks wrong, a player sees it in the first such moment. Checking now costs you a few minutes of play; a fix found that way costs one more round with its review; undoing it, nothing. Making a task of it leaves them unchecked until someone plays; undoing it, nothing. Letting it through accepts that risk; undoing it, a later correction. I recommend letting it through and looking while you play on the phone, since the same frame and list were checked in every other case. Its weak point: the tutorial is what a new player sees first. Check it in this request, make a task of it, or let it through?
   The steps of the check by hand:
   1. Open the game on your phone and open a program with several rules and a group.
   2. Change a rule near the bottom of the screen and close the editing: the list should not jump, and the rule should have an amber frame for about a second.
   3. Delete a rule in the middle: a short amber line should show where it stood.
   4. On a new account, do the same while the tutorial shows a step: the frame should still be seen.

   (Checks, 2)
2. On a phone, during a map run, the heading of a group takes two lines or three depending on its count of rules, so a row below it can move by one line when a rule is added, although the list itself stands still. A player adding a rule would see the screen shift slightly. Fixing it now costs one more round with its review; undoing it, nothing. Making a task of it costs a later session; undoing it, nothing. I recommend making a task, since it is the layout of the heading and not of this change. Its weak point: you asked for the screen to stay where it was. Make a task of it? (Findings outside the task's scope, 1)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

3. „The middle of the window” means the middle of the part below the bars held at the top, not of the whole window, so the row stands in the middle of what you actually see.
4. A rule changed inside a folded function is framed at the row where the program uses the function, since the changed row is not drawn. The other way was no frame at all.
5. A copied group comes to the middle by its heading, not as a whole, since a long group does not fit the window.
6. An editing that closes while its screen is hidden (you deleted the same rule from the map run and saved) shows no frame and no line when you come back. Drawing them there would let them run out unseen.
7. The tests that checked the old scrolling were changed to the new behaviour: the ones of the two sentences on the folding of groups after an editing and on the amber colour, and one on copying got a citation.

## Cost

About 2 hours 20 minutes of agent work, most of it waiting for tests and the browser. The author and the reviewers ran on Opus 5.6, the orchestrator on Sonnet 5.6; about 33 million tokens, of which 31 million read from cache. One round of fixes after review. [The table of stages](https://github.com/mariusznazar/loop2/blob/f76da83abcf27d43672248ec256a59ddb0e5ef1d/docs/task-cycles/powrot-z-edycji-reguly/stages.md) is in the record of the cycle. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them.

## How to merge

Merge with a merge commit, so that the link to the record of the cycle keeps working.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — po przeglądzie, do scalenia po zielonym CI; punkty 1 i 2 czekają na Twoją odpowiedź.

## Co zobaczysz

Gdy zamkniesz edycję reguły albo grupy, lista reguł stoi tam, gdzie ją zostawiłeś. Jeśli wiersza, na który wracasz, nie widać tam w całości, staje na środku okna. To, co utworzyłeś albo zmieniłeś, ma przez około sekundę cienką bursztynową ramkę. Po usuniętej regule albo grupie przez około sekundę widać bursztynową linię. Edycja bez zmiany nic nie pokazuje. Przy ustawieniu „ogranicz ruch” ramka i linia nie wygasają płynnie. Działa na ekranie Programy, na ekranie przejścia i w regułach funkcji, na komputerze i na telefonie. Zrzuty ekranu są wyżej.

### Pod spodem

Ekran zapamiętuje, gdzie stała lista i jak wyglądała reguła przy otwarciu edycji, i porównuje to przy zamknięciu. Zapis gry się nie zmienia.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić albo przepuścić

1. Trzech rzeczy nikt nie obejrzał na ekranie: ramki, gdy nad listą stoi krok samouczka; powodu „tu nie pasuje” w rozwiniętej funkcji podczas przejścia na komputerze (na telefonie był widziany); wszystkiego na prawdziwym telefonie. Jeśli któraś wygląda źle, gracz zobaczy to przy pierwszej okazji. Sprawdzenie teraz to kilka minut gry, a ewentualna poprawka to jedna runda z przeglądem; cofnięcie nic nie kosztuje. Zadanie zostawia je niesprawdzone, aż ktoś zagra; cofnięcie nic nie kosztuje. Przepuszczenie oznacza zgodę na to ryzyko, a cofnięcie to późniejsza poprawka. Radzę przepuścić i popatrzeć przy okazji gry na telefonie, bo tę samą ramkę i listę sprawdzono we wszystkich pozostałych przypadkach. Słaby punkt: samouczek widzi nowy gracz jako pierwszy. Sprawdzić w tym PR, zrobić zadanie, czy przepuścić?
   Kroki sprawdzenia:
   1. Otwórz grę na telefonie i program z kilkoma regułami i grupą.
   2. Zmień regułę przy dole ekranu i zamknij edycję: lista nie powinna skoczyć, a reguła powinna mieć przez około sekundę bursztynową ramkę.
   3. Usuń regułę ze środka: w jej miejscu powinna mignąć bursztynowa linia.
   4. Na nowym koncie zrób to samo, gdy samouczek pokazuje krok: ramkę nadal powinno być widać.
2. Na telefonie podczas przejścia nagłówek grupy zajmuje dwie albo trzy linie zależnie od liczby reguł, więc po dodaniu reguły wiersz pod nim może przesunąć się o linię, choć lista stoi. Gracz zobaczy lekkie drgnięcie. Poprawka teraz to jedna runda z przeglądem, zadanie to osobna sesja później; cofnięcie obu nic nie kosztuje. Radzę zrobić zadanie, bo to układ nagłówka, nie tej zmiany. Słaby punkt: prosiłeś, żeby ekran stał w miejscu. Zrobić zadanie?

### Przyjmujesz przez scalenie

Scalenie przyjmuje te punkty; jeśli któryś nie pasuje, powiedz który.

3. „Środek okna” to środek części pod paskami przypiętymi u góry, czyli tego, co naprawdę widzisz.
4. Reguła zmieniona w zwiniętej funkcji dostaje ramkę na wierszu, w którym program używa tej funkcji, bo jej własnego wiersza nie widać. Inaczej nie byłoby ramki wcale.
5. Skopiowana grupa staje na środku nagłówkiem, nie całością, bo długa grupa nie mieści się w oknie.
6. Edycja zamknięta na ukrytym ekranie (usunąłeś tę samą regułę na przejściu i zapisałeś) nie pokazuje po powrocie ramki ani linii, bo minęłyby niewidziane.
7. Testy starego przewijania zmieniono na nowe zachowanie: te dwóch zdań o zwinięciu grup po edycji i o bursztynowym kolorze, a jeden o kopiowaniu dostał przypis.

## Koszt

Około 2 godzin 20 minut pracy agentów, głównie czekanie na testy i przeglądarkę. Autor i recenzenci pracowali na Opusie 5.6, prowadzący na Sonnecie 5.6; około 33 mln tokenów, z czego 31 mln z pamięci podręcznej. Jedna runda poprawek po przeglądzie. [Tabela etapów](https://github.com/mariusznazar/loop2/blob/f76da83abcf27d43672248ec256a59ddb0e5ef1d/docs/task-cycles/powrot-z-edycji-reguly/stages.md) jest w zapisie cyklu. Katalogi wcześniejszych zadań stoją, bo skrypt nie mógł stwierdzić, że są zbędne; nic tu na nie nie czeka.

## Jak scalić

Scal commitem scalającym, żeby link do zapisu cyklu dalej działał.

</details>

## Technical changes

- The return of the list and the marks: `src/browser/view/list-return.ts`, `list-place.ts`, `change-marks.tsx` (new), `open-rule.ts`, `rule-list.tsx`, `rule-row.tsx`, the function files and `program-panel.css`, so the player keeps their place and sees what changed (commit 193e1e15c).
- A list on a hidden screen no longer scrolls the page or takes the focus, which would have thrown the map run's page to another place (commit db41ba21d).
- Decisions D-1220 and D-1221, the changed D-350 and D-499 and the styleguide rule (commits 5c795a486, b17b63f2a).
- The current main, with the map of Zbocze, is merged in (9a77a8968); only the decision log changed on both sides and merged without conflict.

## Checks

1. The full gate is the CI run on the last head; its result is written here once it ends. It was not run on the author's computer.
2. Not looked at on screen: the frame under a step of the tutorial, the reason „tu nie pasuje” in an unfolded rule on the computer layout, a real phone, a browser other than Chromium. The reviewer's own browser look was partial; the author's walk covered the rest of the cases on both layouts.
3. One test of the gate, the selection of the Node tests, timed out here on its own 60 s limit, twice, and passed with a longer limit in about 100 s, with and without the new test file. CI decides.
4. After the merge of main: build and the seven view test files of the panel, 187 pass, exit 0; `foundation_check.py` 0 errors; `check_instructions.py` 0 errors.
5. Description form check and private path check: exit 0. On the record copy: private paths exit 0, image files exit 0, process remarks exit 0; one run each.
6. Directories of earlier tasks kept: `druga-mapa-z-potrawa` (task/druga-mapa-z-potrawa, uncommitted changes), `testy-karty-i-python` (task/testy-karty-i-python, uncommitted changes), `base` (detached, a base copy), `walka-z-zapowiedzia` (task/walka-z-zapowiedzia, commits not on origin).

## Foundation entries

- D-1220, row 1: once an editing closes, the list of rules stands where the player last saw it, and what would not be seen whole there goes to the middle of the window.
- D-1221, row 2: as the player closes an editing, an amber frame for about a second shows what was created or changed in it, an amber line shows where something was deleted, and an editing with no change shows nothing.
- D-350, changed as the task gives: groups come back folded as they were; the place of the list is D-1220's.
- D-499, changed as the task gives: the amber colour gains one use, the short mark of what the player has just changed or deleted in a program.
- Tests holding decision sentences were altered: those of D-350 and D-499 to the new wording, and one on copying now cites D-987.

## Minor findings

From the review of the return step, not fixed:

1. D-1221 only implies, and does not say, that an editing closed by the question „Zapisać, odrzucić, wrócić?” or by showing another program marks nothing; no test holds these two cases. `foundations/decisions.md`, D-1221, first sentence.
2. A new assertion requires a line on a shown screen when a rule is taken away from outside, a case D-1221 does not give. `tests/view/rule-return.test.mjs:534`.

## Findings outside the task's scope

1. On a phone during a map run the header of a group goes from three lines to two when its count changes from „20 reguł” to „21 reguł”, so a row can move by 23 px although the list stands still. Found by the author's walk, not changed.

## Course of the cycle

- **Task and sources:** bring the list back in place after an editing and mark what changed; independent task, frozen as of 2026-12-30.
- **Process pin:** d1746f45.
- **Spec:** none, the task leaves no open design choice.
- **Route:** one author without a plan, on the strongest class, since the change needs design of what the screen remembers.
- **Plan:** none.
- **Choices:** 4, in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** [the record of the cycle](https://github.com/mariusznazar/loop2/tree/f76da83abcf27d43672248ec256a59ddb0e5ef1d/docs/task-cycles/powrot-z-edycji-reguly)
