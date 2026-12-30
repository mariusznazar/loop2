# Handoff — executor of slice 6

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, your slice's base c0e4905ceb4461d9e62a257c12f7abc24bf0c02a
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
- Answers at the start: trust boundary yes (the saved game files of `src/browser/sim/` and `assets/icons/**`); irreversible operation no.
- Your section of the plan is copied below from `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`; do not open the whole plan or task.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-6-report.md`. The cycle's scripts read this file, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name (the icon grids `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json` are yours to read where your Read names them).
- Where `npm` dependencies or the build are missing in the worktree, install them with `npm ci` through the heavy queue.
- Return: status, commits, a one-line check result naming what failed or did not run, report path.

## Current ranges (where they differ from the plan's, these hold)

- browser-view: `foundations/part_map.md:3-36`
- Foundation entries, row 6 -> D-1023: `foundations/decisions.md:7801-7823`
- Foundation entries, row 28 -> D-1027: `foundations/decisions.md:13914-13930`

## Your section of the plan

### Slice 6 — the screens name, count and explain the new dish

- **Goal:** Names used in every slice: the map „Las — rozstaje” is `forestCrossroads`; those fed on a map are `fed` in the data and in the map run, on that map „wędrowcy”, „Starzec” and „Dziewczynka”; the actions are „Idź — wędrowcy” `walkToWanderers` and „Nakarm” `feed`; the condition „Sytość wędrowców” is `fedSatietyBelow`; the requirement of the goal is `fedStreak` and its longest stretch `longestFedStreak`; the dish „grzyby z jagodami” is `mushroomsWithBerries`; the field of a map that names the dish whose recipe it gives is `teaches`; the layout is `forest4`. Texts of the game count the pieces of a thing by its name and its plural. The new dish is counted by portions: „1 porcja grzybów z jagodami”, „2 porcje grzybów z jagodami”, „5 porcji grzybów z jagodami”, while its name stays „grzyby z jagodami”. Since slice 5 the plural of an item may hold the word for one piece beside those for few and many, `few` and `many` being „porcje grzybów z jagodami” and „porcji grzybów z jagodami”; without it the name serves, as for every present item. One shared function gives the three words of an item, and the places that today build them of the name and the plural ask it: the pick of a target, the facts of a card of Wiedza and the facts of an item; the grep `plural` over `src/browser/view/` shows any other. No present text changes. Test written first, failing, in `tests/view/counted-name.test.mjs`: a made-up row with its own word for one piece, at 1, 2, 5, 12 and 22, and a row without it. The hand-written lists of `tests/view/thing-pick.test.mjs` hold the dish. While „grzyby z jagodami” work, a second line „grzyby {n} min” stands under nature energy, as „zupa {n} min” stands under satiety; the explanation of nature energy gives the return with the dish and its minutes in the way the soup is told under satiety; a character without nature energy sees no such line. The facts of the dish in Wiedza give both ingredients, the satiety, the minutes and that nature energy returns twice as fast. The line of a character at the camp writes „grzyby {n} min” from the note of the dish, with no change of its code. Test written first, failing, in the new file `tests/view/mushrooms-dish.test.mjs`: the line, the explanation and the facts for a mage, and no line for a craftsman. No player can know the dish before the map gives its recipe, so slice 26 walks it in the running product. Rules of this computer: at least 5 GB of memory free before a run of tests or a build, tests in 2 processes, a larger batch and `tests/quality` in the background through `python <the shared queue's script> -- <command>`, a result awaited by a loop that looks at it, never the full gate `npm test`.
- **Change:** `src/browser/view/counted-name.ts` · `src/browser/view/item-target-pick.ts` · `src/browser/view/knowledge-card-facts.ts` · `src/browser/view/knowledge-facts.ts` · `tests/view/counted-name.test.mjs` · `src/browser/view/body-row.ts` · `tests/view/mushrooms-dish.test.mjs` · `tests/view/thing-pick.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `guidelines/testing.md` · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:50-56` To do, item 11 · `tests/view/body-row-dish.test.mjs:1-60` the states of a dish · `tests/view/knowledge-facts.test.mjs:165-200` the facts of the soup · Foundation entries, rows 6 and 28
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build` · written first, failing: `node --test --test-concurrency=2 tests/view/counted-name.test.mjs tests/view/mushrooms-dish.test.mjs` · `node --test --test-concurrency=2 tests/view/knowledge-facts.test.mjs tests/view/knowledge-card-facts.test.mjs tests/view/thing-pick.test.mjs tests/view/flint-price.test.mjs tests/view/body-row-dish.test.mjs tests/view/body-row-cells.test.mjs tests/view/camp-lines.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4 · Slice 5 · Foundation entries, rows 6 and 28

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 7 — Potrawa, która przyspiesza powrót energii natury, działa w obozie tak samo jak na mapie. — D-1023

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — D-1023 — the third dish with its numbers, and that it hastens the return of nature energy at the camp as on a map — D-1023
- Foundation entries, row 28 — D-1027 — the line of the working dish under nature energy — D-1027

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

Your directory for working copies is `.runs/executor-6/`.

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
