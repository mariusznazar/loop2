# Handoff: executor-42 (Slice 42)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-42-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-42/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The foundation entries of the task are written (commits `852e6852b` and, for the reactions, `35f5c3f51`: D-1260 to D-1264 among them; report `.runs/task-cycles/walka-z-zapowiedzia/reports/foundation-2-report.md` gives each entry by its row of the plan's table). task.md holds two descriptions; its head says which binds.
- Where your section names the walk, walk it as `.the-way/task-cycle/change/walkthrough.md` gives; the limits on tests below do not hold back the walk.

## Screenshots for the day advisor, after your commit

After the rows work, take screenshots from a real fight in the running game (skill `.claude/skills/loop2-play/SKILL.md`; one browser, headless, at least 6 GB of memory free): the mage fighting a wolf and the craftsman fighting a bear, each in the desktop layout and in the phone layout of 360 px. Both rows of strength and the scene are in the picture. A saved game prepared for the test is allowed as the way to reach the fight. Keep the pictures in `.runs/task-cycles/walka-z-zapowiedzia/screenshots/` and name their absolute paths in your report and your final message. Say what you see in them that reads badly (which row is the character's and which the creature's must be clear at first sight; no name or number cut or broken at 360 px).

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

### Slice 42 — bars show the strength of both sides

- **Goal:** In the minutes of a fight a player sees what each side has left. The body row of a character with stamina holds after health the cell „Wytrzymałość” with its whole number and a bar full at the maximum, only in those minutes; a click opens its explanation, what the actions cost and what comes back in a round, with the numbers of the data. The mage's cell „Energia natury” stands as today and changes when it does today. Right under the body row a new row, `src/browser/view/opponent-row.tsx`, names the creature with its health and, only where it has a defence, its stamina, each a number with a bar; the unit is one for both sides and each bar has its own maximum, so 30 of a wolf reads as less than 100 of a character. The values are those of the turn being shown, read from `strengths` and the health of the record (`CombatExchange`: after the character's turn, after the creature's, after the return at the end of the round) at the place that `src/browser/view/fight-time.ts` gives, by one pure function in the new `src/browser/view/fight-strength.ts`; before the first turn they are full, or what the character brought. The row takes no focus, has a name for a reader of the screen and nothing of the bars tells by colour alone. It goes with the fight, at death and completion too. The walk looks at a mage and a craftsman against a wolf, a bear and a fox in both layouts, at 360 px too, and at the page not jumping under the pointer more than the row's own height. The author chose this row on 2026-12-30 with the condition that it reads clearly, and the walk checks each point: at first sight one tells which row is the character's and which the creature's; the creature's name, numbers and bars stand in the style of the character's; at 360 px nothing is cut off and no number breaks; the start and the end of a fight move neither the scene nor a button under the finger. The walk takes screenshots of a real fight on a desktop and on a phone, a mage with the wolf and a craftsman with the bear, keeps them in `reports/` beside the report and names their full paths there. `src/browser/view/body-row.ts` reads the maximum of nature energy from the data itself (found by Slice 35): it reads it through the one place of `src/browser/sim/fight-resources.ts`, as To do 18 asks. `tests/view/world-area.test.mjs:139` still holds the old intro sentence of a fight, so its check at line 279 can no longer fail: take the sentence the view shows now (found by Slice 16).
- **Change:** `src/browser/view/fight-strength.ts` · `src/browser/view/opponent-row.tsx` · `src/browser/opponent-row.css` · `src/browser/index.html` · `src/browser/view/world-area.tsx` · `src/browser/view/body-row.ts` · `src/browser/view/body-row-cells.tsx` · `tests/view/fight-strength.test.mjs` · `tests/view/opponent-row.test.mjs` · `tests/view/body-row-archetype.test.mjs` · `tests/view/world-area.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `src/browser/view/fed-row.tsx` · `src/browser/fed-row.css` · src/browser/view/fight-time.ts, made in Slice 23 · src/browser/sim/fight-resources.ts, made in Slice 35 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:72-72` To do, item 14 · `.claude/skills/loop2-play/SKILL.md:70-114` Operate the game with Playwright CLI · Foundation entries, rows 5, 18, 19, 20 and 21
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** none
- **Checks:** written first, failing: `tests/view/fight-strength.test.mjs`, `tests/view/opponent-row.test.mjs` and the cases of stamina in `tests/view/body-row-archetype.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/view/fight-strength.test.mjs tests/view/opponent-row.test.mjs tests/view/body-row-archetype.test.mjs tests/view/body-row.test.mjs tests/view/body-row-cells.test.mjs tests/view/body-row-explanation.test.mjs tests/view/world-area.test.mjs tests/view/fed-row.test.mjs`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/invariants -p "test_design_token*.py"`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop; one browser at a time, headless, with at least 6 GB free, for the walk of the Goal
- **Depends on:** Slice 24 · Foundation entries, rows 5, 18, 19, 20 and 21

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 5 — D-1264, in the minutes of a fight stamina stands in the body row beside health and leaves it with the fight, and right under the body row stand the health of the creature and, where it has a defence, its stamina, both bars in one unit, each with its own maximum; both follow the turn the scene shows — D-1264
- Foundation entries, row 18 — D-178, the body row of a character without nature energy holds the cell „Wytrzymałość” in the minutes of a fight alone — D-178
- Foundation entries, row 19 — D-337, the cell of stamina stands after health with a bar full at its maximum and with no alarm — D-337
- Foundation entries, row 20 — D-450, the explanation of stamina says what an action costs and what comes back in a round — D-450
- Foundation entries, row 21 — D-311, in the minutes of a fight the row of the creature stands right under the body row — D-311

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:72-72`

14. Zasób postaci stoi przy zdrowiu jako pasek: u maga dzisiejsza energia natury, widoczna jak dziś, a u pozostałych wytrzymałość, widoczna tylko w walce. Wytrzymałość zwierzęcia ma przy jego zdrowiu pasek w tej samej jednostce, z jego własnym maksimum. Zwierzę bez obrony paska nie ma.
