# Handoff: executor-23 (Slice 23)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-23-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-23/`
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

### Slice 23 — a turn of a fight lasts one second

- **Goal:** The plan of a fight gives every turn, two in a round, 1000 ms at the pace 1× and as many times less as the pace is faster, instead of dividing the time of the fight among the turns. The time a fight needs on the screen is 1000 ms for each turn still to be shown, divided by the pace; the rate of the clock is the smaller of 1 and the real time left at the usual pace divided by that need. A new pure module `src/browser/view/fight-time.ts` holds this count and a small value that says which turn is being shown and how much of it has passed, with its advance at a reading: after a change of the program in the fight it goes back to the first changed turn, or goes on where that turn's time has not begun, and the rest is shown at full length; after a load or a return to the screen it enters the turn that matches the part of the fight that has passed; a change of the pace takes back no turn. The plan, the clock of Slice 24 and the bars of Slice 42 read this one count. A turn too short to be seen is passed over as today. Where the turns need less than the time left, the last image stands until the end. The run in of the creature stands before the first turn and counts in the need. It leaves these tests failing, each until the slice that owns it: Slice 24 — `tests/view/scene-memory-fight.test.mjs`; Slice 25 — `tests/view/scene-host-fight.test.mjs` · `tests/view/scene-fight-clothes.test.mjs` · `tests/view/scene-timeline-fight.test.mjs` · `tests/view/scene-timeline-view.test.mjs` · `tests/view/scene-fight-end.test.mjs`. Until Slice 24 slows the clock, a long fight is cut off at its end on the screen; the walk is left to Slice 25.
- **Change:** `src/browser/view/fight-time.ts` · `src/browser/view/scene-fight-plan.ts` · `guidelines/coding-browser-module.md` · `tests/view/scene-fight-plan.test.mjs` · `tests/view/scene-fight-plan-changes.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/walka-z-zapowiedzia/task.md:73-73` To do, item 15 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:369-369` To do of the second description, item 15 · Foundation entries, rows 32 and 33
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** none
- **Checks:** written first, failing: `tests/view/scene-fight-plan.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/view/scene-fight-plan.test.mjs tests/view/scene-fight-plan-changes.test.mjs tests/view/scene-fight-frame.test.mjs`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 22 · Foundation entries, rows 32 and 33

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 12 — Tura trwa 1 sekundę przy tempie 1×. — see the line of the Foundation entries row that names this row

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 32 — D-830, a turn lasts 1 second at the pace 1× and as many times less as the pace is faster, two turns a round — D-830
- Foundation entries, row 33 — D-831, a round begins with the announcement, each turn shows its action and the reaction to it, and the creature's announcement stands through both — D-831

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:73-73`

15. Scena pokazuje każdą turę osobno razem z reakcją drugiej strony: wilk uskakuje w pozie, którą ma dziś jego krążenie, a niedźwiedź oddaje ruchem ciosu łapą. Przy nieudanym uniku postać skacze i obrywa, a wilk po prostu przyjmuje cios. Tura trwa 1 sekundę przy tempie 1×, a przy szybszym odpowiednio krócej.

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:369-369`

15. **Nieaktualne: tura trwa 1 sekundę.** Tura trwa na ekranie 1,5 sekundy przy tempie 1×, a przy szybszym tyle razy krócej, ile razy szybsze jest tempo. Zegar gry na ekranie zwalnia, gdy tury potrzebują więcej czasu niż 5 minut gry. Gdy potrzebują mniej, idzie zwykłym tempem, a po ostatniej turze stoi jej ostatni obraz. Po zmianie programu w walce scena wraca do pierwszej zmienionej tury i pokazuje dalsze w pełnej długości. Po wczytaniu gry wchodzi w turę odpowiadającą minionej części walki. Turę zbyt krótką, by ją zobaczyć, scena dalej pomija. Walka dalej kosztuje 5 minut gry, a jej tury są znane od napaści.
