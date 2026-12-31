# Handoff: reviewer of Slice 18 (role `review-slice-18`)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`
- Method of the stage: `.the-way/task-cycle/review/SKILL.md`
- What you review: Slice 18 of the plan, the range `e1981db0a..4c13a1bbc`; you made none of it. Read-only: you change no file of the branch
- Answers of the cycle's two questions: the change touches a trust boundary (here `src/browser/sim/saved-game.ts`, which take in data from saved documents) — check crafted input there; the task holds an irreversible operation (the carrying of saved games) that the change must only prepare, never perform
- The author's report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-18-report.md`
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what the section's Read names). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/review-slice-18-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/review-slice-18/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The full gate is not run; run only tests named by their file, under the limits below.

## Current ranges of the foundation entries your Read names (they hold over the ranges in the section)

- D-206: `foundations/decisions.md:4124-4175`
- D-386: `foundations/decisions.md:4510-4534`
- save-version: `foundations/invariants.md:1088-1097`
- saved-game-reader: `foundations/invariants.md:1438-1447`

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

### Slice 18 — the saved game takes the new record of a fight at version 46

- **Goal:** `SAVED_GAME_VERSION` is 46, and the strict reader takes the record of a fight in its new form and refuses the old one. The record of a round (`CombatExchange` in `src/browser/sim/types.ts`) holds: `announced`, the place of the announced blow in the creature's sequence, null in a round the creature loses; `defends`, whether the creature had the stamina for a defence at the announcement; the character's action with `missed` where the creature dodged it and `reaction`: null, a dodge with `avoided`, a counterattack with its damage and the character's health after it, or `drained` where the action only took the creature's stamina; the creature's part as a blow with `defence`, or as a lost turn; `defence` is null, or the rule that defended with `avoided`, the damage of „Kontra” and the creature's health, or `noStrength` where a rule with „Odskocz” held and the character's resource did not reach its cost; and `strengths`, the character's resource and the creature's stamina (null for a creature without a defence) after the character's turn, after the creature's turn and after the return at the end of the round. These fields are no longer optional in `src/browser/sim/types.ts`; `characterFirst`, `bounced`, `toppled`, the guard, the slowing and the dodge of the old record leave the types and the reader, and `rules` with its types leaves `src/browser/sim/data/creatures.ts`. The reader compares fields of one record alone and reads no game data for it (D-213): a lost turn has no announcement and no defence in its round, only „Uderz”, „Kopnij” and „Iskra” hold a reaction, a missed action has a dodge with `avoided`, no damage and no power, a counterattack takes no more health than there was, a dodge that avoided a blow left the character's health, no number of `strengths` is below 0, and a side that was beaten does nothing more. The merge of `main` with version 45 comes before this slice (steps of the orchestrator, 3): the raise then goes from 45 to 46 and every form that version brought stays. Where 45 is not on `main` when this slice is due, the version is 46 all the same, raised from 44: no code names 45, since the carrying takes every version from 24 to the one before the current, and the test of Slice 20 names the missing one; its later merge keeps 46 and joins the readers. The full document of the current version in `tests/sim/saved-game-fixture.mjs` holds a fight with an ordinary and a strong blow, a dodge that avoided and one that failed on each side, a defence without strength, a counterattack, a drained kick and a lost round. `guidelines/coding-saved-game.md` says what the reader checks of a round, in place of the paragraph on `creatureEffects` that names the slowing. It leaves these tests failing, each until the slice that owns it: Slice 19 — `tests/sim/saved-game-tiers.test.mjs` · `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `tests/sim/saved-game-spells-cast.test.mjs` · `tests/sim/saved-game-suppression.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-functions.test.mjs`; Slice 20 — `tests/sim/carried-fields-versions.test.mjs` · `tests/sim/carried-versions.test.mjs`. The walk saves in the middle of a fight, reloads and finds the same fight in the turn that matches the part that has passed, with the same draws in the same rounds (acceptance criteria). Five cases of `tests/sim/throw.test.mjs` and `tests/sim/weapon-wear.test.mjs` wait for this reader, which refuses the new record of a turn; they pass here (found by Slice 11). Likewise one case of `tests/sim/encounter-gear.test.mjs` and two of `tests/sim/pressure.test.mjs` (found by Slice 12). `main` with PR 317 is merged: read the line of this slice in the sections „What of PR 317 Slices 18 to 21 must cover” and „Other unmade slices made out of date” of `.runs/task-cycles/walka-z-zapowiedzia/reports/merge-5-report.md`; where this section states version 46 for the new record, 47 holds, and 46 is an older version.
- **Change:** `src/browser/sim/saved-game.ts` · `src/browser/sim/types.ts` · `src/browser/sim/data/creatures.ts` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/saved-game-fight.test.mjs` · `tests/sim/saved-game-admitted.test.mjs` · `guidelines/coding-saved-game.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `src/browser/sim/saved-game.ts:125-145` the version · `src/browser/sim/saved-game.ts:1140-1425` the record of a fight · `src/browser/sim/types.ts:300-445` the record of a fight · `.runs/task-cycles/walka-z-zapowiedzia/task.md:77-77` To do, item 19 · `foundations/decisions.md:4124-4174` D-206 · `foundations/decisions.md:4510-4533` D-386 · `foundations/invariants.md:1088-1096` save-version · `foundations/invariants.md:1438-1446` saved-game-reader · `.claude/skills/loop2-play/SKILL.md:31-68` Start the game · `.claude/skills/loop2-play/SKILL.md:70-114` Operate the game with Playwright CLI
- **Model:** strongest — the reader is the boundary for every player's saved game, and what it refuses or lets through costs the player's game
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts` of the part map
- **Checks:** written first, failing: `tests/sim/saved-game-fight.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/saved-game-fight.test.mjs tests/sim/saved-game-admitted.test.mjs tests/sim/saved-game-camp.test.mjs tests/sim/saved-game-dish.test.mjs tests/sim/saved-game-fed.test.mjs tests/sim/saved-game-made-here.test.mjs tests/sim/saved-game-meal.test.mjs tests/sim/encounter-turns.test.mjs tests/sim/fight-turns.test.mjs tests/view/combat-line.test.mjs tests/view/combat-line-powers.test.mjs tests/view/combat-line-spells.test.mjs tests/view/scene-turn-looks.test.mjs tests/view/fight-strength.test.mjs`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop; one browser at a time, headless, with at least 6 GB free, for the walk of the Goal
- **Depends on:** Slice 16 · Slice 17 · Slice 25 · Slice 31

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:77-77`

19. Zdanie po przeniesieniu starszej gry mówi, że czynności w walce zużywają siły, że część zwierząt broni się przed bronią i że odpowiada na to warunek „Przeciwnik szykuje”. Zapis gry z nową walką ma wersję 47.
