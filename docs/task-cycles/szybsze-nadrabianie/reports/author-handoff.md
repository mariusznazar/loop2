# Handoff — the one author

You act with the user's delegation for this task cycle.

- Worktree (work from its root): `.runs/worktrees/szybsze-nadrabianie`, branch `task/szybsze-nadrabianie`, base `a42951e35`.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole. Your variant: "the whole change as the one author". It includes the foundation step (`.the-way/task-cycle/skill/foundation_step.md`): the task has no *Settlements to record* row, but its *To do* 4 changes the rationales of D-247 and D-239, so those entries are written by `.the-way/elements/decisions/skill/SKILL.md`, read as a file.
- Frozen task (read whole): `.runs/task-cycles/szybsze-nadrabianie/task.md`. No spec, no plan.
- Two questions at start: trust boundary no; irreversible operation no.
- Your directory for working copies: `.runs/author/`.
- Report path: `.runs/task-cycles/szybsze-nadrabianie/reports/author-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read, save the files this handoff names.

Working copies (copied from the cycle's skill):

> An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
> clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
> directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
> in the system's temporary directory, in the scratch directory of a session or in the main checkout
> of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
> populated, and the dependencies those checks need installed as the product's own rules give,
> before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
> itself under its session's directory is moved into the agent's directory and the original removed,
> except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
> says, to the place the product's foundation settles for screenshots, and into the agent's directory
> only where no such place is settled. The files that a product's own tools and tests make by
> themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
> each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
> `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
> command of a probe that shows a finding among them, and states in
> the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
> all the same and names in the report the remainder, with its full path and the reason it stayed. It
> removes a copy, as any directory, by its path written out in full in the command, never through a
> shell variable: an empty variable turns the removal on the directory the shell stands in.

## What to read

- Decisions, each whole: D-247, D-239, D-240, D-242, D-300, and what "Reading the foundation" adds for part `simulation`. Invariant `catch-up-minutes`.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/testing.md`.
- `.claude/skills/loop2-balance/SKILL.md`: at least the sections "A rebuild of the simulation" and "Threads".

## Trial material

- The trial diff: `.runs/szybsze-nadrabianie/proba.diff` (against a42951e35). It is trial material, not finished code: judge every hunk, and format it by the repository's rules.
- Beside it: `measure-away.mjs` (builds the layouts of the task's table; take the layouts from it unchanged), `same.mjs` (digest of the whole catch-up result; it is a tail to append to the setup of `measure-away.mjs`), `pairs.sh`, `sweeps.sh`. Copy what you need into `.runs/author/`; do not edit the originals. None of these scripts goes into the repository.

## Weakest point to check by name

"The game computes exactly what it computed before, down to every draw." Look at least at: the order in which `skillBonus` now adds its terms (it follows the order of the save's ranks, which the player's purchases set, not the order of `BRANCHES` — floating-point sums depend on order, and a probe with the trial's seeds had whatever order its setup made); a rank held under another skill or for a branch the data no longer has; whether anything `judgeProgram` skips with `unmarked` has an effect besides the mark; the early returns of `nearestByWalking` and `campfireTarget` against what the full path search returned, ties and unreachable tiles included; `placesTaken` with absent, zero and undefined entries and its order of addition. Whether the change touches the code of enchanted things, which the balance skill would prove by two full measurements instead of `sweep`: the task expects `sweep` because `enchanting.ts` stays untouched; state what you find, and return `questions` if `sweep` cannot prove a place you change.

## The proof and the measurements (you run them)

- Task *To do* 2: `sweep` of every reference program on its map, seeds 1-500, base against change, same flags, `cmp` identical, as "A rebuild of the simulation" gives; plus the comparison of the whole 30-day catch-up result (state and events) for every layout of the task's table.
- Task *To do* 3: times of both codes taken alternately, 5 repeats, every layout of the table.
- Task *To do* 4: new code's times for every layout D-247 and D-239 give today (also "Las" with loops that can die, "Las" half and half, one character after 8 h, 7 d and 30 d), one series, median of 5; then rewrite the rationales as the task says.
- The acceptance criterion: median at most 5 s in every layout of the table, without other heavy work beside. Before a timing series check that no other run is in `.runs/heavy/run/` and no other heavy process works, and say in the report what ran beside.
- Give in the report, for the request's description: the commands and flags of the proof, the method of the timing, the table of times before and after, the computer and the Node version.

## Resources and rules of this machine (binding)

- Before every test run and build check that at least 5 GB of memory is free. Tests run in 2 processes. Wait for a result with a loop that checks for it, not with a fixed sleep.
- `tests/quality`, `npm ci`, the sweeps and larger batches of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Breaking code on purpose to try a test: run it only with the test that is to catch it.
- Do not run the whole test set, nor the whole directory `tests/sim` or `tests/view`, on this computer. GitHub runs the whole set at the pull request; the orchestrator orders an earlier run if one is needed, so tell it in the report rather than running it.
- A browser only one at a time, with at least 6 GB free, headless.
- The repository is public: no private paths (such as paths of this computer) in code, commit messages or the rationales.
- Commit messages in English, in the form of the repository's history; `git add` by explicit paths; do not push.
- A new decision, should one be needed, takes the numbers from D-1710. Another task, ending beside this one, also changes `foundations/decisions.md`.
- Where your return is `questions`, name them; do not wait for a human.
