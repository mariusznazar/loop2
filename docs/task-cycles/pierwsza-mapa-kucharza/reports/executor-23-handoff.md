# Handoff — executor of slice 23

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, your slice's base 8a017ecb62a68a3a6825dad0bd86fbe49357d981
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
- Answers at the start: trust boundary yes (the saved game files of `src/browser/sim/` and `assets/icons/**`); irreversible operation no.
- Your section of the plan is copied below from `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`; do not open the whole plan or task.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-23-report.md`. The cycle's scripts read this file, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name (the icon grids `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json` are yours to read where your Read names them).
- Where `npm` dependencies or the build are missing in the worktree, install them with `npm ci` through the heavy queue.
- Return: status, commits, a one-line check result naming what failed or did not run, report path.

## Current ranges (where they differ from the plan's, these hold)

- browser-view: `foundations/part_map.md:3-36`
- Foundation entries, row 21 -> D-290: `foundations/decisions.md:12014-12047`
- Foundation entries, row 30 -> D-466: `foundations/decisions.md:6885-6905`

## Your section of the plan

### Slice 23 — the other tests of the screens hold the map, its pictures and the pick

- **Goal:** Names used in every slice: the map „Las — rozstaje” is `forestCrossroads`; those fed on a map are `fed` in the data and in the map run, on that map „wędrowcy”, „Starzec” and „Dziewczynka”; the actions are „Idź — wędrowcy” `walkToWanderers` and „Nakarm” `feed`; the condition „Sytość wędrowców” is `fedSatietyBelow`; the requirement of the goal is `fedStreak` and its longest stretch `longestFedStreak`; the dish „grzyby z jagodami” is `mushroomsWithBerries`; the field of a map that names the dish whose recipe it gives is `teaches`; the layout is `forest4`. The remaining tests of the screens that write out the maps hold „Las — rozstaje” (`forestCrossroads`): the lines of a strip, what a completion of „Las — głębiej” opens in the end window, who has been on a map, the backgrounds of the forest and the wanderers, fed and hungry with their log, on the page of drawings, and the contrast of the frost over the new layout. The groups of the pick that `tests/view/rule-pick-view.test.mjs` writes out hold „Idź — wędrowcy” after „Idź — piec”, „Nakarm” after „Ugotuj w garnku” with its price, and „Sytość wędrowców” after „Sytość”. Rules of this computer: at least 5 GB of memory free before a run of tests or a build, tests in 2 processes, a larger batch and `tests/quality` in the background through `python <the shared queue's script> -- <command>`, a result awaited by a loop that looks at it, never the full gate `npm test`. `tests/view/breastplate-words.test.mjs` expects the fall of temperature as „0,0216” and „0,01944”; since slice 2 the screen writes two significant digits (D-1096): correct its expected words. The list of picture-reading tests in `guidelines/testing.md` does not name `tests/view/fed-pictures.test.mjs` (added by slice 16): add it. `.claude/skills/loop2-scene-art/SKILL.md` near lines 301-302 and its copy under `.agents/` list the walks of the scene without „Idź — wędrowcy”: add it in both. `tests/view/maps-screen.test.mjs` near line 89 states the old count of the Las maps too: correct it and run it.
- **Change:** `tests/view/strip-lines.test.mjs` · `tests/view/end-window-lines.test.mjs` · `tests/view/maps-who.test.mjs` · `tests/view/drawings-list.test.mjs` · `tests/view/scene-frost-contrast.test.mjs` · `tests/view/rule-pick-view.test.mjs`
- **Read:** `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/testing.md` · `foundations/part_map.md:3-35` browser-view · `guidelines/styleguide-browser-view.md` · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:27-29` To do, item 1 · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:34-34` To do, item 3 · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:35-38` To do, item 4 · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:39-39` To do, item 5 · `tests/view/rule-pick-view.test.mjs:250-600` the groups and their cells · Foundation entries, rows 21 and 30
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build` · `node --test --test-concurrency=2 tests/view/strip-lines.test.mjs tests/view/end-window-lines.test.mjs tests/view/maps-who.test.mjs tests/view/drawings-list.test.mjs tests/view/scene-frost-contrast.test.mjs tests/view/maps-record.test.mjs tests/view/tutorial-maps-catalogue.test.mjs tests/view/scene-look.test.mjs tests/view/rule-pick-view.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 15 · Slice 17 · Slice 19 · Foundation entries, rows 21 and 30

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 21 — D-290 — the groups of the two actions and of the condition — D-290
- Foundation entries, row 30 — D-466 — the place of „Las — rozstaje” in the sentence that lists the maps of Las — D-466

## Passages of the task

### docs/task-cycles/pierwsza-mapa-kucharza/task.md:27-29 (To do, item 1)

1. **Mapa „Las — rozstaje”.** Region „Las”, rodzaj miejsca „las” (`forest`), własny układ krajobrazu, 5 na 5 pól, −5 °C, 5 minut na przejście na sąsiednie pole, wejście losowane, bez napaści. Otwiera ją „Las — głębiej”, a ona sama niczego nie otwiera. Szczebli nie dostaje.
   - Zasoby: jagody (gęstość 0,7, po 8 na polu, odnowienie 40 minut), patyki (0,5, 8, 40), mech (0,4, 6, 60).
   - Popołudnie, lekki śnieg; żadna mapa rodzaju „las” nie ma dziś tej pary.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:34-34 (To do, item 3)

3. **„Idź — wędrowcy”** w grupie „Ruch”, zaraz po „Idź — piec”. Prowadzi na ich pole od pierwszej minuty, także przez pola nieodsłonięte, i rządzi się tymi samymi zasadami co „Idź — piec”; w oknie końca liczy się do „W drodze”. Gdy się nie da, reguła mówi „nie ma tu wędrowców” albo „już przy wędrowcach”.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:35-38 (To do, item 4)

4. **„Nakarm — {jedzenie}”** w grupie „Żywność”, po „Ugotuj w garnku”, a gdy jest już „Opraw” z zadania 6, zaraz po nim. Celem jest każda rzecz, którą da się zjeść, także potrawa. Trwa 5 minut i podaje jedną porcję z plecaka temu, kto ma w chwili podania najniższą sytość, a przy równej pierwszemu w kolejności z danych.
   - Działa tylko na polu wędrowców i z porcją w plecaku; gdy brakuje obu, reguła podaje najpierw brak wędrowców na polu. Porcja schodzi na końcu, a napaść przerywa karmienie bez jej straty.
   - Porcja daje wędrowcowi sytość z danych gry, najwyżej do 100, bez premii z gałęzi postaci. Potrawa działa na niego jak na postać: ostatnio zjedzona zastępuje poprzednią, a zupa spowalnia mu głód. Wywar i grzyby z jagodami dają mu samą sytość, ale też zastępują zupę, a ich minuty widać przy wędrowcu.
   - Karmić może każda postać. Każda podana porcja rozwija „Jedzenie”, o 1. Mapę rozwiązuje więc każda postać, a karta wysyłania nikogo nie odsyła do kucharza.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:39-39 (To do, item 5)

5. **Warunek „Sytość wędrowców”** w grupie „Ciało”, zaraz po „Sytość”: poniżej albo co najmniej N, od 0 do 100, na początku 50. Czyta najniższą sytość wśród wędrowców, a na mapie bez wędrowców nie zachodzi w żadnym kierunku. W nowej regule „poniżej” otwiera grupę „Żywność”, a „co najmniej” nic nie podpowiada.

## Working copies

Your directory for working copies is `.runs/executor-23/`.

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

## Rules of this computer and this task (from the human)

- Before every run of tests or of a build, check that at least 5 GB of memory is free. Run tests in 2 processes. Wait for a result in a loop that looks at it, never with a fixed sleep.
- `tests/quality`, `npm ci` and every larger batch of tests run in the background through the shared queue: `python <the shared queue's script> -- <command>`. This holds for your own subagents too.
- Break code on trial (to see a test fail) only while running the test that is to catch it, not a whole batch.
- Never run the full gate (`npm test`) on this computer; CI on the request is the gate.
- One browser at a time, headless, and only with at least 6 GB of memory free.
- New decisions of this task are numbered from D-1090.
- Do not use bare `git stash`. Commit by explicit paths, never `git add -A` or `git add .`. Commit messages are in English, in the form of the existing ones.
- Scripts that rewrite a file keep its line endings.
- Every file you read or edit lies under the worktree . Never edit anything under <main checkout>/src, /tests or /foundations: that is the main checkout.
- A Python test of tests/invariants run by itself needs `PYTHONPATH=tests/invariants` before the command.
- Do not run all of `tests/sim/*` or of `tests/view/*` locally: run only the test files your work changes and those the plan names in its Checks. The whole suite is counted on GitHub.
- That limit holds also when a search finds many test files naming what you changed: run the ones that test the changed behaviour, a dozen or so, not every file that mentions a word.
- main is merged into this branch (commit b242e9e3f): the plan was written before it, so line numbers and some facts have moved. The lantern is a tool of 20 uses with no minutes of burning and `burning-pieces.ts` is gone; `revealedBy` of an item may be a list; the saved game is at version 42; find code by identifier.
- Your report and every file of the record go under the worktree: docs/task-cycles/pierwsza-mapa-kucharza/ — never <main checkout>/.runs/.
