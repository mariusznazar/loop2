You are an agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; nothing here is the human's approval.

- Worktree (work from its root): `the worktree`
- You are the executor of one planned slice. Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Boundary: slice 18 only; commit your work (by path, message in English, Conventional Commits with an emoji as the repository's log shows), leave a clean worktree, do not push.
- Frozen task: `.runs/task-cycles/brakujace-warunki-regul/task.md` (read the passages your *Read* names).
- Report path: `.runs/task-cycles/brakujace-warunki-regul/reports/executor-18-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-18/`.
- `cycle.md`, `plan.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read, save those named here.
- Answers of step 4: trust boundary — data from files and the network in the simulation (`saved-game.ts`, `carried-*.ts`, `program-check.ts`, `document-checks.ts`); no operation that cannot be undone.

## Your section of the plan, word for word

### Slice 18 — the view's tests take the new names, third part

- **Goal:** In the tests of this slice `itemAtLeast` is written `itemBelow` with `opposite: true` and the same item and number, and its sentence reads „Zapas co najmniej 5 szt. · Patyk”; the expected names, directions and sentences come from the table of the task's point 1, and what a test checks does not get weaker. The band of a discovery gives the name alone, and a reader of the pick finds the switch „Kiedy spełniony” that Slice 13 added. The list of the backpack's conditions in `rule-pick-view.test.mjs` is „Zapas” and „Wolne miejsca w plecaku”, so that file is left failing for Slice 19, which takes „Mam co najmniej” off the pick. Since Slice 13 the pick of a condition also holds the label „Kiedy spełniony” with its switch, so the expected lists of labels in `condition-window.test.mjs` or `rule-pick-view.test.mjs` take it in.
- **Change:** `tests/view/rule-pick-view.test.mjs` ·
  `tests/view/rule-editing.test.mjs` ·
  `tests/view/rule-panel-descriptions.test.mjs` ·
  `tests/view/tutorial-bracket.test.mjs` ·
  `tests/view/condition-edits.test.mjs` ·
  `tests/view/archetype-band.test.mjs` ·
  `tests/view/status-row.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:30-53` To do, point 1 ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:71-72` To do, point 10 ·
  `guidelines/coding.md` ·
  `guidelines/styleguide-browser-view.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `tests/view/rule-editing.test.mjs:335-372` the sentence of a rule
- **Model:** same — the orchestrator's mark: the reading stands near the limit of the size or the slice rewrites tests or quotations whose checks must not get weaker
- **Risk:** none
- **Checks:** each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/view/rule-editing.test.mjs`, `tests/view/rule-panel-descriptions.test.mjs`, `tests/view/tutorial-bracket.test.mjs`, `tests/view/condition-edits.test.mjs`, `tests/view/archetype-band.test.mjs`, `tests/view/status-row.test.mjs`.
- **Depends on:** Slice 13 · Slice 15

Ranges of code and test files may have moved by earlier slices: find the passage again by its name.

## Limits the person set for this session (they hold over the section's *Checks*)

- Before any tests or build, at least 5 GB of memory must be free.
- `tests/quality`, `npm ci` and larger batches of tests run always in the background through the shared queue: `python ../../heavy/heavy.py -- <command>`; tests run in 6 processes when at least 10 GB is free (`heavy.py --free 10 -- <command>`), otherwise in 2.
- Wait for a result with a loop that checks for it, not with a fixed sleep.
- The full gate is not run locally; CI on the pull request is enough. These limits do not hold back a walk through the running product that your section asks for.
- A browser: one at a time, at least 6 GB free, headless.
- `node_modules` of the worktree is installed.

## Working copies

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in."
