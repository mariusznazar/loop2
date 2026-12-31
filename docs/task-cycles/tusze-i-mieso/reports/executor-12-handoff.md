# Handoff — executor of Slice 12

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your stage: make Slice 12 of the plan, commit it on the task branch and return before review.

- Worktree (work from its root): the worktree of the task — branch task/tusze-i-mieso. Your slice's base is `git rev-parse HEAD` as you find it.
- Method: `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- Frozen task: `docs/task-cycles/tusze-i-mieso/task.md` (read the passages copied below; more only where the slice needs it). Plan: `docs/task-cycles/tusze-i-mieso/plan.md`. No spec.
- Report: `docs/task-cycles/tusze-i-mieso/reports/executor-12-report.md`. The report file is the input of the cycle's scripts; writing it is wanted.
- Your directory for working copies: `.runs/executor-12/`. `cycle.md`, other handoffs and reports of the record directory are not yours to read unless named here. `.runs/proof/`, `.runs/orchestrator/` are not yours.
- Entries of the foundation are written already (commit 14227a1ff); find an entry by its number.
- Commit by path, never `git add -A`; commit messages in English in the style of the repository's log. Do not push.
- Where a test of your slice now holds a sentence that the *Verification* of an entry gives as unchecked, give the test its `decision:` line and take that part out of the field, by `.the-way/elements/decisions/template.md`; commit it with your slice and name the file in your report.

## How checks run on this machine (binding)

Before any test run or build check that at least 5 GB of memory is free. Tests in 2 processes. Wait for a result with a loop, never a fixed long sleep. `tests/quality`, `npm ci` and larger batches of tests always in the background through the shared queue: `python <the shared queue script of the main checkout> -- <command>`. A trial break of code runs only with the test meant to catch it. No full gate. One headless browser at a time, only with at least 6 GB free, and closed at the end.

## Your section of the plan, word for word

### Slice 12 — „Opraw” works on a map

- **Goal:** The data and the simulation have the action „Opraw — {tusza}”, of the kind `dress`, in the group „Żywność” after „Ugotuj w garnku” and before „Nakarm”, 20 minutes, with the icon `cleaver.svg` of Slice 6 on the plate `fire`. Its targets are the things whose data hold the property `dressing`, which Slice 9 gave the two carcasses with the number of pieces of meat, 3 and 5. The cook alone does it: any other character gets „robi to kucharz”, as with cooking. It asks for no fire and no tool; without the carcass it answers „brakuje 1 × tusza wilka”, in the words of the thing. At the end the carcass goes and the meat comes, which always fits in the places the carcass leaves; an attack breaks it off with nothing lost. The meeting of the cook reveals it, and while the player knows no carcass it stands greyed with „nie znasz jeszcze celu”. Its description says that a carcass comes only by „Wynieś”. The rules of the action stand in a file of their own, `src/browser/sim/dressing.ts`, and each place that the list of `guidelines/coding-simulation-module.md` names for a map calls it; `addsToBackpack` gets a value of its own, `dresses`, since a making names its product and a dressing its material, and one helper gives the thing and number an action makes. The new test shows the third of the *Acceptance criteria*: a cook with 1 carcass on „Wynieś” who dresses at once takes the carcass of the next wolf too. With it `tests/view/icons.test.mjs`, which Slice 6 left failing, passes. This slice leaves failing until Slice 13: `tests/sim/item-sources.test.mjs`, `tests/sim/carried-fields.test.mjs`, `tests/sim/saved-game.test.mjs` and `tests/view/doing-movements.test.mjs`; until Slice 14 `tests/sim/data.test.mjs`, `tests/sim/rule-pick-data.test.mjs`, `tests/sim/program-closed-lists.test.mjs` and `tests/sim/former-names.test.mjs`; until Slice 15 `tests/view/scene-picture.test.mjs`; until Slice 17 `tests/view/rule-picks.test.mjs` and `tests/view/program-editor.test.mjs`. The walk is left to Slice 18, since the movement, the chronicle and the marks come first: To do, 3.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/action-nouns.ts` · `src/browser/sim/dressing.ts` · `src/browser/sim/action-price.ts` · `src/browser/sim/program.ts` · `src/browser/sim/program-check.ts` · `src/browser/sim/landing.ts` · `src/browser/sim/revealing-events.ts` · `tests/sim/dressing.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `src/browser/sim/cooking.ts` · `src/browser/sim/action-targets.ts` · `docs/task-cycles/tusze-i-mieso/task.md:37-42` To do, 3 · `docs/task-cycles/tusze-i-mieso/task.md:67-72` Acceptance criteria · `foundations/decisions.md:1027-1038` D-1040 · `foundations/decisions.md:1040-1053` D-1070 · `foundations/decisions.md:9404-9436` D-120 · `foundations/decisions.md:10171-10196` D-126 · `foundations/decisions.md:12644-12680` D-290 · `foundations/decisions.md:12590-12642` D-289 · `foundations/decisions.md:9884-9901` D-1017 · `foundations/decisions.md:8639-8652` D-193 · `foundations/invariants.md:1628-1636` new-mechanic-entries · `foundations/invariants.md:248-262` program-rule-pick · `foundations/invariants.md:374-383` program-closed-lists · `foundations/invariants.md:385-394` walk-feasibility · `foundations/invariants.md:1618-1626` simulation-import-cycles · `foundations/invariants.md:1498-1506` function-and-file-size · Foundation entries, rows 2 and 4
- **Model:** same — a new action crosses the whole simulation and its words
- **Risk:** trust boundary — `src/browser/sim/program-check.ts`
- **Checks:** written first, failing: `tests/sim/dressing.test.mjs`; before each build or test at least 5 GB of memory free; `npm test -- tests/sim/dressing.test.mjs`; `npm test -- tests/sim/cooking-start.test.mjs`; `npm test -- tests/sim/cooking-run.test.mjs`; `npm test -- tests/sim/program.test.mjs`; `npm test -- tests/sim/action-targets.test.mjs`; `npm test -- tests/view/icons.test.mjs`; `npm test -- tests/invariants/test_new_mechanic_entries.py`; `npm test -- tests/sim/import-cycles.test.mjs`; `python <the shared queue script of the main checkout> -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 6, 10 and 11 · Foundation entries, rows 2 and 4

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Mięso jest na razie jedno, z wilka i z niedźwiedzia takie samo, a z niedźwiedzia jest go więcej. — D-1311
- Settlements to record, row 10 — Oprawianie nie wymaga noża ani ognia, a napaść przerywa je bez straty tuszy. — D-1313

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — 2. New: one kind of meat from every animal, more of it from the bear — D-1311
- Foundation entries, row 4 — 4. New: dressing asks for no knife and no fire, and an attack breaks it off without the loss of the carcass — D-1313

## Rows of the plan's *Foundation entries* that your section names

| 2. New: one kind of meat from every animal, more of it from the bear | decision | Settlements to record, row 2 | Slices 9, 12 | entry: D-1311
| 4. New: dressing asks for no knife and no fire, and an attack breaks it off without the loss of the carcass | decision | Settlements to record, row 10 | Slices 12, 14 | entry: D-1313

## Passages of the task that your *Read* names

### task.md:37-42 To do, 3

3. **Oprawianie.** Nowa czynność „Opraw — {tusza}” w grupie „Żywność”, zaraz po „Ugotuj w garnku”, a przed „Nakarm”, trwa 20 minut. Umie ją tylko kucharz; u innych stoi wyszarzona z powodem „robi to kucharz”.
   - Nie wymaga ognia ani narzędzia. Bez tuszy w plecaku powód brzmi „brakuje 1 × tusza wilka”.
   - Opis czynności mówi, że tuszę trzeba najpierw wpisać na listę „Wynieś”.
   - W ręcznym przejściu, gdy program ma regułę „Opraw”, a tej tuszy nie ma ani na liście „Wynieś”, ani na „Zabierz”, reguła dostaje istniejący znak reguły, która nie ruszy. Objaśnienie mówi, że tuszę trzeba wpisać na listę „Wynieś” i że zadziała to od następnego przejścia. Znak patrzy na listę w programie, więc po dopisaniu tuszy znika od razu.
   - Tusza znika na końcu, razem z pojawieniem się mięsa. Napaść przerywa oprawianie bez straty tuszy, a następne trwa znów pełny czas.
   - Tusza wilka daje 3 sztuki mięsa, a niedźwiedzia 5, więc bez gałęzi drzewa mięso zawsze mieści się w miejscu po tuszy.
### task.md:67-72 Acceptance criteria

### Acceptance criteria

- Przejście na mapie i pomiar programu wzorcowego bez tuszy na liście „Wynieś” dają z tego samego ziarna ten sam wynik co przed zmianą.
- Ocena programu z tuszą na liście „Wynieś” i regułą „Opraw” daje z danego ziarna ten sam przebieg co przejście tego programu z tego ziarna.
- Kucharz z jedną tuszą na liście „Wynieś”, który oprawia każdą na miejscu, w jednym przejściu zabiera tuszę także z następnego pokonanego wilka.
- Głodna postać w obozie, która ma w skrzynce tylko surowe mięso, regułę suszenia i palące się ognisko, suszy mięso i potem je zjada.

## Copied word for word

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
