# Handoff: reviewer of Slice 37 (role `review-slice-37`)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`
- Method of the stage: `.the-way/task-cycle/review/SKILL.md`
- What you review: Slice 37 of the plan, the range `b317eeabc..bc31c9123`; you made none of it. Read-only: you change no file of the branch
- Answers of the cycle's two questions: the change touches a trust boundary (here `src/browser/sim/program-check.ts` and the other readers of saved documents, which take in data from saved documents) — check crafted input there; the task holds an irreversible operation (the carrying of saved games) that the change must only prepare, never perform
- The author's report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-37-report.md`
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what the section's Read names). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/review-slice-37-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/review-slice-37/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The full gate is not run; run only tests named by their file, under the limits below.

## Current ranges of the foundation entries your Read names (they hold over the ranges in the section)

- former-identifiers: `foundations/invariants.md:1448-1457`
- new-mechanic-entries: `foundations/invariants.md:1628-1637`

## Given by the requester

- New decisions of the reactions take numbers from D-1260 to D-1279 (the earlier ones are D-1240 to D-1245).
- Saved-game version: this task takes 46 (the descriptions of the task say 47: that is out of date). Variables in functions take 45; the bigger backpack raises no version; main holds 44 now. They also touch `src/browser/sim/types.ts` and `src/browser/sim/program-check.ts`, and a session adds a map: keep changes in shared files narrow.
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

### Slice 37 — the condition „Wytrzymałość” exists in the simulation

- **Goal:** A program can hold „Wytrzymałość poniżej {n}” and „Wytrzymałość co najmniej {n}”, the condition `staminaBelow` with `value` and `opposite`, like „Energia natury”: from 0 to 100 in steps of 1, 50 at first. In a fight it reads the stamina of the character as the turn finds it, in the creature's turn after the character's action was paid; outside a fight and for a character without stamina it holds in neither direction. The first attack of any creature brings it into the Understanding of every character, a mage's too, and it is not offered to a camp program. Every common place that the rule on new mechanics of `guidelines/coding-simulation-module.md` lists has its entry; „Wytrzymałość co najmniej 50” with „Wytrzymałość poniżej 30” is found contradictory, and „mocny cios” with „obronę” in one condition is not. The editor draws the condition by the data without a change here; its cell, words and walk are left to Slice 26. It leaves these tests failing, each until the slice that owns it: Slice 38 — `tests/sim/rule-signs.test.mjs`; Slice 40 — `tests/sim/fight-losses.test.mjs`; Slice 9 — `tests/sim/combat.test.mjs` · `tests/sim/encounters.test.mjs` · `tests/sim/fox.test.mjs` · `tests/sim/joined-program.test.mjs` · `tests/sim/furnace-forge.test.mjs` · `tests/sim/furnace-long-slope.test.mjs` · `tests/sim/furnace-program.test.mjs` · `tests/sim/dead-zone-program.test.mjs`; Slice 10 — `tests/sim/combat-effects.test.mjs` · `tests/sim/combat-spells.test.mjs` · `tests/sim/effect-spells.test.mjs` · `tests/sim/effect-branches.test.mjs` · `tests/sim/combat-discovery.test.mjs` · `tests/sim/deeper-branches.test.mjs`; Slice 11 — `tests/sim/breastplate.test.mjs` · `tests/sim/throw.test.mjs` · `tests/sim/shield.test.mjs` · `tests/sim/weapon-powers.test.mjs` · `tests/sim/weapon-wear.test.mjs` · `tests/sim/gear-combat.test.mjs` · `tests/sim/gear-combat-wear.test.mjs` · `tests/sim/piece-wear.test.mjs` · `tests/sim/sword.test.mjs` · `tests/sim/pieces-run.test.mjs` · `tests/sim/made-here.test.mjs`; Slice 12 — `tests/sim/encounter-gear.test.mjs` · `tests/sim/suppression-effects.test.mjs` · `tests/sim/pressure.test.mjs` · `tests/sim/held-items.test.mjs` · `tests/sim/judging.test.mjs` · `tests/sim/tiers.test.mjs` · `tests/sim/spells-data.test.mjs`; Slice 13 — `tests/sim/data.test.mjs` · `tests/sim/skills.test.mjs`; Slice 45 — `tests/sim/attack-possible.test.mjs` · `tests/sim/otulina.test.mjs`; Slice 14 — `tests/balance/agreement.test.mjs` · `tests/balance/pieces.test.mjs`; Slice 16 — `tests/view/combat-line.test.mjs` · `tests/view/combat-line-powers.test.mjs` · `tests/view/combat-line-spells.test.mjs`; Slice 17 — `tests/view/scene-turn-looks.test.mjs` · `tests/view/fight-effects.test.mjs`; Slice 22 — `tests/view/scene-fight-frame.test.mjs`; Slice 25 — `tests/view/scene-host-fight.test.mjs` · `tests/view/scene-fight-clothes.test.mjs` · `tests/view/scene-timeline-fight.test.mjs`; Slice 28 — `tests/view/map-lines.test.mjs` · `tests/view/maps-record.test.mjs`; Slice 46 — `tests/view/map-catalog.test.mjs` · `tests/view/map-page.test.mjs`; Slice 47 — `tests/view/catalog-lines.test.mjs`; Slice 29 — `tests/view/end-window.test.mjs` · `tests/view/chronicle-game.test.mjs`; Slice 48 — `tests/view/tabs-area.test.mjs` · `tests/view/gear-words.test.mjs`; Slice 30 — `tests/view/program-editor.test.mjs` · `tests/view/rule-pick-view.test.mjs` · `tests/view/rule-picks.test.mjs`; Slice 31 — `tests/view/drawings-list.test.mjs` · `tests/view/knowledge-trees.test.mjs` · `tests/view/spell-trees.test.mjs` · `tests/view/branch-picks.test.mjs` · `tests/view/branch-fight-movements.test.mjs`; Slice 18 — `tests/sim/saved-game-admitted.test.mjs`; Slice 19 — `tests/sim/saved-game-tiers.test.mjs` · `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `tests/sim/saved-game-spells-cast.test.mjs` · `tests/sim/saved-game-suppression.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-functions.test.mjs`.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/conditions.ts` · `src/browser/sim/program.ts` · `src/browser/sim/program-check.ts` · `src/browser/sim/rule-conditions.ts` · `src/browser/sim/camp-pick.ts` · `tests/sim/stamina-condition.test.mjs` · `tests/sim/former-names.test.mjs` · `tests/sim/program-closed-lists.test.mjs` · `tests/sim/completed-understanding.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `src/browser/sim/data/camp-programs.ts` · src/browser/sim/fight-resources.ts, made in Slice 35 · `tests/sim/opponent-prepares.test.mjs` · `.runs/task-cycles/walka-z-zapowiedzia/task.md:70-70` To do, item 12 · `foundations/invariants.md:1448-1456` former-identifiers · `foundations/invariants.md:1628-1636` new-mechanic-entries · Foundation entries, rows 14, 15 and 23
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** trust boundary — `src/browser/sim/program-check.ts` of the part map
- **Checks:** written first, failing: `tests/sim/stamina-condition.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/stamina-condition.test.mjs tests/sim/former-names.test.mjs tests/sim/program-closed-lists.test.mjs tests/sim/completed-understanding.test.mjs tests/sim/opponent-prepares.test.mjs tests/sim/condition-directions.test.mjs tests/sim/condition-contradictions.test.mjs tests/sim/rule-conditions.test.mjs tests/sim/camp-programs.test.mjs tests/sim/understanding-order.test.mjs`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/invariants -p "test_new_mechanic_entries.py"`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 36 · Foundation entries, rows 14, 15 and 23

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 14 — D-143, the first attack of any creature brings „Wytrzymałość” too, to every character — D-143
- Foundation entries, row 15 — D-151, „Wytrzymałość” compares the character's stamina with a number from 0 to 100 in steps of 1, 50 at first, in both directions, and holds in neither outside a fight nor for a character without stamina; a condition read in the creature's turn reads the state after the character's turn — D-151
- Foundation entries, row 23 — D-290, „Wytrzymałość” stands right after „Energia natury” in Ciało — D-290

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:70-70`

12. Dochodzi warunek „Wytrzymałość” z liczbą, taki jak „Energia natury”. Odkrywa go pierwsza napaść, na każdą postać. Poza walką i u postaci bez wytrzymałości nigdy nie jest spełniony. Trzeci wybór warunku „Przeciwnik szykuje” nazywa się „obronę” zamiast „osłonę” i jest spełniony, gdy zwierzę ma siły się obronić. W jednej rundzie mogą być spełnione dwa wybory: rodzaj ciosu i obrona.
