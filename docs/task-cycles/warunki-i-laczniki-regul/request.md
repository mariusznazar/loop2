**State: ready** — five items of *Fix or let through* below wait for your answer.

## What you will see

- The condition of a rule and of a rule group can join several conditions with „wszystkie” (all of them) or „którykolwiek” (any of them), and with brackets as deep as you like. You build it in the window from rows: „+ warunek”, „+ nawias”, „W nawias”, arrows that move a row, and buttons that delete a row or a bracket. You never type it.
- A new condition, „Mam co najmniej N szt.”, holds when the backpack has that many pieces of a thing or more. It comes with „Wytwórz”.
- The list of rules shows every condition on a line of its own, with „i” or „lub” in front, and the action under the conditions. A rule with one condition takes two lines now too.
- The editor is restyled so that groups, rules, conditions and actions are easier to tell apart, on a computer and at 360 px.
- A new „Zawsze” row added to a „którykolwiek” list makes the whole condition true until you pick another condition for it.
- Moving a row of a condition sets the streak and „Wykonano n×” of that rule to zero, although the rule acts as before.
- **Saved games are discarded.** After the merge, which deploys, every saved game of the previous version is thrown away and its player starts anew. The programs of a previous save can still be pulled in with the existing button; they need no translation.

Before and after (the same program on both sides):

| Screen | Before | After |
|---|---|---|
| Programy, computer | ![before](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-before-programy-1600.png?raw=true) | ![after](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-programy-1600.png?raw=true) |
| Map run, computer | ![before](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-before-przejscie-1600.png?raw=true) | ![after](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-przejscie-1600.png?raw=true) |
| Window of a rule, computer | ![before](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-before-okno-1600.png?raw=true) | ![after](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-okno-1600.png?raw=true) |
| Programy, 360 px | ![before](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-before-programy-360.png?raw=true) | ![after](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-programy-360.png?raw=true) |
| Map run, 360 px | ![before](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-before-przejscie-360.png?raw=true) | ![after](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-przejscie-360.png?raw=true) |
| Window of a rule, 360 px | ![before](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-before-okno-360.png?raw=true) | ![after](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-okno-360.png?raw=true) |

Joined conditions:

| State | Computer | 360 px |
|---|---|---|
| The list | ![list](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-zlozone-programy-1600.png?raw=true) | ![list](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-zlozone-programy-360.png?raw=true) |
| The window while a condition is composed | ![composing](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-skladanie-1600.png?raw=true) | ![composing](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-skladanie-360.png?raw=true) |
| The controls of an open row | ![controls](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-kontrolki-1600.png?raw=true) | ![controls](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-kontrolki-360.png?raw=true) |
| Three brackets deep | ![deep list](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-glebia-360.png?raw=true) | ![deep window](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-glebia-okno-360.png?raw=true) |

One line or two for a rule with one condition (two were chosen):

| Width | One line | Two lines |
|---|---|---|
| Computer | ![one](https://github.com/mariusznazar/screenshots/blob/1e76a4e4b657c0a54d178c09fb07e77241434b58/loop2/warunki-i-laczniki-regul/slice12-programy-1600-one-line.png?raw=true) | ![two](https://github.com/mariusznazar/screenshots/blob/1e76a4e4b657c0a54d178c09fb07e77241434b58/loop2/warunki-i-laczniki-regul/slice12-programy-1600-two-lines.png?raw=true) |
| 360 px | ![one](https://github.com/mariusznazar/screenshots/blob/1e76a4e4b657c0a54d178c09fb07e77241434b58/loop2/warunki-i-laczniki-regul/slice12-programy-360-one-line.png?raw=true) | ![two](https://github.com/mariusznazar/screenshots/blob/1e76a4e4b657c0a54d178c09fb07e77241434b58/loop2/warunki-i-laczniki-regul/slice12-programy-360-two-lines.png?raw=true) |

The pictures above were taken before the last fix, which changed one more thing on the phone: the pick under a row deep in brackets now takes the whole width.

![pick deep in brackets, 360 px](https://github.com/mariusznazar/screenshots/blob/3fdb2b01ecd289b0b64c0bf34007f83c4eda54b4/loop2/warunki-i-laczniki-regul/fix-telefon-wybor-w-czwartej-liscie.png?raw=true)

Where the look departs from the accepted mockup, and why:

- „+ warunek”, „+ nawias” and „+ reguła” look like ordinary buttons, not dashed: the dashed look is kept for „+ postać” alone.
- „+ reguła” stands at the left edge, not in the column of the rule texts: that column's position depends on the width of a glyph.
- Rows in the window span the width of their list instead of fixed 360 px boxes, and rows and switch use the buttons' text size.
- „(” has the colour of the condition, not the grey of „i” and „lub”.
- The condition in a rule's row is now in the main text colour, not the secondary one, since it is what you read.
- The indent stops growing after the fourth list; deeper lists in the window are labelled „poziom n”.

### Underneath

A condition is stored as before when it is a single one, and as a list with one connective when it joins several; the saved game's version rose.

## For you to decide

### Needed from you

none

### Fix or let through

1. Three things were never tried by hand: dragging a rule with the mouse into the larger space at the end of a group, the new editor in Firefox and Edge, and on a real phone. If one is wrong, you notice it the first time you do it. Trying them in this request costs a session and possibly a round of correction with review; undoing it, nothing. A task costs a later session; undoing it, nothing. Letting through costs nothing today. I recommend letting it through, since the 360 px measurement and the Chromium walk passed. Its weak point: a real phone and other browsers are exactly where a layout can differ. Check in this request, make a task, or let through?
   1. Open Programy with two groups and drag a rule to the end of the first group: it should land there.
   2. In Firefox or Edge, open a rule, add „+ warunek” and „+ nawias”: the window and the list should look like the pictures.
   3. On a phone, do the same: nothing should scroll sideways and every button should be easy to hit.
2. Two states were never seen in the running game, only in automated tests: the greyed „Mam co najmniej” when the character knows no thing for it, and the amber reason „jeszcze nieodkryte” on a rule whose joined condition names something undiscovered. A player reaches them rarely, mostly with programs pulled from a previous save. Seeing them needs a prepared game state and a session; undoing it, nothing. A task costs the same later; undoing it, nothing. Letting through costs nothing. I recommend letting it through, since tests hold both. Its weak point: a test does not see how the state looks. Check in this request, make a task, or let through?
3. If you press „W nawias” on a condition by mistake and the bracket then holds the whole condition, you cannot take the parentheses off: „Usuń nawias” is greyed there. The rule works the same; you can delete the rows and pick them again. Ways: (a) „Usuń nawias” takes off only the parentheses in this one case, costs a correction with review, and one button then does two things; (b) a new button „Zdejmij nawias”, costs a correction and one more control in the window; (c) leave it, costs nothing and may annoy now and then. Undoing any of them costs another correction. I recommend (a), the cheapest that keeps the meaning of the button everywhere else; its weak point is one button with two effects. Fix in this request as (a) or (b), make a task, or let through? (Minor findings, 1)
4. Two things seen on the map run screen are not from this change: the tutorial hint covers the header of the first group until you close it, and at 360 px a text of the world area measures wider than its box. Make a task of it? (Findings outside the task's scope, 3)
5. The reviewer of the whole change read the 12 decisions the change writes in full, and of some neighbouring decisions that it called relevant (colour roles, rule signs, streak resets, the chronicle, touch size, saves) only the binding sentences. A clash with their reasoning would surface later, in another task. Having a reviewer read them now costs one agent; undoing it, nothing. A task costs the same later; undoing it, nothing. Letting through costs nothing. I recommend letting it through, since the binding sentences are what rules. Its weak point: a reason behind a sentence can matter. Read them in this request, make a task, or let through?

### You accept by merging

Merging accepts these items; say which one does not suit you.

6. Saved games of the previous version are discarded at the deploy, as the project definition accepts. It also erases the marker kept in the test account's saved game, which a later check of backups may rely on.
7. A condition nested more than 100 brackets deep is not accepted, and „+ nawias” then does nothing. The task said the editor puts no limit; a program the game cannot read would lose the whole saved game, so the cycle kept a limit nobody will reach.
8. New or reworded entries of the foundation that you have not seen:
   - A new decision says how conditions are joined; it also says a condition too deep is refused.
   - The decision on numbers in conditions gets an exception: „Mam co najmniej” holds from its number up, unlike the others, which hold below it. Its numbers (1 to 50, 1 at first) and a test are added in the cycle's words.
   - The decision on how a rule is written says the indent stops after the fourth list.
   - The decision on colour roles lets the grey label colour also carry „i”, „lub” and „→”, with five wordings shortened.
   - The decision on shared controls names the two new delete buttons, and lost the words that named two of the forms as examples.
   - The glossary says a rule's condition may join several conditions.
9. Three tests of fixed rules changed so that they also check joined conditions and the new condition; none was loosened. Many tests that quote decisions were added or re-quoted.

## Cost

About 3 h 45 min of agent work (5 h 27 min with waiting for tools), 22 agents, about 540 million tokens, of which 529 million read from cache and 1.8 million written: opus 327 million, sonnet 135 million, haiku 78 million. One round of fixes after the review of the whole change; the other reviews passed at once. The table of stages is in the cycle record.

## How to merge

Merge with a merge commit, which keeps the commits, so that the link to the record survives. The foundation has waited for a review through 95 merges since the last one; the review is the skill `the-way-review-foundation`, started in a session in this repository, and it stands in your backlog as „Przegląd fundamentu loop2”. Nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — pięć pozycji w „Poprawić czy przepuścić” czeka na Twoją odpowiedź.

## Co zobaczysz

- Warunek reguły i grupy reguł może łączyć kilka warunków przez „wszystkie” albo „którykolwiek”, z nawiasami dowolnie głęboko. Składasz go w oknie z wierszy: „+ warunek”, „+ nawias”, „W nawias”, strzałki przestawiające wiersz i przyciski usuwające wiersz albo nawias. Nigdy nie wpisujesz go tekstem.
- Nowy warunek „Mam co najmniej N szt.” jest spełniony, gdy w plecaku jest co najmniej tyle sztuk rzeczy. Przychodzi razem z „Wytwórz”.
- Lista reguł pokazuje każdy warunek w osobnej linii, z „i” albo „lub” na początku, a czynność pod warunkami. Reguła z jednym warunkiem też zajmuje teraz dwie linie.
- Edytor ma nowy wygląd, tak żeby grupy, reguły, warunki i czynności łatwiej było odróżnić, na komputerze i przy 360 px.
- Nowy wiersz „Zawsze” w liście „którykolwiek” sprawia, że cały warunek jest spełniony, dopóki nie wybierzesz dla niego innego warunku.
- Przestawienie wiersza warunku zeruje serię i „Wykonano n×” tej reguły, choć reguła działa jak przedtem.
- **Zapisy gry przepadają.** Po scaleniu, które wdraża, każdy zapis poprzedniej wersji zostaje odrzucony i gracz zaczyna od nowa. Programy z poprzedniego zapisu dalej da się wciągnąć istniejącym przyciskiem; nie wymagają tłumaczenia.

Zrzuty przed i po, złożonych warunków i porównanie jednej linii z dwiema stoją w części angielskiej wyżej. Zrzuty powstały przed ostatnią poprawką, która zmieniła jeszcze jedno na telefonie: wybór pod wierszem głęboko w nawiasach zajmuje teraz całą szerokość (ostatni zrzut).

Odejścia od przyjętej makiety:

- „+ warunek”, „+ nawias” i „+ reguła” wyglądają jak zwykłe przyciski, nie są kreskowane: kreskowany wygląd należy tylko do „+ postać”.
- „+ reguła” stoi przy lewej krawędzi, nie w kolumnie tekstów reguł: położenie tej kolumny zależy od szerokości znaku.
- Wiersze w oknie mają szerokość swojej listy zamiast stałych 360 px, a wiersze i przełącznik używają rozmiaru tekstu przycisków.
- „(” ma kolor warunku, nie szary jak „i” i „lub”.
- Warunek w wierszu reguły ma teraz główny kolor tekstu, nie pomocniczy, bo to on jest czytany.
- Wcięcie przestaje rosnąć po czwartej liście; głębsze listy w oknie mają napis „poziom n”.

### Pod spodem

Pojedynczy warunek jest zapisany jak dawniej, a kilka warunków jako lista z jednym łącznikiem; wersja zapisu gry wzrosła.

## Do Twojej decyzji

### Potrzebne od Ciebie

brak

### Poprawić czy przepuścić

1. Trzech rzeczy nikt nie sprawdził ręcznie: przeciągnięcia reguły myszą w większy odstęp na końcu grupy, nowego edytora w Firefoksie i Edge oraz na prawdziwym telefonie. Jeśli coś nie działa, zauważysz to przy pierwszym użyciu. Sprawdzenie w tym PR to sesja i ewentualnie runda poprawek z przeglądem; cofnięcie: nic. Zadanie to sesja później; cofnięcie: nic. Przepuszczenie dziś nic nie kosztuje. Polecam przepuścić, bo pomiar przy 360 px i przejście w Chromium wyszły. Słaby punkt: telefon i inne przeglądarki to właśnie miejsca, gdzie układ bywa inny. Sprawdzić w tym PR, założyć zadanie czy przepuścić?
   1. Otwórz Programy z dwiema grupami i przeciągnij regułę na koniec pierwszej grupy: powinna tam wylądować.
   2. W Firefoksie albo Edge otwórz regułę, dodaj „+ warunek” i „+ nawias”: okno i lista powinny wyglądać jak na zrzutach.
   3. Na telefonie zrób to samo: nic nie powinno przewijać się w bok, a każdy przycisk powinno się łatwo trafić.
2. Dwóch stanów nikt nie widział w działającej grze, trzymają je tylko testy: wyszarzonego „Mam co najmniej”, gdy postać nie zna żadnej rzeczy dla niego, i bursztynowego powodu „jeszcze nieodkryte” przy regule, której złożony warunek wymienia coś nieodkrytego. Gracz trafi na nie rzadko, głównie z programami z poprzedniego zapisu. Obejrzenie wymaga przygotowanego stanu gry i sesji; cofnięcie: nic. Zadanie kosztuje to samo później; cofnięcie: nic. Przepuszczenie nic nie kosztuje. Polecam przepuścić, bo oba trzymają testy. Słaby punkt: test nie widzi, jak ten stan wygląda. Sprawdzić w tym PR, założyć zadanie czy przepuścić?
3. Jeśli przez pomyłkę naciśniesz „W nawias” i nawias obejmie cały warunek, nie da się zdjąć samych nawiasów: „Usuń nawias” jest tam wyszarzony. Reguła działa tak samo; możesz usunąć wiersze i wybrać je od nowa. Drogi: (a) „Usuń nawias” w tym jednym przypadku zdejmuje same nawiasy; koszt: poprawka z przeglądem, a jeden przycisk robi dwie rzeczy; (b) nowy przycisk „Zdejmij nawias”; koszt: poprawka i jedna kontrolka więcej w oknie; (c) zostawić; nic nie kosztuje, czasem zirytuje. Cofnięcie każdej to kolejna poprawka. Polecam (a), najtańszą, która wszędzie indziej zachowuje znaczenie przycisku; słaby punkt: jeden przycisk z dwoma skutkami. Poprawić w tym PR jako (a) albo (b), założyć zadanie czy przepuścić? (Minor findings, 1)
4. Dwie rzeczy widziane na ekranie przejścia nie pochodzą z tej zmiany: dymek samouczka zasłania nagłówek pierwszej grupy, dopóki go nie zamkniesz, a przy 360 px jeden tekst w obszarze świata mierzy się szerzej niż jego ramka. Założyć zadanie? (Findings outside the task's scope, 3)
5. Recenzent całej zmiany przeczytał w całości 12 decyzji, które zmiana zapisuje, a z sąsiednich, które sam nazwał istotnymi (role kolorów, znaki stanu reguł, zerowanie serii, kronika, cel dotyku, zapisy), tylko zdania wiążące. Zderzenie z ich uzasadnieniem wyszłoby później, w innym zadaniu. Doczytanie teraz to jeden agent; cofnięcie: nic. Zadanie kosztuje to samo później; cofnięcie: nic. Przepuszczenie nic nie kosztuje. Polecam przepuścić, bo obowiązują zdania wiążące. Słaby punkt: uzasadnienie bywa ważne. Doczytać w tym PR, założyć zadanie czy przepuścić?

### Przyjmujesz scalając

Scalenie przyjmuje te pozycje; napisz, która Ci nie pasuje.

6. Zapisy gry poprzedniej wersji przepadają przy wdrożeniu, jak przyjmuje definicja projektu. Kasuje to też znacznik w zapisie konta testowego, na którym może polegać późniejsze sprawdzenie kopii zapasowej.
7. Warunek zagnieżdżony głębiej niż 100 nawiasów nie jest przyjmowany i „+ nawias” nic wtedy nie robi. Zadanie mówiło, że edytor nie ogranicza głębokości; program, którego gra nie odczyta, kasowałby cały zapis, więc cykl zostawił granicę, do której nikt nie dojdzie.
8. Nowe albo przeredagowane wpisy fundamentu, których nie widziałeś/widziałaś:
   - Nowa decyzja mówi, jak łączy się warunki; mówi też, że warunek zbyt głęboki jest odrzucany.
   - Decyzja o liczbach w warunkach dostaje wyjątek: „Mam co najmniej” jest spełniony od swojej liczby w górę, inaczej niż pozostałe, spełnione poniżej niej. Jego liczby (od 1 do 50, na start 1) i test dopisane są słowami cyklu.
   - Decyzja o pisaniu reguły mówi, że wcięcie przestaje rosnąć po czwartej liście.
   - Decyzja o rolach kolorów pozwala, żeby szary kolor etykiet niósł też „i”, „lub” i „→”; pięć sformułowań skrócono.
   - Decyzja o wspólnych kontrolkach wymienia dwa nowe przyciski usuwania i straciła słowa, które wymieniały dwa formularze jako przykłady.
   - Słownik mówi, że warunek reguły może łączyć kilka warunków.
9. Trzy testy stałych reguł zmieniły się tak, że sprawdzają też warunki złożone i nowy warunek; żaden nie został poluzowany. Doszło albo zmieniło cytat wiele testów, które cytują decyzje.

## Koszt

Około 3 h 45 min pracy agentów (5 h 27 min z czekaniem na narzędzia), 22 agentów, około 540 milionów tokenów, z czego 529 milionów odczytanych z pamięci podręcznej, a 1,8 miliona wygenerowanych: opus 327 milionów, sonnet 135 milionów, haiku 78 milionów. Jedna runda poprawek po przeglądzie całej zmiany; pozostałe przeglądy przeszły od razu. Tabela etapów jest w dzienniku cyklu.

## Jak scalić

Commitem scalającym, który zachowuje commity, żeby odnośnik do dziennika przetrwał. Fundament czeka na przegląd od 95 scaleń od ostatniego; przegląd to skill `the-way-review-foundation`, uruchamiany w sesji w tym repozytorium, i stoi już w Twoim backlogu jako „Przegląd fundamentu loop2”. Nic w tym PR na niego nie czeka.

</details>

## Technical changes

- The data and simulation gained the condition „Mam co najmniej” (`src/browser/sim/data/conditions.ts`, `program.ts`, `programs.ts`, `understanding.ts`) and the form `{ connective, parts }` of a joined condition, with its check, depth bound, holding and repertoire reading.
- The editor: pure edits of a joined condition (`src/browser/view/condition-edits.ts`), the window field (`condition-field.tsx`), the list rows in lines (`rule-list.tsx`, `rule-sentence.ts`, `program-panel.css`); `program-editor.ts` and `rule-panel.tsx` were split first, with no change of behaviour.
- The saved game's version rose from 20 to 21 (`saved-game.ts`); the previous-save reader is unchanged.
- The balance instrument's description words a joined condition (`balance/describe.mjs`).
- The fix after the review of the whole change (ff15a786, 3641b91e, 88165456, 8362b317) closed the blocking finding on the indent in D-288 and 14 of 15 Minor findings; the return step (28d05756, b8148847) strengthened three tests and named the tests in the decisions' verification.

## Checks

- The final gate is the CI run on the last head of this request; its result is added here once it ends. The cycle ran no whole gate on its own system.
- Failing tests before the change: none, from the CI result of request #210 (head df7a41ce), whose tree the base 2db16d16 holds; no gate was run on the base.
- Node tests with two files at a time after a build at de129b92: 4550 of 4550; every file of `tests/quality/` passed. Run before the fix; the fix and the return step ran focused tests only. An earlier run at 0735066e failed one test, `tests/sim/craft-and-tend.test.mjs`, fixed by the next slice.
- Foundation check and instruction check: 0 errors (reviewer of the return step, b8148847).
- StrykerJS on the changed simulation lines at de129b92: 224 mutants, 13 survived, one a real gap, closed by the fix.
- No full `progression` measurement: the reference programs, curves, prices and healing did not change.
- Own-work checks: each slice, the fix and the return step name the requirement most likely missed and what showed it, in their reports in the record.
- Walks in the running game at both layouts: done by the slices that change a screen; not walked: the items 1 and 2 of *Fix or let through*; a player's reveal of „Mam co najmniej” by playing (a composed state was used); a real save of version 20 (a hand-written one was sent through the save request).
- Screenshots: on the branch `loop2/warunki-i-laczniki-regul` of `mariusznazar/screenshots`.
- Form check and private paths of this description: exit 0. Checks of the record's copy are added with its link.
- Working copies left: none. Directories of earlier tasks left standing: none.

## Foundation entries

- D-491 (new, the cycle's): a condition may join conditions of the closed list in lists with one connective each, a list in a list being a bracket, built from the list and never typed; one too deep to read is refused. Added pair of examples, kept until a test holds it — complies: „a condition picker listing the conditions of the closed list, each with the resource and the whole number it takes; a condition on the character's temperature taking 36.5, a number with tenths, from a number field of the picker”; violates: „a text field taking a condition as an expression; a kind of condition added to the closed list that takes a formula as text”.
- D-376 (the cycle's): numbered conditions hold below their number, except „Mam co najmniej”, 1 to 50 and 1 at first, which holds from its number up.
- D-288 (row 2, row 4, row 19; the cycle's for the indent sentence): the field „Warunek” is a list whose rows are bracketed, moved and deleted in the window, and the list of rules shows conditions in lines, indented up to the fourth list.
- D-40 (the cycle's): `text-label` also colours „i”, „lub” and „→”; five wordings of its first paragraph shortened.
- D-44 (the cycle's): „Usuń warunek” and „Usuń nawias” are destructive buttons; the words „„Nie pamiętam hasła” and „Ustaw nowe hasło” included,” left a sentence that still says every form.
- „program rule” of the glossary (the cycle's): a rule's condition may join several conditions by AND and OR.
- D-23 (row 2 of the plan, per *To do* 9): the sentence on the closed list moved to D-491; rule groups still stand one level deep.
- D-121 (row 8): the event that brings „Wytwórz” brings „Mam co najmniej”.
- D-126 (row 10), D-127 (row 11): a rule or group any part of whose condition lies outside the repertoire is passed over whole.
- D-289 (row 13): „Mam co najmniej” with no target stands greyed with „nie znasz jeszcze celu”.
- D-290 (row 9): its cell stands right after „Zapas poniżej”.
- D-306 (row 3): each row opens condition, number, target, then the window of a rule goes to the action.
- D-423 (row 7): a new „Mam co najmniej” starts with Patyk where known.
- D-401: no sentence; an old condition is read as it stands (row 12, held by a test).
- Settlements in data: row 5 in `src/browser/sim/data/conditions.ts`.
- Changed invariant tests: `tests/invariants/test_program_closed_lists.py`, `tests/invariants/test_program_rule_pick.py`, `tests/invariants/test_simulation_inputs.py`; invariants `program-closed-lists` and `program-rule-pick` keep their words. No surface and no *Violated* mark changed.
- Tests holding a decision's sentence by a `decision:` line were added or re-quoted in the test files of `tests/sim/`, `tests/view/` and `tests/balance/` the change touches.

## Minor findings

1. A bracket holding the whole condition cannot be taken off: after „W nawias”, „Usuń nawias” stands off there (`src/browser/view/condition-edits.ts:386-407`, `condition-field.tsx:480-518`). Contested by the fix, with three ways in `reports/author-fix-report.md`.
2. The sentence the fix added to D-288 on where the indent stops sits in the paragraph about the list's rows, though it governs the window paragraph too; found by the review of the fix.
3. A test comment still says D-306 names as a violation something the return step removed from it (`tests/view/condition-window.test.mjs:355`); found by the review of the return step.

## Findings outside the task's scope

1. A rule's number, time and count stand in the grey label colour, whose meaning in the colour-role decision does not name numbers; so already before the task (review of the fix).
2. Three mutants survive in lines of `src/browser/sim/understanding.ts` this change did not alter (about lines 376, 738, 739; review of the whole change).
3. Seen on the map run screen and not from this change: the tutorial hint covers the header of the first group until closed, and at 360 px a text of the world area measures wider than its box (walks of slices 9 and 11, and a later one).

## Course of the cycle

- **Task and sources:** loop2 conditions and connectives of rules; plan item `warunki-i-laczniki-regul` of the project 3 plan; frozen task of 2026-12-10, definition fingerprint 46c8f5ca.
- **Process pin:** `c81d2fa3`.
- **Spec:** none; the task left only ways of making what it settles and choices of look bounded by the accepted mockup.
- **Route:** planned slices; the change was too large for one agent.
- **Plan:** 14 slices after one split of a slice that measured too large; a foundation step first.
- **Choices:** 31 rows of the questions table in the record.
- **Blocking findings left:** none.
- **Record:** added by its commit's SHA after it is committed.
