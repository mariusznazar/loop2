# Handoff — slice 1, follow-up: rotate the patch lattice

Stage: a follow-up of your slice 1 by `make-change` (.the-way/task-cycle/change/SKILL.md), same boundary rules; your earlier handoff still holds. Slice 2 is committed meanwhile (c94aa46cb): read `git log` before you start; its tests read your tiles.

## Delegation and limits (all agents of this cycle)

The person who requested this cycle delegated intermediate choices to the orchestrator. Never present an answer as that person's approval. Send questions back to the orchestrator; never ask the human.

- Worktree (work only here; run every command from its root; never `cd` to the main checkout): `the task's worktree`
- Process root: `.the-way`. You have no skill tool: read every method as a file. Never substitute a global skill.
- Another session works in parallel in another worktree of this repository; do not touch other worktrees. Never use bare `git stash`.
- Write all texts of the product (comments, identifiers, commit messages) in English; strings the game shows and the foundation's entries follow the repository's own convention. Commit by explicit paths, never `git add -A`.
- New decisions are numbered from D-1160 up to D-1179. Do not raise the version of the saved game state.
- Do not run the whole `tests/sim` or `tests/view` directories locally, only named files; never run the full gate (`npm test`) locally. All tests run later on GitHub.
- Before any test or build, check that at least 5 GB of memory is free; run tests in at most 2 processes; wait for a result with a loop that checks for it, never with a fixed sleep.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <the shared queue script of the main checkout> -- <command>`.
- A probe that breaks code on purpose runs only with the test meant to catch it.
- The files of the cycle's record directory (`cycle.md`, other agents' handoffs, reports, findings) are not yours to read unless this handoff names them.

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

The report file named below is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. If the write is refused, return the whole report as your answer.

Your directory for working copies: `.runs/executor-1/`.

## What to change

The orchestrator's choice, from the answer of the day advisor, who answers for the human (the human wants a world surely new at every journey):

- The lattice of the patches is rotated around the camp by an angle drawn from the seed, so that patches lie elsewhere in every world. The set of angles is large (not only the six that map the hexagonal lattice onto itself).
- Every guarantee stays by construction: touching tiles of different patches are of different lands, the camp is in the middle of a patch of Las, Las lies within 3 steps of the camp; one seed gives one tile in any order.
- The same seed must give the same world in every browser: do not use `Math.sin`, `Math.cos` or other functions whose results JavaScript engines may round differently; a unit vector can be drawn and normalised with arithmetic and `Math.sqrt`.
- Tests on many seeds in `tests/sim/journey-tiles.test.mjs`: neighbouring patches differ, the camp lies in Las, and in a given direction from the camp different seeds give different lands (and different patch borders), so that a fixed lattice would fail the test.
- Measure, with a one-off script in your directory, the share of journeys that see all three lands when they turn back at the 26th tile, before and after the rotation, on many seeds; D-1163's rationale quotes about 85 % from a model whose method is in `.runs/ of the main checkout: swiat/lands2.mjs` (read only; run nothing from the main checkout). Report the numbers; do not edit foundation entries.
- Then run your slice's checks again, and `npm test -- tests/sim/journey-size.test.mjs`, `journey-world.test.mjs`, `journey-paths.test.mjs`; report the three saved-form sizes anew.

Commit and write your report to `.runs/task-cycles/swiat-podrozy/reports/executor-1-followup-report.md`, with the same sections as your slice report.
