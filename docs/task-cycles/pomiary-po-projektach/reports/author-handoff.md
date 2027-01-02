# Handoff — the one author (the whole change as the one author)

The person who requested this cycle has delegated intermediate choices to the cycle's orchestrator. Never label an answer as that person's approval.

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

Your directory for working copies: `.runs/author/`.

## Where and what

- Worktree (work only here): `the task's worktree`, branch `task/pomiary-po-projektach`, base `060e67a257e53a32bf246bc86064997242bb5867`. `npm ci` has been run there by the orchestrator.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), variant "the whole change as the one author". Read it whole.
- Foundation step: `.the-way/task-cycle/skill/foundation_step.md` — you write the entries with your code (D-404 withdrawn; invariant `new-account-first-pass`; the rationale or rejected text of D-207, D-208, D-239, D-247).
- Frozen task, read whole: `.runs/task-cycles/pomiary-po-projektach/task.md` (Polish). It is the requirement.
- Your report: `.runs/task-cycles/pomiary-po-projektach/reports/author-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and other files of the record directory are not yours to read, save the ones named here.

## Reading

- Product rules: `AGENTS.md`, `.claude/skills/loop2-balance/SKILL.md`.
- Guidelines: `guidelines/coding.md`, `guidelines/testing.md`.
- Foundation: decisions D-104, D-121, D-207, D-208, D-212, D-239, D-247, D-397, D-404; invariants `new-account-first-pass`, `catch-up-minutes`; part `simulation` of `foundations/part_map.md`.
- The earlier measurement of the catch-up: `git show 8a481df6:docs/task-cycles/nieobecnosc-razem/reports/measure.mjs`.

## Answers at start

- Trust boundary: no. Irreversible operation: no. No spec and no plan.
- New decisions, only if one is needed: numbers D-1665 to D-1669.
- A parallel task on outdated descriptions of the foundation does not touch the figures of D-207, D-208, D-239, D-247, D-404 or the invariant `new-account-first-pass`: these places are yours. Change nothing in those entries beyond what the task asks.
- Nothing in `src/` changes.

## Measurement scripts

- Put them in `.runs/task-cycles/pomiary-po-projektach/scripts/`, not on the branch. They are copied into the committed record, so they hold no absolute path: take the root of the built copy as an argument, as the earlier `measure.mjs` does. Keep their raw outputs in `.runs/task-cycles/pomiary-po-projektach/scripts/` too.
- All measurements run on the code of `060e67a25` (your change touches no file of `src/`). Your report states for each the commit, computer, command, date and conditions, so that it can be repeated, and holds a ready text in Polish for the request's description with everything the task says the description states (point 2's parts of the save that take the most room per loop and for the whole account, loops that fit without a journey, how many characters a player can have today and whether the code limits them; point 3's results, what ran beside, and where a layout exceeds 5 s the parts of the count that take the most time and the question whether to make a task to speed it up; where fewer than 6 loops and a seventh character fit with the largest journey, the result and the question whether to slim the save).
- The first pass figure: where the new account solves fewer than 289 of the 300 seeds, keep the figure 289 and return `questions`-style in your concerns; go on with the rest of the task.

## Computer rules (binding)

- The repository is public: no private paths in commits.
- Before every test run and build check that at least 5 GB of memory is free. Tests run in 2 processes. Wait for a result with a loop, not a fixed sleep.
- `tests/quality`, `npm ci` and larger batches of tests run in the background through the shared queue: `python <the shared queue script, outside the task's worktree> -- <command>`.
- Do not run the whole test suite, nor the whole directories `tests/sim` or `tests/view`, locally; CI runs the suite. Do not run the product gate.
- Code broken on trial runs only with the test meant to catch it.
- No browser is needed; if one is, one at a time, headless, with at least 6 GB free.
- The timing measurements of point 3 go through the shared queue, and only while the computer counts nothing heavy: before each run check that `<the shared queue's folder of running commands>` holds no entry but yours, and the CPU load and the heaviest processes; wait with a loop while something heavy runs. Record what ran beside during each timing run. Other agent sessions may be open on this computer.
