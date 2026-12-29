# Handoff — executor of slice 17 (make-change: a slice, or the retry of a slice)

The person who requested this cycle delegated intermediate choices to the orchestrator.

Worktree: the task's worktree (branch task/rzeczy-z-pieca; the slice's base is HEAD at your start; task base 4a8e461b). Work from its root.
Method: .the-way/task-cycle/change/SKILL.md (read whole), your row "a slice, or the retry of a slice" (then slice.md beside it).
Stage and boundary: slice 17 only; commit it on the branch; do not push.
Report: .runs/task-cycles/rzeczy-z-pieca/reports/executor-17-report.md (input of the cycle's scripts; write it as a file). The other files of the record directory are not yours to read, this handoff excepted.
Answers of step 4: trust boundary yes (src/browser/sim/saved-game.ts and assets/icons/**); irreversible operation no.
Task numbers: the task was written before task 13 merged: D-991→D-993, D-992→D-994, D-993→D-995, D-994→D-996, D-995→D-997, D-996→D-998, D-999→D-1001. The new breastplate decision is D-1021. main (with the work of the camp, PR 284) is merged into the branch at 6f7afe13; the saved game version is 38.

## Your section of the plan (.runs/task-cycles/rzeczy-z-pieca/plan.md)

### Slice 17 — „Zbocze — długi stok” is tuned with its reference program

- **Goal:** A reference program of `slopeLong` for a craftsman exists with a variant for the iron pickaxe, and the numbers of the map meet, measured with the balance instrument and its sweeps on seeds named in the report: (a) D-959 as extended by Foundation entries, row 2, with the pickaxe and with the iron pickaxe: the program that sharpens solves a larger share than the same without sharpening and than one making new pickaxes in as many backpack places, for a craftsman with no branch of „Wydobycie”, with „Rozłupanie” on both sides, with each branch of „Wydobycie” alone and in full, and with „Bogata żyła” and „Wytrzymałe narzędzia” in full together; (b) the program of the first furnace map (`slopeFurnaceSword`) with only the number of swords changed solves at most half the share of the program written for `slopeLong`. After three failed tuning attempts, return with the measurement and a question. A test holds that the program solves the map on named seeds. Numbers change only in the data of the game. Where the number of reference programs is written in the balance skill's two copies, update both.
- **Change:** `tests/sim/reference-programs.mjs` · `tests/sim/furnace-long-slope.test.mjs` · `src/browser/sim/data/map-rows-furnace.ts` · `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md`
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:43-47` Acceptance criteria · Foundation entries, row 2 · `foundations/decisions.md:14845-14859` D-959 · `foundations/decisions.md:6689-6711` D-438 · `foundations/decisions.md:14690-14712` D-477 · `foundations/decisions.md:14860-14874` D-1001 · `foundations/invariants.md:1408-1417` first-map-balance · `foundations/part_map.md:134-145` balance-tools · `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md` · `.claude/skills/loop2-balance/SKILL.md` · `tests/sim/furnace-program.test.mjs` · `tests/sim/reference-programs.mjs:1830-2000` the programs of the ore maps and of the furnace · `tests/sim/reference-programs.mjs:2290-2336` what the programs need
- **Model:** strongest — the programs and the numbers are designed against the criteria
- **Risk:** none
- **Checks:** `npm test -- tests/sim/furnace-long-slope.test.mjs` · `npm test -- tests/sim/furnace-program.test.mjs` · `npm test -- tests/sim/rule-faults-reference.test.mjs` · `npm test -- tests/sim/program-world-reference.test.mjs` · the measurements of (a) and (b) with `npm run --silent balance -- sweep` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 7 · Slice 13 · Foundation entries, row 2

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Ostrzenie ma się opłacać także z żelaznym kilofem, a na mapy z rudą nie wnosi się go ze skrzynki. → D-959

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — row 2 → D-959

## Current ranges of the foundation entries of your Read (these hold over the plan's)

- D-959: foundations/decisions.md:14987-15003
- D-438: foundations/decisions.md:6693-6715
- D-477: foundations/decisions.md:14832-14854
- D-1001: foundations/decisions.md:15004-15018
- first-map-balance: foundations/invariants.md:1408-1417

Files of your section changed by earlier slices, so their ranges may have moved (find the passage by its words): .agents/skills/loop2-balance/SKILL.md, .claude/skills/loop2-balance/SKILL.md, src/browser/sim/data/map-rows-furnace.ts

## Passages of the task your Read names, word for word

From .runs/task-cycles/rzeczy-z-pieca/task.md:43-47:

### Acceptance criteria

- „Zbocze — długi stok” spełnia całą decyzję D-959, ze zwykłym i z żelaznym kilofem: ostrzenie wygrywa z tym samym programem bez ostrzenia i z robieniem nowych kilofów, także przy gałęziach „Wydobycia”, które ta decyzja wymienia.
- Na mapach z rudą, na które wchodzi żelazny kilof w ręce, ostrzenie go nadal się opłaca, także przy pełnym „Hartowaniu” i przy „Bogatej żyle”, każdej z tych gałęzi z osobna. Gdy nie, cykl obniża jego trwałość, nie poniżej 45 użyć; gdy i to nie wystarcza, wraca z pytaniem.
- Na „Zbocze — długi stok” program z pierwszej mapy z piecem, w którym zmieniono tylko liczbę mieczy, wygrywa najwyżej połowę tego, co program napisany na tę mapę. Po trzech nieudanych próbach strojenia cykl wraca z pomiarem i pytaniem.

## Foundation entries your section names

The entries stand in foundations/decisions.md: row 1 in D-995, row 2 in D-959, row 3 in D-24, row 4 in D-953, row 5 in D-481, row 6 is D-1021.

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

Your directory: .runs/executor-17/
