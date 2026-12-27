# Handoff — executor of slice 11

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- **Stage and boundary:** slice 11 of the plan and no other; commit your work; no review, no push.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/executor-11/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-11-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.
- **Every new `tests/sim/*.test.mjs` file** goes into the list `tap.testFiles` of `stryker.config.json` in the same slice, which then holds that file beyond its *Change*; do not turn the list into a pattern.
- **node_modules:** do not install them in a working copy that you later remove (the human's rule: nobody deletes node_modules); where a base run needs such a copy, leave the copy and name it as left.

## Your section of the plan, word for word

### Slice 11 — „Odłup” and „Rozłup” work

- **Goal:** One unit, the new file `src/browser/sim/extraction.ts`, ends both actions: it takes the map run, the material and the skills the map lets act, and gives the new state, the kind of the pickaxe it broke or null, and whether the action succeeded. „Odłup”: one draw from `extractionRandom`, never from the generator of gathering; the chance of the material plus „Pewny cios”; a hit moves 1 ore, 2 with „Bogata żyła”, capped by the tile and by the room of the backpack; every attempt, a miss too, takes 10 uses less „Lekka ręka” from the pickaxe in the main hand through the present wear unit; an attempt with fewer uses left happens as usual and the pickaxe breaks after it. „Rozłup”: no draw, always 2 ore, and it always breaks the pickaxe, whatever uses it has; „Bogata żyła” and „Pewny cios” do nothing to it. Both take the minutes of the material less „Szybki cios”. The branches of gathering do nothing to either. An action an attack interrupts takes no use, no ore and no draw. Practice follows the success the unit gives back: a miss gives none though it changes the state, a hit and a split give 1 each. The ore that enters is counted by the unit of made pieces where the map asks for it. The refusals stand in this file for both, in this order. „Odłup”: „w ręku: nic” or „w ręku: tłuk” by what the hand holds, „tu nie leży ruda”, „plecak pełny”. „Rozłup”: the hand by the same words; „za mało użyć: 10 z 20”; „tu nie leży ruda”, with one on the tile „za mało rudy”; „plecak pełny”, with one free place „za mało miejsca w plecaku: 1 z 2”. Neither takes a pickaxe out of the backpack. The break gives the event of a broken piece, as a gathering gives it. A program can name both kinds wherever `understanding.ts` lists the kinds that name a resource. No material, tool or map is named in the code. The fault marks of D-305 that reckon with what a gathering brings read the amount of an extraction where they read that of „Zbierz”. First failing test: a miss takes 10 uses and gives no practice. From the review of slice 8: `program-check.ts` is a trust boundary and no slice names a test of its refusals for the new targets; a test of this slice holds that the check accepts ore and refuses a resource without extraction for „Odłup” and „Rozłup”, and refuses ore for „Zbierz” and „Obchód”. From slice 10: nothing yet adds chipped or split ore to the record of counted pieces (only „Wytwórz” does); the unit of extraction adds it (spec, decision 2), held by a test.
- **Change:** `src/browser/sim/extraction.ts` · `src/browser/sim/run.ts` · `src/browser/sim/program.ts` · `src/browser/sim/understanding.ts` · `src/browser/sim/rule-faults.ts` · `tests/sim/extraction.test.mjs` · `guidelines/coding-simulation-module.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/testing.md` · `foundations/decisions.md:8531-8552` D-193 · `foundations/decisions.md:8610-8624` D-197 · `foundations/decisions.md:10146-10172` D-380 · `foundations/decisions.md:7996-8067` D-145 · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:40-48` To do, items 2 and 3 · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:60-62` To do, item 4, Rozłupanie · `.runs/task-cycles/wydobycie-rzemieslnika/spec.md:49-59` 2. The unit of extraction in the simulation · `src/browser/sim/gathering.ts` · `src/browser/sim/wear.ts` · `src/browser/sim/made-here.ts` · `tests/sim/hatchet-gathering.test.mjs` · Foundation entries, rows 1, 2, 5, 25 and 29
- **Model:** strongest — the central rule of the change, with an order of effects that is easy to get nearly right
- **Risk:** none
- **Checks:** `npm test -- tests/sim/extraction.test.mjs` · `npm test -- tests/sim/gather.test.mjs` · `npm test -- tests/sim/actions.test.mjs` · `npm test -- tests/sim/rule-faults.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 2, 6, 9 and 10 · Foundation entries, rows 1, 2, 5, 25 and 29

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — new: extraction — what takes ruda, with what, at which cost, chance and practice — D-953
- Foundation entries, row 2 — new: the tree „Wydobycie”, its branches, effects and prices, and what „Rozłup” gives and asks — D-954
- Foundation entries, row 5 — D-136 — second paragraph: extracted pieces beside made ones, in the words the task gives — D-136
- Foundation entries, row 25 — D-145 — the wear of the pickaxe — D-145
- Foundation entries, row 29 — D-380 — the order of reasons of the two actions and of „Naostrz” — D-380

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-305: foundations/decisions.md:11634-11703
- D-193: foundations/decisions.md:8489-8510
- D-197: foundations/decisions.md:8568-8582
- D-380: foundations/decisions.md:10080-10103
- D-145: foundations/decisions.md:8000-8025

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
