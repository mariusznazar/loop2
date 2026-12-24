# Handoff — executor of slice 12

You make one slice of a task cycle of the-way. The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (work from its root, and only in it): `.runs/worktrees/skutki-w-walce-i-czary-wpisy`.
- Method: `.the-way/task-cycle/change/SKILL.md` in the worktree, read whole; your variant: "a slice, or the retry of a slice".
- Stage: slice 12 of the plan and nothing beyond it. Commit your work by path.
- Frozen task: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/task.md`; plan: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/plan.md` (do not open the plan; your section is copied below).
- Orchestrator's answers: trust boundary of the cycle — the saved game and the carrying files of `simulation`; irreversible operation — none; no open design choice.
- Report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/executor-12-report.md`. The report file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. The other files of the record directory are not yours to read.
- Your directory for working copies: `.runs/executor-12/`.
- Memory: run Node tests with at most 3 processes (`--test-concurrency=3`, Stryker `--concurrency 3`); before a whole test directory, a mutation run or a browser, check free memory and, below 6 GB, wait in the background, checking every minute; a background command killed for lack of memory is no test failure — run it again later.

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

## Notes of the orchestrator

- The branch holds slices 6–8, 10 and 11 and parts 31 and 33 of the other task (your base is 8d514017); find a named place in code by search, not by a line range.
- Your worktree is a side worktree, on its own branch; the orchestrator brings your commits to the task branch. Slice 9 (the saved game) is made at the same time in another worktree, and so is the other of slices 12 and 13.
- Run focused test files only, never two builds of your own at once; never the full gate and never the full `progression`; do not run `tests/sim` or `tests/view` whole. `node_modules` is installed. Red before your change, from unfinished parts 37–39 of the other task: `tests/balance/pieces.test.mjs`, `tests/view/scene-picture.test.mjs`, `repair-pick.test.mjs`; measure others on your slice's base.

## Your section of the plan (word for word)

### Slice 12 — the tests that list the group „Żywność i walka” by hand know „Żar” and „Szron”

- **Goal:** `tests/view/rule-picks.test.mjs` is red since slice 6 and no other slice owns it (review of slice 6); it holds the two spells in its list as the others do. Stage 3; waits for the merge of part 33 of `wytwarzanie-rzemieslnika` into this branch, which changes two of these files. Tests alone: each hand-written list of the group „Żywność i walka” holds the two spells right after „Zawierucha” and before „Ucisk” — the actions `ember` and `frost` in the tests of the simulation, „Żar (15 energii natury)” and „Szron (25 energii natury)” where a test writes the price in brackets, „Żar” and „Szron” where it takes the price off. The order comes from the data slice 6 brought, so no product code changes; a list that would need code is reported. The quotations of D-290 follow its changed sentence. The walk of the pick is in slice 13, whose icons it shows.
- **Change:** `tests/view/rule-picks.test.mjs` · `tests/sim/pressure.test.mjs` · `tests/sim/gear-wear.test.mjs` · `tests/view/pressure-pick.test.mjs` · `tests/view/gear-editor.test.mjs` · `tests/view/rule-pick-view.test.mjs` · `tests/view/program-editor.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:44-44` To do, point 2, the pick · Foundation entries, row 20 · `foundations/decisions.md:11356-11389` D-290
- **Model:** same — the human accepts a higher cost for speed, and a failed slice costs a second dispatch
- **Risk:** none
- **Checks:** `npm test -- tests/sim/pressure.test.mjs` · `npm test -- tests/sim/gear-wear.test.mjs` · `npm test -- tests/view/pressure-pick.test.mjs` · `npm test -- tests/view/gear-editor.test.mjs` · `npm test -- tests/view/rule-pick-view.test.mjs` · `npm test -- tests/view/program-editor.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 11 · the merge of part 33 of `wytwarzanie-rzemieslnika` · Foundation entries, row 20

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 6 — W wyborze panelu reguły „Żar” i „Szron” stoją w grupie „Żywność i walka”, za „Zawieruchą”. — D-290

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 20 — 20. D-290: „Żar” and „Szron” after „Zawierucha” — D-290
