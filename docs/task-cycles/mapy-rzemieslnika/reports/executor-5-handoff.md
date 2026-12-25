# Handoff: executor-5

The person who asked for this cycle delegated intermediate choices to the orchestrator.

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-rzemieslnika`. Commit your work there, by path, never push.
- Your method is `.the-way/task-cycle/change/SKILL.md`; your variant in its table: "a slice, or the retry of a slice". Read it whole.
- Frozen task: `.runs/task-cycles/mapy-rzemieslnika/task.md`; plan: `.runs/task-cycles/mapy-rzemieslnika/plan.md`. Spec: none. Read of them what this handoff names.
- Start answers: no trust boundary touched, no operation that cannot be undone.
- Report path: `.runs/task-cycles/mapy-rzemieslnika/reports/executor-5-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); where the harness refuses the write, return the whole report as your answer.
- Your directory for working copies: `.runs/executor-5/`.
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

### Slice 5 — Each reference program names its archetype, and the craftsman gets his own things from the stock

- **Goal:** Beside its map, each program of `tests/sim/reference-programs.mjs` names the archetype it is
  written for, all 47 of today the mage; the header there says that a program counts only for that archetype.
  `balance/program-needs.mjs`, `balance/character.mjs` and `balance/craftwork.mjs` take the archetype of the
  measured character in place of `CREATED_ARCHETYPE`. For the craftsman, the things a craftsman alone
  makes count on every map, the meeting map and those before it included: the instrument makes them from the
  ingredients the stock brought out, as it does for the mage behind the meeting map, and none where an
  ingredient lacks. Where no map before the measured one lays stone at a density above 0, the craftsman enters
  with exactly one stone for its flint, the only thing given to a character; where a map before lays stone, none is given.
  A craftsman holds no practice of a skill it lacks. For the mage every function gives today's result.
  The line of `existsOnMap` that `tests/balance/fingerprint.test.mjs` quotes in `JUDGED_USES` stays as it is, or
  that quotation changes with it. The mode `progression` still measures with the mage alone until Slice 6.
  The test written first: the craftsman's fibre clothing made from the stock's fibre on Zbocze, the one
  stone given and not given, the mage unchanged. Nothing a user sees changes.
  From the foundation step: the comments and headers of `balance/craftwork.mjs` (lines 1-111), `balance/character.mjs` (lines 4, 108-196) and the header of `tests/sim/reference-programs.mjs` still read the things of the craftsman, the candidates and the map a program is written for as for the mage alone; they are brought to D-477, D-982 and D-427 as they stand now.
- **Change:** `tests/sim/reference-programs.mjs` · `balance/program-needs.mjs` · `balance/character.mjs` ·
  `balance/craftwork.mjs` · `tests/balance/craftwork.test.mjs` · `tests/balance/measured-archetype.test.mjs` ·
  `tests/balance/fingerprint.test.mjs`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/task.md:95-101` To do, item 6 · `.runs/task-cycles/mapy-rzemieslnika/task.md:362-372` Decisions in play, D-438 · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:56-64` Craftsman, items, branches · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:65-70` Enchanted things · `foundations/decisions.md:15023-15040 D-427` · `foundations/decisions.md:15090-15111 D-477` · `foundations/decisions.md:15143-15156 D-794` · Foundation entries, rows 2, 4, 5 and 8 ·
  `foundations/invariants.md:1497-1505` instrument-game-agreement · `foundations/part_map.md:131-141` balance-tools, part map · `foundations/glossary.md:117-121` archetype, glossary · `foundations/glossary.md:187-191` practice, glossary · `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md:1-155` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:284-624` the rules after Trust boundaries, Recipes, Examples and Where in code ·
  `tests/balance/craftsman-start.test.mjs` · `src/browser/sim/data/archetypes.ts`
- **Model:** same — two characters share one set of functions, and the mage's results may not move
- **Risk:** none
- **Checks:** first the failing `npm test -- tests/balance/craftwork.test.mjs`; then
  `npm test --` with each of `tests/balance/measured-archetype.test.mjs`, `tests/balance/progression-character.test.mjs`,
  `tests/balance/gear.test.mjs`, `tests/balance/pieces.test.mjs`, `tests/balance/craftsman-start.test.mjs`,
  `tests/balance/fingerprint.test.mjs`, `tests/balance/progression.test.mjs`;
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4 · Foundation entries, rows 2, 4, 5 and 8

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 9 — Zapas z mapy mierzonej tylko innym archetypem niż mag nie wchodzi do pomiaru map maga. Wybór człowieka. — D-982, D-468
- Settlements to record, row 19 — Mapa mierzona dwiema postaciami ma najlepszy program osobno dla każdej z nich, a warunki samej mapy sprawdza postać z jej danych. — D-448, D-982
- Settlements to record, row 20 — Kamień na krzesiwo jest jedyną rzeczą, którą przyrząd daje postaci z góry. — D-982, D-468

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — 2. D-438, the last sentence of the fourth paragraph, the fifth paragraph and the changes of *Verification*, *Rationale*, *Rejected* and *Meaning (pl)* — D-438
- Foundation entries, row 4 — 4. New decision „From which maps, and by whose runs, does the balance instrument take the stock of a measured map?”, first free number, 982 on the base; it takes the new paragraph written for D-477 and the narrowed sentence about the meeting map
- Foundation entries, row 5 — 5. D-477, pointing at Foundation entries, row 4, with its *Verification* narrowed to the mage in both sentences, its *Rationale* and, in *Rejected*, that the craftsman turned down there is the one for the mage's maps — D-477
- Foundation entries, row 8 — 8. D-427, the file names beside each program the archetype it is written for, and a program counts only for that archetype — D-427

## Passages your section names, word for word


### task.md:95-101

6. Przyrząd balansu uczy się mierzyć mapę rzemieślnikiem, a dane mapy mówią, osobno od warunku, którą postacią się ją mierzy (D-136, *Verification*, *complies*). Mapy zamówień mierzy rzemieślnik, także na mapie, która taką mapę otwiera (Q4 a). Dla tego pomiaru (Q9):
   - Rzemieślnik ma wprawę tylko z tych map stojących wcześniej w danych, które zmierzono rzemieślnikiem: ze Zbocza i wcześniejszych zamówień. Na Zbocze wchodzi bez wprawy, od pierwszego pomiaru z jednym kamieniem na krzesiwo, bo żadna wcześniejsza mapa kamienia nie daje (D-438). Cykl pisze mu na Zbocze program wzorcowy, który w pierwszym pomiarze nie nazywa ubrań.
   - Najlepszy program mapy mierzonej dwiema postaciami wybiera się dla każdej osobno: na Zboczu osobno dla maga i dla rzemieślnika. Wspólny wybór wziąłby program maga z „Otul”, którego rzemieślnik nie wykona.
   - Zapas bierze ze wszystkich map przed swoją. Zapas z mapy, którą mierzy się tylko innym archetypem niż mag, nie wchodzi do pomiaru map maga (zmiana D-477). Zbocze mierzą obaj, więc jego zapas dalej do maga wchodzi.
   - Dane Zbocza nie wymieniają rzemieślnika. Przyrząd mierzy je nim dlatego, że Zbocze otwiera zamówienia, i bierze z tego wynik do porównania, wprawę i zapas dla rzemieślnika. Warunki D-438 i D-448 dla samego Zbocza sprawdza dalej mag. Tak samo jest z mapami z kroku 2.
   - Gdy rzemieślnik rozwiązuje Zbocze mniej niż 20 razy na 100, cykl idzie dalej po kolei, bez pytania: (1) daje mu na Zboczu ubrania, które sam zrobi z zapasu wcześniejszych map; (2) mierzy rzemieślnikiem całą drogę — Skraj lasu, Las, Las — głębiej i Zbocze — i daje mu z niej wprawę, a to do trzech nowych programów wzorcowych; (3) staje i pyta. Próg 20 na 100 jest wartością początkową tego cyklu, nie wymaganiem gry i nie częścią decyzji (D-438 i D-449 nie żądają udziału). Kroki 1 i 2 stoją na ostatnim zdaniu czwartego akapitu D-438 (*Decisions in play*).
   - Pozostałe tryby przyrządu: `sweep`, `trace`, `loop` i `check-map` budują na mapie postać, którą wymieniają dane mapy, także gdy mapę dokłada nakładka; bez takiego wpisu maga, jak dziś. `campaign` gra jednym magiem przez całą drogę, więc opis gracza, który wymienia mapę rzemieślnika, odrzuca od razu, zdaniem z nazwą mapy. Dzisiejsze opisy w `balance/players/` żadnej takiej mapy nie mają.

### task.md:362-372

  >
  > Work that a condition asks for counts only where the character did it on that map in that map run, so that a thing brought ready into the map run counts nothing toward it. Of the pieces of an item made there it counts those the character still has at the completion, in the backpack or in the gear, so that a piece used up, broken or thrown away counts no more; and every change or switch of the program that sets the streak to zero sets the count of these pieces to zero too, the pieces made before it staying with the character and counting nothing. The condition names what the work brings about on the map, such as pieces of an item made, and neither the action, the tool nor the archetype that brings it about.
- D-438 — May the progression require the player's absence? — realizują zadania 5, 9, 10, 12 i 13; akapity 1–3 i pierwsze zdanie czwartego już stoją, a to zadanie wpisuje ostatnie zdanie czwartego akapitu („Where it measures […]”), piąty akapit i zmianę w *Verification* („where that map and all of them are measured with characters of one archetype” i test, który definicja zapisuje jako `TODO`, a wpis w `main` pomija), dopisek w *complies* przy „Las — jar”, w *Rejected* i w *Meaning (pl)*
  > The progression never requires the player's absence: time away gives progress and additional things, and each next map can be solved with what the maps before it gave — practice, items, a better program — with no wait for an earning loop to gather more.
  >
  > The maps before a map are those that stand before it in the order of the rows of the game maps' data, whether they open it or not. The character that the balance instrument builds for a map from what those maps gave also holds the passive branches, those that open no action, that its reference program names, bought from its practice as far as the practice goes. That character wears the gear the program names, put on from the stock brought out of those maps, with no piece added that the stock lacks.
  >
  > In one measurement of the balance instrument in its mode `progression`, a map can be solved where its best reference program, played with the character built from what the maps before it gave, solves at least one of the seeds 1 to 500. A map's best reference program is the one that solves the largest share of the map runs measured among the reference programs written for that map or for a map that stands before it in the order of the rows of the game maps' data, the map a program is written for being the one the file of the reference programs names beside it, the first map in the order of the data that the program was written or needed for (D-427).
  >
  > What the maps before a map gave holds also the pieces that a character of an archetype met on one of those maps makes from what they gave, so the balance instrument measures a map with such pieces in its stock beside what those maps brought out. Where it measures a map with a character of that archetype itself, the pieces that character makes from what the maps before gave count there too, though the archetype is met on that map or on a later one; and where no map before the measured one lays stone, that character enters it with one stone for its flint.
  >

### plan.md, Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 2. D-438, the last sentence of the fourth paragraph, the fifth paragraph and the changes of *Verification*, *Rationale*, *Rejected* and *Meaning (pl)* | decision, changed | projected entry of the task, the part its code makes true | Slices 5, 6, 8 |
| 4. New decision „From which maps, and by whose runs, does the balance instrument take the stock of a measured map?”, first free number, 982 on the base; it takes the new paragraph written for D-477 and the narrowed sentence about the meeting map | decision, new | rows 9 and 19 of *Settlements to record*; the split of D-477 in *Decisions in play* | Slices 5, 6 |
| 5. D-477, pointing at Foundation entries, row 4, with its *Verification* narrowed to the mage in both sentences, its *Rationale* and, in *Rejected*, that the craftsman turned down there is the one for the mage's maps | decision, changed | rows 9 and 20 of *Settlements to record*; the reconciliation's list B | Slices 5, 6 |
| 8. D-427, the file names beside each program the archetype it is written for, and a program counts only for that archetype | decision, changed | choice 3 of the day's advisor | Slices 5, 6 |

Your report gives each check with its command and exit code, **Unread material** and **Searches not found or unclear** (`none` where nothing), your own-work check as the method gives, **Other places that state what changed**, and a line on working copies. Return the short answer the method gives: status, commits, one line of checks naming what failed or did not run, and the report path.
