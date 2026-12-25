# Handoff: executor-19

The person who asked for this cycle delegated intermediate choices to the orchestrator.

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-rzemieslnika`. Commit your work there, by path, never push.
- Your method is `.the-way/task-cycle/change/SKILL.md`; your variant in its table: "a slice, or the retry of a slice". Read it whole.
- Frozen task: `.runs/task-cycles/mapy-rzemieslnika/task.md`; plan: `.runs/task-cycles/mapy-rzemieslnika/plan.md`. Spec: none. Read of them what this handoff names.
- Start answers: no trust boundary touched, no operation that cannot be undone.
- Report path: `.runs/task-cycles/mapy-rzemieslnika/reports/executor-19-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); where the harness refuses the write, return the whole report as your answer.
- Your directory for working copies: `.runs/executor-19/`.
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

### Slice 19 — The window of the end stays readable on the phone when a map opens many maps

- **Goal:** Since Zbocze opens six maps, the window of its end holds eight buttons, and at 360 × 740 the scrolling part of the report between the title and the buttons is 29 px high (24 px at 360 × 640). After the slice the report is readable on the phone at 360 × 740 and 360 × 640 with these eight buttons: the buttons stay fixed at the bottom, as D-368 gives, and scroll in an area of their own, at most about 30 % of the screen's height, each still reachable and at least 48 px for touch (D-396). The computer layout and a window with few buttons do not change. A test that fails first holds it, as `guidelines/testing.md` gives for a fault only a browser shows. The walk looks at the window with eight buttons at both heights, with the warnings of „Restart” where the window can hold them, and on the computer, and pushes a screenshot of the phone for the request. Where the styleguide or a decision forbids a scrolling area of the buttons, the slice returns the question.
  Settled by the day's advisor in independent mode, not yet confirmed by the project's author: (1) „Restart” and „Zakończ” stand outside the scrolling area, always visible; only the „Otwarte: …” buttons scroll; (2) it shows that there is more to scroll: the last visible button is cut about half, or the area says how many maps opened — where the second needs more than a small change, keep the cut button and build nothing more; (3) with few buttons and on the computer the window looks as today, and every button is reachable by keyboard. Walk it at 360 × 740 after completing Zbocze and on a map that opens one map, and push both screenshots for the request. Where (1) to (3) replace „the buttons stay fixed at the bottom” above, they hold.
- **Change:** `src/browser/run-screen.css` · `tests/browser/` · `guidelines/styleguide-browser-view.md`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/reports/executor-13-report.md` · `foundations/decisions.md` D-368 and D-396 · `foundations/part_map.md` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` the screen of a map run, two layouts, a change is checked in both layouts · `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — a fix of one screen, seen in a browser
- **Risk:** none
- **Checks:** the failing test first, then passing; `npm test -- tests/view/end-window-lines.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; the walk
- **Depends on:** Slice 13

## Passages your section names, word for word



Your report gives each check with its command and exit code, **Unread material** and **Searches not found or unclear** (`none` where nothing), your own-work check as the method gives, **Other places that state what changed**, and a line on working copies. Return the short answer the method gives: status, commits, one line of checks naming what failed or did not run, and the report path.
