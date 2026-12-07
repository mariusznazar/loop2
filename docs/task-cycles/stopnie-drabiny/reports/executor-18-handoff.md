# Handoff: the executor of Slice 18 of the task `stopnie-drabiny` (the region counter of the screen Mapy takes the new maps)

You are the executor of one slice of a planned change in a task cycle of the-way. The person who
requested the cycle has delegated intermediate choices to the orchestrator; nothing here is that
person's approval of an open question. If a value of the slice does not pass your own arithmetic,
say so in the report instead of fitting the code to it.

## Where and how

- Worktree: `the worktree's root` (branch `task/stopnie-drabiny`).
  Work from its root. Slice base: `59242833`. The pinned the-way is `.the-way`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole; your variant is
  "a slice, or the retry of a slice". Read a file it names only when the step that names it comes.
- Frozen task: `.runs/task-cycles/stopnie-drabiny/task.md`; plan: `.runs/task-cycles/stopnie-drabiny/plan.md`;
  no spec. Answers of the cycle's step 4: trust boundary no; irreversible operation no.
- Commit your work on the branch by path (`git add <file> ...`; never `git add -A`, `.` or `commit -a`);
  commit messages in English like the repository's.
- Your directory for working copies: `.runs/executor-18/`. Report: `.runs/task-cycles/stopnie-drabiny/reports/executor-18-report.md`
  (the report file is the input of the cycle's scripts; `task-cycle/remarks_check.py` reads it). It holds,
  as your method gives, your checks with command and exit code, **Unread material**, **Searches not found
  or unclear**, **Other places that state what changed**, and the own-work check.
- `cycle.md` and the other files of `.runs/task-cycles/stopnie-drabiny/` are not yours to read unless
  this handoff names them.
- Held back: the product's full gate (`npm test` with no file) is the orchestrator's; run only the
  focused checks of your slice. A held-back check does not hold back a walk of the running product
  where your slice asks for one.
- A full `progression` run takes 20-25 minutes (estimate) on this computer; no gate runs beside it, so
  it may use the default threads. Run it in the background and name its start, end and time in the
  report; a run you stop at 30 minutes is a check that did not run.

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason.


## Current ranges of the foundation (the foundation step moved the log; these hold, not the plan's)

- D-464: `foundations/decisions.md:6334-6350`
- D-466: `foundations/decisions.md:6366-6380`
- D-485 (new, written by the foundation step: a line of rungs has from one to three rungs): find it by its heading.


## Your slice (copied word for word from the plan)

### Slice 18 — the region counter of the screen Mapy takes the new maps (added by the orchestrator after the report of Slice 5)

- **Goal:** `tests/view/maps-screen.test.mjs`, which Slice 4 left failing (the line of the region Las reads "Las · 0 z 11" where the case expects "Las · 0 z 10", line 241), passes: its expectation of the count of the maps of each region takes the maps of the data as Slice 11 leaves them, the rungs counted in the region of their opener; any other case of the file that names the maps of the data takes them the same way. No case loses an assertion; the cause of each changed expectation is the new rows of the data (D-464, D-466). It also covers `tests/view/end-window-lines.test.mjs` and `tests/view/maps-record.test.mjs` only where either still fails once Slice 11 is made: the orchestrator writes it into this Goal then, and otherwise the slice leaves them as they are.
- **Change:** `tests/view/maps-screen.test.mjs`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:30-30` To do, item 2 ·
  `tests/view/maps-screen.test.mjs:220-260` the case with the count of the maps of the regions ·
  `tests/sim/data.test.mjs:96-171` the tests of the regions, the order and the openers ·
  `foundations/decisions.md:6366-6379` D-466 · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` ·
  `guidelines/coding.md` · `src/browser/AGENTS.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/maps-screen.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 11

## Note from the orchestrator

Read each guideline file of your Read whole (use `offset` and `limit` until every line is read): `guidelines/styleguide-browser-view.md` (about 2430 lines) and `guidelines/testing.md` (510 lines) among them. An earlier executor read `testing.md` only to line 172.

## Notes from the orchestrator

- The data now hold 29 maps (the last data slice, Slice 11, is committed at `cd217a14`). The order of the rows, its openers and regions are held
  by the tests of the data in `tests/sim/data.test.mjs` (they pass); take the order and the counts for your test from them and from
  `src/browser/sim/data/maps.ts`, not from memory. The names of the rungs are composed by the game from the name of the first map of
  their line and a Roman numeral (D-465): „Las — wyręb II”, „Pustkowie — legowisko II”, „Pustkowie II” and „III”, „Zbocze — grań II” and „III”,
  „Zbocze II” and „III”, „Martwa strefa II” and „III”, „Las — jar II” and „III”, „Las — wataha II” and „III”.
- Run your failing test first and read each failing expectation: change an expectation only where its cause is the new rows of the data;
  keep every assertion (the test must still guard what it guarded).
- Your slice changes a test file only; no screen is changed, so no walk of the running product is asked of you.
- `rg` is not installed on this computer: use the Grep tool or `git grep`.
