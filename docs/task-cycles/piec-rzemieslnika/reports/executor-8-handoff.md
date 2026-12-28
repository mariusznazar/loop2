# Handoff: executor of slice 8

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, base of your slice 02f821796dd7d4b955292f54ae041d6a91f0e632
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`; plan: `docs/task-cycles/piec-rzemieslnika/plan.md` (read what your section's *Read* names, not the whole of either)
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/executor-8-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-8/`
- `cycle.md` and the other files of the record directory that this handoff and your section do not name are not yours to read.
- Answers of step 4: trust boundary yes (saved game state; new picture files); irreversible operation no. No spec.

## Your section of the plan (copied word for word from `plan.md`)

### Slice 8 — the icons of the furnace and of the sword

- **Goal:** The icon `assets/icons/furnace.svg` („Furnace icon”, by Delapouite) and `assets/icons/broadsword.svg` („Broadsword icon”, by Lorc), the two the human chose, stand among the icons in the form each icon has: light shapes with no background. Their sources lie in the main checkout, `.runs/project-refinement/piec/ic/delapouite_furnace.svg` and `ic/lorc_broadsword.svg` beside it: read them there and never change or delete them. The titles, the authors and the change stand in the credits as for the icon of the pickaxe, taken from the icons' own pages; a title in `data/furnace.ts` or in the data of the sword (slices 3 and 7) that differs from its page is corrected. The furnace stands in the section of credits right after the extinguished campfire. Since slice 7 the screens that draw the credits throw `no credit for the icon broadsword`: this slice repairs the 98 page tests of 16 files of `tests/view` (accounts-screen, headquarters-screen, login-card and the others).
- **Change:** `assets/icons/furnace.svg` · `assets/icons/broadsword.svg` · `src/browser/sim/data/icon-credits.ts` · `src/browser/view/credits.ts` · `src/browser/sim/data/furnace.ts` · `tests/view/icon-credits.test.mjs` · `tests/view/icons.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `guidelines/coding-content-data.md` · `docs/task-cycles/piec-rzemieslnika/task.md:54-60` Questions to settle, the drawings · `foundations/decisions.md:5302-5366` D-27 · `foundations/invariants.md:318-328` icon-file-content · `tests/view/icons.test.mjs:378-500` the order of the credits
- **Model:** same — raised by the orchestrator: the slice reads close to the window of the cheaper model
- **Risk:** trust boundary — `assets/icons/**`
- **Checks:** `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/view/icon-credits.test.mjs` · `python -B -m unittest tests.invariants.test_icon_file_content` · `npm test -- tests/view/login-card.test.mjs` · `npm test -- tests/view/page-screens-by-address.test.mjs` · `npm test -- tests/view/headquarters-screen.test.mjs`
- **Depends on:** Slice 7

## Current ranges of the foundation entries (they hold over the ranges above)

- D-27: `foundations/decisions.md:5304-5369`
- invariant icon-file-content: `foundations/invariants.md:318-329`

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
