You are an agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; nothing here is the human's approval.

- Worktree (work from its root): `the worktree`
- You are the executor of one planned slice. Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Boundary: slice 13 only; commit your work (by path, message in English, Conventional Commits with an emoji as the repository's log shows), leave a clean worktree, do not push.
- Frozen task: `.runs/task-cycles/brakujace-warunki-regul/task.md` (read the passages your *Read* names).
- Report path: `.runs/task-cycles/brakujace-warunki-regul/reports/executor-13-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-13/`.
- `cycle.md`, `plan.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read, save those named here.
- Answers of step 4: trust boundary — data from files and the network in the simulation (`saved-game.ts`, `carried-*.ts`, `program-check.ts`, `document-checks.ts`); no operation that cannot be undone.

## Your section of the plan, word for word

### Slice 13 — the switch of the direction in the editing of a rule and of a group

- **Goal:** In the editing of a rule and of a rule group the pick of a condition holds a switch of its direction, under the list of conditions and above the number and the target, on the computer and on the phone, labelled „Kiedy spełniony” and absent for a condition with no directions. A condition's second direction is the key `opposite: true`, absent in today's direction, and the words and the order of the two buttons stand in the field `directions` of its data. A change of direction changes the rule at once and keeps the number and the target; the button in force changes nothing; a condition freshly picked starts in today's direction; a bracket has no switch. The switch is the shared `ReactJoinedSwitch` in the present `rule-panel-field`, with no new style; its choice goes through the present `onChoose` as a new value of `RuleField`, `conditionDirection`, so `RulePanelView`, at 196 of the 200 lines D-425 allows a function, does not grow. The edit is `withConditionDirection` in `condition-edits.ts`, beside `withConditionItem`. The failing test written first is `tests/view/condition-direction-switch.test.mjs`, for a rule and for a group. Also these comments, which still use old names of conditions (find them by the name), take the new names: in `rule-pick.tsx` (about line 250), `condition-edits.ts` (about line 257), `program-editor.ts` (about line 137).
- **Change:** `src/browser/view/condition-edits.ts` ·
  `src/browser/view/rule-pick.tsx` ·
  `src/browser/view/rule-panel.tsx` ·
  `src/browser/view/program-editor.ts` ·
  `tests/view/condition-direction-switch.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:54-57` To do, point 2 ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/styleguide-browser-view.md` ·
  `src/browser/AGENTS.md` ·
  `guidelines/testing.md` ·
  `foundations/decisions.md:11834-11855` D-306 ·
  `foundations/invariants.md:247-261` program-rule-pick ·
  `.claude/skills/loop2-play/SKILL.md:31-69` Start the game ·
  `.claude/skills/loop2-play/SKILL.md:70-115` Operate the game with Playwright CLI ·
  `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout ·
  `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state ·
  `.claude/skills/loop2-play/SKILL.md:756-782` End the check
- **Model:** same — a control of two screens near the limit of a function, with a walk
- **Risk:** none
- **Checks:** `python ../../heavy/heavy.py -- npm run typecheck`; each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/view/condition-direction-switch.test.mjs`, `tests/view/condition-edits.test.mjs`, `tests/view/rule-panel.test.mjs`; `python ../../heavy/heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` in the background, its result awaited with a loop that checks for it; the walk of the change in one headless browser with at least 6 GB free, on the computer layout at 1280 × 720 and on the phone layout at 360 px wide with touch, of point 2 of the task, with keyboard and focus.
- **Depends on:** Slice 9 · Slice 12

## Current ranges of the decisions of *Read* (where they differ from the section's, these hold)

- D-306: `foundations/decisions.md:11805-11831`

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
