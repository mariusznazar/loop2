# Handoff — review of the whole change (nowe-mapy-maga)

The person who requested this cycle delegated intermediate choices to the orchestrator. Your answer is
never that person's approval.

- Worktree (work only here): `the task's worktree`, branch `task/nowe-mapy-maga`.
- Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it: the review of the whole change.
  Read-only: change no file of the branch, push nothing.
- Range: `fb26985828655d36cbdae013e6d2fc764928cc7a`..`fa0839a37d1b5df0e0a09bda1d18fe6391765ad3`.
- Frozen task: `.runs/task-cycles/nowe-mapy-maga/task.md` (read whole; Polish).
- Spec and plan: none; one author, no slices.
- Start answers: trust boundary — no; irreversible operation — no.
- You select your own foundation entries and guidelines by the parts of the change.
- Author's reports (both in `.runs/task-cycles/nowe-mapy-maga/reports/`): `author-report.md`, and
  `author-report-2.md`, which replaces parts of the first (15 hides on łowisko, den layout, screenshots).
- Directory for your working copies: `.runs/review-whole/`. Report path:
  `.runs/task-cycles/nowe-mapy-maga/reports/review-whole-report.md` (the file is the input of the
  cycle's scripts, `task-cycle/remarks_check.py` reads it). Do not read `cycle.md` or other files of the
  record directory besides those named here.

## What changed the task after it was written (the person's words and the day advisor acting for them)

- The new combat (PR 319): attack numbers and reference programs of the task are only a starting point,
  chosen anew by measurement. "Pustkowie — głusza" gets a wolf instead of foxes, with its sentences.
  "Kopnij w łapę" is gone; D-1240 to D-1264. New decisions from D-1340. Save version 47, change only if needed.
- The day advisor accepted the screenshots, −22 °C on głusza, its wolf numbers and D-1340, and asked for
  the analysis of the bears, one tried number on łowisko (kept: 15 hides) and a visible sign on the bears map.

## Rules of the person for this work

At least 5 GB free before tests or builds; tests in 2 processes; wait with a loop or blocking watch, never
a fixed sleep; larger test batches, `tests/quality` and `npm ci` in the background through
`python .runs/heavy/heavy.py -- <command>`; break code on trial only with the test
that should detect it; no full gate locally; a browser, if you need one, headless, one at a time, with 6 GB free.
The measurement of all maps (`--full`) is running on GitHub, ordered by the orchestrator; do not order it.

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
