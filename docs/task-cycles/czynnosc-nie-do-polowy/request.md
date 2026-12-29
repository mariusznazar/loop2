**State: ready** — no item waits for an answer: the day advisor answered the items under Fix or let through on your behalf (let them through), and the full measurement of every map is identical before and after.

## What you will see

The player sees no difference. What changes is how a new action or a new program condition is added to the game: until now only one of the many common places of the rules made the compiler complain when it was left out, and the others silently did nothing, or did it for free and in one minute. Now each of those places either refuses to compile until the new action or condition has its entry, or reads the right answer from the game's data. A standing test adds a made-up action and condition and fails when a listed place stops asking for them. The rule that no code names a thing of the game by its name now covers animals too.

### Underneath

The price of an action moved into a file of its own, and the list of the places that need an entry stands once, in the coding rules.

## For you to decide

### Needed from you

none

### Fix or let through

1. The review broke the code on purpose to see whether the tests notice, but only on part of the changed rules, and did not sort through every break that went unnoticed. A test gap in the rest would be met by a later change to those rules, which could break them with every test green. Doing the rest in this request costs one more review round; undoing it, nothing. A task costs a later session; undoing it, nothing. Letting it through costs nothing today, and the old-against-new comparison covered those rules for this change; undoing it, nothing. I recommend letting it through. Its weak point: that comparison is not kept, so it protects no later change. Do it in this request, make a task of it, or let it through? (Checks, 4)
2. The review of the whole change read 14 of about 590 selected design decisions whole, and part of the list of their headings was cut off, mostly those about the scene. A rule it did not see could be broken without anyone noticing until it shows in the game. A further reading costs one short review; undoing it, nothing. A task costs a later session; undoing it, nothing. Letting it through costs nothing; undoing it, a correction if a rule turns out broken. I recommend letting it through, since the unseen ones are about the scene, which this change does not touch. Its weak point: that is judged from what was seen. Have it read in this request, make a task of it, or let it through?
3. Small findings left unfixed, which whoever works on the code may meet: one sentence in the coding rules overstates what a missing field on an action means; another sentence, about loading a saved game, is loose enough that four actions could be taken for moves; and no test would notice if the game stopped checking that a waiting character can cook before cooking is skipped, a gap that stood before this change. Fixing them costs one round of correction with its review; undoing it, nothing. A task costs a later session; undoing it, nothing. Letting them through means a reader may be misled once; undoing it, nothing. I recommend a single small task for all three. Its weak point: small tasks tend to wait long. Fix them in this request, make a task of it, or let them through? (Minor findings, 1 and 2; Findings outside the task's scope, 1)
4. The tests of the game's rules and screens took about 40 minutes on your computer, with two processes and three other test batches beside them. Every change to these rules pays that wait. A task "Speed up the local tests of the rules and screens" would find out how much of it is the load of other sessions: they can run in parallel, but their time on an idle computer is not known. Letting it through costs the same wait next time; undoing it, nothing. I recommend not making one now, since the checks on GitHub were just split and are the gate. Its weak point: agents run these tests locally anyway. Make a task of it?
5. The full measurement of every map runs on GitHub for about two hours. A change that needs it before and after waits that long twice. A task "Speed up the full measurement on GitHub" would start by finding out whether it can be split across several machines, which is not known. Letting it through costs the same wait next time; undoing it, nothing. I recommend not making one, since only rare changes need it. Its weak point: the game grows and so does the time. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

6. Some things a new action may leave out without the compiler noticing: whether it costs nature energy, whether it names an item and whether it narrows the resources. A new spell whose data forget its energy would cost nothing. The coding rules now say so. Making them compulsory would have changed the game's data while the measurement ran on it.
7. A few rules still name one particular action each, for example which action spares a flint or how feeding and eating work at the camp. They are rules of that one action, not places every action passes, so they are not on the list.
8. The standing test does not fail when the compiler asks at a place the list lacks, so a newly forced place can stay off the list; the decision record says this is checked by nobody. Requiring an exact match would have put screen and data tables on the list.
9. The price of an action moved to a file of its own, because the file it was in was near its size limit.
10. After taking in the newer main branch there was one conflict, in a comment about cooking. The comparisons were not repeated, since no code was in conflict.
11. A new decision in the decision record: a new action or condition without an entry at a listed place that concerns it does not compile, the list stands once, and what the data already tell gets no entry. It comes with a pair of examples I did not get from you. (Foundation entries)
12. The test that no code names things of the game now covers animals; the new standing test is added. No test was weakened.
13. After your assessment one more commit came: the review of the taking in of the newer main branch found that the new standing test could pass when it should fail, because an action now needs one more piece of data. The test was fixed and reviewed; the game's code did not change.

## Cost

About 2 hours 20 minutes of agent work, most of it waiting for tools, and about 49 million tokens, mostly read from cache; two rounds of fixes with their reviews. The table of stages is in the record linked below. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them and you may remove them by hand.

## How to merge

A merge that keeps the commits, not squash or rebase, since the link to the record survives only then. 

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — żaden punkt nie czeka na odpowiedź: doradca dnia odpowiedział za Ciebie na punkty „Poprawić czy przepuścić” (przepuścić), a pełny pomiar wszystkich map przed i po jest identyczny.

## Co zobaczysz

Gracz nie widzi żadnej różnicy. Zmienia się sposób dodawania do gry nowej czynności albo nowego warunku programu: dotąd kompilator zgłaszał brak tylko w jednym z wielu wspólnych miejsc zasad gry, a pozostałe po cichu nic nie robiły albo dawały czynność darmową, trwającą minutę. Teraz każde z tych miejsc albo nie kompiluje się, dopóki nowa czynność lub warunek nie ma wpisu, albo czyta właściwą odpowiedź z danych gry. Stały test dodaje zmyśloną czynność i warunek i oblewa się, gdy któreś miejsce z listy przestaje o nie pytać. Reguła, że żaden kod nie nazywa rzeczy z gry z nazwy, obejmuje teraz także zwierzęta.

### Pod spodem

Cena czynności trafiła do osobnego pliku, a lista miejsc wymagających wpisu stoi raz, w zasadach pisania kodu.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. Recenzent celowo psuł kod, żeby sprawdzić, czy testy to zauważą, ale tylko na części zmienionych zasad i nie rozebrał wszystkich niezauważonych popsuć. Luka w testach wyszłaby przy późniejszej zmianie tych zasad, przy zielonych testach. Dokończenie tutaj to jedna runda przeglądu; cofnięcie: nic. Zadanie to późniejsza sesja; cofnięcie: nic. Przepuszczenie nic dziś nie kosztuje, a porównanie starej i nowej wersji objęło te zasady; cofnięcie: nic. Polecam przepuścić. Słaby punkt: porównanie nie zostaje w repozytorium, więc nie chroni następnych zmian. Zrobić tutaj, zrobić zadanie czy przepuścić?
2. Przegląd całej zmiany przeczytał w całości 14 z około 590 wybranych decyzji projektowych, a część listy ich nagłówków została ucięta, głównie tych o scenie. Niewidziana reguła mogłaby zostać złamana i wyszłoby to dopiero w grze. Doczytanie to jeden krótki przegląd; cofnięcie: nic. Zadanie to późniejsza sesja; cofnięcie: nic. Przepuszczenie nic nie kosztuje; cofnięcie: poprawka, gdyby reguła okazała się złamana. Polecam przepuścić, bo niewidziane dotyczą sceny, której zmiana nie rusza. Słaby punkt: ocena na podstawie tego, co było widać. Doczytać tutaj, zrobić zadanie czy przepuścić?
3. Drobne uwagi bez poprawki, na które może trafić ktoś pracujący nad kodem: jedno zdanie w zasadach kodu przesadza z tym, co znaczy brak pola u czynności; drugie, o wczytywaniu zapisu, jest na tyle luźne, że cztery czynności można wziąć za ruchy; a żaden test nie zauważy, gdyby gra przestała sprawdzać, czy czekająca postać umie gotować, zanim pominie gotowanie (ta luka była już przed zmianą). Poprawienie to jedna runda poprawki z przeglądem; cofnięcie: nic. Zadanie to późniejsza sesja; cofnięcie: nic. Przepuszczenie może kogoś raz wprowadzić w błąd; cofnięcie: nic. Polecam jedno małe zadanie na wszystkie trzy. Słaby punkt: małe zadania długo czekają. Poprawić tutaj, zrobić zadanie czy przepuścić?
4. Testy zasad gry i ekranów trwały na Twoim komputerze około 40 minut, w dwóch procesach i obok trzech innych paczek testów. Każda zmiana tych zasad płaci to czekanie. Zadanie „Przyspieszyć lokalne testy zasad i ekranów” sprawdziłoby, ile z tego to obciążenie przez inne sesje: mogą iść równolegle, ale ich czas na wolnym komputerze nie jest znany. Przepuszczenie to to samo czekanie następnym razem; cofnięcie: nic. Polecam na razie go nie zakładać, bo sprawdzenia na GitHubie właśnie podzielono i to one są bramką. Słaby punkt: agenci i tak uruchamiają te testy lokalnie. Zrobić z tego zadanie?
5. Pełny pomiar wszystkich map liczy się na GitHubie około dwóch godzin. Zmiana, która potrzebuje go przed i po, czeka tyle dwa razy. Zadanie „Przyspieszyć pełny pomiar na GitHubie” zaczęłoby od sprawdzenia, czy da się go rozdzielić na kilka maszyn, czego nie wiadomo. Przepuszczenie to to samo czekanie następnym razem; cofnięcie: nic. Polecam nie zakładać, bo potrzebują go rzadkie zmiany. Słaby punkt: gra rośnie, a z nią czas. Zrobić z tego zadanie?

### Akceptujesz, scalając

Scalenie akceptuje te punkty; jeśli któryś nie pasuje, powiedz który.

6. Nowa czynność może pominąć trzy rzeczy bez reakcji kompilatora: czy kosztuje energię natury, czy nazywa przedmiot i czy zawęża zasoby. Nowy czar bez wpisanej energii nic by nie kosztował. Zasady kodu teraz to mówią. Uczynienie tych pól obowiązkowymi zmieniłoby dane gry w trakcie pomiaru.
7. Kilka reguł dalej nazywa po jednej konkretnej czynności, na przykład która czynność oszczędza krzesiwo albo jak w obozie działa karmienie i jedzenie. To reguły tej jednej czynności, a nie miejsca, przez które przechodzi każda, więc nie ma ich na liście.
8. Stały test nie oblewa się, gdy kompilator pyta w miejscu, którego lista nie ma, więc nowe wymuszone miejsce może na nią nie trafić; zapis decyzji mówi, że nikt tego nie sprawdza. Wymóg pełnej zgodności wciągnąłby na listę tabele ekranów i danych.
9. Cena czynności trafiła do osobnego pliku, bo dotychczasowy był blisko limitu wielkości.
10. Po dołączeniu nowszej gałęzi głównej był jeden konflikt, w komentarzu o gotowaniu. Porównań nie powtarzałem, bo w konflikcie nie było kodu.
11. Nowa decyzja w rejestrze: nowa czynność albo warunek bez wpisu w miejscu z listy, które ich dotyczy, nie przechodzi kompilacji; lista stoi raz, a to, co mówią dane, nie dostaje wpisu. Ma parę przykładów, której nie dostałem od Ciebie.
12. Test, że żaden kod nie nazywa rzeczy z gry, obejmuje teraz zwierzęta; doszedł nowy stały test. Żadnego testu nie osłabiono.
13. Po Twojej ocenie doszedł jeszcze jeden commit: przegląd dołączenia nowszej gałęzi głównej wykrył, że nowy stały test mógł przejść, choć powinien się oblać, bo czynność potrzebuje teraz jednej danej więcej. Test poprawiono i sprawdzono; kod gry się nie zmienił.

## Koszt

Około 2 godziny 20 minut pracy agentów, w większości czekania na narzędzia, i około 49 milionów tokenów, głównie czytanych z pamięci podręcznej; dwie rundy poprawek z przeglądami. Tabela etapów jest w zapisie przebiegu (link niżej). Katalogi wcześniejszych zadań nadal stoją, bo skrypt nie umiał uznać ich za niepotrzebne; nic tu na nie nie czeka i możesz je usunąć ręcznie.

## Jak scalić

Scaleniem, które zachowuje commity, bez squash i rebase, bo tylko wtedy przetrwa link do zapisu przebiegu. 

</details>

## Technical changes

- What the player does is unchanged. The price of an action moved from `program.ts` into `action-price.ts`; which actions move the character, cook or name a thing is now read from their data rows (`action-kinds.ts`); each listed place switches over the kinds with no silent rest.
- A new test, `tests/invariants/test_new_mechanic_entries.py`, type-checks a temporary copy with made-up kinds; `tests/sim/saved-game-moves.test.mjs` loads a save made during each kind of move; `camp-lantern.test.mjs` holds that lighting with a flint spares the chest's lantern.
- Fix after the review of the merge of `main`: `main` made `plate` a required field of an action, so the made-up rows of the new test were no longer valid and could hide a silent place; the rows are valid again and the test fails on a compiler error in the data that receive them (`fd04ddbb9`). One conflict was resolved, a doc comment in `cooking.ts`.
- Fix after review: the decision and the invariant say "a listed place that concerns it"; the guideline names the optional fields.

**Old against new, camp (acceptance criterion).** A one-off script, which is not in the repository, gave the old and new versions the same states: start (306 000 comparisons) and end (153 000) for each of the 8 camp actions with each target the camp admits; chest empty, exact, one short, left behind, over the limit, among others; campfire extinguished, with embers, burning; each archetype with no and with every branch; satiety 100 and 5; energy 100, 4, 0; with and without a working dish and „Zjedz”. Every reason of refusal at the start and at the end was met. The woken numbers (35 298) and the whole `waitedThings` (15 912) were compared too. Zero differences. `craftCampfire`, `repair`, `sharpen`, `patch`, `reforge` and `greatRenewal` did not reach their end in the random map runs; the existing tests, the prices and the checks cover them.

**Other comparisons.** `sweep`: 63 reference programs on seeds 1–500, on base `090605bd1` and on the change, identical files. Full measurement: GitHub run 52549859050 (before) against run 52588382752 (after, on `fe91478d3`; nothing under `src/` changed up to the merge). Both stand on `090605bd1`, before the map temperatures of `main`.

## Checks

1. The final gate is the CI run on the request's last head. No gate ran on the cycle's own system. Run 52596891688 on `fd04ddbb9`: success — `part (1)` 9 min, `part (2)` 8 min, `part (3)` 10 min, `part (4)` 7 min, `tests` success.
2. Before the merge, on this computer: sim and view tests on the change (green, about 40 minutes); `tests/quality` 127 tests, type checks, ESLint, Prettier, the-way foundation and instruction checks. After the merge: both type checks, 216 camp, cooking, waiting, content and save tests, the new test and both the-way checks, all passing.
3. Not run locally: `npm test`, balance, server and browser tests.
4. StrykerJS by the review: camp, waiting and faults 93 % killed (gaps: the flint lighting, fixed, and finding 1 below); price, start, revealing, landing and understanding 65 % on few test files, survivors not sorted one by one; `program-check.ts`, `saved-game.ts`, `camp-minutes.ts`, `cooking.ts`, `landing.ts` and parts of others left out.
5. Full measurement (`progression --full`): run 52588382752 on `fe91478d3` against run 52549859050 on `0aa61ca9`, both exit 0; the result files differ in one line alone, `Fingerprint of the game`; the line of the instrument's fingerprint is the same.
6. Own-work checks: the author's showed that the camp asks nothing of a map action; after the fix, that the new lantern test fails on the broken code.
7. Long runs: sim and view tests of the author, `node --test` over `tests/sim` and `tests/view`, about 40 minutes on `fe91478d3`, other gate runs beside it not counted; the full measurement on GitHub, not counted.
8. Directories of cycles left standing: `spojne-ikony` (`task/spojne-ikony`), `temperatury-a-snieg` (`task/temperatury-a-snieg`), `testy-karty-i-python` (`task/testy-karty-i-python`), its `base` copy, `testy-po-przegladzie` (`task/testy-po-przegladzie`): at the start of the cycle not merged, or with uncommitted or unpushed work.

## Foundation entries

- D-1070 (`the cycle's`, rows 1 and 2): a new action or condition without an entry at a listed place that concerns it does not compile; the list stands once, and what the data or the shape tells gets no entry. Pair:
  - complies: a common place whose answer for a kind the data do not hold becomes a case of each kind, and which joins the list
  - violates: a new common place that ends in a branch for the rest of the actions; a list of the actions that move no character beside data that tell it; a second list of the places in a test, a skill or a comment
- Invariant `new-mechanic-entries` (row 1): the compiler refuses a new kind at each listed place that concerns it. New test `tests/invariants/test_new_mechanic_entries.py`, which also holds D-1070 by a `decision:` line.
- Invariant `content-identifiers` (row 3): no code of the browser outside the data names a creature either; its test `tests/sim/content-identifiers.test.mjs` widened.
- Rule on new mechanics in the simulation-module guideline (row 2): the one list of places.
- Part map (`the cycle's`): the new test belongs to the part `simulation`.

## Minor findings

1. The guideline's sentence on `resourceTargets` does not hold for actions checked through `checkTargetResource`, where a missing row refuses every resource (`guidelines/coding-simulation-module.md`; review of the fix).
2. "nie podaje minut" is looser than the code's test that `minutes` is `null`; four actions take their minutes from their target and move nobody (`guidelines/coding-saved-game.md:186`; review of the return step).
3. A control of `tests/sim/content-identifiers.test.mjs` still names the icon `wolf-head`, which `main` replaced with `wolf` (review of the merge).

## Findings outside the task's scope

1. With the check `cooksAt` replaced by `true`, `waited-things.test.mjs` passes (`src/browser/sim/waited-things.ts`); the gap stood before the change.

## Course of the cycle

- **Task and sources:** a new action or condition cannot be added to the game by halves; independent task, document of 2026-12-29.
- **Process pin:** `9614d4fd`, not moved.
- **Spec:** none; the task settles the criterion at every place.
- **Route:** one author without a plan: one part and one mechanism at listed places.
- **Plan:** none.
- **Choices:** the questions table of the record.
- **Blocking findings left:** none.
- **Record:** written and linked after this commit.
