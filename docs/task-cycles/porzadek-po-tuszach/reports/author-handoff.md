# Handoff: author of the whole change — porzadek-po-tuszach

The person who requested this cycle delegated intermediate choices to the orchestrator. No answer of it is that person's approval.

- Worktree (work only here): `the task's worktree`, branch `task/porzadek-po-tuszach`, base `152fb7732df93d658ff86a6d746de1bdba01a69f`.
- Method: read `.the-way/task-cycle/change/SKILL.md` of the worktree whole; your variant is "the whole change as the one author".
- Frozen task, read whole: `.runs/task-cycles/porzadek-po-tuszach/task.md`. No spec, no plan. No entry is to be settled: *Settlements to record* is `none`.
- Your directory for working copies: `.runs/author/`.
- Report path: `.runs/task-cycles/porzadek-po-tuszach/reports/author-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- The other files of `.runs/task-cycles/porzadek-po-tuszach/` are not yours to read, save the ones named here.

## Answers of the start

- Trust boundary: no. Irreversible operation: no. Open design choice: none; names of the new files and functions are yours to choose under the guidelines.

## Working copies (word for word)

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in."

## What you read

- `AGENTS.md` of the worktree; `src/browser/AGENTS.md`.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`; `guidelines/coding-content-data.md` only if you change a data file (the task says the data do not change).
- Foundation: the parts `simulation` and `browser-view` of `foundations/part_map.md`; decisions D-1314, D-64, D-1311, D-1006, D-830, D-1040 in `foundations/decisions.md`; invariants `simulation-isolation`, `simulation-inputs`, `simulation-randomness`, `map-run-repeatability`, `action-in-progress`, `player-map-run-pace`, `content-identifiers`, `browser-view-framework`, `eslint-source-rules`, `prettier-source-format` in `foundations/invariants.md`.

## Another session works beside you (binding)

A second cycle (`zasady-z-kafelka`) changes this repository at the same time in its own worktree. Do not enter or touch its worktree. The files it changes today are listed in `.runs/task-cycles/porzadek-po-tuszach/neighbour-files.txt`; read it. You do not edit any of them, with two exceptions the task gives: the import line in `src/browser/sim/waited-things.ts`, and the row of a new file in a guideline table. Two consequences:

- `tests/sim/data.test.mjs` is on that list. The test of item 2 therefore goes into another test file (a new one, or one not on the list), and the existing test in `data.test.mjs` stays as it is.
- Item 1 changes callers of `madeBy`; where a needed edit falls into a listed file beyond the two exceptions, do not make it: keep the old name reachable there (for example by a re-export) or return the question.

The saved-game version and shape do not change; no game number changes.

## Running tests on this computer (binding)

- Memory is shared with other sessions. Run `tests/quality`, `npm ci` and any larger batch of tests always in the background through the shared queue: `python .runs/heavy/heavy.py of the main checkout -- <command>` (it waits for 5 GB of free memory). Before any other test run or build, check that at least 5 GB are free.
- Tests in 2 processes at most (`node --test --test-concurrency=2 …`).
- Wait for a result with a loop that checks for it, never with one fixed sleep.
- When you break code on purpose to see a test fail, run only the test that is to catch it.
- Do not run the whole gate (`npm test`) here: CI on the request runs it. Run the focused checks of your change, the linters and the foundation check.
- `npm ci` of this worktree is started by the orchestrator, log `.runs/orchestrator/npm-ci.log`, last line `exit=…` is printed by the shell that started it; wait for `node_modules` to be complete (the log ends with npm's summary) before you run tests.
- A browser is not needed for this change. If you use one all the same: one at a time, headless, with at least 6 GB free.

## Proof of unchanged play

`guidelines/coding-simulation-module.md`, section "When to read", gives the proof: an identical `sweep` result before and after the change (`sweep` plays maps, not the camp, so item 1 is held by the camp's tests). Run it under the queue above; for the "before" state use a worktree of the base under `.runs/author/`. Where `.claude/skills/loop2-balance/SKILL.md` names how to run `sweep`, follow it.
