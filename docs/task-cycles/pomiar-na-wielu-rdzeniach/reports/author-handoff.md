# Handoff — the one author of the change, task `pomiar-na-wielu-rdzeniach`

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator of the cycle. You do not ask the human; your questions go to the orchestrator through your report. Never label an answer or a choice as that person's approval.

## Where you work

- Worktree (your only place of work): `the task's worktree`, branch `task/pomiar-na-wielu-rdzeniach`, base commit `4d28da905c078481ee6f51b88bc92d1b9442435f` (the fork point from `main`). Work from the worktree's root. The shell starts in another checkout of the repository: change into the worktree in every command, and give file tools paths inside the worktree. Packages are already installed (`npm ci`).
- Process: the-way, pinned at `.the-way` of the worktree.
- Your directory for working copies: `.runs/author/` of the worktree.
- Your report: `.runs/task-cycles/pomiar-na-wielu-rdzeniach/reports/author-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it; if your tool refuses the write, return the report whole as your answer.
- The file `cycle.md` and the other files of the record directory (`.runs/task-cycles/pomiar-na-wielu-rdzeniach/`), apart from the frozen task, this handoff and your report, are not yours to read.

## Your stage and its boundary

- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the whole change as the one author". Read it whole.
- The foundation step is yours, with your code: `.the-way/task-cycle/skill/foundation_step.md`, read whole; the `SKILL.md` of an element, at the path that file gives, when you write an entry of that element.
- You make the whole change — code, tests, both copies of the skill, the row(s) of the guidelines table, the foundation entries of the task's *Settlements to record* — commit it and return before review. Push nothing and open no request.
- No spec and no plan exist for this task. The three *Questions carried to cycle* of the task are choices of how to make the change: they are yours to settle and to name in the report.
- Answers of the cycle's two questions at start: no trust boundary is touched; no operation that cannot be undone.

## What you read

- The frozen task, whole: `.runs/task-cycles/pomiar-na-wielu-rdzeniach/task.md`.
- Foundation entries, each whole: decisions D-425, D-427, D-428, D-429, D-437, D-438, D-448, D-468, D-477, D-351 (`foundations/decisions.md`; the section "Balance measurement" is where decisions on this instrument stand); invariants `instrument-game-agreement`, `balance-instrument-file-writes`, `balance-instrument-repeatability`, `cross-part-imports`, `function-and-file-size`, `node-test-selection`, `eslint-source-rules`, `prettier-source-format`, `tracked-file-private-paths`, `tracked-file-private-names` (`foundations/invariants.md`); the part-map entries `balance-tools`, `agent-workflow`, `product-foundation` (`foundations/part_map.md`); the glossary entry `overlay` and the glossary entries of other terms you use.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-balance-instrument.md`, `guidelines/testing.md`.
- The skill whose two copies you change: `.claude/skills/loop2-balance/SKILL.md` and `.agents/skills/loop2-balance/SKILL.md`.

## Running things on this computer

- The full suite is not yours to run: never run `npm test` without naming test files, also where a file you read mentions the full gate. The human has bound the cycle to start no full gate before a signal.
- The acceptance criteria compare results and times with the same commands on `main` at the fork point. Those measurements are part of your own-work check: the full `progression` (all maps, all reference programs, seeds 1-500) before and after, identical to the character; the comparison with `--thing-program` on at least one wall, identical; `check-map` on at least one overlay, identical; and the times of the full `progression` and of `check-map` on one overlay, before and after, on this computer, with the ratio the criteria ask for (measure the time outside the instrument, for example with `time`). The skill `loop2-balance`, section "Timing", gets the times you measured after the change. Make the base side in a checkout of the fork point in your directory for working copies. A single-core run of the full `progression` takes about 25 minutes, so start the base runs early, in the background, as section 3 of your method gives for long commands. Say in the report what else ran on the computer during each timed run.
- Memory is tight on this computer: 20 cores, about 13 GB of 32 GB free at 14:00 today, and below about 4 GB free the harness kills processes. Read the free memory before a run on many threads, and keep results of long runs in files under your directory so that a stopped run loses nothing already measured. Other sessions of agents work on this computer; stop only processes you started yourself.
- The results of measurements do not enter the repository (D-429). Tables of `check-map` and `progression` name programs by labels only (D-428).

## Git

Commit messages in English, in the form the history of this repository uses (`type: :emoji: description`). Add files by path, never `git add -A`, `git add .` or `git commit -a`. Code, comments and tests in English.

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
