# Handoff — executor of slice 2 (make-change: a slice, or the retry of a slice)

The person who requested this cycle delegated intermediate choices to the orchestrator.

Worktree: the task's worktree (branch task/rzeczy-z-pieca; the slice's base is HEAD at your start; task base 4a8e461b). Work from its root.
Method: .the-way/task-cycle/change/SKILL.md (read whole), your row "a slice, or the retry of a slice" (then slice.md beside it).
Stage and boundary: slice 2 only; commit it on the branch; do not push.
Report: .runs/task-cycles/rzeczy-z-pieca/reports/executor-2-report.md (input of the cycle's scripts; write it as a file). The other files of the record directory are not yours to read, this handoff excepted.
Answers of step 4: trust boundary yes (src/browser/sim/saved-game.ts and assets/icons/**); irreversible operation no.
Task numbers: the task was written before task 13 merged: D-991→D-993, D-992→D-994, D-993→D-995, D-994→D-996, D-995→D-997, D-996→D-998, D-999→D-1001. The new breastplate decision is D-1021 (provisional).

## Your section of the plan (.runs/task-cycles/rzeczy-z-pieca/plan.md)

### Slice 2 — a furnace map can keep a resource away from its furnace

- **Goal:** The data of a resource of a map can give the least distance in tiles from the map's furnace at which it lies; the draw of the layout puts none of it on a nearer tile. The draw order of D-22 is unchanged: each tile and resource still takes its one draw, and the fallback that places a resource no tile got picks among the allowed tiles only. Every map of today, which gives no such distance, draws the same tiles as before. A test of the new behaviour is written first, on a made-up map in the test.
- **Change:** `src/browser/sim/data/map-defs.ts` · `src/browser/sim/layout.ts` · `tests/sim/furnace-distance.test.mjs`
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:32-32` To do, item 4 · `.runs/task-cycles/rzeczy-z-pieca/task.md:199-199` Settlements to record, the third · Foundation entries, row 3 · `foundations/decisions.md:6223-6262` D-24 · `foundations/decisions.md:6176-6222` D-22 · `foundations/decisions.md:6816-6830` D-993 · `foundations/invariants.md:397-407` map-run-layout · `foundations/invariants.md:296-307` map-run-tiles · `foundations/part_map.md:37-54` simulation · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/sim/hex.ts` · `tests/sim/layout.test.mjs`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/furnace-distance.test.mjs` (written first, failing) · `npm test -- tests/sim/layout.test.mjs` · `npm test -- tests/sim/map-run-layout.test.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, row 3

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 3 — Mapa z piecem może trzymać rudę w podanej odległości od pieca. → D-24

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — row 3 → D-24

## Current ranges of the foundation entries of your Read (these hold over the plan's)

- D-24: foundations/decisions.md:6223-6262
- D-22: foundations/decisions.md:6176-6222
- D-993: foundations/decisions.md:6816-6830
- map-run-layout: foundations/invariants.md:397-407
- map-run-tiles: foundations/invariants.md:296-307

Files of your section changed by earlier slices, so their ranges may have moved (find the passage by its words): guidelines/coding-content-data.md

## Passages of the task your Read names, word for word

From .runs/task-cycles/rzeczy-z-pieca/task.md:32-32:

4. **Druga mapa z piecem, „Zbocze — długi stok”,** prosi o 2 miecze zrobione na niej w tym przejściu i o 240 minut przetrwania. Ruda nie leży na niej bliżej niż 3 kafelki od pieca, a mapa jest większa niż 5 × 5, więc program planuje drogę. Odległość rudy od pieca to nowa dana mapy, a zdanie o celu mówi, że ruda leży daleko. Ze skrzynki nie wnosi się miecza, rudy ani kilofa, zwykłego i żelaznego; kilof w ręce wchodzi.

From .runs/task-cycles/rzeczy-z-pieca/task.md:199-199:

| 3 | Mapa z piecem może trzymać rudę w podanej odległości od pieca. | sentence of D-24 | „To do”, punkt 4; przyjęte „10 a”, doradca dnia za Mariusza, niepotwierdzone przez Mariusza | że daleką rudę daje się samą gęstością albo ręcznie wpisanymi kafelkami |

## Foundation entries your section names

The entries stand in foundations/decisions.md: row 1 in D-995, row 2 in D-959, row 3 in D-24, row 4 in D-953, row 5 in D-481, row 6 is D-1021.

## Running on this computer

The computer is shared. Before any test or build check that at least 5 GB of memory is free. Larger sets of tests, tests/quality, npm ci and builds run in the background through the common queue: `python .runs/heavy/heavy.py of the main checkout -- <command>`; when at least 10 GB are free tests may use 6 processes (`heavy.py --free 10`), otherwise 2. Wait for a result with a loop, not a fixed sleep. Never run the whole gate (CI runs it). A script that mutates code to check tests runs alone, through the queue, with a memory limit. A fresh worktree may lack node_modules: install with `npm ci` through the queue. One browser at a time, headless, only with at least 6 GB free.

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

Your directory: .runs/executor-2/
