# Handoff: review of correction 1

The person who requested this cycle has delegated intermediate choices to the orchestrator. Never call an answer of the orchestrator the human's approval.

- **Worktree (work from its root):** `the task's worktree`, branch `task/nastepcy-dzisiejszych-rzeczy`; the pin is `41f4444b`.
- **Method:** read `.the-way/task-cycle/review/SKILL.md` whole.
- **Range:** `0232e292..d82299d2` (two commits of the correction).
- **In place of a findings file:** `reports/correction-1-remarks.md` in `.runs/task-cycles/nastepcy-dzisiejszych-rzeczy/`, the human's remarks, in Polish. They bind.
- **Frozen task:** `task.md` of the same directory; its part two is now due.
- **The author's report:** `reports/correction-author-report.md`; its probes `reports/correction-author-probe/`.
- **Report path:** `reports/correction-review-report.md`. It is the input of the cycle's scripts, so write it as a file.
- **Directory for your working copies:** `.runs/correction-review/`.

## Two questions at start

Trust boundary: yes, `assets/sprite-variants/**` and picture files are files from outside; check crafted input at that boundary. Irreversible operation: no.

## The orchestrator's choice on point 8 (provisional)

The uniqueness is dropped only of the movement of a gathering, and of the movement and held thing of an action outside a fight. Each resource keeps its own prop picture; fight and creature rules stand. Grade it yourself against the remarks.

## What the author left unread

`guidelines/coding-browser-module.md` beyond its file table, `guidelines/testing.md` from about line 155, `guidelines/styleguide-browser-view.md` outside lines 850-897 and 1868-1937 (the author also edited that file by hand, without the method `the-way-maintain-styleguide`). Judge the change against the parts of these that bear on it.

Select your own foundation and guidelines by the parts the change touches (`.the-way/elements/common/way_of_working.md`, "Reading the foundation"; `.the-way/product-guidelines/reading.md`). The drawings are the human's choice alone: rank no variant and recommend none.

## Limits of this computer

At least 5 GB of memory free before tests or a build; at most 2 test processes; larger sets of tests, `tests/quality` and `npm ci` in the background through `python .runs/heavy/heavy.py -- <command>`; no full `npm test` (CI is the gate); one headless browser at a time with at least 6 GB free; end no process you did not start.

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
