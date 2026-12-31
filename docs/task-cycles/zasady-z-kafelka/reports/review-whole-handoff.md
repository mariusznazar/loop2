# Handoff: review of the whole change — zasady-z-kafelka

The person who requested this cycle delegated its intermediate choices to the orchestrator. You made none of this change.

- Worktree (work only here, run everything from its root): `the task's worktree`
- Method: `.the-way/task-cycle/review/SKILL.md` — read it whole; a file it names only when its step comes. Your stage is the review of the whole change.
- Range: `152fb7732df93d658ff86a6d746de1bdba01a69f..68c9f7d20` on `task/zasady-z-kafelka`. One author, no plan, no spec.
- Frozen task, read whole: `.runs/task-cycles/zasady-z-kafelka/task.md`. The author's report: `reports/author-report.md` in the same directory. You may also read `compare-runs.mjs`, `compare-result.json`, `compare-sensitivity.sh` and `compare-sensitivity.txt` there: the proof of the first acceptance criterion.
- Start answers: no trust boundary, no irreversible operation, no reserved choice.
- You select your own foundation and guidelines by the parts of the change.
- Directory for your working copies: `.runs/review-whole/`
- Report path: `reports/review-whole-report.md` in the record directory. That report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read, save those named here.

## Checks held back

The full gate (`npm test`, with all of `tests/quality`) runs in CI on the pull request. The comparison of runs was made by the author (36 minutes); do not run it again in full — a narrowed run of it is yours if a finding needs it. The two `progression --full` measurements are the orchestrator's, on GitHub. Targeted tests and probes are yours.

## Running commands on this computer (binding)

- Before any test or build run check that at least 5 GB of memory is free.
- Tests run in 2 processes. Wait for a result with a loop that checks for it, never a fixed sleep.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- When you break code on purpose as a probe, run only the test that has to catch it, on your own copy.
- A browser, if you need one, one at a time, headless, only with at least 6 GB free.
- A question goes back to me with status `questions`.

## Working copies (word for word from the skill)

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
