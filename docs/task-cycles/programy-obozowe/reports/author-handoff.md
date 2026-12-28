# Handoff: the one author of the change „programy obozowe”

You are the one author of this change. The person who requested the cycle has delegated
intermediate choices to the orchestrator; never ask a human. Your questions go back to the
orchestrator with the status `questions`.

- Worktree (work only here, from its root): `the worktree of the task`
- Branch: `task/programy-obozowe`, base `db66b5da3faba247080aa361723ad7df2c73306e`
- Your stage: **the whole change as the one author**. Method: read
  `.the-way/task-cycle/change/SKILL.md` whole and follow it. A file it names is read only when
  the step that names it comes. The change carries foundation entries: read
  `.the-way/task-cycle/skill/foundation_step.md` whole.
- Frozen task (read whole): `.runs/task-cycles/programy-obozowe/task.md` (copy of the task's note in
  the author's backlog, taken 2026-12-27). No spec, no plan.
- Report: `.runs/task-cycles/programy-obozowe/reports/author-report.md`. This report file is the
  input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/author/`.
- `cycle.md` and the other files of the record directory are not yours to read, save those named here.

## Working copies (copied from the cycle's method)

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

## Answers at the start

- Trust boundary: **yes** — `src/browser/sim/saved-game.ts`, `carried-*.ts`, `document-checks.ts`,
  `program-check.ts` take in saved documents from the network. The reviews check crafted input there.
- Irreversible operation: no.
- Open design choice: none found; the task and its *Settlements to record* settle the entries. If you
  meet one, return `returned` as your method gives.

## What to read

- Parts: `simulation`, `browser-view` (`foundations/part_map.md`).
- Decisions (read whole those you change, go against or need):
  D-164, D-165, D-166, D-167, D-168, D-169, D-170, D-171, D-172, D-173, D-174, D-182, D-384, D-442,
  D-990, D-446, D-402, D-118, D-206 (the task's *Decisions in play* and programs);
  D-23, D-26, D-90, D-91, D-93, D-126, D-127, D-376, D-443, D-491, D-547 (how a program runs);
  D-207, D-386, D-399, D-546, D-548 (saved game); D-50, D-179, D-181, D-189;
  D-288, D-296, D-300, D-301, D-304, D-423 (program editor); D-289, D-290, D-299, D-306, D-988,
  D-989 (rule panel). The index of the selection of three sections, if you want it:
  `.runs/task-cycles/programy-obozowe/index.md`.
- Invariants: `program-closed-lists`, `saved-program-edit`, `copy-save`, `save-version`,
  `saved-game-reader`, `former-identifiers`, `program-rule-pick`, `rule-state-from-pick`,
  `catch-up-state`, `simulation-isolation`, `simulation-inputs`, `content-identifiers`,
  `character-team`, `cross-part-imports`, `function-and-file-size`, `instrument-game-agreement`.
- Glossary: the entries of the terms the work uses.
- Guidelines, each whole: `guidelines/coding.md`, `coding-content-data.md`,
  `coding-simulation-module.md`, `coding-saved-game.md`, `coding-browser-module.md`,
  `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` (its example of the order of work
  is an example); and `src/browser/AGENTS.md`.
- To check the UI in a real browser: `.claude/skills/loop2-play/SKILL.md`.
- No map changes, so no balance measurement.

## Other work running beside yours

Another session implements „piec rzemieślnika” on its own branch and worktree. Shared files:
certainly `src/browser/sim/types.ts`, `saved-game.ts` (the number `SAVED_GAME_VERSION`) and
`foundations/decisions.md`; probably `sim/understanding.ts`, `sim/data/actions.ts`,
`sim/data/conditions.ts`, `view/rule-picks.ts`. Do not touch its worktree. Write your change against
your base; whoever merges second takes `main`, raises the save version and gives the new decisions
free numbers — the orchestrator sees to that at the end. Keep your edits in the shared files narrow.

## Rules of this computer (from the requester; they bind every run)

- Before every run of tests or a build, check that at least 5 GB of memory is free.
- Run tests with 6 processes when at least 10 GB is free (queue them with `--free 10`), otherwise
  with 2.
- `tests/quality`, `npm ci` and any larger batch of tests run in the background through the shared
  queue: `python .runs/heavy/heavy.py [--free GB] -- <command>`.
- Wait for a result with a loop that checks for it, not with a fixed sleep.
- Do **not** run the full gate (`npm test`) locally; CI on the request is the final gate. This does
  not excuse the focused checks your method asks for.
- Stryker (mutation analysis): where it does not finish within 30 minutes on a file, stop it and name
  that file in your report; a separate task for this already exists.
- One browser at a time, only when at least 6 GB is free, headless.
- `npm ci` in this worktree was started by the orchestrator in the background through the queue; its
  log is `.runs/task-cycles/programy-obozowe/npm-ci.log`. Check that it has ended before you use
  `node_modules` and do not start a second one beside it.

## What the request must show

The request shows the human the screen Postać with both program lists and the editor of a camp
program, each on a computer and on a phone layout. Take those four screenshots (more where a state
needs it), put them where the product's foundation settles for screenshots as
`task-cycle/change/ui_check.md` gives, and put their addresses in your report.
