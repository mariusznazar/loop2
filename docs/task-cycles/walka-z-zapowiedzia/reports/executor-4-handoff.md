# Handoff: executor-4 (Slice 4)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-4-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-4/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The foundation entries of the task are written (commits `7d12103b9`, `852e6852b` among them). D-96 is narrowed by the new D-1244 and D-327 and D-441 by D-1245.
- Where your section names the walk, walk it as `.the-way/task-cycle/change/walkthrough.md` gives; the limits on tests below do not hold back the walk.

## Current ranges of the foundation entries your Read names (they hold over the ranges in the section)

- D-545: `foundations/decisions.md:4623-4635`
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

### Slice 4 — three branches are gone from the trees

- **Goal:** „Parowanie”, „Kop w łapę” and „Zwinny odskok” (`parry`, `pawKick`, `agileDodge`) leave the data with nothing in their place, and `src/browser/sim/data/former-names.ts` gives each as removed with its name, so a carried tree that held one comes back empty with its points by the rule that already stands (D-545). „Kopanie” no longer grows by „Kopnij w łapę”, and has branches with a number alone. The three players of the balance instrument stop buying `agileDodge`. `tests/sim/paw-kick.test.mjs`, which holds only what goes, is deleted. The action „Kopnij w łapę” stays in the data for one slice with no branch that opens it, until Slice 5. It leaves these tests failing, each until the slice that owns it: Slice 6 — `tests/sim/saved-game.test.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/sim/completed-understanding.test.mjs` · `tests/sim/saved-game-camp.test.mjs` · `tests/sim/saved-game-dish.test.mjs` · `tests/sim/saved-game-extracted-here.test.mjs` · `tests/sim/saved-game-fed.test.mjs` · `tests/sim/saved-game-functions.test.mjs` · `tests/sim/saved-game-made-here.test.mjs` · `tests/sim/saved-game-meal.test.mjs` · `tests/sim/carried-save.test.mjs` · `tests/sim/carried-fields.test.mjs` · `tests/sim/furnace-walk.test.mjs` · `tests/sim/enchanted-piece.test.mjs`; Slice 10 — `tests/sim/counter.test.mjs` · `tests/sim/weakening.test.mjs` · `tests/sim/shield.test.mjs` · `tests/sim/deeper-branches.test.mjs`; Slice 11 — `tests/sim/breastplate.test.mjs` · `tests/sim/throw.test.mjs` · `tests/sim/weapon-powers.test.mjs`; Slice 12 — `tests/sim/tiers.test.mjs` · `tests/sim/spells-data.test.mjs`; Slice 13 — `tests/sim/data.test.mjs` · `tests/sim/skills.test.mjs` · `tests/sim/rule-signs.test.mjs` · `tests/sim/eating-time.test.mjs`; Slice 31 — `tests/view/spell-trees.test.mjs` · `tests/view/knowledge-trees.test.mjs` · `tests/view/branch-picks.test.mjs` · `tests/view/branch-fight-movements.test.mjs`; Slice 32 — `tests/view/character-skills.test.mjs` · `tests/view/scene-picture.test.mjs` · `tests/view/spells-pick.test.mjs` · `tests/view/gear-editor.test.mjs`. In `src/browser/sim/data/skills.ts` „Walka bronią jednoręczną” also loses its thresholds 1270 and 1760 and „Kopanie” its thresholds 170 and 260, so that the points of all levels stay below the cost of the whole tree (D-493, D-495). The walk opens the trees „Kopanie”, „Walka bronią jednoręczną” and „Unik przed ciosem” on Postać in both layouts.
- **Change:** `src/browser/sim/data/skills.ts` · `src/browser/sim/data/branches-without-number.ts` · `src/browser/sim/data/former-names.ts` · `balance/players/edge-daily-best.json` · `balance/players/edge-daily-decent.json` · `balance/players/edge-daily-decent-stock.json` · `tests/sim/former-names.test.mjs` · `tests/sim/paw-kick.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `guidelines/coding-balance-instrument.md` · `src/browser/sim/former-names-lookup.ts` · `src/browser/sim/carried-trees.ts` · `.runs/task-cycles/walka-z-zapowiedzia/task.md:44-50` To do, item 10 · Foundation entries, row 15 · Foundation entries, row 16 · Foundation entries, row 17 · Foundation entries, row 20 · Foundation entries, row 21 · `foundations/decisions.md:4628-4639` D-545 · `foundations/decisions.md:4686-4703` D-549 · `foundations/invariants.md:1448-1456` former-identifiers · `.claude/skills/loop2-play/SKILL.md:31-68` Start the game · `.claude/skills/loop2-play/SKILL.md:70-114` Operate the game with Playwright CLI
- **Model:** same — set at the review of the plan: the slice also walks the running game on two layouts beside its reading
- **Risk:** none
- **Checks:** seen failing first, with the three identifiers gone from the data and not yet in the table of former names: `tests/sim/former-names.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/former-names.test.mjs tests/sim/carried-trees.test.mjs tests/sim/content-identifiers.test.mjs tests/balance/campaign.test.mjs tests/balance/cli.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop; the walk of the Goal
- **Depends on:** Slice 3 · Slice 1 · Foundation entries, row 15 · Foundation entries, row 16 · Foundation entries, row 17 · Foundation entries, row 20 · Foundation entries, row 21

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 10 — „Parowanie”, „Kop w łapę” i „Zwinny odskok” znikają bez zastępstwa. — see the entry of the plan table row that names this row
- Settlements to record, row 11 — „Podcięcie”, „Kontra”, „Rozbłysk”, „Dłuższy szron” i „Kruchy lód” działają jak w punkcie 10. — see the entry of the plan table row that names this row
- Settlements to record, row 13 — Drzewo „Kopanie” może mieć same gałęzie z liczbą. — see the entry of the plan table row that names this row
- Settlements to record, row 15 — „Kontra” otwiera się od poziomu 1 Uniku. — see the entry of the plan table row that names this row
- Settlements to record, row 16 — „Podcięcie” ma jedną rangę za 3 punkty. — see the entry of the plan table row that names this row

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 15 — D-379, „Zwinny odskok” goes; the price of „Rozbłysk” stays — D-379
- Foundation entries, row 16 — D-496, „Zwinny odskok” and „Parowanie” go and „Kontra” stands at level 1 — D-496
- Foundation entries, row 17 — D-498, „Parowanie”, „Kop w łapę” and „Zwinny odskok” are gone with nothing in their place; „Podcięcie” has one rank for 3 points and takes two turns instead of one; „Kontra” wounds only where the dodge avoided a strong blow, at the prices 2, 2 — D-498
- Foundation entries, row 20 — D-770, the tree „Kopanie” is the exception that may hold branches with a number alone — D-770
- Foundation entries, row 21 — D-772, the sentence on „Kop w łapę” goes — D-772

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:44-50`

10. Gałęzie umiejętności:
    - „Parowanie”, „Kop w łapę” i „Zwinny odskok” znikają, a z nimi czynność „Kopnij w łapę” i jej ikona, także rysunek z zadania a private note, jeśli weszło ono wcześniej;
    - „Podcięcie” ma jedną rangę za 3 punkty: kopnięte w osłonie zwierzę traci dwie tury zamiast jednej;
    - „Kontra” rani tylko wtedy, gdy odskok uniknął mocnego ciosu, dalej bez tarczy w ręce, i otwiera się od poziomu 1 zamiast 4;
    - „Dłuższy szron” daje jedną straconą turę więcej za rangę;
    - „Kruchy lód” wzmacnia „Iskrę” w zwierzę, które traci tury, niezależnie od powodu;
    - „Rozbłysk”: „Iskra” trafia także w zwierzę w osłonie, a pierwszeństwo w turze znika.
