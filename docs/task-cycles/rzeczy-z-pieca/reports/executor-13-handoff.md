# Handoff — executor of slice 13 (make-change: a slice, or the retry of a slice)

The person who requested this cycle delegated intermediate choices to the orchestrator.

Worktree: the task's worktree (branch task/rzeczy-z-pieca; the slice's base is HEAD at your start; task base 4a8e461b). Work from its root.
Method: .the-way/task-cycle/change/SKILL.md (read whole), your row "a slice, or the retry of a slice" (then slice.md beside it).
Stage and boundary: slice 13 only; commit it on the branch; do not push.
Report: .runs/task-cycles/rzeczy-z-pieca/reports/executor-13-report.md (input of the cycle's scripts; write it as a file). The other files of the record directory are not yours to read, this handoff excepted.
Answers of step 4: trust boundary yes (src/browser/sim/saved-game.ts and assets/icons/**); irreversible operation no.
Task numbers: the task was written before task 13 merged: D-991→D-993, D-992→D-994, D-993→D-995, D-994→D-996, D-995→D-997, D-996→D-998, D-999→D-1001. The new breastplate decision is D-1021. main (with the work of the camp, PR 284) is merged into the branch at 6f7afe13; the saved game version is 38.

## Your section of the plan (.runs/task-cycles/rzeczy-z-pieca/plan.md)

### Slice 13 — the two maps exist and the older ore maps keep the iron pickaxe out

- **Goal:** Two maps of the region Zbocze, kind slope, opened by „Zbocze — stary piec” (`slopeFurnace`), measured by the craftsman, standing in the data right after it in this order: `slopeLong` „Zbocze — długi stok” and `slopeForge` „Zbocze — kuźnia pod granią”. Each has a fixed furnace, its own landscape layout (`slope9`, `slope10`), a time of day and weather pair no other slope map has, a solving text and a goal sentence, and a streak of 240 minutes. `slopeLong`: larger than 5 × 5; ore never nearer than 3 tiles to the furnace (the datum slice 2 added), its goal sentence saying the ore lies far; 2 swords made on the map; keeps out sword, ore, pickaxe and ironPickaxe. `slopeForge`: cold, no ore among its resources, its goal sentence saying the player brings 12 ore from home; 1 sword and 1 breastplate made on the map; keeps out sword, breastplate and wolfHide, so ore may be brought; wolves attack as often as on „Las — wilczy trop”; warming at the furnace works as everywhere. A sword or a breastplate worn on entry enters and does not count. `slopeGully` (its rung inherits) and `slopeFurnace` keep ironPickaxe out too; a pickaxe in hand still enters. The other numbers are starting values for the tuning of slices 17-19. The identifiers are entered in the register of `former-names.test.mjs`. Tests left failing on purpose: those under `tests/sim/` (slice 14) and `tests/view/` (slices 15 and 16) that write out every map. Walk the two map pages in the running product.
- **Change:** `src/browser/sim/data/map-rows-furnace.ts` · `src/browser/sim/data/map-rows-ore.ts` · `src/browser/sim/data/landscape-slope.ts` · `src/browser/sim/data/landscape-words.ts` · `tests/sim/former-names.test.mjs` · `tests/sim/furnace-maps-two.test.mjs` · `balance/engine.mjs` · `tests/sim/understanding-fixture.mjs`
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:32-38` To do, items 4-8 · Foundation entries, rows 2, 3 · `foundations/decisions.md:6223-6262` D-24 · `foundations/decisions.md:6514-6545` D-136 · `foundations/decisions.md:10395-10416` D-187 · `foundations/decisions.md:6712-6732` D-448 · `foundations/decisions.md:6782-6800` D-466 · `foundations/decisions.md:6831-6845` D-997 · `foundations/decisions.md:14368-14380` D-621 · `foundations/decisions.md:14381-14401` D-622 · `foundations/decisions.md:14860-14874` D-1001 · `foundations/invariants.md:236-246` content-identifiers · `foundations/part_map.md:37-54` simulation · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md` · `.claude/skills/loop2-play/SKILL.md:1-115` start and operate the game · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-scene-art/SKILL.md:539-628` Landscapes, light and weather · `tests/sim/furnace-map.test.mjs` · `src/browser/sim/data/maps.ts:540-710` the slope maps and the spread of the furnace maps
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/furnace-maps-two.test.mjs` (written first, failing) · `npm test -- tests/sim/former-names.test.mjs` · `npm test -- tests/sim/map-landscapes.test.mjs` · `npm test -- tests/sim/furnace-map.test.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2 · Slice 3 · Foundation entries, rows 2, 3

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Ostrzenie ma się opłacać także z żelaznym kilofem, a na mapy z rudą nie wnosi się go ze skrzynki. → D-959
- Settlements to record, row 3 — Mapa z piecem może trzymać rudę w podanej odległości od pieca. → D-24

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — row 2 → D-959
- Foundation entries, row 3 — row 3 → D-24

## Current ranges of the foundation entries of your Read (these hold over the plan's)

- D-24: foundations/decisions.md:6227-6266
- D-136: foundations/decisions.md:6518-6549
- D-187: foundations/decisions.md:10447-10468
- D-448: foundations/decisions.md:6716-6736
- D-466: foundations/decisions.md:6786-6804
- D-997: foundations/decisions.md:6835-6849
- D-621: foundations/decisions.md:14510-14522
- D-622: foundations/decisions.md:14523-14543
- D-1001: foundations/decisions.md:15004-15018
- content-identifiers: foundations/invariants.md:236-246

Files of your section changed by earlier slices, so their ranges may have moved (find the passage by its words): guidelines/coding-content-data.md, tests/sim/former-names.test.mjs

## Passages of the task your Read names, word for word

From .runs/task-cycles/rzeczy-z-pieca/task.md:32-38:

4. **Druga mapa z piecem, „Zbocze — długi stok”,** prosi o 2 miecze zrobione na niej w tym przejściu i o 240 minut przetrwania. Ruda nie leży na niej bliżej niż 3 kafelki od pieca, a mapa jest większa niż 5 × 5, więc program planuje drogę. Odległość rudy od pieca to nowa dana mapy, a zdanie o celu mówi, że ruda leży daleko. Ze skrzynki nie wnosi się miecza, rudy ani kilofa, zwykłego i żelaznego; kilof w ręce wchodzi.
5. **Trzecia mapa z piecem, „Zbocze — kuźnia pod granią”,** zimna i z wilkami, prosi o miecz i napierśnik zrobione na niej w tym przejściu i o 240 minut przetrwania, a przy piecu można się ogrzać. Nie wolno wnieść miecza ani napierśnika, a rudę wolno.
   - Rudy na mapie nie ma, gracz przynosi 12 z domu, a zdanie o celu na stronie mapy to mówi.
   - Skór wilka nie wolno wnieść, a wilki przychodzą tak często jak na „Las — wilczy trop”.
6. **Obie mapy** otwiera „Zbocze — stary piec” i obie mierzy rzemieślnik. Każda dostaje własny układ krajobrazu, wolną parę pory dnia i pogody i program wzorcowy.
7. **Miecz albo napierśnik założony na postać** wchodzi na te mapy mimo zakazu, jak każde wyposażenie, i nie liczy się do celu. Można nim walczyć i można go przekuć.
8. **Żelazny kilof na starszych mapach.** Ze skrzynki nie wnosi się go na „Zbocze — żleb” i jego drugi stopień, na „Zbocze — stary piec” ani na „Zbocze — odkrywka”, jeśli mapa z zadania 15 już stoi. Ten w ręce wchodzi. Zmienione mapy przechodzą krótkie sprawdzenie.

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

Your directory: .runs/executor-13/
