# Handoff: executor of slice 14

The user delegated this cycle. Worktree (your root, its own branch): .runs/wt-14
Method: .runs/wt-14/.the-way/task-cycle/change/SKILL.md — your variant: "a slice, or the retry of a slice". Read it whole.
Stage boundary: make this slice only, commit on the branch of this worktree, return. Never push, never merge. Questions come to me.
Frozen task: docs/task-cycles/kolejne-mapy-kucharza/task.md · Plan: docs/task-cycles/kolejne-mapy-kucharza/plan.md (read the passages your *Read* names).
cycle.md and other files of the record are not yours to read.
Your directory for working copies: .runs/executor-14/
Report: docs/task-cycles/kolejne-mapy-kucharza/reports/executor-14.md — write the file even where a note says subagents return text: it is the input of task-cycle/remarks_check.py.

## Working copies (copied from the cycle's rules)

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

## Constraints of the person who requested the cycle

- Never run the whole tests/sim or tests/view directory or the whole suite locally; only the test files of this change. No full gate.
- Before any test or build: at least 5 GB of memory and of disk free (wait in a loop, not a fixed sleep), tests in 2 processes. Wait for results with a loop, not a fixed sleep.
- tests/quality and larger batches of tests: in the background through the shared queue `python .runs/heavy/heavy.py -- <command>`.
- Your worktree has no packages: before the first build or test run `python .runs/heavy/heavy.py -- npm ci` in it, in the background, and wait for it.
- Break code on purpose only with the test meant to catch it. One headless browser at a time, at least 6 GB free. A short map measurement goes to GitHub, not to this machine.
- New decisions take numbers from D-1350 to D-1369 only. Commit messages in English.


## Your slice (copied from the plan)

### Slice 14 — the balance instrument brings out the meat that a list asks for

- **Goal:** Only for a list that asks for meat, itself or as an ingredient of a dish: meat counts as the carcasses it is dressed from, by the data of „Opraw”, rounded up, with no branch and no chance; a stock run of a candidate measured with the cook, whose map has a creature that leaves such a carcass, brings out that carcass beside the list „Wynieś” of its program; and the instrument dresses the carcasses of the stock into meat before it cooks the dish. Foundation entries, row 13, gives the rule. A list that asks for no meat, itself or through a dish, keeps its runs, its stock and its numbers: today no program of `tests/sim/reference-programs.mjs` but the one Slice 15 writes asks for any, so the results of the maps that stand now do not move by this rule. The stock of a list with „pemikan” on `wastelandWreck` then holds the meat, the berries, the sticks and the parts of the carrier („nosidło”, which the craftsman makes) out of the runs of one candidate, „Las — wataha”. The parts of this rule go into `craftwork.mjs` and `stock.mjs`, none into `progression.mjs`, which holds about 797 of the 800 lines of code D-425 allows. The cases of `tests/balance/dishes.test.mjs` that list the dishes of the game list the two new ones, and those of `craftwork.test.mjs` that say which maps the cook measures say what holds now: To do, 12, and the second question of the cycle.
- **Change:** `balance/craftwork.mjs` · `balance/stock.mjs` · `balance/character.mjs` · `tests/balance/meat-stock.test.mjs` · `tests/balance/dishes.test.mjs` · `tests/balance/craftwork.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-balance-instrument.md` · `balance/progression.mjs` · `balance/counted-programs.mjs` · `balance/program-needs.mjs` · `src/browser/sim/dressing.ts` · `src/browser/sim/data/item-rows-meat.ts` · `tests/sim/reference-programs.mjs:2405-2620` the programs of the cook · `docs/task-cycles/kolejne-mapy-kucharza/task.md:60-60` To do, 12 · `docs/task-cycles/kolejne-mapy-kucharza/task.md:160-163` Questions carried to cycle · `foundations/decisions.md:16059-16080` D-477 · `foundations/decisions.md:16274-16287` D-1292 · `foundations/decisions.md:6821-6842` D-438 · `foundations/decisions.md:16157-16174` D-982 · `foundations/decisions.md:16261-16272` D-1098 · `foundations/decisions.md:7959-7970` D-1313 · `foundations/invariants.md:1508-1516` instrument-game-agreement · `foundations/invariants.md:1528-1536` balance-instrument-repeatability · `foundations/part_map.md:140-150` balance-tools · Foundation entries, row 13
- **Model:** strongest — the rule has to enter the search of a stock without moving any result that stands, and the measurement of the map rests on it
- **Risk:** none
- **Checks:** written first, failing: `tests/balance/meat-stock.test.mjs`, which holds that a list with a dish of meat is filled from a candidate whose map has wolves, the count of carcasses rounded up, that a candidate with no such creature gives no meat, and that a list without meat gets byte for byte the stock it got before; before each build or test at least 5 GB of memory and of disk free, waited for in a loop, the tests in 2 processes, never a whole directory of tests; `npm test -- tests/balance/meat-stock.test.mjs`; `npm test -- tests/balance/dishes.test.mjs`; `npm test -- tests/balance/craftwork.test.mjs`; `npm test -- tests/balance/progression-feed.test.mjs`; `npm test -- tests/balance/progression-character.test.mjs`; `npm test -- tests/balance/progression.test.mjs`; `npm test -- tests/balance/agreement.test.mjs`; `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_function_and_file_size.py`, in the background; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 5 and 7 · Foundation entries, row 13

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 13 — 13. New, D-1352: how the balance instrument brings out the meat that a list asks for, with a word of it in the last paragraph of D-477

## Foundation entries of your Read, ranges as they stand now

- D-425: foundations/decisions.md:902-920
- D-438: foundations/decisions.md:6821-6843
- D-477: foundations/decisions.md:16109-16131
- D-982: foundations/decisions.md:16207-16225
- D-1098: foundations/decisions.md:16311-16323
- D-1292: foundations/decisions.md:16324-16338
- D-1313: foundations/decisions.md:7999-8012
