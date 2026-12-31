# Handoff: author

The person who requested this cycle delegated intermediate choices to the orchestrator. Ask the orchestrator, never a human, and label nothing as a human's approval.

- Worktree (your root; run every command here): the task's worktree
- Branch: `task/porzadek-po-tuszach-zasady`, base `9f21e54c9` (main with PR 328 and 329).
- Method: `.the-way/task-cycle/change/SKILL.md`. Your variant: **the whole change as the one author**. Read it whole, and a file it names only when its step comes. You do the foundation step with your code by `.the-way/task-cycle/skill/foundation_step.md`; the task carries no settlement row and no projected entry.
- Frozen task (read whole): `.runs/task-cycles/porzadek-po-tuszach-zasady/task.md`. Its source was accepted 2026-12-31. No spec, no plan.
- Report: `.runs/task-cycles/porzadek-po-tuszach-zasady/reports/author-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.
- Your directory for working copies: `.runs/author/`.

Working copies, copied word for word from the cycle's method:

> An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

## Answers at the cycle's start

- Trust boundary: no. Irreversible operation: no.
- Open design choice: none. Names of the new functions and of the new file, and the file the "visible at once" list and the defence-turn function live in, are yours to choose within the task text ("przy walce" = by the combat code) and the guidelines; name the choices in your report.
- A rebuild: the game must play the same. Numbers of the game, the shape of the save and its version do not change. **Do not raise the save version.**
- Out of bounds: another session, `loop2-przebieg-podrozy`, is building the run of a journey (task "przebieg podróży"). Do not touch its scope.
- If what PR 329 put on main moved any place the task's "Context" names in a way that would change the game's behaviour, return with that as a question instead of deciding it.

## Order of work the task asks for

1. Before any code moves, add the two tests of the third acceptance criterion (the creature does not get to strike in the first round: one test of the mark at a rule „Odskocz”, one of the reason of its fault) and see them pass on the unmoved code. Commit them before the moves.
2. Before any code moves, also produce the "before" side of the `sweep` proof (below), in the worktree itself.

## The proof by `sweep`

`guidelines/coding-simulation-module.md`, "When to read", and `.claude/skills/loop2-balance/SKILL.md`, section "A rebuild of the simulation": every reference program plays its map on seeds 1-500 before and after, same flags, and the `--out` files are identical (`cmp`). Keep the outputs under `.runs/author/`, the commands as a script there, and copy the script and a table of program → identical/different into your report (the outputs themselves go with your directory). The task touches no code of enchanted things unless your change does; if it does, say so and return that as a question before any full measurement. Run the instrument with 2 threads at most.

## Rules of this computer (they bind you)

- Do **not** run the whole set of tests, nor the whole directories `tests/sim` or `tests/view`, locally, and no full gate. Run only the test files that concern the change. The orchestrator orders all tests from GitHub.
- Before any test run or build, check that at least 5 GB of memory is free. Run tests in 2 processes (`node --test --test-concurrency=2`).
- `npm ci`, anything under `tests/quality`, the `sweep` runs and any larger batch of tests run always in the background through the shared queue: `python <the shared queue script for heavy commands on the author's computer> -- <command>`. Wait for its result with a loop that checks for completion, not with a fixed `sleep`.
- Break code on purpose only together with the one test that is to catch it.
- No browser is needed: the player sees no difference.

## What to read

- Decisions (`foundations/decisions.md`, each whole): D-480, D-1315, D-1311, D-1313, D-1263, D-1006, D-135, D-1040, D-305. Add what the reading method of the-way selects if your change reaches further.
- Invariants (`foundations/invariants.md`): map-run-repeatability, simulation-randomness, simulation-import-cycles, new-mechanic-entries, rule-state-from-pick, program-rule-pick, cross-part-imports, simulation-isolation, function-and-file-size, simulation-type-check, save-version.
- Part map (`foundations/part_map.md`): the entries `simulation` and `browser-view`; the glossary entries of the terms you use.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-simulation-module.md` (the new file of rules gets its row in "Files of this kind"), `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`; `src/browser/AGENTS.md`.

## Commits

Commit messages in English with the repository's `type: :emoji:` form; `git add` by explicit paths only. Do not push.
