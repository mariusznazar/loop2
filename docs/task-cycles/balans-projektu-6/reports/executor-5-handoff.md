# Handoff — executor of slice 5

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

- Base of the slice: 5ae5e411b
- Report path: `.runs/task-cycles/balans-projektu-6/reports/executor-5-report.md`
- Working copies: directory `.runs/executor-5/`.

## Your section of the plan (copied word for word from `.runs/task-cycles/balans-projektu-6/plan.md`)

### Slice 5 — the exceptions, the skill and the comparison of the full measurement

- **Goal:** The full measurement is compared, its exceptions are recorded and the skill says how to make
  one in groups. The handoff gives the quick measurement of the final state (M6), the files of the full one
  by groups (M7), the second measurement of the close pairs where there was one (M8), the verdict of the
  proof that the full measurement in groups gives the same as before, and the reports of the corrections and
  of the checks.
  - **Comparison (point 9).** For every map the full and the quick one of the same state agree in the
    second table, the sentence on the stocks, the line of the rules and the figures of its best program, to the character.
    A difference is named in the report as a new task. The report gives the close pairs and the fallen
    margins as „The margins of the maps” of the skill asks, against `progression-03cca193.txt` of
    `.runs/pomiary/full/`.
  - **Exceptions.** D-448 names „Las — wataha”, „Las — wataha II” and each map that two rounds did not
    help, with their results from the full measurement (Foundation entries, row 5), through the project
    skill `the-way-record-decision`. Its text says that the human may still decide about „Las — wataha”.
  - **Skill, both copies the same to the byte.** „The quick and the full measurement”, „A measurement on
    GitHub” and „The measurement at the end of a project” say how to divide the maps into groups, that the
    groups together hold every map exactly once and how to check it, that they go side by side, and that
    the files of all groups of one commit stand together in `.runs/pomiary/full/` of the main checkout,
    named `progression-<commit>-<group>.txt`, since the workflow names each of them alike. „What the end of
    a project may correct” says which full measurement is the previous one (Foundation entries, row 4): the
    one from the end of the previous project, or the last one before the change that is corrected; a full
    measurement made in the middle of another task does not move that border. „Timing” gives the measured
    times of this measurement in groups. Where the proof failed, the groups are by the archetype that
    measures the map and the text says what that costs.
  - **Material for the request (point 10)**, in the report: each corrected number and the map's result
    before and after; programs apart; the results of point 8; and apart from these „Las — wataha”, which
    went from 46.6 % to 98.8 % of map runs solved after the new combat, with the account of variant a of
    question 7 of the task.
  - **Skill, further places.** „What the end of a project may correct” also states the new exception of
    D-449. The paragraph on `slopeHutTwoDishes` (about lines 313-317) states what the program now takes,
    wears and names (slice 3 replaced its content in `tests/sim/reference-programs.mjs`).
- **Change:** `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md` ·
  `foundations/decisions.md`
- **Read:** `.runs/task-cycles/balans-projektu-6/task.md:28-64` To do, Acceptance criteria ·
  `.runs/task-cycles/balans-projektu-6/task.md:94-127` Questions to settle, Context ·
  `.runs/task-cycles/balans-projektu-6/task.md:150-167` Settlements to record, Out of scope ·
  `foundations/decisions.md:6838-6859` D-438 · `foundations/decisions.md:6861-6880` D-448 ·
  `foundations/decisions.md:6882-6897` D-449 · `foundations/decisions.md:16190-16203` D-429 ·
  `foundations/decisions.md:16288-16303` D-980 · `foundations/decisions.md:16409-16420` D-1030 ·
  `.claude/skills/the-way-record-decision/SKILL.md` ·
  `.the-way/elements/decisions/skill/SKILL.md`
- **Model:** same — it judges whether the measurements agree and words an exception to a decision
- **Risk:** none
- **Checks:** `cmp .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md` ·
  `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` ·
  `npm test -- tests/agent_workflow/test_tracked_file_private_paths.py` ·
  `python -B .the-way/elements/common/foundation_check.py` ·
  `python -B .the-way/instruction-files/check_instructions.py`.
  Run rules: at least 5 GB of memory free before a test; wait for a result with a loop, not a fixed sleep;
  `progression` never on this computer.
- **Depends on:** Slice 2 · Slice 3 · Slice 4 · Foundation entries, rows 4-5

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 4 — Poprzednim pełnym pomiarem jest ten z końca poprzedniego projektu albo ostatni przed zmianą, którą się poprawia; pełny pomiar zrobiony w trakcie innego zadania nie przesuwa tej granicy. — no entry
- Settlements to record, row 5 — „Las — wataha” i „Las — wataha II” zostają łatwiejsze od map, które je otwierają, choć zasada wymaga odwrotnie. — D-448

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — 4. The skill `loop2-balance`, „What the end of a project may correct”: which full measurement is the previous one — no entry
- Foundation entries, row 5 — 5. D-448 changed: „Las — wataha”, „Las — wataha II” and each map that two rounds did not help stay easier than their openers, with their results — D-448


## Passage of the frozen task, `.runs/task-cycles/balans-projektu-6/task.md:28-64`

### To do

Kolejność jest wiążąca: przyrząd, szybki pomiar, poprawki, sprawdzenia osobne, pełny pomiar. Pomiary `progression` biegną na GitHubie, nie lokalnie.

1. **Wyjątek po nazwie kucharza znika** z `balance/counted-programs.mjs` (stała `COOK` i funkcja `gives`), przed pierwszym pomiarem. To, że mapy mierzone samym kucharzem nic nie dają innym postaciom, przyrząd bierze z osobnego znaku w danych mapy albo postaci, a nie z nazwy. Samo `measuredBy` nie wystarcza: mapy rzemieślnika też mierzy inna postać niż mag, a dają zapasy innym (D-982). Wyniki się nie zmieniają.
2. **Pełny pomiar da się podzielić na grupy map.** Przy `--full` razem z `--maps` każdy program do ostatniego ziarna grają tylko mapy wymienione w `--maps`; wcześniejsze, z których one korzystają, liczą się jak w szybkim pomiarze. `--full` bez `--maps` działa jak dziś.
   - Żadna mapa pełnego pomiaru nie bierze ani nie zapisuje wyników zapisanych (`--saved`), także ta liczona szybko.
   - Dowód na jednej małej grupie: `--full --maps <grupa>` na commicie sprzed zmiany przyrządu i na commicie z nią, przy tych samych danych gry, daje ten sam plik co do znaku, poza odciskami. Ziarna są te same, więc losowość niczego tu nie usprawiedliwia. Gdy się różni, zmiana przyrządu wypada i pełny pomiar idzie w trzech grupach według postaci, która mierzy mapę, bez zmiany kodu.
   - Skill `loop2-balance` (obie kopie, `.claude` i `.agents`), części „The quick and the full measurement”, „A measurement on GitHub” i „The measurement at the end of a project”, mówi, jak podzielić mapy, puścić grupy obok siebie i gdzie położyć wyniki: wszystkie pliki grup jednego commitu razem w `.runs/pomiary/full/`. Grupy razem obejmują każdą mapę dokładnie raz.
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
8. **Sprawdzenia, których pomiar map nie obejmuje.** Liczby zmienia się tylko po przekroczeniu progu, najmniejszą zmianą liczb projektu 6. Progi przyjął agent, do zmiany po wyniku.
   - Wprawa w obozie: dla każdej umiejętności, która rośnie w obozie, czas do kolejnych progów wobec pętli (tryb `loop`) na tej mapie i tym programem wzorcowym, które tę umiejętność rozwijają najszybciej. Próg: w obozie ponad 2 razy szybciej.
   - Jedzenie w obozie, z pemikanem: jeden mag w pętli żywi samymi świeżymi jagodami jedną postać w obozie, poza nim samym, a dwie lub trzy dopiero dzięki suszeniu, potrawom i mięsu. Próg: samymi świeżymi jagodami więcej niż jedną albo ze wszystkim więcej niż trzy.
   - Pemikan na „Las — młodnik” i „Zbocze — hala”: ten sam pomysł programu z pemikanem i z zupą. Programy próbne stoją na gałęzi tymczasowej i nie wchodzą do `main`. Próg: z pemikanem mapa nie jest trudniejsza od otwierającej.
   - Plecak na „Zbocze”, „Zbocze II” i „Zbocze III”: każda liczba miejsc od 15 do 23. Próg liczy się tylko dla liczb, na które postać mierząca mapę ma już wprawę z map przed nią: mapa nie jest wtedy trudniejsza od otwierającej. Większe liczby stoją w opisie prośby jako informacja. Po przekroczeniu progu wykonawca niczego nie zmienia i pyta doradcę dnia, bo 8 stopni „Mocnych pleców” wybrał Mariusz.
9. **Pełny pomiar w grupach** na poprawionym, wypchniętym stanie, i porównanie z szybkim z tego samego stanu. Bliskie pary i spadki zapasu trudności według części „The margins of the maps”; porównanie z `03cca193`.
10. **Opis prośby o scalenie** podaje każdą poprawioną liczbę i wynik mapy przed i po, osobno programy, oraz wyniki punktu 8. Osobno pokazuje, że „Las — wataha” po nowej walce skoczyła z 46,6% do 98,8% wygranych, razem z rachunkiem wariantu a z pytania 7, żeby Mariusz mógł o niej zdecydować.
11. Z `zadanie_loop2_pomiary_po_projekcie_3.md` wypada punkt 4, bo ten pomiar go zastępuje; robi to sesja prowadząca po scaleniu. Z tabeli „Znane powtórzenia” w the author's note on the rules of mechanics wypada wiersz o `COOK`.

### Acceptance criteria

- Każda mapa spełnia trzy warunki albo ma zapisany w D-448 wyjątek z punktu 4; „Las — wataha” i „Las — wataha II” mają go na pewno.
- Pełny i szybki pomiar tego samego stanu zgadzają się tak, jak wymaga skill.


## Passage of the frozen task, `.runs/task-cycles/balans-projektu-6/task.md:94-127`

- 6. Czy ten pomiar zamyka też pełny pomiar projektu 3?
  - Answer: a — tak. Słaby punkt: projekt 3 zamknie się pomiarem bez swojej ostatniej mapy, odkrywki rzemieślnika; przejdzie ona krótkie sprawdzenie i wejdzie do następnego pełnego pomiaru.
  - Not chosen:
    - b — dwa osobne pomiary — kilka godzin liczenia prawie tej samej gry
  - Source: doradca dnia za Mariusza, 2027-01-01: „6 a”; niepotwierdzone przez Mariusza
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


## Passage of the frozen task, `.runs/task-cycles/balans-projektu-6/task.md:150-167`

## Settlements to record

Candidates: 5 shown, 5 accepted — 2027-01-01

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Pełny pomiar można podzielić na grupy map puszczane obok siebie: w grupie każdy program do końca grają tylko jej mapy, a wcześniejsze liczą się jak w szybkim pomiarze. | sentence of D-980 | pytanie 1 | czy wcześniejsze mapy też liczyć w pełni |
| 2 | Pełny pomiar na GitHubie może iść na kilku maszynach, każda liczy swoją grupę map. | sentence of D-1030 | pytanie 1 | jedna maszyna na cały pomiar |
| 3 | Gdy zmiana zasad gry zabrała trudność starszej mapie, na końcu projektu poprawia się częstość napaści na tej mapie, najmniejszą zmianą, a nie siłę zwierząt. | sentence of D-449 | pytanie 2 | silniejszy wilk albo wyjątek od razu |
| 4 | Poprzednim pełnym pomiarem jest ten z końca poprzedniego projektu albo ostatni przed zmianą, którą się poprawia; pełny pomiar zrobiony w trakcie innego zadania nie przesuwa tej granicy. | skill or instruction file: `loop2-balance`, „What the end of a project may correct” | punkt 7 | najnowszy plik, po którym nowej walki nie wolno by poprawić |
| 5 | „Las — wataha” i „Las — wataha II” zostają łatwiejsze od map, które je otwierają, choć zasada wymaga odwrotnie. | sentence of D-448 | pytanie 7 | dalsze strojenie obu watah |

## Out of scope

- Poprawa „Las — wataha” i „Las — wataha II”; zdecyduje o niej Mariusz po zobaczeniu liczb.
- Siła zwierząt, zasady walki i nowe ustawienia w danych map.
- Zakres warunku „Działanie potrawy” do 480 minut i brakujące patyki na „Pustkowie — rozbity wóz”; idą do poprawek po przeglądzie map kucharza.
- Pozostałe punkty zadania o pomiarach po projekcie 3.

## Current ranges of the decisions in `foundations/decisions.md` (they replace the ranges of the section)

- D-438: 6840-6861
- D-448: 6863-6882
- D-449: 6884-6901
- D-429: 16207-16220
- D-980: 16305-16322
- D-1030: 16428-16439

## Added by the orchestrator

- The base of your slice is the head after two merges of `origin/main` (4836552c6 brought project 7, 5ae5e411b brought tests, build and local start). The measured commit of M6, M7 and M8 is 4836552c6.
- M6, the quick measurement of every map: run https://github.com/mariusznazar/loop2/actions/runs/53225583388, `.runs/measure/M6/progression-4836552c.txt`. Only Las — wataha and Las — wataha II are not harder than their openers; every map can be solved; the line of the rules names none.
- M7, the full measurement in four groups: runs 53235819258, 53235821911, 53235824672, 53235827014 of the same repository; files in `.runs/pomiary/full/progression-4836552c-1.txt` to `-4.txt` (already copied there). Times of the measurement command: 923 s, 2613 s, 10671 s, 4230 s, on 4 threads each, side by side. The groups are the four lists under *Measurements* of the plan.
- M8, the second measurement of the close pairs (margin under 20 on seeds 1-500) on seeds 501-1000: run 53235829611, `.runs/measure/M8/progression-4836552c.txt`.
- The proof that the full measurement in groups gives the same as before passed: M1 (base) and M2 (slice 2), `--full --maps slope,slopeHut,forestGlade`, equal to the character above the fingerprint lines; 4980 s before, 1423 s after.
- The previous full measurement to compare margins with: `.runs/pomiary/full/progression-03cca193.txt` (the task names it).
- Reports of the corrections and of the checks: `.runs/task-cycles/balans-projektu-6/reports/executor-3-report.md` and `executor-4-report.md`.
- The day's advisor answered the four questions of slice 4 with no change of a number (not confirmed by the human). The advisor also asked that the request give, for Las — wilczy trop (passes by one map run of 500), the result of the full measurement too and what is done if the threshold fails there: give both figures in your material.
- The request also says in one sentence that the measurement covers project 7, and on which commit of main (0b3b7d76a).
- Results of measurements do not enter the repository (D-429): keep the tables of your comparison short in your report.
