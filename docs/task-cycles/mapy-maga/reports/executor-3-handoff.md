# Handoff — executor of slice 3, task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`; the base of your slice: `83781fd84ff0aa4a51b48813936b7dd2e0e3f879`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole; read a file it names only when the step or variant that names it comes.
- Your stage: make slice 3 of the plan and nothing of any other slice; commit your work by path on the task branch; return before review.
- The frozen task: `.runs/task-cycles/mapy-maga/task.md`; the reviewed spec: `.runs/task-cycles/mapy-maga/spec.md`; the plan: `.runs/task-cycles/mapy-maga/plan.md`. Read of them the passages copied below.

## Answers of the two questions at start

- Trust boundary: yes — `src/browser/sim/saved-game.ts` (slice 9).
- Irreversible operation: no.

## Your slice, word for word from the plan

### Slice 3 — The solving condition moves out of run.ts

- **Goal:** `src/browser/sim/run.ts` stands at 796 of the 800 lines of code D-425 allows a file, and Slice 5 reads the character's skills there. The functions of the solving condition — `solvingRequirements`, `meetsSolving`, the types `SolvingRequirementKind`, `SolvingRequirement` and `RequirementCount` and any helper only they use — move into a new module `src/browser/sim/solving.ts`, with no change of behaviour; `run.ts` imports from it what it uses and re-exports what other modules import from `run.js` today (`src/browser/view/end-window-lines.ts`, `src/browser/view/run-header.tsx`, `src/browser/view/status-row.ts` and tests), so no importer changes. The run of the size rule shows `run.ts` well under 800. The two cases of `tests/view/maps-screen.test.mjs` that list the open maps of a state with Las solved without Pustkowie, left failing by Slice 2 — „with no map named the catalog holds the open maps alone, the solved ones folded, and the right area says to pick from it” and „a row is a link to the map's address, its circle says whether the map is solved, and the map named is the marked row” — take Pustkowie in their expected lists; no other case of that file changes, and the file changes by search within the lines its *Read* names.
- **Change:** `src/browser/sim/run.ts` · `src/browser/sim/solving.ts` · `tests/view/maps-screen.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `foundations/decisions.md:854-872` D-425 · `guidelines/testing.md` · `tests/view/maps-screen.test.mjs:1-300`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/completion.test.mjs` · `npm test -- tests/sim/held-items.test.mjs` · `npm test -- tests/view/status-row.test.mjs` · `npm test -- tests/view/held-items-bar.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `node tests/quality/eslint-size-rules.mjs` · `npm test -- tests/view/maps-screen.test.mjs`
- **Depends on:** none

## Passages your *Read* names, word for word

none

## Foundation entries to read, each whole, with their current ranges

- D-425: `foundations/decisions.md:854-872`

## Guidelines, code and tests to read

- `guidelines/coding.md`
- `guidelines/coding-simulation-module.md`
- `guidelines/testing.md`
- `tests/view/maps-screen.test.mjs:1-300`

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names.
- Your directory for working copies: `.runs/executor-3/`.
- Report: `.runs/task-cycles/mapy-maga/reports/executor-3-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as your method gives it, with each check's command and exit code, your own-work check, the sections **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies. Return your status, your commits, a one-line check result and the report's path.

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

## A rule of this session

Never run `npm test` without a file, or any other full run of the product's test gate: the human asked that the full gate wait for a signal of the day's advisor, which only the orchestrator handles. A focused test runs with `npm test -- <one file>`, as your slice's *Checks* give.
