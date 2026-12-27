# Handoff — executor of slice 12

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- **Stage and boundary:** slice 12 of the plan and no other; commit your work; no review, no push.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/executor-12/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-12-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.
- **Every new `tests/sim/*.test.mjs` file** goes into the list `tap.testFiles` of `stryker.config.json` in the same slice, which then holds that file beyond its *Change*; do not turn the list into a pattern.
- **node_modules:** do not install them in a working copy that you later remove (the human's rule: nobody deletes node_modules); where a base run needs such a copy, leave the copy and name it as left.

## Your section of the plan, word for word

### Slice 12 — when the player learns each thing

- **Goal:** Ore that enters the backpack by „Odłup” or „Rozłup” is for the Understanding the event of a thing gathered, as „Przywołaj” is, so it reveals the whetstone and brings „Wytwórz” and „Mam co najmniej” where they are not yet held; a miss brings nothing. So: ore and „Odłup” enter with the revealed tile that holds ore, by exploring or by „Wyczuj”, in one game minute; the tree „Wydobycie” with its branches and „Rozłup” enter with „Odłup”; the pickaxe with the first gathered stone; the whetstone with the first ore in the backpack. The mage who reveals ore learns „Odłup” too. A game saved before the change does not get the pickaxe from a carrying (D-548), only from the next stone gathered. First failing test: the first hit reveals the whetstone. The present test of discoveries holds the pickaxe beside the hatchet. Ore lies on no map before slice 20, which walks these moments (task, To do, item 1 and spec, decision 7).
- **Change:** `src/browser/sim/revealing-events.ts` · `tests/sim/extraction-discovery.test.mjs` · `tests/sim/discovery.test.mjs` · `tests/sim/understanding-order.test.mjs` · `tests/sim/completed-understanding.test.mjs` · `tests/sim/data.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/testing.md` · `foundations/decisions.md:9316-9446` D-121 · `foundations/decisions.md:8572-8586` D-195 · `foundations/decisions.md:4654-4683` D-548 · `.runs/task-cycles/wydobycie-rzemieslnika/spec.md:103-117` 7. When the player learns each thing · `tests/sim/data.test.mjs:2025-2360` what each event reveals · Foundation entries, row 15
- **Model:** same — raised by the orchestrator at the plan's review: its reading stands near the size limit and it shapes data or saved state that later slices build on
- **Risk:** none
- **Checks:** `npm test -- tests/sim/extraction-discovery.test.mjs` · `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/sim/understanding-order.test.mjs` · `npm test -- tests/sim/completed-understanding.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 11 · Foundation entries, row 15

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 15 — D-121 — the moments of spec decision 7 — D-121

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-548: foundations/decisions.md:4654-4683
- D-121: foundations/decisions.md:9292-9363
- D-195: foundations/decisions.md:8530-8544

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
