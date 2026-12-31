# Handoff: executor-19 (Slice 19)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-19-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-19/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The foundation entries of the task are written (commits `852e6852b` and, for the reactions, `35f5c3f51`: D-1260 to D-1264 among them; report `.runs/task-cycles/walka-z-zapowiedzia/reports/foundation-2-report.md` gives each entry by its row of the plan's table). task.md holds two descriptions; its head says which binds.
- Where your section names the walk, walk it as `.the-way/task-cycle/change/walkthrough.md` gives; the limits on tests below do not hold back the walk.

## Current ranges of the foundation entries your Read names (they hold over the ranges in the section)

- save-version: `foundations/invariants.md:1088-1097`

## Given by the requester

- New decisions of the reactions take numbers from D-1260 to D-1279 (the earlier ones are D-1240 to D-1245).
- Saved-game version: this task takes 47 (another task takes 46 and enters main first; merge it before raising the version; where the plan or a description says otherwise, 47 holds). They also touch `src/browser/sim/types.ts` and `src/browser/sim/program-check.ts`, and a session adds a map: keep changes in shared files narrow.
- The maps are tuned once, at the end, by a measurement on GitHub.
- Before any test or build at least 5 GB of memory must be free; tests in 2 processes; wait for a result by a loop, not a fixed sleep. `tests/quality`, `npm ci` and larger batches of tests run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. A deliberate breaking of code is run only with the test that should detect it. Never run the full gate locally (CI on the request is it). One browser at a time, with at least 6 GB free, headless.

## Working copies (word for word from the cycle's rules)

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

## Your section of the plan, word for word

### Slice 19 — the tests of the saved game know version 46 and the new record

- **Goal:** The tests of the strict reader say version 46 and the record of Slice 18. Where a test counts the older versions it refuses, 44 and 45 join them, 45 as a number only where it is not on `main`. The cases on `characterFirst`, on slowing, on a guard and on the dodge of the old record go or become the cases of the new fields. `tests/sim/saved-game.test.mjs` is changed by search, at the version and at the record of a fight. The record of a round (`CombatExchange` in `src/browser/sim/types.ts`) holds: `announced`, the place of the announced blow in the creature's sequence, null in a round the creature loses; `defends`, whether the creature had the stamina for a defence at the announcement; the character's action with `missed` where the creature dodged it and `reaction`: null, a dodge with `avoided`, a counterattack with its damage and the character's health after it, or `drained` where the action only took the creature's stamina; the creature's part as a blow with `defence`, or as a lost turn; `defence` is null, or the rule that defended with `avoided`, the damage of „Kontra” and the creature's health, or `noStrength` where a rule with „Odskocz” held and the character's resource did not reach its cost; and `strengths`, the character's resource and the creature's stamina (null for a creature without a defence) after the character's turn, after the creature's turn and after the return at the end of the round. In `tests/sim/saved-game-functions.test.mjs` line 131 loads the document of 43 relabelled as the current version, which holds `kickPaw` and `pawKick` and so fails; lines 366-368 expect a refusal of the same relabelled document and pass for the wrong reason, the refusal of `kickPaw`. Both take a document that the strict load accepts but for the number. `tests/sim/saved-game-dish.test.mjs` writes the saved-game version as a number; it takes 46 (merged from `main`). `main` with PR 317 is merged: read the line of this slice in the sections „What of PR 317 Slices 18 to 21 must cover” and „Other unmade slices made out of date” of `.runs/task-cycles/walka-z-zapowiedzia/reports/merge-5-report.md`; where this section states version 46 for the new record, 47 holds, and 46 is an older version.
- **Change:** `tests/sim/saved-game-tiers.test.mjs` · `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `tests/sim/saved-game-spells-cast.test.mjs` · `tests/sim/saved-game-suppression.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-functions.test.mjs` · `tests/sim/saved-game-dish.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `guidelines/coding-saved-game.md` · `src/browser/sim/saved-game.ts:1140-1425` the record of a fight · `tests/sim/saved-game.test.mjs:310-420` the current version and those refused · `tests/sim/saved-game.test.mjs:1040-1090` the record of a fight · `foundations/invariants.md:1088-1096` save-version
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** none
- **Checks:** seen failing first: the files of *Change*; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/saved-game-tiers.test.mjs tests/sim/saved-game.test.mjs tests/sim/saved-game-spells.test.mjs tests/sim/saved-game-spells-cast.test.mjs tests/sim/saved-game-suppression.test.mjs tests/sim/saved-game-pieces.test.mjs tests/sim/saved-game-functions.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 18

## Passages of the task your Read names, word for word
