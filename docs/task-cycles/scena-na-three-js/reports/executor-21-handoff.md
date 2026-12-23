# Handoff: executor of slice 21 — task "Scena na three.js"

You make one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the cycle; questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/change/SKILL.md` — your variant is "a slice, or the retry of a slice". Read it whole, and a file it names only when the step or variant that names it comes.
- Frozen task `.runs/task-cycles/scena-na-three-js/task.md`, spec `spec.md` and plan `plan.md` beside it: read of them what your section's *Read* names (copied below) and no more than you need.
- Slice base: f2d6a36c, branch task/scena-na-three-js. Task base: 32172129.
- Report: `.runs/task-cycles/scena-na-three-js/reports/executor-21-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-21/`
- You do not read `cycle.md` or other files of the record directory beyond those named here.

## Limits on checks

- Run the focused checks of your section. Never run the full gate (`npm test` with no file) or the balance measurement `progression`.
- Node tests may run in the background without asking, one run at a time. Long runs go in the background.
- The trial `(the trial's worktree)` is not saved in git: read only, change and delete nothing there, run nothing that writes there.
- Another session of this computer may run its own start of the game or its tests; stop no process you did not start.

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

## Your section of the plan

### Slice 21 — the tests of the end-of-run window follow the new scene

- **Goal:** The old scene told its end by the end of a CSS animation, and `tests/view/end-window-game.test.mjs` played it by hand; the new one tells it by its host. The cases of the wait of the window run with a host of the test's own that draws, whose time the test moves, and keep what they expect; the case of reduced motion and that of a hidden scene stay; a new case takes the real path, since jsdom gives no WebGL: from the run screen to the open window, with the still picture and the sentence, at a death and at a completion. Only tests change; where one shows a fault of the product, return with it.
- **Change:** `tests/view/end-window-game.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `.runs/task-cycles/scena-na-three-js/task.md:60-60` To do, item 14 · `foundations/decisions.md:12711-12748` D-368 · Foundation entries, rows 2 and 13
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/end-window-game.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slice 20

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — What does the player see where the browser cannot draw the scene? — D-551
- Foundation entries, row 13 — D-532 — D-532

## Current ranges, where they differ from the plan's

- `foundations/decisions.md:12758-12796` D-368 (the plan gives 12711-12748)

## Foundation entries of your *Read*

- row 2: D-551, `foundations/decisions.md:14085-14101`
- row 13: D-532, `foundations/decisions.md:439-455`

## Passages of the task, spec and plan your *Read* names, word for word

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 60-60 — To do, item 14

14. Okno końca wyprawy otwiera się jak dziś, po efekcie śmierci albo rozwiązania. Otwiera się od razu, gdy efekt nie może się skończyć: gdy scena została ukryta w jego trakcie, gdy przeglądarka jej nie rysuje albo gdy obrazki jeszcze się nie wczytały. Scena, która potem wraca, pokazuje ostatni obraz tej chwili i nie odgrywa efektu drugi raz.

