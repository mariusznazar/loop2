# Handoff: executor-11

The person who asked for this cycle delegated intermediate choices to the orchestrator.

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-rzemieslnika`. Commit your work there, by path, never push.
- Your method is `.the-way/task-cycle/change/SKILL.md`; your variant in its table: "a slice, or the retry of a slice". Read it whole.
- Frozen task: `.runs/task-cycles/mapy-rzemieslnika/task.md`; plan: `.runs/task-cycles/mapy-rzemieslnika/plan.md`. Spec: none. Read of them what this handoff names.
- Start answers: no trust boundary touched, no operation that cannot be undone.
- Report path: `.runs/task-cycles/mapy-rzemieslnika/reports/executor-11-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); where the harness refuses the write, return the whole report as your answer.
- Your directory for working copies: `.runs/executor-11/`.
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

### Slice 11 — The tests of the screens hold the four orders

- **Goal:** The lists and counts of the seven files below hold the four base maps of Slice 7 in their regions and in the order of D-466, with the final numbers of Slice 9: „Las — polana” and „Las — wilczy trop” among Las, „Zbocze — rumowisko” and „Zbocze — przełęcz” among Zbocze, an order written as „4 h · 4 × Toporek do zrobienia” and
  „4 h · komplet do zrobienia”, and six maps opened by Zbocze in the window of the end. No code of the screens changes; a screen that is wrong with a real order goes into the report with its fault. Nothing a user sees changes. After the slice all seven files pass.
  From Slice 7: `tests/view/map-lines.test.mjs:81` and `tests/view/map-catalog.test.mjs:202` and `:765` give the number 29 of the maps.
  From Slice 10: the data now hold 33 maps; `tests/view/order-header.test.mjs:5-6` still says no map of the data holds an order (the header is Slice 13's where it changes the file).
- **Change:** `tests/view/catalog-lines.test.mjs` · `tests/view/map-catalog.test.mjs` · `tests/view/map-lines.test.mjs` · `tests/view/maps-screen.test.mjs` · `tests/view/region-strips.test.mjs` · `tests/view/strip-lines.test.mjs` · `tests/view/end-window-lines.test.mjs`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:139-144` Tests a new map meets · `foundations/decisions.md:12352-12370 D-325` · `foundations/decisions.md:6901-6914 D-466` · Foundation entries, row 7 · `foundations/part_map.md:3-35` browser-view, part map · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-155` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:284-624` the rules after Trust boundaries, Recipes, Examples and Where in code · `guidelines/styleguide-browser-view.md:1797-1841` The screen Mapy · `tests/view/map-page-setup.mjs` · the data of the order maps, the file map-rows-orders.ts beside maps.ts that Slice 7 makes, which has no size at the base
- **Model:** same — the reading is too large for the class below
- **Risk:** none
- **Checks:** `npm test --` with each of the seven files of *Change*, and with `tests/view/maps-record.test.mjs`, `tests/view/order-page.test.mjs` and `tests/view/order-header.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 9

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 7 — 7. D-466, the list of the maps of Las and the order in *Verification*, with the four base maps only; a rung enters in Slice 14, once it passed — D-466

## Passages your section names, word for word


### plan.md, Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 7. D-466, the list of the maps of Las and the order in *Verification*, with the four base maps only; a rung enters in Slice 14, once it passed | decision, changed | the entry in *Decisions in play*, To do, item 10 | Slices 7, 10, 11, 14 |

Your report gives each check with its command and exit code, **Unread material** and **Searches not found or unclear** (`none` where nothing), your own-work check as the method gives, **Other places that state what changed**, and a line on working copies. Return the short answer the method gives: status, commits, one line of checks naming what failed or did not run, and the report path.
