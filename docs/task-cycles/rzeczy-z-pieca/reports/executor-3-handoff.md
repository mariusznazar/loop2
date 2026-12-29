# Handoff — executor of slice 3 (make-change: a slice, or the retry of a slice)

The person who requested this cycle delegated intermediate choices to the orchestrator.

Worktree: the task's worktree (branch task/rzeczy-z-pieca; the slice's base is HEAD at your start; task base 4a8e461b). Work from its root.
Method: .the-way/task-cycle/change/SKILL.md (read whole), your row "a slice, or the retry of a slice" (then slice.md beside it).
Stage and boundary: slice 3 only; commit it on the branch; do not push.
Report: .runs/task-cycles/rzeczy-z-pieca/reports/executor-3-report.md (input of the cycle's scripts; write it as a file). The other files of the record directory are not yours to read, this handoff excepted.
Answers of step 4: trust boundary yes (src/browser/sim/saved-game.ts and assets/icons/**); irreversible operation no.
Task numbers: the task was written before task 13 merged: D-991→D-993, D-992→D-994, D-993→D-995, D-994→D-996, D-995→D-997, D-996→D-998, D-999→D-1001. The new breastplate decision is D-1021 (provisional).

## Your section of the plan (.runs/task-cycles/rzeczy-z-pieca/plan.md)

### Slice 3 — the iron pickaxe and the breastplate exist and are made at a burning furnace

- **Goal:** Two items kept piece by piece exist, made only at a burning furnace and revealed by the lighting of a furnace (also the next lighting of a character who lit one before). `ironPickaxe`, „żelazny kilof” (genitive „żelaznego kilofa”, plural „żelazne kilofy”, „żelaznych kilofów”, instrumental „żelaznym kilofem”): 4 ore, 1 stick, 1 rope, 40 minutes; main hand; a tool of extraction with 50 uses drawn with width 6 and bonus 2; sharpened as the pickaxe is (1 stone or a use of the whetstone, gives back 20); reforged into 2 ore; its data stand in `items.ts`. `breastplate`, „napierśnik” (genitive „napierśnika”, instrumental „napierśnikiem”, plural „napierśniki”, „napierśników”): 6 ore and 2 wolfHide, 40 minutes; place torso, both archetypes; a new mark of armour of its own (neither clothing nor shield) with reduction 2, insulation 10 percent and 40 blows; reduction and insulation fixed, blows drawn with width 6 and bonus 2; reforged into 3 ore; description „Żelazny napierśnik, który chroni przed ciosami i słabo grzeje.”; its data stand in `items-worn.ts`. The armour mark is a kind of piece in `pieces.ts` whose wear limit is its blows. The icons are copied from `.runs\project-refinement\piec\ic\lorc_breastplate.svg of the main checkout` to `assets/icons/breastplate.svg` and from `...\delapouite_war-pick.svg` to `assets/icons/war-pick.svg` and credited. `SAVED_GAME_VERSION` goes up by one from the value at the slice's base (36 at the base, so 37, provisional: it is renumbered when the camp work is merged in), with its comment saying why. The two identifiers are entered in the register of `former-names.test.mjs`. Left out here: the effects in combat and warmth of the armour (slice 8), the extraction price and the tree (slice 7). Tests left failing on purpose: `tests/sim/saved-game.test.mjs` and `tests/sim/carried-versions.test.mjs` (slice 4), `tests/sim/saved-game-pieces.test.mjs` and `tests/sim/saved-game-spells.test.mjs` (slice 5), the tests under `tests/sim/` that list the items (slices 6 and 6b) and under `tests/view/` (slice 7 for the tree, slice 11 for the others). Name in the report every other failing test. Walk the change in the running product: making each of the two at a burning furnace.
- **Change:** `src/browser/sim/data/items.ts` · `src/browser/sim/data/items-worn.ts` · `src/browser/sim/pieces.ts` · `src/browser/sim/saved-game.ts` · `src/browser/sim/data/icon-credits.ts` · `src/browser/view/credit-lines.ts` · `assets/icons/breastplate.svg` · `assets/icons/war-pick.svg` · `tests/sim/former-names.test.mjs` · `tests/sim/furnace-things.test.mjs`
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:27-31` To do, items 1-3 · `.runs/task-cycles/rzeczy-z-pieca/task.md:39-41` To do, items 9-11 · Foundation entries, rows 4, 6 · `foundations/decisions.md:299-329` D-18 · `foundations/decisions.md:7576-7598` D-953 · `foundations/decisions.md:7599-7619` D-994 · `foundations/decisions.md:9432-9444` D-998 · `foundations/decisions.md:15116-15138` D-456 · `foundations/decisions.md:15351-15369` D-469 · `foundations/decisions.md:15393-15434` D-471 · `foundations/decisions.md:15435-15449` D-472 · `foundations/decisions.md:4088-4136` D-206 · `foundations/invariants.md:236-246` content-identifiers · `foundations/invariants.md:1078-1087` save-version · `foundations/part_map.md:37-54` simulation · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `.claude/skills/loop2-play/SKILL.md:1-115` start and operate the game · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `src/browser/sim/furnace.ts` · `src/browser/sim/saved-game.ts:100-145` SAVED_GAME_VERSION · `tests/sim/sword.test.mjs` · `tests/sim/forge.test.mjs`
- **Model:** same — the items reach pieces, saved game and Understanding at once
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts` and `assets/icons/**`
- **Checks:** `npm test -- tests/sim/furnace-things.test.mjs` (written first, failing) · `npm test -- tests/sim/former-names.test.mjs` · `npm test -- tests/view/icon-credits.test.mjs` · `npm run typecheck` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Foundation entries, rows 4, 6

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 4 — Żelazny kilof odłupuje rudę i ostrzy się jak zwykły, tylko wytrzymuje więcej użyć. → D-953
- Settlements to record, row 6 — Napierśnik działa jak zbroja: chroni przed każdym ciosem razem z tarczą, zużywa się od ciosów, a nie od czasu, słabo grzeje, jego ochrony nie zmienia los ani wytwórca, sam nie zbija ciosu do zera i mag go nie zaklina. → D-1021

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — row 4 → D-953
- Foundation entries, row 6 — row 6 → D-1021

## Current ranges of the foundation entries of your Read (these hold over the plan's)

- D-18: foundations/decisions.md:299-329
- D-953: foundations/decisions.md:7576-7600
- D-994: foundations/decisions.md:7601-7621
- D-998: foundations/decisions.md:9438-9450
- D-456: foundations/decisions.md:15124-15146
- D-469: foundations/decisions.md:15379-15397
- D-471: foundations/decisions.md:15421-15462
- D-472: foundations/decisions.md:15463-15477
- D-206: foundations/decisions.md:4088-4136
- content-identifiers: foundations/invariants.md:236-246
- save-version: foundations/invariants.md:1078-1087

Files of your section changed by earlier slices, so their ranges may have moved (find the passage by its words): guidelines/coding-content-data.md, src/browser/sim/data/items-worn.ts, src/browser/sim/data/items.ts

## Passages of the task your Read names, word for word

From .runs/task-cycles/rzeczy-z-pieca/task.md:27-31:

1. **Żelazny kilof.** Powstaje tylko przy palącym się piecu, z 4 rud, patyka i sznura, w 40 minut. Trzyma się go w ręce głównej i odłupuje się nim rudę tak jak dzisiejszym kilofem, tylko dłużej: 50 użyć wobec 30. Ostrzy się go jak dzisiejszy, za kamień albo użycie osełki, a „Rozłup” go łamie.
2. **Napierśnik.** Powstaje tylko przy palącym się piecu, w 40 minut, z 6 rud i 2 skór wilka, dla obu postaci, na miejsce „Tułów”.
   - Zmniejsza każdy cios stworzenia o 2, a jego ochrona dodaje się do ochrony tarczy. Zużywa się o jeden cios, gdy cios do niego dochodzi, tak jak tarcza, i wytrzymuje 40 ciosów; od czasu noszenia się nie zużywa. Grzeje 10%. Ochrona jest stała: nie zmienia jej los ani poziom wytwórcy. Sam napierśnik nie zbija ciosu do zera: cios, który bez niego zabrałby co najmniej 1, zabiera co najmniej 1. „Zaklnij ciepłem”, „Załataj”, „Napraw” i „Wielka odnowa” na niego nie działają. Opis napierśnika mówi graczowi, że chroni przed ciosami i słabo grzeje.
   - Pęknięcie napierśnika ma wpis w kronice przejścia, jak pęknięcie ubrania.
3. **Drzewo „Praca przy piecu”.** Robienie obu rzeczy uczy tylko tej umiejętności i z niej bierze się premia za poziom wytwórcy. Na obie rzeczy działają te same gałęzie co na miecz: „Wprawne kucie” skraca pracę, „Hartowanie” dodaje użyć kilofowi i ciosów napierśnikowi, a „Przekucie” zamienia sztukę z plecaka zużytą co najmniej w połowie w połowę jej rudy: kilof w 2, napierśnik w 3. Opisy gałęzi mówią o wszystkich trzech rzeczach. Gałęzie „Wytwarzania narzędzi” i „Wytwarzania ubrań”, które zmieniają rzecz przy robieniu, na nie nie działają; „Ostrzenie” na żelazny kilof działa.

From .runs/task-cycles/rzeczy-z-pieca/task.md:39-41:

9. **Rysunki.** Ikona napierśnika i ikona żelaznego kilofa wybrane przez Mariusza: `.runs\project-refinement\piec\ic\lorc_breastplate.svg of the main checkout` i `.runs\project-refinement\piec\ic\delapouite_war-pick.svg of the main checkout`. Warianty napierśnika na obu postaciach i żelaznego kilofa w ręce powstają na początku cyklu i od razu idą do Mariusza do wyboru, żeby jego wybór nie wstrzymał scalenia.
10. **Zrozumienie.** Obie rzeczy wchodzą do Zrozumienia przy rozpaleniu pieca, tak jak miecz; kto rozpalił piec wcześniej, dostaje je przy najbliższym rozpaleniu.
11. **Zapis gry.** Obie rzeczy i ich zużycie przeżywają zapis i wczytanie, a starsze zapisy działają dalej.

## Foundation entries your section names

The entries stand in foundations/decisions.md: row 1 in D-995, row 2 in D-959, row 3 in D-24, row 4 in D-953, row 5 in D-481, row 6 is D-1021.

## Running on this computer

The computer is shared. Before any test or build check that at least 5 GB of memory is free. Larger sets of tests, tests/quality, npm ci and builds run in the background through the common queue: `python .runs/heavy/heavy.py of the main checkout -- <command>`; when at least 10 GB are free tests may use 6 processes (`heavy.py --free 10`), otherwise 2. Wait for a result with a loop, not a fixed sleep. Never run the whole gate (CI runs it). A script that mutates code to check tests runs alone, through the queue, with a memory limit. A fresh worktree may lack node_modules: install with `npm ci` through the queue. One browser at a time, headless, only with at least 6 GB free.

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

Your directory: .runs/executor-3/
