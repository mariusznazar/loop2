# Handoff — executor of slice 6 (make-change: a slice, or the retry of a slice)

The person who requested this cycle delegated intermediate choices to the orchestrator.

Worktree: the task's worktree (branch task/rzeczy-z-pieca; the slice's base is HEAD at your start; task base 4a8e461b). Work from its root.
Method: .the-way/task-cycle/change/SKILL.md (read whole), your row "a slice, or the retry of a slice" (then slice.md beside it).
Stage and boundary: slice 6 only; commit it on the branch; do not push.
Report: .runs/task-cycles/rzeczy-z-pieca/reports/executor-6-report.md (input of the cycle's scripts; write it as a file). The other files of the record directory are not yours to read, this handoff excepted.
Answers of step 4: trust boundary yes (src/browser/sim/saved-game.ts and assets/icons/**); irreversible operation no.
Task numbers: the task was written before task 13 merged: D-991→D-993, D-992→D-994, D-993→D-995, D-994→D-996, D-995→D-997, D-996→D-998, D-999→D-1001. The new breastplate decision is D-1021. main (with the work of the camp, PR 284) is merged into the branch at 6f7afe13; the saved game version is 38.

## Your section of the plan (.runs/task-cycles/rzeczy-z-pieca/plan.md)

### Slice 6 — the simulation tests that list the items hold the two new ones: data, identifiers, catalogue

- **Goal:** The tests under `tests/sim/` that write out the items, their targets, gear and pieces pass with `ironPickaxe` and `breastplate` (added by slice 3). Run each file of the Change before editing; change only what the new items make false; a file of the list that already passes stays unchanged. In `data.test.mjs`, the invariant's list of identifiers in `content-identifiers.test.mjs` gets the two new names; `sword.test.mjs` (no recipe but the sword's names a place of work) is corrected; the test of the numbers of „Czas palenia pieca” (about line 920) gets the line `decision:` naming D-376 and D-994, a finding left from the review of the furnace change. A failing test of `tests/sim/` outside this list is fixed only where the new items cause it, and named in the report.
- **Change:** `tests/sim/data.test.mjs` · `tests/sim/content-identifiers.test.mjs` · `tests/sim/catalog-wearables.test.mjs` · `tests/sim/item-sources.test.mjs` · `tests/sim/sword.test.mjs`
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:27-31` To do, items 1-3 · `foundations/decisions.md:15351-15369` D-469 · `foundations/decisions.md:7599-7619` D-994 · `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/sim/data/items.ts:600-650` the data of the sword
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- <file>` for each file of the Change · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3

## Current ranges of the foundation entries of your Read (these hold over the plan's)

- D-469: foundations/decisions.md:15515-15533
- D-994: foundations/decisions.md:7633-7653

Files of your section changed by earlier slices, so their ranges may have moved (find the passage by its words): src/browser/sim/data/items.ts

## Passages of the task your Read names, word for word

From .runs/task-cycles/rzeczy-z-pieca/task.md:27-31:

1. **Żelazny kilof.** Powstaje tylko przy palącym się piecu, z 4 rud, patyka i sznura, w 40 minut. Trzyma się go w ręce głównej i odłupuje się nim rudę tak jak dzisiejszym kilofem, tylko dłużej: 50 użyć wobec 30. Ostrzy się go jak dzisiejszy, za kamień albo użycie osełki, a „Rozłup” go łamie.
2. **Napierśnik.** Powstaje tylko przy palącym się piecu, w 40 minut, z 6 rud i 2 skór wilka, dla obu postaci, na miejsce „Tułów”.
   - Zmniejsza każdy cios stworzenia o 2, a jego ochrona dodaje się do ochrony tarczy. Zużywa się o jeden cios, gdy cios do niego dochodzi, tak jak tarcza, i wytrzymuje 40 ciosów; od czasu noszenia się nie zużywa. Grzeje 10%. Ochrona jest stała: nie zmienia jej los ani poziom wytwórcy. Sam napierśnik nie zbija ciosu do zera: cios, który bez niego zabrałby co najmniej 1, zabiera co najmniej 1. „Zaklnij ciepłem”, „Załataj”, „Napraw” i „Wielka odnowa” na niego nie działają. Opis napierśnika mówi graczowi, że chroni przed ciosami i słabo grzeje.
   - Pęknięcie napierśnika ma wpis w kronice przejścia, jak pęknięcie ubrania.
3. **Drzewo „Praca przy piecu”.** Robienie obu rzeczy uczy tylko tej umiejętności i z niej bierze się premia za poziom wytwórcy. Na obie rzeczy działają te same gałęzie co na miecz: „Wprawne kucie” skraca pracę, „Hartowanie” dodaje użyć kilofowi i ciosów napierśnikowi, a „Przekucie” zamienia sztukę z plecaka zużytą co najmniej w połowie w połowę jej rudy: kilof w 2, napierśnik w 3. Opisy gałęzi mówią o wszystkich trzech rzeczach. Gałęzie „Wytwarzania narzędzi” i „Wytwarzania ubrań”, które zmieniają rzecz przy robieniu, na nie nie działają; „Ostrzenie” na żelazny kilof działa.

## Running on this computer

The computer is shared. Before any test or build check that at least 5 GB of memory is free. Larger sets of tests, tests/quality, npm ci and builds run in the background through the common queue: `python .runs/heavy/heavy.py of the main checkout -- <command>`; tests always in 2 processes (`--test-concurrency=2`) with the default threshold, never `--free 10`. Before you return, leave no queued or running command of yours. Wait for a result with a loop, not a fixed sleep. Never run the whole gate (CI runs it). A script that mutates code to check tests runs alone, through the queue, with a memory limit. A fresh worktree may lack node_modules: install with `npm ci` through the queue. One browser at a time, headless, only with at least 6 GB free.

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

Your directory: .runs/executor-6/
