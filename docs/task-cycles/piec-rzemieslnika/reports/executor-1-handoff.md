# Handoff: executor of slice 1

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, base of your slice 8dd2fa8ed65dc4715ea29b3832002c601d9c35ae
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`; plan: `docs/task-cycles/piec-rzemieslnika/plan.md` (read what your section's *Read* names, not the whole of either)
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/executor-1-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-1/`
- `cycle.md` and the other files of the record directory that this handoff and your section do not name are not yours to read.
- Answers of step 4: trust boundary yes (saved game state; new picture files); irreversible operation no. No spec.

## Your section of the plan (copied word for word from `plan.md`)

### Slice 1 — the mage's runs for ore start with the ore map's own supplies, and six pieces come out

- **Goal:** In a measurement with the mage the runs that bring out the extracted part of a stock start, each run anew, with the stock the instrument brought out for that ore map in the map's own measurement, beside what the runs get today. Only the ore enters the mage's stock; everything else those runs bring is dropped. The runs reported are those for the ore times one more than the runs that stock took, since it is brought out anew before each run; the bound of 100 runs of D-477 stays on the runs for the ore, and the text of the result says how many of the runs went into the supplies. With no extracted part nothing changes. Where the ore map's own stock was not complete, its candidate stays as today. The code goes into `balance/extraction-stock.mjs`; `balance/progression.mjs` holds 778 code lines of the 800 of D-425 and takes at most 15 more. First failing test: on trial maps an ore run that solves nothing from an empty chest brings ore with the map's own supplies, its report counts the supply runs, and the mage's chest holds none of the supplies. Then the trial of the task's first point is repeated through the instrument itself on the seeds 1–500 with a made-up program or list of the mage that asks for 6 ore of „Zbocze — żleb” (`slopeGully`), given by an overlay or a script under `.runs/`, never in the game's data. The orchestrator's trial with a throwaway script, `.runs/trial/`, gave 2 ore in 1 run, 6 in 1 run (30 with the 29 runs for the supplies) and 12 in 6. Where the instrument gives no 6 ore within 100 runs, stop here and return that to the orchestrator: the rest of the task then waits. The rules for heavy work hold: every larger batch, build of a copy or measurement goes through `python .runs/heavy/heavy.py -- <command>`, in the background, with at least 5 GB of memory free and at most 2 processes, or 6 processes with `--free 10` where at least 10 GB are free; it is waited for by a loop, not by a fixed sleep; never the full gate.
- **Change:** `balance/extraction-stock.mjs` · `balance/progression.mjs` · `balance/progression-text.mjs` · `tests/balance/extraction-stock.test.mjs` · `guidelines/coding-balance-instrument.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-balance-instrument.md` · `foundations/part_map.md:133-143` balance-tools · `docs/task-cycles/piec-rzemieslnika/task.md:27-27` To do, item 1 · `docs/task-cycles/piec-rzemieslnika/task.md:40-42` To do, item 9 · `docs/task-cycles/piec-rzemieslnika/task.md:64-68` Questions to settle, answer 9 · `foundations/decisions.md:14857-14878` D-477 · `foundations/decisions.md:14991-15008` D-956 · `foundations/decisions.md:14955-14970` D-982 · `foundations/decisions.md:898-915` D-425 · `balance/stock.mjs` · `.runs/trial/trial.mjs` · `.runs/trial/progression.md` · `tests/balance/progression-fixture.mjs` · `foundations/invariants.md:1498-1506` instrument-game-agreement · `foundations/invariants.md:1518-1526` balance-instrument-repeatability · `.claude/skills/loop2-balance/SKILL.md:482-529` The quick and the full measurement · Foundation entries, row 7
- **Model:** strongest — the count of two joined stocks changes and every other count must stay
- **Risk:** none
- **Checks:** `npm test -- tests/balance/extraction-stock.test.mjs` · `npm test -- tests/balance/progression-archetype.test.mjs` · `npm test -- tests/balance/progression-feed.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` · `python -B -m unittest tests.quality.test_function_and_file_size` · the trial of 6 ore on the seeds 1–500 through the instrument
- **Depends on:** Foundation entries, row 7

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 4 — Przejścia po rudę dla maga zaczynają się z zapasem z własnego pomiaru mapy z rudą, a raport dolicza przejścia na ten zapas; zmienia D-956. — D-956

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 7 — D-956 — the runs for the mage's ore start each time with the stock of the ore map's own measurement, and the report adds the runs for that stock — D-956

## Current ranges of the foundation entries (they hold over the ranges above)

- D-425: `foundations/decisions.md:898-916`
- D-477: `foundations/decisions.md:14883-14905`
- D-956: `foundations/decisions.md:15017-15037`
- D-982: `foundations/decisions.md:14981-14997`
- invariant balance-instrument-repeatability: `foundations/invariants.md:1518-1527`
- invariant instrument-game-agreement: `foundations/invariants.md:1498-1507`

## Running things on this computer

Memory is short. Before any tests or build check that at least 5 GB is free; run tests in 6 processes where at least 10 GB is free, else in 2. `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>` (`--free 10` for 6 processes). Wait for a result by a loop, not by a fixed sleep. Never run the full gate (`npm test` with no file named) locally. One browser at a time, headless, with at least 6 GB free.

Where your section leaves the walk through the running product to slice 27, make no walk. Where your slice changes what a user sees and leaves no part of that walk to a later slice, make it as `.the-way/task-cycle/change/walkthrough.md` gives.

## Working copies (copied word for word)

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
