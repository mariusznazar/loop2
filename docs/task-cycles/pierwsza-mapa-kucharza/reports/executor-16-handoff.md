# Handoff — executor of slice 16

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, your slice's base 93fa6694f430d93e3dac34fbe958b12b0e618fe7
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
- Answers at the start: trust boundary yes (the saved game files of `src/browser/sim/` and `assets/icons/**`); irreversible operation no.
- Your section of the plan is copied below from `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`; do not open the whole plan or task.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-16-report.md`. The cycle's scripts read this file, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name (the icon grids `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json` are yours to read where your Read names them).
- Where `npm` dependencies or the build are missing in the worktree, install them with `npm ci` through the heavy queue.
- Return: status, commits, a one-line check result naming what failed or did not run, report path.

## Current ranges (where they differ from the plan's, these hold)

- browser-view: `foundations/part_map.md:3-36`
- D-601: `foundations/decisions.md:6167-6185`
- scene-picture-coverage: `foundations/invariants.md:1357-1366`
- Foundation entries, row 34 -> D-1097: `foundations/decisions.md:15271-15285`

## Your section of the plan

### Slice 16 — the wanderers have their pictures and their place in the data of the scene

- **Goal:** Names used in every slice: the map „Las — rozstaje” is `forestCrossroads`; those fed on a map are `fed` in the data and in the map run, on that map „wędrowcy”, „Starzec” and „Dziewczynka”; the actions are „Idź — wędrowcy” `walkToWanderers` and „Nakarm” `feed`; the condition „Sytość wędrowców” is `fedSatietyBelow`; the requirement of the goal is `fedStreak` and its longest stretch `longestFedStreak`; the dish „grzyby z jagodami” is `mushroomsWithBerries`; the field of a map that names the dish whose recipe it gives is `teaches`; the layout is `forest4`. The two wanderers get their own drawings in `assets/sprites/`: an old man with a staff, bald, with a long white beard and an olive coat, and a girl with a braid in a rust, too large coat whose sleeves are longer than her arms, both sitting on a log, each fed and hungry, the hungry one curled up with a pale face, so four pictures of people and the log. The human chose them on a sketch; the pixel grids stand in `<main checkout>/.runs/project-refinement/pierwsza-mapa-kucharza/wedrowcy_wybrani.py` and `wedrowcy.py` beside it, and the sketch in `wedrowcy-wybrani.png` there, all outside this worktree: read them, never change them, and copy no script into the repository. They are laid at the scale of the sketch, where the cook is about 34 px high. The new constant `SCENE_FED` in `src/browser/sim/data/scene.ts` gives the pictures by the person of `fed-people.ts` and by fed or hungry, the place on the ground line, the point where the character stands facing them and the depth, as `SCENE_FURNACE` does; the scene loads them with the common set. `README.md` names the new files among the own drawings in its point 2 of „First run”, and `PACK_OF_SPRITE` of `tests/view/icons.test.mjs` does. The lists of the icons in that test hold the four new icon files `feed`, `walk-to-wanderers`, `wanderers` and `mushrooms-with-berries`, each a drawing on the grid with one meaning, the first two on their plates. Test written first, failing, in the new file `tests/view/fed-pictures.test.mjs`: each person of the data has both pictures, of the size the place asks, and the scene loads them. Tests left failing: `tests/view/drawings-list.test.mjs`, where every loaded picture has to be on the page of drawings and which writes the page out, until slice 23. Rules of this computer: at least 5 GB of memory free before a run of tests or a build, tests in 2 processes, a larger batch and `tests/quality` in the background through `python <the shared queue's script> -- <command>`, a result awaited by a loop that looks at it, never the full gate `npm test`.
- **Change:** `assets/sprites/fed-old-man.png` · `assets/sprites/fed-girl.png` · `assets/sprites/fed-log.png` · `src/browser/sim/data/scene.ts` · `src/browser/view/scene-pictures.ts` · `README.md` · `tests/view/icons.test.mjs` · `tests/view/fed-pictures.test.mjs`
- **Read:** `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `foundations/part_map.md:3-35` browser-view · `guidelines/testing.md` · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:30-33` To do, item 2 · `tests/view/icons.test.mjs:700-890` PACK_OF_SPRITE and its test · `.claude/skills/loop2-scene-art/SKILL.md:40-110` the order of steps · `.claude/skills/loop2-scene-art/SKILL.md:637-661` still pictures · `foundations/decisions.md:6163-6180` D-601 · `foundations/invariants.md:1357-1365` scene-picture-coverage · Foundation entries, row 34
- **Model:** same — drawings the human chose, laid by hand from grids
- **Risk:** trust boundary — `assets/sprites/**`
- **Checks:** `npm run build` · written first, failing: `node --test --test-concurrency=2 tests/view/fed-pictures.test.mjs` · `node --test --test-concurrency=2 tests/view/icons.test.mjs tests/view/scene-pictures.test.mjs tests/view/scene-furnace.test.mjs` · `python -B -m unittest tests.invariants.test_sprite_file_content` · `python -B -m unittest tests.quality.test_function_and_file_size` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5 · Slice 7 · Slice 14 · Foundation entries, row 34

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 34 — D-316 — the fed on the scene, fed and hungry — D-1097

## Passages of the task

### docs/task-cycles/pierwsza-mapa-kucharza/task.md:30-33 (To do, item 2)

2. **Wędrowcy.** Dwoje, na jednym stałym polu, środkowym, tym samym w każdym przejściu. Gracz widzi ich od wejścia, zanim odsłoni ich pole; samo pole i jego zasoby odsłania się jak każde inne.
   - Każdy ma własną sytość: zaczyna od 100 i traci tyle, co postać, w tym samym kroku minuty co ona. Głodny jest poniżej 30, jak postać. Zimno na nich nie działa.
   - To starszy mężczyzna z kosturem i dziewczynka w za dużym płaszczu; każde ma rysunek „najedzony” i „głodny”, a rysunek zmienia się z sytością każdego z osobna. Siedzą na pniu: on łysy, z długą białą brodą, w oliwkowym płaszczu, ona z warkoczem, w rdzawym płaszczu wyraźnie za dużym, z rękawami dłuższymi niż ręce. Głodne kuli się na pniu, a twarz mu blednie. Wzorem jest szkic `<main checkout>/.runs\project-refinement\pierwsza-mapa-kucharza\wedrowcy-wybrani.png`; siatki pikseli stoją obok w `wedrowcy.py` i `wedrowcy_wybrani.py`.
   - Gdy któreś zgłodnieje, nie traci zdrowia ani nie odchodzi: zeruje się tylko licznik celu z punktu 8, a po nakarmieniu liczy się od nowa.

## Working copies

Your directory for working copies is `.runs/executor-16/`.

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
