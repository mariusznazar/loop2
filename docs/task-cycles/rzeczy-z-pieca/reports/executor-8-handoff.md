# Handoff — executor of slice 8 (make-change: a slice, or the retry of a slice)

The person who requested this cycle delegated intermediate choices to the orchestrator.

Worktree: the task's worktree (branch task/rzeczy-z-pieca; the slice's base is HEAD at your start; task base 4a8e461b). Work from its root.
Method: .the-way/task-cycle/change/SKILL.md (read whole), your row "a slice, or the retry of a slice" (then slice.md beside it).
Stage and boundary: slice 8 only; commit it on the branch; do not push.
Report: .runs/task-cycles/rzeczy-z-pieca/reports/executor-8-report.md (input of the cycle's scripts; write it as a file). The other files of the record directory are not yours to read, this handoff excepted.
Answers of step 4: trust boundary yes (src/browser/sim/saved-game.ts and assets/icons/**); irreversible operation no.
Task numbers: the task was written before task 13 merged: D-991→D-993, D-992→D-994, D-993→D-995, D-994→D-996, D-995→D-997, D-996→D-998, D-999→D-1001. The new breastplate decision is D-1021. main (with the work of the camp, PR 284) is merged into the branch at 6f7afe13; the saved game version is 38.

## Your section of the plan (.runs/task-cycles/rzeczy-z-pieca/plan.md)

### Slice 8 — the breastplate protects, wears, breaks and warms

- **Goal:** A worn breastplate takes 2 off each blow of a creature, added to the reduction of the shield; it wears one blow where a blow reaches it (damage above 0 after the pending dodge, as for the shield), takes no wear from minutes, and breaks at its blows, with the event of a broken piece so that the chronicle of the map run says so. Order in a blow: dodge, „płomyk”, shield, breastplate, then the cut of „Kopnij w łapę”; the breastplate alone never brings a blow to zero: a blow that without it would take at least 1 takes at least 1. It takes 10 percent of the cooling, added to clothing under the same cap. „Zaklnij ciepłem”, „Załataj”, „Napraw” and „Wielka odnowa” do not act on it, held by tests. In `enchanting.test.mjs` (about line 262) the test whose name counts four marked weapons is corrected to try the sword too, a finding left from the review of the furnace change. Walk the change in the running product.
- **Change:** `src/browser/sim/worn.ts` · `src/browser/sim/combat.ts` · `src/browser/sim/run.ts` · `tests/sim/breastplate.test.mjs` · `tests/sim/enchanting.test.mjs`
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:28-30` To do, item 2 · Foundation entries, rows 5, 6 · `foundations/decisions.md:7764-7793` D-144 · `foundations/decisions.md:15296-15346` D-481 · `foundations/decisions.md:6965-6989` D-58 · `foundations/decisions.md:6289-6313` D-71 · `foundations/decisions.md:15566-15592` D-792 · `foundations/decisions.md:13456-13528` D-340 · `foundations/invariants.md:226-235` simulation-inputs · `foundations/part_map.md:37-54` simulation · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `.claude/skills/loop2-play/SKILL.md:1-115` start and operate the game · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `src/browser/sim/combat-spells.ts:190-231` the cut of blows · `tests/sim/shield.test.mjs`
- **Model:** same — combat, body and run events change together
- **Risk:** none
- **Checks:** `npm test -- tests/sim/breastplate.test.mjs` (written first, failing) · `npm test -- tests/sim/shield.test.mjs` · `npm test -- tests/sim/combat.test.mjs` · `npm test -- tests/sim/clothing.test.mjs` · `npm test -- tests/sim/enchanting.test.mjs` · `npm test -- tests/sim/combat-spells.test.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3 · Foundation entries, rows 5, 6

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 5 — Pęknięcie napierśnika ma wpis w kronice przejścia, jak pęknięcie ubrania. → D-481
- Settlements to record, row 6 — Napierśnik działa jak zbroja: chroni przed każdym ciosem razem z tarczą, zużywa się od ciosów, a nie od czasu, słabo grzeje, jego ochrony nie zmienia los ani wytwórca, sam nie zbija ciosu do zera i mag go nie zaklina. → D-1021

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 5 — row 5 → D-481
- Foundation entries, row 6 — row 6 → D-1021

## Current ranges of the foundation entries of your Read (these hold over the plan's)

- D-144: foundations/decisions.md:7798-7827
- D-481: foundations/decisions.md:15440-15495
- D-58: foundations/decisions.md:6969-6993
- D-71: foundations/decisions.md:6293-6317
- D-792: foundations/decisions.md:15730-15756
- D-340: foundations/decisions.md:13598-13670
- simulation-inputs: foundations/invariants.md:226-235

Files of your section changed by earlier slices, so their ranges may have moved (find the passage by its words): guidelines/coding-simulation-module.md, src/browser/sim/run.ts

## Passages of the task your Read names, word for word

From .runs/task-cycles/rzeczy-z-pieca/task.md:28-30:

2. **Napierśnik.** Powstaje tylko przy palącym się piecu, w 40 minut, z 6 rud i 2 skór wilka, dla obu postaci, na miejsce „Tułów”.
   - Zmniejsza każdy cios stworzenia o 2, a jego ochrona dodaje się do ochrony tarczy. Zużywa się o jeden cios, gdy cios do niego dochodzi, tak jak tarcza, i wytrzymuje 40 ciosów; od czasu noszenia się nie zużywa. Grzeje 10%. Ochrona jest stała: nie zmienia jej los ani poziom wytwórcy. Sam napierśnik nie zbija ciosu do zera: cios, który bez niego zabrałby co najmniej 1, zabiera co najmniej 1. „Zaklnij ciepłem”, „Załataj”, „Napraw” i „Wielka odnowa” na niego nie działają. Opis napierśnika mówi graczowi, że chroni przed ciosami i słabo grzeje.
   - Pęknięcie napierśnika ma wpis w kronice przejścia, jak pęknięcie ubrania.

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

Your directory: .runs/executor-8/
