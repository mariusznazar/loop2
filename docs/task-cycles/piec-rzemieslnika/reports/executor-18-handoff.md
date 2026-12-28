# Handoff: executor of slice 18

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, base of your slice cf415d2c3f7fe5c2c6f4dc8f04430f909971150d
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`; plan: `docs/task-cycles/piec-rzemieslnika/plan.md` (read what your section's *Read* names, not the whole of either)
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/executor-18-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-18/`
- `cycle.md` and the other files of the record directory that this handoff and your section do not name are not yours to read.
- Answers of step 4: trust boundary yes (saved game state; new picture files); irreversible operation no. No spec.

## Your section of the plan (copied word for word from `plan.md`)

### Slice 18 — the furnace has its picture and its place on the scene

- **Goal:** Names used in every slice: the furnace, „piec”, is `furnace`, its data `FURNACE`; „miecz” is the item `sword`; the skill „Praca przy piecu” is `furnaceWork`; the actions are „Idź — piec” `walkToFurnace`, „Rozpal — piec” `lightFurnace`, „Dołóż do pieca” `feedFurnace`, „Rozdmuchaj — piec” `rekindleFurnace` and „Przekuj” `reforge`; the conditions „Czas palenia pieca” `furnaceLeftBelow` and „Piec tutaj” `awayFromFurnace`; the map „Zbocze — stary piec” is `slopeFurnace`. The furnace is drawn as `assets/sprites/furnace.png`, two frames of 34 × 36, cold and burning, joined from the two drawings of the furnace B the human chose, `.runs/project-refinement/piec/piec-B-zimny.png` and `piec-B-pali.png` beside it, in the main checkout, read there and never changed or deleted. `SCENE_FURNACE` in the data of the scene gives the picture and the place: over no prop and not over the campfire, which may stand on the same tile, near enough for a figure to work at it; where the ground line has no such room it stands farther back. Only the layout of a map with a furnace must keep that place clear, and the helper of the layout rules checks it there; no present layout moves. `README.md` names the origin of the picture. The drawings page shows both frames. First failing test: the place of the furnace meets no prop's nor the campfire's. Tests left failing, where they break: `tests/view/drawings-list.test.mjs`, `tests/view/icons.test.mjs` until slice 19.
- **Change:** `assets/sprites/furnace.png` · `src/browser/sim/data/scene.ts` · `src/browser/drawings/drawings-list.ts` · `README.md` · `tests/view/layout-rules.mjs` · `tests/view/scene-props.test.mjs` · `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-content-data.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `docs/task-cycles/piec-rzemieslnika/task.md:39-39` To do, item 8 · `docs/task-cycles/piec-rzemieslnika/task.md:54-60` Questions to settle, the drawings · `foundations/decisions.md:13968-14033` D-316 · `foundations/decisions.md:14552-14569` D-622 · `foundations/invariants.md:1248-1256` sprite-file-content · `README.md:31-34` First run · `.claude/skills/loop2-scene-art/SKILL.md:565-585` What a layout keeps clear · Foundation entries, rows 30 and 31
- **Model:** same — a drawing and its place judged by eye
- **Risk:** trust boundary — `assets/sprites/**`
- **Checks:** `npm test -- tests/view/scene-props.test.mjs` · `npm test -- tests/view/scene-landscape.test.mjs` · `npm test -- tests/view/scene-fight-places.test.mjs` · `python -B -m unittest tests.invariants.test_sprite_file_content` · `npm run drawings`
- **Depends on:** Slice 17 · Foundation entries, rows 30 and 31

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 30 — D-316 — the furnace on the scene, cold and burning — D-316
- Foundation entries, row 31 — D-622 — the place of the furnace, which the layout of a map with a furnace keeps clear — D-622

## Current ranges of the foundation entries (they hold over the ranges above)

- D-316: `foundations/decisions.md:13994-14052`
- D-622: `foundations/decisions.md:14574-14594`
- invariant sprite-file-content: `foundations/invariants.md:1248-1257`

## Running things on this computer

Memory is short. Before any tests or build check that at least 5 GB is free; run tests in 6 processes where at least 10 GB is free, else in 2. `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>` (`--free 10` for 6 processes). Wait for a result by a loop, not by a fixed sleep. Never run the full gate (`npm test` with no file named) locally. One browser at a time, headless, with at least 6 GB free.

Where your section leaves the walk through the running product to slice 27, make no walk. Where your slice changes what a user sees and leaves no part of that walk to a later slice, make it as `.the-way/task-cycle/change/walkthrough.md` gives.

## Working copies (copied word for word)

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
