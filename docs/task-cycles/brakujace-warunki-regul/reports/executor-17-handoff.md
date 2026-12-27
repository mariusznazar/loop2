You are an agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; nothing here is the human's approval.

- Worktree (work from its root): `the worktree`
- You are the executor of one planned slice. Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Boundary: slice 17 only; commit your work (by path, message in English, Conventional Commits with an emoji as the repository's log shows), leave a clean worktree, do not push.
- Frozen task: `.runs/task-cycles/brakujace-warunki-regul/task.md` (read the passages your *Read* names).
- Report path: `.runs/task-cycles/brakujace-warunki-regul/reports/executor-17-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-17/`.
- `cycle.md`, `plan.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read, save those named here.
- Answers of step 4: trust boundary — data from files and the network in the simulation (`saved-game.ts`, `carried-*.ts`, `program-check.ts`, `document-checks.ts`); no operation that cannot be undone.

## Your section of the plan, word for word

### Slice 17 — the view's tests take the new names, second part

- **Goal:** In the tests of this slice `itemAtLeast` is written `itemBelow` with `opposite: true` and the same item and number, and its sentence reads „Zapas co najmniej 5 szt. · Patyk”; the expected names, directions and sentences come from the table of the task's point 1, and what a test checks does not get weaker. `item-at-least-editor.test.mjs` checks „Zapas” in its second direction: Patyk and 8 at first in both directions, the range from 0 to 50 and the items of the backpack the character knows as its targets. A test that lists the conditions of the pick or walks through every kind of condition leaves out `itemAtLeast`, which the pick still shows until Slice 19, and holds „Wolne miejsca w plecaku” after „Zapas”, which Slice 10 added; where it lists the whole pick, in `tests/view/program-editor.test.mjs`, it is left failing for that slice. The lines `decision:` of these files quote the sentences Slice 2 reworded.
- **Change:** `tests/view/program-editor.test.mjs` ·
  `tests/view/rule-editor.test.mjs` ·
  `tests/view/item-at-least-editor.test.mjs` ·
  `tests/view/gear-editor.test.mjs` ·
  `tests/view/gear-rule-panel.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:30-53` To do, point 1 ·
  `guidelines/coding.md` ·
  `guidelines/styleguide-browser-view.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `tests/view/program-editor.test.mjs:165-200` the conditions of a group ·
  `tests/view/program-editor.test.mjs:828-870` the first item ·
  `tests/view/program-editor.test.mjs:940-955` every kind ·
  `tests/view/program-editor.test.mjs:1228-1295` the groups of the pick ·
  `tests/view/program-editor.test.mjs:2150-2190` the sentences ·
  `foundations/decisions.md:9899-9928` D-376 ·
  `foundations/decisions.md:11595-11611` D-423 ·
  `foundations/decisions.md:8085-8105` D-151 ·
  `foundations/decisions.md:15276-15289` D-459 ·
  `foundations/decisions.md:11737-11762` D-290
- **Model:** same — the orchestrator's mark: the reading stands near the limit of the size or the slice rewrites tests or quotations whose checks must not get weaker
- **Risk:** none
- **Checks:** each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/view/rule-editor.test.mjs`, `tests/view/item-at-least-editor.test.mjs`, `tests/view/gear-editor.test.mjs`, `tests/view/gear-rule-panel.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, which names none of the files of this slice.
- **Depends on:** Slice 9 · Slice 13

## Current ranges of the decisions of *Read* (where they differ from the section's, these hold)

- D-376: `foundations/decisions.md:9870-9897`
- D-423: `foundations/decisions.md:11568-11586`
- D-151: `foundations/decisions.md:8082-8099`
- D-459: `foundations/decisions.md:15251-15269`
- D-290: `foundations/decisions.md:11708-11734`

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

## Note of the foundation step

Some sentences your files quote are gone, not only renamed (foundation step report): D-289 lost "„Mam co najmniej” with no target to point at stands greyed …" (its first sentence now says it for „Zapas”); D-423 has a new second paragraph on „Zapas”; D-376 says „co najmniej” with the range and first number of „Zapas” where it spoke of „Mam co najmniej”. Quote the sentence that took the place and that the test really holds.
