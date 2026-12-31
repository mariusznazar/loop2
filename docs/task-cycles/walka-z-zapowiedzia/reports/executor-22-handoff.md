# Handoff: executor-22 (Slice 22)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-22-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-22/`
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

### Slice 22 — the images of a turn with the signs of the blow and of the defence

- **Goal:** Each instant of a fight on the canvas draws the look of Slice 17: the pose of the announced blow with its sign and beside it the sign of the defence, from the start of the round; the reaction of the other side begins when the action hits and never slows below its own length. A strike or a kick at a wolf that dodged passes it with no hurt, a counterattack hurts the character in its own turn, a jump of the character lets the blow pass or is hit in it. The sign of the defence goes once the creature has no stamina for another in this round, and the sign of the blow when the blow is carried out. The signs and the stars never cover each other or go beyond the frame, at the bear in the closer view too. Under reduced motion the signs stand still over the pictures of the actions and nothing flashes. Before the first round, also in the pause at the first attack, the creature stands in the pose of its first blow with its signs. The page of the drawings shows the two new signs beside the others. It leaves these tests failing, each until the slice that owns it: Slice 31 — `tests/view/drawings-list.test.mjs`. The walk on the running game is left to Slice 25. Draw the signs by the rows `roundSigns(blow, defence)` of `src/browser/sim/data/fight-effects.ts` returns, passing `defence` only while the creature can afford it; drawing `MOVE_SIGNS` directly beside a sign of a defence would overlap them (found by Slice 41). A turn of a character with no feasible action is a step 0 ms long, and `stepsIn` of `src/browser/view/scene-fight-plan.ts` then computes 0/0, so its `ends` is `NaN`, which a change of pace can carry on: fix it, with a test seen failing; `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-17-report.md` gives the fix (found by Slice 17).
- **Change:** `src/browser/view/scene-fight-frame.ts` · `src/browser/view/scene-fight-shown.ts` · `src/browser/drawings/drawings-list.ts` · `tests/view/scene-fight-frame.test.mjs` · `src/browser/view/scene-fight-plan.ts`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `src/browser/view/scene-turn-looks.ts` · `src/browser/sim/data/fight-effects.ts:150-234` the signs · `src/browser/drawings/drawings-list.ts:655-680` the signs on the page · `.runs/task-cycles/walka-z-zapowiedzia/task.md:71-73` To do, items 13 to 15 · Foundation entries, rows 9 and 33
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** none
- **Checks:** written first, failing: `tests/view/scene-fight-frame.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/view/scene-fight-frame.test.mjs tests/view/scene-turn-looks.test.mjs tests/view/fight-effects.test.mjs tests/view/drawings-page.test.mjs tests/view/drawings-motion.test.mjs tests/view/drawings-unit.test.mjs`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 17 · Foundation entries, rows 9 and 33

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 11 — Unik i kontratak mają na scenie osobne znaki obok znaku ciosu; następna obrona nie dostaje znaku z automatu. — see the line of the Foundation entries row that names this row

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 9 — D-1243, the sign of the blow and the sign of the defence stand side by side over the creature, one sign for a dodge and another for a counterattack, and a later defence gets no sign by itself; the condition keeps the shield and its description says it covers both — D-1243
- Foundation entries, row 33 — D-831, a round begins with the announcement, each turn shows its action and the reaction to it, and the creature's announcement stands through both — D-831

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:71-73`

13. Nad zwierzęciem stoją obok siebie dwa znaki: cios i, gdy ma siły się obronić, znak jego obrony: osobny na unik i osobny na kontratak. Warunek „Przeciwnik szykuje obronę” jest jeden, ma ikonę tarczy, a jego opis mówi, że obejmuje oba znaki.
14. Zasób postaci stoi przy zdrowiu jako pasek: u maga dzisiejsza energia natury, widoczna jak dziś, a u pozostałych wytrzymałość, widoczna tylko w walce. Wytrzymałość zwierzęcia ma przy jego zdrowiu pasek w tej samej jednostce, z jego własnym maksimum. Zwierzę bez obrony paska nie ma.
15. Scena pokazuje każdą turę osobno razem z reakcją drugiej strony: wilk uskakuje w pozie, którą ma dziś jego krążenie, a niedźwiedź oddaje ruchem ciosu łapą. Przy nieudanym uniku postać skacze i obrywa, a wilk po prostu przyjmuje cios. Tura trwa 1 sekundę przy tempie 1×, a przy szybszym odpowiednio krócej.
