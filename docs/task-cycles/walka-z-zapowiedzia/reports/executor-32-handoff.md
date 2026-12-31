# Handoff: executor-32 (Slice 32)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-32-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-32/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The foundation entries of the task are written (commits `7d12103b9`, `852e6852b` among them). D-96 is narrowed by the new D-1244 and D-327 and D-441 by D-1245.
- Where your section names the walk, walk it as `.the-way/task-cycle/change/walkthrough.md` gives; the limits on tests below do not hold back the walk.

## Current ranges of the foundation entries your Read names (they hold over the ranges in the section)

- none

## Given by the requester

- Creatures will later also react to what the character does; a separate session describes those reactions, and they will be built on this branch. Do not tune the numbers of the creatures, and leave the kinds of a move and the record of a turn open to additions.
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

### Slice 32 — the tests of the trees on Postać and in Wiedza stand without what went

- **Goal:** The tests of the trees on Postać and in Wiedza stand without „Parowanie”, „Kop w łapę” and „Zwinny odskok”, with „Kontra” at level 1 and „Podcięcie” with one rank for 3 points, and Wiedza lists the new condition; `tests/view/scene-picture.test.mjs` takes another action where it named the removed one. No code of the product changes.
- **Change:** `tests/view/scene-picture.test.mjs` · `tests/view/character-skills.test.mjs` · `tests/view/knowledge-lines.test.mjs` · `tests/view/spells-pick.test.mjs` · `tests/view/gear-editor.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `tests/view/scene-picture.test.mjs:462-478` the places that change · `.runs/task-cycles/walka-z-zapowiedzia/task.md:44-51` To do, items 10 to 11
- **Model:** same — set at the review of the plan: the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** none
- **Checks:** seen failing first: the files of *Change*; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/view/scene-picture.test.mjs tests/view/character-skills.test.mjs tests/view/knowledge-lines.test.mjs tests/view/spells-pick.test.mjs tests/view/gear-editor.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 4 · Slice 5 · Slice 7

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:44-51`

10. Gałęzie umiejętności:
    - „Parowanie”, „Kop w łapę” i „Zwinny odskok” znikają, a z nimi czynność „Kopnij w łapę” i jej ikona, także rysunek z zadania a private note, jeśli weszło ono wcześniej;
    - „Podcięcie” ma jedną rangę za 3 punkty: kopnięte w osłonie zwierzę traci dwie tury zamiast jednej;
    - „Kontra” rani tylko wtedy, gdy odskok uniknął mocnego ciosu, dalej bez tarczy w ręce, i otwiera się od poziomu 1 zamiast 4;
    - „Dłuższy szron” daje jedną straconą turę więcej za rangę;
    - „Kruchy lód” wzmacnia „Iskrę” w zwierzę, które traci tury, niezależnie od powodu;
    - „Rozbłysk”: „Iskra” trafia także w zwierzę w osłonie, a pierwszeństwo w turze znika.
11. Warunek „Przeciwnik szykuje” z wyborem „zwykły cios”, „mocny cios” albo „osłonę” jest w programie. Jest spełniony, gdy zwierzę zapowiedziało w tej turze ruch tego rodzaju. Poza walką i w turze, którą zwierzę traci, nie jest spełniony żaden z trzech. Nowy warunek zaczyna od „zwykły cios”, pierwszego na liście.
