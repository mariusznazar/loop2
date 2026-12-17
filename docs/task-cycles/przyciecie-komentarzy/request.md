**State: draft** — the full tests have not yet run on this request; the CI run on the last head is the final gate, and nothing below waits for your answer except what is listed.

## What you will see

The comments in the game's code become shorter and say why the code is the way it is, not what it does line by line. The long history of saved-game versions 13–22 and the paragraphs that retell every branch of a function are gone from the comments; the reasons stay. A new rule about comments now stands in the coding guidelines, so every later change is reviewed against it. The old, narrower sentence about comments is removed from the decision on the sources of test expectations, so the rule has one home. Three small leftovers of the previous request are fixed: one stylesheet comment, and two tests that now name the decision they hold. The game itself does not change: no code outside comments was touched, which the review proved by comparing the code with comments left out.

### Underneath

The change touches comments in 17 files of the game, its server and its balance tool, plus the guidelines and the decision log; the code stands token for token as it was.

## For you to decide

### Needed from you

none

### Fix or let through

1. The review of the whole change did not open most of the decisions it selected: it read 3 of 52 listed decisions whole, and the other 49 by their binding sentences in the index, besides running through the headings of the rest. It named a few decisions that bear on the change as not read whole (the ones on the pattern files, on destructive buttons and on the size limit). If it missed a wrong comment, the next agent that copies one of these files inherits it. Having a fresh reviewer read those decisions whole costs one more review round; undoing it, nothing. Making a task of it leaves the gap; undoing it, a later review. Letting it through accepts that gap; undoing it, a correction after someone finds a wrong comment. I recommend letting it through, since the review also compared every rewritten comment with the code and found and had fixed eleven faults. Its weak point: a reason hidden in a decision that the reviewer only skimmed could still be lost. Read them in this request, make a task of it, or let it through? (Course of the cycle, Whole-change review.)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

2. The new comments rule pushes the five guideline files that an agent reading the browser part loads together to 120 282.8 tokens (characters ÷ 2.5), 282.8 above the 120 000 that the task of the guide for browser work used as its measure (it stood at 119 916.4 before this change, so the rule added 366). The advisor of the day judged that this does not block this task; the number is given here so that it is seen. The alternative was to shorten the rule, which the task's wording did not allow.
3. Two decision entries gained a clause, which the human did not see in the task: the decision on the account screen now says that "Zablokuj" is drawn as the destructive button, and the decision on the look of buttons now says the "positive" button is the plain button in all else. They only name what the two tests already check.
4. The test "Odbierz" now quotes the whole sentence of the button decision instead of a separate line for its end, because the rule for such quotations lets a line begin only at the start of a sentence. The test "Zablokuj" got a line naming the decision on the account list, quoting only what the test checks.

## Cost

About 31 minutes of work in all, on Claude Sonnet 5.5 (this session and the author) and Claude Opus 5.5 (the three reviews and the model probe); one fix round after the whole-change review and a review of the return step that passed. The table of stages in the record gives the tokens of each stage. No working copy of an agent stayed behind and no directory of an earlier task stands.

## How to merge

Merge with a merge commit that keeps the commits, because the link to the record survives only then. The foundation has waited for a review through 102 merges since the tag of the last review; the review is the skill `the-way-review-foundation`, started in a session in this repository, and the backlog already holds its open line ("Przegląd fundamentu loop2"); nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: wersja robocza** — pełne testy jeszcze nie przeszły na tym PR-ze; ostateczną bramką jest przebieg CI na ostatniej głowie, a na Twoją odpowiedź czeka tylko to, co wymieniono.

## Co zobaczysz

Komentarze w kodzie gry stają się krótsze i mówią, dlaczego kod jest taki, a nie co robi linia po linii. Z komentarzy zniknęła długa historia wersji zapisu gry 13–22 i akapity, które opowiadają każdą gałąź funkcji; uzasadnienia zostały. W wytycznych kodowania stoi nowa reguła o komentarzach, więc każda następna zmiana jest oceniana według niej. Starsze, węższe zdanie o komentarzach usunięto z decyzji o źródłach oczekiwań testów, żeby reguła miała jedno miejsce. Naprawiono też trzy drobiazgi z poprzedniego PR-a: jeden komentarz w arkuszu stylów i dwa testy, które teraz wskazują decyzję, którą sprawdzają. Sama gra się nie zmienia: poza komentarzami nie ruszono kodu, co recenzja potwierdziła, porównując kod bez komentarzy.

### Pod spodem

Zmiana dotyka komentarzy w 17 plikach gry, serwera i narzędzia do bilansu oraz wytycznych i dziennika decyzji; kod stoi znak w znak tak, jak stał.

## Do rozstrzygnięcia

### Potrzebne od Ciebie

none

### Popraw albo przepuść

1. Recenzja całej zmiany nie otworzyła większości wybranych decyzji: przeczytała w całości 3 z 52 wymienionych, a pozostałe 49 po zdaniach wiążących z indeksu, poza tym przejrzała same nagłówki reszty. Kilka decyzji dotyczących zmiany wskazała jako nieprzeczytane w całości (o plikach wzorcowych, o przyciskach niszczących i o limicie rozmiaru). Jeśli przeoczyła zły komentarz, następny agent, który skopiuje te pliki, odziedziczy błąd. Świeża recenzja czytająca te decyzje w całości kosztuje jedną rundę więcej; cofnięcie — nic. Zadanie na później zostawia lukę; cofnięcie — późniejszy przegląd. Przepuszczenie przyjmuje tę lukę; cofnięcie — poprawka po tym, jak ktoś znajdzie zły komentarz. Polecam przepuścić, bo recenzja porównała też każdy przepisany komentarz z kodem i znalazła, i kazała naprawić, jedenaście usterek. Słaby punkt: uzasadnienie ukryte w decyzji, którą recenzent tylko przejrzał, mogło zginąć. Czytać w tym PR-ze, zrobić zadanie, czy przepuścić? (Przebieg cyklu, Recenzja całej zmiany.)

### Akceptujesz przez scalenie

Scalenie przyjmuje te punkty; jeśli któryś Ci nie odpowiada, napisz który.

2. Nowa reguła o komentarzach podnosi pięć plików wytycznych, które agent pracujący nad częścią przeglądarkową ładuje razem, do 120 282,8 tokenów (znaki ÷ 2,5), czyli 282,8 ponad 120 000, którymi zadanie o przewodniku dla pracy z przeglądarką mierzyło ten zestaw (przed zmianą było 119 916,4, więc reguła dodała 366). Doradca dnia uznał, że to nie blokuje tego zadania; liczbę podaję, żeby była widoczna. Inną drogą było skrócenie reguły, na co brzmienie zadania nie pozwalało.
3. Dwa wpisy decyzji zyskały klauzulę, której nie widziałeś w zadaniu: decyzja o ekranie kont mówi teraz, że „Zablokuj” jest rysowany jako przycisk niszczący, a decyzja o wyglądzie przycisków, że przycisk „positive” jest zwykłym przyciskiem pod każdym innym względem. Nazywają tylko to, co dwa testy już sprawdzają.
4. Test „Odbierz” cytuje teraz całe zdanie decyzji o przyciskach zamiast osobnej linii dla jego końcówki, bo reguła cytowania pozwala zacząć linię tylko od początku zdania. Test „Zablokuj” dostał linię wskazującą decyzję o liście kont i cytującą tylko to, co test sprawdza.

## Koszt

W sumie około 31 minut pracy, na Claude Sonnet 5.5 (ta sesja i autor) i Claude Opus 5.5 (trzy recenzje i sonda modelu); jedna runda poprawek po recenzji całości i przeszła recenzja kroku powrotnego. Tabela etapów w rejestrze podaje tokeny każdego etapu. Żadna kopia robocza agenta nie została i nie stoi żaden katalog wcześniejszych zadań.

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
- Parts touched (part map): browser-view, simulation, account-server, balance-tools, product-foundation.

## Checks

- Final gate: the CI run on the request's last head (workflow `tests.yml`); its result stands below once it ended: pending at the time of the first description. No full run of the gate was made on the cycle's own system; the advisor of the day decided that CI is the final gate.
- Tests failing on the base: none; the list was taken from the final gate of the cycle of the merged branch `task/przewodnik-reguly-ogolne` (request 217, its *Checks*; record copy at commit 9f119d27), whose result was green; the base 90de073b is a merge commit with the tree of its second parent.
- Code character for character: the author compiled each touched code file with comments removed (11 files identical to base); the reviewer compared token sequences with the TypeScript parser on 13 files (SAME for all; a control with one `===` turned into `!==` was caught), twice (after the fix too).
- `python -B .the-way/elements/common/foundation_check.py` on the final tree, without `--skip-test-citations`: exit 0, 0 errors, no `listed:` line. `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings.
- Size of the five guideline files `guidelines/styleguide-browser-view.md`, `testing.md`, `coding.md`, `coding-browser-module.md`, `coding-browser-api-client.md`, characters ÷ 2.5: 119 916.4 on the base, 120 282.8 on the head (+366; over 120 000 by 282.8). The whole-change reviewer's own set (with `src/browser/AGENTS.md` in place of the last file) stands at 119 092 and 119 458; the reviewer found no such limit in the foundation or guidelines; the limit comes from the earlier task, named by the advisor of the day.
- Size rule of the decision on function and file size: the reviewer's run on base and head: both exit 0, 0 over a threshold in 528 files. Prettier on the touched files: exit 0; ESLint on the touched files (author): exit 0.
- Focused tests (author, after `npm ci` and `npm run build`): `tests/view/accounts-screen.test.mjs` and `tests/view/headquarters-screen.test.mjs`, 92 of 92 passed; `tests/view/accounts-screen.test.mjs` again after the fix, 26 of 26.
- Not run: the full gate on the cycle's own system (see above); any walk through the running product (not applicable: no screen changes).
- Form check of this description, check of private paths on it, and the four checks on the copy of the record: last runs are given below once made.
- Working copies left: none. Directories of earlier tasks kept: none.

## Foundation entries

- D-82 (row 1): the decision on the sources of test expectations now says nothing about comments; the rule about comments stands only in the coding guidelines.
- `### Comments` in `guidelines/coding.md` (rows 2 and 3): the template's rule with the sentence of loop2 and its own Good and Bad examples; Decision D-28, Invariant none.
- D-411 and D-44 (the cycle's): the `tests:` clauses of their *Verification* name what the tests „Zablokuj” and „Odbierz” hold.
- Tests holding a sentence of a decision by a line `decision:`, changed: `tests/view/headquarters-screen.test.mjs` („Odbierz”, the D-44 line extended to the whole sentence) and `tests/view/accounts-screen.test.mjs` („Zablokuj”, a new D-411 line). No invariant test was changed and no *Violated* mark set or cleared.

## Minor findings

none: every Minor finding of the whole-change review was fixed; the review of the fix and the review of the return step found none new. One side note of M-3 (the `tests:` clause of D-411) was taken by the return step.

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** independent task "loop2: trim the comments of the most changed files and move the comments rule to the coding guidelines", source the task document of the author's backlog (status `ready for cycle`, 2026-12-17); target `main` at 90de073b.
- **Process pin:** 389d57f1, unchanged by the task.
- **Spec:** none; Q0–Q3 and rows 1–3 settle every choice.
- **Route:** one author without a plan, class `same` (Sonnet 5.5), because it is one kind of work across many files; the strongest class (Opus 5.5) was fixed by a probe and used for the reviews. No discarded attempt.
- **Plan:** none.
- **Choices:** 2 other choices of the cycle, in the record's questions table (the class of the author; the final gate waits for the signal and then goes to CI).
- **Blocking findings left:** none.
- **Record:** written after the commit that adds it.
