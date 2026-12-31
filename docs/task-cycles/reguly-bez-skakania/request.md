**State: ready** — the change is made, reviewed and merged with the current main branch; items 1 to 3 below wait for your answer, and none blocks the merge.

## What you will see

In a map run a rule of the program keeps its height when a fight starts or ends, when a reason such as „trwa walka” comes or goes, and when the plaques „teraz” and „potem” move. You no longer tap a different rule than the one you aimed at.

- On a phone the column at the right of a rule is gone. The time, or whose turn it is, ends the line of the action. Under it is one fixed line: the reason on the left, the count „Wykonano” on the right.
- On a computer the column stays, and the reason stands after the action on one line.
- A reason that does not fit ends with „…”, and the whole of it stands in the opened rule.
- The plaques stand under the number of the rule.
- A folded function has one line under its name instead of two.

The screenshots show the list of rules before and after, with made-up data. They were taken before the latest main branch was merged in.

Phone, the program in a fight (before, after):

![phone in a fight, before](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/telefon-w-walce-przed.png?raw=true) ![phone in a fight, after](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/telefon-w-walce-po.png?raw=true)

Phone, the same program after the fight (before, after):

![phone after the fight, before](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/telefon-po-walce-przed.png?raw=true) ![phone after the fight, after](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/telefon-po-walce-po.png?raw=true)

Computer, in a fight (before, after):

![computer in a fight, before](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/komputer-w-walce-przed.png?raw=true) ![computer in a fight, after](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/komputer-w-walce-po.png?raw=true)

Computer, after the fight (before, after):

![computer after the fight, before](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/komputer-po-walce-przed.png?raw=true) ![computer after the fight, after](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/komputer-po-walce-po.png?raw=true)

The mark „!” of a rule that will surely not start, phone (before, after):

![phone with the mark, before](https://github.com/mariusznazar/screenshots/blob/b642c76bbc6ddd798b93210af7699d142d2dfcf6/loop2/reguly-bez-skakania/telefon-wykrzyknik-przed.png?raw=true) ![phone with the mark, after](https://github.com/mariusznazar/screenshots/blob/b642c76bbc6ddd798b93210af7699d142d2dfcf6/loop2/reguly-bez-skakania/telefon-wykrzyknik-po.png?raw=true)

The mark „!”, computer (before, after):

![computer with the mark, before](https://github.com/mariusznazar/screenshots/blob/b642c76bbc6ddd798b93210af7699d142d2dfcf6/loop2/reguly-bez-skakania/komputer-wykrzyknik-przed.png?raw=true) ![computer with the mark, after](https://github.com/mariusznazar/screenshots/blob/b642c76bbc6ddd798b93210af7699d142d2dfcf6/loop2/reguly-bez-skakania/komputer-wykrzyknik-po.png?raw=true)

The opened rule with its reason, phone and computer (after), and the Programs screen on a phone (after):

![phone, opened rule](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/telefon-edycja-po.png?raw=true) ![computer, opened rule](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/komputer-edycja-po.png?raw=true) ![phone, Programs](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/telefon-programy-po.png?raw=true)

### Underneath

Only the drawing of the screen changes; the game itself plays as before. New tests in a real browser hold the heights of the rows.

## For you to decide

### Needed from you

none

### Fix or let through

1. The change was tried only in a browser that imitates a phone. Not tried: dragging a rule with a finger, the screen after a map run has ended, and a real telephone. If something is off there, a player on a phone meets it first. Trying it in this request costs you a few minutes, and a fault found costs one more round of correction with its review; undoing that, nothing. A task for a later check costs a later session; undoing it, nothing. Letting it through costs nothing today, and a fault would need a later fix. I recommend letting it through and looking at it on your phone after the deployment, since the layout is measured at the phone's width; the weak point is that a finger drag behaves differently from a mouse. Try it now, make a task of it, or let it through?
   1. Open the game on your phone and start a map run with a program of several rules.
   2. Wait for a fight to start and end; no rule should move up or down.
   3. Drag one rule by its handle; it should move with its plaque and its line.
   4. Let the run end; the rows should keep their place.
2. On a computer, a row with a very long action can become one line taller during a run when its count „Wykonano” gains a digit, for example at the tenth time. It happens at most once per digit and only for the longest actions. Fixing it in this request costs one round of correction with its review, and undoing it nothing. A task costs a later session; undoing it, nothing. Letting it through leaves a rare jump of one line. I recommend letting it through, since it is rare and only on a computer; the weak point is that it is the very jump this task removes. Fix it now, make a task of it, or let it through? (Minor findings, 1)
3. With a very long program whose rules all hold (about fifty different actions), the game itself computes slowly: one state took about five seconds in a test. This code is not touched here, and whether a real player's program comes near it was not measured. Make a task of it? (Findings outside the task's scope, 1)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

4. The mark „!” stands on a phone at the right, beside the whole sentence of the rule. The day's advisor chose this in your name and you have not confirmed it; see the screenshots of the mark above.
5. The process allows one round of fixes after a review. The second review found that one behaviour of the new layout had no test, and the day's advisor agreed once, in your name and unconfirmed by you, to a second round that added only that test. A third reading passed it.
6. On a computer a long action now breaks onto a second line early, so that at least the first letters of a reason and „…” always show. Such a row is one line taller all the time. The other way, letting the action take the whole line, left the reason invisible.
7. In the opened rule the place for the reason is fixed: one line on a computer, two on a phone, sized for the longest reason of today. A new, longer kind of reason could move the fields below.
8. While the animation of choosing a rule plays on a computer, a row with a long action still grows; you start that animation yourself. On a phone this was fixed.
9. On a phone a folded function may gain a line when its count gets one more digit, because the count ends the line of the condition, as the task asked.
10. One decision in the project's records gained a sentence the task did not put in these words: on a computer a long action breaks early enough to leave room for a reason.
11. Tests that hold decisions of the project were added and rewritten for the new layout. One was removed: it checked a sign inside the folded function's line, which no longer shows a condition.

## Cost

About 2 h 10 min of working time, of which about 1 h 40 min waiting for tools, and about 43 million tokens, mostly read from the cache. Claude Opus 5.6 wrote and reviewed the change, Claude Sonnet 5.6 led the cycle. One fix round as the process allows and one more for a single test. Directories of earlier tasks still stand on the author's computer because the cleanup script could not tell they were no longer needed; nothing here waits for them.

## How to merge

Merge with a merge commit, not squash or rebase, so that the link to the record of the cycle survives.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana jest zrobiona, przejrzana i połączona z aktualną gałęzią główną; punkty 1–3 czekają na Twoją odpowiedź i żaden nie blokuje scalenia.

## Co zobaczysz

W przejściu mapy reguła programu ma stałą wysokość, gdy zaczyna się albo kończy walka, gdy pojawia się lub znika powód (np. „trwa walka”) i gdy przesuwają się plakietki „teraz” i „potem”. Nie trafiasz już palcem w inną regułę niż ta, w którą celowałeś.

- Na telefonie znika kolumna po prawej. Czas albo czyja tura stoi na końcu linii czynności. Pod nią jest jedna stała linia: po lewej powód, po prawej „Wykonano”.
- Na komputerze kolumna zostaje, a powód stoi za czynnością w jednej linii.
- Powód, który się nie mieści, kończy się na „…”, a w całości stoi w otwartej regule.
- Plakietki stoją pod numerem reguły.
- Zwinięta funkcja ma pod nazwą jedną linię zamiast dwóch.

Zrzuty przed i po są wyżej. Zrobiono je na zmyślonych danych, przed dołączeniem najnowszej gałęzi głównej.

### Pod spodem

Zmienia się tylko rysowanie ekranu; gra działa jak wcześniej. Wysokości wierszy pilnują nowe testy w prawdziwej przeglądarce.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić albo puścić

1. Zmianę sprawdzono tylko w przeglądarce udającej telefon. Nie sprawdzono: przeciągania reguły palcem, ekranu po zakończeniu przejścia i prawdziwego telefonu. Jeśli coś tam nie gra, zobaczy to najpierw gracz na telefonie. Sprawdzenie teraz to kilka Twoich minut, a znaleziona usterka to jedna runda poprawki z przeglądem; cofnięcie nic nie kosztuje. Zadanie na później to osobna sesja; cofnięcie nic nie kosztuje. Puszczenie dziś nic nie kosztuje, a usterka wymagałaby późniejszej poprawki. Polecam puścić i obejrzeć na telefonie po wdrożeniu, bo układ zmierzono na szerokości telefonu; słaby punkt: przeciąganie palcem działa inaczej niż myszą. Sprawdzić teraz, zrobić zadanie czy puścić?
   1. Otwórz grę na telefonie i zacznij przejście mapy z programem z kilkoma regułami.
   2. Poczekaj, aż walka się zacznie i skończy; żadna reguła nie powinna się przesunąć.
   3. Przeciągnij regułę za uchwyt; powinna jechać razem z plakietką i swoją linią.
   4. Poczekaj na koniec przejścia; wiersze powinny zostać na miejscu.
2. Na komputerze wiersz z bardzo długą czynnością może w trakcie przejścia urosnąć o linię, gdy liczba „Wykonano” zyska cyfrę (np. za dziesiątym razem). Zdarza się najwyżej raz na cyfrę i tylko przy najdłuższych czynnościach. Poprawka teraz to runda z przeglądem, cofnięcie nic nie kosztuje. Zadanie to osobna sesja. Puszczenie zostawia rzadki skok o linię. Polecam puścić, bo jest rzadki i tylko na komputerze; słaby punkt: to właśnie ten rodzaj skoku, który zadanie usuwa. Poprawić, zrobić zadanie czy puścić?
3. Przy bardzo długim programie, w którym wszystkie reguły się spełniają (około pięćdziesięciu czynności), sama gra liczy wolno: jeden stan zajął w teście około pięciu sekund. Ta zmiana tego kodu nie rusza i nie zmierzono, czy program gracza się do tego zbliża. Zrobić z tego zadanie?

### Akceptujesz, scalając

Scalenie przyjmuje te punkty; jeśli któryś Ci nie pasuje, napisz który.

4. Znak „!” stoi na telefonie po prawej, obok całego zdania reguły. Wybrał to doradca dnia w Twoim imieniu i nie masz tego potwierdzonego; zrzuty znaku są wyżej.
5. Proces pozwala na jedną rundę poprawek po przeglądzie. Drugi przegląd znalazł, że jedno zachowanie nowego układu nie ma testu, i doradca dnia zgodził się raz, w Twoim imieniu i bez Twojego potwierdzenia, na drugą rundę dodającą tylko ten test. Trzecie czytanie go przyjęło.
6. Na komputerze długa czynność łamie się teraz wcześniej, żeby zawsze było widać początek powodu i „…”. Taki wiersz jest stale o linię wyższy. Inaczej powód znikał całkiem.
7. W otwartej regule miejsce na powód jest stałe: jedna linia na komputerze, dwie na telefonie, na miarę najdłuższego dzisiejszego powodu. Nowy, dłuższy powód mógłby przesunąć pola pod nim.
8. Gdy na komputerze gra animacja wyboru reguły, wiersz z długą czynnością nadal rośnie; tę animację uruchamiasz sam. Na telefonie to poprawiono.
9. Na telefonie zwinięta funkcja może zyskać linię, gdy jej licznik zyska cyfrę, bo licznik stoi na końcu linii warunku, jak chciało zadanie.
10. Jedna decyzja w zapisach projektu dostała zdanie, którego zadanie tak nie ujęło: na komputerze długa czynność łamie się na tyle wcześnie, by zostało miejsce na powód.
11. Testy pilnujące decyzji projektu dodano i przepisano pod nowy układ. Jeden usunięto: sprawdzał znak w linii zwiniętej funkcji, która nie pokazuje już warunku.

## Koszt

Około 2 h 10 min pracy, z czego około 1 h 40 min czekania na narzędzia, i około 43 mln tokenów, głównie z cache. Claude Opus 5.6 napisał i przejrzał zmianę, Claude Sonnet 5.6 prowadził cykl. Jedna runda poprawek zgodna z procesem i jedna dodatkowa na pojedynczy test. Na komputerze autora zostały katalogi wcześniejszych zadań, bo skrypt sprzątający nie umiał stwierdzić, że są zbędne; nic na nie nie czeka.

## Jak scalić

Commitem scalającym, nie squash ani rebase, żeby przetrwał link do zapisu cyklu.

</details>

## Technical changes

- The height of a rule's row is kept through a map run: the row and the folded function get one layout with fixed lines, the reason of the rule is given from one place to the row, the folded function and the opened editing (`src/browser/view/rule-reasons.ts`, `rule-row.tsx`, `function-rows.tsx`, `rule-panel.tsx`, the two stylesheets). Commit b923f0676.
- The fix of the first review: room for a reason after a long action on a computer, tests for three unheld parts, the browser test reads names from the game's data. Commit e0f4c0c8c.
- The second fix, one test only: a row is as high with its reason as with the reason taken away. Commit 96c0f3845.
- The return step: three more tests, one link between two decisions. Commit ad7c7b666.
- Merge of main, with no conflict. Commit c0f7e263c.

## Checks

- The final gate is the CI run on the last head of this request; no full gate ran on the author's machine, on the user's instruction for this session. The result stands here once it ends.
- The reviews ran, on the merge commit: the two browser test files (42 tests pass), 360 tests in 24 files of the view tests, the build, the type check, and the foundation, instruction, lint, format and size checks. All passed.
- Trial breaks of the stylesheet each failed their test.
- Own-work check of the author: each of the ten points of the task holds, shown by the browser test and screenshots.
- Walk through the running product by the author, phone 360 × 740 and computer 1280 × 720: a run through the start of a fight kept one set of heights; editing held its fields; nothing scrolled sideways and no touch field was under 48 × 48 px. The animation of choosing a rule grew rows on the phone, which was fixed. The fixes repeated no walk. Not checked: a touch drag, the screen after a map run, a real telephone.
- One browser run failed once during the first fix, the page not opening within 15 s with every action in the test's program; the program was made shorter and the file passed twice. One run of the return step failed on a mistake of a new check, corrected in the test.

## Foundation entries

- D-1370, `row 1`: In a map run the row of a rule keeps its height whatever reason, plaque or fight comes or goes.
- D-1371, `row 2`: The reason stands on a line the row always has, is cut with „…” where too long, and is whole under the sentence of the open rule; on a computer a long action breaks early enough to leave room for its first letters; on a phone „!” stands beside the whole sentence.
- D-1372, `row 3`: The plaques „teraz” and „potem” stand under the number of the rule, one under the other.
- D-1373, `row 4`: A folded function keeps one line: its reason, or else the number and action of its rule that acts now or comes next. It narrows D-1371 for that row.
- D-1147, `row 4`: Under the name of a folded function stands one line in place of two.
- D-293, `projected`: On a phone the caption of the turn takes the place of the time „tura”.
- D-288, `projected`: The editing of a rule shows under its sentence what stops it.
- Tests with a `decision:` line added or changed for these entries, in `tests/view/` and `tests/browser/rule-row-heights.test.mjs`; the test of the announced sign in the lines of a folded function was removed (`tests/view/announced-sign.test.mjs`).

## Minor findings

1. A growing count can raise a row of a long action by one line on a computer: „In the computer layout a growing „Wykonano” can now make a row of a long action one line higher.” Place: `src/browser/program-panel.css`, `.rule-act > .rule-line`.

## Findings outside the task's scope

1. The simulation is slow on a long program whose rules all hold, in code this change does not touch: with the 50-odd actions of the data in one program, `nowAndNext` took 4.9 s for one state. Place: `src/browser/sim/fault-marks.ts`, `rule-faults.ts`, `understanding.ts`.

## Course of the cycle

- **Task and sources:** rules do not jump on a phone at the start and end of a fight; an independent task, ready on 2026-12-31; its source is remark 3 of pull request 319.
- **Process pin:** `05c7b2724b8d246d007518ad38d3e955c977fef8`, unmoved.
- **Spec:** none; the task's questions and settlements left no open design choice.
- **Route:** one author without a plan, one part of the product.
- **Plan:** none.
- **Choices:** one choice of the orchestrator in the questions table, and the author's own in the reports.
- **Blocking findings left:** none.
- **Record:** linked once committed.
