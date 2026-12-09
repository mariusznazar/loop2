# Handoff — the one author

The person who requested this cycle delegated intermediate choices to the orchestrator. You return your questions to the orchestrator, never to the human, and you start no next stage.

## Where you work

- Worktree (your only working directory; work from its root): `.runs/worktrees/trzy-bledy-ekranow`
- Branch: `task/trzy-bledy-ekranow`, base `37f98ad44768d506e23858f84045321c228575a8` (origin/main). Commit your work here; do not push, do not open a request, do not merge.
- The directory is fresh: install what your checks need as the repository's rules give (`npm ci`; `.the-way` is already initialized at the pinned commit).

## Your stage

- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; read a file it names only when the step or variant that names it comes.
- Variant: **the whole change as the one author**.
- Foundation step: read `.the-way/task-cycle/skill/foundation_step.md` whole; you write the entries the task carries with your code (each row of *Settlements to record*, and the changes its *Decisions in play* gives).
- Frozen task, read it whole: `.runs/task-cycles/trzy-bledy-ekranow/task.md`. No spec and no plan exist.
- Report path: `.runs/task-cycles/trzy-bledy-ekranow/reports/author-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is part of the work, not a note to return as text.
- Your directory for working copies: `.runs/author/`.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, save the task and this handoff.

## What you read

- Decisions of `foundations/decisions.md`: D-327, D-363, D-311, D-368, D-369, D-167, D-169, D-442, D-288, D-295, D-165 (the task's *Decisions in play*); D-325, D-329, D-166, D-171, D-384, D-401, D-282, D-396, D-38; D-43 for any style value; and each decision whose sentence a test you alter holds by a line `decision:`.
- Invariants of `foundations/invariants.md`: `saved-program-edit`, `copy-save`, `streak-program-change`, `content-identifiers`, `save-version`, `browser-view-framework`, `browser-view-token-values`, `browser-view-focus-outline`, `design-token-sources`, `page-address-fragment`, `function-and-file-size`, `node-test-selection`, `tracked-file-private-paths`, `tracked-file-private-names`, and those a test you alter cites.
- Part map entries: `browser-view`, `simulation`, `product-foundation`, `agent-workflow` (it holds `guidelines/**`).
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-simulation-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`; also `src/browser/AGENTS.md`.
- To run the game and operate it in a real browser: `.claude/skills/loop2-play/SKILL.md`.
- Where item 5 of *To do* leads you into `account-server`, read its guideline files yourself and name the reach in your report.

## Answers settled at the start of the cycle

- Trust boundary: treated as yes, as a possibility — item 5 may need a change in `src/server/**`; any boundary file you touch gets handling of crafted input, and your report names each boundary file you changed.
- Irreversible operation: no.
- No open design choice was found at the start: the mechanism that detects the visibility of the heading „Kto idzie” and its substitution in tests are yours to choose; the look of the pinned bar follows the rules and tokens the styleguide already holds. A value the token file does not hold, or a changed value, is not yours to choose: name it in your report. The look of the drop line stays (task, *Out of scope*).

## What the orchestrator adds

- The cause of the flicker in the task's *Context* is a hypothesis read from code, not observed. Confirm or refute it in a real browser before and after your fix, and say in your report what you saw.
- Item 5: reproduce the two console errors at the opening of the page before you decide what they are; say in your report each message word for word (secrets and personal data removed), where it comes from and what you did. Opening the public test server read-only in a browser is allowed if the local start does not show them; sign in nowhere there with a real account and change nothing there.
- Do **not** run the full gate, `npm test`: the human asked to be told before any full run on this computer, and the CI run on the request is the final gate. Run focused tests and checks only.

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

## What you return

Your status, your commits, a one-line check result naming what failed or did not run, and the report's path. Questions, concerns, reaches, **Unread material** and **Searches not found or unclear** stand in the report, as your method gives.
