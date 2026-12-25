# Handoff: executor-4

The person who asked for this cycle delegated intermediate choices to the orchestrator.

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-rzemieslnika`. Commit your work there, by path, never push.
- Your method is `.the-way/task-cycle/change/SKILL.md`; your variant in its table: "a slice, or the retry of a slice". Read it whole.
- Frozen task: `.runs/task-cycles/mapy-rzemieslnika/task.md`; plan: `.runs/task-cycles/mapy-rzemieslnika/plan.md`. Spec: none. Read of them what this handoff names.
- Start answers: no trust boundary touched, no operation that cannot be undone.
- Report path: `.runs/task-cycles/mapy-rzemieslnika/reports/executor-4-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); where the harness refuses the write, return the whole report as your answer.
- Your directory for working copies: `.runs/executor-4/`.
- Do not read `cycle.md` or other files of the record directory beyond those named here. The reconciliation report named in a *Read* is `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md`.
- The ranges of decisions below are those of the worktree now; where a range of code or tests has moved, find it by name.

## Settled by the day's advisor (not yet confirmed by the project's author)

Before the merge the quick `progression` measurement is the one that counts, and the task's limits count quick measurements of every map; `--full` is never run in this cycle. New maps get layouts from pictures the game already has, no new drawing. Each reference program counts only for the archetype it names, and the results of the mage's maps stay the same to the digit: a moved one is a fault of the instrument, never a reason to tune a number.

## Limits of this computer

- Before every run of tests or of a build, check that at least 5 GB of memory are free. Tests run in at most 2 processes at a time.
- `tests/quality`, `npm ci` and larger batches of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. A balance measurement of every map goes the same way.
- The full gate (`npm test` with no file) is not run on this computer.
- One browser at a time, headless, only with at least 6 GB of memory free. This holds for the walk of your change too.
- The full measurement of the base `c33cc25a` is `.runs/pomiary/full/progression-c33cc25a.txt`.

## Working copies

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


## Your section of the plan, word for word

### Slice 4 — A map's data may name who measures it, and the single-map modes play that character

- **Goal:** `src/browser/sim/data/map-defs.ts` has an optional field `measuredBy` of a map, an identifier of
  an archetype: the archetype whose character the balance instrument measures the map with, the mage where
  it is absent. It stands apart from the solving condition, the game reads it nowhere, a rung takes it
  from its opener and may not give its own. One function of the instrument gives a map's archetype;
  `buildSkills` builds the skills of the archetype given. `sweep`, `trace`, `loop` and `check-map` build on a map
  the character its data name, also where an overlay lays the map, and the mage without the entry, as today.
  `campaign` refuses at once a player whose description names, as its first map, its map of loops or a map of
  attempts, a map with `measuredBy` other than the mage, with a sentence that gives the map's name. No map of
  the data names an archetype yet. The test written first lays a map that names the craftsman and holds each mode
  to its character, that the same map without the entry gets the mage, and the refusal. Nothing a user sees changes.
- **Change:** `src/browser/sim/data/map-defs.ts` · `src/browser/sim/data/maps.ts` · `balance/engine.mjs` · `balance/check-map.mjs` ·
  `balance/loop.mjs` · `balance/trace.mjs` · `balance/cli.mjs` · `balance/campaign.mjs` · `tests/balance/measured-archetype.test.mjs`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/task.md:95-101` To do, item 6 · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:71-80` Instrument · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:146-155` The instrument's change · `foundations/decisions.md:6629-6659 D-136` · `foundations/decisions.md:15041-15056 D-428` · `foundations/decisions.md:6869-6884 D-464` · `foundations/decisions.md:9246-9299 D-120` · Foundation entries, row 1 ·
  `foundations/invariants.md:1497-1505` instrument-game-agreement · `foundations/invariants.md:1507-1515` balance-instrument-file-writes · `foundations/invariants.md:1487-1495` function-and-file-size · `foundations/invariants.md:214-224` simulation-isolation ·
  `foundations/part_map.md:131-141` balance-tools, part map · `foundations/part_map.md:37-53` simulation, part map · `foundations/glossary.md:117-121` archetype, glossary · `foundations/glossary.md:298-302` overlay, glossary · `foundations/glossary.md:346-350` rung, glossary · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md:1-155` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:284-624` the rules after Trust boundaries, Recipes, Examples and Where in code ·
  `tests/balance/campaign-fixture.mjs` · `tests/balance/engine.test.mjs`
- **Model:** same — the change runs through every mode of the instrument
- **Risk:** none
- **Checks:** first the failing `npm test -- tests/balance/measured-archetype.test.mjs`; then `npm run typecheck` and
  `npm test --` with each of `tests/balance/engine.test.mjs`, `tests/balance/check-map.test.mjs`, `tests/balance/loop.test.mjs`,
  `tests/balance/trace.test.mjs`, `tests/balance/campaign.test.mjs`, `tests/balance/cli.test.mjs`, `tests/balance/agreement.test.mjs`;
  in the background through the shared queue `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 3 · Foundation entries, row 1

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-136, the *complies* example of a map whose data name the archetype that measures it — D-136

## Passages your section names, word for word


### task.md:95-101

6. Przyrząd balansu uczy się mierzyć mapę rzemieślnikiem, a dane mapy mówią, osobno od warunku, którą postacią się ją mierzy (D-136, *Verification*, *complies*). Mapy zamówień mierzy rzemieślnik, także na mapie, która taką mapę otwiera (Q4 a). Dla tego pomiaru (Q9):
   - Rzemieślnik ma wprawę tylko z tych map stojących wcześniej w danych, które zmierzono rzemieślnikiem: ze Zbocza i wcześniejszych zamówień. Na Zbocze wchodzi bez wprawy, od pierwszego pomiaru z jednym kamieniem na krzesiwo, bo żadna wcześniejsza mapa kamienia nie daje (D-438). Cykl pisze mu na Zbocze program wzorcowy, który w pierwszym pomiarze nie nazywa ubrań.
   - Najlepszy program mapy mierzonej dwiema postaciami wybiera się dla każdej osobno: na Zboczu osobno dla maga i dla rzemieślnika. Wspólny wybór wziąłby program maga z „Otul”, którego rzemieślnik nie wykona.
   - Zapas bierze ze wszystkich map przed swoją. Zapas z mapy, którą mierzy się tylko innym archetypem niż mag, nie wchodzi do pomiaru map maga (zmiana D-477). Zbocze mierzą obaj, więc jego zapas dalej do maga wchodzi.
   - Dane Zbocza nie wymieniają rzemieślnika. Przyrząd mierzy je nim dlatego, że Zbocze otwiera zamówienia, i bierze z tego wynik do porównania, wprawę i zapas dla rzemieślnika. Warunki D-438 i D-448 dla samego Zbocza sprawdza dalej mag. Tak samo jest z mapami z kroku 2.
   - Gdy rzemieślnik rozwiązuje Zbocze mniej niż 20 razy na 100, cykl idzie dalej po kolei, bez pytania: (1) daje mu na Zboczu ubrania, które sam zrobi z zapasu wcześniejszych map; (2) mierzy rzemieślnikiem całą drogę — Skraj lasu, Las, Las — głębiej i Zbocze — i daje mu z niej wprawę, a to do trzech nowych programów wzorcowych; (3) staje i pyta. Próg 20 na 100 jest wartością początkową tego cyklu, nie wymaganiem gry i nie częścią decyzji (D-438 i D-449 nie żądają udziału). Kroki 1 i 2 stoją na ostatnim zdaniu czwartego akapitu D-438 (*Decisions in play*).
   - Pozostałe tryby przyrządu: `sweep`, `trace`, `loop` i `check-map` budują na mapie postać, którą wymieniają dane mapy, także gdy mapę dokłada nakładka; bez takiego wpisu maga, jak dziś. `campaign` gra jednym magiem przez całą drogę, więc opis gracza, który wymienia mapę rzemieślnika, odrzuca od razu, zdaniem z nazwą mapy. Dzisiejsze opisy w `balance/players/` żadnej takiej mapy nie mają.

### plan.md, Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. D-136, the *complies* example of a map whose data name the archetype that measures it | decision, changed | projected entry of the task, the part its code makes true | Slices 4, 7 |

Your report gives each check with its command and exit code, **Unread material** and **Searches not found or unclear** (`none` where nothing), your own-work check as the method gives, **Other places that state what changed**, and a line on working copies. Return the short answer the method gives: status, commits, one line of checks naming what failed or did not run, and the report path.
