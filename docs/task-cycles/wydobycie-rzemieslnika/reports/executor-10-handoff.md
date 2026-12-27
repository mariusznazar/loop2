# Handoff — executor of slice 10

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- **Stage and boundary:** slice 10 of the plan and no other; commit your work; no review, no push.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/executor-10/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-10-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.
- **Every new `tests/sim/*.test.mjs` file** goes into the list `tap.testFiles` of `stryker.config.json` in the same slice, which then holds that file beyond its *Change*; do not turn the list into a pattern.
- **node_modules:** do not install them in a working copy that you later remove (the human's rule: nobody deletes node_modules); where a base run needs such a copy, leave the copy and name it as left.

## Your section of the plan, word for word

### Slice 10 — a map can ask for pieces extracted on it

- **Goal:** The solving condition in the data of a map can hold a requirement of extracted pieces: one material and a number. A condition holds made pieces or extracted pieces, never both, by the type or by the check of the data; the material has to carry the property of extraction. A rung takes the requirement from its opener with a number of its own, by the rules made pieces follow. `askedItems` gives the asked material too, so the one record of counted pieces of the map run, `madeHereCounts`, holds it with the rules it has; the saved field keeps its name. A new question beside `couldEverMake`, `couldEverExtract`, says whether predispositions, without the skills the map suppresses, open an action that takes a material by extraction; it looks at no branch and no tool. No map of the game asks for ore yet; slice 15 brings the count to the solving and the screens. First failing test: `askedItems` of a made-up map that asks for ore; then a condition with both refused; the mage false and the craftsman true, and false where the map suppresses „Wydobycie”.
- **Change:** `src/browser/sim/data/map-defs.ts` · `src/browser/sim/data/maps.ts` · `src/browser/sim/made-here.ts` · `src/browser/sim/understanding.ts` · `tests/sim/extracted-here-data.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/testing.md` · `guidelines/coding-content-data.md` · `foundations/decisions.md:6664-6694` D-136 · `foundations/decisions.md:9261-9314` D-120 · `.runs/task-cycles/wydobycie-rzemieslnika/spec.md:86-101` 5 and 6. The count of extracted pieces, and the rule panel · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:73-73` To do, item 6 · `tests/sim/order-fixture.mjs` · `tests/sim/laid-map.mjs` · `tests/sim/order-making.test.mjs` · Foundation entries, row 5
- **Model:** same — the shape the map and the screens read
- **Risk:** none
- **Checks:** `npm test -- tests/sim/extracted-here-data.test.mjs` · `npm test -- tests/sim/made-here.test.mjs` · `npm test -- tests/sim/order-data.test.mjs` · `npm test -- tests/sim/order-making.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 9 · Foundation entries, row 5

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 5 — D-136 — second paragraph: extracted pieces beside made ones, in the words the task gives — D-136

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-136: foundations/decisions.md:6645-6675
- D-120: foundations/decisions.md:9237-9290

Ranges of code and test files are as of the base commit; earlier slices may have moved them, so find a passage by the name the section gives.

## Working copies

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

## Rules of the human for this cycle

- Never remove `node_modules`, or any directory you did not make; never touch `.runs/worktrees/martwa-strefa-proba` or `.runs/worktrees/pakowanie-proba`.
- Before any test or build, at least 5 GB of memory must be free; at most 2 test processes at once; `tests/quality`, `npm ci` and larger test batches always in the background through `python .runs/heavy/heavy.py -- <command>`; no full gate locally.
- Do not read `cycle.md` or other agents' files in the record directory, save those this handoff names.
- Heavy runs of the balance instrument and of the cycle's trial script count as test batches: run them through the same queue, in the background, at most 2 worker processes at once per run.
- One browser at a time, headless, only with at least 6 GB of memory free.
