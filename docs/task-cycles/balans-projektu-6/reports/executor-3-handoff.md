# Handoff — executor of slice 3

The user delegated intermediate choices to the orchestrator; return questions to it, never to a human.

- Worktree: the worktree of the task (branch task/balans-projektu-6). Work from its root.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".
- `cycle.md` and the other files of the record directory not named here are not yours to read.
- The report file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Commit by path; commit messages in English.
- Rules for running things: at least 5 GB of memory free before any test or build; tests in 2 processes at most; wait for a result with a loop, not a fixed sleep; `tests/quality`, `npm ci` and larger batches in the background through `python .runs/heavy/heavy.py -- <command>`; a probe that breaks code runs only the test meant to catch it; never the whole test set nor the whole of `tests/sim` or `tests/view`; `progression` never on this computer.

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

- Base of the slice: b1f23b1d5
- Report path: `.runs/task-cycles/balans-projektu-6/reports/executor-3-report.md`
- Working copies: directory `.runs/executor-3/`.

## Your section of the plan (copied word for word from `.runs/task-cycles/balans-projektu-6/plan.md`)

### Slice 3 — the corrections of numbers

- **Goal:** Every map passes its three conditions, or has an exception agreed in the task. The handoff
  gives the result and the standard error of the first quick measurement of every map (M3), whose standard
  error holds the start of every program it played, one JSON line each, and the commit of the states
  branch that prints them. D-449 is already changed by the foundation step (Foundation entries, row 3).
  - **Older forest maps (point 4).** Only `chancePerMinute` and `cooldownMinutes` of `forestClearcut`,
    `forestClearcut2`, `forestWolfTrail` and `forestWolfTrail2` may change. Look for the number on this
    computer: a probe script in your working directory lays the trial numbers on the maps in memory
    (`balance/overlay.mjs`), takes the printed starts of the programs that count on the map with the
    opener's character, and plays them with `runSeeds` of `balance/engine.mjs` on the seeds 1-500. Take the
    first step at which the best of them solves fewer seeds than the opener's best program and the map
    still solves one seed with its own character. `chancePerMinute` rises by 0.001 a step;
    `cooldownMinutes` falls only where that does not suffice. Work in the order `forestClearcut`,
    `forestClearcut2`, `forestWolfTrail`, `forestWolfTrail2`; a rung changes only where it is not harder
    than the map that opens it, and `forestWolfTrail2` takes the attacks of `forestWolfTrail` unless it
    needs its own.
  - **The wreck (point 5).** First the program: try to write a better program for `slopeHut` than
    `slopeHutTwoDishes`, and play each attempt from the printed starts on the seeds 1-500. A better one
    replaces the content of `slopeHutTwoDishes` in place, so that the number of programs and the labels
    stay. Then look at both maps again. Only where the wreck is still not harder do the berries of
    `slopeHut` grow, by the smallest step, `stock` first and then `density`, while the hut stays harder
    than `forestCrossroads`, and while, as D-1350 asks, a program with the soup alone still solves far
    fewer seeds than one with both dishes. The wreck's own numbers stay.
  - **Three bears (point 6).** `forestThreeBears` is not changed. Where it fails, write the question
    for the day's advisor with both figures into the report and go on.
  - **Another map that fails (point 7).** Correct it only where this project or a change outside a
    project added or changed it after `03cca193`, by the smallest change. Otherwise, or where that does not
    suffice, return a question.
  - **Rounds.** A round is one quick measurement of every map on GitHub with all corrections so far.
    There are at most two for the four forest maps. Order it yourself: commit, put the states commit on
    top in a worktree of your own, push it to `task/balans-projektu-6-run-<n>` with the number the handoff
    gives, never push the task branch, start the workflow with an empty field, wait for it in the
    background, and take the result. A forest map that still fails after the second round, or whose change
    breaks a condition of another map, goes back to its numbers of the base; its best result goes into the
    report as the exception slice 5 writes into D-448.
  - `forestPack` and `forestPack2` stay and fail with an agreed exception.

  The report gives for each changed number the value before and after, the map's share and its opener's
  before and after, the program change apart from the numbers, and the rounds used. Results of
  measurements do not enter the repository (D-429).
- **Change:** `foundations/decisions.md` · `src/browser/sim/data/maps.ts` ·
  `src/browser/sim/data/map-rows-orders.ts` · `src/browser/sim/data/map-rows-cook.ts` ·
  `src/browser/sim/data/map-rows-mage.ts` · `src/browser/sim/data/map-rows-ore.ts` ·
  `src/browser/sim/data/map-rows-furnace.ts` · `tests/sim/reference-programs.mjs` ·
  `tests/sim/hut-and-wreck-maps.test.mjs` · `tests/sim/map-run-tiles.test.mjs`
- **Read:** `.runs/task-cycles/balans-projektu-6/task.md:37-50` To do ·
  `.runs/task-cycles/balans-projektu-6/task.md:60-64` Acceptance criteria ·
  `.runs/task-cycles/balans-projektu-6/task.md:73-88` Questions to settle ·
  `.runs/task-cycles/balans-projektu-6/task.md:99-127` Questions to settle, Context ·
  `.runs/task-cycles/balans-projektu-6/task.md:158-167` Settlements to record, Out of scope ·
  `foundations/decisions.md:6838-6859` D-438 · `foundations/decisions.md:6861-6880` D-448 ·
  `foundations/decisions.md:6882-6897` D-449 · `foundations/decisions.md:6899-6914` D-464 ·
  `foundations/decisions.md:16256-16271` D-488 · `foundations/decisions.md:7077-7090` D-1350 ·
  `foundations/decisions.md:16190-16203` D-429 ·
  `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` ·
  `.claude/skills/the-way-record-decision/SKILL.md` ·
  `.the-way/elements/decisions/skill/SKILL.md` ·
  `.claude/skills/loop2-balance/SKILL.md:664-717` A measurement on GitHub ·
  `.claude/skills/loop2-balance/SKILL.md:809-891` The measurement at the end of a project ·
  `tests/sim/reference-programs.mjs:1-140` the builders of rules and programs ·
  `tests/sim/reference-programs.mjs:2455-2745` the programs of the cook ·
  `tests/sim/reference-programs.mjs:3140-3460` REFERENCE_PROGRAM_MAPS, REFERENCE_PROGRAM_ARCHETYPES,
  REFERENCE_PROGRAM_NEEDS · `balance/overlay.mjs`
- **Model:** strongest — writing a better reference program and choosing numbers from measurements needs
  design
- **Risk:** none
- **Checks:** Where the berries of the hut change, the expected data in
  `tests/sim/hut-and-wreck-maps.test.mjs` and the stock in `tests/sim/map-run-tiles.test.mjs` change
  first; their source is point 5 of the task, which D-1350 allows for.
  `npm test -- tests/sim/hut-and-wreck-maps.test.mjs` · `npm test -- tests/sim/map-run-tiles.test.mjs` ·
  `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/order-data.test.mjs` ·
  `npm test -- tests/balance/craftwork.test.mjs` ·
  `npm test -- tests/quality/test_function_and_file_size.py` · `npx eslint src/browser/sim/data tests/sim` ·
  `npx prettier --check src/browser/sim/data tests/sim` ·
  `python -B .the-way/elements/common/foundation_check.py` · the last round, whose second table and line of
  the rules show no failure but the agreed exceptions.
  Run rules: at least 5 GB of memory free before a test, a build or a probe; tests and probes in 2
  processes at most; `tests/quality`, `npm ci` and larger batches in the background through
  `python .runs/heavy/heavy.py -- <command>`; wait for a result with a loop, not a
  fixed sleep; `progression` never on this computer; never the whole test set nor the whole of `tests/sim`
  or `tests/view`.
- **Depends on:** Slice 2 · Foundation entries, row 3

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 3 — Gdy zmiana zasad gry zabrała trudność starszej mapie, na końcu projektu poprawia się częstość napaści na tej mapie, najmniejszą zmianą, a nie siłę zwierząt. — D-449

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — 3. D-449 changed: where a change of the game's rules took the difficulty of an older map, the end of the project corrects how often that map is attacked, by the smallest change, and not the strength of its animals — D-449


## Passage of the frozen task, `.runs/task-cycles/balans-projektu-6/task.md:37-50`

3. **Szybki pomiar wszystkich map** przed poprawkami, w całości, bez podziału. Trzy warunki każdej mapy jak w skillu: da się ją przejść, jest trudniejsza od otwierającej, najlepszy program używa wszystkich swoich reguł.
4. **Starsze mapy po nowej walce.** Poprawia się „Las — wyręb” i „Las — wilczy trop”, a z nimi „Las — wyręb II” i „Las — wilczy trop II”, żeby dalej były od nich trudniejsze. Zmienia się na nich tylko częstość napaści (`chancePerMinute`, `cooldownMinutes`), najmniejszą zmianą, po której mapa jest trudniejsza od otwierającej i dalej da się ją przejść.
   - Siła zwierząt i zasady walki zostają, tak samo liczby każdej innej starszej mapy.
   - Najpierw rośnie `chancePerMinute`, krokiem 0,001; `cooldownMinutes` maleje dopiero, gdy to nie wystarcza. O „trudniejsza” rozstrzyga jedno przejście z 500 (D-448).
   - „Las — wilczy trop II” bierze częstość napaści z „Las — wilczy trop”, więc zmienia się razem z nim; własną częstość dostaje tylko, gdy inaczej nie jest trudniejszy.
   - Najwyżej dwie rundy szybkiego pomiaru.
   - „Las — wataha” i „Las — wataha II” zostają bez zmian, a wyjątek z ich wynikiem wchodzi do D-448.
   - Gdy po dwóch rundach częstość nie wystarcza albo psuje warunek innej mapie, mapa wraca do dzisiejszych liczb, a wyjątek z najlepszym uzyskanym wynikiem wchodzi do D-448. Na ten wyjątek zgoda już jest, więc prośba o scalenie się przez niego nie blokuje.
5. **„Pustkowie — rozbity wóz”** ma być trudniejsze od „Zbocze — chata”, która je otwiera.
   - Najpierw sprawdzić, czy niski wynik chaty nie bierze się ze słabego programu wzorcowego `slopeHutTwoDishes`; jeśli tak, poprawić program, nie mapę.
   - Lepszy program zostaje. Liczy się też na wozie, więc obie mapy mierzy się po nim od nowa.
   - Jeśli wóz dalej nie jest trudniejszy, na chacie przybywa jagód, najmniejszą zmianą: najpierw `stock`, potem `density`. Chata dalej jest trudniejsza od „Las — rozstaje”. Wozu się nie zmienia.
6. **„Las — trzy niedźwiedzie”** zostaje bez zmian, jeśli przechodzi pomiar. Jeśli nie przechodzi, wykonawca niczego nie zmienia i pyta doradcę dnia.
7. **Inna mapa, która nie przechodzi:** obowiązuje część skilla „What the end of a project may correct”. Za zmianę tego projektu albo spoza projektu liczy się to, co weszło po pełnym pomiarze z `03cca193` (27.12.2026), ostatnim przed nową walką.

## Passage of the frozen task, `.runs/task-cycles/balans-projektu-6/task.md:60-64`

### Acceptance criteria

- Każda mapa spełnia trzy warunki albo ma zapisany w D-448 wyjątek z punktu 4; „Las — wataha” i „Las — wataha II” mają go na pewno.
- Pełny i szybki pomiar tego samego stanu zgadzają się tak, jak wymaga skill.


## Passage of the frozen task, `.runs/task-cycles/balans-projektu-6/task.md:73-88`

- 2. Czym poprawić cztery starsze mapy, które po nowej walce przestały być trudniejsze?
  - Answer: a — częstszymi napaściami, tylko na tych czterech; zmienia D-449. Słaby punkt: D-449 odrzuciło poprawianie starych map pod przyrząd; tu przywracamy trudność, którą zabrała walka.
  - Not chosen:
    - b — silniejszy wilk wszędzie — rusza wszystkie mapy z wilkiem i nową walkę
    - c — zostawić i zapisać wyjątek w D-448 — cztery mapy nie stanowią kroku naprzód
  - Source: doradca dnia za Mariusza, 2027-01-01: „tylko te cztery mapy i najmniejsza zmiana częstości napaści; siły wilka i lisa ani zasad walki nie ruszać. Jeśli sama częstość nie wystarczy, zostaje wyjątek z wynikiem, bez dalszego strojenia”; niepotwierdzone przez Mariusza
- 3. Czym poprawić „Pustkowie — rozbity wóz”?
  - Answer: a — ułatwić chatę jagodami, po sprawdzeniu jej programu wzorcowego.
  - Not chosen:
    - b — utrudnić wóz mrozem albo czasem — wymaga jeszcze więcej opału i potraw z domu, a już dziś potrzebuje nosidła
  - Source: doradca dnia za Mariusza, 2027-01-01: „najpierw sprawdzić, czy 28% nie bierze się ze słabego programu wzorcowego; jeśli tak, poprawić program, nie mapę”; niepotwierdzone przez Mariusza
- 4. Co z „Las — trzy niedźwiedzie”?
  - Answer: a — zostaje, jeśli przejdzie pomiar; bez tego najpierw pytanie do doradcy dnia. Słaby punkt: program z „Las — naganka” dalej na nią wystarcza.
  - Not chosen:
    - b — kontratak 20 zamiast 15 tylko na tej mapie — nowe ustawienie w danych mapy
  - Source: Mariusz przez doradcę dnia, 2026-12-31: „zostawmy”; doradca dnia za Mariusza, 2027-01-01: „przy 4 bez przejścia pomiaru najpierw wracacie do mnie”; niepotwierdzone przez Mariusza

## Passage of the frozen task, `.runs/task-cycles/balans-projektu-6/task.md:99-127`

- 7. Które dalsze mapy wolno zmienić, gdy poprawa czterech starszych psuje następne?
  - Answer: b — tylko „Las — wyręb II” i „Las — wilczy trop II”; obie watahy bez zmian, z wyjątkiem i wynikiem; najwyżej dwie rundy szybkiego pomiaru. Zawęża odpowiedź 2. Słaby punkt: „Las — wataha” dalej jest łatwiejsza od „Las — głębiej”, która ją otwiera.
  - Not chosen:
    - a — także „Las — wataha III”, „Las — jar”, jar II, jar III i „Martwa strefa”, najwyżej cztery rundy po ok. 40 minut — do 11 znanych graczowi map zmienia trudność, a rundy mogą nie wystarczyć. Wataha musiałaby spaść poniżej 90,8%, a jar, który ona otwiera, ma 95,4%; wataha II poniżej 98,8%, a wataha III ma 98,8%
    - c — tylko cztery mapy — najpewniej wyjątki dla obu watah i wyrębu: wyręb musi spaść poniżej 57,4%, a wyręb II ma 91,2%
  - Source: doradca dnia za Mariusza, 2027-01-01: „7 b: wyręb, wilczy trop, wyręb II i wilczy trop II; obie watahy bez zmian, z wyjątkiem i wynikiem. Najwyżej dwie rundy szybkiego pomiaru.”; niepotwierdzone przez Mariusza

## Context

- Udział wygranych najlepszego programu wobec mapy otwierającej, mierzonych jedną postacią. „Przed walką” to pełny pomiar `03cca193`, „dziś” to `092ce3bf`; oba w `.runs/pomiary/full/`.

| Mapa | Przed walką | Dziś |
|---|---|---|
| Las — wataha | 46,6% wobec 92,8% | 98,8% wobec 90,8% |
| Las — wyręb | 51% wobec 68,2% | 92,4% wobec 57,4% |
| Las — wilczy trop | 12% wobec 22% | 42,6% wobec 29,8% |
| Las — wataha II | 42% wobec 46,6% | 100% wobec 98,8% |
| Las — trzy niedźwiedzie | — | 89,4% wobec 92,4% |

- „Pustkowie — rozbity wóz” wygrywa 44% z postacią chaty, a chata 28%; chata z postacią „Las — rozstaje” 18% wobec 84% (ziarna 1–100, przebieg 53124112423).
- Nową walkę wniosło https://github.com/mariusznazar/loop2/pull/319; odłożyło wyrównanie tych czterech map do pomiaru na końcu projektu.
- Dwa ostatnie pełne pomiary, na 50 mapach, trwały 2 h 31 min i 4 h 44 min. Szybkie pomiary trwają ok. 35–40 minut. Map jest dziś 53, programów wzorcowych 78.
- Rachunek grup policzono z kodu jako liczbę par „mapa i program”, bez zbierania zapasów: całość 2236, mapy maga 1960, kucharza 1956, rzemieślnika 1416. Czas 1,5–2 h przy czterech grupach to szacunek, niezmierzony.
- Plecak na Zboczu, 100 ziaren, jeden program: 78% przy 15 miejscach, 100% przy 18, 20 i 25.
- Żelaznego kotła nie sprawdzamy, bo kuchnię polową odłożono.
- Zmiany projektu 7 scalone w trakcie nie uruchamiają pomiaru od nowa, chyba że ruszają przejście mapy.
- Cykl rusza po przeglądzie porządku po mapach kucharza (`loop2-przeglad-po-kolejnych-mapach-kucharza`) i po jego naprawach.
- Cały opis przyjął 2027-01-01 doradca dnia za Mariusza: „tak, cały opis przyjęty z 7 b i z tymi doprecyzowaniami”; niepotwierdzone przez Mariusza.


## Passage of the frozen task, `.runs/task-cycles/balans-projektu-6/task.md:158-167`

| 3 | Gdy zmiana zasad gry zabrała trudność starszej mapie, na końcu projektu poprawia się częstość napaści na tej mapie, najmniejszą zmianą, a nie siłę zwierząt. | sentence of D-449 | pytanie 2 | silniejszy wilk albo wyjątek od razu |
| 4 | Poprzednim pełnym pomiarem jest ten z końca poprzedniego projektu albo ostatni przed zmianą, którą się poprawia; pełny pomiar zrobiony w trakcie innego zadania nie przesuwa tej granicy. | skill or instruction file: `loop2-balance`, „What the end of a project may correct” | punkt 7 | najnowszy plik, po którym nowej walki nie wolno by poprawić |
| 5 | „Las — wataha” i „Las — wataha II” zostają łatwiejsze od map, które je otwierają, choć zasada wymaga odwrotnie. | sentence of D-448 | pytanie 7 | dalsze strojenie obu watah |

## Out of scope

- Poprawa „Las — wataha” i „Las — wataha II”; zdecyduje o niej Mariusz po zobaczeniu liczb.
- Siła zwierząt, zasady walki i nowe ustawienia w danych map.
- Zakres warunku „Działanie potrawy” do 480 minut i brakujące patyki na „Pustkowie — rozbity wóz”; idą do poprawek po przeglądzie map kucharza.
- Pozostałe punkty zadania o pomiarach po projekcie 3.

## Current ranges of the decisions in `foundations/decisions.md` (they replace the ranges of the section)

- D-438: 6838-6859
- D-448: 6861-6880
- D-449: 6882-6899
- D-464: 6901-6916
- D-488: 16258-16273
- D-1350: 7079-7092
- D-429: 16192-16205

## Added by the orchestrator

- First quick measurement of every map (M3), run https://github.com/mariusznazar/loop2/actions/runs/53171349958 on the states commit 11d305b84 (5870 s on GitHub): result `.runs/task-cycles/balans-projektu-6/reports/M3-quick.txt`, standard error with the start of every program in `.runs/measure/M3/measurement.txt` (3.5 MB of JSON lines; read it by script, never whole).
- It shows: "no" in *Harder than the opener* for Las — wataha, Las — wyręb, Pustkowie — rozbity wóz, Las — wilczy trop and Las — wataha II only; Las — trzy niedźwiedzie passes (89.4 % against 92.4 %); every map can be solved; the line of the rules names none.
- The states commit is 11d305b84 on the local branch `task/balans-projektu-6-states`. Put it on top of your corrected state by cherry-pick in a worktree of your own. Your run branches are numbered from 4: `task/balans-projektu-6-run-4`, `-run-5`. Delete each once its run has ended (`git push origin --delete <name>`).
- A quick measurement took about 98 minutes on GitHub this time, not 40. Wait for it with `gh run watch <id> -R mariusznazar/loop2 --exit-status --interval 120` in the background; a command in the foreground is cut at 10 minutes.
- D-449 was changed in commit 97df8773c (the foundation step).
- The user asked for `progression` on GitHub only; replaying printed starts with `runSeeds` on this computer is what the plan gives instead.
