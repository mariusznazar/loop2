# Handoff — executor of slice 18

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- **Stage and boundary:** slice 18 of the plan and no other; commit your work; no review, no push.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/executor-18/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-18-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.
- **Every new `tests/sim/*.test.mjs` file** goes into the list `tap.testFiles` of `stryker.config.json` in the same slice, which then holds that file beyond its *Change*; do not turn the list into a pattern.
- **Test processes (changes the limit of 2 given at the start):** with at least 10 GB of memory free, a run of many test files goes in 6 processes, `python .runs/heavy/heavy.py --free 10 -- node --test --test-concurrency=6 …`, one such run at a time; with less free it stays at 2. At the first such run watch the memory: if free falls below 4 GB, or a test fails for time or memory, go back to 3 and say so in the report. Wait for a result with a loop that ends as soon as the test does, not with a fixed `sleep 200`, and meanwhile do what does not depend on the result. The set of tests does not change.
- **node_modules:** do not install them in a working copy that you later remove (the human's rule: nobody deletes node_modules); where a base run needs such a copy, leave the copy and name it as left.

## Your section of the plan, word for word

### Slice 18 — the scene of „Odłup” and „Rozłup”

- **Goal:** At „Odłup” and „Rozłup” the figure goes to the prop of the ore, faces it and works there, as at „Zbierz”; `goalOf` and the turn to the prop take the two kinds. The end shows what the end of a gathering shows: ore that entered the backpack flies its icon from the prop, a miss of „Odłup” shows the cloud of dust; „Rozłup” has no miss. Neither kind counts as taking pieces out of the backpack. The still state under reduced motion follows today’s rules. First failing test: the goal of a craftsman who chips ore is the place at its prop. No map lays ore before slice 20, which makes the walk (task, To do, item 2, and Pictures).
- **Change:** `src/browser/view/scene-actions.ts` · `src/browser/view/scene-gathering.ts` · `src/browser/view/scene-movement.ts` · `tests/view/scene-extraction.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `guidelines/testing.md` · `foundations/decisions.md:14858-14881` D-720 · `foundations/decisions.md:14565-14582` D-365 · `tests/view/scene-timeline.test.mjs:1-60` how the tests make a reading · Foundation entries, rows 32 and 35
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-extraction.test.mjs` · `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/view/scene-timeline.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 7, 11 and 17 · Foundation entries, rows 32 and 35

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 32 — D-720 — the movement at „Odłup” and „Rozłup”, at the prop of the ore — D-720
- Foundation entries, row 35 — D-365 — the icon of ore flies at the end of „Odłup” and „Rozłup” too — D-365

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-720: foundations/decisions.md:14707-14732
- D-365: foundations/decisions.md:14408-14427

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
