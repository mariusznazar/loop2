# Handoff: author of the whole change

- Delegation: the user started this task cycle and delegated intermediate choices to the orchestrator. Nothing here is the human's approval.
- Worktree (work only here): the task's worktree — branch task/pomiar-map-na-githubie, base e78eadf3c96b3b6e0291d17e451b7b346a3617e7.
- Method: .the-way/task-cycle/change/SKILL.md, variant "the whole change as the one author". Foundation step: .the-way/task-cycle/skill/foundation_step.md.
- Frozen task (read whole): .runs/task-cycles/pomiar-map-na-githubie/task.md. No spec, no plan.
- Two questions at start: trust boundary yes (a new GitHub Actions workflow with a text input typed by a person, in a public repository); irreversible operation no.
- Your directory for working copies: .runs/author/. Report path: .runs/task-cycles/pomiar-map-na-githubie/reports/author-report.md. That report file is the input of the cycle's scripts (task-cycle/remarks_check.py reads it). Other files of the record directory are not yours to read.

## Working copies (copied from the skill)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

## What to read

- Foundation: D-413, D-429, D-483, D-980, D-28 (foundations/decisions.md); environment facts github-actions-public-runs-free and github-actions-concurrent-jobs; part map entries agent-workflow, balance-tools, build-tools (foundations/part_map.md).
- guidelines/coding.md, guidelines/testing.md; a kind file of coding only where your change touches its kind.
- .claude/skills/loop2-balance/SKILL.md whole; .github/workflows/tests.yml; tests/quality/test_ci_workflow.py.

## Binding constraints beyond the task text

- Item 4 of the task runs on a temporary branch holding commit 03cca193 plus ONLY the workflow file. So the workflow file must be self-contained: all the logic it needs to take the flags, run the measurement and write the files stands inside it (for example an inline Python step, `shell: python {0}`), and it must work on the tree of 03cca193. The orchestrator makes and pushes that temporary branch and compares the results, not you; the copy differs from your file only by a `push` trigger on the temporary branch and by --full typed in.
- Do not write the measured time into the skill's "Timing" section: it is not measured yet. The orchestrator sends it to you later. Leave no placeholder in the skill.
- The rows of *Settlements to record*: row 1 is a decision (the-way's elements/decisions/skill/SKILL.md), row 2 is text of the skill .claude/skills/loop2-balance/SKILL.md.
- The workflow file must be claimed by a part of the part map and marked as part of a trust boundary as .github/workflows/tests.yml is (elements/part-map/skill/SKILL.md), if the map's rules agree; say in the report what you chose.

## Machine rules (from the user, binding; several sessions work on this computer)

- Never run the full gate (npm test without a selection) here; CI on the request does it.
- Before any test or build check that at least 5 GB of memory is free. Tests always in 2 processes (never heavy.py --free 10).
- npm ci, anything of tests/quality and every larger batch of tests run in the background through the shared queue: python the main checkout's .runs/heavy/heavy.py -- <command>. Wait for the result with a loop that checks for it, not with a fixed sleep.
