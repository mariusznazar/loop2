# Handoff — executor of slice 18 (make-change: a slice, or the retry of a slice)

The person who requested this cycle delegated intermediate choices to the orchestrator.

Worktree: the task's worktree (branch task/rzeczy-z-pieca; the slice's base is HEAD at your start; task base 4a8e461b). Work from its root.
Method: .the-way/task-cycle/change/SKILL.md (read whole), your row "a slice, or the retry of a slice" (then slice.md beside it).
Stage and boundary: slice 18 only; commit it on the branch; do not push.
Report: .runs/task-cycles/rzeczy-z-pieca/reports/executor-18-report.md (input of the cycle's scripts; write it as a file). The other files of the record directory are not yours to read, this handoff excepted.
Answers of step 4: trust boundary yes (src/browser/sim/saved-game.ts and assets/icons/**); irreversible operation no.
Task numbers: the task was written before task 13 merged: D-991→D-993, D-992→D-994, D-993→D-995, D-994→D-996, D-995→D-997, D-996→D-998, D-999→D-1001. The new breastplate decision is D-1021. main (with the work of the camp, PR 284) is merged into the branch at 6f7afe13; the saved game version is 38.

## Your section of the plan (.runs/task-cycles/rzeczy-z-pieca/plan.md)

### Slice 18 — sharpening the iron pickaxe pays on the older ore maps

- **Goal:** On each map with ore that an iron pickaxe in hand enters (`slopeGully`, `slopeGully2`, `slopeFurnace`), a program that sharpens it solves a larger share than the same program without sharpening, also with „Hartowanie” in full and, separately, with „Bogata żyła” in full. The instrument makes no furnace thing on maps up to the first furnace map, so give the pickaxe in the gear of the measurement through a script of your directory for working copies or a test. Where this fails, lower the uses of the iron pickaxe (50 at the start), never below 45; where that is not enough, return with the measurement and a question. A test holds the comparison on named seeds; the numbers of the report name the seeds and the shares. After a change of the uses, rerun the measurements of `tests/sim/furnace-long-slope.test.mjs` (slice 17 tuned `slopeLong` with the iron pickaxe).
- **Change:** `src/browser/sim/data/items.ts` · `tests/sim/iron-pickaxe-ore.test.mjs` · `tests/sim/reference-programs.mjs`
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:43-47` Acceptance criteria · `.runs/task-cycles/rzeczy-z-pieca/task.md:106-115` Context, the trial of the pickaxe · Foundation entries, row 2 · `foundations/decisions.md:14845-14859` D-959 · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` · `.claude/skills/loop2-balance/SKILL.md` · `tests/sim/furnace-program.test.mjs` · `tests/sim/reference-programs.mjs:1830-2000` the programs of the ore maps and of the furnace
- **Model:** same — a measurement and a number with a floor
- **Risk:** none
- **Checks:** `npm test -- tests/sim/iron-pickaxe-ore.test.mjs` · `npm test -- tests/sim/furnace-long-slope.test.mjs` · `npm test -- tests/sim/iron-pickaxe.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 17

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Ostrzenie ma się opłacać także z żelaznym kilofem, a na mapy z rudą nie wnosi się go ze skrzynki. → D-959

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — row 2 → D-959

## Current ranges of the foundation entries of your Read (these hold over the plan's)

- D-959: foundations/decisions.md:14987-15003

Files of your section changed by earlier slices, so their ranges may have moved (find the passage by its words): .claude/skills/loop2-balance/SKILL.md, guidelines/coding-content-data.md, src/browser/sim/data/items.ts, tests/sim/furnace-long-slope.test.mjs, tests/sim/iron-pickaxe.test.mjs, tests/sim/reference-programs.mjs

## Passages of the task your Read names, word for word

From .runs/task-cycles/rzeczy-z-pieca/task.md:43-47:

### Acceptance criteria

- „Zbocze — długi stok” spełnia całą decyzję D-959, ze zwykłym i z żelaznym kilofem: ostrzenie wygrywa z tym samym programem bez ostrzenia i z robieniem nowych kilofów, także przy gałęziach „Wydobycia”, które ta decyzja wymienia.
- Na mapach z rudą, na które wchodzi żelazny kilof w ręce, ostrzenie go nadal się opłaca, także przy pełnym „Hartowaniu” i przy „Bogatej żyle”, każdej z tych gałęzi z osobna. Gdy nie, cykl obniża jego trwałość, nie poniżej 45 użyć; gdy i to nie wystarcza, wraca z pytaniem.
- Na „Zbocze — długi stok” program z pierwszej mapy z piecem, w którym zmieniono tylko liczbę mieczy, wygrywa najwyżej połowę tego, co program napisany na tę mapę. Po trzech nieudanych próbach strojenia cykl wraca z pomiarem i pytaniem.

From .runs/task-cycles/rzeczy-z-pieca/task.md:106-115:

- Kod czytany na `main` przy db66b5da, a piec z gałęzi `task/piec-rzemieslnika` i z jej planu, przed wdrożeniem. Cykl tego zadania rusza po scaleniu zadania 13 i czyta stan po nim.
- Próba trwałości kilofa, 2026-12-27: skrypt porównań z cyklu wydobycia (PR 271) na „Zbocze — żleb”, losowania 1–1000, do 4000 minut gry. Pierwsza liczba to udział wygranych z ostrzeniem, druga bez ostrzenia:

  | Użyć kilofa | bez gałęzi | z „Bogatą żyłą” |
  |---|---|---|
  | 30 (dziś) | 45,1% / 0% | 48% / 11,6% |
  | 45 | 45,9% / 0% | 48% / 33,6% |
  | 60 | 46% / 0% | 48% / 44,1% |
  | 80 | 46,1% / 11,1% | 48% / 49,1% |
- Ta sama próba z rudą na 0,6 kafelków i celem 12 rud, czyli na dwa miecze: 26,3% z kilofem na 30 użyć i 46,8% z kilofem na 60. Nie obejmuje drogi do pieca, palenia ani robienia mieczy.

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

Your directory: .runs/executor-18/
