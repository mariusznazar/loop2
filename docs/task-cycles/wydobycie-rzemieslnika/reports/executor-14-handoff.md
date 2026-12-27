# Handoff — executor of slice 14

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- **Stage and boundary:** slice 14 of the plan and no other; commit your work; no review, no push.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/executor-14/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-14-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.
- **Every new `tests/sim/*.test.mjs` file** goes into the list `tap.testFiles` of `stryker.config.json` in the same slice, which then holds that file beyond its *Change*; do not turn the list into a pattern.
- **node_modules:** do not install them in a working copy that you later remove (the human's rule: nobody deletes node_modules); where a base run needs such a copy, leave the copy and name it as left.

## Your section of the plan, word for word

### Slice 14 — „Naostrz” sharpens the pickaxe, and the whetstone stands in for a stone

- **Goal:** „Naostrz — kilof” works on the pickaxe in the main hand and gives it 20 uses back; the hatchet in a pocket keeps the number its data give today. `mending.ts` finds the piece in the place the data of the target name, a pocket or the main hand, never in the backpack; the uses given back stand at the target. The branch „Ostrzenie” opens both. The refusal for the pickaxe, first that holds: „w ręku: nic” or „w ręku: tłuk”; „za małe zużycie: {n} z 20 użyć”; „brakuje 1 × kamień”, which names the stone alone. The hatchet keeps „w kieszeni: nic”. The whetstone carries a mark of its own in the data: it stands in for the piece „Naostrz” would use up. „Naostrz” takes a stone from the backpack; only where it holds none does it take one use of the whetstone that came there first; one at its last use leaves the backpack, with the event of a broken piece. One sharpening gives the same uses back and takes the same time either way. The descriptions of the branch and of the action name both tools and the whetstone. No name of an item stands in the code. First failing test: with a stone and a whetstone in the backpack the stone goes and the whetstone keeps its uses. The product shows „Naostrz — kilof” from this slice on, so its walk is made here: on a map with stones the sharpening of a worn pickaxe, its refusals and the new descriptions, in both layouts, one headless browser at a time with at least 6 GB of memory free. The sharpening with a whetstone (task, To do, item 5) is walked by slice 20.
- **Change:** `src/browser/sim/mending.ts` · `src/browser/sim/landing.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/branches-of-making.ts` · `tests/sim/mending.test.mjs` · `tests/sim/whetstone.test.mjs` · `tests/sim/data.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/testing.md` · `guidelines/coding-content-data.md` · `foundations/decisions.md:15868-15885` D-561 · `foundations/decisions.md:9032-9055` D-562 · `foundations/decisions.md:10146-10172` D-380 · `foundations/decisions.md:15368-15386` D-451 · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:49-49` To do, item 3, Naostrz — kilof · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:66-70` To do, item 5 · `.runs/task-cycles/wydobycie-rzemieslnika/spec.md:119-127` 8. The pickaxe and the whetstone as data · `src/browser/sim/wear.ts` · `src/browser/sim/tools.ts` · `tests/sim/data.test.mjs:765-810` the actions the branches open · `tests/sim/data.test.mjs:1957-1991` the branches of making · `.claude/skills/loop2-play/SKILL.md:31-256` Start the game, Operate the game with Playwright CLI, Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · Foundation entries, rows 3, 16, 18, 19, 21, 22 and 29
- **Model:** same — one unit, two places
- **Risk:** none
- **Checks:** `npm test -- tests/sim/mending.test.mjs` · `npm test -- tests/sim/whetstone.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 6, 8 and 12 · Foundation entries, rows 3, 16, 18, 19, 21, 22 and 29

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — new: the whetstone — first thing of ore, a fixed number of sharpenings, used only where no stone is held — D-955
- Foundation entries, row 16 — D-451 — „Naostrz” and the hand; the whetstone from the backpack — D-451
- Foundation entries, row 18 — D-457 — an empty hand takes no pickaxe by „Odłup”, „Rozłup” or „Naostrz” — D-457
- Foundation entries, row 19 — D-469 — pickaxe and whetstone among the kinds kept piece by piece, the mark of sharpening, and the sentence on how many pieces a map run counts, extended to extracted pieces — D-469
- Foundation entries, row 21 — D-561 — „Naostrz” for the pickaxe, stone before whetstone — D-561
- Foundation entries, row 22 — D-562 — „Ostrzenie” for both tools; which branches of making act on the pickaxe and none on the whetstone’s uses — D-562
- Foundation entries, row 29 — D-380 — the order of reasons of the two actions and of „Naostrz” — D-380

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-561: foundations/decisions.md:15719-15738
- D-562: foundations/decisions.md:8989-9012
- D-380: foundations/decisions.md:10080-10103
- D-451: foundations/decisions.md:15242-15259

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
