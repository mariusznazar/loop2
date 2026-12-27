# Handoff — executor of slice 4

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- **Stage and boundary:** slice 4 of the plan and no other; commit your work; no review, no push.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/executor-4/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-4-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.

## Your section of the plan, word for word

### Slice 4 — words of a tool that shortens nothing

- **Goal:** The screens read the words of a piece and of the base values of a tool whose data hold no shortening at all as they read one of 0 today: uses alone, no minutes („27 użyć”, never „0 min szybciej”). Today `knowledge-facts.ts` reads `tool.shortening` as always present; slice 5 makes it optional, and that would not compile before this. No item of the game changes its words. First failing test: the words of a made-up tool whose data leave the shortening out. No such tool is in the game yet, so slice 6, which brings the pickaxe, makes the walk of these words; slice 20 makes it for the whetstone.
- **Change:** `src/browser/view/gear-lines.ts` · `src/browser/view/knowledge-facts.ts` · `tests/view/gear-words.test.mjs` · `tests/view/knowledge-facts.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `guidelines/testing.md` · `foundations/decisions.md:15601-15654` D-467 · `.runs/task-cycles/wydobycie-rzemieslnika/spec.md:119-127` 8. The pickaxe and the whetstone as data
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/gear-words.test.mjs` · `npm test -- tests/view/knowledge-facts.test.mjs`
- **Depends on:** Slice 1

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-467: foundations/decisions.md:15480-15499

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
