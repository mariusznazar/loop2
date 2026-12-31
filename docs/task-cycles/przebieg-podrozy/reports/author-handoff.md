# Handoff: author — the whole change as the one author

The person who requested this cycle has delegated intermediate choices to the orchestrator. You are
the one author of the change of the task `przebieg-podrozy`.

- **Worktree (work only here, from its root):** `the task's worktree`
- **Branch:** `task/przebieg-podrozy`; **base:** `9f21e54c98ba34fa6dba20786558af57baad4d57` (main with PR 329).
- **Method:** `.the-way/task-cycle/change/SKILL.md`, read whole; your variant is "the whole change as
  the one author".
- **Foundation step:** `.the-way/task-cycle/skill/foundation_step.md`, read whole.
- **Frozen task (read whole):** `.runs/task-cycles/przebieg-podrozy/task.md` (approved, `Status: ready
  for cycle`).
- **Report path:** `.runs/task-cycles/przebieg-podrozy/reports/author-report.md`. That file is the input
  of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read unless named here.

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

Your directory is `.runs/author/`.

## Answers of the start

- **Trust boundary: yes.** The change raises the version of the saved game, so it touches
  `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers (data from outside).
- **Irreversible operation: no.**
- **Open design choice: none.** Behaviour is settled by the task. How the code represents a journey
  run, and where the game state holds it while the saved game does not hold it yet (the task's
  "Questions carried to cycle"), are choices of how to make it: make them, and name them in your report.
  `zapis-podrozy`, the next task, saves the journey, so keep its state one value that task can save.

## Foundation

Decisions, from `foundations/decisions.md`: D-22, D-26, D-55, D-58, D-71, D-118, D-120, D-122, D-126,
D-170, D-179, D-183, D-190, D-200, D-290, D-305, D-368, D-375, D-387, D-453, D-775, D-1010, D-1160–D-1169,
D-1230, D-1340; D-104 and D-206 for the saved game. Open others your work touches, by "Reading the
foundation" in `.the-way/elements/common/way_of_working.md`.

Invariants of `foundations/invariants.md`: save-version, saved-game-reader, former-identifiers,
new-mechanic-entries, journey-tiles, simulation-randomness, simulation-inputs, simulation-isolation,
content-identifiers, program-rule-pick, program-closed-lists, walk-target, walk-feasibility,
action-in-progress, map-run-repeatability, catch-up-state, character-team, resurrection-renewal,
death-settled-once, trip-transfer, trip-run-end, minute-span-split, function-and-file-size,
simulation-import-cycles. Part map entries: `simulation`, `browser-view`. Glossary: "at the camp" and
the terms you use.

What the change writes into the foundation: the rows 1–9 of *Settlements to record*; the decisions and
the glossary entry the task's *Decisions in play* says this task writes whole (the sentence added to
D-1160; "at the camp" gets "on no journey"). Beyond the task document, the requester asks: correct
**D-387** together with D-71 — D-387 speaks of the temperature of a map only, and in a journey the
temperature is that of the tile the character stands on. New decisions of this task take numbers from
D-1430 to D-1449. D-58 and D-120 say in their *Verification* that no test checks, in a journey going on,
the change of cooling and of what is suppressed with the step onto another tile; your tests close both
gaps, so correct those lines.

## Guidelines (each whole)

`guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-saved-game.md`,
`guidelines/coding-content-data.md`, `guidelines/testing.md`; for the files of `browser-view` also
`guidelines/styleguide-browser-view.md`, `guidelines/coding-browser-module.md` and
`src/browser/AGENTS.md`. For the movement and the icon of the new action:
`.claude/skills/loop2-scene-art/SKILL.md`. For the comparison of map runs: the section "A rebuild of
the simulation" of `.claude/skills/loop2-balance/SKILL.md`.

## What the requester adds

- The shared point of temperature and suppressed skills is `src/browser/sim/surroundings.ts`; it takes
  the tile of a journey (`Standing`).
- Add tests of a step onto another tile: the list of rules and the signs of the rules are computed anew
  in the same minute. The task answers that a rule of a journey gets no "will never run" sign yet
  (question 7), so test what the game already computes at the rules, and add no such sign for a
  journey. The orchestrator has asked the day advisor to confirm this reading and will send you the
  answer if it differs.
- A parallel session (`loop2-porzadek-zasady`) is changing `loot.ts`, `rule-faults.ts`,
  `fault-marks.ts`, `run-readouts.ts`, and the recipe parts of `game.ts` and `understanding.ts`. It will
  merge first; main is merged into this branch later, by the orchestrator. Keep your edits in those
  places as small as the task allows.
- The acceptance criterion about the same map runs before and after: the cycle of the task
  zasady-z-kafelka wrote a comparison script for the whole state at the end of each run; it is in
  git history (`git show --stat 14a5ed365`, files `compare-runs.mjs`, `compare-result.json`,
  `compare-sensitivity.sh` under its record's `reports/`). Use it as your starting point.

## Limits on this computer (binding)

- Do **not** run the whole test suite, nor the whole directories `tests/sim` or `tests/view`, locally.
  Run locally only the test files that concern your change. Do not run the full gate (`npm test` with no
  argument) locally. The whole suite runs on GitHub; the orchestrator orders it after you return (do not
  push).
- Before every test run and build, check that at least 5 GB of memory is free. Tests run in 2
  processes (`--test-concurrency=2`).
- `tests/quality`, `npm ci` and larger batches of tests, the comparison of map runs included, always go
  through the shared queue, in the background:
  `python .runs/heavy/heavy.py -- <command>`.
- Wait for a result with a loop that checks for it, not with one fixed sleep.
- When you break code on purpose to see a test fail, run only the test that is to detect it.
- At most one browser at a time, only with at least 6 GB free, and headless.
- `npm ci` has already run in this worktree.

## Git

Commit your work on the task branch, `git add` by path, messages in English in the form of the
repository's history. Do not push.
