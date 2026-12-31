# Handoff: executor-31 (Slice 31)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-31-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-31/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The foundation entries of the task are written (commits `852e6852b` and, for the reactions, `35f5c3f51`: D-1260 to D-1264 among them; report `.runs/task-cycles/walka-z-zapowiedzia/reports/foundation-2-report.md` gives each entry by its row of the plan's table). task.md holds two descriptions; its head says which binds.
- Where your section names the walk, walk it as `.the-way/task-cycle/change/walkthrough.md` gives; the limits on tests below do not hold back the walk.

## Current ranges of the foundation entries your Read names (they hold over the ranges in the section)

- none

## Given by the requester

- New decisions of the reactions take numbers from D-1260 to D-1279 (the earlier ones are D-1240 to D-1245).
- Saved-game version: this task takes 47 (another task takes 46 and enters main first; merge it before raising the version; where the plan or a description says otherwise, 47 holds). They also touch `src/browser/sim/types.ts` and `src/browser/sim/program-check.ts`, and a session adds a map: keep changes in shared files narrow.
- The maps are tuned once, at the end, by a measurement on GitHub.
- Before any test or build at least 5 GB of memory must be free; tests in 2 processes; wait for a result by a loop, not a fixed sleep. `tests/quality`, `npm ci` and larger batches of tests run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. A deliberate breaking of code is run only with the test that should detect it. Never run the full gate locally (CI on the request is it). One browser at a time, with at least 6 GB free, headless.

## Working copies (word for word from the cycle's rules)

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

## Your section of the plan, word for word

### Slice 31 — the tests of the drawings and of the trees stand without what went

- **Goal:** The tests of the page of the drawings list the signs of the blows and of the two defences, no movement of „Kopnij w łapę”, no signs of the ice and of the cut blow and no shield over a creature; those of the trees of spells, of Wiedza and of the branches in the pick stand without the three branches and with the new descriptions of „Podcięcie”, „Kontra” and „Rozbłysk”: `tests/view/knowledge-trees.test.mjs` still expects „3 gałęzie” of „Kopanie”, while the „5 gałęzi” of „Zbieranie małych przedmiotów” from pull request 311 stay. No code of the product changes; a test that fails for another reason is reported to the orchestrator.
- **Change:** `tests/view/drawings-list.test.mjs` · `tests/view/knowledge-trees.test.mjs` · `tests/view/spell-trees.test.mjs` · `tests/view/branch-picks.test.mjs` · `tests/view/branch-fight-movements.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `tests/view/drawings-list.test.mjs:158-170` the places that change · `tests/view/drawings-list.test.mjs:229-242` the places that change · `tests/view/drawings-list.test.mjs:345-361` the places that change · `tests/view/drawings-list.test.mjs:425-437` the places that change · `.runs/task-cycles/walka-z-zapowiedzia/task.md:64-65` To do, items 6 and 7 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:71-71` To do, item 13 · Foundation entries, rows 9 and 27
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** none
- **Checks:** seen failing first: the files of *Change*; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/view/drawings-list.test.mjs tests/view/knowledge-trees.test.mjs tests/view/spell-trees.test.mjs tests/view/branch-picks.test.mjs tests/view/branch-fight-movements.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 44 · Slice 22 · Foundation entries, rows 9 and 27

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 7 — „Kopnij” samo nie przewraca; robi to „Podcięcie”, a zużywanie sił zwierzęcia zostaje przy kopnięciu. — see the line of the Foundation entries row that names this row
- Settlements to record, row 11 — Unik i kontratak mają na scenie osobne znaki obok znaku ciosu; następna obrona nie dostaje znaku z automatu. — see the line of the Foundation entries row that names this row

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 9 — D-1243, the sign of the blow and the sign of the defence stand side by side over the creature, one sign for a dodge and another for a counterattack, and a later defence gets no sign by itself; the condition keeps the shield and its description says it covers both — D-1243
- Foundation entries, row 27 — D-498, „Kopnij” alone throws nothing over; with „Podcięcie” a creature that was preparing a defence and was hit by „Kopnij” lies through the next round and still deals this round's blow; „Kontra” wounds at each successful dodge; the prices stay — D-498

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:64-65`

6. „Kopnij” zadaje 3, prowokuje obronę i zużywa wytrzymałość zwierzęcia, tyle co jedna obrona. Zwierzęciu, któremu nie starcza na obronę, nie zabiera nic. Niedźwiedź na kopniaka nie oddaje, a wilk może przed nim uskoczyć. „Podcięcie”: zwierzę, które szykowało obronę i zostało trafione kopniakiem, w następnej rundzie leży, czyli nie atakuje i nie broni się. Zapowiedziany cios tej rundy jeszcze zadaje.
7. Zwierzę nie broni się przed czarami ani przed „Rzuć”. „Iskra” zadaje 12 zamiast 6. „Rozbłysk” dostaje nowe działanie: „Iskra” zabiera zwierzęciu wytrzymałość tak samo jak kopniak.

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:71-71`

13. Nad zwierzęciem stoją obok siebie dwa znaki: cios i, gdy ma siły się obronić, znak jego obrony: osobny na unik i osobny na kontratak. Warunek „Przeciwnik szykuje obronę” jest jeden, ma ikonę tarczy, a jego opis mówi, że obejmuje oba znaki.
