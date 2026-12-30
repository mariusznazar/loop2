# Handoff — executor of slice 4

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, your slice's base 05f0eb536fd8c3e907dfbeb986a9c06dee7fcfbb
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
- Answers at the start: trust boundary yes (the saved game files of `src/browser/sim/` and `assets/icons/**`); irreversible operation no.
- Your section of the plan is copied below from `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`; do not open the whole plan or task.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-4-report.md`. The cycle's scripts read this file, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name (the icon grids `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json` are yours to read where your Read names them).
- Where `npm` dependencies or the build are missing in the worktree, install them with `npm ci` through the heavy queue.
- Return: status, commits, a one-line check result naming what failed or did not run, report path.

## Current ranges (where they differ from the plan's, these hold)

- simulation: `foundations/part_map.md:37-56`
- browser-view: `foundations/part_map.md:3-36`
- content-identifiers: `foundations/invariants.md:236-246`
- simulation-import-cycles: `foundations/invariants.md:1607-1616`

## Your section of the plan

### Slice 4 — the screens read a dish and the nouns of actions from one place

- **Goal:** No behaviour changes. A preparation, so that a new kind of effect of a dish and a new action need no change of a screen to pass the type check. `src/browser/sim/cooking.ts` gets the functions that say how many minutes a dish works and which need it slows by what percent, null where it slows none; `src/browser/view/body-row.ts`, `src/browser/view/knowledge-facts.ts` and the simulation's own readers `src/browser/sim/worn.ts` and `src/browser/sim/landing.ts` ask them and read `slows` of a row no more. Where a dish slows no need, the line under a value, the explanation and the sentence of Wiedza about the slowing are absent, which no present dish shows. The table `DOING_NOUN` of `src/browser/view/rule-fault-words.ts`, the noun of each action with null for the walks, moves as it is to the new file `src/browser/sim/data/action-nouns.ts` beside the other words of the data, still exhaustive over the actions. The existing tests prove it, unchanged. The table of data files of `guidelines/coding-content-data.md` gets its row. Rules of this computer: at least 5 GB of memory free before a run of tests or a build, tests in 2 processes, a larger batch and `tests/quality` in the background through `python <the shared queue's script> -- <command>`, a result awaited by a loop that looks at it, never the full gate `npm test`.
- **Change:** `src/browser/sim/cooking.ts` · `src/browser/sim/worn.ts` · `src/browser/sim/landing.ts` · `src/browser/view/body-row.ts` · `src/browser/view/knowledge-facts.ts` · `src/browser/view/rule-fault-words.ts` · `src/browser/sim/data/action-nouns.ts` · `guidelines/coding-content-data.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-55` simulation · `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `foundations/invariants.md:236-245` content-identifiers · `foundations/invariants.md:1607-1615` simulation-import-cycles
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build` · `node --test --test-concurrency=2 tests/view/body-row-dish.test.mjs tests/view/body-row.test.mjs tests/view/knowledge-facts.test.mjs tests/view/rule-fault-words.test.mjs tests/view/rule-fault.test.mjs tests/sim/dish-effect.test.mjs tests/sim/warm-meal.test.mjs tests/sim/content-identifiers.test.mjs` · `python -B -m unittest tests.invariants.test_cross_part_imports` · `python -B -m unittest tests.quality.test_guideline_tables`
- **Depends on:** Slice 1 · Slice 2 · Slice 3

## Passages of the task

none named

## Working copies

Your directory for working copies is `.runs/executor-4/`.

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

## Rules of this computer and this task (from the human)

- Before every run of tests or of a build, check that at least 5 GB of memory is free. Run tests in 2 processes. Wait for a result in a loop that looks at it, never with a fixed sleep.
- `tests/quality`, `npm ci` and every larger batch of tests run in the background through the shared queue: `python <the shared queue's script> -- <command>`. This holds for your own subagents too.
- Break code on trial (to see a test fail) only while running the test that is to catch it, not a whole batch.
- Never run the full gate (`npm test`) on this computer; CI on the request is the gate.
- One browser at a time, headless, and only with at least 6 GB of memory free.
- New decisions of this task are numbered from D-1090.
- Do not use bare `git stash`. Commit by explicit paths, never `git add -A` or `git add .`. Commit messages are in English, in the form of the existing ones.
- Scripts that rewrite a file keep its line endings.
- Every file you read or edit lies under the worktree . Never edit anything under <main checkout>/src, /tests or /foundations: that is the main checkout.
- A Python test of tests/invariants run by itself needs `PYTHONPATH=tests/invariants` before the command.
- Do not run all of `tests/sim/*` or of `tests/view/*` locally: run only the test files your work changes and those the plan names in its Checks. The whole suite is counted on GitHub.
- That limit holds also when a search finds many test files naming what you changed: run the ones that test the changed behaviour, a dozen or so, not every file that mentions a word.
