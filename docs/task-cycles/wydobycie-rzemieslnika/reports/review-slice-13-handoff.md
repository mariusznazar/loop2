# Handoff — reviewer of slice 13

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/review/SKILL.md`; you review a slice you did not make.
- **Stage and boundary:** review the range 69eb6669..c738f696 (slice 13 of the plan); read-only, no commit.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/review-slice-13/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/review-slice-13-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.
- **Every new `tests/sim/*.test.mjs` file** goes into the list `tap.testFiles` of `stryker.config.json` in the same slice, which then holds that file beyond its *Change*; do not turn the list into a pattern.
- **node_modules:** do not install them in a working copy that you later remove (the human's rule: nobody deletes node_modules); where a base run needs such a copy, leave the copy and name it as left.

## What you get beside the slice

- The executor's report: `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-13-report.md`.
- The risk the slice carries: a trust boundary, the saved game (saved-game.ts); check crafted input at it.

## The slice's section of the plan, word for word

### Slice 13 — the count of extracted pieces keeps the rules of made ones

- **Goal:** Tests, and code only where one of them fails, hold that the count of extracted ore follows the rules of the count of made pieces: a change of rules or rule groups of the copy, a switch of the program and a new map run set it to zero; an edit or a discard of the trip plan alone leaves it (the invariant `trip-plan-progress`); ore used for a whetstone or dropped takes the ore that does not count first and lowers the count only to what the backpack holds; ore brought in from outside never counts; „Rozłup” counts 2; a map that asks for no ore counts none. The reader of a saved game accepts for ore a count from 1 up to the number in the backpack, on a map that asks for it alone, and refuses any other as `shape`, or as today’s rule for made pieces says. First failing test: the count of ore in a saved document above the pieces of the backpack is refused.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/extracted-here.test.mjs` · `tests/sim/saved-game-extracted-here.test.mjs` · `guidelines/coding-saved-game.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/testing.md` · `guidelines/coding-saved-game.md` · `foundations/decisions.md:6479-6519` D-131 · `foundations/decisions.md:7719-7734` D-484 · `foundations/decisions.md:15821-15836` D-474 · `foundations/invariants.md:1027-1035` trip-plan-progress · `foundations/invariants.md:877-885` streak-program-change · `.runs/task-cycles/wydobycie-rzemieslnika/spec.md:86-93` 5. The count of extracted pieces extends the count of made pieces · `tests/sim/made-here-reset.test.mjs` · `tests/sim/made-here-leaves.test.mjs` · `tests/sim/saved-game-made-here.test.mjs` · `tests/sim/order-fixture.mjs` · `src/browser/sim/made-here.ts` · Foundation entries, rows 5, 9, 10, 11 and 36
- **Model:** same — raised by the orchestrator at the plan's review: its reading stands near the size limit and it shapes data or saved state that later slices build on
- **Risk:** trust boundary — the saved game, `saved-game.ts`
- **Checks:** `npm test -- tests/sim/extracted-here.test.mjs` · `npm test -- tests/sim/saved-game-extracted-here.test.mjs` · `npm test -- tests/sim/saved-game-made-here.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 11 · Foundation entries, rows 5, 9, 10, 11 and 36

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 5 — D-136 — second paragraph: extracted pieces beside made ones, in the words the task gives — D-136
- Foundation entries, row 9 — D-131 — the count of extracted pieces is reset as that of made ones — D-131
- Foundation entries, row 10 — D-484 — „Wyrzuć” and the count of extracted pieces — D-484
- Foundation entries, row 11 — D-474 — which piece leaves first, for extracted pieces too — D-474
- Foundation entries, row 36 — trip-plan-progress — an edit of the trip plan alone leaves the count of extracted pieces; its check: the test in `tests/sim/extracted-here.test.mjs` of slice 14, beside the present ones — `trip-plan-progress`

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-131: foundations/decisions.md:6479-6507
- D-484: foundations/decisions.md:7700-7715
- D-474: foundations/decisions.md:15672-15687
- trip-plan-progress: foundations/invariants.md:1027-1035
- streak-program-change: foundations/invariants.md:877-885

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
