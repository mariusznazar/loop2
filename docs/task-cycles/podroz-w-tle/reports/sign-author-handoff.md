# Handoff — sign author (the journey's sign in the menu bar)

You act for the human who asked for this cycle, who delegated intermediate choices to the cycle.
Never label your answers or the orchestrator's as that human's approval. Your questions go to the
orchestrator (return with status `questions`), never to a human.

- Worktree of the task: `the task's worktree`. Another agent writes there at the same time, so **you write in a worktree of your own**: create it with `git worktree add --no-track -b task/podroz-w-tle-sign .runs/sign-author/wt 5e4e7628a`, then `git submodule update --init -- .the-way` inside it, and `npm ci` there through the queue below. Commit on that branch. Do not push. Leave this worktree and its branch in place when you return: the orchestrator merges the branch and removes the copy.
- Method: `.the-way/task-cycle/change/SKILL.md`, read whole; your variant is "a slice, or the retry of a slice", with this handoff in the place of the plan's section (there is no plan; `task-cycle/change/slice.md` applies for the rest).
- Task (read whole): `.runs/task-cycles/podroz-w-tle/task.md`.
- Directory for your working copies: `.runs/sign-author/` of the task worktree.
- Report: `.runs/task-cycles/podroz-w-tle/reports/sign-author-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Do not read `cycle.md` or other files of the record directory except those named here.

## Your part

Point 5 of *To do* and the answers 1 and 3 a, g of *Questions to settle*: what the journey's link in the menu bar says in each state of the journey, its colour, its address, the three waiting texts sticking to the top edge of the window after scrolling (computer and phone 360 × 740), covering nothing that already sticks there (on a phone the tab bar of the screen of a map run stands under the sign), and at the tutorial behaving as the menu bar does (D-529). Which state holds is read from the game state alone; no field is added to the saved game.

Your files: `src/browser/view/screen-address.ts`, `menu-bar.tsx`, `screen-registry.ts` as far as the link needs, the stylesheets for the sticky sign (and the kitchen-sink page if the styleguide asks it), and the tests of that link. The other agent changes the clock, the stores, the run screen's entry, the tutorial's tracker, the `loop2-play` skill and **all foundation entries**: change none of them; where yours cannot do without such a change, say so in your report. So write **no** foundation entry; name in your report what the foundation should say that the task does not already give.

Do not write `journey.paused` or leaving the screen: today leaving the screen pauses the journey, and the other agent removes that.

## Foundation and guidelines to read

- Decisions (`foundations/decisions.md`): D-40, D-43, D-280, D-396, D-529, D-1472, D-118, D-212.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `src/browser/AGENTS.md`.

## The walk and the browser

Walk your part in the running game (`.claude/skills/loop2-play/SKILL.md`, `.the-way/task-cycle/change/walkthrough.md`, `ui_check.md`): headless, one browser at a time, only with at least 6 GB of memory free, computer and phone 360 × 740, and stop your local start when done. You may save game states you prepare to reach a state. Keep the screenshots of the sticky sign in your working directory and name them in your report; the orchestrator publishes them later. Push nothing to any repository.

## Limits on running checks (binding, from the human)

- Before any test or build: at least 5 GB free (memory and disk).
- Tests in 2 processes (`LOOP2_INVARIANT_PROCESSES=2`, and at most 2 for Node's test runner).
- Wait for a result by a loop or the tool's completion, never a fixed sleep.
- Never run the whole set of tests, nor the whole directories `tests/sim` or `tests/view`, and not the full gate: run only the test files that concern your change. The full run is CI's on the request.
- `tests/quality`, `npm ci` and larger batches of tests: always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Deliberately breaking code to prove a test: run it only with the test that is to catch it.

## Public repository

The repository is public. No commit message, file or report names a path or title of a private note; the task document is "the task's note in the author's backlog".
