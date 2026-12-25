# Handoff: executor-12

The person who asked for this cycle delegated intermediate choices to the orchestrator.

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-rzemieslnika`. Commit your work there, by path, never push.
- Your method is `.the-way/task-cycle/change/SKILL.md`; your variant in its table: "a slice, or the retry of a slice". Read it whole.
- Frozen task: `.runs/task-cycles/mapy-rzemieslnika/task.md`; plan: `.runs/task-cycles/mapy-rzemieslnika/plan.md`. Spec: none. Read of them what this handoff names.
- Start answers: no trust boundary touched, no operation that cannot be undone.
- Report path: `.runs/task-cycles/mapy-rzemieslnika/reports/executor-12-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); where the harness refuses the write, return the whole report as your answer.
- Your directory for working copies: `.runs/executor-12/`.
- Do not read `cycle.md` or other files of the record directory beyond those named here. The reconciliation report named in a *Read* is `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md`.
- The ranges of decisions below are those of the worktree now; where a range of code or tests has moved, find it by name.

## Settled by the day's advisor (not yet confirmed by the project's author)

Before the merge the quick `progression` measurement is the one that counts, and the task's limits count quick measurements of every map; `--full` is never run in this cycle. New maps get layouts from pictures the game already has, no new drawing. Each reference program counts only for the archetype it names, and the results of the mage's maps stay the same to the digit: a moved one is a fault of the instrument, never a reason to tune a number.

## Limits of this computer

- Before every run of tests or of a build, check that at least 5 GB of memory are free. Tests run in at most 2 processes at a time.
- `tests/quality`, `npm ci` and larger batches of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. A balance measurement of every map goes the same way.
- The full gate (`npm test` with no file) is not run on this computer.
- Never run a test or a build while a measurement runs in the same worktree, or the other way round: their builds remove each other's `dist`.
- One browser at a time, headless, only with at least 6 GB of memory free. This holds for the walk of your change too.
- The full measurement of the base `c33cc25a` is `.runs/pomiary/full/progression-c33cc25a.txt`.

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


## Your section of the plan, word for word

### Slice 12 — The tests of the scene hold the look of the four orders

- **Goal:** `tests/view/scene-frost-contrast.test.mjs` holds for each of the four base maps of Slice 7 the worst ground of the frost in its four states, measured on screenshots of the built game the way the comment of that file gives, never estimated; `tests/view/scene-look.test.mjs` holds the light each new
  pair of a time and a weather joins into; `tests/view/drawings-list.test.mjs` holds the landscapes the new maps add. Where the frost stands out by less than 3:1 on a map, its layout, time or weather in `src/browser/sim/data/map-rows-orders.ts` or the file of its kind changes, no token does, and the slice says so. After the slice the three files pass.
- **Change:** `tests/view/scene-frost-contrast.test.mjs` · `tests/view/scene-look.test.mjs` · `tests/view/drawings-list.test.mjs`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:131-137` A new map row · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:139-144` Tests a new map meets · `foundations/decisions.md:14167-14180 D-314` · `foundations/decisions.md:14785-14796 D-621` · `foundations/decisions.md:14798-14815 D-622` · `foundations/invariants.md:1357-1365` scene-picture-coverage · `foundations/part_map.md:3-35` browser-view, part map · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-155` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:284-624` the rules after Trust boundaries, Recipes, Examples and Where in code · `guidelines/styleguide-browser-view.md:1797-1841` The screen Mapy · `guidelines/styleguide-browser-view.md:1881-1950` The screen of a map run · `.claude/skills/loop2-scene-art/SKILL.md:6-38` loop2-scene-art · `.claude/skills/loop2-scene-art/SKILL.md:502-604` Landscapes, light and weather, and The still pictures of the kinds of place · `.claude/skills/loop2-play/SKILL.md:6-115` loop2-play to Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:481-645` Check the look of the scene · `.claude/skills/loop2-play/SKILL.md:756-782` End the check, and What this start cannot check · the data of the order maps, the file map-rows-orders.ts beside maps.ts that Slice 7 makes, which has no size at the base
- **Model:** same — colours are measured in a running browser and the reading is large
- **Risk:** none
- **Checks:** `npm test --` with each of the three files of *Change* and with `tests/view/scene-landscape.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 9

## Passages your section names, word for word



Your report gives each check with its command and exit code, **Unread material** and **Searches not found or unclear** (`none` where nothing), your own-work check as the method gives, **Other places that state what changed**, and a line on working copies. Return the short answer the method gives: status, commits, one line of checks naming what failed or did not run, and the report path.
