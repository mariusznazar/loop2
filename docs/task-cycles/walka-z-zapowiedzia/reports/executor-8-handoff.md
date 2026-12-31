# Handoff: executor-8 (Slice 8)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-8-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-8/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The foundation entries of the task are written (commits `7d12103b9`, `852e6852b` among them). D-96 is narrowed by the new D-1244 and D-327 and D-441 by D-1245.
- Where your section names the walk, walk it as `.the-way/task-cycle/change/walkthrough.md` gives; the limits on tests below do not hold back the walk.

## Current ranges of the foundation entries your Read names (they hold over the ranges in the section)

- D-427: `foundations/decisions.md:15447-15465`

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

### Slice 8 — the reference programs answer the announced move

- **Goal:** The reference programs of every map with fights (`tests/sim/reference-programs.mjs`) gain rules for a strong blow and for a guard, written with „Przeciwnik szykuje” and what the character of the program has: „Odskocz” at a strong blow, „Kopnij” or a spell that acts through a guard at a guard, a strike otherwise; what a program is best at besides the fight stays. The new `tests/sim/fight-losses.test.mjs` holds the measure of To do 17: for each creature apart, with the same gear and no healing, the health that today's best program of a fight loses on the base 3d32afc5d against what the new good program loses, the new loss no larger. The losses of the base are counted by the executor in a copy of the base in its own directory and stand in the test as numbers with their source. Where the start numbers do not pass, the executor corrects none: it reports the losses, `tests/sim/fight-losses.test.mjs` stays failing until Slice 9, and Slice 9 corrects. After this slice the orchestrator orders two quick measurements on GitHub, one on the branch and one on `main` at the base, with the same flags: `gh workflow run measure-progression.yml --ref <branch> -f flags="--maps forestDeep,forestPack,forestDeep2,forestDeep3,forestDeep4,forestClearcut,forestClearcut2,wastelandDen,wastelandDen2,slope,slopeRidge,slopeRidge2,slopeRidge3,slope2,slope3,forestGlade,forestGlade2,slopeScree,slopeScree2,slopePass,slopePass2,forestWolfTrail,forestWolfTrail2,slopeGully,slopeGully2,slopeFurnace,slopeLong,slopeForge,forestLair,forestRavine,deadZone,deadZone2,deadZone3,forestRavine2,forestRavine3,forestPack2,forestPack3"`; Slice 9 takes both results. The report of the slice names the maps whose program needs a branch the character may not have.
- **Change:** `tests/sim/reference-programs.mjs` · `tests/sim/fight-losses.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `guidelines/coding-balance-instrument.md` · `src/browser/sim/combat.ts` · `src/browser/sim/data/creatures.ts` · `.claude/skills/loop2-balance/SKILL.md:272-469` What a reference program names · `.claude/skills/loop2-balance/SKILL.md:522-592` The quick and the full measurement · `.claude/skills/loop2-balance/SKILL.md:609-662` A measurement on GitHub · `.runs/task-cycles/walka-z-zapowiedzia/task.md:29-35` To do, item 2 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:57-57` To do, item 17 · Foundation entries, row 1 · `foundations/decisions.md:15404-15421` D-427
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads about 140 000 tokens and then has to make its change
- **Risk:** none
- **Checks:** written first, seen failing with the old programs: `tests/sim/fight-losses.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/program-world-reference.test.mjs tests/sim/rule-faults-reference.test.mjs tests/sim/fight-turns.test.mjs tests/balance/measured-archetype.test.mjs tests/balance/gear.test.mjs`; the result of `tests/sim/fight-losses.test.mjs` stands in the report, passed or failed; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 7 · Foundation entries, row 1

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Zwierzę powtarza stały ciąg ruchów z danych, bez losowania; ruch jest zwykłym ciosem, mocnym ciosem albo osłoną. — see the entry of the plan table row that names this row

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-1240, a creature repeats one fixed sequence of moves from the game's data, with no draw and no condition, from its first move in every fight; a move is an ordinary blow, a strong blow or a guard; the numbers of the three creatures — D-1240

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:29-35`

2. Zwierzę powtarza w kółko stały ciąg ruchów z danych gry, bez losowania i bez warunków, od pierwszego ruchu w każdej walce. Liczby startowe:

   | Zwierzę | Zdrowie | Ciąg ruchów |
   |---|---|---|
   | wilk | 36 | ugryzienie 6 (zwykły cios) → skok 16 (mocny cios) → krąży (osłona) |
   | niedźwiedź | 90 | cios łapą 9 (zwykły cios) → cios łapą 9 (zwykły cios) → przygniecenie 30 (mocny cios) |
   | lis | 48 | ukąszenie 9 (zwykły cios) → uskakuje (osłona) |

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:57-57`

17. Programy wzorcowe map z walką dostają reguły na mocny cios i osłonę. Szybki pomiar tych map przechodzi przed scaleniem, a liczby z punktu 2 są poprawione tak, by dobry program tracił w walce najwyżej tyle, co dziś: osobno dla każdego zwierzęcia, tym samym sprzętem, bez leczenia, dzisiejszy najlepszy program wobec nowego.
