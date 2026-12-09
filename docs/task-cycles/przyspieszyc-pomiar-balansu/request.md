**State: ready** — corrected for your answers to the request, and the final gate, the CI run on the last head, CI_PLACEHOLDER; nothing below waits for your answer.

## What you will see

- **The full balance measurement is about four times faster.** All 29 maps on seeds 1 to 500 take 6 min 36 s on this computer, where the task counted 26 min 1 s (beside other tests) against the agent's limit of 30 minutes. The tables and the sentence under them are the same, character for character, as in the measurement the task named as its pattern; the only difference is one empty line and one new line at the end (see the third point). After your answer the full measurement was repeated on the final code: 6 min 22 s, and its output is byte for byte the same as the earlier run, so it differs from the pattern only by that empty line and that new line. The measurement before the change could not be timed again here: it ran past 30 minutes and was stopped (item 1).
- **The narrowed measurement of Las — matecznik takes 3 min 48 s** where it took 13 min 10 s.
- **Why the quick run on seeds 1 to 100 read Martwa strefa as 15 % instead of 50.8 %:** that run also chose the best program of every map before Martwa strefa on only 100 seeds. On 100 seeds Zbocze II got a program that makes no club, so the stock the program of Martwa strefa takes along held no club, and it played the map without one (4 %). On 500 seeds Zbocze II gets the program that makes the club. A new flag now lets an agent tune a map on few seeds while every map before it is still measured on 500: for Martwa strefa that gave 51 % (the full measurement: 50.8 %), and its opener 100 % (99.8 %), within the spread the skill now states.
- **A third condition makes a map fail** when its best reference program holds a rule whose action a skill branch opens and the character the measurement built for that map did not buy that branch — as would happen to Las — matecznik if the practice of „Opatrywanie małych ran” from the maps before it fell below 10, so that „Ucisk” could not be bought. It fires on no map of the game today. Under the two tables the measurement now always prints one line with the result (how many maps were checked, how many failed, and which), and the line names no branch or skill.
- **A new rule for agents:** a change of the practice curves or the prices of the branches, of healing, or of the reference programs needs, before it is merged, one full measurement in which every map passes every condition. It stands in the balance skill and in the agents' instructions of the repository.

### Underneath

The time came from two places: the stocks that the programs of one map take along are now brought out once per earlier map instead of once per program, and the simulation's per-minute skill bonus no longer builds a list each minute (a change in the game's own code, with the same result). More worker threads did not help: on this computer they give about three times the work of one thread, and no more at 19 than at 8.

## For you to decide

### Needed from you

none

### Fix or let through

none

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

1. The cycle changed the game's own code once, in the function that adds up the bonuses of bought branches (the simulation's skill file): it no longer builds a list on almost every game minute, and adds the same products in the same order, so every sum is the same. A profile of the instrument showed this function alone took about a fifth of the time. Your day advisor answered that it stays and the reviewer checks it, which the reviewer did by mutation on the changed lines (11 of 11) and by reading. The other way, a change only in the instrument, would have left the 6 min 36 s nearer 10 or more.
2. The empty line before the new line under the tables stays, as your day advisor answered: a line directly under a table would become one more row of it. So the full output differs from the pattern by that empty line and the new line, not by one line.
3. The way to tune a rung is a new flag of the measurement command that takes the seeds of the tuned map and of the map that opens it and measures every map before them on the usual 500 seeds. The skill now states the spread of such a share: about 9 percentage points either way near 50 %, as the expected spread of a draw of 100 of 500 seeds. The skill had no figure, and the author computed it. Another way, always tuning on 500 seeds, was not taken because every tuning variant would then take up to 13 minutes.
4. The default number of threads stays as it is: the measurements showed that more threads do not pay, so the decision on threads was not changed. A memory of results between runs was not built: a full run is cold and gains nothing, and a stale result would change numbers silently.
5. The new decision says that a map fails the measurement where its best program has a rule the character built for it cannot use, and that one line under the tables always gives the result. Its pair of examples was written by the cycle for the part no test holds: it complies where Las — matecznik fails with 9 practice of „Opatrywanie małych ran”, so that „Ucisk” cannot be bought, though no such rule fires in any map run; it violates where a map fails only because a rule of a branch not bought fired in a map run, or where the line names „Ucisk” or „Opatrywanie małych ran”.
6. Tests the change alters: the test that keeps the result the same on one thread and on three now also covers the stocks counted by the thread pool; two new test cases hold sentences of the new decision, one for a map failing and passing, and one for the always-printed line with two maps. The foundation check listed no invariant whose sentence was corrected.
7. This correction answered your answers to items of this request, and the cycle judged that the task required what the first answer asked for (the full measurement on the final code, the proof the task asks for) and did not require the removal of the two leftovers. You let two items through, the time of the unchanged instrument and the mutation run of the whole skill file, with no task; both stay named in *Checks*.

## Cost

About 3 h 15 min of work in all (2 h 17 min of it waiting for tools, 58 minutes without), with the full runs of the measurement among the waits. The author and every review worked on Opus 5.5 and the orchestrator on Sonnet 5.5; about 137.9 million tokens on Opus and 19.1 million on Sonnet, almost all read back from the cache. The review of the whole change failed once, on two blocking findings (both gaps in tests) and five Minor ones, which one fix removed; the review of the fix passed; correction 1 (your answers to the request) was reviewed once and passed with no finding. The return step changed nothing. The table of stages stands in the record of the cycle (RECORD2/stages.md).

## How to merge

Merge in a way that keeps the commits, since the link to the record of the cycle survives only then. The foundation has waited for a review through 92 merges since the tag of the last review (60 is the threshold). The review is the skill `the-way-review-foundation`, started in a session in this repository, and the line "Przegląd fundamentu loop2 (skill `the-way-review-foundation`)" already stands in the backlog. Nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe do recenzji** — poprawione zgodnie z Twoimi odpowiedziami do prośby, a bramka końcowa, czyli przebieg CI na ostatniej głowie, CI_PLACEHOLDER_PL; nic poniżej nie czeka na Twoją odpowiedź.

## Co zobaczysz

- **Pełny pomiar balansu jest mniej więcej cztery razy szybszy.** Wszystkie 29 map na ziarnach 1–500 trwa na tym komputerze 6 min 36 s, a zadanie liczyło 26 min 1 s (obok innych testów) wobec limitu agenta 30 minut. Tabele i zdanie pod nimi są co do znaku takie same jak we wzorcu, który wskazało zadanie; różni je jedna pusta linia i jedna nowa linia na końcu (zob. trzeci punkt). Po Twojej odpowiedzi pełny pomiar powtórzono na ostatecznym kodzie: 6 min 22 s, a jego wynik jest co do znaku taki sam jak poprzedniego przebiegu, więc od wzorca różni się tylko tą pustą linią i tą nową linią. Pomiaru sprzed zmiany nie dało się tu zmierzyć ponownie: przekroczył 30 minut i został zatrzymany (pozycja 1).
- **Pomiar zawężony do Lasu — matecznik trwa 3 min 48 s** zamiast 13 min 10 s.
- **Czemu szybki przebieg na ziarnach 1–100 czytał Martwą strefę jako 15 % zamiast 50,8 %:** ten przebieg wybierał też najlepszy program każdej mapy przed Martwą strefą na samych 100 ziarnach. Na 100 ziarnach Zbocze II dostało program, który nie robi maczugi, więc zapas, który program Martwej strefy bierze ze sobą, nie zawierał maczugi i grał tę mapę bez niej (4 %). Na 500 ziarnach Zbocze II dostaje program, który maczugę robi. Nowa flaga pozwala teraz stroić mapę na mniejszej liczbie ziaren, gdy wszystkie mapy przed nią nadal są liczone na 500: dla Martwej strefy dało to 51 % (pełny pomiar: 50,8 %), a dla mapy otwierającej 100 % (99,8 %), w granicach rozrzutu, który skill teraz podaje.
- **Trzeci warunek oblewa mapę**, gdy jej najlepszy program wzorcowy ma regułę z czynnością otwieraną przez gałąź umiejętności, której postać zbudowana dla tej mapy nie kupiła — tak jak stałoby się z Lasem — matecznik, gdyby praktyka „Opatrywania małych ran” z map przed nim spadła poniżej 10 i „Ucisk” nie dałby się kupić. Dziś nie oblewa żadnej mapy gry. Pod dwiema tabelami pomiar zawsze wypisuje teraz jedną linię z wynikiem (ile map sprawdzono, ile oblało i które); linia nie wymienia gałęzi ani umiejętności.
- **Nowa reguła dla agentów:** zmiana krzywych praktyki albo cen gałęzi, leczenia albo programów wzorcowych wymaga przed scaleniem jednego pełnego pomiaru, w którym każda mapa przechodzi wszystkie warunki. Reguła stoi w skillu balansu i w instrukcjach agentów repozytorium.

### Pod spodem

Czas wziął się z dwóch miejsc: zapasy, które programy jednej mapy zabierają ze sobą, wyznacza się teraz raz na mapę wcześniejszą, a nie raz na program, a minutowy bonus umiejętności w symulacji nie buduje już co minutę listy (zmiana w kodzie samej gry, z tym samym wynikiem). Więcej wątków nie pomogło: na tym komputerze dają około trzykrotność pracy jednego wątku i nie więcej przy 19 niż przy 8.

## Do rozstrzygnięcia

### Potrzebne od Ciebie

none

### Napraw albo przepuść

none

### Akceptujesz przez scalenie

Scalenie przyjmuje te pozycje; jeśli któraś Ci nie odpowiada, napisz która.

1. Cykl raz zmienił kod samej gry, w funkcji sumującej bonusy kupionych gałęzi (plik umiejętności symulacji): nie buduje już listy niemal w każdej minucie gry i dodaje te same iloczyny w tej samej kolejności, więc każda suma jest ta sama. Profil przyrządu pokazał, że sama ta funkcja zajmowała około jednej piątej czasu. Doradca dnia odpowiedział, że zmiana zostaje, a recenzent ją sprawdza; sprawdził mutacjami na zmienionych liniach (11 z 11) i czytaniem. Druga droga, zmiana tylko w przyrządzie, zostawiłaby 6 min 36 s bliżej 10 minut albo więcej.
2. Pusta linia przed nową linią pod tabelami zostaje, jak odpowiedział doradca dnia: linia tuż pod tabelą stałaby się jej kolejnym wierszem. Pełny wynik różni się więc od wzorca tą pustą linią i nową linią, a nie jedną linią.
3. Sposobem strojenia stopnia jest nowa flaga polecenia pomiaru, która przyjmuje ziarna stroionej mapy i mapy otwierającej, a każdą mapę przed nimi liczy jak zwykle na 500 ziarnach. Skill podaje teraz rozrzut takiego udziału: około 9 punktów procentowych w każdą stronę przy 50 %, jako oczekiwany rozrzut losowania 100 z 500 ziaren. Skill nie miał tej liczby, policzył ją autor. Drogi „zawsze stroić na 500 ziarnach” nie wybrano, bo każdy wariant strojenia trwałby wtedy do 13 minut.
4. Domyślna liczba wątków zostaje: pomiary pokazały, że więcej wątków się nie opłaca, więc decyzji o wątkach nie zmieniono. Pamięci wyników między przebiegami nie zbudowano: pełny przebieg jest zimny i nic nie zyskuje, a nieświeży wynik po cichu zmieniłby liczby.
5. Nowa decyzja mówi, że mapa oblewa pomiar, gdy jej najlepszy program ma regułę, której zbudowana dla niej postać nie może użyć, i że jedna linia pod tabelami zawsze podaje wynik. Parę jej przykładów napisał cykl, dla części, której żaden test nie trzyma: jest zgodna, gdy Las — matecznik oblewa przy 9 punktach praktyki „Opatrywania małych ran”, więc „Ucisk” nie da się kupić, choć żadna taka reguła nie odpala w żadnym przejściu mapy; narusza ją mapa oblewająca tylko dlatego, że w przejściu odpaliła reguła niekupionej gałęzi, albo linia wymieniająca „Ucisk” czy „Opatrywanie małych ran”.
6. Testy, które zmiana zmienia: test pilnujący tego samego wyniku na jednym i na trzech wątkach obejmuje teraz też zapasy liczone przez pulę wątków; dwa nowe przypadki trzymają zdania nowej decyzji, jeden dla mapy oblewającej i przechodzącej, drugi dla zawsze wypisywanej linii z dwiema mapami. Sprawdzenie fundamentu nie wypisało żadnego niezmiennika z poprawionym zdaniem.
7. Ta korekta odpowiedziała na Twoje odpowiedzi do pozycji prośby, a cykl uznał, że zadanie wymagało tego, o co prosiła pierwsza odpowiedź (pełny pomiar na ostatecznym kodzie, czyli dowód, o który prosi zadanie), a nie wymagało usunięcia dwóch pozostałości. Dwie pozycje przepuściłeś bez zadania, czas niezmienionego przyrządu i pomiar mutacyjny całego pliku umiejętności; obie zostają nazwane w *Checks*.

## Koszt

Łącznie około 3 godzin 15 minut pracy (z czego 2 h 17 min to czekanie na narzędzia, 58 minut bez czekania), w tym pełne przebiegi pomiaru wśród czekania. Autor i każda recenzja pracowali na Opus 5.5, a orkiestrator na Sonnet 5.5; około 137,9 miliona tokenów na Opus i 19,1 miliona na Sonnet, prawie wszystkie odczytane z pamięci podręcznej. Recenzja całej zmiany oblała się raz, na dwóch znaleziskach blokujących (obie to luki w testach) i pięciu drobnych, które usunęła jedna poprawka; recenzja poprawki przeszła; korekta 1 (Twoje odpowiedzi do prośby) przeszła recenzję raz, bez uwag. Krok powrotny nic nie zmienił. Tabela etapów jest w zapisie cyklu (RECORD2/stages.md).

## Jak scalić

Scal tak, żeby zachować commity, bo link do zapisu cyklu przetrwa tylko wtedy. Fundament czeka na przegląd od 92 scaleń od tagu ostatniego przeglądu (próg to 60). Przegląd to skill `the-way-review-foundation`, uruchomiony w sesji w tym repozytorium, a linia „Przegląd fundamentu loop2 (skill `the-way-review-foundation`)” już stoi w backlogu. Nic w tej prośbie na niego nie czeka.

</details>

## Technical changes

The change is three commits of the one author for the code and the entries, three of the fix of the review of the whole change, one of correction 1 and no commit of the return step, from base `8e70d4b7` (head before the fix `42d75721`, after it `60bc339d`, after correction 1 `36bfc84a`):

- Speed (`53b19e1d`, `50427d83`): the stocks of the programs of a map are brought out from one line of manual runs per candidate map in the new `balance/stock.mjs`, moved out of `balance/progression.mjs` because that file had come to 901 lines against the threshold of 800 (the move is in the same commit as the change, not a commit of its own); the comparison with the opener's character measures only the programs that count on the map; the chunks of the next map go to the threads first; `skillBonus` in `src/browser/sim/skills.ts` walks the branches with no list made, with the same sums in the same order; the pool's chunk of a single program's stock was removed in the fix commit `50427d83`, since every measurement now holds its stock.
- The third condition (`53b19e1d`): `usesEveryRule` in `balance/progression.mjs`, a summary field and one line under the two tables, preceded by an empty line; with `--thing-program` the line stands before the third table. Decision D-488 and its entry in `foundations/decisions.md` (`5aeaddc9`, corrected by the fix in `60bc339d`).
- The tuning method (`53b19e1d`): the flag `--tuning-seeds <list>` in `balance/cli.mjs` and `balance/progression.mjs`, which needs `--maps`; without it every output is as before.
- The skill `loop2-balance` in both copies, byte-identical, and `AGENTS.md` (`5aeaddc9`, `42d75721`, `60bc339d`): the commands table, the conditions, the tuning section, the section "Timing" with the measured times and their conditions, the section "Changes that need a full measurement before the merge", and a paragraph in `AGENTS.md` that points to it. `guidelines/coding-balance-instrument.md` lists `balance/stock.mjs`.
- Tests: `tests/balance/progression.test.mjs`, `progression-feed.test.mjs`, `cli.test.mjs` and `threads.test.mjs`; the fix (`449f716e`) made the test of the third condition tell the character built for the map from the practice given (100 practice of gathering buys no rank alone; the character built for Las — głębiej holds 182 and buys „Obchód”) and made the test of `--tuning-seeds` use seeds 9–11, where the opener's share (66.7 % against 100 %) and the share of Las with the opener's character (66.7 % against 87.5 %) differ from those on seeds 1–8; the reviewer's mutants m1, m2 and m3 pass the tests on `42d75721` and fail on `60bc339d`, each on a real assertion.
- Correction 1 (`36bfc84a`, your remarks `reports/correction-1-remarks.md` of the record): the description of `withThreads` in `balance/threads.mjs` says that on more than one thread its `measureProgram` takes the stock only from the measurement's own and rejects a measurement without one, where the plain function brings the stock out itself, and `programStock` is no longer exported from `balance/progression.mjs` (a search of every tracked file found it named only inside that file). The full `progression` was repeated on that head.

The cause of the reading of Martwa strefa on seeds 1–100 (task point 3) is in "What you will see" above; the author's data are `chain-100.json` and `tuning-deadZone.json` in the record's reports, and the reviewer confirmed it from them.

## Checks

1. **Final gate:** the CI run of `.github/workflows/tests.yml` on the last head of this request; the cycle ran no full `npm test` on its own system and has no local time of it (the author asked for one; the cycle declined, since CI runs the one command on the request). Result on the last head, `004e4a7dfd2b4a6e8078d92c3f63b4343cd9387e` (its tree is the tree of `60bc339d`, the last commit that changed the change itself): check `tests` — success, 6 min 39 s from its start to its end ([the run](https://github.com/mariusznazar/loop2/actions/runs/48337398574/job/148422322569)); no check failed or stayed unrun, and no check ran long.
2. **Full `progression` after the change:** run b, `npm run --silent balance -- progression --out …`, 19 threads, nothing else heavy beside it (a browser and a notes app were open, 13 of 32 GB free): exit 0, 6 min 36 s, on the code of `53b19e1d`. Against the pattern of commit `ec943c0f2b34740eff916efe1e2d652bae04c290`, the only difference is an empty line and the line `Every rule of the best program usable by the character built for its map: 29 maps checked, none failed.` — the third condition fires on no map today. The fix removed the unused chunk of the pool after this run (`50427d83`); narrowed comparisons with the base — `--maps forestDeep2 --seeds 1-20`, `--maps forestPack --seeds 1-10` with `--thing-program`, `--holder-programs` and `--jobs 3`, `--maps wasteland --seeds 1-10 --jobs 4`, and a `check-map` run — print the same except for the empty line and the check line (the reviewer's run on the final head); **Repeated on the final head** after your answer (correction 1, `36bfc84a`): the same command, 19 threads, nothing else heavy beside it, 16:42:31 to 16:48:53 on the computer's clock, exit 0, **6 min 22 s**; the output is byte for byte the same as run b, so against the pattern it differs only by that empty line and the check line (`29 maps checked, none failed.`). The file of the author's run is `reports/after-progression-final.md` of the record.
3. **Full `progression` before the change (run a): did not run to the end.** The command in a checkout of the base counted on 19 threads and was stopped after 33 min 2 s (WAY-255); no output file; at about 32 minutes it was on one core, in one chunk (the stock of one program on a late map, as the author guesses; the cause is not verified). The other gate runs beside it were not counted. The task's 26 min 1 s (beside other tests) and 22 min 27 s (27 maps) stay the earlier figures. You let this through, with no task. The narrowed `--maps forestLair` before and after: 13 min 10 s and 3 min 48 s, with the same output but for the empty line and the line `1 map checked, none failed.`
4. **Mutation run:** StrykerJS on lines 102–119 of `src/browser/sim/skills.ts` (`skillBonus`): 11 mutants, 11 killed, 0 survived (reviewer, `42d75721`). On the whole file: stopped unfinished after about 7 minutes with no progress, so the unchanged functions of that file have no result. You let this through, with no task.
5. **Other checks of the author and the reviewers (exit 0 each, on `60bc339d`):** `node --test tests/balance/*.test.mjs` (202 pass), `node --test tests/sim/*.test.mjs` (1672 pass), `npm run typecheck`, `npm run build`, ESLint and Prettier on the changed files, `node tests/quality/eslint-size-rules.mjs`, `tests/invariants/test_balance_instrument_file_writes.py`, `test_balance_instrument_repeatability.py`, `tests/quality/test_function_and_file_size.py`, `python -B .the-way/elements/common/foundation_check.py` (0 errors, no `listed:` line, run without `--skip-test-citations`), `python -B .the-way/instruction-files/check_instructions.py` (0 errors, 0 warnings). Comparisons of every command the change touches (`sweep`, `trace`, `loop`, `campaign`, `check-map`, narrowed `progression` with each flag) with the base: the same output but for the empty line and the check line.
6. **Failing before the change:** none; the list comes from the CI run on the merged request #207 (check `tests`, success in 10 min 2 s on its last head), since the base is a merge commit with the tree of that branch's head.
7. **Own-work checks:** the test of the third condition fails with the check always true (exit 1) and passes on the code; the invariant test of the same result on one and three threads fails with the pool's stocks handed back reversed (exit 1); the new tests of several lists fail on two mutants (exit 1) and pass on the code; the reviewer's mutants m1, m2 and m3 fail on `60bc339d`.
8. **Records of the cycle:** the record is committed twice in one pair of commits, `a8fdfcc0` (adds the copy) and `004e4a7d` (removes it); on the copy, 1 run each, exit 0: `python -B .the-way/task-cycle/private_paths_check.py docs/task-cycles/przyspieszyc-pomiar-balansu` (the first run listed 28 places, the paths of the worktree and of the author's checkouts, one note link and the path of the task's note; cleaned by one rewriting, the last run 0 listed), `python -B .the-way/task-cycle/image_files_check.py` on the same directory, `python -B .the-way/task-cycle/remarks_check.py` (9 reports, 5 items other than none, 0 missing from the remarks; 2 runs on the original, the first listing 5 items) and `python -B .the-way/task-cycle/record_form_check.py` (1 sub-item of *Review rounds* read, 0 reasons). On this description: `python -B .the-way/task-cycle/request_check.py` exit 0 and `python -B .the-way/task-cycle/private_paths_check.py` exit 0, last runs Correction 1: RECORD_CHECKS2
9. **Working copies and directories left:** the author's scripts and outputs in `.runs/author/` of the task's worktree (the checkout of the base was removed); the reviewer's probes in `reports/review-whole-probes/` of the record; no directory of an earlier task was kept by the script of step 4.

## Foundation entries

- D-488 (new, section "Balance measurement", `row 1`, and `the cycle's` for its pair of examples): a map fails the measurement of the progression where its best reference program has a rule whose action a branch opens that the character built for the map did not buy, beside the conditions of D-438 and D-448, and one line under the two tables always gives the result, naming no branch or skill. The pair, word for word: *complies* — "Las — matecznik failing where the character built for it holds 9 practice of „Opatrywanie małych ran”, so that it cannot buy „Ucisk”, though no rule with „Ucisk” fires in any of its map runs"; *violates* — "a map failing only where a rule of a branch not bought fired in a map run; the line naming „Ucisk” or „Opatrywanie małych ran”". It derives from D-438 and D-448.
- Row 2 of the task's settlements is no entry: it stands in the skill (both copies) and in `AGENTS.md`.
- No invariant, part-map, glossary or environment entry changes; `balance/stock.mjs` falls under `balance/**` of the part `balance-tools`. The tests of the change hold sentences of D-488 by two `decision:` lines (new) and the test of the threads' same-result invariant was altered.

## Minor findings

none. The one that stood here, the description of `withThreads`, was fixed by correction 1 and the reviewer of the correction found nothing new.

## Findings outside the task's scope

none. The one that stood here, the unused export of `programStock`, was fixed by correction 1.

## Course of the cycle

- **Task and sources:** the task "loop2: przyspieszyć pełny pomiar balansu", relation independent, settlements accepted 2026-12-08; `main` at `8e70d4b7`.
- **Process pin:** the-way at `1c4e3df4`; the task did not move it.
- **Spec:** none; the task settles the outcomes, and how to reach them (which speed-up, which tuning method) was chosen by the author from measurement.
- **Route:** one author without a plan, the strongest class (Opus 5.5), resumed for the fix and the return step; the review of the whole change on the strongest class; the day advisor gave the start signal for the full runs a, b, c1, c2 and d, and answered the two questions of the author (the skill bonus stays, the empty line stays).
- **Plan:** none.
- **Choices:** 8 other choices, in the questions table of the record (the link to the record is added in the next edit of this description).
- **Blocking findings left:** none.
- **Corrections:** correction 1, your remarks (comment of the request, `reports/correction-1-remarks.md` of the record): items 1 and 4 done, 2 and 3 let through, 5 to 10 accepted; no reset, the commit `36bfc84a` stands on `004e4a7d`.
- **Record:** https://github.com/mariusznazar/loop2/tree/a8fdfcc03d1599d8496fc8937f771c39b58ee4ef/docs/task-cycles/przyspieszyc-pomiar-balansu (commit `a8fdfcc0`, removed from the branch in `004e4a7d`)
