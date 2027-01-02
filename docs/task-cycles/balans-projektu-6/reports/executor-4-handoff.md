# Handoff — executor of slice 4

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

- Base of the slice: 0fd7dc1c5
- Report path: `.runs/task-cycles/balans-projektu-6/reports/executor-4-report.md`
- Working copies: directory `.runs/executor-4/`.

## Your section of the plan (copied word for word from `.runs/task-cycles/balans-projektu-6/plan.md`)

### Slice 4 — the checks the measurement of maps does not cover

- **Goal:** The four checks of point 8 have a result each, and a number changes only where its threshold
  is crossed. The checks run on this computer, on the state slice 3 leaves with its corrected numbers of
  maps. The handoff gives the standard error of the last quick measurement, which holds the start of every
  program it played, one JSON line each, with the practice of its character. Probe scripts stand in your
  working directory and go into `reports/` beside the report with their commands.
  - **Practice at the camp.** For each skill that an action of `CAMP_ACTIONS` grows: the real time to each
    threshold of the skill at the camp, against the earning loop on the map and with the reference program
    that grow that skill fastest. Both sides start from a new character of the same archetype, with the
    chest filled up again each real hour, so that food holds neither back; both pass time through the game's
    own functions. Thresholds neither side reaches in 7 real days are left out and named. Crossed: the
    camp is more than 2 times faster.
  - **Food at the camp.** Over 24 and 72 real hours on the seeds 1-100: what one mage's loop brings in
    beyond what it eats, against what a character at the camp eats to stay out of hunger. First fresh
    berries alone, with the map and program that bring most; then with drying, the dishes cooked at the
    camp, „pemikan” among them, and meat dressed by a cook from the carcasses the loop brings. Count
    characters fed besides the mage. Crossed: fresh berries alone feed more than one, or everything together
    more than three.
  - **Pemmican on „Las — młodnik” and „Zbocze — hala”.** Trial programs: the idea of
    `forestSaplingsSoups` and of `slopeAlpSoups` with „pemikan” in place of the soup. They stand on the
    local branch `task/balans-projektu-6-trial`, made in a worktree of your own, and never enter the task
    branch; the report names its commit. The instrument brings meat into a stock only for the cook
    (D-1352), so `progression` would measure these programs without their dish: play them with `runSeeds`
    instead, from the printed start of the soup program with the opener's character, with the portions of
    „pemikan” added to the chest as given and the soups taken out. Try one to four portions and take the
    best. Crossed: the map is then solved on as many seeds of 1-500 as its opener or more.
  - **Backpack on `slope`, `slope2` and `slope3`.** For each height from 15 to 23, that is `strongBack` at
    rank 0 to 8: the best share of the map and of its opener, both with the opener's character and that
    rank, on the seeds 1-500. The threshold counts only for the heights that the practice of
    „Zbieranie małych przedmiotów” the map's own character holds can buy with the game's `buyBranch` when
    it buys this branch first; the others are information. Crossed: the map is not harder than its opener.
    Then change nothing and write the question for the day's advisor into the report.

  Where a threshold of the first three is crossed, change numbers project 6 brought, by the smallest
  change, and run the check again; a number a decision names changes there first, for a dish
  (Foundation entries, row 6). Where no such number suffices, return a question. The report gives a
  table for each check and says whether a changed number reaches the map runs.
- **Change:** `foundations/decisions.md` · `src/browser/sim/data/camp.ts` ·
  `src/browser/sim/data/item-rows-dishes.ts` · `src/browser/sim/data/skills.ts` ·
  `tests/sim/camp-data.test.mjs` · `tests/sim/dishes-data.test.mjs` · `tests/sim/dish-effect.test.mjs`
- **Read:** `.runs/task-cycles/balans-projektu-6/task.md:51-55` To do ·
  `.runs/task-cycles/balans-projektu-6/task.md:89-93` Questions to settle ·
  `.runs/task-cycles/balans-projektu-6/task.md:128-149` Questions carried to cycle, Decisions in play ·
  `foundations/decisions.md:7633-7653` D-64 · `foundations/decisions.md:7926-7953` D-1023 ·
  `foundations/decisions.md:8720-8733` D-193 · `foundations/decisions.md:9060-9074` D-494 ·
  `foundations/decisions.md:12148-12172` D-1002, D-1003 · `foundations/decisions.md:12195-12210` D-1007 ·
  `foundations/decisions.md:16435-16463` D-1292, D-1352 · `foundations/decisions.md:6861-6880` D-448 ·
  `foundations/glossary.md:111-115` at the camp · `foundations/glossary.md:211-215` practice ·
  `foundations/glossary.md:248-252` earning loop ·
  `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` ·
  `.claude/skills/the-way-record-decision/SKILL.md` ·
  `.the-way/elements/decisions/skill/SKILL.md` · `balance/loop.mjs` ·
  `src/browser/sim/data/camp-programs.ts` · `src/browser/sim/camp-minutes.ts` ·
  `tests/sim/camp-fixture.mjs` ·
  `tests/sim/reference-programs.mjs:1-140` the builders of rules and programs ·
  `tests/sim/reference-programs.mjs:1836-1882` forestSaplingsRopes, forestSaplingsSoups ·
  `tests/sim/reference-programs.mjs:2842-2926` slopeAlpLanterns, slopeAlpSoups
- **Model:** strongest — the probes have to be designed so that each compares what its threshold names
- **Risk:** none
- **Checks:** Each probe with its command and its output in `reports/`; a control of each against a known
  figure: a start of the last quick measurement replayed gives the share its table prints. Where a number
  changes, its test changes first and is seen failing:
  `npm test -- tests/sim/camp-data.test.mjs` · `npm test -- tests/sim/dishes-data.test.mjs` ·
  `npm test -- tests/sim/dish-effect.test.mjs` · `npx eslint src/browser/sim/data tests/sim` ·
  `npx prettier --check src/browser/sim/data tests/sim` ·
  `python -B .the-way/elements/common/foundation_check.py`. `git status` shows no trial program on the task
  branch.
  Run rules: at least 5 GB of memory free before a test, a build or a probe; tests and probes in 2
  processes at most; `npm ci` and larger batches in the background through
  `python .runs/heavy/heavy.py -- <command>`; wait for a result with a loop, not a
  fixed sleep; `progression` never on this computer; never the whole test set nor the whole of `tests/sim`
  or `tests/view`.
- **Depends on:** Slice 3

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — 6. D-1023 changed, only where point 8 changes the numbers of „pemikan” or of another dish — D-1023


## Passage of the frozen task, `.runs/task-cycles/balans-projektu-6/task.md:51-55`

8. **Sprawdzenia, których pomiar map nie obejmuje.** Liczby zmienia się tylko po przekroczeniu progu, najmniejszą zmianą liczb projektu 6. Progi przyjął agent, do zmiany po wyniku.
   - Wprawa w obozie: dla każdej umiejętności, która rośnie w obozie, czas do kolejnych progów wobec pętli (tryb `loop`) na tej mapie i tym programem wzorcowym, które tę umiejętność rozwijają najszybciej. Próg: w obozie ponad 2 razy szybciej.
   - Jedzenie w obozie, z pemikanem: jeden mag w pętli żywi samymi świeżymi jagodami jedną postać w obozie, poza nim samym, a dwie lub trzy dopiero dzięki suszeniu, potrawom i mięsu. Próg: samymi świeżymi jagodami więcej niż jedną albo ze wszystkim więcej niż trzy.
   - Pemikan na „Las — młodnik” i „Zbocze — hala”: ten sam pomysł programu z pemikanem i z zupą. Programy próbne stoją na gałęzi tymczasowej i nie wchodzą do `main`. Próg: z pemikanem mapa nie jest trudniejsza od otwierającej.
   - Plecak na „Zbocze”, „Zbocze II” i „Zbocze III”: każda liczba miejsc od 15 do 23. Próg liczy się tylko dla liczb, na które postać mierząca mapę ma już wprawę z map przed nią: mapa nie jest wtedy trudniejsza od otwierającej. Większe liczby stoją w opisie prośby jako informacja. Po przekroczeniu progu wykonawca niczego nie zmienia i pyta doradcę dnia, bo 8 stopni „Mocnych pleców” wybrał Mariusz.

## Passage of the frozen task, `.runs/task-cycles/balans-projektu-6/task.md:89-93`

- 5. Kiedy wynik liczenia obozu, pemikanu i plecaka zmienia liczby?
  - Answer: a — po przekroczeniu progów z punktu 8. Słaby punkt: próg 2 razy nie ma oparcia w pomiarze.
  - Not chosen:
    - b — same wyniki w opisie prośby — projekt czeka na decyzję Mariusza
  - Source: doradca dnia za Mariusza, 2027-01-01: „progi zapisz jako przyjęte przez agenta, do zmiany po wyniku”; niepotwierdzone przez Mariusza

## Passage of the frozen task, `.runs/task-cycles/balans-projektu-6/task.md:128-149`

## Questions carried to cycle

- Czy wprawa rosnąca w obozie wymaga innych progów? (z definicji projektu) — rozstrzyga wynik punktu 8 według jego progu.

## Human actions

none

## Decisions in play

- D-980, zmienia się: „The full measurement plays every reference program it measures on every map it measures to the last seed, takes no saved result and saves none.” Po zmianie pełny pomiar zawężony do map gra tak tylko te mapy, a wcześniejsze liczy jak szybki.
- D-449, zmienia się: „every other map keeps its numbers when a new map overturns the check for it”. Po zmianie, gdy trudność starszej mapy zabrała zmiana zasad gry, na końcu projektu wolno poprawić częstość napaści na tej mapie.
- D-448, zmienia się: „A map is harder than the map that opens it”. Po zmianie nazywa wyjątki: „Las — wataha”, „Las — wataha II” i mapy, którym nie pomogą dwie rundy z punktu 4.
- D-438, bez zmian: „each next map can be solved with what the maps before it gave”.
- D-488, bez zmian: „a map fails where its best reference program has in its content a rule whose action a branch opens that the character built for the map did not buy”.
- D-982, bez zmian: „A map measured with the cook alone is neither a candidate map nor a supplier for a map measured with another archetype, that of the craftsman included.”
- D-1030, zmienia się: „One machine counts a whole measurement, and its result comes back as a file.” Po zmianie pełny pomiar może iść w grupach na kilku maszynach, a każda oddaje swój plik.
- D-429, bez zmian: „The results of the measurements of the balance instrument do not enter the repository.”
- D-1023, zmienia się tylko, gdy punkt 8 zmieni liczby pemikanu: „for 480 game minutes satiety falls 75 % slower”.
- D-64, zostaje: „over 8 ranks up to 23”.
- D-1003, zostaje: „An action that ends in effect at the camp adds its practice (D-193) to its character at once”.


## Current ranges of the decisions in `foundations/decisions.md` (they replace the ranges of the section)

- D-64: 7635-7655
- D-1023: 7928-7955
- D-193: 8722-8735
- D-494: 9062-9076
- D-1002: 12150-12161
- D-1003: 12163-12174
- D-1007: 12197-12212
- D-1292: 16439-16452
- D-1352: 16454-16471
- D-448: 6861-6880

## Added by the orchestrator

- The state to check is the head 0fd7dc1c5: slice 3 raised `chancePerMinute` of forestClearcut, forestClearcut2 and forestWolfTrail (inherited by forestWolfTrail2) and replaced the content of `slopeHutTwoDishes`.
- The last quick measurement of every map (M4), run https://github.com/mariusznazar/loop2/actions/runs/53193668392 on that state with the states commit 11d305b84 on top: result `.runs/measure/M4/progression-*.txt`, standard error with the start of every program in `.runs/measure/M4/measurement.txt` (JSON lines; read it by script, never whole).
- Probe scripts and their commands go into `.runs/task-cycles/balans-projektu-6/reports/executor-4-probes/`. Keep there scripts and commands only: put raw result files of measurements in your working directory's report text as tables, since results of measurements do not enter the repository (D-429) and the record directory is committed for a time.
- The user asked for `progression` on GitHub only; probes with `runSeeds` and the game's functions on this computer are fine, in at most 2 processes, with at least 5 GB of memory free.
