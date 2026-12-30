# Handoff — executor of slice 15

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, your slice's base a80bc9c2a6e0fb616d23788d7c6dc7ad3ec4e87f
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
- Answers at the start: trust boundary yes (the saved game files of `src/browser/sim/` and `assets/icons/**`); irreversible operation no.
- Your section of the plan is copied below from `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`; do not open the whole plan or task.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-15-report.md`. The cycle's scripts read this file, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name (the icon grids `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json` are yours to read where your Read names them).
- Where `npm` dependencies or the build are missing in the worktree, install them with `npm ci` through the heavy queue.
- Return: status, commits, a one-line check result naming what failed or did not run, report path.

## Current ranges (where they differ from the plan's, these hold)

- browser-view: `foundations/part_map.md:3-36`
- Foundation entries, row 21 -> D-290: `foundations/decisions.md:12014-12047`
- Foundation entries, row 23 -> D-988: `foundations/decisions.md:12395-12413`

## Your section of the plan

### Slice 15 — the pick offers the feeding with its notes, and the tests of the pick hold the new parts

- **Goal:** Names used in every slice: the map „Las — rozstaje” is `forestCrossroads`; those fed on a map are `fed` in the data and in the map run, on that map „wędrowcy”, „Starzec” and „Dziewczynka”; the actions are „Idź — wędrowcy” `walkToWanderers` and „Nakarm” `feed`; the condition „Sytość wędrowców” is `fedSatietyBelow`; the requirement of the goal is `fedStreak` and its longest stretch `longestFedStreak`; the dish „grzyby z jagodami” is `mushroomsWithBerries`; the field of a map that names the dish whose recipe it gives is `teaches`; the layout is `forest4`. „Nakarm” (`feed`) takes its target from the backpack, so the pick of its target notes in a map run „{n} w plecaku” or „brak w plecaku — reguła poczeka”, as at „Zjedz”; it stands in the list `TAKE_FROM_BACKPACK` of `rule-picks.ts`. The new dish is offered as a target only once the Understanding holds it. The hand-written lists of `tests/view/rule-picks.test.mjs` and `tests/view/action-suggestion.test.mjs` hold the two actions, the condition and the dish: „Idź — wędrowcy” after „Idź — piec”, „Nakarm” after „Ugotuj w garnku”, „Sytość wędrowców” after „Sytość”; below N it opens „Żywność”, at least N it suggests nothing. Test written first, failing: the note at `feed` in `tests/view/rule-picks.test.mjs`. Slice 26 walks the pick. The hand-written lists of `tests/view/program-editor.test.mjs` hold them too: the groups of the pick, the prices and the forms of the names. A fault found in the data is reported and not repaired here. Rules of this computer: at least 5 GB of memory free before a run of tests or a build, tests in 2 processes, a larger batch and `tests/quality` in the background through `python <the shared queue's script> -- <command>`, a result awaited by a loop that looks at it, never the full gate `npm test`. `TAKE_FROM_BACKPACK` in `src/browser/view/rule-picks.ts` lacks `feed`: its targets need the note „{n} w plecaku” as the other actions that take from the backpack have.
- **Change:** `src/browser/view/rule-picks.ts` · `tests/view/rule-picks.test.mjs` · `tests/view/action-suggestion.test.mjs` · `tests/view/program-editor.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `guidelines/testing.md` · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:34-34` To do, item 3 · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:35-38` To do, item 4 · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:39-39` To do, item 5 · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:50-56` To do, item 11 · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:58-64` To do, item 13 · `tests/view/program-editor.test.mjs:845-900` every program the editor builds · `tests/view/program-editor.test.mjs:1160-1330` the groups of the pick · `tests/view/program-editor.test.mjs:2100-2195` names and prices · Foundation entries, rows 21 and 23
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build` · written first, failing: `node --test --test-concurrency=2 tests/view/rule-picks.test.mjs` · `node --test --test-concurrency=2 tests/view/action-suggestion.test.mjs tests/view/furnace-pick.test.mjs tests/view/program-editor.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5 · Slice 8 · Slice 9 · Foundation entries, rows 21 and 23

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 21 — D-290 — the groups of the two actions and of the condition — D-290
- Foundation entries, row 23 — D-988 — what „Sytość wędrowców” suggests in each direction — D-988

## Passages of the task

### docs/task-cycles/pierwsza-mapa-kucharza/task.md:34-34 (To do, item 3)

3. **„Idź — wędrowcy”** w grupie „Ruch”, zaraz po „Idź — piec”. Prowadzi na ich pole od pierwszej minuty, także przez pola nieodsłonięte, i rządzi się tymi samymi zasadami co „Idź — piec”; w oknie końca liczy się do „W drodze”. Gdy się nie da, reguła mówi „nie ma tu wędrowców” albo „już przy wędrowcach”.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:35-38 (To do, item 4)

4. **„Nakarm — {jedzenie}”** w grupie „Żywność”, po „Ugotuj w garnku”, a gdy jest już „Opraw” z zadania 6, zaraz po nim. Celem jest każda rzecz, którą da się zjeść, także potrawa. Trwa 5 minut i podaje jedną porcję z plecaka temu, kto ma w chwili podania najniższą sytość, a przy równej pierwszemu w kolejności z danych.
   - Działa tylko na polu wędrowców i z porcją w plecaku; gdy brakuje obu, reguła podaje najpierw brak wędrowców na polu. Porcja schodzi na końcu, a napaść przerywa karmienie bez jej straty.
   - Porcja daje wędrowcowi sytość z danych gry, najwyżej do 100, bez premii z gałęzi postaci. Potrawa działa na niego jak na postać: ostatnio zjedzona zastępuje poprzednią, a zupa spowalnia mu głód. Wywar i grzyby z jagodami dają mu samą sytość, ale też zastępują zupę, a ich minuty widać przy wędrowcu.
   - Karmić może każda postać. Każda podana porcja rozwija „Jedzenie”, o 1. Mapę rozwiązuje więc każda postać, a karta wysyłania nikogo nie odsyła do kucharza.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:39-39 (To do, item 5)

5. **Warunek „Sytość wędrowców”** w grupie „Ciało”, zaraz po „Sytość”: poniżej albo co najmniej N, od 0 do 100, na początku 50. Czyta najniższą sytość wśród wędrowców, a na mapie bez wędrowców nie zachodzi w żadnym kierunku. W nowej regule „poniżej” otwiera grupę „Żywność”, a „co najmniej” nic nie podpowiada.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:50-56 (To do, item 11)

11. **Nowa potrawa: grzyby z jagodami.** Gotuje ją kucharz z 2 grzybów i 1 jagody. Przez 180 minut gry energia natury wraca dwa razy szybciej, czyli o 1 zamiast 0,5 na minutę, na dotychczasowych warunkach: poza walką i od 60 sytości. Postaci bez energii natury daje samą sytość.
    - Daje 45 sytości, a jedzenie trwa 5 minut. W obozie działa tak samo jak na mapie: energia maga wraca dwa razy szybciej, od 60 sytości.
    - W tekstach gry liczy się porcje: „1 porcja grzybów z jagodami”, „2 porcje grzybów z jagodami”, „5 porcji grzybów z jagodami”.
    - U postaci bez energii natury też zastępuje działającą potrawę, a jej minuty czyta „Działanie potrawy”.
    - Pod energią natury stoi drugi wiersz „grzyby {n} min”, tak jak „zupa {n} min” pod sytością.
    - Do poznania przepisu nikt jej nie ugotuje i nie stoi w wyborze programu jako znana. Potem gotuje się ją, zabiera i je jak dwie pierwsze, na mapie i w obozie, także „dużym garnkiem”.
    - Pierwszy kawałek cyklu, bez zmiany gry: składniki potrawy stają się listą, na razie z jednym składnikiem. Dopiero potem dochodzi nowa potrawa z dwóch.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:58-64 (To do, item 13)

13. **Ikony i ruch.** Własne rysunki w pikselach według zasad ikon w skillu `loop2-scene-art`, które wprowadza `a note of the author's backlog`, nie z game-icons.net. Gotowe siatki 16 × 16 z kolorami są w `ikony_mapa_kucharza_rysunki.json` obok tego opisu:
    - „Nakarm”: jedząca twarz, na brązowym polu „Ogień i jedzenie”;
    - „Idź — wędrowcy”: postać w zamieci ze strzałką, na zielonym polu „Ruch i zbieranie”;
    - wędrowcy na mapie: ta sama postać w zamieci, bez pola;
    - potrawa: cały grzyb i dwie jagody.
    - Warunek „Sytość wędrowców” nie ma ikony, jak inne warunki.
    - Przy karmieniu postać staje przy wędrowcach, zwrócona do nich, i podaje porcję; ruch może być jednym z istniejących.

## Working copies

Your directory for working copies is `.runs/executor-15/`.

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
