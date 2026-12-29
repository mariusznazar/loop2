# Handoff: author — task krotsze-testy-zapisu

You make this change as the one author of a task cycle of the-way. The person who requested the
cycle delegated intermediate choices to the orchestrator; never call anything their approval.

- Worktree (work only here): `the task's worktree`,
  branch `task/krotsze-testy-zapisu`, base `76717179d62f998354947cd0efbed518bc73316f`.
- Method: read `.the-way/task-cycle/change/SKILL.md` of the worktree whole. Your variant is
  "the whole change as the one author".
- Foundation step: read `.the-way/task-cycle/skill/foundation_step.md`.
- Stage and boundary: the code, tests, guidelines and foundation entries of the task, committed
  on the branch; you return before review. No push, no request, no merge of `main`.
- Frozen task, read it whole: `.runs/task-cycles/krotsze-testy-zapisu/task.md`. No spec, no plan.
- Report path: `.runs/task-cycles/krotsze-testy-zapisu/reports/author-report.md`. The report is the
  input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
  `cycle.md` and other files of the record directory are not yours to read.
- Working copies directory: `.runs/author/`.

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

## Answers of step 4

- Trust boundary: yes. `src/browser/sim/carried-team.ts` (item 4) reads a saved document from
  outside; `scripts/kitchen-sink.mjs` and `scripts/drawings.mjs` (item 5) are trust-boundary files
  of build-tools. Code review checks crafted input there.
- Irreversible operation: none.
- Open design choice: none. How the field tests reach the same verdicts with fewer readings is a
  way of making what the task settles; the task's *Context* gives one example route and its weak
  point. Name your route and its proof in the report.

## What to read

- `guidelines/coding.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-node-script.md`,
  `guidelines/coding-python-script.md`, `guidelines/testing.md`, each whole. `AGENTS.md` of the
  repository.
- Decisions of `foundations/decisions.md`, each whole: D-77, D-413, D-950, D-206, D-213, D-549,
  D-537, D-479, D-27. Open another decision where your work meets it.
- Invariants of `foundations/invariants.md`: gate-parts, node-test-selection,
  focused-test-execution, mutation-test-selection, drawings-server-access, preview-server-access,
  and those a test you alter cites.
- The part map `foundations/part_map.md`: simulation, build-tools, test-helpers.

## Orchestrator's limits and choices that bind you

- New decisions, if any, are numbered from D-1080. A parallel task takes other numbers.
- A parallel task (`czynnosc-nie-do-polowy`) also edits `guidelines/coding-saved-game.md` and
  merges first. Keep your edit of that file local to the lines the task names.
- Another task (the cook's first map) adds a saved-game version after this one merges; write the
  list "what the author of a shape change does" so that it serves it.
- Do not edit `AGENTS.md`. The request will report the gap the task names in item 3.
- Speed matters: the next task waits for this one.
- Acceptance criteria: the list of deliberate breakages runs against the tests before the change
  and after it; your report carries the table with both columns (each breakage, what detected it
  before, with the field's name, and after). Keep the breakage inputs and the command in
  `reports/`. Run a breakage only with the test file meant to detect it, never with the whole set.
- Times measured on GitHub come only from the request's CI run. Give your local before and after
  times, how you expect them on GitHub, and how you weighed `PARTS` in `scripts/test.py`; the
  orchestrator hands you the CI times afterwards if they miss the goal.

## Rules of this computer (from the user, binding)

- Before every test run and build check that at least 5 GB of memory are free.
- Tests run in 2 processes (`--test-concurrency=2`, or the equivalent of the runner).
- Wait for a result with a loop that checks for it, never with a fixed sleep.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the
  shared queue: `python <the computer's shared queue script> -- <command>`. The same holds
  for your own subagents, if you use any.
- Do not run the full gate locally (`npm test` with no file). CI on the request is the gate. Run
  focused files (`npm test -- <file>`), and the foundation check
  `python -B .the-way/elements/common/foundation_check.py` and
  `python -B .the-way/instruction-files/check_instructions.py` on their own.
- A browser, if one is needed at all, one at a time, headless, with at least 6 GB free.
