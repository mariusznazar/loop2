**State: draft** — corrected for your answer to an item; the CI run on the new last head is the final gate and has not ended yet; one item of *Fix or let through* waits for your answer.

## What you will see

The comments in the game's code become shorter and say why the code is the way it is, not what it does line by line. The long history of saved-game versions 13–22 and the paragraphs that retell every branch of a function are gone from the comments; the reasons stay. A new rule about comments now stands in the coding guidelines, so every later change is reviewed against it. The old, narrower sentence about comments is removed from the decision on the sources of test expectations, so the rule has one home. Three small leftovers of the previous request are fixed: one stylesheet comment, and two tests that now name the decision they hold. The game itself does not change: no code outside comments was touched, which the review proved by comparing the code with comments left out.

### Underneath

The change touches comments in 17 files of the game, its server and its balance tool, plus the guidelines and the decision log; the code stands token for token as it was.

## For you to decide

### Needed from you

none

### Fix or let through

1. After you asked for the decisions to be read whole, a fresh reviewer did so and found three faults in comments of the simulation exemplar, which the author fixed and the reviewer passed. It also listed eight smaller ones that this correction did not fix, since the process leaves a smaller finding of a correction to the list: in the same file a few comments dropped a qualifier or a detail of what a function does (the gear after a death that spends the last use, the general rule of a restart, what "differs" means for a changed program, the "no other program" bound of the first chill, the inclusive boundary of a returned use), in the saved-game file two (the order in which a refusal names its reasons, and one decision number that now stands next to a clause it does not explain), and in the balance tool's file the seed no longer named. Whoever copies these comments into another file inherits the shorter statement; none of them gives a wrong picture of what the code does. Make a task of it? (Minor findings, 1–8.)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

2. The new comments rule pushes the five guideline files that an agent reading the browser part loads together to 120 282.8 tokens (characters ÷ 2.5), 282.8 above the 120 000 that the task of the guide for browser work used as its measure (it stood at 119 916.4 before this change, so the rule added 366). The advisor of the day judged that this does not block this task; the number is given here so that it is seen. The alternative was to shorten the rule, which the task's wording did not allow.
3. Two decision entries gained a clause, which the human did not see in the task: the decision on the account screen now says that "Zablokuj" is drawn as the destructive button, and the decision on the look of buttons now says the "positive" button is the plain button in all else. They only name what the two tests already check.
4. The test "Odbierz" now quotes the whole sentence of the button decision instead of a separate line for its end, because the rule for such quotations lets a line begin only at the start of a sentence. The test "Zablokuj" got a line naming the decision on the account list, quoting only what the test checks.
5. This correction answered your answer to an item of this request (the reading of the decisions), and the cycle judged that the task required what the correction changed: the task's second criterion says no reason of a comment disappears, and the three faults the reading found were lost reasons and a comment that stated less than the decision.

## Cost

About 44 minutes of work in all, on Claude Sonnet 5.5 (this session and the author) and Claude Opus 5.5 (the reviews and the model probe); two fix rounds (after the whole-change review and after the reading you asked for), each with its review, and a review of the return step that passed. The table of stages in the record gives the tokens of each stage. No working copy of an agent stayed behind and no directory of an earlier task stands.

## How to merge

Merge with a merge commit that keeps the commits, because the link to the record survives only then. The foundation has waited for a review through 102 merges since the tag of the last review; the review is the skill `the-way-review-foundation`, started in a session in this repository, and the backlog already holds its open line ("Przegląd fundamentu loop2"); nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: wersja robocza** — poprawione po Twojej odpowiedzi na punkt; przebieg CI na nowej ostatniej głowie jest ostateczną bramką i jeszcze się nie skończył; na Twoją odpowiedź czeka jeden punkt z „Popraw albo przepuść”.

## Co zobaczysz

Komentarze w kodzie gry stają się krótsze i mówią, dlaczego kod jest taki, a nie co robi linia po linii. Z komentarzy zniknęła długa historia wersji zapisu gry 13–22 i akapity, które opowiadają każdą gałąź funkcji; uzasadnienia zostały. W wytycznych kodowania stoi nowa reguła o komentarzach, więc każda następna zmiana jest oceniana według niej. Starsze, węższe zdanie o komentarzach usunięto z decyzji o źródłach oczekiwań testów, żeby reguła miała jedno miejsce. Naprawiono też trzy drobiazgi z poprzedniego PR-a: jeden komentarz w arkuszu stylów i dwa testy, które teraz wskazują decyzję, którą sprawdzają. Sama gra się nie zmienia: poza komentarzami nie ruszono kodu, co recenzja potwierdziła, porównując kod bez komentarzy.

### Pod spodem

Zmiana dotyka komentarzy w 17 plikach gry, serwera i narzędzia do bilansu oraz wytycznych i dziennika decyzji; kod stoi znak w znak tak, jak stał.

## Do rozstrzygnięcia

### Potrzebne od Ciebie

none

### Popraw albo przepuść

1. Po Twojej prośbie o przeczytanie decyzji w całości świeży recenzent to zrobił i znalazł trzy usterki w komentarzach wzorca modułu symulacji, które autor poprawił, a recenzent przepuścił. Wypisał też osiem drobniejszych, których ta poprawka nie ruszała, bo proces zostawia drobniejsze ustalenia poprawki na liście: w tym samym pliku kilka komentarzy gubi zastrzeżenie albo szczegół tego, co funkcja robi (sprzęt po śmierci zużywającej ostatnie użycie, ogólna reguła restartu, co znaczy „różni się” przy zmienionym programie, ograniczenie „i żaden inny program” przy pierwszym chłodzie, włączona granica zwróconego użycia), w pliku zapisu gry dwa (kolejność, w której odmowa podaje powody, i jeden numer decyzji stojący teraz przy zdaniu, którego nie tłumaczy), a w pliku narzędzia do bilansu ziarno, którego komentarz już nie nazywa. Kto skopiuje te komentarze do innego pliku, odziedziczy krótsze sformułowanie; żaden nie daje błędnego obrazu tego, co robi kod. Zrobić z tego zadanie? (Drobne ustalenia, 1–8.)

### Akceptujesz przez scalenie

Scalenie przyjmuje te punkty; jeśli któryś Ci nie odpowiada, napisz który.

2. Nowa reguła o komentarzach podnosi pięć plików wytycznych, które agent pracujący nad częścią przeglądarkową ładuje razem, do 120 282,8 tokenów (znaki ÷ 2,5), czyli 282,8 ponad 120 000, którymi zadanie o przewodniku dla pracy z przeglądarką mierzyło ten zestaw (przed zmianą było 119 916,4, więc reguła dodała 366). Doradca dnia uznał, że to nie blokuje tego zadania; liczbę podaję, żeby była widoczna. Inną drogą było skrócenie reguły, na co brzmienie zadania nie pozwalało.
3. Dwa wpisy decyzji zyskały klauzulę, której nie widziałeś w zadaniu: decyzja o ekranie kont mówi teraz, że „Zablokuj” jest rysowany jako przycisk niszczący, a decyzja o wyglądzie przycisków, że przycisk „positive” jest zwykłym przyciskiem pod każdym innym względem. Nazywają tylko to, co dwa testy już sprawdzają.
4. Test „Odbierz” cytuje teraz całe zdanie decyzji o przyciskach zamiast osobnej linii dla jego końcówki, bo reguła cytowania pozwala zacząć linię tylko od początku zdania. Test „Zablokuj” dostał linię wskazującą decyzję o liście kont i cytującą tylko to, co test sprawdza.
5. Ta poprawka odpowiedziała na Twoją odpowiedź na punkt tego PR-a (przeczytanie decyzji), a cykl uznał, że zadanie wymagało tego, co poprawka zmienia: drugie kryterium zadania mówi, że żadne uzasadnienie komentarza nie znika, a trzy usterki, które znalazło czytanie, to zgubione uzasadnienia i komentarz mówiący mniej niż decyzja.

## Koszt

W sumie około 44 minuty pracy, na Claude Sonnet 5.5 (ta sesja i autor) i Claude Opus 5.5 (recenzje i sonda modelu); dwie rundy poprawek (po recenzji całości i po czytaniu, o które prosiłeś), każda z własną recenzją, oraz przeszła recenzja kroku powrotnego. Tabela etapów w rejestrze podaje tokeny każdego etapu. Żadna kopia robocza agenta nie została i nie stoi żaden katalog wcześniejszych zadań.

## Jak scalić

Scal commitem scalającym, który zachowuje commity, bo odnośnik do rejestru przetrwa tylko tak. Fundament czeka na przegląd od 102 scaleń od tagu ostatniego przeglądu; przegląd to skill `the-way-review-foundation`, uruchamiany w sesji w tym repozytorium, a backlog ma już jego otwartą linię („Przegląd fundamentu loop2”); nic w tym PR-ze na niego nie czeka.

</details>

## Technical changes

- 99ee3182: `### Comments` in `guidelines/coding.md` (decision D-28, invariant none, Good and Bad of loop2); D-82 narrowed (binding sentence, *Verification*, *Rationale*); `guidelines/testing.md` "Where the expected value comes from".
- 2807feea: comments of the exemplar files cut by the rule: `src/browser/sim/game.ts`, `src/browser/sim/saved-game.ts` (the version history 13–22 removed), `src/browser/view/account-card.tsx`, `src/server/database.ts`, `src/server/account-policy.ts`, `balance/engine.mjs`. Six exemplar files stayed as they were because their comments already meet the rule: `src/browser/sim/data/resources.ts`, `src/server/app.ts`, `src/server/passwords.ts`, `src/server/session-store.ts`, `src/server/account-mail.ts`, `src/browser/account-api.ts` (the whole-change review read each whole and agreed).
- 32625358: `src/browser/sim/run.ts`, `src/browser/sim/types.ts`. 57c7713a: `src/browser/view/game-view.ts`, `src/browser/view/maps-screen.tsx`, `src/browser/view/program-editor.ts`.
- e367c94c: comment in `src/browser/styles.css` points to D-507; the `decision:` lines of the tests „Odbierz” (`tests/view/headquarters-screen.test.mjs`) and „Zablokuj” (`tests/view/accounts-screen.test.mjs`).
- 562d7c7d: the fix for the whole-change review: six reasons put back (I-1), five over-wide comments made true (I-2), and the Minor findings M-1 (`startRun`), M-2 (`nowAndNext`), M-3 (the D-411 line quotes what the test holds), M-4 (`account-policy.ts` no longer copies the numbers of its constants); about ten more qualifiers or contracts the author restored after sweeping its other rewritten blocks, checked by the review of the fix.
- 736af1b7: the return step: the `tests:` clauses of D-411 and D-44 in `foundations/decisions.md`.
- 1f083e49 (correction 1): the comments of `nowAndNext` (the minute an attack resolves put back with its decision; the contract and reason of „Teraz” put back) and `withSaveTime` ("or first solving", "than the new count", and why the saved copy may differ from the state) in `src/browser/sim/game.ts`; comments only.
- Parts touched (part map): browser-view, simulation, account-server, balance-tools, product-foundation.

## Checks

- Final gate: the CI run on the request's last head (workflow `tests.yml`); an earlier run on the head 83e54e59 (before correction 1) passed: check `tests`, conclusion `success`, started 2026-12-17 16:20:31 UTC, ended 16:30:49 UTC (10 minutes 18 seconds), https://github.com/mariusznazar/loop2/actions/runs/50099472728/job/154467146093. The result of the run on the head after correction 1 stands below once it ended. No full run of the gate was made on the cycle's own system; the advisor of the day decided that CI is the final gate. No check failed or did not run; no long check (none over 15 minutes).
- Tests failing on the base: none; the list was taken from the final gate of the cycle of the merged branch `task/przewodnik-reguly-ogolne` (request 217, its *Checks*; record copy at commit 9f119d27), whose result was green; the base 90de073b is a merge commit with the tree of its second parent.
- Code character for character: the author compiled each touched code file with comments removed (11 files identical to base); the reviewer compared token sequences with the TypeScript parser on 13 files (SAME for all; a control with one `===` turned into `!==` was caught), twice (after the fix too).
- `python -B .the-way/elements/common/foundation_check.py` on the final tree, without `--skip-test-citations`: exit 0, 0 errors, no `listed:` line. `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings.
- Size of the five guideline files `guidelines/styleguide-browser-view.md`, `testing.md`, `coding.md`, `coding-browser-module.md`, `coding-browser-api-client.md`, characters ÷ 2.5: 119 916.4 on the base, 120 282.8 on the head (+366; over 120 000 by 282.8). The whole-change reviewer's own set (with `src/browser/AGENTS.md` in place of the last file) stands at 119 092 and 119 458; the reviewer found no such limit in the foundation or guidelines; the limit comes from the earlier task, named by the advisor of the day.
- Size rule of the decision on function and file size: the reviewer's run on base and head: both exit 0, 0 over a threshold in 528 files. Prettier on the touched files: exit 0; ESLint on the touched files (author): exit 0.
- Correction 1: the fresh reviewer read all 18 named decisions whole and two kind guidelines whole (the other ten kind guidelines only searched for rules on comments; the guideline `guidelines/coding.md` only in its new rule); its own script found the code of the 12 changed product files identical to base before and after the fix (control run caught a code change); the review of the fix: `PASS`, `Unread material` none. `foundation_check.py` after the fix (author): 0 errors. The return step was not repeated: the correction changed comments of one code file only.
- Focused tests (author, after `npm ci` and `npm run build`): `tests/view/accounts-screen.test.mjs` and `tests/view/headquarters-screen.test.mjs`, 92 of 92 passed; `tests/view/accounts-screen.test.mjs` again after the fix, 26 of 26.
- Not run: the full gate on the cycle's own system (see above); any walk through the running product (not applicable: no screen changes).
- Form check of this description: `python -B .the-way/task-cycle/request_check.py .runs/task-cycles/przyciecie-komentarzy/request.md --task .runs/task-cycles/przyciecie-komentarzy/frozen-task.md`, exit 0 (2 runs); check of private paths on it: `python -B .the-way/task-cycle/private_paths_check.py .runs/task-cycles/przyciecie-komentarzy/request.md`, exit 0 (2 runs).
- The four checks on the copy of the record (`docs/task-cycles/przyciecie-komentarzy`, 1 run each, all exit 0), all under `python -B .the-way/task-cycle/`: `private_paths_check.py` (18 files, 0 listed), `image_files_check.py` (0 listed), `remarks_check.py` (6 reports, 4 items, 0 not in the remarks), `record_form_check.py` (2 sub-items read, 0 reasons). The remarks check and the form check also ran on the original: exit 0.
- Working copies left: none. Directories of earlier tasks kept: none.

## Foundation entries

- D-82 (row 1): the decision on the sources of test expectations now says nothing about comments; the rule about comments stands only in the coding guidelines.
- `### Comments` in `guidelines/coding.md` (rows 2 and 3): the template's rule with the sentence of loop2 and its own Good and Bad examples; Decision D-28, Invariant none.
- D-411 and D-44 (the cycle's): the `tests:` clauses of their *Verification* name what the tests „Zablokuj” and „Odbierz” hold.
- Tests holding a sentence of a decision by a line `decision:`, changed: `tests/view/headquarters-screen.test.mjs` („Odbierz”, the D-44 line extended to the whole sentence) and `tests/view/accounts-screen.test.mjs` („Zablokuj”, a new D-411 line). No invariant test was changed and no *Violated* mark set or cleared.

## Minor findings

Every Minor finding of the whole-change review was fixed (side note of M-3 by the return step). The review of correction 1 (`reports/review-correction-1-report.md`) listed eight more, not fixed by the correction (reviewer's words shortened only where marked):

1. `src/browser/sim/game.ts:643-655` (`teamAfterDeath`) — a qualifier of D-190 and two details of the clock lost: "given back otherwise, the death that spends the last use included" became "taken where no use is left at `nowMs` ... and given back otherwise", which can be read as after the spend; "the uses that returned up to `nowMs`, that moment included, count first" and "a death with the clock running leaves its moment as it runs" are narrowed.
2. `src/browser/sim/game.ts:568-574` (`restart`) — the general case lost, the exception kept alone: the new map run takes the skills of the one it replaces, its repertoire with them; after a death that took everything, the skills the team's character was left with.
3. `src/browser/sim/saved-game.ts:2003-2012` (`loadSavedGame`) — "in this order" lost: the head lists the reasons of a refusal without saying that the order decides between reasons (a document of another version naming an unknown archetype gets `version`); `guidelines/coding-saved-game.md` gives the order, so the loss is a lesser one.
4. `src/browser/sim/saved-game.ts:1676-1681` (`earningLoop`) — "goes on" lost and D-241 moved onto another clause: the head reads "a `MapRun` of that character that stands on a map it has completed (D-241, D-490)"; the code still refuses an ended run, and D-241 now stands next to a clause that is D-490's, with no explanation of its own, against the rule that a decision number stands beside the explanation (`guidelines/coding.md:319-321`).
5. `src/browser/sim/game.ts:434-443` (`setProgram`) and `game.ts:594-600` (`end`) — what "differs" and "the same" mean is lost: a change in the identity counters alone resets the streak, which "A copy that differs" does not tell; `end` dropped "of the same identity" from the rule's count.
6. `src/browser/sim/game.ts:823-837` (`advanceMinutes`) — "and no other program" lost: the rule of the first chill enters the copy, its base and the copy's program, each by `withFirstChillRule` on its own content, and no other program.
7. `balance/engine.mjs:304-310` (`runOnce`) — the seed no longer named: D-437 names the explicit seed as one of the things the engine shows a new file of the kind; the parameter still carries it.
8. `src/browser/sim/game.ts:117-120` (`resurrectionHasUse`) — the boundary lost: the uses whose moment has come count as returned, that moment included; neither the name nor the types give it.

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** independent task "loop2: trim the comments of the most changed files and move the comments rule to the coding guidelines", source the task document of the author's backlog (status `ready for cycle`, 2026-12-17); target `main` at 90de073b.
- **Process pin:** 389d57f1, unchanged by the task.
- **Spec:** none; Q0–Q3 and rows 1–3 settle every choice.
- **Route:** one author without a plan, class `same` (Sonnet 5.5), because it is one kind of work across many files; the strongest class (Opus 5.5) was fixed by a probe and used for the reviews. No discarded attempt.
- **Plan:** none.
- **Choices:** 2 other choices of the cycle, in the record's questions table (the class of the author; the final gate waits for the signal and then goes to CI).
- **Corrections:** correction 1, your answer to item 1 of the first description (do it in this request), remarks `reports/correction-1-remarks.md` in the record; no reset base (the branch was not reset; the fix is the commit 1f083e49 on top).
- **Blocking findings left:** none.
- **Record:** https://github.com/mariusznazar/loop2/tree/75ec67770245f094108b9ae857c30327d1c599b2/docs/task-cycles/przyciecie-komentarzy (the commit that adds it; the next commit removes it from the branch).
