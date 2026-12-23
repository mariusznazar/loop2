# Handoff: the one author

The person who requested this cycle has delegated intermediate choices to the orchestrator. Never call an answer that person's approval.

## Stage and boundary

- Worktree (your only working root): `the worktree of the task`, branch `task/drobne-usterki-ekranow`, base `c7bb6455`.
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the whole change as the one author". The foundation step: `.the-way/task-cycle/skill/foundation_step.md`.
- You make the whole change and return before review. No push, no request.
- The frozen task: `.runs/task-cycles/drobne-usterki-ekranow/task.md`. Read it whole. No spec, no plan.
- Report path: `.runs/task-cycles/drobne-usterki-ekranow/reports/author-report.md`. The report file is the input of the cycle's script `task-cycle/remarks_check.py`, which reads it.
- Your directory for working copies: `.runs/author/`.
- `cycle.md` and the other files of the record directory are not yours to read, save this handoff, the task and your report.

## Answers of the two questions at start

- Trust boundary: yes — `src/server/**`; the change touches `src/server/account-routes.ts`. Reviews check crafted input there.
- Irreversible operation: no.

## Working copies (copied word for word from the cycle's skill)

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

## What you read

Foundation:
- Decisions, each whole: D-75, D-88, D-94, D-102, D-199, D-334, D-340, D-432, D-444, D-460, D-461 (changed by this task); D-40, D-145, D-276, D-308, D-379, D-416, D-482, D-499 (bear on it, not changed).
- Invariants, each whole: `account-attempt-limits`, `account-attempt-tracking`, `account-client-outcomes`, `mutation-test-selection`, `trip-transfer`, `trip-run-end`, `content-identifiers`, `local-start-access`, `account-mutation-request-guards`, `design-token-contrast`, `function-and-file-size`, `node-test-selection`.
- `foundations/glossary.md` whole; `foundations/part_map.md` whole.

Guidelines, each whole: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-content-data.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-http-application.md`, `guidelines/coding-account-policy.md`. Another kind file of the index in `coding.md` when you touch a file of that kind. Also `src/browser/AGENTS.md` and `.claude/skills/loop2-play/SKILL.md`.

## Screenshots (point 9 of the task)

The request's description shows the window „Jak myśli {imię}” before and after the change, in the computer layout and the phone layout. Take the "before" pictures before you change the drawing (or from a checkout of the base in your working-copy directory), publish them where the foundation settles screenshots, as `.the-way/task-cycle/change/ui_check.md` says, and put the four addresses in your report. Look at the tab bar on Wiedza in the browser too (both layouts), and run the phone measure of `loop2-play` on each screen you change.

## Machine and runs

- Two other cycles work on this computer (`task/zapis-po-zgubionej-odpowiedzi`, `task/scena-na-three-js`). Do not touch their worktrees or stop processes you did not start. Their merge is handled later; do not merge `main`.
- Node tests may run in the background, one run at a time. Do not run the full gate `npm test` and no `progression` measurement of the balance instrument: the orchestrator needs a start signal for those. Run long commands with `run_in_background`.
- The task changes no curve, tier, price, healing or reference program, so no `progression` measurement is due; if you find that it does, say so in the report.

## Commits

Commit in English, in the form of the repository's recent commits, `git add` by path only. Both copies of a skill (`.claude/skills/`, `.agents/skills/`) stay byte-identical.

## Return

Status, commits, one line of checks naming what failed or did not run, the report path. Questions go to the orchestrator, never to a human.
