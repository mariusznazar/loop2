# Handoff: executor-24 (Slice 24)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-24-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-24/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The foundation entries of the task are written (commits `852e6852b` and, for the reactions, `35f5c3f51`: D-1260 to D-1264 among them; report `.runs/task-cycles/walka-z-zapowiedzia/reports/foundation-2-report.md` gives each entry by its row of the plan's table). task.md holds two descriptions; its head says which binds.
- Where your section names the walk, walk it as `.the-way/task-cycle/change/walkthrough.md` gives; the limits on tests below do not hold back the walk.

## Current ranges of the foundation entries your Read names (they hold over the ranges in the section)

- D-21: `foundations/decisions.md:6230-6267`
- player-map-run-pace: `foundations/invariants.md:199-214`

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

### Slice 24 — the clock on the screen waits for the turns

- **Goal:** In a fight whose turns need more time than is left, the clock of the map run on the screen passes slower, so that the last turn ends as the fifth game minute does; where they need less it passes as usual. The time a fight needs is 1000 ms for each turn still to be shown, divided by the pace; the rate of the clock is the smaller of 1 and the real time left at the usual pace divided by that need. The value of `src/browser/view/fight-time.ts` of Slice 23, which turn is shown and how much of it has passed, is kept once, in `src/browser/view/state-store.ts` beside the game state, is no part of it and is never saved; the clock (`src/browser/view/clock.ts`), the scene (`src/browser/view/scene-readings.ts`, `src/browser/view/scene-memory.ts`) and later the bars read that one, so that all agree at every moment, also after a change of the program, a change of the pace and a load. The simulation is not changed: a fight still costs 5 game minutes and its turns are known from the attack; the camp and the earning loops go by the real clock as before. A page with no scene, where the canvas cannot be drawn, slows the same. The walk is left to Slice 25.
- **Change:** `src/browser/view/clock.ts` · `src/browser/view/state-store.ts` · `src/browser/view/scene-memory.ts` · `src/browser/view/scene-readings.ts` · `tests/view/fight-clock.test.mjs` · `tests/view/scene-memory-fight.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `src/browser/view/scene-memory.ts:1-175` what the scene keeps · `src/browser/view/scene-memory.ts:505-680` the fight kept · `src/browser/sim/game.ts:659-686` the passing of real time · src/browser/view/fight-time.ts, made in Slice 23 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:369-369` To do of the second description, item 15 · `foundations/invariants.md:199-213` player-map-run-pace · `foundations/decisions.md:6228-6264` D-21 · Foundation entries, row 32
- **Model:** strongest — the clock, the scene and the store have to agree at every change of the program, the pace and the page, and a slip loses or doubles time of the game
- **Risk:** none
- **Checks:** written first, failing: `tests/view/fight-clock.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/view/fight-clock.test.mjs tests/view/clock.test.mjs tests/view/state-store.test.mjs tests/view/scene-memory-fight.test.mjs tests/view/scene-memory.test.mjs tests/view/scene-fight-plan.test.mjs tests/view/scene-fight-plan-changes.test.mjs`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 23 · Foundation entries, row 32

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 12 — Tura trwa 1 sekundę przy tempie 1×. — see the line of the Foundation entries row that names this row

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 32 — D-830, a turn lasts 1 second at the pace 1× and as many times less as the pace is faster, two turns a round — D-830

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:369-369`

15. **Nieaktualne: tura trwa 1 sekundę.** Tura trwa na ekranie 1,5 sekundy przy tempie 1×, a przy szybszym tyle razy krócej, ile razy szybsze jest tempo. Zegar gry na ekranie zwalnia, gdy tury potrzebują więcej czasu niż 5 minut gry. Gdy potrzebują mniej, idzie zwykłym tempem, a po ostatniej turze stoi jej ostatni obraz. Po zmianie programu w walce scena wraca do pierwszej zmienionej tury i pokazuje dalsze w pełnej długości. Po wczytaniu gry wchodzi w turę odpowiadającą minionej części walki. Turę zbyt krótką, by ją zobaczyć, scena dalej pomija. Walka dalej kosztuje 5 minut gry, a jej tury są znane od napaści.
