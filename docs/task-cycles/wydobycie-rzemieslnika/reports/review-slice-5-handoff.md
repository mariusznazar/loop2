# Handoff — reviewer of slice 5

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/review/SKILL.md`; you review a slice you did not make.
- **Stage and boundary:** review the range 8576dadd..cab538e1 (slice 5 of the plan); read-only, no commit.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/review-slice-5/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/review-slice-5-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.

## What you get beside the slice

- The executor's report: `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-5-report.md`.
- The risk the slice carries: a trust boundary, the saved game (saved-game.ts); check crafted input at it.

## The slice's section of the plan, word for word

### Slice 5 — a tool without a shortening and a number that is fixed

- **Goal:** The data can give a tool no `shortening`, and can mark a number of a piece as fixed. A tool without a shortening draws no such number, „Ostrzejsze narzędzia” does nothing to it, it shortens nothing, and the strict load accepts its piece only with the numbers its data name. A fixed number is drawn by nothing — the generator of pieces does not move for it — and neither the maker’s level nor a branch raises it; `pieceOfKind`, which the balance instrument uses, gives the same number. A kind kept piece by piece has to give each of its numbers either a draw or the mark of fixed, never both or neither. No item of the game uses either yet: slice 6 brings the pickaxe (no shortening) and the whetstone (fixed uses). First failing test: a made-up tool with fixed uses, made by a maker of level 4 with full „Wytrzymałe narzędzia”, has the number of its data.
- **Change:** `src/browser/sim/pieces.ts` · `src/browser/sim/tools.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/saved-game.ts` · `tests/sim/pieces.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `guidelines/coding-saved-game.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/testing.md` · `guidelines/coding-content-data.md` · `guidelines/coding-saved-game.md` · `foundations/decisions.md:15711-15728` D-469 · `foundations/decisions.md:15753-15793` D-471 · `foundations/decisions.md:15795-15806` D-472 · `.runs/task-cycles/wydobycie-rzemieslnika/spec.md:119-127` 8. The pickaxe and the whetstone as data · `src/browser/sim/saved-game.ts:780-905` the numbers of a piece · Foundation entries, rows 19 and 20
- **Model:** same — the shape both tools rest on
- **Risk:** trust boundary — the saved game, `saved-game.ts`
- **Checks:** `npm test -- tests/sim/pieces.test.mjs` · `npm test -- tests/sim/saved-game-pieces.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 2 and 4 · Foundation entries, rows 19 and 20

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 19 — D-469 — pickaxe and whetstone among the kinds kept piece by piece, the mark of sharpening, and the sentence on how many pieces a map run counts, extended to extracted pieces — D-469
- Foundation entries, row 20 — D-472 — a tool without shortening, a fixed number that is not drawn — D-472

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-469: foundations/decisions.md:15556-15575
- D-471: foundations/decisions.md:15600-15640
- D-472: foundations/decisions.md:15642-15657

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
