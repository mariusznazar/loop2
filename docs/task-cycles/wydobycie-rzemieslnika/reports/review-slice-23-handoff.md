# Handoff — reviewer of slice 23

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/review/SKILL.md`; you review a slice you did not make.
- **Stage and boundary:** review the range 6aa0e9ec..39e0220d (slice 23 of the plan); read-only, no commit.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/review-slice-23/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/review-slice-23-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.
- **Every new `tests/sim/*.test.mjs` file** goes into the list `tap.testFiles` of `stryker.config.json` in the same slice, which then holds that file beyond its *Change*; do not turn the list into a pattern.
- **Where you edit:** only files under ``. An absolute path that begins `src` or `.../tests` is the main checkout and is never written.
- **Where the report goes:** into the record of this worktree, `.runs/task-cycles/wydobycie-rzemieslnika/reports/`, never under the main checkout's `.runs/`.
- **Test processes (changes the limit of 2 given at the start):** with at least 10 GB of memory free, a run of many test files goes in 6 processes, `python .runs/heavy/heavy.py --free 10 -- node --test --test-concurrency=6 …`, one such run at a time; with less free it stays at 2. At the first such run watch the memory: if free falls below 4 GB, or a test fails for time or memory, go back to 3 and say so in the report. Wait for a result with a loop that ends as soon as the test does, not with a fixed `sleep 200`, and meanwhile do what does not depend on the result. The set of tests does not change.
- **node_modules:** do not install them in a working copy that you later remove (the human's rule: nobody deletes node_modules); where a base run needs such a copy, leave the copy and name it as left.

## What you get beside the slice

- The executor's report: `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-23-report.md`.
- The risk the slice carries: a trust boundary, assets/** (second drawings of held things); check crafted input at it.

## The slice's section of the plan, word for word

### Slice 23 — a held thing can have variants on the drawings page

- **Goal:** The drawings page shows variants of a thing the hand holds. Today a variant of a thing can name a prop, the campfire or the dust alone, so the variants of the pickaxe, which the task puts on that page, have no place. The reader of the variants takes a held thing by the file name of its picture without the ending, as `held-pickaxe`, with the frames of that picture, and the page draws the variant beside the drawing of the game in the same cell of the group of held things. Variant `B` of the pickaxe is added, a second drawing of the same two frames. First failing test: a variant folder of a held thing is read, and one of an unknown held thing is refused with its name. `tests/view/drawings-list.test.mjs` holds the landscape `slope6` of „Zbocze — żleb” too, which slice 20 brought. From slice 17: `weaponRows` of `src/browser/drawings/clip-rows.ts` keeps only items with `weapon`, so the pickaxe has no row in the drawings page's group of held things; its second drawing stands beside it there. The comment of `dressOf` in `src/browser/view/worn-layers.ts` („only a weapon shows in the hand”) is corrected.
- **Change:** `scripts/drawing-variants.mjs` · `src/browser/drawings/drawings-list.ts` · `tests/drawing-variants.test.mjs` · `assets/sprite-variants/README.md` · `assets/sprite-variants/things/held-pickaxe/B/picture.png` · `tests/view/drawings-list.test.mjs` · `src/browser/drawings/clip-rows.ts` · `src/browser/view/worn-layers.ts`
- **Read:** `guidelines/coding.md` · `guidelines/coding-node-script.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `guidelines/testing.md` · `foundations/decisions.md:6165-6182` D-601 · `src/browser/sim/data/held-things.ts` · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:116-121` Pictures
- **Model:** same — one more kind in a present reader
- **Risk:** trust boundary — `assets/sprite-variants/**`
- **Checks:** `npm test -- tests/drawing-variants.test.mjs` · `npm test -- tests/view/drawings-list.test.mjs` · `npm test -- tests/invariants/test_sprite_file_content.py` · `npm run drawings` and a look at the row of held things
- **Depends on:** Slices 17 and 20

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-601: foundations/decisions.md:6165-6182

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
