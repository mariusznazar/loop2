**State: ready** — three items under "Fix or let through" wait for your answer; everything else you accept by merging.

## What you will see

Nothing changes in the game: no screen looks or behaves differently, and the only code that changed is comments. What changes is the paper the game's look is kept on.

- The style guide for the game's screens now holds only general rules, plus a short section for each of the screens (Siedziba, Postać, Mapy, Programy, Wiedza, the screen of a map run and the list of accounts). A section lists which decisions the screen carries out, where its file is and what to look for in it, and a short list of rules of that screen that no decision and no general rule states, each with its reason. The old long descriptions of what each screen shows are gone.
- The three broad decisions about colours of signals, neutral colours and shared controls no longer say how one place uses them. What was said about one place moved to a decision of its own: the body row of a map run, the program editor's state bar and bracket lines, the icons of the map drawing, the bar of the practice of a tree, the waiting texts of the forms, and the list of destructive buttons. Places that already had a decision (the badge over the mage's head, the flying icon, the header bar, the plaque of a discovery, the strip of a region, the character's card on Siedziba and others) took their sentences there. One more decision now says where such a sentence goes.
- The five guideline files an agent reads for a change to the game's look total 119 920 tokens, under the 120 000 the next task needs to read the guide in one go.

### Underneath

Sentences of three decisions that named a single place moved to the decisions of those places, with their reasons and tests, and the quotations in the tests' comments follow them; the guide's table of roles and its rules point at the new places.

## For you to decide

### Needed from you

none

### Fix or let through

1. Five small references are still wrong. Two places in the guide's rule on contrast still name an old decision for the colour of the bar over the mage's head and of the plaque of a discovery; the guide's text on the waiting text of a button that pulls programs names a decision that does not hold it, and the closed „+ nowa postać” is named after only one of the two decisions that hold it; two comments in the code still name an old decision for the colour of two icons; and one test comment quotes more than its test checks. Whoever later changes one of these looks for the place by the decision that now holds it and may not find the reference, so a reference can go stale unnoticed; nothing the player sees is affected. Fixing it now costs one more round of correction and its review, and a new run of the whole test suite (about 28 minutes); undoing it costs nothing. Making a task of it leaves the references stale until someone takes it; undoing it costs nothing. Letting it through costs nothing today. I recommend letting it through, since each is a one-word reference and no rule is lost. Its weak point: these references are the ones agents follow to find what binds them, so a wrong one costs most when someone relies on it. Fix it in this request, make a task of it, or let it through? (Minor findings, 1-5)
2. The review of the whole change read 13 of the 54 decisions it selected whole and the guideline files only in part; the later reviews of its fixes likewise read in part. A moved sentence whose meaning shifted in the move would show only on reading both decisions side by side, and the checks only compare quotations. Having a fresh reviewer read the rest costs one more review (no new run of the test suite unless it finds something); undoing it costs nothing. Making a task of it leaves the gap until someone takes it. Letting it through accepts the risk of a shifted meaning in some of the roughly forty decisions the change touched or named. I recommend doing it in this request, since the change is a move of binding sentences and a shifted meaning is not caught by anything else. Its weak point: a reviewer that finds something brings another fix and another 28-minute run. Do it in this request, make a task of it, or let it through?
3. The whole test suite takes about 28 minutes, and no open task in your backlog shortens it. Whoever merges waits that long on every pull request, and two of the four groups of tests (the invariants and the deploy tests) take 24 and 18 minutes of it; the four groups already run at the same time (their times add up to more than the total), so whether they can be spread further is not known. I propose a task named like "Shorten the run of the whole test suite", whose first step finds out which of the slow groups can be split or made faster. Making it costs a later session; undoing it costs nothing. Not making it costs nothing today and keeps every request waiting. The run was alone on the machine, so the time is not inflated by other runs. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

4. To bring the five guideline files under 120 000 tokens the cycle first shortened the wording of the rule lists of the finished screens (Siedziba, Postać, Mapy, the list of accounts) without removing a rule, and then removed 64 rules of the parts the next tasks rebuild (the program editor, the window of a rule, the tutorial's hints, Wiedza, the screen of a map run). The cycle could not tell which of the removed rules concern something the rebuild leaves unchanged, so it wrote all 64, with their full texts and reasons, into a notes file of the project outside the repository, and four notes under "to round 1 of task N" for tasks 4, 5, 6 and 7 pointing at them; whoever refines each task decides which survive. Another way was to keep part of the removed rules; it did not fit the limit. Only 80 tokens of margin remain, so the next addition to any of the five files will break the limit again.
5. The list of destructive buttons does not hold „Zablokuj” of the list of accounts, which another decision already calls destructive; the cycle kept the list exactly as the task gave it. Adding the button is one word if you want it.
6. The test of the button „Odbierz” in `positive` now quotes the sentence about the button kind of that colour, not the decision about the earnings that the plan named; both describe the button the test draws, and the first is the one that lists the kind.
7. One clause that named a button waiting for the server, „Zacznij od zera”, left the decision on shared controls: it only applied the general sentence that any waiting control is disabled and added nothing, so by the task's own rule it gets no sentence.
8. The foundation entries the cycle wrote that you did not see in the task are the new decisions; each is in "Foundation entries" with its sentence, and the two the cycle wrote from the rows of the task carry a pair of examples (a "complies" and a "violates") that the cycle wrote, which agents will compare later changes with. The meaning in one sentence each: the list of destructive buttons stands in a decision of its own, so that adding a destructive button changes no decision about controls; a sentence about a shared control stays in the decision for the whole game even when one place uses it today, and what one place draws itself stands in that place's decision; the body row of a map run applies the colours of the game; the program editor's state bar of a rule takes the signal colours; the lines of a condition's bracket take the grey of the condition's words; the icons of the map drawing take the strong text colour though they are no text; the bar of a tree's practice takes a dark track and a light fill; and the waiting texts of the forms, of „Wyślij ponownie” and of the pull of earlier programs. Four of them have no "rejected" way, since the sources the cycle had name none.
9. Where the old text of a screen's list gave a rule no reason, the cycle wrote one from the layout or from the decision the rule rests on, and where it found none it said only that. This is mostly in the Siedziba list (for example why a block is 300 px wide), a few in Postać and Mapy. The cycle's reviewers called this a gap in the sources, not an error; if a reason is wrong for you, say which.
10. Changed invariant tests and the invariant on contrast: 26 test files changed only in comments (the lines that say which decision's sentence a test protects); no test code or expectation changed. The invariant on the contrast of colours now derives from the new decisions that hold its thresholds, and each of them names it among its checks. The foundation check, run without skipping the quotations, listed nothing.

## Cost

About four and a half hours from the start to this request, of which 28 minutes were the whole test suite on the base. Agents used about 100.6 million tokens on Sonnet, 85.9 million on Opus and 41.3 million on Haiku (mostly cached reads). Two review rounds each needed one fix and one review of the fix, plus a repair of one rule during the work and a retry of one slice on a stronger model. The table of stages is in the record linked under "Course of the cycle".

## How to merge

Merge with a merge commit that keeps the commits, since the link to the record survives only then (this repository merges pull requests that way). The foundation has waited for a review through 101 merges since the tag of the last review; the review is the skill `the-way-review-foundation`, started in a session in this repository, and the backlog already holds its line "Przegląd fundamentu loop2" — nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — trzy pozycje w „Do poprawienia albo przepuszczenia” czekają na Twoją odpowiedź; resztę przyjmujesz scaleniem.

## Co zobaczysz

W grze nic się nie zmienia: żaden ekran nie wygląda ani nie działa inaczej, a w kodzie zmieniły się tylko komentarze. Zmienia się papier, na którym trzyma się wygląd gry.

- Przewodnik stylu dla ekranów gry trzyma teraz tylko reguły ogólne i krótką sekcję każdego ekranu (Siedziba, Postać, Mapy, Programy, Wiedza, ekran wyprawy i lista kont). Sekcja podaje, które decyzje ekran realizuje, gdzie leży jego plik i czego w nim szukać, oraz krótką listę reguł tego ekranu, których nie mówi żadna decyzja ani reguła ogólna, każdą z powodem. Dawne długie opisy tego, co ekran pokazuje, zniknęły.
- Trzy szerokie decyzje o kolorach sygnałów, kolorach neutralnych i wspólnych kontrolkach nie mówią już, jak używa ich jedno miejsce. To, co mówiły o jednym miejscu, przeszło do decyzji tego miejsca: wiersza ciała w przejściu, paska stanu i linii nawiasu w edytorze programu, ikon rysunku mapy, paska wprawy drzewa, tekstów oczekiwania formularzy i listy przycisków niszczących. Miejsca, które miały już swoją decyzję (plakietka nad głową maga, lecąca ikona, pasek w nagłówku, plakietka odkrycia, pasek krainy, karta postaci w Siedzibie i inne), przejęły tam swoje zdania. Jedna decyzja więcej mówi, dokąd takie zdanie trafia.
- Pięć plików wytycznych, które agent czyta przy zmianie wyglądu gry, ma razem 119 920 tokenów, poniżej 120 000, których potrzebuje następne zadanie, żeby przeczytać przewodnik za jednym razem.

### Pod spodem

Zdania trzech decyzji, które nazywały jedno miejsce, przeniosły się do decyzji tych miejsc razem z powodami i testami, a cytaty w komentarzach testów poszły za nimi; tabela ról przewodnika i jego reguły wskazują nowe miejsca.

## Do rozstrzygnięcia

### Potrzebne od Ciebie

none

### Do poprawienia albo przepuszczenia

1. Pięć drobnych odwołań nadal jest błędnych. Dwa miejsca w regule przewodnika o kontraście nadal wskazują starą decyzję dla koloru paska nad głową maga i plakietki odkrycia; tekst przewodnika o napisie oczekiwania przycisku wciągającego programy wskazuje decyzję, która go nie trzyma, a zamknięty „+ nowa postać” jest wskazany tylko przez jedną z dwóch decyzji, które go trzymają; dwa komentarze w kodzie nadal wskazują starą decyzję dla koloru dwóch ikon; a jeden komentarz testu cytuje więcej, niż test sprawdza. Kto później zmieni któreś z tych miejsc, szuka go po decyzji, która je teraz trzyma, i może nie znaleźć odwołania, więc odwołanie może zestarzeć się niezauważone; gracz niczego nie odczuje. Poprawka teraz kosztuje jeszcze jedną rundę poprawek z przeglądem i nowy przebieg całego zestawu testów (około 28 minut); cofnięcie nic nie kosztuje. Zrobienie z tego zadania zostawia odwołania nieaktualne, aż ktoś je weźmie; cofnięcie nic nie kosztuje. Przepuszczenie dziś nic nie kosztuje. Polecam przepuścić, bo każde to odwołanie jednym słowem i żadna reguła nie ginie. Słaby punkt: po tych odwołaniach agenci szukają tego, co ich wiąże, więc zły kosztuje najwięcej, gdy ktoś na nim polegnie. Poprawić w tym zgłoszeniu, zrobić z tego zadanie czy przepuścić? (Drobne uwagi, 1-5)
2. Przegląd całości zmiany przeczytał w całości 13 z 54 wybranych decyzji, a pliki wytycznych tylko częściowo; późniejsze przeglądy jego poprawek też czytały częściowo. Przeniesione zdanie, któremu przeniesienie przesunęło sens, wyjdzie dopiero przy czytaniu obu decyzji obok siebie, a testy porównują tylko cytaty. Przeczytanie reszty przez nowego recenzenta kosztuje jeszcze jeden przegląd (bez nowego przebiegu testów, chyba że coś znajdzie); cofnięcie nic nie kosztuje. Zadanie zostawia tę lukę, aż ktoś je weźmie. Przepuszczenie przyjmuje ryzyko przesuniętego sensu w którejś z około czterdziestu decyzji, których zmiana dotknęła albo które nazwała. Polecam zrobić to w tym zgłoszeniu, bo zmiana przenosi zdania wiążące, a przesunięty sens nic innego nie wyłapie. Słaby punkt: recenzent, który coś znajdzie, przynosi kolejną poprawkę i kolejne 28 minut. Zrobić w tym zgłoszeniu, zrobić z tego zadanie czy przepuścić?
3. Cały zestaw testów trwa około 28 minut i żadne otwarte zadanie w Twoim backlogu go nie skraca. Kto scala, czeka tyle przy każdym zgłoszeniu, a dwie z czterech grup testów (niezmienniki i testy wdrożenia) zajmują z tego 24 i 18 minut; cztery grupy już biegną jednocześnie (ich czasy dają razem więcej niż całość), więc nie wiadomo, czy da się je rozłożyć jeszcze dalej. Proponuję zadanie o nazwie w rodzaju „Skrócić przebieg całego zestawu testów”, którego pierwszy krok ustala, którą z wolnych grup da się podzielić albo przyspieszyć. Założenie go kosztuje późniejszą sesję; cofnięcie nic nie kosztuje. Niezałożenie nic dziś nie kosztuje i zostawia czekanie przy każdym zgłoszeniu. Przebieg szedł sam na maszynie, więc czasu nie zawyżają inne przebiegi. Zrobić z tego zadanie?

### Przyjmujesz scaleniem

Scalenie przyjmuje te pozycje; jeśli któraś Ci nie odpowiada, powiedz która.

4. Żeby zejść poniżej 120 000 tokenów w pięciu plikach wytycznych, cykl najpierw skrócił brzmienie list reguł ekranów skończonych (Siedziba, Postać, Mapy, lista kont), bez usuwania reguły, a potem zdjął 64 reguły części, które przebudują następne zadania (edytor programu, okno reguły, podpowiedzi samouczka, Wiedza, ekran wyprawy). Cykl nie umiał rozstrzygnąć, które ze zdjętych reguł dotyczą rzeczy, której przebudowa nie zmienia, więc wpisał wszystkie 64 z pełnymi tekstami i powodami do pliku uwag projektu poza repozytorium, a w nim cztery punkty „do tury 1 zadania N” dla zadań 4, 5, 6 i 7, które na nie wskazują; filtruje je refiner każdego zadania. Inna droga, zostawienie części zdjętych reguł, nie mieściła się w limicie. Zostało tylko około 80 tokenów zapasu, więc następny dopisek do któregokolwiek z pięciu plików znów przekroczy limit.
5. Lista przycisków niszczących nie zawiera „Zablokuj” z listy kont, który inna decyzja już nazywa niszczącym; cykl zostawił listę dokładnie taką, jak podało zadanie. Dopisanie przycisku to jedno słowo, jeśli chcesz.
6. Test przycisku „Odbierz” w `positive` cytuje teraz zdanie o rodzaju przycisku w tym kolorze, nie decyzję o zarobkach, którą wskazywał plan; obie opisują przycisk, który test rysuje, a pierwsza jest tą, która wylicza rodzaj.
7. Jedno zdanie, które nazywało przycisk czekający na serwer, „Zacznij od zera”, wyszło z decyzji o wspólnych kontrolkach: tylko stosowało ogólne zdanie, że każda czekająca kontrolka jest wyłączona, i nic nie dodawało, więc według reguły samego zadania nie dostaje zdania.
8. Wpisy fundamentu, które cykl napisał, a których nie widziałeś w zadaniu, to nowe decyzje; każda stoi w „Foundation entries” ze swoim zdaniem, a dwie napisane z wierszy zadania mają parę przykładów („zgodne” i „naruszone”) napisaną przez cykl, z którą agenci będą porównywać późniejsze zmiany. Sens po jednym zdaniu: lista przycisków niszczących stoi w osobnej decyzji, więc dodanie takiego przycisku nie zmienia decyzji o kontrolkach; zdanie o wspólnej kontrolce zostaje w decyzji dla całej gry, nawet gdy dziś używa jej jedno miejsce, a to, co jedno miejsce rysuje samo, stoi w decyzji tego miejsca; wiersz ciała w przejściu stosuje kolory gry; pasek stanu reguły w edytorze programu bierze kolory sygnałów; linie nawiasu warunku biorą szarość słów warunku; ikony rysunku mapy biorą kolor mocnego tekstu, choć nie są tekstem; pasek wprawy drzewa ma ciemny tor i jasne wypełnienie; teksty oczekiwania formularzy, „Wyślij ponownie” i wciągania wcześniejszych programów. Cztery z nich nie mają drogi odrzuconej, bo źródła, które miał cykl, żadnej nie podają.
9. Gdzie stary tekst listy ekranu nie dawał regule powodu, cykl napisał go z układu albo z decyzji, na której reguła stoi, a gdzie nie znalazł żadnego, napisał tylko to. Najwięcej tego jest w liście Siedziby (na przykład czemu blok ma 300 px), kilka w Postaci i Mapach. Recenzenci cyklu uznali to za lukę w źródłach, nie za błąd; jeśli któryś powód jest dla Ciebie zły, powiedz który.
10. Zmienione testy niezmienników i niezmiennik kontrastu: 26 plików testów zmieniło się tylko w komentarzach (linie mówiące, którego zdania której decyzji test pilnuje); kod ani oczekiwania testów się nie zmieniły. Niezmiennik kontrastu kolorów wywodzi się teraz także z nowych decyzji, które trzymają jego progi, a każda z nich wymienia go wśród swoich sprawdzeń. Sprawdzenie fundamentu bez pomijania cytatów nic nie wylistowało.

## Koszt

Około czterech i pół godziny od początku do tego zgłoszenia, z czego 28 minut to cały zestaw testów na bazie. Agenci zużyli około 100,6 mln tokenów na Sonnecie, 85,9 mln na Opusie i 41,3 mln na Haiku (głównie odczyty z pamięci podręcznej). Dwie rundy przeglądu wymagały po jednej poprawce i przeglądzie poprawki, do tego naprawa jednej reguły w trakcie pracy i ponowna próba jednego kawałka na mocniejszym modelu. Tabela etapów jest w rekordzie, do którego link jest w „Course of the cycle”.

## Jak scalić

Scal commitem scalającym, który zachowuje commity, bo link do rekordu przeżyje tylko wtedy (to repozytorium tak scala zgłoszenia). Fundament czeka na przegląd po 101 scaleniach od tagu ostatniego przeglądu; przegląd to skill `the-way-review-foundation` uruchomiony w sesji w tym repozytorium, a w backlogu jest już jego linia „Przegląd fundamentu loop2” — nic w tym zgłoszeniu na niego nie czeka.

</details>

## Technical changes

Forty files changed (673 insertions, 1929 deletions at the head of the whole change; the fixes and the return step add comment-only changes in 30 more places).

- `foundations/decisions.md`: eight new decisions (D-507 to D-514), the sentences of D-39, D-40 and D-44 that named one place moved out, and the receiving decisions (D-133, D-320, D-322, D-331, D-365, D-447, D-502, D-503, D-217, D-246, D-222, D-45) took them; references in D-157, D-173, D-271, D-279, D-311, D-329 follow; D-38's example now says ten required rules; D-423, D-450, D-498 and D-501 changed only in the tests their *Verification* names.
- `foundations/invariants.md`: `design-token-contrast` *Derives from* gained D-509, D-331, D-320, D-133, D-322 and D-513.
- `guidelines/styleguide-browser-view.md`: new rule "Sections of screens"; one short section for each screen of the game and the list of accounts; the shared parts "Program editor", "The window of a rule and of a rule group" and "Hints of the tutorial" became general rules; the table `## Roles` follows the split; 64 rules removed for the limit (see item 4).
- `.claude/skills/loop2-scene-art/SKILL.md`, `.agents/skills/loop2-scene-art/SKILL.md`: the pointer to the rule on the order of the scene's layers now names the new section; the two copies are byte for byte equal.
- 26 files of `tests/view/` and about 30 places in `src/browser/`: comments only (the lines `decision:` and the citations of the guide's rules and of decisions). Every changed line of `src/browser/` is a comment (the review of the whole change compared the files with comments stripped).

## Checks

- **Final gate:** CI on the last head of this request; its result is written here after the run (not yet run when this description was first written).
- **Gate on the base:** `python -B .the-way/task-cycle/gate_times.py --output .runs/task-cycles/przewodnik-reguly-ogolne/gate_times.md -- npm test` in a checkout of the base `27e72a9e` (after `npm ci`), exit 0, 1684.832 s (28 minutes; tests/invariants 1446 s, tests/deploy 1068 s, tests/quality 224 s, tests/agent_workflow 50 s; other gate runs at the same time: 0). No test fails on the base. This is the one long check of the cycle (item 3 of "Fix or let through").
- `python -B .the-way/elements/common/foundation_check.py` on the final tree: exit 0, 0 errors, no `listed:` line (without `--skip-test-citations`).
- `python -B .the-way/instruction-files/check_instructions.py` on the final tree: exit 0, 0 errors, 0 warnings (run by the reviewers and the agents).
- The five guideline files: 119 919.6 tokens (characters ÷ 2.5, the measure of `slice_size.py`), limit 120 000; measured by the orchestrator and by two reviewers.
- Focused tests: `npm test -- tests/view/<file>.test.mjs` for each changed test file that a slice or a fix touched, all exit 0 (headquarters-screen 66/66, body-row-cells 9/9, character-screen 47/47, program-list 27/27, trip-plan 14/14, hints-maps-screen 8/8, hints-run-screen 8/8, account-screen, menu-bar, previous-save, scene, world-area and others after the fixes); `tests/agent_workflow` test of the two skill copies 7 OK.
- Not run: any walk through the running product (not applicable: no screen changes); a full gate of the cycle's own on the final tree (CI is the final gate).
- Form check of this description, check of private paths on it, the four checks on the copy of the record and the remarks checks: written here after the copy is committed.
- Working copies left: none. Directories of earlier tasks kept: none.
- Long run: the gate on the base, 28 minutes, 0 other gate runs at the same time; no open task in the backlog speeds the gate up.

## Foundation entries

Marked `the cycle's` (written by the cycle, split off or with its own examples):

- D-507 — the list of destructive buttons; `the cycle's` for its added example. Row 1 of the task. Its examples: complies: „Porzuć zmiany” made with the shared destructive button; violates: „Porzuć zmiany” made as a plain button.
- D-508 — a sentence about a shared control stays in the decision for the whole browser view even where one place uses it, and a sentence about what one place draws itself and the assignment of values to roles of a control stand in that place's decision; `the cycle's` for its written pair. Row 2 of the task. Its examples: complies: the dashed button and its look kept in the decision on the controls the screens build on (D-44) while one place alone uses it, and the decision of that place saying that its button is the dashed button; the roles of the fill of the bar of the button of a cell of the body row kept in a decision for the whole browser view, and the decision of the body row saying which value fills its bar in which role; violates: the kind of a shared button and its look moved into the decision of the one place that uses it; a decision for the whole browser view saying which value of the body row fills its bar in which role, or describing the scale of temperature, which the screen of a map run draws itself.
- D-509 — how the body row of a map run applies the colours of the game; split off because the sentences did not fit D-337.
- D-510 — the state bar of a program rule and of a rule group in the program editor takes the signal colours; split off from D-39.
- D-511 — the lines of a bracket of a condition take `text-label`; split off from D-40; *Rejected* `unknown`.
- D-512 — the icons of the drawing of the game map take `text-strong`; split off from D-40; *Rejected* given.
- D-513 — the bar of the practice of a tree on the screen Postać has a dark track and a light fill; split off from D-40; *Rejected* `unknown`.
- D-514 — the waiting texts of the forms, of „Wyślij ponownie” and of the pull of earlier programs; split off from D-44; *Rejected* `unknown`.

Changed, not new: D-38 (example), D-39, D-40, D-44 (sentences moved out), D-45, D-133, D-157, D-173, D-217, D-222, D-246, D-271, D-279, D-311, D-320, D-322, D-329, D-331, D-365, D-423, D-447, D-450, D-498, D-501, D-502, D-503. The invariant `design-token-contrast` derives from D-509, D-331, D-320, D-133, D-322 and D-513 in addition. No new topical section of the decision log was opened. No new *Violated* mark; no invariant test changed. The 26 test files hold the changed lines `decision:` named in item 10.

## Minor findings

The Minor findings of the reviews that no fix made, with the reviewers' words:

1. Review of the fix of the whole change, N1: two references in „Contrast of every pair” still attribute moved sentences to D-39 — `guidelines/styleguide-browser-view.md:229-232` („D-320 wymaga dla niego co najmniej 3:1 wobec toru (D-39)”) and `:233-235` („D-322 wymaga dla niej co najmniej 3:1 wobec `panel` (D-39, D-42)”).
2. The same review, N2: `src/browser/run-screen.css:1297-1298` and `src/browser/styles.css:1631-1632` still cite D-40 for the colour of the flying icon and of the icons of the drawing (now D-365 and D-512).
3. The same review, N3: `tests/view/run-header.test.mjs:678` quotes D-133's sentence about the bar of a requirement in a test that loads no stylesheet and asserts only the text and a class; only `:626` holds it.
4. Review of the fix of the return step, N-1: `guidelines/styleguide-browser-view.md:344` the waiting text „Wciąganie…” cites only D-401, which does not contain it; D-514 does.
5. The same review, N-2: `guidelines/styleguide-browser-view.md:427` the closed „+ nowa postać” still cites only D-44; D-502 holds its naming.
6. Review of the whole change, M6 (left by design): reasons the sources do not give, written into the Siedziba list (`guidelines/styleguide-browser-view.md`, the rules on the 300 px block, the number in a corner of a card and neighbouring ones; the review's lines: `:1488`, `:1489`, `:1494`, `:1495`, `:1496`, `:1499` at the reviewed head). They stand under item 9 of "You accept by merging".

## Findings outside the task's scope

none. The fix of the whole change named, as a place it did not check: `guidelines/styleguide-browser-view.md:358` ("(D-44, D-222, D-279)") and `:381` ("(D-44, D-39)") may point at a sentence that left D-44 — place only, not checked.

## Course of the cycle

- **Task and sources:** the task "Przewodnik stylu loop2 trzyma reguły ogólne…" of the plan of project 4 (item przewodnik-reguly-ogolne), frozen at sha256 86445e30426f; sources: the decision log and the guide at the base `27e72a9e`, and the pinned the-way `389d57f1`.
- **Process pin:** `389d57f1`, unchanged; the gate on the base is the gate on that pin.
- **Spec:** none: the task leaves no open design choice (its two questions carried to the cycle are choices of how to make what it settles).
- **Route:** planned slices: the style guide (122 000 tokens) cannot be read whole with the testing and coding guidelines in one slice's limit. No discarded attempt; one slice (11) came back blocked and was retried on a stronger model after the cycle noted that the first measure of the task (shorter wording) had not been tried.
- **Plan:** the plan of two foundation entries and 25 slices (`plan.md` in the record); slices 1-5 decisions, 6-11 style guide, 12-25 tests and comments; a repair of the rule "Sections of screens" (slice 6b) and a return step with its fix.
- **Choices:** the cycle's other choices stand in the questions table of the record (7 rows: acceptance of the plan's order, comments left then followed by the return step, the list of destructive buttons, the held-back gate and its release, among them).
- **Blocking findings left:** none. The review of the whole change failed once (four blocking findings, all fixed in one fix that its review passed); the review of the return step failed once (one blocking finding, fixed in one fix that its review passed).
- **Record:** pending the commit that adds it.
