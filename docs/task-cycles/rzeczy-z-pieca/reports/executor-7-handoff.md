# Handoff — executor of slice 7 (make-change: a slice, or the retry of a slice)

The person who requested this cycle delegated intermediate choices to the orchestrator.

Worktree: the task's worktree (branch task/rzeczy-z-pieca; the slice's base is HEAD at your start; task base 4a8e461b). Work from its root.
Method: .the-way/task-cycle/change/SKILL.md (read whole), your row "a slice, or the retry of a slice" (then slice.md beside it).
Stage and boundary: slice 7 only; commit it on the branch; do not push.
Report: .runs/task-cycles/rzeczy-z-pieca/reports/executor-7-report.md (input of the cycle's scripts; write it as a file). The other files of the record directory are not yours to read, this handoff excepted.
Answers of step 4: trust boundary yes (src/browser/sim/saved-game.ts and assets/icons/**); irreversible operation no.
Task numbers: the task was written before task 13 merged: D-991→D-993, D-992→D-994, D-993→D-995, D-994→D-996, D-995→D-997, D-996→D-998, D-999→D-1001. The new breastplate decision is D-1021. main (with the work of the camp, PR 284) is merged into the branch at 6f7afe13; the saved game version is 38.

## Your section of the plan (.runs/task-cycles/rzeczy-z-pieca/plan.md)

### Slice 7 — the iron pickaxe extracts, and the tree of the furnace acts on all three things

- **Goal:** With the iron pickaxe in hand „Odłup” and „Rozłup” work as with the pickaxe (same time, chance and uses taken, only more uses in all), the price names the tool in the main hand, and „Rozłup” breaks that tool; with no tool of extraction in hand the price is as today. Making either thing, and reforging either, practises „Praca przy piecu” alone, and its level moves their drawn numbers; sharpening the iron pickaxe practises what sharpening the pickaxe practises, and needs the branch „Ostrzenie” as it does. „Wprawne kucie” shortens all three makings and reforgings; „Hartowanie” gives +5 per rank to the blows of the sword and of the breastplate and to the uses of the iron pickaxe; „Przekuj” turns a piece of the backpack worn at least to half into half its ore (sword 3, iron pickaxe 2, breastplate 3), and its refusal counts „użyć” for a tool and „ciosów” otherwise. The descriptions of the three branches speak of all three things. The branches of „Wytwarzanie narzędzi” and „Wytwarzania ubrań” that change a piece at its making do not act on the two. `program.ts` holds 796 counted lines of 800: the change adds at most 3; if it needs more, stop and return. Test `tests/view/furnace-tree.test.mjs`, left failing by slice 3 if at all, passes. Slice 3 left failing, until the two makings grow „Praca przy piecu”, `tests/sim/action-targets.test.mjs`, `tests/sim/repertoire.test.mjs`, `tests/view/archetype-picks.test.mjs`, `tests/view/furnace-pick.test.mjs`, `tests/view/rule-picks.test.mjs`: they pass after this slice; where one still fails for another reason, report it. In `data/skills.ts` the `grownBy` of `furnaceWork` gets the pairs `craft` and `reforge` of both items: today it lists the sword alone, so a character with no predisposition can make them (executors 6 and 6b). Walk the change in the running product.
- **Change:** `src/browser/sim/program.ts` · `src/browser/sim/furnace.ts` · `src/browser/sim/skills.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/data/branch-effects.ts` · `src/browser/sim/data/branches-of-furnace.ts` · `tests/sim/iron-pickaxe.test.mjs` · `tests/sim/reforge.test.mjs` · `tests/sim/furnace-tree.test.mjs` · `tests/view/furnace-tree.test.mjs`
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:27-31` To do, items 1-3 · Foundation entries, rows 1, 4 · `foundations/decisions.md:8897-8913` D-995 · `foundations/decisions.md:7576-7598` D-953 · `foundations/decisions.md:8521-8545` D-479 · `foundations/decisions.md:15435-15449` D-472 · `foundations/decisions.md:15450-15462` D-473 · `foundations/decisions.md:8726-8750` D-562 · `foundations/decisions.md:15510-15528` D-561 · `foundations/decisions.md:898-916` D-425 · `foundations/part_map.md:37-54` simulation · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `.claude/skills/loop2-play/SKILL.md:1-115` start and operate the game · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `src/browser/sim/extraction.ts` · `src/browser/sim/mending.ts:1-140` sharpening · `src/browser/view/item-target-pick.ts`
- **Model:** same — price, practice and the branch effects change across several modules
- **Risk:** none
- **Checks:** `npm test -- tests/sim/iron-pickaxe.test.mjs` (written first, failing) · `npm test -- tests/sim/reforge.test.mjs` · `npm test -- tests/sim/action-targets.test.mjs` · `npm test -- tests/sim/repertoire.test.mjs` · `npm test -- tests/view/archetype-picks.test.mjs` · `npm test -- tests/view/furnace-pick.test.mjs` · `npm test -- tests/view/rule-picks.test.mjs` · `npm test -- tests/sim/furnace-tree.test.mjs` · `npm test -- tests/view/furnace-tree.test.mjs` · `npm test -- tests/sim/extraction-tools.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3 · Foundation entries, rows 1, 4

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — „Wprawne kucie”, „Hartowanie” i „Przekucie” działają na każdą rzecz z pieca, a gałęzie robienia narzędzi i ubrań na żadną. → D-995
- Settlements to record, row 4 — Żelazny kilof odłupuje rudę i ostrzy się jak zwykły, tylko wytrzymuje więcej użyć. → D-953

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — row 1 → D-995
- Foundation entries, row 4 — row 4 → D-953

## Current ranges of the foundation entries of your Read (these hold over the plan's)

- D-995: foundations/decisions.md:8931-8951
- D-953: foundations/decisions.md:7608-7632
- D-479: foundations/decisions.md:8555-8579
- D-472: foundations/decisions.md:15599-15613
- D-473: foundations/decisions.md:15614-15626
- D-562: foundations/decisions.md:8760-8784
- D-561: foundations/decisions.md:15674-15692
- D-425: foundations/decisions.md:898-916

Files of your section changed by earlier slices, so their ranges may have moved (find the passage by its words): guidelines/coding-content-data.md, guidelines/coding-simulation-module.md, src/browser/sim/skills.ts

## Passages of the task your Read names, word for word

From .runs/task-cycles/rzeczy-z-pieca/task.md:27-31:

1. **Żelazny kilof.** Powstaje tylko przy palącym się piecu, z 4 rud, patyka i sznura, w 40 minut. Trzyma się go w ręce głównej i odłupuje się nim rudę tak jak dzisiejszym kilofem, tylko dłużej: 50 użyć wobec 30. Ostrzy się go jak dzisiejszy, za kamień albo użycie osełki, a „Rozłup” go łamie.
2. **Napierśnik.** Powstaje tylko przy palącym się piecu, w 40 minut, z 6 rud i 2 skór wilka, dla obu postaci, na miejsce „Tułów”.
   - Zmniejsza każdy cios stworzenia o 2, a jego ochrona dodaje się do ochrony tarczy. Zużywa się o jeden cios, gdy cios do niego dochodzi, tak jak tarcza, i wytrzymuje 40 ciosów; od czasu noszenia się nie zużywa. Grzeje 10%. Ochrona jest stała: nie zmienia jej los ani poziom wytwórcy. Sam napierśnik nie zbija ciosu do zera: cios, który bez niego zabrałby co najmniej 1, zabiera co najmniej 1. „Zaklnij ciepłem”, „Załataj”, „Napraw” i „Wielka odnowa” na niego nie działają. Opis napierśnika mówi graczowi, że chroni przed ciosami i słabo grzeje.
   - Pęknięcie napierśnika ma wpis w kronice przejścia, jak pęknięcie ubrania.
3. **Drzewo „Praca przy piecu”.** Robienie obu rzeczy uczy tylko tej umiejętności i z niej bierze się premia za poziom wytwórcy. Na obie rzeczy działają te same gałęzie co na miecz: „Wprawne kucie” skraca pracę, „Hartowanie” dodaje użyć kilofowi i ciosów napierśnikowi, a „Przekucie” zamienia sztukę z plecaka zużytą co najmniej w połowie w połowę jej rudy: kilof w 2, napierśnik w 3. Opisy gałęzi mówią o wszystkich trzech rzeczach. Gałęzie „Wytwarzania narzędzi” i „Wytwarzania ubrań”, które zmieniają rzecz przy robieniu, na nie nie działają; „Ostrzenie” na żelazny kilof działa.

## Foundation entries your section names

The entries stand in foundations/decisions.md: row 1 in D-995, row 2 in D-959, row 3 in D-24, row 4 in D-953, row 5 in D-481, row 6 is D-1021.

## Running on this computer

The computer is shared. Before any test or build check that at least 5 GB of memory is free. Larger sets of tests, tests/quality, npm ci and builds run in the background through the common queue: `python .runs/heavy/heavy.py of the main checkout -- <command>`; tests always in 2 processes (`--test-concurrency=2`) with the default threshold, never `--free 10`. Before you return, leave no queued or running command of yours. Wait for a result with a loop, not a fixed sleep. Never run the whole gate (CI runs it). A script that mutates code to check tests runs alone, through the queue, with a memory limit. A fresh worktree may lack node_modules: install with `npm ci` through the queue. One browser at a time, headless, only with at least 6 GB free.

Your Goal asks for a walk through the running product: run it as .the-way/task-cycle/change/walkthrough.md gives.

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

Your directory: .runs/executor-7/
