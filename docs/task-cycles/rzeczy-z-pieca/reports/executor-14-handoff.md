# Handoff — executor of slice 14 (make-change: a slice, or the retry of a slice)

The person who requested this cycle delegated intermediate choices to the orchestrator.

Worktree: the task's worktree (branch task/rzeczy-z-pieca; the slice's base is HEAD at your start; task base 4a8e461b). Work from its root.
Method: .the-way/task-cycle/change/SKILL.md (read whole), your row "a slice, or the retry of a slice" (then slice.md beside it).
Stage and boundary: slice 14 only; commit it on the branch; do not push.
Report: .runs/task-cycles/rzeczy-z-pieca/reports/executor-14-report.md (input of the cycle's scripts; write it as a file). The other files of the record directory are not yours to read, this handoff excepted.
Answers of step 4: trust boundary yes (src/browser/sim/saved-game.ts and assets/icons/**); irreversible operation no.
Task numbers: the task was written before task 13 merged: D-991→D-993, D-992→D-994, D-993→D-995, D-994→D-996, D-995→D-997, D-996→D-998, D-999→D-1001. The new breastplate decision is D-1021. main (with the work of the camp, PR 284) is merged into the branch at 6f7afe13; the saved game version is 38.

## Your section of the plan (.runs/task-cycles/rzeczy-z-pieca/plan.md)

### Slice 14 — the simulation tests that write out every map hold the two maps

- **Goal:** The tests under `tests/sim/` that write out every map or the items kept out pass with `slopeLong`, `slopeForge` and the new kept-out items (added by slice 13). Change only what those make false; a passing file of the list stays unchanged; a failing test outside it caused by them is fixed and named in the report.
- **Change:** `tests/sim/content-identifiers.test.mjs` · `tests/sim/data.test.mjs` · `tests/sim/kept-out-items.test.mjs` · `tests/sim/map-run-tiles.test.mjs` · `tests/sim/order-data.test.mjs` · `tests/sim/ore-maps.test.mjs` · `tests/invariants/program_fixture.py`
- **Added after slice 13:** `tests/sim/catalog-loot-weapons.test.mjs:196` fails since an earlier slice of this task (the expectation of the tree of tools lacks the `ironPickaxe` entries): correct it here.
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:32-38` To do, items 4-8 · `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/sim/data/map-rows-furnace.ts`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- <file>` for each `.mjs` test of the Change · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 13

## Current ranges of the foundation entries of your Read (these hold over the plan's)

none

Files of your section changed by earlier slices, so their ranges may have moved (find the passage by its words): src/browser/sim/data/map-rows-furnace.ts, tests/sim/content-identifiers.test.mjs, tests/sim/data.test.mjs, tests/sim/kept-out-items.test.mjs, tests/sim/ore-maps.test.mjs

## Passages of the task your Read names, word for word

From .runs/task-cycles/rzeczy-z-pieca/task.md:32-38:

4. **Druga mapa z piecem, „Zbocze — długi stok”,** prosi o 2 miecze zrobione na niej w tym przejściu i o 240 minut przetrwania. Ruda nie leży na niej bliżej niż 3 kafelki od pieca, a mapa jest większa niż 5 × 5, więc program planuje drogę. Odległość rudy od pieca to nowa dana mapy, a zdanie o celu mówi, że ruda leży daleko. Ze skrzynki nie wnosi się miecza, rudy ani kilofa, zwykłego i żelaznego; kilof w ręce wchodzi.
5. **Trzecia mapa z piecem, „Zbocze — kuźnia pod granią”,** zimna i z wilkami, prosi o miecz i napierśnik zrobione na niej w tym przejściu i o 240 minut przetrwania, a przy piecu można się ogrzać. Nie wolno wnieść miecza ani napierśnika, a rudę wolno.
   - Rudy na mapie nie ma, gracz przynosi 12 z domu, a zdanie o celu na stronie mapy to mówi.
   - Skór wilka nie wolno wnieść, a wilki przychodzą tak często jak na „Las — wilczy trop”.
6. **Obie mapy** otwiera „Zbocze — stary piec” i obie mierzy rzemieślnik. Każda dostaje własny układ krajobrazu, wolną parę pory dnia i pogody i program wzorcowy.
7. **Miecz albo napierśnik założony na postać** wchodzi na te mapy mimo zakazu, jak każde wyposażenie, i nie liczy się do celu. Można nim walczyć i można go przekuć.
8. **Żelazny kilof na starszych mapach.** Ze skrzynki nie wnosi się go na „Zbocze — żleb” i jego drugi stopień, na „Zbocze — stary piec” ani na „Zbocze — odkrywka”, jeśli mapa z zadania 15 już stoi. Ten w ręce wchodzi. Zmienione mapy przechodzą krótkie sprawdzenie.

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

Your directory: .runs/executor-14/
