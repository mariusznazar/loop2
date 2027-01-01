# Handoff — author of the change, task proby-podrozy

The person who requested this cycle has delegated intermediate choices to the orchestrator. No answer you get is that person's approval.

## Your stage

- Method: `.the-way/task-cycle/change/SKILL.md` in your worktree, variant "the whole change as the one author".
- Worktree, your working root: `the task's worktree` (branch `task/proby-podrozy`, base `a8b0afe256a4b8114e4135a9c917a5b8976d454c`). `npm ci` was started there by the orchestrator through the shared queue; check `node_modules` is complete before you build.
- Frozen task, read it whole: `.runs/task-cycles/proby-podrozy/task.md`.
- Your report: `.runs/task-cycles/proby-podrozy/reports/author-report.md`. That file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it there.
- Your directory for working copies: `.runs/author/`.
- `cycle.md` and the other files of the record directory are not yours to read, except the two named here.
- Answers of the two questions at start: no trust boundary, no irreversible operation. No spec and no plan.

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

One exception, which the task itself sets: the probe script and its results live in `.runs/proby-podrozy/` (the main checkout, ignored by git) and stay there after the task. It is no working copy to remove. Write nothing else in the main checkout.

## Boundaries of this dispatch

- The browser walks of "To do" 6 are not yours: a separate agent makes them after you return, and no walkthrough is yours (say so in your report). The PR description is the orchestrator's; your report gives every number it needs.
- A task runs beside yours that changes the numbers of the game maps and the directory `balance/`: change no number of a map and no file of `balance/`. Reading and importing `balance/` is fine.
- Never push. Commit on the task branch, paths added one by one (`git add <file> …`), messages in English in the style of `git log` (type, gitmoji).
- Playing the numbers: every clause of "To do" 1–5, the "Acceptance criteria" and the data of "To do" 8 are yours. "Na dzisiejszych liczbach" and the final check are both on seeds 101–200; tuning rounds are on seeds 1–100.
- Before the first round, write the two programs down (a file beside the probe) and do not change them between rounds. Check on a few seeds that each program does what "To do" 2 says (the sensible one really rests, dresses wounds, casts „Otul” and „Podmuch”, keeps its reserve; neither turns back) before you freeze them — a probe that does not, falsifies the numbers.
- The postacie: as the balance instrument builds a character for a map (D-438; `balance/character.mjs` and the mode `progression`), see "To do" 2.
- The stops of "To do" 5: check them after each round and in the final check. When one fires, stop tuning there, commit the best numbers with their tests, and return at once with status `done with concerns`, naming in the first lines which stop fired, with the tables. A game bug that falsifies the probes: return `blocked` with the question.
- A game bug found on the way ("To do" 7): a few-line fix that changes no rule of the game may go in, as a commit of its own; name every other one in your report.

## Running things on this computer

- Before every test run and build check that at least 5 GB of memory is free; run tests in 2 processes.
- `npm ci`, `tests/quality` and larger batches of tests go in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. Wait for a result with a loop that checks for it, never a fixed sleep.
- Do not run the whole test suite, nor the whole directory `tests/sim` or `tests/view`; run test files by name. Try a deliberate break of the code only with the test that is to catch it. The full suite runs on GitHub at the merge request.
- The probe splits the seeds into parts run beside one another, as many as keep at least 5 GB free (this computer has 20 logical cores and had about 19 GB free; other sessions use it too). The human wants to play this tomorrow morning: run independent measurements beside one another.
- If you start agents of your own, these rules of this section and of the working copies bind them too, and you say it in their prompts.

## What to read

- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/testing.md`; the kind row of `coding.md` for any other file you change.
- Decisions of `foundations/decisions.md`, by heading `### D-<n> —`: D-1161, D-1162, D-142, D-146, D-151, D-438, D-1240.
- Play skill: the section "Send a character on a journey" and any sentence stating a number you change, in `.claude/skills/loop2-play/SKILL.md` and its copy `.agents/skills/loop2-play/SKILL.md`.
- Code and tests: `src/browser/sim/data/lands.ts`; `tests/sim/journey-fixture.mjs` (`toItsEnd`), `tests/sim/journey-attacks.test.mjs`, and every other test that states a number you change.

## The foundation step

Read `.the-way/task-cycle/skill/foundation_step.md` whole and write, with your code, what the task carries:

- Row 1 and row 2 of *Settlements to record* (sentences of D-151 and D-146).
- The projected entry "(new) — Is the difficulty of a journey measured?", whose words in the approved project definition are:

> The balance instrument does not measure journeys, and their first numbers come from an agent's trials and are corrected after the author of the game has played them.
>
> - **Scope:** balance-tools · simulation
> - **Based on:** none
> - **Relations:** TODO
> - **Verification:** TODO
> - **Origin:** none
>
> *Rationale:* A journey cannot be solved and its world is new each time, so there is no share of solved runs to count, and the author judges the difficulty by playing.
> *Rejected:* a measure of how far a good program gets — the author corrects the numbers by playing instead

  The definition is `the approved project definition in the author's notes`, section of that heading (read only that section). New decisions take numbers D-1625 to D-1629.

Write entries through the skills' files, as `foundation_step.md` gives.
