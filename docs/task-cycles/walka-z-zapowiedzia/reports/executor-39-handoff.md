# Handoff: executor-39 (Slice 39)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-39-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-39/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The foundation entries of the task are written (commits `852e6852b` and, for the reactions, `35f5c3f51`: D-1260 to D-1264 among them; report `.runs/task-cycles/walka-z-zapowiedzia/reports/foundation-2-report.md` gives each entry by its row of the plan's table). task.md holds two descriptions; its head says which binds.
- Where your section names the walk, walk it as `.the-way/task-cycle/change/walkthrough.md` gives; the limits on tests below do not hold back the walk.

## Current ranges of the foundation entries your Read names (they hold over the ranges in the section)

- D-448: `foundations/decisions.md:6821-6841`
- D-464: `foundations/decisions.md:6859-6875`
- D-142: `foundations/decisions.md:7939-7955`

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

### Slice 39 — the fox comes on Las — głębiej and the wolf on Las — jar

- **Goal:** On Las — głębiej I to IV (`forestDeep`, `forestDeep2` to `forestDeep4`) a fox attacks in place of the wolf at today's chance and quiet time, and on Las — jar I to III (`forestRavine`, `forestRavine2`, `forestRavine3`) a wolf in place of the fox at 0.024 a minute and 60 minutes, 0.028 and 50, 0.032 and 45. The sentences of the solving condition and of the goal of these seven maps name the right animal in the right form with the same counts, and the comments of `src/browser/sim/data/maps.ts` that speak of the wolves or foxes of these maps say what is true, among them the one above `forestRavine2`. No other map changes its animal, and the loot of the animals stays. A test of the maps' data goes over every map with an attacker and finds in its sentences no name of an animal that does not attack there (acceptance criteria), so a new map on `main` is held by it too. The frequencies, the quiet times and the cold are a start that Slice 9 may correct. `src/browser/sim/data/maps.ts` is shared with the session of the map „Las — młodnik”: only the lines of these seven rows and their comments change. The seven maps pass the short check at the end (steps of the orchestrator, 4). It leaves these tests failing, each until the slice that owns it: Slice 40 — `tests/sim/fight-losses.test.mjs`; Slice 9 — `tests/sim/combat.test.mjs` · `tests/sim/encounters.test.mjs` · `tests/sim/fox.test.mjs` · `tests/sim/joined-program.test.mjs` · `tests/sim/furnace-forge.test.mjs` · `tests/sim/furnace-long-slope.test.mjs` · `tests/sim/furnace-program.test.mjs` · `tests/sim/dead-zone-program.test.mjs`; Slice 10 — `tests/sim/combat-effects.test.mjs` · `tests/sim/combat-spells.test.mjs` · `tests/sim/effect-spells.test.mjs` · `tests/sim/effect-branches.test.mjs` · `tests/sim/combat-discovery.test.mjs` · `tests/sim/deeper-branches.test.mjs`; Slice 11 — `tests/sim/breastplate.test.mjs` · `tests/sim/throw.test.mjs` · `tests/sim/shield.test.mjs` · `tests/sim/weapon-powers.test.mjs` · `tests/sim/weapon-wear.test.mjs` · `tests/sim/gear-combat.test.mjs` · `tests/sim/gear-combat-wear.test.mjs` · `tests/sim/piece-wear.test.mjs` · `tests/sim/sword.test.mjs` · `tests/sim/pieces-run.test.mjs` · `tests/sim/made-here.test.mjs`; Slice 12 — `tests/sim/encounter-gear.test.mjs` · `tests/sim/suppression-effects.test.mjs` · `tests/sim/pressure.test.mjs` · `tests/sim/held-items.test.mjs` · `tests/sim/judging.test.mjs` · `tests/sim/tiers.test.mjs` · `tests/sim/spells-data.test.mjs`; Slice 13 — `tests/sim/data.test.mjs` · `tests/sim/skills.test.mjs`; Slice 45 — `tests/sim/attack-possible.test.mjs` · `tests/sim/catalog-loot-weapons.test.mjs` · `tests/sim/encounter-turns.test.mjs` · `tests/sim/otulina.test.mjs` · `tests/sim/rule-faults.test.mjs` · `tests/sim/spells-discovery.test.mjs` · `tests/sim/understanding-order.test.mjs`; Slice 14 — `tests/balance/agreement.test.mjs` · `tests/balance/pieces.test.mjs`; Slice 16 — `tests/view/combat-line.test.mjs` · `tests/view/combat-line-powers.test.mjs` · `tests/view/combat-line-spells.test.mjs`; Slice 17 — `tests/view/scene-turn-looks.test.mjs` · `tests/view/fight-effects.test.mjs`; Slice 22 — `tests/view/scene-fight-frame.test.mjs`; Slice 25 — `tests/view/scene-host-fight.test.mjs` · `tests/view/scene-fight-clothes.test.mjs` · `tests/view/scene-timeline-fight.test.mjs`; Slice 28 — `tests/view/map-lines.test.mjs` · `tests/view/maps-record.test.mjs`; Slice 46 — `tests/view/map-catalog.test.mjs` · `tests/view/map-page.test.mjs` · `tests/view/strip-lines.test.mjs` · `tests/view/knowledge-view.test.mjs`; Slice 47 — `tests/view/catalog-lines.test.mjs` · `tests/view/knowledge-card.test.mjs` · `tests/view/knowledge-card-facts.test.mjs`; Slice 29 — `tests/view/end-window.test.mjs` · `tests/view/chronicle-game.test.mjs`; Slice 48 — `tests/view/tabs-area.test.mjs` · `tests/view/gear-words.test.mjs`; Slice 30 — `tests/view/program-editor.test.mjs` · `tests/view/rule-pick-view.test.mjs` · `tests/view/rule-picks.test.mjs`; Slice 31 — `tests/view/drawings-list.test.mjs` · `tests/view/knowledge-trees.test.mjs` · `tests/view/spell-trees.test.mjs` · `tests/view/branch-picks.test.mjs` · `tests/view/branch-fight-movements.test.mjs`; Slice 18 — `tests/sim/saved-game-admitted.test.mjs`; Slice 19 — `tests/sim/saved-game-tiers.test.mjs` · `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `tests/sim/saved-game-spells-cast.test.mjs` · `tests/sim/saved-game-suppression.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-functions.test.mjs`.
- **Change:** `src/browser/sim/data/maps.ts` · `tests/sim/map-attackers.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `tests/sim/catalog-maps.test.mjs` · `.runs/task-cycles/walka-z-zapowiedzia/task.md:79-83` To do, item 21 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:85-91` acceptance criteria · `foundations/decisions.md:6813-6832` D-448 · `foundations/decisions.md:6851-6866` D-464 · `foundations/decisions.md:7929-7944` D-142 · Foundation entries, rows 34 and 35
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** none
- **Checks:** written first, failing: `tests/sim/map-attackers.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/map-attackers.test.mjs`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 36 · Foundation entries, rows 34 and 35

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 6 — Na Las — głębiej napada lis, a na Las — jar wilk. — see the line of the Foundation entries row that names this row

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 34 — D-388, a fox attacks on Las — głębiej and its rungs and a wolf on Las — jar and its rungs — D-388
- Foundation entries, row 35 — D-327 and D-328, their examples on Las — głębiej name the fox — D-327

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:79-83`

21. Lis jest pierwszym i najłatwiejszym napastnikiem, potem wilk i niedźwiedź:
    - na Las — głębiej I–IV napada lis zamiast wilka, z dzisiejszą częstością; cele i zdania tych map mówią o lisach, a ich liczba zostaje;
    - na Las — jar I–III napada wilk zamiast lisa i przychodzi częściej, żeby jar został trudniejszy od watahy, która go otwiera: 0,024 na minutę i 60 minut spokoju, potem 0,028 i 50, potem 0,032 i 45; cele i zdania tych map mówią o wilkach, a ich liczba zostaje;
    - częstość napaści, spokój i mróz na tych siedmiu mapach są punktem startu: strojenie poprawia je tak, żeby każda była trudniejsza od mapy, która ją otwiera (D-448); przed scaleniem przechodzą krótkie sprawdzenie zmienionych map z `AGENTS.md`;
    - pozostałe mapy zostają przy swoim zwierzęciu; łup zwierząt się nie zmienia, więc lis dalej nic nie zostawia.

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:85-91`

### Acceptance criteria

- Z tłukiem bez tarczy program z kopniakiem, „Zawsze → Odskocz; obrona → Kopnij; Zawsze → Uderz; Zawsze → Kopnij”, ginie z niedźwiedziem w najwyżej 5 % walk, a „Zawsze → Uderz” ginie z nim zawsze.
- Z tłukiem bez tarczy ten sam program z kopniakiem traci na wilku co najmniej półtora raza więcej zdrowia niż program z zapasem sił, „Zawsze → Odskocz; Wytrzymałość od 50 → Uderz; Zawsze → Kopnij”.
- Z patykiem program z samym „Uderz” nie ginie z lisem, gdy zaczyna walkę ze 100 zdrowia, i traci na nim mniej niż na wilku.
- Na żadnej mapie z napaścią liczby i zdania celu nie wymieniają zwierzęcia, które tam nie napada.
- Ta sama napaść po zmianie programu albo po ponownym wczytaniu daje w tej samej rundzie ten sam wynik losowania uniku.
