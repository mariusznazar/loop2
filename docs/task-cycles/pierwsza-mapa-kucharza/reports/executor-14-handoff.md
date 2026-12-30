# Handoff — executor of slice 14

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, your slice's base 735e846becd66a0c7194b649bc6ebc4272a2049b
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
- Answers at the start: trust boundary yes (the saved game files of `src/browser/sim/` and `assets/icons/**`); irreversible operation no.
- Your section of the plan is copied below from `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`; do not open the whole plan or task.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-14-report.md`. The cycle's scripts read this file, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name (the icon grids `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json` are yours to read where your Read names them).
- Where `npm` dependencies or the build are missing in the worktree, install them with `npm ci` through the heavy queue.
- Return: status, commits, a one-line check result naming what failed or did not run, report path.

## Current ranges (where they differ from the plan's, these hold)

- browser-view: `foundations/part_map.md:3-36`
- D-993: `foundations/decisions.md:6921-6935`
- icon-file-content: `foundations/invariants.md:318-329`
- D-1060: `foundations/decisions.md:6203-6219`
- Foundation entries, row 1 -> D-1090: `foundations/decisions.md:6971-6987`
- Foundation entries, row 33 -> D-19: `foundations/decisions.md:13018-13059`

## Your section of the plan

### Slice 14 — the drawing of the map and the list of tiles show those fed, and the icons of the two actions

- **Goal:** Names used in every slice: the map „Las — rozstaje” is `forestCrossroads`; those fed on a map are `fed` in the data and in the map run, on that map „wędrowcy”, „Starzec” and „Dziewczynka”; the actions are „Idź — wędrowcy” `walkToWanderers` and „Nakarm” `feed`; the condition „Sytość wędrowców” is `fedSatietyBelow`; the requirement of the goal is `fedStreak` and its longest stretch `longestFedStreak`; the dish „grzyby z jagodami” is `mushroomsWithBerries`; the field of a map that names the dish whose recipe it gives is `teaches`; the layout is `forest4`. This slice also draws the two icons that the rows of slices 8 and 9 name, on their plates: `assets/icons/walk-to-wanderers.svg` from the grid 97 and `assets/icons/feed.svg` from the grid 96 of `ikony_mapa_kucharza_rysunki.json`. On the drawing of the game map the tile of the fed carries the icon `assets/icons/wanderers.svg`, drawn from the grid 98 of `ikony_mapa_kucharza_rysunki.json` without a plate, from the entry on, while the tile itself stays unrevealed until it is explored as any other, and what lies on it is not shown before. Where a resource, a campfire and those fed share a tile, each has its place as with the furnace. The list of tiles reads „wędrowcy” at that tile. Another task, not yet in `main`, adds a large drawing of the same map in a window and touches the same files: the change is kept to the data of `terrain-picture.ts` and to small additions in the two drawing files, so that a drawing of any size takes it from there. Test written first, failing, in the new file `tests/view/fed-terrain.test.mjs`. Slice 26 walks it. Rules of this computer: at least 5 GB of memory free before a run of tests or a build, tests in 2 processes, a larger batch and `tests/quality` in the background through `python <the shared queue's script> -- <command>`, a result awaited by a loop that looks at it, never the full gate `npm test`.
- **Change:** `src/browser/view/terrain-picture.ts` · `src/browser/view/terrain-drawing.tsx` · `src/browser/view/tile-list.ts` · `src/browser/view/tile-table.tsx` · `src/browser/sim/data/fed-people.ts` · `assets/icons/wanderers.svg` · `tests/view/fed-terrain.test.mjs` · `assets/icons/feed.svg` · `assets/icons/walk-to-wanderers.svg`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:30-33` To do, item 2 · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:58-64` To do, item 13 · `tests/view/furnace-terrain.test.mjs` · `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json` · `foundations/decisions.md:6903-6916` D-993 · `.claude/skills/loop2-scene-art/SKILL.md:686-723` Icons · `foundations/invariants.md:318-328` icon-file-content · `foundations/decisions.md:6199-6214` D-1060 · Foundation entries, rows 1 and 33
- **Model:** cheaper
- **Risk:** trust boundary — `assets/icons/**`
- **Checks:** `npm run build` · written first, failing: `node --test --test-concurrency=2 tests/view/fed-terrain.test.mjs` · `node --test --test-concurrency=2 tests/view/terrain-picture.test.mjs tests/view/terrain-drawing-numbers.test.mjs tests/view/tile-list.test.mjs tests/view/furnace-terrain.test.mjs` · `python -B -m unittest tests.invariants.test_icon_file_content` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 7 · Foundation entries, rows 1 and 33

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 3 — Karmieni stoją na jednym stałym polu mapy, widocznym od wejścia, i karmi się ich na tym polu. — D-1090

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — new, D-1090: those fed on a map stand on one fixed tile of it, seen from the entry without revealing the tile; each has a satiety of its own that starts full and falls as the character's
- Foundation entries, row 33 — D-19 — the fed on the drawing of the map, also on a tile not revealed — D-19

## Passages of the task

### docs/task-cycles/pierwsza-mapa-kucharza/task.md:30-33 (To do, item 2)

2. **Wędrowcy.** Dwoje, na jednym stałym polu, środkowym, tym samym w każdym przejściu. Gracz widzi ich od wejścia, zanim odsłoni ich pole; samo pole i jego zasoby odsłania się jak każde inne.
   - Każdy ma własną sytość: zaczyna od 100 i traci tyle, co postać, w tym samym kroku minuty co ona. Głodny jest poniżej 30, jak postać. Zimno na nich nie działa.
   - To starszy mężczyzna z kosturem i dziewczynka w za dużym płaszczu; każde ma rysunek „najedzony” i „głodny”, a rysunek zmienia się z sytością każdego z osobna. Siedzą na pniu: on łysy, z długą białą brodą, w oliwkowym płaszczu, ona z warkoczem, w rdzawym płaszczu wyraźnie za dużym, z rękawami dłuższymi niż ręce. Głodne kuli się na pniu, a twarz mu blednie. Wzorem jest szkic `<main checkout>/.runs\project-refinement\pierwsza-mapa-kucharza\wedrowcy-wybrani.png`; siatki pikseli stoją obok w `wedrowcy.py` i `wedrowcy_wybrani.py`.
   - Gdy któreś zgłodnieje, nie traci zdrowia ani nie odchodzi: zeruje się tylko licznik celu z punktu 8, a po nakarmieniu liczy się od nowa.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:58-64 (To do, item 13)

13. **Ikony i ruch.** Własne rysunki w pikselach według zasad ikon w skillu `loop2-scene-art`, które wprowadza `a note of the author's backlog`, nie z game-icons.net. Gotowe siatki 16 × 16 z kolorami są w `ikony_mapa_kucharza_rysunki.json` obok tego opisu:
    - „Nakarm”: jedząca twarz, na brązowym polu „Ogień i jedzenie”;
    - „Idź — wędrowcy”: postać w zamieci ze strzałką, na zielonym polu „Ruch i zbieranie”;
    - wędrowcy na mapie: ta sama postać w zamieci, bez pola;
    - potrawa: cały grzyb i dwie jagody.
    - Warunek „Sytość wędrowców” nie ma ikony, jak inne warunki.
    - Przy karmieniu postać staje przy wędrowcach, zwrócona do nich, i podaje porcję; ruch może być jednym z istniejących.

## Working copies

Your directory for working copies is `.runs/executor-14/`.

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
