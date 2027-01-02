# Handoff — executor of slice 2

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

- Base of the slice: 0c71a964d
- Report path: `.runs/task-cycles/balans-projektu-6/reports/executor-2-report.md`
- Working copies: directory `.runs/executor-2/`.

## Your section of the plan (copied word for word from `.runs/task-cycles/balans-projektu-6/plan.md`)

### Slice 2 — the cook's mark in the data and a full measurement in groups

- **Goal:** Three things are true.
  1. `balance/counted-programs.mjs` names no archetype: the constant `COOK` is gone, and `gives` reads a
     mark of the archetype in `src/browser/sim/data/archetypes.ts`. The mark is an optional field of
     `ArchetypeDef`, set on the cook alone, that says: maps measured with this archetype alone give
     nothing to a measurement with another one, and the game reads it nowhere. `measuredBy` alone would
     not do, since the maps of the craftsman are measured with another archetype than the mage and do give
     their stock (D-982). No result changes.
  2. `progression --full --maps <list>` plays every program of the archetype to the last seed on the maps
     of the list alone, whichever archetype measures them there; every map before them, an opener outside
     the list included, is counted as in the quick measurement. No map of it takes or saves a saved
     result, and `--full` with `--saved` stays refused. `--full` without `--maps` works as before. The
     result of `--full --maps <list>` is the same to the character as before the change, save the
     fingerprint lines. The texts of the command's help and the comments that describe the full
     measurement say so. `balance/cli.mjs` holds 779 lines of code against the threshold of 800; the
     addition there is estimated at 12 and stays under it. D-980 and D-1030 are already changed by the
     foundation step (Foundation entries, rows 1-2).
  3. A local branch `task/balans-projektu-6-states` stands one commit above the slice's last commit, the
     states commit. There the quick measurement writes to standard error one JSON line for each program
     it plays on each map: the map, the map the stock was brought out for, the archetype, the program,
     whether it is the comparison with the opener's character, the practice the character holds, and the
     whole start of its map runs as `seedRunsOf` gives it, program left out. Later agents replay these
     starts on this computer with `runSeeds`. Make it in a worktree under the directory for working
     copies your handoff names, check it once on `--maps forest --seeds 1-20`, remove the worktree, keep the
     branch and name its commit in the report. This commit never enters the task branch.

  The report names the flags of the two proof runs the orchestrator orders,
  `--full --maps slope,slopeHut,forestGlade` on the base and on this slice's last commit, and what they have to show:
  two files equal above their fingerprint lines. Do not order them and do not wait for them.
- **Change:** `balance/counted-programs.mjs` · `balance/progression.mjs` · `balance/cli.mjs` ·
  `src/browser/sim/data/archetypes.ts` · `foundations/decisions.md` ·
  `tests/balance/craftwork.test.mjs` · `tests/balance/quick-progression.test.mjs` ·
  `tests/balance/saved-progression.test.mjs`
- **Read:** `.runs/task-cycles/balans-projektu-6/task.md:28-36` To do ·
  `.runs/task-cycles/balans-projektu-6/task.md:65-72` Questions to settle ·
  `.runs/task-cycles/balans-projektu-6/task.md:136-157` Decisions in play, Settlements to record ·
  `foundations/decisions.md:16288-16303` D-980 · `foundations/decisions.md:16305-16316` D-981 ·
  `foundations/decisions.md:16318-16335` D-982 · `foundations/decisions.md:16409-16420` D-1030 ·
  `foundations/decisions.md:16243-16254` D-483 · `foundations/decisions.md:904-921` D-425 ·
  `foundations/invariants.md:1498-1547` function-and-file-size, instrument-game-agreement,
  balance-instrument-file-writes, balance-instrument-repeatability, balance-instrument-threads ·
  `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` ·
  `guidelines/coding-content-data.md` · `guidelines/testing.md` ·
  `.claude/skills/the-way-record-decision/SKILL.md` ·
  `.the-way/elements/decisions/skill/SKILL.md` · `balance/threads.mjs` · `balance/lines.mjs`
- **Model:** same — the full and the quick counting have to meet in one measurement with no difference in
  any result
- **Risk:** none
- **Checks:** Tests written first and seen failing: in `tests/balance/quick-progression.test.mjs`, a full
  measurement narrowed to maps gives the same result as the full one that counts every map whole, and its
  maps before the named ones play only what the quick one plays, on one thread and on several; in
  `tests/balance/saved-progression.test.mjs`, `--full --maps` leaves no saved result and is refused with
  `--saved`; in `tests/balance/craftwork.test.mjs`, an archetype whose mark is set or taken away gives
  nothing or gives, whatever its name.
  `npm test -- tests/balance/quick-progression.test.mjs` ·
  `npm test -- tests/balance/saved-progression.test.mjs` ·
  `npm test -- tests/balance/craftwork.test.mjs` ·
  `npm test -- tests/balance/progression-archetype.test.mjs` ·
  `npm test -- tests/balance/extraction-stock.test.mjs` ·
  `npm test -- tests/balance/threads.test.mjs` · `npm test -- tests/balance/fingerprint.test.mjs` ·
  `npm test -- tests/balance/cli.test.mjs` · `npm test -- tests/sim/archetypes.test.mjs` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `npx eslint balance src/browser/sim/data tests/balance` · `npx prettier --check balance src/browser/sim/data tests/balance` ·
  `python -B .the-way/elements/common/foundation_check.py` ·
  `rg -n 'COOK|"cook"' balance/counted-programs.mjs` with no match.
  Run rules: at least 5 GB of memory free before a test or a build; tests in 2 processes at most;
  `tests/quality`, `npm ci` and larger batches in the background through
  `python .runs/heavy/heavy.py -- <command>`; wait for a result with a loop, not a
  fixed sleep; a probe that breaks code runs only the test meant to catch it; never the whole test set nor
  the whole of `tests/sim` or `tests/view`.
- **Depends on:** Slice 1 · Foundation entries, rows 1-2

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Pełny pomiar można podzielić na grupy map puszczane obok siebie: w grupie każdy program do końca grają tylko jej mapy, a wcześniejsze liczą się jak w szybkim pomiarze. — D-980
- Settlements to record, row 2 — Pełny pomiar na GitHubie może iść na kilku maszynach, każda liczy swoją grupę map. — D-1030

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-980 changed: a full measurement narrowed to maps plays every program to the last seed on those maps alone, and counts the maps before them as the quick one does; no map of it takes or saves a saved result — D-980
- Foundation entries, row 2 — 2. D-1030 changed: a full measurement may go on several machines, each counting its group of maps and giving its own file — D-1030


## Passage of the frozen task, `.runs/task-cycles/balans-projektu-6/task.md:28-36`

### To do

Kolejność jest wiążąca: przyrząd, szybki pomiar, poprawki, sprawdzenia osobne, pełny pomiar. Pomiary `progression` biegną na GitHubie, nie lokalnie.

1. **Wyjątek po nazwie kucharza znika** z `balance/counted-programs.mjs` (stała `COOK` i funkcja `gives`), przed pierwszym pomiarem. To, że mapy mierzone samym kucharzem nic nie dają innym postaciom, przyrząd bierze z osobnego znaku w danych mapy albo postaci, a nie z nazwy. Samo `measuredBy` nie wystarcza: mapy rzemieślnika też mierzy inna postać niż mag, a dają zapasy innym (D-982). Wyniki się nie zmieniają.
2. **Pełny pomiar da się podzielić na grupy map.** Przy `--full` razem z `--maps` każdy program do ostatniego ziarna grają tylko mapy wymienione w `--maps`; wcześniejsze, z których one korzystają, liczą się jak w szybkim pomiarze. `--full` bez `--maps` działa jak dziś.
   - Żadna mapa pełnego pomiaru nie bierze ani nie zapisuje wyników zapisanych (`--saved`), także ta liczona szybko.
   - Dowód na jednej małej grupie: `--full --maps <grupa>` na commicie sprzed zmiany przyrządu i na commicie z nią, przy tych samych danych gry, daje ten sam plik co do znaku, poza odciskami. Ziarna są te same, więc losowość niczego tu nie usprawiedliwia. Gdy się różni, zmiana przyrządu wypada i pełny pomiar idzie w trzech grupach według postaci, która mierzy mapę, bez zmiany kodu.
   - Skill `loop2-balance` (obie kopie, `.claude` i `.agents`), części „The quick and the full measurement”, „A measurement on GitHub” i „The measurement at the end of a project”, mówi, jak podzielić mapy, puścić grupy obok siebie i gdzie położyć wyniki: wszystkie pliki grup jednego commitu razem w `.runs/pomiary/full/`. Grupy razem obejmują każdą mapę dokładnie raz.

## Passage of the frozen task, `.runs/task-cycles/balans-projektu-6/task.md:65-72`

### Questions to settle

- 1. Jak podzielić pełny pomiar?
  - Answer: b — w grupie pełny rachunek dostają tylko jej mapy, wcześniejsze liczą się szybko; grupy biegną obok siebie na GitHubie. Słaby punkt: dodatkowy kod, a całość dotąd mieściła się w limicie 6 godzin.
  - Not chosen:
    - a — trzy grupy według postaci bez zmiany kodu — najdłuższa ma ok. 88% całego rachunku; wraca, gdy dowód z punktu 2 zawiedzie
    - c — jeden pomiar bez podziału — po 6 godzinach wynik przepada
  - Source: doradca dnia za Mariusza, 2027-01-01: „1 b […] po poprawce liczb pomiar i tak trzeba powtórzyć, więc zmiana przyrządu się zwraca. Warunek: na jednej małej grupie wynik nowym sposobem zgadza się ze starym w granicach losowości; gdy nie, wraca a”; niepotwierdzone przez Mariusza

## Passage of the frozen task, `.runs/task-cycles/balans-projektu-6/task.md:136-157`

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

## Settlements to record

Candidates: 5 shown, 5 accepted — 2027-01-01

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Pełny pomiar można podzielić na grupy map puszczane obok siebie: w grupie każdy program do końca grają tylko jej mapy, a wcześniejsze liczą się jak w szybkim pomiarze. | sentence of D-980 | pytanie 1 | czy wcześniejsze mapy też liczyć w pełni |
| 2 | Pełny pomiar na GitHubie może iść na kilku maszynach, każda liczy swoją grupę map. | sentence of D-1030 | pytanie 1 | jedna maszyna na cały pomiar |

## Current ranges of the decisions in `foundations/decisions.md` (they replace the ranges of the section)

- D-980: 16290-16309
- D-981: 16311-16322
- D-982: 16324-16341
- D-1030: 16415-16426
- D-483: 16245-16256
- D-425: 904-921

## Added by the orchestrator

- The foundation step changed D-980, D-1030 and D-449 in commit 97df8773c. Your new tests for the narrowed full measurement carry the `decision:` line quoting the new paragraph of D-980 as the tests of this repository do; once they hold it, remove from D-980 the temporary pair of examples and the note that the paragraph is unchecked (through the decision skill's `SKILL.md`, `.the-way/elements/decisions/skill/SKILL.md`).
- Slice 1 left `balance/stock-candidates.mjs` (commit 0c71a964d). It did not measure the code-line count of `balance/progression.mjs` after the move; check the margin.
- Model class of this slice: same as the orchestrator.
