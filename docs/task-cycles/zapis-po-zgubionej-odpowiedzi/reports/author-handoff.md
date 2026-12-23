# Handoff — the one author

You are the one author of this change in a task cycle of the-way. The person who requested the
cycle has delegated intermediate choices to the orchestrator; nothing in this handoff is that
person's approval.

## Where

- Worktree (work from its root): the task's worktree
- Branch: `task/zapis-po-zgubionej-odpowiedzi`; base: `c7bb64554f1a0f2babd7a63cc109a7280f073fd6`
- Method, read it whole: `.the-way/task-cycle/change/SKILL.md`; your variant is
  "the whole change as the one author".
- Foundation step: read `.the-way/task-cycle/skill/foundation_step.md` whole.
- Frozen task, read it whole: `.runs/task-cycles/zapis-po-zgubionej-odpowiedzi/task.md`
- Spec and plan: none.
- Directory for working copies: `.runs/author/`
- Report: `.runs/task-cycles/zapis-po-zgubionej-odpowiedzi/reports/author-report.md`. This report
  file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a
  file.
- The other files of the cycle's record directory are not yours to read.

## Working copies (copied from the cycle's skill)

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

## The two questions at start

- Trust boundary: no.
- Irreversible operation: no.

## The environment

- `.the-way` is initialized at the pinned commit and `npm ci` has run.
- Do not run `npm test` (the product's gate); CI runs it on the request. Run focused checks. Node
  tests may run in the background without asking, one run at a time (this machine is shared with
  other sessions). Run long commands in the background.
- Failing tests before the change: none (the CI run of the merged base was green).
- Another cycle runs in parallel on the branch `task/scena-na-three-js` and takes apart
  `src/browser/view/scene-picture.ts`. Leave that file alone.
- Questions go to the orchestrator (return with status `questions`), never to the human.

## Task points that are not yours

- Point 10 of *To do* (the check in a real browser that an error thrown in the saving code reaches
  the page's last handling) is made by the review of the change, not by you. Your own check of the
  changed path in the browser, as your method gives for a change of behaviour, stays yours.
- The task's section *Do porównania ze scalonym kodem przed startem cyklu* is yours: the cycle it
  waits for is merged in your base. Compare each of its bullets with the code and say in the report
  what you found.

## What to read

Foundation entries (`foundations/`):

- Decisions: D-97, D-204, D-206, D-207, D-208, D-209, D-210, D-211, D-212, D-248, D-323, D-399,
  D-402, D-544, D-75. Open others that your reading or your search of the foundation turns up.
- Invariants: `expired-session-unsaved-progress`, `previous-save-slot`,
  `uncaught-failure-game-state`, `saved-state-http-exchange`, `player-save-isolation`,
  `save-version`.
- The part map's entry `browser-view`.

Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`,
`guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, and `src/browser/AGENTS.md`.
Add `guidelines/coding-browser-api-client.md` if you change `src/browser/account-api.ts`, and the
file of another kind if you change a file of that kind.
