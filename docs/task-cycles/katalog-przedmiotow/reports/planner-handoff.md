# Handoff — planner of the task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree and method

- Worktree: `the task's worktree` — work from its root. Task branch `task/katalog-przedmiotow`, base commit `81bfa931451473bd471c0f53380ba04976f41a5a` (the head now).
- Method: read `.the-way/task-cycle/plan/SKILL.md` of that worktree whole and follow it. A file it names is read when the step that names it comes.
- Stage and boundary: you write the plan, `.runs/task-cycles/katalog-przedmiotow/plan.md`, and its size report `.runs/task-cycles/katalog-przedmiotow/plan-size.md`, and return before any slice is made. You write no code, no test and no foundation entry.

## Sources

- The frozen task, read whole: `.runs/task-cycles/katalog-przedmiotow/task.md`. No spec was written.
- `.runs/task-cycles/katalog-przedmiotow/cycle.md` and the other handoffs, reports and findings of the record directory are not yours to read.

## Answers of the start of the cycle

- Trust boundary: yes — `src/browser/sim/saved-game.ts` and `src/browser/sim/previous-programs.ts` (the load of a saved game and the reader of previous programs) and `assets/icons/**` (new icon files taken from outside, game-icons.net); `src/browser/view/judging-cache.ts` too if the change touches it. Mark every slice that touches such a file with that risk.
- Irreversible operation: no.
- Open design choice at start: none found by the orchestrator. What the task leaves to the cycle (numbers of point 2, the kind of revealing event of the loot, the words of the chronicle entry of the loot, the wording of wear on a tile, the choices of point 13) is settled behaviour to be made or free numbers.

## What changed since the task was accepted (2026-11-29) — check each against the code

- Merged since: PR 188 (task 9: stone, rope, club, weapon wear, repair, „Uderz — {rzecz}”), PR 190 (task 10: pieces kept one by one), PR 191 (the mage's spells), PR 192 (the mage's maps, among them Pustkowie and Martwa strefa, and new rules of maps). The task's text was written before them in part; read decisions and code as they stand now.
- Point 13 of *To do* was added to the task on 2026-11-30 from the review of PR 190; its line references are of that time.
- Point 4 names three maps for mushrooms and herbs; maps added since get them only where the ladder's rungs inherit them from those three. Point 11 measures every map the game has now.
- Point 12: the orchestrator found no tutorial hints in `src/browser/sim/data` at the base; verify.
- The saved game's version at the base is 15 (`SAVED_GAME_VERSION`).

## What you read of the foundation (select entries by identifier; read each as the foundation's reading method gives)

- An index of selected decisions: `.runs/orchestrator/index.md` (sections Gear of a character, Items kept piece by piece, Gathering, campfire and backpack, Combat, and the decisions the task names). Open whole the decisions the work changes, goes against, or whose binding sentences leave open what the work has to do — at least every decision under *Decisions in play* ("Obecne decyzje, które zadanie zmienia") of the task.
- Decisions of spells, maps, chronicle, rule panel, screens, scene, balance measurement and saved game that the merged tasks added and your slices reach: select them yourself by `.the-way/elements/common/decision_index.py` (with `--sections`, then `--section`/`--decision`, output into your working directory) and name each in your report as a reach.
- Invariants (`foundations/invariants.md`, each by its identifier): previous-save-programs-reader, previous-save-slot, save-version, content-identifiers, program-closed-lists, rule-state-from-pick, program-rule-pick, icon-file-content, icon-credits, instrument-game-agreement, balance-instrument-repeatability, balance-instrument-file-writes, first-map-balance, first-map-stock, map-run-layout, map-run-repeatability, simulation-randomness, minute-span-split, catch-up-state, copy-save, saved-program-edit, character-team, loop-practice-payment, loop-run-knowledge, trip-transfer, trip-run-end, trip-plan-progress, first-exploration-discovery, judging-cache-reading, function-and-file-size, node-test-selection, mutation-test-selection, simulation-type-check, terrain-drawing-numbers, browser-view-token-values, sprite-file-content, sprite-credits, document-test-memory-limit.
- Part map `foundations/part_map.md`: the parts simulation, browser-view, balance-tools, build-tools, agent-workflow, test-helpers.
- Glossary `foundations/glossary.md`, whole.

## Guidelines (each whole)

`guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-balance-instrument.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, and `src/browser/AGENTS.md`. Where a slice touches measuring or pictures of the scene, `.claude/skills/loop2-balance/SKILL.md` and `.claude/skills/loop2-scene-art/SKILL.md` are the repository's instructions for it. Propose in each slice's *Read* which of these files its agent reads, whole. Name in your report what you find missing or uncertain in the guidelines.

## Limits of this cycle

- No agent of the cycle runs the product's full gate (`npm test` with no file); a slice's *Checks* are focused checks. The full gate is the orchestrator's, and it waits for a start signal from outside this cycle, because a full run takes several gigabytes of memory.
- Nobody pushes, opens a request or deploys but the orchestrator.
- The full measurement of point 11 (balance instrument, mode `progression`, about 4.5 minutes or more) belongs to a slice of its own or to the slice that tunes numbers; plan it so that its tables reach the request's description, without program content.

## Working copies

Your directory for working copies is `.runs/planner/` of the worktree. The rule, word for word:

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

## Report

Write your full report to `.runs/task-cycles/katalog-przedmiotow/reports/planner-report.md`, as your method gives it. That file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, a one-line check result, and the path of the report.
