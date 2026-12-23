# Handoff: planner

The user delegated the intermediate choices of this task cycle to the orchestrator; no go-ahead here
is the human's approval.

- Worktree (work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/plan/SKILL.md` (read whole). Stage: the plan of slices.
- Frozen task (read whole): `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md`
- Style note (read whole): `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/style.md`
- Task 4's reviewed spec (read; its decisions 2–7 are the precedent this task builds on):
  `git show 30972fbd:docs/task-cycles/wlasny-mag-i-wilk/spec.md`
- Spec for this task: none. The open points were settled by task 4 (below).
- Base: 8bc47261, head of `task/wlasny-mag-i-wilk` (task 4, not merged; its commits are not this
  task's change). Branch `task/wlasny-rzemieslnik-niedzwiedz-i-lis`.
- Report: `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/planner-report.md`
  (the input of `task-cycle/remarks_check.py`). Plan and size report: `plan.md`, `plan-size.md` in
  `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/`.
- Directory for working copies: `.runs/planner/`.
- `cycle.md` and the other files of the record directory are not yours to read unless named here.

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

## Scope of this plan: phase 1 only

*To do* 1–5 of the task: the variants, the materials and scripts they come from, the look on the
drawings page, up to the draft request that waits for the human's choice. Nothing enters the game.
*To do* 6 onwards gets a plan of its own after the choice and after task 4 merges.

Both chosen figures of task 4 exist (mage 2, wolf 3), so all three figures are drawn: three variants
each (Q2). The craftsman also in the kaftan.

## Facts and settled choices

- Places the drawings page reads, with no change of the page: `assets/sprite-variants/characters/craftsman/<label>/`
  and `<label>-kaftan/`, `assets/sprite-variants/creatures/bear/<label>/`, `.../fox/<label>/`
  (`scripts/drawing-variants.mjs`). Labels `1`, `2`, `3`.
- Today's sheets (`src/browser/sim/data/scene.ts`): craftsman idle 4, run 6, bend 6, death 8 frames of
  64×64; bear idle 1, run 5, bite 3, death 4 of 64×64, `sink` 4; fox idle 1, run 4, bite 4, death 4 of
  64×64, `sink` 16. Keep frame sizes and counts, as task 4 did (its spec, decision 6), so that a chosen
  variant enters by moving files; `variant.json` gives `sink` where the feet are not on the bottom row.
- Standing size today: craftsman 15 × 30, bear 59 × 51, fox 55 × 31; the variants are "as today, give or
  take a few pixels" (task 4's Q4). The mage is 25 × 32.
- The craftsman is built as mage 2: six parts, three layers, joined by a script into finished sheets;
  materials in `assets/sprite-sources/craftsman-<label>/`. The directory `craftsman/` there and
  `scripts/craftsman-sprites.mjs` belong to today's craftsman and stay untouched.
  Task 4 built `scripts/mage-materials.mjs` and `scripts/mage-sprites.mjs` for the mage alone. Whether
  to widen them to the craftsman's directories or to add a sibling is yours to propose with a reason;
  do not copy them.
- The parts' names and the drawings' names follow mage 2's `parts.json`, which follows
  `figure-parts.ts` of the task "ruch osobno od rysunku" (its commit 79135d51, another session's branch).
- Bear and fox: finished frames are the drawing, as for the wolf; no separate materials.
- The fox bites and falls by a movement of its own, not by rearranged walk frames.
- A parallel session (task "ruch osobno od rysunku") changes `src/browser/sim/data/{figure-parts,figures,movements}.ts`,
  the scene's view, `src/browser/drawings/*`, `scripts/{drawings,build,static-files}.mjs`, `README.md`,
  `foundations/*`, the guidelines and the scene-art skill. It does not touch `mage-*.mjs`,
  `craftsman-sprites.mjs` or `assets/sprite-sources/`. Keep edits of shared files small.
- No map draws night yet on `main` or on `task/krajobrazy-map`; the last look checks again.
- Decisions of this task, if any is needed, are numbered D-750 to D-769. Phase 1 should need no new
  decision, only what the repository's checks require (part map, test lists, node-script table).
- Both answers at start: trust boundary yes (browser-view: `assets/sprite-variants/**` are files from
  outside); irreversible operation no.
- Models: the human allows nothing above opus. Classes per slice as `plan-task` gives: drawing a figure
  needs design (task 4 drew each on `strongest`); a script change is usually `same` or `cheaper`.
- Running tests: focused Node tests only, at most 3 processes, one run at a time, in the background
  where long; no full local gate (CI on the request is the gate). A browser only one at a time, with at
  least 6 GB of free memory, headless: open no window on the human's screen.
- Wall-clock matters: the human wants the variants soon; do not split finer than the slices need.
