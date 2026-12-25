# Handoff: executor-1

The person who asked for this cycle delegated intermediate choices to the orchestrator.

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-rzemieslnika`. Commit your work there, by path, never push.
- Your method is `.the-way/task-cycle/change/SKILL.md`; your variant in its table: "a slice, or the retry of a slice". Read it whole.
- Frozen task: `.runs/task-cycles/mapy-rzemieslnika/task.md`; plan: `.runs/task-cycles/mapy-rzemieslnika/plan.md`. Spec: none. Read of them what this handoff names.
- Start answers: no trust boundary touched, no operation that cannot be undone.
- Report path: `.runs/task-cycles/mapy-rzemieslnika/reports/executor-1-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); where the harness refuses the write, return the whole report as your answer.
- Your directory for working copies: `.runs/executor-1/`.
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

### Slice 1 — Comments say that one map run is enough, and a test tells the opener's practice from the map's own

- **Goal:** Above `forestClearcut2` and `wastelandDen2` in `src/browser/sim/data/maps.ts` the sentence that
  begins „That margin still read „yes”; it was taken as the check overturned” is gone; the fact that the
  further rung would have left Zbocze — grań 1 map run of 500 stays, and at `forestClearcut2` also that the
  margin fell from 168. No number of a map changes. In `tests/balance/progression.test.mjs` the test „a map
  whose opener stands after other maps is compared with the practice and the stock the opener was measured
  with…” runs on laid data on which the opener's practice and the map's own greater practice give different
  results, holds that as a precondition, and fails where the comparison takes the map's own practice; the
  comment „Skraj lasu opens no map” says instead that no map opens Skraj lasu. Nothing a user sees changes.
- **Change:** `src/browser/sim/data/maps.ts` · `tests/balance/progression.test.mjs`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/task.md:120-120` To do, item 12 · `.runs/task-cycles/mapy-rzemieslnika/task.md:121-121` To do, item 13 · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:56-64` Craftsman, items, branches · `foundations/decisions.md:6833-6852 D-448` · Foundation entries, row 3 · `foundations/invariants.md:1497-1505` instrument-game-agreement ·
  `foundations/part_map.md:131-141` balance-tools, part map · `foundations/part_map.md:37-53` simulation, part map · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md:1-155` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:284-624` the rules after Trust boundaries, Recipes, Examples and Where in code · `balance/progression.mjs:530-690` measureMap and withOpenerOf
- **Model:** same — the test needs data on which two practices give different results, and the reading is large
- **Risk:** none
- **Checks:** first the test with the comparison turned by hand to the map's own practice, seen failing, then
  `npm test -- tests/balance/progression.test.mjs`; `npm run typecheck`;
  `python -B .the-way/elements/common/foundation_check.py`;
  `git ls-files -z -- ':!.the-way' | xargs -0 rg -U 'margin\s+still\s+read|lasu\s+opens\s+no\s+map'` prints no match
- **Depends on:** Foundation entries, row 3

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 8 — Mapę zamówienia i mapę, która ją otwiera, porównuje się rzemieślnikiem na obu. Wybór człowieka. — D-448
- Settlements to record, row 19 — Mapa mierzona dwiema postaciami ma najlepszy program osobno dla każdej z nich, a warunki samej mapy sprawdza postać z jej danych. — D-448, D-982
- Settlements to record, row 21 — Mapa jest trudniejsza od mapy, która ją otwiera, przy dowolnej różnicy w pomiarze 500 przejść, bez progu. Wybór człowieka. — D-448

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — 3. D-448, measuring with another archetype, one best program for each archetype, and that any difference is enough — D-448

## Passages your section names, word for word


### task.md:120-120

12. Z komentarzy przy dwóch mapach w `src/browser/sim/data/maps.ts`, nad `forestClearcut2` i nad `wastelandDen2`, wychodzi zdanie, które zaczyna się od „That margin still read „yes”; it was taken as the check overturned”, bo różnica jednego przejścia wystarcza (D-448). Zostaje fakt, że drugi szczebel zbiłby przewagę mapy Zbocze — grań do 1 przejścia na 500, a przy `forestClearcut2` także to, że spadła ze 168. Obie linie map zostają tej długości co dziś. Tylko gdy cykl zmienił liczby wyrębu II (punkt 5), komentarz mówi, że te wyniki dotyczą wcześniejszych liczb mapy, a cykl poprawia też komentarz nad `forestClearcut2Bandages` w `tests/sim/reference-programs.mjs`, który nazywa wyręb i wyręb II mniej więcej równie trudnymi; programu nie zmienia.

### task.md:121-121

13. Dochodzi test, którego dziś brakuje: porównanie mapy z mapą otwierającą bierze wprawę, z którą zmierzono mapę otwierającą, a nie większą wprawę samej mapy (D-448). Test „a map whose opener stands after other maps is compared with the practice and the stock the opener was measured with…” w `tests/balance/progression.test.mjs` sprawdza dziś tylko, że wynik zmienia się bez wprawy i bez zapasu. Dostaje dane, na których obie wprawy dają różny wynik, i warunek wstępny, który to sprawdza. W tym samym pliku cykl poprawia komentarz „Skraj lasu opens no map”: to Skraju lasu nie otwiera żadna mapa.

### plan.md, Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 3. D-448, measuring with another archetype, one best program for each archetype, and that any difference is enough | decision, changed | rows 8, 19 and 21 of *Settlements to record* | Slices 1, 6, 18 |

Your report gives each check with its command and exit code, **Unread material** and **Searches not found or unclear** (`none` where nothing), your own-work check as the method gives, **Other places that state what changed**, and a line on working copies. Return the short answer the method gives: status, commits, one line of checks naming what failed or did not run, and the report path.
