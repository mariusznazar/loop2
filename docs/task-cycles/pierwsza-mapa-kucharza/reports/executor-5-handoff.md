# Handoff — executor of slice 5

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, your slice's base b180899eb347fc76e734765c3774f8049bf3cb04
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
- Answers at the start: trust boundary yes (the saved game files of `src/browser/sim/` and `assets/icons/**`); irreversible operation no.
- Your section of the plan is copied below from `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`; do not open the whole plan or task.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-5-report.md`. The cycle's scripts read this file, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name (the icon grids `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json` are yours to read where your Read names them).
- Where `npm` dependencies or the build are missing in the worktree, install them with `npm ci` through the heavy queue.
- Return: status, commits, a one-line check result naming what failed or did not run, report path.

## Current ranges (where they differ from the plan's, these hold)

- simulation: `foundations/part_map.md:37-56`
- D-1025: `foundations/decisions.md:7839-7851`
- icon-file-content: `foundations/invariants.md:318-329`
- new-mechanic-entries: `foundations/invariants.md:1617-1626`
- Foundation entries, row 6 -> D-1023: `foundations/decisions.md:7801-7823`
- Foundation entries, row 14 -> D-118: `foundations/decisions.md:9173-9207`
- Foundation entries, row 26 -> D-377: `foundations/decisions.md:8690-8706`
- Foundation entries, row 27 -> D-1007: `foundations/decisions.md:11441-11459`

## Your section of the plan

### Slice 5 — the dish „grzyby z jagodami” and the doubled return of nature energy

- **Goal:** Names used in every slice: the map „Las — rozstaje” is `forestCrossroads`; those fed on a map are `fed` in the data and in the map run, on that map „wędrowcy”, „Starzec” and „Dziewczynka”; the actions are „Idź — wędrowcy” `walkToWanderers` and „Nakarm” `feed`; the condition „Sytość wędrowców” is `fedSatietyBelow`; the requirement of the goal is `fedStreak` and its longest stretch `longestFedStreak`; the dish „grzyby z jagodami” is `mushroomsWithBerries`; the field of a map that names the dish whose recipe it gives is `teaches`; the layout is `forest4`. The dish `mushroomsWithBerries`, „grzyby z jagodami”, stands in the data after the two present ones: cooked of 2 `mushroom` and 1 `berry`, 45 satiety, 5 minutes of eating, note „grzyby”, the counting words „porcja grzybów z jagodami”, „porcje …”, „porcji …” and the accusative „grzyby z jagodami”. It works 180 game minutes, in which nature energy returns by 1 in place of 0,5 a minute, a doubling written in the data as a percent, under the present conditions: outside a fight and from 60 satiety on; at the camp just as on a map. It slows no need. This is a second kind of effect beside the slowing, and a dish holds one of the two. A character without nature energy gets the satiety alone, yet the dish replaces the working one and its minutes are read by „Działanie potrawy” (`dishBelow`). The large pot cooks it as it does the first two. The plural of an item in the data may hold a word for one piece, „porcja grzybów z jagodami” here, which defaults to the name and which the screens read from slice 6 on. It is revealed by a new kind of event, the recipe that a map gives: no minute of a map run and no work at the camp yields it, so until slice 11 nobody can know it, cook it or pick it; the rule that what the Understanding lacks may not be cooked is the present one. The icon `assets/icons/mushrooms-with-berries.svg` is drawn from the grid 99 of `ikony_mapa_kucharza_rysunki.json` by the way of the skill `loop2-scene-art`, on no plate, colours as in the file. Test written first, failing, in `tests/sim/mushrooms-with-berries.test.mjs`: the numbers; the energy of a mage over minutes on a map and at the camp, with and without the dish, below 60 satiety and in a fight; a craftsman whose working dish it replaces; the reading of the condition; the price of the pot for two ingredients and the reason for the second one missing; and that no minute reveals it. The kind of event of the first minute on a map with those fed, which slices 8 and 9 use, is added to `revelations.ts` here too, and `tests/sim/dishes-data.test.mjs` holds the third dish. The tests of the current document, listed at the head of the plan, stay failing until slice 24, and the current document is not touched here, since the merge of main rebuilds it. Tests left failing: `tests/sim/data.test.mjs`, `tests/sim/former-names.test.mjs`, `tests/sim/content-identifiers.test.mjs` until slice 10; `tests/view/thing-pick.test.mjs` until slice 6; `tests/view/program-editor.test.mjs`, `tests/view/action-suggestion.test.mjs` until slice 15; `tests/view/icons.test.mjs` until slice 16. Rules of this computer: at least 5 GB of memory free before a run of tests or a build, tests in 2 processes, a larger batch and `tests/quality` in the background through `python <the shared queue's script> -- <command>`, a result awaited by a loop that looks at it, never the full gate `npm test`. The comment at the head of `src/browser/sim/data/item-rows-dishes.ts` that speaks of „the two dishes” is corrected for the third. Its tests also hold, on a map, the taking of both ingredients of the new dish from the backpack, since slice 3 could test a list of two entries at the camp alone.
- **Change:** `src/browser/sim/data/items.ts` · `src/browser/sim/data/item-rows-dishes.ts` · `src/browser/sim/data/revelations.ts` · `src/browser/sim/cooking.ts` · `src/browser/sim/body.ts` · `src/browser/sim/run.ts` · `src/browser/sim/camp-minutes.ts` · `assets/icons/mushrooms-with-berries.svg` · `tests/sim/mushrooms-with-berries.test.mjs` · `tests/sim/dishes-data.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-55` simulation · `guidelines/coding-content-data.md` · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:50-56` To do, item 11 · `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json` · `tests/sim/dish-effect.test.mjs` · `foundations/decisions.md:7804-7815` D-1025 · `.claude/skills/loop2-scene-art/SKILL.md:686-723` Icons · `foundations/invariants.md:318-328` icon-file-content · `foundations/invariants.md:1617-1625` new-mechanic-entries · Foundation entries, rows 6, 14, 26 and 27
- **Model:** same — a new kind of effect on a map and at the camp
- **Risk:** trust boundary — `assets/icons/**`
- **Checks:** `npm run build` · written first, failing: `node --test --test-concurrency=2 tests/sim/mushrooms-with-berries.test.mjs` · `node --test --test-concurrency=2 tests/sim/dish-effect.test.mjs tests/sim/cooking-run.test.mjs tests/sim/camp-energy.test.mjs tests/sim/camp-cooking.test.mjs tests/sim/completed-understanding.test.mjs tests/sim/discovery.test.mjs tests/sim/dishes-data.test.mjs` · `python -B -m unittest tests.invariants.test_icon_file_content` · `python -B -m unittest tests.invariants.test_new_mechanic_entries` · `python -B -m unittest tests.quality.test_function_and_file_size` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3 · Slice 4 · Foundation entries, rows 6, 14, 26 and 27

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 7 — Potrawa, która przyspiesza powrót energii natury, działa w obozie tak samo jak na mapie. — D-1023

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — D-1023 — the third dish with its numbers, and that it hastens the return of nature energy at the camp as on a map — D-1023
- Foundation entries, row 14 — D-118 — the giving of a recipe by a map among what reveals — D-118
- Foundation entries, row 26 — D-377 — the new dish doubles the return of nature energy on a map — D-377
- Foundation entries, row 27 — D-1007 — the same at the camp — D-1007

## Passages of the task

### docs/task-cycles/pierwsza-mapa-kucharza/task.md:50-56 (To do, item 11)

11. **Nowa potrawa: grzyby z jagodami.** Gotuje ją kucharz z 2 grzybów i 1 jagody. Przez 180 minut gry energia natury wraca dwa razy szybciej, czyli o 1 zamiast 0,5 na minutę, na dotychczasowych warunkach: poza walką i od 60 sytości. Postaci bez energii natury daje samą sytość.
    - Daje 45 sytości, a jedzenie trwa 5 minut. W obozie działa tak samo jak na mapie: energia maga wraca dwa razy szybciej, od 60 sytości.
    - W tekstach gry liczy się porcje: „1 porcja grzybów z jagodami”, „2 porcje grzybów z jagodami”, „5 porcji grzybów z jagodami”.
    - U postaci bez energii natury też zastępuje działającą potrawę, a jej minuty czyta „Działanie potrawy”.
    - Pod energią natury stoi drugi wiersz „grzyby {n} min”, tak jak „zupa {n} min” pod sytością.
    - Do poznania przepisu nikt jej nie ugotuje i nie stoi w wyborze programu jako znana. Potem gotuje się ją, zabiera i je jak dwie pierwsze, na mapie i w obozie, także „dużym garnkiem”.
    - Pierwszy kawałek cyklu, bez zmiany gry: składniki potrawy stają się listą, na razie z jednym składnikiem. Dopiero potem dochodzi nowa potrawa z dwóch.

## Working copies

Your directory for working copies is `.runs/executor-5/`.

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
