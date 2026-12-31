# Handoff: executor-44 (Slice 44)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-44-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-44/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The foundation entries of the task are written (commits `852e6852b` and, for the reactions, `35f5c3f51`: D-1260 to D-1264 among them; report `.runs/task-cycles/walka-z-zapowiedzia/reports/foundation-2-report.md` gives each entry by its row of the plan's table). task.md holds two descriptions; its head says which binds.
- Where your section names the walk, walk it as `.the-way/task-cycle/change/walkthrough.md` gives; the limits on tests below do not hold back the walk.

## Current ranges of the foundation entries your Read names (they hold over the ranges in the section)

- none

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

### Slice 44 — the branches of a fight and „Iskra” act by the new rules

- **Goal:** The rest of To do 3, 6 and 7. „Iskra” deals 12. „Podcięcie”, one rank for 3 points: a creature that was preparing a defence at the announcement and was hit by „Kopnij”, not one that dodged it, still deals the announced blow of this round and loses the next round whole, with no attack and no defence; the lost round is the effect „loses turns” of D-140 and puts the sequence off. „Rozbłysk”, at its price: „Iskra” takes from a creature that can afford a defence the stamina of one defence, as „Kopnij” does, and provokes nothing else. „Kontra” wounds at each successful dodge, only with no shield in the second hand. „Kruchy lód” and „Podsycenie” stay. The effect rows `throughGuard` and `lostTurns` of `src/browser/sim/data/branch-effects.ts` leave for rows that say this, each branch action named there as today, and the descriptions of the branches and of the actions in the data say the new effects, with no word of a guard. The tree „Kopanie” has again a branch that is no number. The row, the effect and the unit of „Mocne plecy” in the two files of the data stay as pull request 311 brought them. It leaves these tests failing, each until the slice that owns it: Slice 38 — `tests/sim/rule-signs.test.mjs`; Slice 40 — `tests/sim/fight-losses.test.mjs`; Slice 9 — `tests/sim/combat.test.mjs` · `tests/sim/encounters.test.mjs` · `tests/sim/fox.test.mjs` · `tests/sim/joined-program.test.mjs` · `tests/sim/furnace-forge.test.mjs` · `tests/sim/furnace-long-slope.test.mjs` · `tests/sim/furnace-program.test.mjs` · `tests/sim/dead-zone-program.test.mjs`; Slice 10 — `tests/sim/combat-effects.test.mjs` · `tests/sim/combat-spells.test.mjs` · `tests/sim/effect-spells.test.mjs` · `tests/sim/effect-branches.test.mjs` · `tests/sim/combat-discovery.test.mjs` · `tests/sim/deeper-branches.test.mjs`; Slice 11 — `tests/sim/breastplate.test.mjs` · `tests/sim/throw.test.mjs` · `tests/sim/shield.test.mjs` · `tests/sim/weapon-powers.test.mjs` · `tests/sim/weapon-wear.test.mjs` · `tests/sim/gear-combat.test.mjs` · `tests/sim/gear-combat-wear.test.mjs` · `tests/sim/piece-wear.test.mjs` · `tests/sim/sword.test.mjs` · `tests/sim/pieces-run.test.mjs` · `tests/sim/made-here.test.mjs`; Slice 12 — `tests/sim/encounter-gear.test.mjs` · `tests/sim/suppression-effects.test.mjs` · `tests/sim/pressure.test.mjs` · `tests/sim/held-items.test.mjs` · `tests/sim/judging.test.mjs` · `tests/sim/tiers.test.mjs` · `tests/sim/spells-data.test.mjs`; Slice 13 — `tests/sim/data.test.mjs` · `tests/sim/skills.test.mjs`; Slice 45 — `tests/sim/attack-possible.test.mjs` · `tests/sim/otulina.test.mjs`; Slice 14 — `tests/balance/agreement.test.mjs` · `tests/balance/pieces.test.mjs`; Slice 16 — `tests/view/combat-line.test.mjs` · `tests/view/combat-line-powers.test.mjs` · `tests/view/combat-line-spells.test.mjs`; Slice 17 — `tests/view/scene-turn-looks.test.mjs` · `tests/view/fight-effects.test.mjs`; Slice 22 — `tests/view/scene-fight-frame.test.mjs`; Slice 25 — `tests/view/scene-host-fight.test.mjs` · `tests/view/scene-fight-clothes.test.mjs` · `tests/view/scene-timeline-fight.test.mjs`; Slice 28 — `tests/view/map-lines.test.mjs` · `tests/view/maps-record.test.mjs`; Slice 46 — `tests/view/map-catalog.test.mjs` · `tests/view/map-page.test.mjs`; Slice 47 — `tests/view/catalog-lines.test.mjs`; Slice 29 — `tests/view/end-window.test.mjs` · `tests/view/chronicle-game.test.mjs`; Slice 48 — `tests/view/tabs-area.test.mjs` · `tests/view/gear-words.test.mjs`; Slice 30 — `tests/view/program-editor.test.mjs` · `tests/view/rule-pick-view.test.mjs` · `tests/view/rule-picks.test.mjs`; Slice 31 — `tests/view/drawings-list.test.mjs` · `tests/view/knowledge-trees.test.mjs` · `tests/view/spell-trees.test.mjs` · `tests/view/branch-picks.test.mjs` · `tests/view/branch-fight-movements.test.mjs`; Slice 18 — `tests/sim/saved-game-admitted.test.mjs`; Slice 19 — `tests/sim/saved-game-tiers.test.mjs` · `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `tests/sim/saved-game-spells-cast.test.mjs` · `tests/sim/saved-game-suppression.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-functions.test.mjs`. The description of „Kontra” in `src/browser/sim/data/skills.ts` still says a dodge before a strong blow; it says every avoided blow (found by Slice 36).
- **Change:** `src/browser/sim/combat.ts` · `src/browser/sim/combat-spells.ts` · `src/browser/sim/data/branch-effects.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/data/actions.ts` · `tests/sim/rozblysk.test.mjs` · `tests/sim/weakening.test.mjs` · `tests/sim/counter.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · tests/sim/fight-turns.test.mjs, rewritten in Slice 36 · `tests/sim/attack-fixture.mjs` · `.runs/task-cycles/walka-z-zapowiedzia/task.md:54-54` To do, item 3 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:64-65` To do, items 6 and 7 · Foundation entries, rows 3, 10, 26, 27, 28 and 31
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** none
- **Checks:** written first, failing: `tests/sim/rozblysk.test.mjs`, `tests/sim/weakening.test.mjs`, which keeps „Podcięcie” alone, and `tests/sim/counter.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/rozblysk.test.mjs tests/sim/weakening.test.mjs tests/sim/counter.test.mjs tests/sim/fight-turns.test.mjs tests/sim/descriptions.test.mjs`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 36 · Foundation entries, rows 3, 10, 26, 27, 28 and 31

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 4 — Zwierzę broni się przed „Uderz” i „Kopnij”, dopóki starcza mu wytrzymałości; czary i rzut zawsze trafiają. — see the line of the Foundation entries row that names this row
- Settlements to record, row 7 — „Kopnij” samo nie przewraca; robi to „Podcięcie”, a zużywanie sił zwierzęcia zostaje przy kopnięciu. — see the line of the Foundation entries row that names this row
- Settlements to record, row 8 — „Rozbłysk” sprawia, że „Iskra” zabiera zwierzęciu siły. — see the line of the Foundation entries row that names this row
- Settlements to record, row 13 — Kontratak jest ciosem zwierzęcia dla tarczy, napierśnika, „płomyka” i Otuliny, a postać przed nim nie odskakuje. — see the line of the Foundation entries row that names this row
- Settlements to record, row 14 — Każde drzewo ma gałąź, która nie jest liczbą, także „Kopanie”. — see the line of the Foundation entries row that names this row

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — D-1262, a creature that has a defence defends in the character's turn against „Uderz” and „Kopnij” while its stamina reaches the cost, and pays for a failed dodge too; spells and „Rzuć” always hit; „Kopnij” provokes the defence and takes one defence's worth of stamina and is not countered; a counterattack is a blow of the creature for the shield, the breastplate, the waiting „płomyk” and Otulina with „Druga skóra”, and no dodge comes before it; it takes the place of D-1241 — D-1262
- Foundation entries, row 10 — D-144, „Odskocz” is a reaction in the creature's turn with a chance of 70 % that makes any blow miss whole and is paid also when it fails; „Kontra” wounds at each successful dodge; „Iskra” deals 12; „Kopnij” 3 — D-144
- Foundation entries, row 26 — D-379, „Rozbłysk” makes „Iskra” take the creature's stamina as „Kopnij” does; its price stays — D-379
- Foundation entries, row 27 — D-498, „Kopnij” alone throws nothing over; with „Podcięcie” a creature that was preparing a defence and was hit by „Kopnij” lies through the next round and still deals this round's blow; „Kontra” wounds at each successful dodge; the prices stay — D-498
- Foundation entries, row 28 — D-770, every tree has a branch that is no number, „Kopanie” too — D-770
- Foundation entries, row 31 — D-581 and D-582, their examples name a creature that „Podcięcie” threw over, not one „Kopnij” did — D-581

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:54-54`

3. „Odskocz” jest obroną w turze zwierzęcia. Udaje się z szansą 70 % i wtedy cios, zwykły albo mocny, chybia w całości. Każdy udany odskok daje jedną wprawę i uruchamia kupioną „Kontrę”. Gdy zwierzę nie zadaje w tej rundzie ciosu, postać nie odskakuje i nic nie płaci. Opis czynności podaje szansę i mówi, że najpierw płaci tura postaci, więc na odskok może zabraknąć sił.

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:64-65`

6. „Kopnij” zadaje 3, prowokuje obronę i zużywa wytrzymałość zwierzęcia, tyle co jedna obrona. Zwierzęciu, któremu nie starcza na obronę, nie zabiera nic. Niedźwiedź na kopniaka nie oddaje, a wilk może przed nim uskoczyć. „Podcięcie”: zwierzę, które szykowało obronę i zostało trafione kopniakiem, w następnej rundzie leży, czyli nie atakuje i nie broni się. Zapowiedziany cios tej rundy jeszcze zadaje.
7. Zwierzę nie broni się przed czarami ani przed „Rzuć”. „Iskra” zadaje 12 zamiast 6. „Rozbłysk” dostaje nowe działanie: „Iskra” zabiera zwierzęciu wytrzymałość tak samo jak kopniak.
