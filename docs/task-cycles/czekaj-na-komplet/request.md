**State: ready** — the change is complete and reviewed; items 1 to 4 below wait for your answer, and what you only accept by merging waits for nothing.

## What you will see

A program's list of things to take now has a switch: enter with what there is (as before, and the choice of every existing program), or wait for the whole set.

With the switch on "wait for the whole set":

- A manual entry is not possible while something is missing: the button is inactive and the sentence under it says what is missing. The same holds for "Restart" in the end window.
- An earning loop started or continued without the whole set waits: the character stays at the camp, works there as any character at the camp does, and sets off by itself once the chest holds everything.
- The card of a waiting character, the screen of the character and the report after an absence say how long it has been waiting, what is missing, and which program in the team makes or brings each missing thing. Where the camp itself uses a missing thing, a hint says to keep at least so many.

![The switch above the list of things](https://github.com/mariusznazar/screenshots/blob/2332fa551ce6810fef094befe579de3e26fadcab/loop2/czekaj-na-komplet/slice12-switch-computer.png?raw=true)

![The card of a waiting character](https://github.com/mariusznazar/screenshots/blob/e8d99667a22a562f15af677fea3f0bb4b788a586/loop2/czekaj-na-komplet/slice17-card-computer.png?raw=true)

![The screen of a waiting character on a phone](https://github.com/mariusznazar/screenshots/blob/9d6bdb46f373e60c25e11e8c300d4069c7500020/loop2/czekaj-na-komplet/slice18-screen-phone.png?raw=true)

![The report after waiting](https://github.com/mariusznazar/screenshots/blob/44eb9d38580ac16e4c7d8d78a45005732aacf2a8/loop2/czekaj-na-komplet/report-after-waiting.png?raw=true)

### Underneath

The saved game takes a new version, 40; saves of older versions are carried over, with every program set to "enter with what there is".

## For you to decide

### Needed from you

1. Part of one test-quality check was not run, and the product lets it be skipped only with your consent. The check breaks the game's computing code in small ways and looks whether a test notices. You would feel a gap only later, as a fault that the tests let through. It ran on the parts that decide waiting: when a loop starts waiting, when the set is complete for a waiting character, how an absence is counted and how a waiting loop is read from a save; every weakness it found there that mattered has a test now. It did not run on the refusal of a manual entry, the judging of a program, the other parts of the loop and of the camp, the older-save carrying beyond the waiting loop, and the rest of the changed computing code. Ways: let it through, which costs nothing now and leaves that risk, and a later run can still be made; or run it on the rest in this request, which takes some hours of a busy computer and a further review of any tests it asks for. Recommendation: let it through, because the deciding parts were checked and the whole change was reviewed; its weak point is that the rest was judged by reviewers' reading and hand-made breaks only. Do you consent to skipping the rest, or should it run? (Checks, 4)

### Fix or let through

2. A button that should stay in sight does not. A player with three characters and a character with several rules it will not carry out, on a screen of 1280 by 720, has to scroll the send card to reach the main button, as before this change. The task allowed leaving it where only a rebuild of the card would fix it, and that is what was measured. Ways: rebuild the card now, a further round with its review and a look in the browser; make a task of it; or let it through, at no cost beyond the scroll. Recommendation: let it through, because the scroll is small and the card's order is settled by the task; its weak point is that the player meets the scroll exactly when something is wrong with the program. Do it in this request, make a task of it, or let it through?
3. Two smaller things you may notice. In the end window, "Zakończ" stands lower than "Restart" while the sentence of the missing things stands (seen by reading the code, not in a browser). And with twelve characters that never wait, catching up a long absence takes 6 to 7 seconds, over the 5 the product sets; this was so before the change. Ways: fix in this request (the first is a small round with its review; the second is a change of its own), make a task of each, or let them through. Recommendation: make a task of the second and let the first through; the weak point is that the slow catch-up stays until that task is done. Which? (Minor findings, 1; Findings outside the task's scope, 1)
4. One check took long: the test-quality check of item 1 ran for 47 minutes on your computer. No task in the backlog speeds it up. A task "Speed up the mutation check of the simulation" could take it; whether it can run in more processes is known only in part, since it already runs in two here and the testing rules name four. Make a task of it?

### You accept by merging

Merging accepts these items; say which one does not suit you.

5. The sentence of the missing things stands directly under the main button, and the line "Wejdzie: …" does not stand while the set is incomplete. On a phone's bottom bar both the missing things and the note of unusable rules stand.
6. The hint "keep at least so many" stands also when the chest holds none of the thing, worded "once the thing is in the chest, set …". Lighting a fire counts as the camp using a thing. Both answers came from the day advisor's session, not from you.
7. A run that ends and finds the set incomplete turns into waiting at once; the set is checked at the end of each run.
8. A loop that waited and was then stopped by the character's death does not say in the report how long it waited, since the report's words for a stopped loop are fixed. On a phone, "Zatrzymaj" stands below the lines of waiting on the character's screen.
9. A character whose loop waits counts as at the camp everywhere, so three earlier rules about characters at the camp now cover it too, among them the step of the tutorial that asks to send a character.
10. Entries of the product's record that you did not see in the task document, each with what it says: the card of sending shows a waiting program's missing things under an inactive button (a new entry); starting a loop without the set starts it waiting and judges the whole set; a waiting loop shows its time, the missing things, who makes them and the camp hint; a waiting character looks as one at the camp and keeps "Zatrzymaj"; it stands at the fire in the picture; its tile says it waits for the set; gear may be changed while it waits; the sentence about the loop does not stand above the gear then; a branch rank bought or taken back acts at once; closing a waiting loop of a carried game pays its practice; throwing things out may make a loop wait; the switch stands above the list and new and old programs have "enter with what there is"; the game saves when a waiting character sets off.
11. Tests that hold sentences of the record were added and altered with the change, and older tests of saved games now name version 40. No rule the product must always keep lost its test.

## Cost

About 7 hours of wall time with 36 agents; 281 million tokens, 269 million of them read from cache (Claude Sonnet 229 million, Opus 42, Haiku 10). Reviews: four slices had their own review, then the whole change, the fix, the record step, the merge of the main branch and the last tests; two reviews failed and passed after a fix. The table of stages is in the record linked below.

## How to merge

Merge with a merge commit, so that the commits stay and the record of the cycle stays reachable by its commit.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana jest kompletna i przejrzana; punkty 1–4 czekają na Twoją odpowiedź, a to, co przyjmujesz samym scaleniem, nie czeka na nic.

## Co zobaczysz

Lista „Zabierz” w programie ma przełącznik: wejście z tym, co jest (jak dotąd, i tak mają wszystkie istniejące programy), albo czekanie na komplet.

Przy czekaniu na komplet:

- Ręczne wejście nie jest możliwe, dopóki czegoś brakuje: przycisk jest nieaktywny, a zdanie pod nim mówi, czego brakuje. Tak samo „Restart” w oknie końca.
- Pętla zarobkowa puszczona albo kontynuowana bez kompletu czeka: postać jest w obozie, pracuje jak każda postać w obozie i sama rusza, gdy w skrzynce jest wszystko.
- Karta czekającej postaci, ekran Postać i raport po nieobecności mówią, jak długo czeka, czego brakuje i kto w drużynie według programów robi albo przynosi każdą rzecz. Gdy obóz sam zużywa brakującą rzecz, podpowiedź mówi, żeby zostawić co najmniej N.

Zapis gry ma nową wersję 40; starsze zapisy są przenoszone, a programy dostają „wchodź z tym, co jest”.

## Do Twojej decyzji

### Potrzebne od Ciebie

1. Nie przeszła część jednego sprawdzianu jakości testów, a produkt pozwala go pominąć tylko za Twoją zgodą. Sprawdzian psuje po kawałku kod liczący grę i patrzy, czy testy to zauważą (StrykerJS). Lukę poczułbyś dopiero później, jako błąd przepuszczony przez testy. Przeszedł na tym, co decyduje o czekaniu: kiedy pętla zaczyna czekać, kiedy komplet czekającej postaci jest gotowy, doliczanie nieobecności i odczyt czekającej pętli z zapisu; istotne braki, które tam znalazł, mają już test. Nie objął odmowy ręcznego wejścia, oceny programu, pozostałych części pętli i obozu ani reszty zmienionego kodu. Drogi: przepuścić (nic nie kosztuje, ryzyko zostaje, przebieg można zrobić później) albo puścić na reszcie w tym PR (kilka godzin zajętego komputera i przegląd ewentualnych testów). Rekomenduję przepuścić, bo decydujące miejsca są sprawdzone, a całość przejrzana; słaby punkt: reszta była oceniona tylko czytaniem i ręcznymi psuciami. Zgadzasz się na pominięcie reszty, czy puścić?

### Popraw albo przepuść

2. Przy 1280 × 720, trzech postaciach i kilku regułach, których postać nie wykona, do głównego przycisku karty wysyłania trzeba przewinąć — tak jak przed zmianą. Zadanie pozwalało to zostawić, gdyby wymagało przebudowy karty, i tak wyszło z pomiaru. Drogi: przebudować teraz (dodatkowa runda z przeglądem), zrobić z tego zadanie albo przepuścić. Rekomenduję przepuścić; słaby punkt: przewijanie pojawia się akurat wtedy, gdy z programem coś jest nie tak. Teraz, zadanie czy przepuścić?
3. Dwie drobniejsze rzeczy. W oknie końca „Zakończ” stoi niżej niż „Restart”, gdy widać zdanie o brakach (odczytane z kodu, nie w przeglądarce). A przy dwunastu postaciach, które nie czekają, doliczenie długiej nieobecności trwa 6–7 s zamiast najwyżej 5; tak było przed zmianą. Rekomenduję zadanie na drugą i przepuszczenie pierwszej. Którą drogę wybierasz?
4. Sprawdzian z punktu 1 trwał 47 minut. W backlogu nie ma zadania, które go przyspiesza; mogłoby to być „przyspiesz sprawdzian mutacyjny symulacji”. Zrobić z tego zadanie?

### Przyjmujesz scaleniem

Scalenie przyjmuje te punkty; powiedz, który Ci nie pasuje.

5. Zdanie o brakach stoi pod głównym przyciskiem, a „Wejdzie: …” wtedy nie stoi; na pasku telefonu stoją i braki, i uwaga o regułach nie do wykonania.
6. Podpowiedź „zostaw co najmniej N” stoi też, gdy rzeczy nie ma wcale („gdy rzecz będzie w skrzynce, ustaw …”). Rozpalanie ogniska liczy się jako zużywanie przez obóz. Obie odpowiedzi dał doradca dnia, nie Ty.
7. Przejście, które kończy się przy niepełnym komplecie, od razu przechodzi w czekanie.
8. Pętla, która czekała, a potem zatrzymała ją śmierć postaci, nie mówi w raporcie, jak długo czekała. Na telefonie „Zatrzymaj” stoi pod wierszami czekania.
9. Czekająca postać liczy się wszędzie jako będąca w obozie, więc trzy wcześniejsze reguły o postaciach w obozie obejmują też ją, w tym krok samouczka z wysłaniem postaci.
10. Wpisy w dokumentacji produktu, których nie widziałeś w opisie zadania: karta wysyłania pokazuje braki pod nieaktywnym przyciskiem (nowy wpis); puszczenie pętli bez kompletu zaczyna od czekania i ocenia pełny komplet; czekająca pętla pokazuje czas, braki, kto je robi i podpowiedź o obozie; czekająca postać wygląda jak postać w obozie i ma „Zatrzymaj”; na obrazku stoi przy ognisku; jej kafel mówi, że czeka na komplet; wyposażenie można wtedy zmieniać; zdanie o pętli nie stoi wtedy nad wyposażeniem; kupiony albo cofnięty stopień działa od razu; zamknięcie czekającej pętli w przeniesionej grze wypłaca wprawę; wyrzucenie rzeczy może sprawić, że pętla zacznie czekać; przełącznik stoi nad listą, a nowe i stare programy mają „wchodź z tym, co jest”; gra zapisuje się, gdy czekająca postać rusza.
11. Testy trzymające zdania dokumentacji zostały dodane i zmienione, a starsze testy zapisu mówią teraz o wersji 40. Żadna reguła, którą produkt musi zawsze spełniać, nie straciła testu.

## Koszt

Około 7 godzin zegarowych, 36 agentów, 281 mln tokenów, z czego 269 mln z pamięci podręcznej (Sonnet 229 mln, Opus 42, Haiku 10).

## Jak scalić

Commitem scalającym, żeby historia i zapis cyklu zostały osiągalne.

</details>

## Technical changes

- The trip plan of a program holds `waitForAll`; `sim/trip.ts` computes the whole set and what is missing of it, and `sim/game.ts` refuses a send and a „Restart” without it.
- An earning loop holds either its map run or `waiting: { mapId, seed, sinceMs }` (`sim/loop.ts`, `sim/waiting-loop.ts`, `sim/camp-minutes.ts`); the loop sets off in the minute the set is there, event `loopSetOff`, on which the game saves.
- Saved game version 40 (`sim/saved-game.ts`), main's version 39 kept as an older version with its document and fields test; the closing of older games moved to `sim/carried-closing.ts`, a new file of the trust boundary.
- The view: the switch in the trip plan, `view/waiting-lines.ts`, `view/waiting-block.tsx` with `waiting-block.css`, card, screen of the character, send card, phone bar, end window, report.
- Files changed outside the slices' plan: `sim/tutorial.ts`, `sim/camp-minutes.ts`, `styles.css`, `pick-samples.tsx`, `index.html`, `run-entry.ts` (comment), some tests.

## Checks

1. No full gate and no `npm test` ran on the computer of this cycle; CI on this request is the final gate. Its result: pending.
2. Run on the computer, in at most 2 test processes: the build and focused tests of each slice; 909 focused tests after the fix of the whole-change review; all of `tests/sim` and `tests/view`, the size and guideline-table tests, ESLint, Prettier, `foundation_check.py` and `check_instructions.py` after the merge of the main branch, all exit 0 (`check_instructions.py` with 2 warnings).
3. Catch-up of a 30-day absence in the task's two arrangements: 2.9 to 4.6 s, limit 5 s.
4. StrykerJS ran on: `trip.ts` 120-135, `camp-minutes.ts` 296-331, `waiting-loop.ts` whole, `loop.ts` 132-227, 365-519, 662-730 and 786-838, `saved-game.ts` 1813-1873, `waited-things.ts` 84-92 and 134-172, `carried-closing.ts` 78-94, with the tests of waiting, loops, catch-up and saves only. 47 minutes in six batches, the longest about 16; other gate runs beside it were not counted. 493 changes tried, 28 survived or had no test: one real gap, now tested; two held by tests outside the run; the rest change nothing a user meets, do not compile or are the wording of an error. Not run on the other changed functions of the simulation.
5. Not walked in a browser: a rank changing the whole set, „komplet gotowy, kończy pracę” on the card of Siedziba, the save at a set-off (tests cover the last two).
6. The record's checks: pending.

## Foundation entries

- New: D-1022, what the card „Wyślij na wyprawę” shows for a program that waits for its whole set (narrows D-329).
- Changed: D-179, D-180, D-182, D-200, D-207, D-239, D-241, D-243, D-244, D-246, D-389, D-439, D-440, D-447, D-453, D-460, D-462, D-492, D-505, D-546, D-985, D-1010; the glossary term „at the camp”; the part map (`carried-closing.ts` in the trust boundary of the simulation).
- D-447 narrows D-280, D-330 and D-520.

## Minor findings

1. In the end window „Zakończ” stands lower than „Restart” while the sentence of the missing things stands (`view/end-window.tsx`); not checked in a browser. All other Minor findings of the reviews were fixed, save item 2.
2. A comment in the test of carried saves says documents from version 39 on hold the two new furnace things, which the current document does not, and the header of the kept version 39 document calls it an unchanged copy before naming what was added (`tests/sim/carried-versions.test.mjs`, `tests/sim/carried-document-39.mjs`); only an agent reading the tests meets it.

## Findings outside the task's scope

1. Catching up 30 days of twelve loops that never wait takes 6 to 7.5 s, over the 5 s of D-247, the same on the base of this change.

## Course of the cycle

- **Task and sources:** the task "wait for the whole set" of project 6 of Loop, reconciled with the main branch at its start; two questions of the hint answered by the day advisor's session.
- **Process pin:** bc3ad67ededbeea53e6687c27bc387b96603abf7.
- **Spec:** none.
- **Route:** planned; 21 slices (19 planned, 2 added for repeats), reviews of the four at a trust boundary, a review of the whole change, a return step, a merge of the main branch with a renumbering of D-1021 to D-1022.
- **Plan:** in the record.
- **Choices:** 9 recorded questions and 13 planner's choices; the ones a user meets stand under "You accept by merging".
- **Blocking findings left:** none.
- **Record:** linked after the request opens.
