# Handoff: executor of slice 4

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, base of your slice ca455e5c8d2899257e67b296d48ce8d78d62be01
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`; plan: `docs/task-cycles/piec-rzemieslnika/plan.md` (read what your section's *Read* names, not the whole of either)
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/executor-4-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-4/`
- `cycle.md` and the other files of the record directory that this handoff and your section do not name are not yours to read.
- Answers of step 4: trust boundary yes (saved game state; new picture files); irreversible operation no. No spec.

## Your section of the plan (copied word for word from `plan.md`)

### Slice 4 — saved game version 35 with the furnace

- **Goal:** The saved game takes version 35 (34 today) and the saved map run the field `furnace` that slice 3 brought to the map run: the map run holds `furnace`, null on a map without one, else its tile, `minutesLeft` and `emberMinutesLeft`, both 0 at the start. The strict load asks for it: null exactly on a map whose data place none, else the tile of the map's data and two whole numbers from zero up, embers at most 60 and 0 while the furnace burns. Older saves go on working by the carrying of D-206 and D-546, which closes the map runs of an older version. The version covers everything of saved shape this change brings, the new item, skill, branches, actions and conditions too, and is raised once. The document of version 34 is kept whole in `tests/sim/carried-document-34.mjs`, made as the one of version 33 was. `guidelines/coding-saved-game.md` gets what its steps of a new version ask. First failing test: the document of version 34 is carried and the strict load refuses it as `version`. A furnace in a saved map run is tested on the state of a map without one, and with a wrong one refused; the round trip of a lit furnace is held by slice 27, the first with a map that holds one. Tests left failing: `tests/sim/saved-game.test.mjs` until slice 5.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/carried-document-34.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/sim/carried-fields.test.mjs` · `tests/sim/saved-game-fixture.mjs` · `guidelines/coding-saved-game.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `docs/task-cycles/piec-rzemieslnika/task.md:43-43` To do, item 10 · `foundations/decisions.md:4086-4133` D-206 · `foundations/decisions.md:4594-4610` D-546 · `foundations/invariants.md:1078-1086` save-version · `foundations/invariants.md:1428-1436` saved-game-reader · `src/browser/sim/saved-game.ts:110-145` SAVED_GAME_VERSION · `src/browser/sim/saved-game.ts:1440-1660` the fields of a saved map run
- **Model:** same — the saved state of every player
- **Risk:** trust boundary — the saved game, `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/carried-versions.test.mjs` · `npm test -- tests/sim/carried-fields.test.mjs` · `npm test -- tests/sim/carried-save.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3

## Current ranges of the foundation entries (they hold over the ranges above)

- D-206: `foundations/decisions.md:4086-4134`
- D-546: `foundations/decisions.md:4594-4611`
- invariant save-version: `foundations/invariants.md:1078-1087`
- invariant saved-game-reader: `foundations/invariants.md:1428-1437`
- `src/browser/sim/saved-game.ts:1440-1660` is now about lines 1440-1675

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
