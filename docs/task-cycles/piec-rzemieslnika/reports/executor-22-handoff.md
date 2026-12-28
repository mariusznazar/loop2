# Handoff: executor of slice 22

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, base of your slice 8fbfa56cab4fbbae3a1b57a67f9b190ccfc7e657
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`; plan: `docs/task-cycles/piec-rzemieslnika/plan.md` (read what your section's *Read* names, not the whole of either)
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/executor-22-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-22/`
- `cycle.md` and the other files of the record directory that this handoff and your section do not name are not yours to read.
- Answers of step 4: trust boundary yes (saved game state; new picture files); irreversible operation no. No spec.

## Your section of the plan (copied word for word from `plan.md`)

### Slice 22 — the furnace on the drawing of the map, in the list of tiles and on the map's page

- **Goal:** Names used in every slice: the furnace, „piec”, is `furnace`, its data `FURNACE`; „miecz” is the item `sword`; the skill „Praca przy piecu” is `furnaceWork`; the actions are „Idź — piec” `walkToFurnace`, „Rozpal — piec” `lightFurnace`, „Dołóż do pieca” `feedFurnace`, „Rozdmuchaj — piec” `rekindleFurnace` and „Przekuj” `reforge`; the conditions „Czas palenia pieca” `furnaceLeftBelow` and „Piec tutaj” `awayFromFurnace`; the map „Zbocze — stary piec” is `slopeFurnace`. The drawing of the game map shows the icon of the furnace on its tile from the entry on, also where the tile is not revealed, whose resources stay hidden; no number of minutes on the drawing. The line of its tile in the list of revealed tiles reads „piec — płonie, zostało {n} min”, „piec — zimny”, before the campfire's text. „Teren” of a map's page names the furnace where the map's data hold one, and no other part of the page nor the catalogue gives it the sign „Ktoś tu jest”, which is a person's. First failing test: the furnace on a tile not revealed, with no resource shown there. No map holds a furnace before slice 27, so the running product does not show this change yet: slice 27 walks it, for the requirements To do, item 2.
- **Change:** `src/browser/view/terrain-picture.ts` · `src/browser/view/terrain-drawing.tsx` · `src/browser/view/tile-list.ts` · `src/browser/view/map-lines.ts` · `tests/view/furnace-terrain.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `docs/task-cycles/piec-rzemieslnika/task.md:28-28` To do, item 2 · `foundations/decisions.md:12537-12591` D-19 · `foundations/decisions.md:12179-12200` D-327 · `foundations/decisions.md:7540-7555` D-70 · Foundation entries, rows 1, 27 and 28
- **Model:** same — raised by the orchestrator: the slice reads close to the window of the cheaper model
- **Risk:** none
- **Checks:** `npm test -- tests/view/furnace-terrain.test.mjs` · `npm test -- tests/view/terrain-picture.test.mjs` · `npm test -- tests/view/tile-list.test.mjs` · `npm test -- tests/view/map-lines.test.mjs`
- **Depends on:** Slice 21 · Foundation entries, rows 1, 27 and 28

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Piec stoi na stałym kafelku mapy i gracz widzi go od wejścia, bez odkrywania. — D-993

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — new: a furnace stands on one fixed tile of its map, the same in every map run, and the player sees it from the entry without revealing the tile — entry D-993
- Foundation entries, row 27 — D-327 — „Teren” of the page of a map names the furnace — D-327 — entry D-1000
- Foundation entries, row 28 — D-19 — the furnace on the drawing of the game map, also on a tile not revealed — D-19

## Current ranges of the foundation entries (they hold over the ranges above)

- D-19: `foundations/decisions.md:12587-12626`
- D-70: `foundations/decisions.md:7522-7538`
- D-327: `foundations/decisions.md:12214-12236`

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
