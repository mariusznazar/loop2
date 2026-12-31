# Handoff: executor-43 (Slice 43)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-43-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-43/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The foundation entries of the task are written (commits `852e6852b` and, for the reactions, `35f5c3f51`: D-1260 to D-1264 among them; report `.runs/task-cycles/walka-z-zapowiedzia/reports/foundation-2-report.md` gives each entry by its row of the plan's table). task.md holds two descriptions; its head says which binds.
- Where your section names the walk, walk it as `.the-way/task-cycle/change/walkthrough.md` gives; the limits on tests below do not hold back the walk.

## Current ranges of the foundation entries your Read names (they hold over the ranges in the section)

- rule-state-from-pick: `foundations/invariants.md:1278-1287`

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

### Slice 43 — a rule of a fight says whose turn it works in, and two rules win

- **Goal:** The row of a rule whose action only a fight carries out bears a caption in its right column: „tura zwierzęcia” at „Odskocz” and „Twoja tura” at every other; „Załóż”, which works outside a fight too, and every ordinary rule bear none. The caption comes from the function of Slice 38, stands in `text-label` in the size of a caption, is read by a reader of the screen after the sentence, stands in the lists of the programs, of a copy in a map run and of the rules inside a function, and does not push the sentence out of the row at 360 px. In the minutes of an attack both winners that `ruleSigns` gives stand on the background `rule-winning`, a rule inside a folded function marking its use as today; the plaque „potem” stands at the rule of the character's turn alone. The walk looks at the program „Zawsze → Odskocz; obrona → Kopnij; Zawsze → Uderz; Zawsze → Kopnij” outside a fight and in the pause of an attack, in both layouts. PR 315 (the return from the editing of a rule) is in the branch: the rows of rules carry a change frame and a line of a deletion, and line ranges of `rule-row.tsx` moved; `.runs/task-cycles/walka-z-zapowiedzia/reports/merge-4-report.md` gives the details. `main` with PR 317 is merged: read the line of this slice in the sections „What of PR 317 Slices 18 to 21 must cover” and „Other unmade slices made out of date” of `.runs/task-cycles/walka-z-zapowiedzia/reports/merge-5-report.md`; where this section states version 46 for the new record, 47 holds, and 46 is an older version.
- **Change:** `src/browser/view/rule-row.tsx` · `src/browser/view/function-rows.tsx` · `src/browser/program-panel.css` · `tests/view/rule-turn-caption.test.mjs` · `tests/view/rule-signs.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `src/browser/view/rule-row.tsx:300-330` what a row is given · `src/browser/view/rule-row.tsx:440-720` the row of a rule · `src/browser/program-panel.css:1-60` the head of the stylesheet · the lines of src/browser/program-panel.css that a search for the right column of a row finds · `.runs/task-cycles/walka-z-zapowiedzia/task.md:69-69` To do, item 11 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:75-75` To do, item 17 · `foundations/invariants.md:1278-1286` rule-state-from-pick · `.claude/skills/loop2-play/SKILL.md:70-114` Operate the game with Playwright CLI · Foundation entries, rows 4 and 24
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** none
- **Checks:** written first, failing: `tests/view/rule-turn-caption.test.mjs` and the case of two winners in `tests/view/rule-signs.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/view/rule-turn-caption.test.mjs tests/view/rule-signs.test.mjs tests/view/rule-plaques.test.mjs tests/view/rule-legend.test.mjs tests/view/condition-lines.test.mjs`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/invariants -p "test_design_token*.py"`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop; one browser at a time, headless, with at least 6 GB free, for the walk of the Goal
- **Depends on:** Slice 38 · Slice 26 · Foundation entries, rows 4 and 24

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 9 — Program jest jedną listą reguł: w turze zwierzęcia działa tylko „Odskocz”, w turze postaci pozostałe, a przy regule stoi podpis. — see the line of the Foundation entries row that names this row

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — D-1263, a program is one list of rules: in the character's turn the first feasible rule with an action other than „Odskocz” acts, in the creature's turn the first feasible rule with „Odskocz”, read on the state after the character's turn; a rule of a fight carries a caption that says whose turn it works in — D-1263
- Foundation entries, row 24 — D-309, two rules stand on `rule-winning` in the minutes of an attack: the one the character's first turn picks and the one its defence picks after that turn — D-309

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:69-69`

11. Program zostaje jedną listą reguł. W turze postaci gra bierze pierwszą wykonalną regułę z czynnością inną niż „Odskocz”, a w turze zwierzęcia pierwszą wykonalną regułę z „Odskocz”. Warunki w turze zwierzęcia czytają stan po turze postaci, a zapowiedź obowiązuje do końca rundy. Przy regule walki stoi podpis „Twoja tura” albo „tura zwierzęcia”.

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:75-75`

17. Oznaczenia reguł w minutach napaści pokazują jako wygrywające dwie reguły: tę, którą wybierze pierwsza tura postaci, i tę, którą wybierze jej obrona po tej turze. Wiersz „Potem” nazywa regułę z tury postaci.
