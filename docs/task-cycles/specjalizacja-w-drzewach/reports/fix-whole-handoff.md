# Handoff: fix of the whole-change review's findings

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval. You are a fresh agent: the findings concern several slices and the foundation step.

## Where you work

- Worktree (work from its root): `the task's worktree`, branch `task/specjalizacja-w-drzewach`; your fix starts at head `8c35e6700a791663526516012b50234010e0d0bc`.
- Your directory for working copies: `.runs/fix-whole/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/fix-whole-report.md`. The cycle's scripts read it, so write it yourself; if the write is refused, return the whole report as your answer.

## Your stage

Method: `.the-way/task-cycle/change/SKILL.md`, read whole, in the variant "the fix of a review's findings", with the files it names when their step comes.

Findings file: `.runs/task-cycles/specjalizacja-w-drzewach/reports/whole-findings.md` — fix every blocking finding and every Minor finding it lists, or answer with evidence one you hold wrong. A finding that asks for no change (the walk case already met by a later walk) you answer so.

For a finding that changes a foundation entry (D-199's second paragraph, the *Verification* texts, D-481), read `.the-way/task-cycle/skill/foundation_step.md` whole and, as it gives, the `SKILL.md` of the element whose entry you write. For the second paragraph of D-199 the task's words stand under *Decisions in play*: rewrite it as the task gives, keep its sentences on units and on a fully bought branch, and move the quotations of the tests with the sentences they quote.

## Inputs

- Frozen task: `.runs/task-cycles/specjalizacja-w-drzewach/task.md`; spec: `.runs/task-cycles/specjalizacja-w-drzewach/spec.md`.
- `cycle.md` and the other files of the record directory are not yours to read, beyond those this handoff names.
- Foundation, each whole: D-144, D-199, D-481, D-492, D-493, D-494, D-496, D-497, D-498, D-416, D-440, D-463 (`foundations/decisions.md`, by heading `### D-<number> —`).
- Guidelines: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-simulation-module.md`; `guidelines/styleguide-browser-view.md` lines 276-290 and 909-920 (focus) and 1284-1480 (the screen Postać).

## Rules of the cycle for your run

- Do not run the product's full gate (`npm test` with no file): the orchestrator holds it back until a start signal. Focused checks only, among them every test file you change, `npx prettier --check` on the files you change, `npm test -- tests/quality/test_quality_invariants.py`, `npm test -- tests/quality/test_function_and_file_size.py`, `npm test -- tests/agent_workflow/test_loop2_balance_skill.py`, `python -B .the-way/elements/common/foundation_check.py` and `python -B .the-way/instruction-files/check_instructions.py`.
- A change a user sees (the focus after a button disables itself, if you change it) is walked in the running game as `.the-way/task-cycle/change/walkthrough.md` gives.
- Every path you edit lies under the worktree; the main checkout `the repository's main checkout` outside `.runs/worktrees/` is another session's. Before you return, `git -C the repository's main checkout status --short` prints nothing of yours.
- Never `npm ci` in the task's worktree or a directory under it that holds no `package.json` of its own.
- Commit by path, in this repository's commit style. Your report holds each check with its command and exit code, your own-work check, **Other places that state what changed**, **Defects left uncorrected**, **Unread material** and **Searches not found or unclear** (each `none` where nothing). Return your status, your commits, a one-line check result and the report's path.

## Working copies (word for word from the cycle)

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
