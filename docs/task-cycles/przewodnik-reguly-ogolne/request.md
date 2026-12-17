**State: ready** — corrected for your answers to four items; one item under "Fix or let through" waits for your answer, the rest you accept by merging.

## What you will see

Nothing changes in the game: no screen looks or behaves differently, and the only code that changed is comments. What changes is the paper the game's look is kept on.

- The style guide for the game's screens now holds only general rules, plus a short section for each of the screens (Siedziba, Postać, Mapy, Programy, Wiedza, the screen of a map run and the list of accounts). A section lists which decisions the screen carries out, where its file is and what to look for in it, and a short list of rules of that screen that no decision and no general rule states, each with its reason. The old long descriptions of what each screen shows are gone.
- The three broad decisions about colours of signals, neutral colours and shared controls no longer say how one place uses them. What was said about one place moved to a decision of its own: the body row of a map run, the program editor's state bar and bracket lines, the icons of the map drawing, the bar of the practice of a tree, the waiting texts of the forms, and the list of destructive buttons. Places that already had a decision (the badge over the mage's head, the flying icon, the header bar, the plaque of a discovery, the strip of a region, the character's card on Siedziba and others) took their sentences there. One more decision now says where such a sentence goes.
- After your answers: the list of destructive buttons now also holds „Zablokuj” of the list of accounts, the lines of a bracket of a condition are covered wherever the program editor draws them (the field of a condition, the row of a rule and the header of a group), and the five stale references are corrected.
- The five guideline files an agent reads for a change to the game's look total 119 916 tokens, under the 120 000 the next task needs to read the guide in one go.

### Underneath

Sentences of three decisions that named a single place moved to the decisions of those places, with their reasons and tests, and the quotations in the tests' comments follow them; the guide's table of roles and its rules point at the new places.

## For you to decide

### Needed from you

none

### Fix or let through

1. Three small things still stand after the correction: a comment in a stylesheet lists the destructive buttons without „Zablokuj” (it was incomplete before: it also misses „Zacznij od zera”, „Odrzuć” and „Usuń z regułami”); no line in the tests quotes the new end of the sentence saying that the button in the signal colour is otherwise the plain button, though the test that checks that meaning stands; and the test that draws „Zablokuj” as a destructive button carries no line naming the decision that says so. Nothing the player sees is affected; whoever later changes one of them may miss the reference. Make a task of it? (Minor findings, 1-3)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

2. To bring the five guideline files under 120 000 tokens the cycle first shortened the wording of the rule lists of the finished screens (Siedziba, Postać, Mapy, the list of accounts) without removing a rule, and then removed 64 rules of the parts the next tasks rebuild (the program editor, the window of a rule, the tutorial's hints, Wiedza, the screen of a map run). The cycle could not tell which of the removed rules concern something the rebuild leaves unchanged, so it wrote all 64, with their full texts and reasons, into a notes file of the project outside the repository, and four notes under "to round 1 of task N" for tasks 4, 5, 6 and 7 pointing at them; whoever refines each task decides which survive. Another way was to keep part of the removed rules; it did not fit the limit. Only about 80 tokens of margin remain, so the next addition to any of the five files will break the limit again.
3. The test of the button „Odbierz” in `positive` now quotes the sentence about the button kind of that colour, not the decision about the earnings that the plan named; both describe the button the test draws, and the first is the one that lists the kind.
4. One clause that named a button waiting for the server, „Zacznij od zera”, left the decision on shared controls: it only applied the general sentence that any waiting control is disabled and added nothing, so by the task's own rule it gets no sentence.
5. The foundation entries the cycle wrote that you did not see in the task are the new decisions; each is in "Foundation entries" with its sentence, and the two the cycle wrote from the rows of the task carry a pair of examples (a "complies" and a "violates") that the cycle wrote, which agents will compare later changes with. The meaning in one sentence each: the list of destructive buttons (now with „Zablokuj”) stands in a decision of its own, so that adding a destructive button changes no decision about controls; a sentence about a shared control stays in the decision for the whole game even when one place uses it today, and what one place draws itself stands in that place's decision; the body row of a map run applies the colours of the game; the program editor's state bar of a rule takes the signal colours; the lines of a condition's bracket, wherever the editor draws them, take the grey of the condition's words; the icons of the map drawing take the strong text colour though they are no text; the bar of a tree's practice takes a dark track and a light fill; and the waiting texts of the forms, of „Wyślij ponownie” and of the pull of earlier programs. Three of them have no "rejected" way, since the sources the cycle had name none.
6. Where the old text of a screen's list gave a rule no reason, the cycle wrote one from the layout or from the decision the rule rests on, and where it found none it said only that. This is mostly in the Siedziba list (for example why a block is 300 px wide), a few in Postać and Mapy. The cycle's reviewers called this a gap in the sources, not an error; if a reason is wrong for you, say which.
7. Changed invariant tests and the invariant on contrast: 26 test files changed only in comments (the lines that say which decision's sentence a test protects), and one test gained a line naming the decision on destructive buttons; no test code or expectation changed. The invariant on the contrast of colours now derives from the new decisions that hold its thresholds, and each of them names it among its checks. The foundation check, run without skipping the quotations, listed nothing.
8. This correction answered your answers to items of this request, and the cycle judged that the task required what the first two asked to change (the five stale references, and the reading's finding that the lines of a bracket were left without a decision outside the field of a condition) and did not require the third (adding „Zablokuj” to the list of destructive buttons, which the task fixed otherwise).

## Cost

About five and a half hours from the start to this corrected request, of which 28 minutes were the whole test suite on the base on this machine (7 minutes 21 seconds in CI). Agents used about 123.4 million tokens on Sonnet, 100.5 million on Opus and 41.3 million on Haiku (mostly cached reads). Three review rounds each needed one fix or correction and its review, plus a repair of one rule during the work and a retry of one slice on a stronger model. The table of stages is in the record linked under "Course of the cycle".

## How to merge

Merge with a merge commit that keeps the commits, since the link to the record survives only then (this repository merges pull requests that way). The foundation has waited for a review through 101 merges since the tag of the last review; the review is the skill `the-way-review-foundation`, started in a session in this repository, and the backlog already holds its line "Przegląd fundamentu loop2" — nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — poprawione po Twoich odpowiedziach na cztery pozycje; jedna pozycja w „Do poprawienia albo przepuszczenia” czeka na Twoją odpowiedź, resztę przyjmujesz scaleniem.

## Co zobaczysz

W grze nic się nie zmienia: żaden ekran nie wygląda ani nie działa inaczej, a w kodzie zmieniły się tylko komentarze. Zmienia się papier, na którym trzyma się wygląd gry.

- Przewodnik stylu dla ekranów gry trzyma teraz tylko reguły ogólne i krótką sekcję każdego ekranu (Siedziba, Postać, Mapy, Programy, Wiedza, ekran wyprawy i lista kont). Sekcja podaje, które decyzje ekran realizuje, gdzie leży jego plik i czego w nim szukać, oraz krótką listę reguł tego ekranu, których nie mówi żadna decyzja ani reguła ogólna, każdą z powodem. Dawne długie opisy tego, co ekran pokazuje, zniknęły.
- Trzy szerokie decyzje o kolorach sygnałów, kolorach neutralnych i wspólnych kontrolkach nie mówią już, jak używa ich jedno miejsce. To, co mówiły o jednym miejscu, przeszło do decyzji tego miejsca: wiersza ciała w przejściu, paska stanu i linii nawiasu w edytorze programu, ikon rysunku mapy, paska wprawy drzewa, tekstów oczekiwania formularzy i listy przycisków niszczących. Miejsca, które miały już swoją decyzję (plakietka nad głową maga, lecąca ikona, pasek w nagłówku, plakietka odkrycia, pasek krainy, karta postaci w Siedzibie i inne), przejęły tam swoje zdania. Jedna decyzja więcej mówi, dokąd takie zdanie trafia.
- Po Twoich odpowiedziach: lista przycisków niszczących zawiera teraz także „Zablokuj” z listy kont, linie nawiasu warunku są objęte wszędzie, gdzie edytor programu je rysuje (pole warunku, wiersz reguły i nagłówek grupy), a pięć nieaktualnych odwołań jest poprawionych.
- Pięć plików wytycznych, które agent czyta przy zmianie wyglądu gry, ma razem 119 916 tokenów, poniżej 120 000, których potrzebuje następne zadanie, żeby przeczytać przewodnik za jednym razem.

### Pod spodem

Zdania trzech decyzji, które nazywały jedno miejsce, przeniosły się do decyzji tych miejsc razem z powodami i testami, a cytaty w komentarzach testów poszły za nimi; tabela ról przewodnika i jego reguły wskazują nowe miejsca.

## Do rozstrzygnięcia

### Potrzebne od Ciebie

none

### Do poprawienia albo przepuszczenia

1. Po korekcie zostały trzy drobiazgi: komentarz w arkuszu stylów wylicza przyciski niszczące bez „Zablokuj” (był niepełny już wcześniej: brakuje mu też „Zacznij od zera”, „Odrzuć” i „Usuń z regułami”); żadna linia w testach nie cytuje nowego końca zdania, że przycisk w kolorze sygnału jest poza tym zwykłym przyciskiem, choć test sprawdzający to znaczenie stoi; a test, który rysuje „Zablokuj” jako przycisk niszczący, nie ma linii z decyzją, która tak mówi. Gracz niczego nie odczuje; kto później zmieni któryś z tych elementów, może pominąć odwołanie. Zrobić z tego zadanie? (Drobne uwagi, 1-3)

### Przyjmujesz scaleniem

Scalenie przyjmuje te pozycje; jeśli któraś Ci nie odpowiada, powiedz która.

2. Żeby zejść poniżej 120 000 tokenów w pięciu plikach wytycznych, cykl najpierw skrócił brzmienie list reguł ekranów skończonych (Siedziba, Postać, Mapy, lista kont), bez usuwania reguły, a potem zdjął 64 reguły części, które przebudują następne zadania (edytor programu, okno reguły, podpowiedzi samouczka, Wiedza, ekran wyprawy). Cykl nie umiał rozstrzygnąć, które ze zdjętych reguł dotyczą rzeczy, której przebudowa nie zmienia, więc wpisał wszystkie 64 z pełnymi tekstami i powodami do pliku uwag projektu poza repozytorium, a w nim cztery punkty „do tury 1 zadania N” dla zadań 4, 5, 6 i 7, które na nie wskazują; filtruje je refiner każdego zadania. Inna droga, zostawienie części zdjętych reguł, nie mieściła się w limicie. Zostało tylko około 80 tokenów zapasu, więc następny dopisek do któregokolwiek z pięciu plików znów przekroczy limit.
3. Test przycisku „Odbierz” w `positive` cytuje teraz zdanie o rodzaju przycisku w tym kolorze, nie decyzję o zarobkach, którą wskazywał plan; obie opisują przycisk, który test rysuje, a pierwsza jest tą, która wylicza rodzaj.
4. Jedno zdanie, które nazywało przycisk czekający na serwer, „Zacznij od zera”, wyszło z decyzji o wspólnych kontrolkach: tylko stosowało ogólne zdanie, że każda czekająca kontrolka jest wyłączona, i nic nie dodawało, więc według reguły samego zadania nie dostaje zdania.
5. Wpisy fundamentu, które cykl napisał, a których nie widziałeś w zadaniu, to nowe decyzje; każda stoi w „Foundation entries” ze swoim zdaniem, a dwie napisane z wierszy zadania mają parę przykładów („zgodne” i „naruszone”) napisaną przez cykl, z którą agenci będą porównywać późniejsze zmiany. Sens po jednym zdaniu: lista przycisków niszczących (teraz z „Zablokuj”) stoi w osobnej decyzji, więc dodanie takiego przycisku nie zmienia decyzji o kontrolkach; zdanie o wspólnej kontrolce zostaje w decyzji dla całej gry, nawet gdy dziś używa jej jedno miejsce, a to, co jedno miejsce rysuje samo, stoi w decyzji tego miejsca; wiersz ciała w przejściu stosuje kolory gry; pasek stanu reguły w edytorze programu bierze kolory sygnałów; linie nawiasu warunku, gdziekolwiek edytor je rysuje, biorą szarość słów warunku; ikony rysunku mapy biorą kolor mocnego tekstu, choć nie są tekstem; pasek wprawy drzewa ma ciemny tor i jasne wypełnienie; teksty oczekiwania formularzy, „Wyślij ponownie” i wciągania wcześniejszych programów. Trzy z nich nie mają drogi odrzuconej, bo źródła, które miał cykl, żadnej nie podają.
6. Gdzie stary tekst listy ekranu nie dawał regule powodu, cykl napisał go z układu albo z decyzji, na której reguła stoi, a gdzie nie znalazł żadnego, napisał tylko to. Najwięcej tego jest w liście Siedziby (na przykład czemu blok ma 300 px), kilka w Postaci i Mapach. Recenzenci cyklu uznali to za lukę w źródłach, nie za błąd; jeśli któryś powód jest dla Ciebie zły, powiedz który.
7. Zmienione testy niezmienników i niezmiennik kontrastu: 26 plików testów zmieniło się tylko w komentarzach (linie mówiące, którego zdania której decyzji test pilnuje), a jeden test dostał linię z decyzją o przyciskach niszczących; kod ani oczekiwania testów się nie zmieniły. Niezmiennik kontrastu kolorów wywodzi się teraz także z nowych decyzji, które trzymają jego progi, a każda z nich wymienia go wśród swoich sprawdzeń. Sprawdzenie fundamentu bez pomijania cytatów nic nie wylistowało.
8. Ta korekta odpowiadała na Twoje odpowiedzi na pozycje tego zgłoszenia, a cykl uznał, że zadanie wymagało tego, o co prosiły dwie pierwsze (pięć nieaktualnych odwołań i ustalenie z czytania, że linie nawiasu zostały bez decyzji poza polem warunku), a nie wymagało trzeciej (dopisania „Zablokuj” do listy przycisków niszczących, którą zadanie ustaliło inaczej).

## Koszt

Około pięciu i pół godziny od początku do tego poprawionego zgłoszenia, z czego 28 minut to cały zestaw testów na bazie na tej maszynie (7 minut 21 sekund w CI). Agenci zużyli około 123,4 mln tokenów na Sonnecie, 100,5 mln na Opusie i 41,3 mln na Haiku (głównie odczyty z pamięci podręcznej). Trzy rundy przeglądu wymagały po jednej poprawce lub korekcie i przeglądzie, do tego naprawa jednej reguły w trakcie pracy i ponowna próba jednego kawałka na mocniejszym modelu. Tabela etapów jest w rekordzie, do którego link jest w „Course of the cycle”.

## Jak scalić

Scal commitem scalającym, który zachowuje commity, bo link do rekordu przeżyje tylko wtedy (to repozytorium tak scala zgłoszenia). Fundament czeka na przegląd po 101 scaleniach od tagu ostatniego przeglądu; przegląd to skill `the-way-review-foundation` uruchomiony w sesji w tym repozytorium, a w backlogu jest już jego linia „Przegląd fundamentu loop2” — nic w tym zgłoszeniu na niego nie czeka.

</details>

## Technical changes

The first request opened with forty files changed (673 insertions, 1929 deletions at the head of the whole change; the fixes and the return step added comment-only changes in 30 more places); correction 1 adds five files (`foundations/decisions.md`, `guidelines/styleguide-browser-view.md`, `tests/view/accounts-screen.test.mjs`, `tests/view/headquarters-screen.test.mjs`, `tests/view/run-header.test.mjs`; 19 insertions, 18 deletions).

- `foundations/decisions.md`: eight new decisions (D-507 to D-514), the sentences of D-39, D-40 and D-44 that named one place moved out, and the receiving decisions (D-133, D-320, D-322, D-331, D-365, D-447, D-502, D-503, D-217, D-246, D-222, D-45) took them; references in D-157, D-173, D-271, D-279, D-311, D-329 follow; D-38's example now says ten required rules; D-423, D-450, D-498 and D-501 changed only in the tests their *Verification* names. Correction 1: D-507 gained a second paragraph naming „Zablokuj” (D-411); D-511 now covers the program editor (the field of a condition, the row of a rule, the header of a group); D-44 says again that the button in `positive` is the plain button in all else; D-133 says again "in the header"; D-512's rationale names D-43; form slips in D-514 and D-509.
- `foundations/invariants.md`: `design-token-contrast` *Derives from* gained D-509, D-331, D-320, D-133, D-322 and D-513.
- `guidelines/styleguide-browser-view.md`: new rule "Sections of screens"; one short section for each screen of the game and the list of accounts; the shared parts "Program editor", "The window of a rule and of a rule group" and "Hints of the tutorial" became general rules; the table `## Roles` follows the split; 64 rules removed for the limit (see item 2); correction 1 repaired the references named in the answers.
- `.claude/skills/loop2-scene-art/SKILL.md`, `.agents/skills/loop2-scene-art/SKILL.md`: the pointer to the rule on the order of the scene's layers now names the new section; the two copies are byte for byte equal.
- 26 files of `tests/view/` and about 30 places in `src/browser/`: comments only (the lines `decision:` and the citations of the guide's rules and of decisions). Every changed line of `src/browser/` is a comment (the reviews compared the files with comments stripped).

## Checks

- **Final gate: CI on the last head of this request.** The head of the first request, `014494ea`, passed: check `tests`, conclusion `success`, started 2026-12-17 14:58:29 UTC, ended 15:05:50 UTC (7 minutes 21 seconds), https://github.com/mariusznazar/loop2/actions/runs/50082164236/job/154405720789 (an earlier run on the previous head was cancelled by the next push). The corrected head carries correction 1 and the new copy of the record; its CI result is written here after its run.
- **Gate on the base:** `python -B .the-way/task-cycle/gate_times.py --output .runs/task-cycles/przewodnik-reguly-ogolne/gate_times.md -- npm test` in a checkout of the base `27e72a9e` (after `npm ci`), exit 0, 1684.832 s (28 minutes; tests/invariants 1446 s, tests/deploy 1068 s, tests/quality 224 s, tests/agent_workflow 50 s; other gate runs at the same time: 0). No test fails on the base. The same suite took 7 minutes 21 seconds in CI; you decided to route the question of the slow local run to the queued tests task, so no item stands for it.
- `python -B .the-way/elements/common/foundation_check.py` on the corrected tree, without `--skip-test-citations`: exit 0, 0 errors, no `listed:` line (run by the correction's agent and by its reviewer, with a positive control).
- `python -B .the-way/instruction-files/check_instructions.py` on the corrected tree: exit 0, 0 errors, 0 warnings.
- The five guideline files: 119 916.4 tokens (characters ÷ 2.5, the measure of `slice_size.py`), limit 120 000; measured by the correction's agent and by its reviewer.
- Focused tests of correction 1: `npm test -- tests/view/<file>.test.mjs` for run-header, headquarters-screen and accounts-screen, each exit 0; `node --check` on the three changed test files.
- Not run: any walk through the running product (not applicable: no screen changes); a full gate of the cycle's own on the corrected tree (CI is the final gate).
- Form check of this description, check of private paths on it, the four checks on the new copy of the record and the remarks checks: written here after the copy is committed.
- Working copies left: none (an agent's copy of the base decision file in the system temporary directory was removed by the orchestrator). Directories of earlier tasks kept: none.

## Foundation entries

Marked `the cycle's` (written by the cycle, split off or with its own examples):

- D-507 — the list of destructive buttons, now with „Zablokuj” of the list of accounts in a second paragraph (D-411); `the cycle's` for its added example. Row 1 of the task. Its examples: complies: „Porzuć zmiany” made with the shared destructive button; violates: „Porzuć zmiany” made as a plain button.
- D-508 — a sentence about a shared control stays in the decision for the whole browser view even where one place uses it, and a sentence about what one place draws itself and the assignment of values to roles of a control stand in that place's decision; `the cycle's` for its written pair. Row 2 of the task. Its examples: complies: the dashed button and its look kept in the decision on the controls the screens build on (D-44) while one place alone uses it, and the decision of that place saying that its button is the dashed button; the roles of the fill of the bar of the button of a cell of the body row kept in a decision for the whole browser view, and the decision of the body row saying which value fills its bar in which role; violates: the kind of a shared button and its look moved into the decision of the one place that uses it; a decision for the whole browser view saying which value of the body row fills its bar in which role, or describing the scale of temperature, which the screen of a map run draws itself.
- D-509 — how the body row of a map run applies the colours of the game; split off because the sentences did not fit D-337.
- D-510 — the state bar of a program rule and of a rule group in the program editor takes the signal colours; split off from D-39.
- D-511 — the lines of a bracket of a condition, in the field of a condition, in the row of a rule and in the header of a group, take `text-label`; split off from D-40; *Rejected* `unknown`.
- D-512 — the icons of the drawing of the game map take `text-strong`; split off from D-40; *Rejected* given.
- D-513 — the bar of the practice of a tree on the screen Postać has a dark track and a light fill; split off from D-40; *Rejected* `unknown`.
- D-514 — the waiting texts of the forms, of „Wyślij ponownie” and of the pull of earlier programs; split off from D-44; *Rejected* `unknown`.

Changed, not new: D-38 (example), D-39, D-40, D-44 (sentences moved out; the button in `positive` is again said to be the plain button in all else), D-45, D-133 (again "in the header"), D-157, D-173, D-217, D-222, D-246, D-271, D-279, D-311, D-320, D-322, D-329, D-331, D-365, D-423, D-447, D-450, D-498, D-501, D-502, D-503. The invariant `design-token-contrast` derives from D-509, D-331, D-320, D-133, D-322 and D-513 in addition. No new topical section of the decision log was opened. No new *Violated* mark; no invariant test changed. The test files that hold a sentence by a line `decision:` and changed it are named in item 7.

## Minor findings

The Minor findings of the reviews that no fix made, with the reviewers' words:

1. Review of correction 1, m1: a comment lists the destructive buttons without „Zablokuj” — `src/browser/styles.css:428-430` („The destructive button: „Zakończ”, „Usuń”, „Porzuć zmiany”, „Przełącz postać na ten program”, „Zatrzymaj”, „Usuń warunek” and „Usuń nawias” (D-507, D-44).”); the comment was already incomplete at the base („Zacznij od zera”, „Odrzuć” and „Usuń z regułami” are missing too).
2. The same review, m2: the clause added to D-44, „and is the plain button in all else”, has no line `decision:` quoting it (`tests/view/headquarters-screen.test.mjs:2210`); the test still asserts the meaning (`:2232`, class `button positive`), and the *Verification* of D-44 names the test of the kind in `shared-controls`.
3. The same review, out of scope (declined to judge): the test of „Zablokuj” as a destructive button (`tests/view/accounts-screen.test.mjs:349`) carries no line `decision: D-411`, though D-411's binding sentence says the same.
4. Review of the whole change, M6 (left by design, item 6): reasons the sources do not give, written into the Siedziba list (`guidelines/styleguide-browser-view.md`, the rules on the 300 px block, the number in a corner of a card and neighbouring ones).

## Findings outside the task's scope

none beyond the Minor finding 3 above (the reviewer's out-of-scope mark). The correction's own list of defects left uncorrected named two places, `guidelines/styleguide-browser-view.md:420` and `:1074`, citing D-39 for „Odbierz”; the review of the correction judged them no defect (D-39 holds the meaning of `positive` they cite, and D-246 names „Odbierz”). The earlier fix named, as places it did not check, `:358` and `:381`; the correction checked them: no sentence they cite left D-44 or D-39.

## Course of the cycle

- **Task and sources:** the task "Przewodnik stylu loop2 trzyma reguły ogólne…" of the plan of project 4 (item przewodnik-reguly-ogolne), frozen at sha256 86445e30426f; sources: the decision log and the guide at the base `27e72a9e`, and the pinned the-way `389d57f1`.
- **Process pin:** `389d57f1`, unchanged; the gate on the base is the gate on that pin.
- **Spec:** none: the task leaves no open design choice (its two questions carried to the cycle are choices of how to make what it settles).
- **Route:** planned slices: the style guide (122 000 tokens) cannot be read whole with the testing and coding guidelines in one slice's limit. No discarded attempt; one slice (11) came back blocked and was retried on a stronger model after the cycle noted that the first measure of the task (shorter wording) had not been tried.
- **Plan:** the plan of two foundation entries and 25 slices (`plan.md` in the record); slices 1-5 decisions, 6-11 style guide, 12-25 tests and comments; a repair of the rule "Sections of screens" (slice 6b), a return step with its fix, and correction 1.
- **Choices:** the cycle's other choices stand in the questions table of the record (7 rows).
- **Blocking findings left:** none. Reviews that failed once: the review of the whole change (four blocking findings), the review of the return step (one) and the fresh reading of the moved decisions after your answer (one); each was fixed in one fix or correction that its review passed.
- **Corrections:** correction 1, remarks `reports/correction-1-remarks.md` (your answers to four items; pairs: item 8 · defect, item 14 · defect, item 5 · not-required); the reading of the moved decisions `reports/review-reading-report.md`; reset base: none (the branch was not reset).
- **Record:** pending the commit that adds the new copy.
