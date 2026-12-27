**State: ready** — the change is reviewed and passed; one item below, about a check done by hand, waits for your answer.

## What you will see

When you come back to the game, the time you were away is now computed for all your characters together, minute by minute, as if the game had stayed open. What one character brought to the chest is there for another from that minute on, and not earlier. The last resurrection goes to the character who died first in time, no longer to the one higher on the list. The report after a return looks as it did.

On the forest map this can also change how long loops last: in the measured case of 12 characters away for 7 days, 7 loops were still running at the end, against 2 before.

Time the page stands while it counts, on your computer outside a browser, 12 characters after 30 days: 1.3 s on the first forest map and 1.9 s on the deeper one (your limit is 5 s).

### Underneath

The open game and the return now use one computation: each map run goes straight to its end, and the ends are handled in order of time. The shape of the saved game does not change.

## For you to decide

### Needed from you

none

### Fix or let through

1. Two things were not tried by hand in a running game: a real sleep of a computer (the page's clock was moved forward in its place) and a real phone. If either behaves differently, a player who reopens a sleeping laptop or returns on a phone would see a wrong report or a page that stands long. Trying the sleep now costs about fifteen minutes of your time; undoing it, nothing. A real phone needs the change on the test server, so it can only be tried after the merge, as a task of its own; undoing it, nothing. Letting it through costs nothing today and leaves a fault to show up in play; undoing it, a later fix. I recommend letting it through, since moving the clock runs the same code a sleep does. Its weak point: a phone's speed is only guessed from a slowed-down desktop browser. Try the sleep in this request, make a task of the phone check, or let it through?
   1. Start the game on your computer with `npm run local` and send two characters into loops.
   2. Put the computer to sleep for ten minutes, then wake it and open the same tab.
   3. Each character's card should show about ten more minutes, and nothing should be counted twice after a reload of the page.

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

2. Some cases take longer than the one you set a limit for. Twelve loops that never stop for 30 days take 3.5 s and 4.8 s on the two maps, and one repeat on the deeper map took 6.9 s. In a desktop browser slowed four times, to stand in for a phone, the ordinary case of 12 characters after 30 days takes about 6.4 s. No limit covers these, and the page shows nothing new while it counts.
3. Two rules come from answers the day adviser gave for you and you have not confirmed: counting 12 characters over 30 days takes at most 5 s on your computer, and later work that does not fit comes back with a question; and the open game and the return share one computation. The same holds for showing no "counting" message.
4. A rule the product must keep was reworded from what you approved in the project definition. The approved sentence said the state after a return always equals that of a game left open. That is false while a map run you started by hand is under way, because it waits paused for you. The sentence now leaves that case out. The project definition still holds the old sentence; the day adviser chose to carry the condition into the two later tasks that use it and to put it into the definition at its next approval.
5. Two explanations in the decision log were corrected so that they no longer describe the old order; neither rule changed.
6. Tests that check the rules about returning, about deaths, about moving items and about the resurrection were changed to the new order, and now compare more: all characters, all loops and the events.

## Cost

About two and a half hours. The agents that wrote and reviewed (Opus) used 21.7 million tokens and the one leading them (Sonnet) 9 million, most of it read from cache. Review rounds: one fix with its review, plus a review of the last step. The table of stages is in the committed record.

## How to merge

Use a merge commit, so that the record of the cycle stays reachable by its link.

One check ran long: the tool that breaks the code on purpose to test the tests took 23 minutes in the review. An open task already aims to make it faster.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana przeszła przegląd; na Twoją odpowiedź czeka jeden punkt poniżej, o sprawdzeniu ręcznym.

## Co zobaczysz

Po powrocie do gry czas nieobecności liczy się teraz dla wszystkich postaci razem, minuta po minucie, tak jakby gra była cały czas otwarta. To, co jedna postać przyniosła do skrzynki, druga ma od tej minuty, nie wcześniej. Ostatnie wskrzeszenie dostaje ta, która zginęła wcześniej w czasie, a nie ta wyżej na liście. Raport po powrocie wygląda jak dotąd.

W lesie zmienia to też, jak długo chodzą pętle: w zmierzonym przypadku 12 postaci po 7 dniach do końca doszło 7 pętli, przed zmianą 2.

Czas, przez który strona stoi podczas liczenia, na Twoim komputerze poza przeglądarką, 12 postaci po 30 dniach: 1,3 s w Lesie i 1,9 s w Lesie — głębiej (Twój limit to 5 s).

### Pod spodem

Otwarta gra i powrót używają jednego liczenia: każde przejście mapy idzie od razu do swojego końca, a końce są obsługiwane w kolejności czasu. Kształt zapisu gry się nie zmienia.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Popraw albo przepuść

1. Dwóch rzeczy nikt nie sprawdził ręcznie w działającej grze: prawdziwego uśpienia komputera (zamiast niego przesunięto zegar strony) i prawdziwego telefonu. Gdyby któraś zachowała się inaczej, gracz po otwarciu uśpionego laptopa albo na telefonie zobaczy zły raport albo długo stojącą stronę. Sprawdzenie uśpienia teraz to około piętnastu minut Twojego czasu; cofnięcie nic nie kosztuje. Telefon wymaga zmiany na serwerze testowym, więc da się go sprawdzić dopiero po scaleniu, jako osobne zadanie; cofnięcie nic nie kosztuje. Przepuszczenie nic dziś nie kosztuje, a ewentualny błąd wyjdzie w grze; naprawa to późniejsza poprawka. Rekomenduję przepuścić, bo przesunięcie zegara uruchamia ten sam kod co uśpienie. Słaby punkt: szybkość telefonu jest tylko oszacowana spowolnioną przeglądarką na komputerze. Sprawdzić uśpienie w tej prośbie, założyć zadanie na telefon, czy przepuścić?
   1. Uruchom grę na komputerze poleceniem `npm run local` i wyślij dwie postacie w pętle.
   2. Uśpij komputer na dziesięć minut, obudź go i wejdź w tę samą kartę.
   3. Karta każdej postaci powinna pokazać około dziesięciu minut więcej, a po przeładowaniu strony nic nie powinno policzyć się drugi raz.

### Przyjmujesz scaleniem

Scalenie przyjmuje te punkty; jeśli któryś nie pasuje, napisz który.

2. Niektóre przypadki trwają dłużej niż ten z limitem. 12 pętli, które przez 30 dni nie stają, liczy się 3,5 s i 4,8 s na dwóch mapach, a jedno powtórzenie w Lesie — głębiej trwało 6,9 s. W przeglądarce spowolnionej cztery razy, jako przybliżenie telefonu, zwykłe 12 postaci po 30 dniach to około 6,4 s. Tych przypadków limit nie obejmuje, a strona podczas liczenia nie pokazuje nic nowego.
3. Dwie reguły pochodzą z odpowiedzi, które doradca dnia dał za Ciebie i których nie potwierdziłeś: liczenie 12 postaci po 30 dniach trwa najwyżej 5 s na Twoim komputerze, a późniejsza praca, która się w tym nie mieści, wraca z pytaniem; otwarta gra i powrót mają jedno liczenie. Tak samo brak napisu o doliczaniu.
4. Jedna reguła, której produkt ma dotrzymywać, brzmi inaczej niż to, co przyjąłeś w definicji projektu. Przyjęte zdanie mówiło, że stan po powrocie zawsze równa się stanowi gry otwartej. To nieprawda, gdy trwa przejście mapy uruchomione ręcznie, bo ono czeka na Ciebie zatrzymane. Zdanie pomija teraz ten przypadek. Definicja projektu ma nadal stare zdanie; doradca dnia zdecydował przenieść warunek do dwóch późniejszych zadań, które z niego korzystają, a do definicji wpisać przy jej następnym przyjęciu.
5. Poprawiono dwa uzasadnienia w dzienniku decyzji, żeby nie opisywały dawnej kolejności; żadna reguła się nie zmieniła.
6. Testy reguł o powrocie, śmierci, przenoszeniu rzeczy i wskrzeszeniach przeszły na nową kolejność i porównują teraz więcej: wszystkie postacie, wszystkie pętle i zdarzenia.

## Koszt

Około dwóch i pół godziny. Agenci, którzy pisali i przeglądali (Opus), zużyli 21,7 mln tokenów, prowadzący (Sonnet) 9 mln, w większości z pamięci podręcznej. Rundy przeglądu: jedna poprawka z przeglądem i przegląd ostatniego kroku. Tabela etapów jest w zapisanym przebiegu cyklu.

## Jak scalić

Commitem scalającym, żeby zapis przebiegu cyklu dalej otwierał się z linku.

Jedno sprawdzenie trwało długo: narzędzie, które celowo psuje kod i sprawdza testy, pracowało w przeglądzie 23 minuty. Otwarte zadanie ma je przyspieszyć.

</details>

## Technical changes

The one behaviour change and its tests are one commit (`306f1e11`): `passLoops` and `catchUp` in `src/browser/sim/loop.ts` share `passTogether`, which runs each map run to its end and takes the ends in the order of the game minute, then of the team's list. A rule that lets characters reach one another inside a map run would break it; the comment there says so. `2ce4316c` narrows the sentence of `catch-up-state`; `456a258d` and `996b4899` are the return step; `217e4279` merges the target branch (the program editing of #279), which changed no file of this change but the decision log.

Measured in Node v24.17.0 on an i7-12700H, Windows 11, heavy queue empty, on the base `7f5d6658` and on the change, `catchUp` alone, median of 5, before the merge of the target branch. Starting state, the same before and after: the balance instrument's `makeState` for the reference program with the measured map and the maps that open it solved; 1, 3 or 12 mages with new characters' skills and empty gear; empty chest; all 3 uses of the resurrection left; all looping the same program on the measured map, each with its own seed. "Loops" are those still going at the end; "min" the sum of the report's minutes.

| Map (program) | Chars | Away | Before: time / loops / min | After: time / loops / min |
|---|---|---|---|---|
| forest (`forestBest`) | 1 | 8 h | 6.6 ms / 1 / 480 | 4.8 ms / 1 / 480 |
| forest | 1 | 1 d | 10.4 ms / 1 / 1440 | 12.0 ms / 1 / 1440 |
| forest | 1 | 7 d | 79.8 ms / 1 / 10080 | 76.0 ms / 1 / 10080 |
| forest | 1 | 30 d | 278 ms / 1 / 43200 | 306 ms / 1 / 43200 |
| forest | 3 | 8 h | 9.8 ms / 3 / 1440 | 12.6 ms / 3 / 1440 |
| forest | 3 | 1 d | 27.9 ms / 3 / 4320 | 28.9 ms / 3 / 4320 |
| forest | 3 | 7 d | 217 ms / 2 / 26997 | 205 ms / 3 / 30240 |
| forest | 3 | 30 d | 419 ms / 1 / 55511 | 622 ms / 2 / 105571 |
| forest | 12 | 8 h | 47.4 ms / 12 / 5760 | 31.1 ms / 12 / 5760 |
| forest | 12 | 1 d | 168 ms / 12 / 17280 | 107 ms / 12 / 17280 |
| forest | 12 | 7 d | 352 ms / 2 / 50341 | 630 ms / 7 / 90531 |
| forest | 12 | 30 d | 507 ms / 1 / 78855 | 1309 ms / 2 / 188579 |
| forestDeep (`forestDeepBest`) | 1 | 8 h | 7.5 ms / 1 / 480 | 7.3 ms / 1 / 480 |
| forestDeep | 1 | 1 d | 13.8 ms / 1 / 1440 | 14.0 ms / 1 / 1440 |
| forestDeep | 1 | 7 d | 101 ms / 1 / 10080 | 104 ms / 1 / 10080 |
| forestDeep | 1 | 30 d | 375 ms / 1 / 43200 | 382 ms / 1 / 43200 |
| forestDeep | 3 | 8 h | 12.0 ms / 3 / 1440 | 12.7 ms / 3 / 1440 |
| forestDeep | 3 | 1 d | 33.1 ms / 3 / 4320 | 35.5 ms / 3 / 4320 |
| forestDeep | 3 | 7 d | 229 ms / 2 / 27389 | 234 ms / 2 / 27653 |
| forestDeep | 3 | 30 d | 679 ms / 1 / 81543 | 668 ms / 1 / 82392 |
| forestDeep | 12 | 8 h | 49.3 ms / 12 / 5760 | 50.3 ms / 12 / 5760 |
| forestDeep | 12 | 1 d | 145 ms / 12 / 17280 | 137 ms / 12 / 17280 |
| forestDeep | 12 | 7 d | 906 ms / 7 / 103348 | 956 ms / 8 / 109627 |
| forestDeep | 12 | 30 d | 1892 ms / 1 / 220517 | 1850 ms / 1 / 224284 |

12 loops that never stop, 30 days, 518400 character minutes (resurrection uses never run out, in memory only): forest 3896 ms before, 3543 ms after; forestDeep 4567 ms before, 4830 ms after, one repeat 6.9 s.

An ordinary reading of the open game, one loop minute (state as above but with uses that never run out, so that no loop stops; median of 5 rounds of 1000 readings): 1 character 0.106 → 0.118 ms (forest), 0.114 → 0.107 ms (forestDeep); 3 characters 0.355 → 0.345 ms, 0.338 → 0.245 ms; 12 characters 1.185 → 1.115 ms, 1.191 → 1.217 ms. A reading with no whole minute stays under 0.22 µs. No slowdown shows.

In headless Chromium with the CPU slowed 4 times, after the change, no real phone: 12 characters 8 h 393 ms (forest), 239 ms (forestDeep); 30 d 6430 ms, 6428 ms. 1 character 30 d 1156 ms, 1381 ms.

The `loop` and `campaign` modes of the balance instrument give byte-identical output files before and after on the same seeds and flags.

## Checks

- Final gate: the CI run on the last head of this request; the cycle ran no full gate of its own.
- Focused checks before the merge of the target branch: 384 tests of `tests/sim`, `tests/view` and `tests/balance` pass; `tests/quality` 127 tests; the simulation isolation test; typecheck; foundation check and instruction check, 0 errors.
- After the merge of the target branch (`217e4279`): build, 3522 tests of `tests/sim`, `tests/balance` and two view files pass; foundation check 0 errors. The merge had no review of its own: it touched no file of this change but the decision log, which merged cleanly.
- Mutation testing by the reviewer over the changed functions: 99 faults, 94 killed, 2 timed out, 3 survived, none a real gap. It ran 23 min 23 s, the one long run; how many other gate runs went beside it was not counted.
- Own-work check: the new open game equals the base's minute-by-minute open game in 10 cases (state, events, clock).
- Walk in the running game (headless Chromium): return after 2 minutes, return with one use of the resurrection left, reload, and 3 minutes passing at once all right; no unhandled error. Not tried: a real sleep, a real phone. No screen changes its look, so no screenshot.
- Checks on this description and on the record: added with the record's link.
- Directories of earlier tasks still standing: `testy-karty-i-python` (branch `task/testy-karty-i-python`, uncommitted changes); `base` (detached, named for no task); `wygodniejsze-pisanie-programu` (branch `task/wygodniejsze-pisanie-programu`, not merged when the script ran).

## Foundation entries

- D-240 — the time away is computed for all characters together, minute by minute, as in the open game. `projected`, the part true without the camp; it now derives from D-242.
- `catch-up-state` — after an absence every character, the chest and the resurrection are as had the game run all along, with no manual map run going on. `the cycle's`.
- D-242 — the open game and the catch-up go through one shared computation. `row 2`.
- D-247 — 12 characters over 30 days take at most 5 s in Node on the author's computer; work over it returns with a question. `row 1`.
- D-246 — the rationale says how each character's own change of the chest is counted; the rule stays. `the cycle's`.
- D-190 — the clause that the list decides the last use is gone; the rule stays. `the cycle's`.
- D-140, D-239, D-241, D-386 — only the description of their tests in *Verification* removed or their unchecked parts named; no meaning changed.
- Invariant tests altered: of `catch-up-state`, `catch-up-death-moment`, `trip-transfer`, `resurrection-renewal`; one added for `minute-span-split`.

## Minor findings

- D-386, *Verification*: "The sentence 'The one exception is a game state with a death not yet settled…' has no line `decision:` that quotes it. The template of decisions reads such a part as unchecked, yet the rewritten field does not name it." The behaviour is tested in `tests/sim/loop.test.mjs`.

## Findings outside the task's scope

- D-54, *Rationale* in `foundations/decisions.md`, still speaks of "the later calculations that go through the characters one by one, such as adding up the time away"; no binding sentence is wrong.
- D-56, *Rationale*: "says a number keeps pointing at the same character 'when time away is computed character by character'. After this task the time away is computed for all characters together, so the clause describes the former way."

## Course of the cycle

- **Task and sources:** `nieobecnosc-razem`, item 1 of the plan of project 6; definition approved 2026-12-26, task document accepted 2026-12-27 by the day adviser for the human.
- **Process pin:** `bc3ad67ededbeea53e6687c27bc387b96603abf7`.
- **Spec:** none; no open design choice.
- **Route:** one author without a plan, on the strongest class, since the shared computation needs design.
- **Plan:** none.
- **Choices:** 3 other choices, in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** added after this request opens.
