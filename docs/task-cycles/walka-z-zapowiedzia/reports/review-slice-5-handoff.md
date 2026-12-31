# Handoff: reviewer of Slice 5 (role `review-slice-5`)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`
- Method of the stage: `.the-way/task-cycle/review/SKILL.md`
- What you review: Slice 5 of the plan, the range `9bb553ebc..4610e12a3`; you made none of it. Read-only: you change no file of the branch
- Answers of the cycle's two questions: the change touches a trust boundary (here `src/browser/sim/program-check.ts`, which take in data from saved documents) — check crafted input there; the task holds an irreversible operation (the carrying of saved games) that the change must only prepare, never perform
- The author's report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-5-report.md`
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what the section's Read names). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/review-slice-5-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/review-slice-5/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The full gate is not run; run only tests named by their file, under the limits below.

## Current ranges of the foundation entries your Read names (they hold over the ranges in the section)

- D-549: `foundations/decisions.md:4681-4699`
- former-identifiers: `foundations/invariants.md:1448-1457`

## Given by the requester

- New decisions take numbers from D-1240 to D-1259.
- A parallel session (variables in functions) takes saved-game version 45; this task takes 46. `src/browser/sim/types.ts` and `src/browser/sim/program-check.ts` may be shared with it: keep the changes there narrow.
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

### Slice 5 — the action „Kopnij w łapę” is gone

- **Goal:** No program, pick or price knows „Kopnij w łapę” (`kickPaw`) any more, and the table of former names says that `kickPaw` became `kick`, so a rule of an older game with it is carried as „Kopnij”, in a function too. Its movement leaves with it. The effect that cut the creature's blows stays unused in `src/browser/sim/combat-spells.ts` until Slice 7, its sign until Slice 17, and the file of its icon until Slice 15. The changes in `src/browser/sim/types.ts` and `src/browser/sim/program-check.ts` are the removal of the member alone. It leaves these tests failing, each until the slice that owns it: Slice 6 — `tests/sim/program-closed-lists.test.mjs` · `tests/sim/gear-wear.test.mjs` · `tests/sim/rule-conditions.test.mjs`; Slice 10 — `tests/sim/combat-discovery.test.mjs`; Slice 9 — `tests/sim/encounters.test.mjs` · `tests/sim/fox.test.mjs`; Slice 12 — `tests/sim/pressure.test.mjs`; Slice 15 — `tests/view/icons.test.mjs` · `tests/view/fight-effects.test.mjs`; Slice 25 — `tests/view/scene-timeline-fight.test.mjs`; Slice 22 — `tests/view/scene-fight-frame.test.mjs`; Slice 17 — `tests/view/creature-movements.test.mjs`; Slice 16 — `tests/view/combat-line.test.mjs`; Slice 30 — `tests/view/program-editor.test.mjs` · `tests/view/rule-pick-view.test.mjs` · `tests/view/rule-picks.test.mjs`; Slice 31 — `tests/view/drawings-list.test.mjs`.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/program.ts` · `src/browser/sim/program-check.ts` · `src/browser/sim/action-kinds.ts` · `src/browser/sim/action-price.ts` · `src/browser/sim/data/action-nouns.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/movements-branches.ts` · `src/browser/sim/data/former-names.ts` · `tests/sim/former-names.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `.runs/task-cycles/walka-z-zapowiedzia/task.md:44-50` To do, item 10 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:56-56` To do, item 16 · Foundation entries, row 10 · Foundation entries, row 13 · `foundations/decisions.md:4686-4703` D-549 · `foundations/invariants.md:1448-1456` former-identifiers
- **Model:** same — set at the review of the plan: the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** trust boundary — `src/browser/sim/program-check.ts` of the part map
- **Checks:** written first, failing: the case in `tests/sim/former-names.test.mjs` that a rule with `kickPaw`, in a program and in a function, is carried as `kick`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/former-names.test.mjs tests/sim/action-targets.test.mjs tests/sim/program-rule-pick.test.mjs tests/sim/program-functions-reading.test.mjs tests/sim/content-identifiers.test.mjs tests/sim/carried-programs.test.mjs`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 4 · Foundation entries, row 10 · Foundation entries, row 13

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 10 — D-150, the sentence on „Kopnij w łapę” goes, that on „Rzuć” stays — D-150
- Foundation entries, row 13 — D-309, the sentence on „Kopnij w łapę” goes; the signs of the first turn know the first announced move — D-309

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:44-50`

10. Gałęzie umiejętności:
    - „Parowanie”, „Kop w łapę” i „Zwinny odskok” znikają, a z nimi czynność „Kopnij w łapę” i jej ikona, także rysunek z zadania a private note, jeśli weszło ono wcześniej;
    - „Podcięcie” ma jedną rangę za 3 punkty: kopnięte w osłonie zwierzę traci dwie tury zamiast jednej;
    - „Kontra” rani tylko wtedy, gdy odskok uniknął mocnego ciosu, dalej bez tarczy w ręce, i otwiera się od poziomu 1 zamiast 4;
    - „Dłuższy szron” daje jedną straconą turę więcej za rangę;
    - „Kruchy lód” wzmacnia „Iskrę” w zwierzę, które traci tury, niezależnie od powodu;
    - „Rozbłysk”: „Iskra” trafia także w zwierzę w osłonie, a pierwszeństwo w turze znika.

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:56-56`

16. Zapis starszej gry jest przenoszony: „Kopnij w łapę” w programach zamienia się w „Kopnij”, a drzewo, w którym kupiono usuniętą gałąź albo drugą rangę „Podcięcia”, wraca puste ze wszystkimi punktami. Powiadomienie po przeniesieniu mówi raz jednym zdaniem, że walka się zmieniła: samo „Uderz” już nie wystarcza, a warunek „Przeciwnik szykuje” pozwala odpowiedzieć na zapowiedź. Zdanie widzi tylko gracz, który zna już jakieś zwierzę, i stoi ono przed zdaniem o przerwanym wytwarzaniu, które jest ostatnie.
