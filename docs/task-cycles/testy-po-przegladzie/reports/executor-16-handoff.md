# Handoff: executor-16

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your answer is never that person's approval.

- Worktree (work from its root): the task's worktree
- Method: `.the-way/task-cycle/change/SKILL.md` (make-change), variant: "a slice, or the retry of a slice". Read it whole.
- Stage and boundary: slices 16 of the plan, in this order, and only them; you are the one agent of this package (the orchestrator's choice). Commit your work on the task branch (by path, English messages in the form of the repository's commits). Do not push.
- Base of the slice: cbd2fa1e5
- Frozen task: `.runs/task-cycles/testy-po-przegladzie/task.md`; plan: `.runs/task-cycles/testy-po-przegladzie/plan.md` (your passages are copied below).
- Spec: none. Trust boundary: yes (scripts/audit_dependencies.py, scripts/kitchen-sink.mjs, scripts/local-start.mjs). Irreversible operation: no.
- Working copies directory: `.runs/executor-16/`
- Report: `.runs/task-cycles/testy-po-przegladzie/reports/executor-16-report.md`. That file is the input of the cycle's scripts (task-cycle/remarks_check.py reads it).
- Keep each slice's own commits (never one commit across two slices), do each slice's checks, and give in your one report a section per slice with its base, head, checks with exit codes and the sections the method asks.
- `cycle.md` and the other files of the cycle's record directory are not yours to read unless named here.
- Slice 16 was added by the orchestrator after the plan; your section and *Read* are below. The logs of the CI run stand in `.runs/orch/ci/` (read them; they are not your working copy and stay).
- A change of D-950 or D-413 goes through `the-way-record-decision`; new decisions, if any, are numbered from D-1050.


## Your section of the plan, word for word

### Slice 16 — the four parts of CI end at about the same time (added by the orchestrator)

- **Goal:** Asked by the day advisor on Mariusz's behalf, not confirmed by him. Today the four parts of the run on GitHub take about 5.4, 8.0, 15.4 and 4.2 minutes (run 52538937475, logs in `.runs/orch/ci/part<n>.log`), so every request waits for part 3. The split is evened out so that the longest part takes about 8 to 9 minutes, by changing only how the gate is split into parts (`PARTS` and the shares of the Node test files in `scripts/test.py`) and the texts that state the split. The report says, from those logs (further runs may be read with `gh`), where the time of the tests of the game's save comes from (`tests/sim/carried-*.test.mjs` among them), with the numbers, and gives the expected time of each new part with the arithmetic. No test and no game code changes to make a test faster. Where evening out needs more than a change of the split (a test file cut in parts, a change of the workflow's machines, a change of what a test does), nothing of that is made: return with the split that the change of split alone reaches, or with no change, and say what more it would take.
- **Change:** `scripts/test.py` · `tests/quality/test_test_gate.py` · `README.md` · `foundations/decisions.md`
- **Read:** `foundations/decisions.md:1-1` D-950 · `foundations/decisions.md:1-1` D-951 · `foundations/decisions.md:1-1` D-413 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-python-script.md` · `scripts/test.py` · `.github/workflows/tests.yml`
- **Model:** same — measuring and weighing the split needs judgment
- **Risk:** none
- **Checks:** Tests in 2 processes, single files first, larger ones through the queue, never `npm test` with no file. A check without running the tests that the parts together still hold every test file exactly once (the script can name the files of each part). `npm test -- tests/quality/test_test_gate.py` through the queue; `python -B .the-way/elements/common/foundation_check.py`. The time of the parts is measured only by the run on GitHub of the request.
- **Depends on:** none

## Passages of the task your *Read* names


## Also read (current ranges; where they differ from the plan's, these hold)

- `foundations/decisions.md:1913-1925` D-950
- `foundations/decisions.md:1926-1939` D-951
- `foundations/decisions.md:1754-1770` D-413
- `guidelines/coding.md` 
- `guidelines/testing.md` 
- `guidelines/coding-python-script.md` 
- `scripts/test.py` 
- `.github/workflows/tests.yml` 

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

## Limits of this computer (the user's words bind every agent)

Several sessions work on this computer at once.
- Before every test run or build, check that at least 5 GB of memory is free.
- Tests always run in 2 processes. Never use `--free 10` and never 6 processes.
- Run single test files first. Every larger batch of tests, `tests/quality`, `npm ci` and every longer
  measurement goes in the background through the shared queue:
  `python .runs/heavy/heavy.py of the main checkout -- <command>`
- Wait for a background result with a loop that checks for it, never with one fixed sleep.
- Never run the full gate (`npm test` with no file) on this computer; CI on the request is the gate.
- At most one browser at a time, only with at least 6 GB free, headless.
