**State: blocked** — a review finding remained after its one fix

## What you will see

On the screen of a map run, the row „Potem” now says what the character will do after the action it is doing: the game plays the minutes up to the end of that action on a copy of the state, with the same random draws, and names the rule it picks there. The panel of the program still marks the rule that wins now, so the two can point at different rules. A change of the program during an action changes „Potem” at once.

Where an attack, a discovery, a death or the completion of the map comes before the action ends, or in its last minute, the row shows the rule that wins now, as before, and gives nothing away. So in a pause for a discovery the row may have named a rule up to the last moment that the game then does not start. In the minutes of an attack and after the end of a map run the row shows what it showed before; in the minute a fight is resolved it names the action just started after the fight.

### Underneath

The row is computed by running the game itself forward on a copy, once at each drawing of the screen. The decision of the product that describes the row is rewritten to say this.

## For you to decide

### Needed from you

1. One test is still missing. After a fight the row must go back to announcing the next action. The code does this, and the review found no wrong behaviour there, but no test notices if that condition is broken: with the condition deliberately damaged, all tests of the row still pass. Whoever changes this code later could then break the announcement after every fight, and the player would see „Potem” repeat the current action. The cycle allows one round of fixes, which is used up, so it also did not run the comparison of the product's documents with the code, nor the refresh from the main branch. Ways open: add the test in this request, which costs one correction with its review, after which those two steps run; undoing it costs nothing. Or keep the code as it is, which costs nothing now, leaves the risk until somebody writes the test, and is undone by writing it. I recommend adding the test, since it is small and it is the one part of the new behaviour nothing guards. The weak point of that: it is another round for a gap that shows no fault today. Fix it as the finding says, or keep the code despite it? (Course of the cycle, Blocking findings left)

### Fix or let through

2. Most of the new behaviour was not seen in the running game, only in tests: the announcement that differs from the rule that wins now, the cases with an attack, a death or a completion, the minute a fight is resolved, and the phone layout. The one screenshot taken was looked at and removed, so none is shown here. If the row misbehaves in the real screen, the player is the first to see it. Running these checks in this request costs a session with the running game; making a task of it or letting it through costs nothing now and leaves the risk; undoing any of the three costs nothing. I recommend that you try the main case by hand, since it takes a few minutes and it is what you asked for. The weak point: it needs a character that already knows both actions. Run the checks in this request, make a task of it, or let it through? The steps of the check by hand, whose result you write down as a remark:
   1. Start the game on your computer and enter a map with a character that knows exploring and wandering.
   2. In the program of the run keep two rules, in this order: always explore, always wander.
   3. While the character explores a tile not yet explored, „Potem” should name wandering, while the program panel still marks exploring as the winning rule.
   4. When the exploring ends with no discovery, the character should start wandering.

   (Checks, 4)

3. Two texts now say something slightly wrong. The reasoning written under an older decision about attacks still counts „Potem” among the signs of the rule that wins now, and the name of one new test says the opposite of what the test checks. A player feels neither; a person or an agent working on this code later can be misled. Fixing both in this request costs little inside the correction of item 1; a task of its own costs a later session; letting them through costs nothing now; undoing any costs nothing. I recommend fixing them with item 1, since the same correction can carry them. The weak point: the task asked to leave the older decision unchanged, so touching its reasoning widens the task. Fix them in this request, make a task of it, or let them through? (Minor findings, 1; Findings outside the task's scope, 1)

4. While trying the game, the author saw two errors in the browser's console when the page opened, before doing anything. They were not examined, and nothing ties them to this change. Make a task of it? (Findings outside the task's scope, 2)

5. The review of the whole change read 18 of the 76 decisions listed for it whole, the others by their binding sentences, and named one about the general build of the game as bearing on the change and not read whole. What happens if it holds something against the change: it shows only later, to whoever works on the game. Having a fresh reviewer read it in this request costs a short review; letting it through costs nothing now; undoing either costs nothing. I recommend letting it through, since its binding sentences were read and the change keeps the game's logic free of the browser. The weak point: a reason or a rejected way in the unread part stays unseen. Read it in this request, make a task of it, or let it through?

6. The full run of the product's tests on this computer took 16 minutes 45 seconds, with no other such run beside it. Its folders already run side by side, and the longest one took 14 minutes 43 seconds; whether that folder can be split is not known. A task could be named „loop2: przyspieszyć pełną bramkę testów” and start by finding that out. Without it every blocked or local run keeps costing this long. Make a task of it? I recommend making it only if local runs stay frequent, since the usual final run happens on the server; the weak point is that the run grows with every test added. (Checks, 1)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

7. Tests that hold sentences of the rewritten decision about „Potem” changed with it: the tests of the row's content, of its drawing and of the world area now quote the new sentences, one old test was replaced, and one expected value changed from exploring to wandering, because the row now announces the next action.

## Cost

About 42 minutes of work by the orchestrator and the agents, then one full run of the tests of 16 minutes 45 seconds. 83.7 million tokens, of which 82.1 million read from a cache and 271 thousand written out; by model: the author (Haiku 5.5) 46.7 million, the reviewer (Opus 5.5) 26.4 million, the orchestrator (Sonnet 5.5) 10.7 million. One review of the whole change, one fix and one review of the fix. [Table of stages](https://github.com/mariusznazar/loop2/blob/3351b0405f68bad46efb2ef0af6bb70a153199d3/docs/task-cycles/potem-po-czynnosci/stages.md).

## How to merge

Do not merge yet: answer item 1 first. After the correction, merge with a merge commit that keeps the commits, since the link to the record of the cycle survives only then.

The product's documents have waited for a review through 86 merges since the last one (tag of 2026-11-13). The review is the skill `the-way-review-foundation`, started in a session in this repository; the open task „Przegląd fundamentu loop2” already stands for it. Nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: zablokowany** — po jedynej rundzie poprawek została uwaga z przeglądu

## Co zobaczysz

Na ekranie przejścia wiersz „Potem” mówi teraz, co postać zrobi po czynności, którą właśnie wykonuje: gra przewija na kopii stanu minuty do końca tej czynności, z tymi samymi losowaniami, i nazywa regułę, którą tam wybiera. Panel programu dalej zaznacza regułę wygrywającą teraz, więc oba mogą wskazywać różne reguły. Zmiana programu w trakcie czynności zmienia „Potem” od razu.

Gdy przed końcem czynności albo w jej ostatniej minucie wypada napad, odkrycie, śmierć lub ukończenie mapy, wiersz pokazuje regułę wygrywającą teraz, jak dotąd, i niczego nie zdradza. Dlatego przy pauzie z odkryciem wiersz mógł do ostatniej chwili nazywać regułę, której gra potem nie uruchamia. W minutach napadu i po końcu przejścia wiersz pokazuje to co dotąd; w minucie rozstrzygnięcia walki nazywa czynność zaczętą po walce.

### Pod spodem

Wiersz liczy sama gra, przewijana na kopii przy każdym rysowaniu ekranu. Decyzja produktu opisująca ten wiersz jest przepisana.

## Do Twojej decyzji

### Potrzebne od Ciebie

1. Brakuje jeszcze jednego testu. Po walce wiersz ma wrócić do zapowiadania następnej czynności. Kod to robi i przegląd nie znalazł tu błędnego działania, ale żaden test nie zauważy zepsucia tego warunku: po celowym uszkodzeniu wszystkie testy wiersza nadal przechodzą. Kto później zmieni ten kod, może zepsuć zapowiedź po każdej walce, a gracz zobaczy, że „Potem” powtarza bieżącą czynność. Cykl pozwala na jedną rundę poprawek i ona jest zużyta, więc nie wykonał też porównania dokumentów produktu z kodem ani odświeżenia z głównej gałęzi. Drogi: dopisać test w tym PR — koszt to jedna poprawka z przeglądem, po niej oba kroki, cofnięcie nic nie kosztuje; albo zostawić kod — dziś nic nie kosztuje, ryzyko trwa do napisania testu. Polecam dopisać test, bo jest mały, a to jedyna część nowego zachowania, której nic nie pilnuje. Słaby punkt: to kolejna runda dla luki, która dziś nie daje błędu. Poprawić tak, jak mówi uwaga, czy zostawić kod mimo niej?

### Poprawić albo przepuścić

2. Większości nowego zachowania nikt nie widział w działającej grze, tylko w testach: zapowiedzi różnej od reguły wygrywającej teraz, przypadków z napadem, śmiercią i ukończeniem, minuty rozstrzygnięcia walki i układu na telefonie. Jedyny zrzut ekranu został obejrzany i usunięty, więc żadnego tu nie ma. Jeśli wiersz zachowa się źle na ekranie, pierwszy zobaczy to gracz. Sprawdzenie w tym PR to jedna sesja z działającą grą; zadanie albo przepuszczenie dziś nic nie kosztuje i zostawia ryzyko. Polecam, żebyś sam sprawdził główny przypadek, bo to kilka minut i właśnie o niego prosiłeś. Słaby punkt: potrzebna postać, która zna już obie czynności. Sprawdzić w tym PR, zrobić z tego zadanie czy przepuścić? Kroki ręcznego sprawdzenia (wynik zapisz jako uwagę):
   1. Uruchom grę na swoim komputerze i wejdź na mapę postacią, która zna eksplorowanie i wędrowanie.
   2. W programie przejścia zostaw dwie reguły, w tej kolejności: zawsze eksploruj, zawsze wędruj.
   3. Gdy postać eksploruje nieodkryte pole, „Potem” powinno nazywać wędrowanie, a panel programu nadal zaznaczać eksplorowanie jako regułę wygrywającą.
   4. Gdy eksplorowanie skończy się bez odkrycia, postać powinna zacząć wędrować.

3. Dwa teksty mówią teraz coś trochę nieprawdziwego: uzasadnienie starszej decyzji o napadach nadal zalicza „Potem” do znaków reguły wygrywającej teraz, a nazwa jednego nowego testu mówi odwrotność tego, co test sprawdza. Gracz tego nie odczuje; może to zmylić kogoś, kto później pracuje nad kodem. Polecam poprawić razem z punktem 1, bo ta sama poprawka je udźwignie. Słaby punkt: zadanie kazało zostawić tę starszą decyzję bez zmian. Poprawić w tym PR, zrobić zadanie czy przepuścić?

4. Autor, próbując gry, zobaczył dwa błędy w konsoli przeglądarki zaraz po otwarciu strony, zanim cokolwiek zrobił. Nie zbadał ich i nic nie łączy ich z tą zmianą. Zrobić z tego zadanie?

5. Przegląd całej zmiany przeczytał w całości 18 z 76 wskazanych mu decyzji, pozostałe po zdaniach wiążących, i sam nazwał jedną, o tym, z czego zbudowana jest gra, jako związaną ze zmianą i nieprzeczytaną w całości. Polecam przepuścić, bo jej zdania wiążące przeczytał, a zmiana trzyma logikę gry z dala od przeglądarki. Słaby punkt: uzasadnienie z tej decyzji zostaje niewidziane. Doczytać w tym PR, zrobić zadanie czy przepuścić?

6. Pełne testy na tym komputerze trwały 16 minut 45 sekund, bez innego takiego przebiegu obok. Katalogi testów biegną już równolegle, najdłuższy 14 minut 43 sekundy; nie wiadomo, czy da się go podzielić. Zadanie mogłoby się nazywać „loop2: przyspieszyć pełną bramkę testów” i zacząć od ustalenia tego. Polecam je tylko, jeśli lokalne przebiegi będą częste, bo zwykle testy końcowe biegną na serwerze; słaby punkt: przebieg rośnie z każdym nowym testem. Zrobić z tego zadanie?

### Przyjmujesz scaleniem

Scalenie przyjmuje te punkty; jeśli któryś nie pasuje, powiedz który.

7. Razem z przepisaną decyzją o „Potem” zmieniły się testy, które cytują jej zdania: testy treści wiersza, jego rysowania i obszaru świata; jeden stary test zastąpiono, a jedna oczekiwana wartość zmieniła się z eksplorowania na wędrowanie, bo wiersz zapowiada teraz następną czynność.

## Koszt

Około 42 minut pracy orkiestratora i agentów, potem jeden pełny przebieg testów (16 min 45 s). 83,7 mln tokenów, w tym 82,1 mln z pamięci podręcznej i 271 tys. wyjściowych: autor (Haiku 5.5) 46,7 mln, recenzent (Opus 5.5) 26,4 mln, orkiestrator (Sonnet 5.5) 10,7 mln. Jeden przegląd całości, jedna poprawka i jeden jej przegląd.

## Jak scalać

Jeszcze nie scalaj: najpierw odpowiedz na punkt 1. Po poprawce scal commitem scalającym, który zachowuje commity.

Dokumenty produktu czekają na przegląd od 86 scaleń (ostatni 13.11.2026). Przegląd to skill `the-way-review-foundation`; stoi już na niego zadanie „Przegląd fundamentu loop2”. Nic w tym PR na to nie czeka.

</details>

## Technical changes

1. The row's text now comes from a forecast. `84f9cfdf` moves the row types and `nowLine` into the new `src/browser/sim/now-next.ts` with no change of behaviour, because `game.ts` stood near the size threshold.
2. `92b047f4` makes `nowAndNext` in `src/browser/sim/game.ts` run `advanceMinutes` to the end of the action under way, rewrites D-335 and updates tests in `tests/sim/rule-signs.test.mjs`, `tests/view/now-lines.test.mjs` and `tests/view/world-area.test.mjs`.
3. `eb3170b4` is the fix: window tests, the doc comment of `nowAndNext`, a comment of `now-rows.tsx` and the row of `now-next.ts` in `guidelines/coding-simulation-module.md`.

## Checks

1. The full tests passed on this computer; this run stands for the final gate. `python -B .the-way/task-cycle/gate_times.py --output .runs/task-cycles/potem-po-czynnosci/gate_times.md -- npm test` on `eb3170b4`, exit 0: node tests 4409 of 4409; Python tests 89, 97, 254 and 278 OK; foundation check 0 errors; instruction check 0 error, 0 warn. Long run: 1005 s, 0 other gate runs; `tests/invariants` 883 s, `tests/deploy` 751 s, run side by side. The result of CI stands on this request's page and was not waited for.
2. No gate ran on the base: the base `f38cb91e` is a merge commit with the tree of the merged head. The list of tests failing before the change is empty, taken from *Checks* of https://github.com/mariusznazar/loop2/pull/201.
3. What was not run: the return step and the reconciliation with the target branch, because a blocking finding remains.
4. The walk of the running game covered an empty program, a rule added during a wait and a discovery in the end minute. Not checked there: a forecast that differs from the winner now, an attack, a death or a completion in the window, the resolution minute, the phone layout. The one screenshot was inspected and kept nowhere.
5. Own-work checks: the author replaced the forecast with the winner now and three tests failed. The fix broke one line for each gap of finding 1; each broke a test except the one form argued equivalent, and the gap the review then found was not among them.
6. On the copy of the record: `private_paths_check.py` exit 0, `image_files_check.py` exit 0, `remarks_check.py` exit 0, `record_form_check.py` exit 0; the last two also exit 0 on the original.
7. Description: `request_check.py` exit 0 and `private_paths_check.py` exit 0.
8. Working copies left: none. Directories of earlier tasks kept: none.

## Foundation entries

1. D-335 (row 1, row 2, row 3, row 4): „Potem” names the rule the game picks when the action under way ends; the rule that wins now where an attack, a discovery, a death or a completion comes up to that end; the rule of the action started in the minute a fight resolves; as before in the other minutes of an attack and after the end.
2. Tests holding sentences of D-335 by a `decision:` line, altered or added: `tests/sim/rule-signs.test.mjs`, `tests/view/now-lines.test.mjs`, `tests/view/world-area.test.mjs`. No invariant test, surface or *Violated* mark changed.

## Minor findings

1. The name of one new test states the opposite of what it asserts. Reviewer: „The title of a new test says the opposite of what it asserts”, `tests/sim/rule-signs.test.mjs`, test „a death in the minutes between the end of the action and the end of the forecast from a later minute gives the rule that wins now”.
2. One comment line is longer than its neighbours; cosmetic. Reviewer: „An over-long comment line”, `src/browser/view/now-rows.tsx:5`.
3. The announcement is recomputed at every drawing of the screen; the cost is about a millisecond and the decision accepts it. Reviewer: „The forecast runs on every draw of the rows”, `src/browser/view/now-rows.tsx:107`.

## Findings outside the task's scope

1. The reasoning of an older decision can be read as saying „Potem” names the rule that wins now. Reviewer: „The rationale of D-309 still names „Potem” among the signs that name the rule that wins now”, `foundations/decisions.md`, D-309 *Rationale*.
2. Two console errors at page open, seen in the walk and not analysed. Author: „when the page opened, the console showed "2 errors" before any action”.

## Course of the cycle

- **Task and sources:** „Potem” shows the rule the program will pick after the action in progress; an independent task, its document as of 2026-12-08.
- **Process pin:** `06d828db98251f6433149fa2faf33df354b0a15a`.
- **Spec:** none; the task left no design choice open.
- **Route:** one author without a plan.
- **Plan:** none.
- **Choices:** 2, in the [questions table](https://github.com/mariusznazar/loop2/blob/3351b0405f68bad46efb2ef0af6bb70a153199d3/docs/task-cycles/potem-po-czynnosci/cycle.md).
- **Blocking findings left:** the rest of finding 1: no test forecasts after a fight at a minute other than the minute it resolves. Place: `src/browser/sim/game.ts:296`, `run.lastCombat.resolveMinute === run.minute`. With `===` changed to `<=` all 50 tests of `tests/sim/rule-signs.test.mjs` pass. The fix covered the other gaps of the finding and tested a different condition here (the result check, which is equivalent). What would close it, in the reviewer's words: „a test from a state after a won fight — e.g. the resolution test's state advanced to minute 206, where the explore started at 186 ends and wander starts — expecting the forecast after that wander, not wander itself”.
- **Record:** [record of the cycle](https://github.com/mariusznazar/loop2/tree/3351b0405f68bad46efb2ef0af6bb70a153199d3/docs/task-cycles/potem-po-czynnosci).
