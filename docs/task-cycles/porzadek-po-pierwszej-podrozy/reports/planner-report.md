# Planner report

- Status: done with concerns
- Plan: .runs/task-cycles/porzadek-po-pierwszej-podrozy/plan.md
- Size report: .runs/task-cycles/porzadek-po-pierwszej-podrozy/plan-size.md

## Step one of the cycle: did main move the places of the task's Context?

No. `git fetch origin main`: `git log 62b15e56e..origin/main` is empty. The places checked on the base stand where Context says or within a few lines (`scene-memory.ts` start and fight functions, `scene-fight.ts:159`, `scene-gathering.ts:95`, `run-header.tsx`, `end-window-lines.ts`, `game.ts:872`, `saved-game.ts:2323`, `tile-list.ts:163`, `journey-store.ts:47`, the comment lines of item 7, `journey-body.test.mjs:101`, `journey-clock.test.mjs:106`). Nothing there changes behaviour of the game.

## Concerns

1. Slices 2 and 3 are `too large` by the script and stay so, because the human fixed three slices. Slice 1 fits.
   - Slice 2: 21 files (limit 10), about 261k tokens (limit 150k). A split is possible only as a further slice; items 2 and 3 share `end-window-lines.ts`, so a split would be along items (2), (3), (4 and 5) with dependencies. The orchestrator may do that if the human's division can give way.
   - Slice 3: 6 files, about 264k tokens. Nearly all of it is three stylesheets counted whole (`tokens.css` 155k characters, `styles.css` 90k, `run-screen.css` 59k), each changed in one comment, and the styleguide (162k). Its Read names the ranges; the agent changes these files by search. The real reading is far below the figure.
2. D-289 says „with no target to point at, „nie znasz jeszcze celu”” without naming the map, and the new sentence of D-310 (row 1) gives a journey another reason. Proposed: the sentence of D-310 says it holds in a journey in place of that reason, so the two do not contradict. The task says D-289 stays.
3. Rows 2 and 3 of the plan's *Foundation entries* (D-21, D-164) come from To do 7, not from *Settlements to record*; they are written with row 1 before the slices, so that no slice changes `foundations/decisions.md`. D-21 cites „(D-130)” in its text; if the foundation check wants a relation for a citation once „derives from D-130” goes, the writer of the entry will see it.
4. Acceptance asks for an identical `sweep` before and after: Slice 2 changes `surroundings.ts` and `game.ts`, which the sweep plays. The orchestrator orders that comparison; no slice holds it. Each slice also leaves the walk in a browser out of its checks: Slice 1 shows nothing a player can reach (no real fight in a journey yet); Slice 3 changes a reason a player sees, and its executor's walk of it is what the method of the slice gives.

## Judgments

- `scene-view.tsx` has one owner, Slice 1 (see the plan's Choices). The other files of the slices are disjoint; the slices depend on none of each other.
- The styleguide's order-of-work example (environment, values, screen, states) does not apply: no new token, screen or state. No slice order follows from it, the slices are parallel.
- Models: Slice 2 `same` (sonnet), Slices 1 and 3 `cheaper` (haiku).

## Guidelines

None found missing or uncertain.

## Reach beyond the dispatch

- `.the-way/task-cycle/plan/SKILL.md` names `slice_size.py` and `product-guidelines/reading.md`: both read (the script's head only).
- `src/browser/AGENTS.md`, `guidelines/coding-content-data.md`, `coding.md`: read as the parts need.
- Foundation by search: D-425, D-43, D-830, D-551, D-1473 and neighbours (ranges only, not all read), invariants `simulation-import-cycles`, `simulation-inputs`, `simulation-isolation`, `saved-game-reader`, glossary journey and land.
- `.claude/skills/loop2-balance/SKILL.md`, section „A rebuild of the simulation”, for the proof of no change.

## Working copies

`.runs/planner/` held one small script that edited the plan; both removed (`.runs/planner/edit.py` under the task worktree). A first such script, `.runs/planner-edit.py`, was never created: the call was stopped by a hook before it ran. Nothing remains.

**Unread material:**

- D-130, D-164, D-21, D-310, D-289, D-118, D-1471, D-1040: read whole.
- `guidelines/styleguide-browser-view.md` (not named in the handoff): read only its section headings and the order-of-work example. Each slice's Read names it whole.
- `guidelines/coding-saved-game.md`, `coding-browser-module.md`, `testing.md`, `coding-simulation-module.md`, `coding.md`: read whole.
- `foundations/part_map.md`: read only the entries browser-view and simulation.

**Searches not found or unclear:**

- `view/scene-journey*.ts`: no such file; the journey's scene is the shared scene modules.
- `.the-way/elements/common/way_of_working.md` was not needed and not read.
- `python -B -m unittest tests/invariants/test_simulation_isolation.py` ends in an import error; the file run directly (`python -B tests/invariants/test_simulation_isolation.py`) passes, and the plan gives that form.

## Open questions

none
