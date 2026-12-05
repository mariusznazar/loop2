# Handoff: planner, task samouczek

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. Your stage is the planner's: write the plan and its size report, make no slice, write no code, no test and no foundation entry.

- Worktree: `the task's worktree` — work from its root. Branch `task/samouczek`, base `3c0112826ab5734129b19169a4d23add34ecc40e` (the head now).
- Method: `.the-way/task-cycle/plan/SKILL.md`. Read it whole; read a file it names only when its step comes.
- Frozen task: `.runs/task-cycles/samouczek/task.md` (sha256 2b75d118c2db6a9c). Read it whole.
- Spec: none; the cycle found no open design choice.
- Trust boundary: yes — `src/browser/sim/saved-game.ts` (the load of a saved game), and `src/browser/sim/previous-programs.ts` if the change touches it. Mark the slices that change them.
- Operation that cannot be undone: none.
- Checks carried by a move of the pin: none; the pin did not move.
- Plan: `.runs/task-cycles/samouczek/plan.md`; size report: `.runs/task-cycles/samouczek/plan-size.md`.
- Report: `.runs/task-cycles/samouczek/reports/planner-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/planner/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read.
- Run no whole test suite and no `npm test`, and put no such run into any slice's *Checks*: the human has the full gate wait for a signal from outside the cycle. The plan's *Checks* name focused test files.

## Answers of the orchestrator that bind the plan

1. The task's *Decisions in play* and the facts of its *Context* were read at 71cb1f1c; tasks 9 (kamień i tłuk), 10 (pieces of items), 11 (catalog of items), 12 (spells of the mage), 13 (maps of the mage) and 26 (first tool) of the same project plan have been merged since. Read the decisions and the code as they stand at the base: line numbers, names and the version of the saved game (17 at the base) have moved.
2. *To do* 10 holds: tasks 11 and 12 are in. Plan the check of the sentence of every hint, of the reason of *To do* 5 and of the explanation of health against the game at the base — 6 and 7 above all, and also what the maps merged since solve a map by — and the correction of a sentence that is no longer true, keeping the rule of the task's question 7 (a hint says what is on the screen and how the game works there, and advises no action and no program rule). Name in the plan's *Choices* each sentence you find that has to change, with the old words, the new words and the reason, so that the request can put them before the human.
3. The second place of hint 7 stands at the rewritten action of feeding a campfire that task 11 brought, as *To do* 10 says.
4. The styleguide rule of *To do* 8 is written by reading `.the-way/product-guidelines/styleguide/SKILL.md` as a file (the cycle's agents have no skill tool); the slice that writes it names that file in its *Read*. What the task carries under *Questions carried to cycle* — the data file of the hints and their moments, the look of the frame in the roles the styleguide has, the side of the element it lies on (two hints standing at once, hint 6 beside an open explanation of a value), the place of the reason beside „Dodaj regułę z tym” — is for the cycle: choose it in the plan and name it in *Choices*. A value the file of design tokens does not hold does not enter it.
5. Each slice that changes a screen walks its states in the running product as its method gives; a walk may be carried to a later slice where the plan names it there.

## Foundation

Select by "Reading the foundation" of `.the-way/elements/common/way_of_working.md`. Two indexes of the decisions of the topics the task touches are written for you: `.runs/orchestrator/index.md` and `.runs/orchestrator/index-run.md` (each lists decisions in full by their binding sentences, and others by heading); you may run `.the-way/elements/common/decision_index.py` for more, writing into your directory.

- Read whole, by identifier, the decisions the task names and changes (`foundations/decisions.md`): D-18, D-23, D-39, D-40, D-44, D-45, D-118, D-119, D-121, D-122, D-123, D-124, D-206, D-280, D-285, D-288, D-311, D-313, D-334, D-363, D-387, D-396, D-401, D-450.
- Read whole each further decision the plan goes against or whose binding sentences leave open what the change has to do; among those that bear on the task: D-51, D-54, D-133, D-168, D-170, D-171, D-173, D-216, D-324, D-329, D-337, D-368, D-370, D-371, D-386, D-395, D-397, D-399, D-421, D-425, D-443.
- Invariants (`foundations/invariants.md`), each whole: `content-identifiers`, `save-version`, `previous-save-programs-reader`, `simulation-inputs`, `simulation-isolation`, `simulation-type-check`, `map-run-repeatability`, `minute-span-split`, `catch-up-state`, `catch-up-minutes`, `loop-run-knowledge`, `player-map-run-pace`, `streak-program-change`, `saved-program-edit`, `copy-save`, `rule-state-from-pick`, `instrument-game-agreement`, `new-account-first-pass`, `uncaught-failure-game-state`, `saved-state-http-exchange`, `browser-view-token-values`, `browser-view-focus-outline`, `design-token-contrast`, `design-token-sources`, `application-build-kitchen-sink`, `function-and-file-size`, `node-test-selection`, `document-test-memory-limit`, `cross-part-imports`.
- Part map: `foundations/part_map.md`, whole.
- Glossary: `foundations/glossary.md`, whole.

## Guidelines and skills

Read each guideline file whole: `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md` (with its order-of-work example), `guidelines/testing.md`, `src/browser/AGENTS.md`. For the walks through the running game, `.claude/skills/loop2-play/SKILL.md`.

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
