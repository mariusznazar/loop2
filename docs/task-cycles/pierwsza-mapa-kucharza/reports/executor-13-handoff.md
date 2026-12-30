# Handoff — executor of slice 13

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, your slice's base 0fe686a2703cd727cfa9d06103eefcd5ea473e88
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
- Answers at the start: trust boundary yes (the saved game files of `src/browser/sim/` and `assets/icons/**`); irreversible operation no.
- Your section of the plan is copied below from `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`; do not open the whole plan or task.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-13-report.md`. The cycle's scripts read this file, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name (the icon grids `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json` are yours to read where your Read names them).
- Where `npm` dependencies or the build are missing in the worktree, install them with `npm ci` through the heavy queue.
- Return: status, commits, a one-line check result naming what failed or did not run, report path.

## Current ranges (where they differ from the plan's, these hold)

- browser-view: `foundations/part_map.md:3-36`
- Foundation entries, row 1 -> D-1090: `foundations/decisions.md:6971-6987`
- Foundation entries, row 31 -> D-344: `foundations/decisions.md:14262-14298`
- Foundation entries, row 32 -> D-311: `foundations/decisions.md:13167-13295`

## Your section of the plan

### Slice 13 — the run screen shows each of the fed, and the chronicle tells of them

- **Goal:** Names used in every slice: the map „Las — rozstaje” is `forestCrossroads`; those fed on a map are `fed` in the data and in the map run, on that map „wędrowcy”, „Starzec” and „Dziewczynka”; the actions are „Idź — wędrowcy” `walkToWanderers` and „Nakarm” `feed`; the condition „Sytość wędrowców” is `fedSatietyBelow`; the requirement of the goal is `fedStreak` and its longest stretch `longestFedStreak`; the dish „grzyby z jagodami” is `mushroomsWithBerries`; the field of a map that names the dish whose recipe it gives is `teaches`; the layout is `forest4`. On a map with those fed the run screen shows each of them by name with the satiety and, while a dish works on them, its note and minutes, „zupa {n} min”: from the first minute on, before the character arrives, in the computer and in the phone layout, without a tap. They stand in the area of the world right under the row of the body, which stands above the tabs of the phone in every tab; whoever is hungry, below 30, is marked as hunger is marked at the character and by a word, not by colour alone. They are values, not buttons. New files: the lines in `src/browser/view/fed-lines.ts`, the component in `src/browser/view/fed-row.tsx` and the look in `src/browser/fed-row.css`, linked in `src/browser/index.html` after `run-screen.css`, so that the merge with the task that adds the large map to this screen stays small. On a map without them nothing is drawn and no height changes. The section „The screen of a map run” of the styleguide gets the bullet of these values beside that of the furnace, and the table of files of `guidelines/coding-browser-module.md` the rows of the new files. Test written first, failing, in `tests/view/fed-row.test.mjs`: both layouts, hungry and fed, with and without a dish, and a map without them. The product shows it from slice 19 on, so slice 26 walks it. The chronicle of a map run writes a portion given, „Starzec zjadł zupę jagodową”, „Dziewczynka zjadła jagodę”, from the verb of the person's data and the accusative of the item, and one who got hungry, „Dziewczynka jest głodna”, „Starzec jest głodny”, each once with its minute, from the events of slices 7 and 10. The kind of the entry of hunger is that of a loss, as the end of the streak; that of a portion is that of an ordinary event. The start of the two actions gives the entry every action gives. Test written first, failing, in the new file `tests/view/chronicle-fed.test.mjs`. Slice 26 walks it. Rules of this computer: at least 5 GB of memory free before a run of tests or a build, tests in 2 processes, a larger batch and `tests/quality` in the background through `python <the shared queue's script> -- <command>`, a result awaited by a loop that looks at it, never the full gate `npm test`. `guidelines/styleguide-browser-view.md` states two things this change alters, at its sentence on the movements (near line 1319: „Idź — wędrowcy” goes in the ordinary step, as „Idź — piec” does) and at its sentence on the layout of a map with a furnace (near line 1343: the layout of a map with those fed keeps the place where the scene draws them free): correct both. Also, left stale by slice 12: in `guidelines/styleguide-browser-view.md` the rules of the screen Mapy (near lines 1229 and 1231) lack the fact „{n} min najedzeni wędrowcy” of a map's row in the catalogue and, in „Cel”, the lines of those fed and of the reward; the comments of `src/browser/run-screen.css` near lines 356 and 369 speak of one bar of the end window, which now draws two.
- **Change:** `src/browser/view/fed-lines.ts` · `src/browser/view/fed-row.tsx` · `src/browser/fed-row.css` · `src/browser/index.html` · `src/browser/view/world-area.tsx` · `tests/view/fed-row.test.mjs` · `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `src/browser/view/chronicle-entries.ts` · `tests/view/chronicle-fed.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:41-41` To do, item 7 · `src/browser/view/body-row-cells.tsx:1-80` the head of the row of the body · `src/browser/run-screen.css:1-70` the areas of the screen · `tests/view/chronicle-dish.test.mjs` · Foundation entries, rows 1, 31 and 32
- **Model:** same — a new component in two layouts
- **Risk:** none
- **Checks:** `npm run build` · written first, failing: `node --test --test-concurrency=2 tests/view/fed-row.test.mjs tests/view/chronicle-fed.test.mjs` · `node --test --test-concurrency=2 tests/view/world-area.test.mjs tests/view/world-look.test.mjs tests/view/body-row-cells.test.mjs tests/view/run-screen-phone.test.mjs tests/view/page-document.test.mjs tests/view/chronicle-entries.test.mjs tests/view/chronicle-dish.test.mjs tests/view/chronicle.test.mjs` · `python -B -m unittest tests.invariants.test_browser_view_token_values tests.invariants.test_design_token_contrast` · `python -B -m unittest tests.quality.test_guideline_tables` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 7 · Slice 10 · Foundation entries, rows 1, 31 and 32

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 3 — Karmieni stoją na jednym stałym polu mapy, widocznym od wejścia, i karmi się ich na tym polu. — D-1090

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — new, D-1090: those fed on a map stand on one fixed tile of it, seen from the entry without revealing the tile; each has a satiety of its own that starts full and falls as the character's
- Foundation entries, row 31 — D-344 — the entries of a portion given and of one who got hungry — D-344
- Foundation entries, row 32 — D-311 — where the values of the fed stand on the run screen — D-311

## Passages of the task

### docs/task-cycles/pierwsza-mapa-kucharza/task.md:41-41 (To do, item 7)

7. **Co widać w przejściu.** Sytość każdego z wędrowców i działająca na niego potrawa z minutami stoją na ekranie przejścia przez cały czas, także na telefonie i zanim postać do nich dojdzie. Kronika zapisuje podanie porcji i chwilę, w której ktoś zgłodniał. Nazywają się „Starzec” i „Dziewczynka”, np. „Dziewczynka jest głodna”.

## Working copies

Your directory for working copies is `.runs/executor-13/`.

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
