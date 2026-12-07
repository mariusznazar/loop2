# Handoff: the executor of Slice 16 of the task `stopnie-drabiny` (the screen Postac reads the new price of Ucisk)

You are the executor of one slice of a planned change in a task cycle of the-way. The person who
requested the cycle has delegated intermediate choices to the orchestrator; nothing here is that
person's approval of an open question. If a value of the slice does not pass your own arithmetic,
say so in the report instead of fitting the code to it.

## Where and how

- Worktree: `the worktree's root` (branch `task/stopnie-drabiny`).
  Work from its root. Slice base: `425c2b92`. The pinned the-way is `.the-way`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole; your variant is
  "a slice, or the retry of a slice". Read a file it names only when the step that names it comes.
- Frozen task: `.runs/task-cycles/stopnie-drabiny/task.md`; plan: `.runs/task-cycles/stopnie-drabiny/plan.md`;
  no spec. Answers of the cycle's step 4: trust boundary no; irreversible operation no.
- Commit your work on the branch by path (`git add <file> ...`; never `git add -A`, `.` or `commit -a`);
  commit messages in English like the repository's.
- Your directory for working copies: `.runs/executor-16/`. Report: `.runs/task-cycles/stopnie-drabiny/reports/executor-16-report.md`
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

- D-379: `foundations/decisions.md:7983-8045`
- D-485 (new, written by the foundation step: a line of rungs has from one to three rungs): find it by its heading.


## Your slice (copied word for word from the plan)

### Slice 16 — the screen Postać reads the new price of „Ucisk”, only where Slice 9 was made

- **Goal:** **p = 1** (Slice 9 sets the price 1). The orchestrator makes this slice only where it made Slice 9, and writes into this Goal the price p Slice 9 set. `tests/view/character-skills.test.mjs`, which Slice 9 left failing, passes: the words of the branch „Ucisk” with no rank bought end in „· cena p” in place of „· cena 3”, since the price of the data changed (D-379); no other expectation changes.
- **Change:** `tests/view/character-skills.test.mjs`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:33-33` To do, item 5 ·
  `tests/view/character-skills.test.mjs:285-304` the words of the branches of „Opatrywanie małych ran” ·
  `foundations/decisions.md:7968-8029` D-379 · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` ·
  `guidelines/coding.md` · `src/browser/AGENTS.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/character-skills.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 9

## Note from the orchestrator

Read each guideline file of your Read whole (use `offset` and `limit` until every line is read): `guidelines/styleguide-browser-view.md` (about 2430 lines) and `guidelines/testing.md` (510 lines) among them. An earlier executor read `testing.md` only to line 172.

The price p of your slice is 1 (Slice 9 set it in `src/browser/sim/data/skills.ts`). Only the expectation that writes
the price of „Ucisk” changes. `rg` is not installed on this computer: use the Grep tool or `git grep`.
