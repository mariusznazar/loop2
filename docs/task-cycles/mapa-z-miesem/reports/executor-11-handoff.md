# Handoff — executor of Slice 11

Stage: `make-change`, method `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".

- Slice base: 8ab2a66dd86b80187e6b2ca6c055fa88db89b65e.
- Report path: `.runs/task-cycles/mapa-z-miesem/reports/executor-11-report.md`
- Your directory for working copies: `.runs/executor-11/`

## Your section of the plan, word for word (`.runs/task-cycles/mapa-z-miesem/plan.md`)

### Slice 11 — the page and catalog tests know „Las — wykrot”

- **Goal:** These tests of the screens that write out the maps, what „Las — wataha” opens or where the wolf lives know „Las — wykrot”, in the order of the data. `scene-frost-contrast.test.mjs` gets the ground of the new map, four colours measured on its scene in the running game in the way the comment of the test gives, and the contrast of 3:1 holds. No assertion is weakened. Slice 12 does the same for the other tests of the screens: To do, 1.
- **Change:** `tests/view/map-lines.test.mjs` · `tests/view/map-catalog.test.mjs` · `tests/view/maps-screen.test.mjs` · `tests/view/scene-frost-contrast.test.mjs` · `tests/view/knowledge-card-facts.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `tests/view/map-lines.test.mjs:38-264` the lists of the maps · `tests/view/map-lines.test.mjs:799-880` the page of Las — rozstaje · `src/browser/sim/data/map-rows-cook.ts` · `.runs/task-cycles/mapa-z-miesem/task.md:27-30` To do, 1 · `foundations/decisions.md:6916-6941` D-466 · `foundations/part_map.md:3-35` browser-view
- **Model:** same — changed by the orchestrator: its class is not the strongest one, so the class below it would read more than 100 000 tokens of tests on the smallest model, where a weakened assertion is the risk
- **Risk:** none
- **Checks:** the failing cases are those that Slice 5 names; before each build or test at least 5 GB of memory free, the tests in 2 processes; `npm test -- tests/view/map-lines.test.mjs`; `npm test -- tests/view/map-catalog.test.mjs`; `npm test -- tests/view/maps-screen.test.mjs`; `npm test -- tests/view/maps-who.test.mjs`; `npm test -- tests/view/scene-frost-contrast.test.mjs`; `npm test -- tests/view/knowledge-card-facts.test.mjs`; `npm test -- tests/view/knowledge-card.test.mjs`; `npm test -- tests/view/knowledge-view.test.mjs`; one headless browser with at least 6 GB of memory free for the measured colours, closed at the end
- **Depends on:** Slices 5 and 7

## What earlier slices left

Since the slice that added the map, `map-lines` and `map-catalog` fail on „Las — wykrot”; since Slice 9 `neverSolves` of `send-lines.ts` answers differently for a mage and a craftsman on that map. `main` (merged at af77faf8b) may have shifted line ranges; find passages by name. The names of the tests that fail on your slice base you measure yourself.

## Current ranges of the foundation entries

The foundation step (commit 2b1479352) moved the lines of `foundations/decisions.md`; these hold in place of the ranges above. It wrote the card's warning as the new D-1331 (row 8; D-327 is unchanged) and the stew in the explanation of health into D-1027 (row 26; D-450 is unchanged).

- foundations/decisions.md:6920-6950 D-466

## Common terms of every dispatch of this cycle

- The person who requested this cycle delegated intermediate choices to the orchestrator. Send questions back to the orchestrator; never ask the human.
- Worktree (work from its root, run nothing from the main checkout): ``. The pinned the-way is its `.the-way`. Product rules: its `AGENTS.md`.
- Base of the task: `main` 396d8ab681d781df26b809694cf650bb1ddcce36, branch `task/mapa-z-miesem`.
- Frozen task: `.runs/task-cycles/mapa-z-miesem/task.md`.
- Step 4: trust boundary yes (saved-game reading files of `simulation`, picture and icon files under `assets/`); irreversible operation no; no open design choice; no reserved choice.
- `cycle.md` and the other files of the record directory are not yours to read unless this handoff names them. Your report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Sketches of the refinement, outside the worktree, read only: `.runs/refine/mapa-z-miesem/` (`zwierzeta-do-wyboru.png` and `zwierzeta.py`: lynx drawings, variant A; `ikony-do-wyboru.png` and `ikony.py`: the icon grids).

### Working copies (word for word from the cycle's skill)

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

### Rules of this computer (from the person who started the cycle; they bind)

- Do not run the whole test set, `npm test`, or the whole directories `tests/sim` and `tests/view` on this computer. Run only the test files that concern your change. A full run is GitHub's: the orchestrator orders it.
- Before every test run and build, check that at least 5 GB of memory is free. Run tests in 2 processes.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Wait for a result by a loop on a condition, never by a fixed sleep.
- Split a `sweep` or any other replay of many seeds into parts and run them side by side.
- A measurement of a map goes to GitHub (`measure-progression.yml`), not to this computer.
- Break code on purpose only together with the test that must catch it.
- Do not run the full gate locally: the CI run on the request is enough.
- A browser: one at a time, headless, with at least 6 GB free.
- Other sessions work beside this one; session `loop2-przebieg-podrozy` takes save version 49. Where this change needs a new save version it takes 50, raised at the end after `main` is merged.
