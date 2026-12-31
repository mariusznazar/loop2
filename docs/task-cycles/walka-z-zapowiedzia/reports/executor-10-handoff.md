# Handoff: executor-10 (Slice 10)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-10-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-10/`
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

### Slice 10 — the tests of spells and of the branches hold the new rules

- **Goal:** The tests of the spells, of the dodge and of the branches of a fight say the new rules of Slices 36 and 44 with the numbers of Slice 9: a dodge with a chance at any blow, one effect of lost turns, spells that always hit, „Iskra” by its new damage, „Rozbłysk” and „Podcięcie” by the creature's stamina, „Dłuższy szron” and „Kruchy lód”. A case whose rule went is deleted, not bent; a case that `tests/sim/fight-turns.test.mjs` holds is not written again. A dodge is decided by the seed the case names. No code of the product changes; a test that fails for another reason is reported to the orchestrator.
- **Change:** `tests/sim/combat-effects.test.mjs` · `tests/sim/combat-spells.test.mjs` · `tests/sim/effect-spells.test.mjs` · `tests/sim/effect-branches.test.mjs` · `tests/sim/combat-discovery.test.mjs` · `tests/sim/deeper-branches.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `src/browser/sim/combat.ts` · `src/browser/sim/combat-spells.ts` · tests/sim/fight-turns.test.mjs, rewritten in Slice 36 · `tests/sim/attack-fixture.mjs` · `.runs/task-cycles/walka-z-zapowiedzia/task.md:54-54` To do, item 3 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:64-68` To do, items 6 to 10 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:354-357` To do of the second description, items 6 to 9 · Foundation entries, rows 2, 3, 6, 10, 26, 27 and 31
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** none
- **Checks:** seen failing first: the files of *Change*; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/combat-effects.test.mjs tests/sim/combat-spells.test.mjs tests/sim/effect-spells.test.mjs tests/sim/effect-branches.test.mjs tests/sim/combat-discovery.test.mjs tests/sim/deeper-branches.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 9 · Slice 44 · Foundation entries, rows 2, 3, 6, 10, 26, 27 and 31

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Runda walki to zapowiedź i dwie tury; na turę jednej strony druga od razu reaguje, a reakcja nie zabiera jej tury. — see the line of the Foundation entries row that names this row
- Settlements to record, row 3 — Odskok i unik zwierzęcia mają szansę w procentach, a nic innego się nie losuje; wynik zależy od przejścia, napaści, rundy i strony, nie od programu. — see the line of the Foundation entries row that names this row
- Settlements to record, row 4 — Zwierzę broni się przed „Uderz” i „Kopnij”, dopóki starcza mu wytrzymałości; czary i rzut zawsze trafiają. — see the line of the Foundation entries row that names this row
- Settlements to record, row 7 — „Kopnij” samo nie przewraca; robi to „Podcięcie”, a zużywanie sił zwierzęcia zostaje przy kopnięciu. — see the line of the Foundation entries row that names this row
- Settlements to record, row 8 — „Rozbłysk” sprawia, że „Iskra” zabiera zwierzęciu siły. — see the line of the Foundation entries row that names this row
- Settlements to record, row 13 — Kontratak jest ciosem zwierzęcia dla tarczy, napierśnika, „płomyka” i Otuliny, a postać przed nim nie odskakuje. — see the line of the Foundation entries row that names this row

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — D-1261, a dodge of the character and of a creature succeeds with a chance in percent from the data and nothing else of a fight is drawn; the draw depends on the seed of the map run, the minute of the attack, the round and the side, and not on the program or on the draws before it — D-1261
- Foundation entries, row 3 — D-1262, a creature that has a defence defends in the character's turn against „Uderz” and „Kopnij” while its stamina reaches the cost, and pays for a failed dodge too; spells and „Rzuć” always hit; „Kopnij” provokes the defence and takes one defence's worth of stamina and is not countered; a counterattack is a blow of the creature for the shield, the breastplate, the waiting „płomyk” and Otulina with „Druga skóra”, and no dodge comes before it; it takes the place of D-1241 — D-1262
- Foundation entries, row 6 — D-140, a round is an announcement and two turns, each with the other side's reaction, which takes no turn of its own; the sentences on lost turns and on burning stay, and a creature that loses its turn neither defends nor attacks; „Załóż” takes the character's turn — D-140
- Foundation entries, row 10 — D-144, „Odskocz” is a reaction in the creature's turn with a chance of 70 % that makes any blow miss whole and is paid also when it fails; „Kontra” wounds at each successful dodge; „Iskra” deals 12; „Kopnij” 3 — D-144
- Foundation entries, row 26 — D-379, „Rozbłysk” makes „Iskra” take the creature's stamina as „Kopnij” does; its price stays — D-379
- Foundation entries, row 27 — D-498, „Kopnij” alone throws nothing over; with „Podcięcie” a creature that was preparing a defence and was hit by „Kopnij” lies through the next round and still deals this round's blow; „Kontra” wounds at each successful dodge; the prices stay — D-498
- Foundation entries, row 31 — D-581 and D-582, their examples name a creature that „Podcięcie” threw over, not one „Kopnij” did — D-581

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:54-54`

3. „Odskocz” jest obroną w turze zwierzęcia. Udaje się z szansą 70 % i wtedy cios, zwykły albo mocny, chybia w całości. Każdy udany odskok daje jedną wprawę i uruchamia kupioną „Kontrę”. Gdy zwierzę nie zadaje w tej rundzie ciosu, postać nie odskakuje i nic nie płaci. Opis czynności podaje szansę i mówi, że najpierw płaci tura postaci, więc na odskok może zabraknąć sił.

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:64-68`

6. „Kopnij” zadaje 3, prowokuje obronę i zużywa wytrzymałość zwierzęcia, tyle co jedna obrona. Zwierzęciu, któremu nie starcza na obronę, nie zabiera nic. Niedźwiedź na kopniaka nie oddaje, a wilk może przed nim uskoczyć. „Podcięcie”: zwierzę, które szykowało obronę i zostało trafione kopniakiem, w następnej rundzie leży, czyli nie atakuje i nie broni się. Zapowiedziany cios tej rundy jeszcze zadaje.
7. Zwierzę nie broni się przed czarami ani przed „Rzuć”. „Iskra” zadaje 12 zamiast 6. „Rozbłysk” dostaje nowe działanie: „Iskra” zabiera zwierzęciu wytrzymałość tak samo jak kopniak.
8. Cios, który chybił, nie rani, nie daje wprawy, nie zużywa broni i nie uruchamia mocy zaklętej broni, ale zabiera zasób.
9. Kontratak jest ciosem zwierzęcia: zmniejsza go tarcza, napierśnik i czekający „płomyk”, zużywa je i liczy się do Otuliny z „Drugą skórą”. Postać nie odskakuje przed kontratakiem. Zwierzę pokonane ciosem nie oddaje.
10. Zwierzę, które traci turę, nie broni się i nie atakuje.

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:354-357`

6. „Traci tury” to jeden skutek, niezależnie od źródła: przewrócenie, „Zawierucha” (2 tury), „Szron” (1 tura) i szron z broni (1 tura). Liczy się od następnej tury, więc ruch już zapowiedziany dochodzi do skutku. Zwierzę, które traci turę, niczego nie zapowiada, a potem wraca do ruchu, który wypadłby w tej turze: stracona tura odkłada ruch, a go nie kasuje. Póki skutek trwa, „Zawieruchy” i „Szronu” nie da się rzucić, a szron z broni czeka.
7. „Żar”, „Szron” i „Zawierucha” działają także na zwierzę w osłonie. Ogień z „Żaru” zabiera zdrowie tuż przed ruchem zwierzęcia, jak dziś: pierwszy raz w turze rzucenia, także w turze, którą zwierzę traci. Tak samo ogień z broni.
8. „Rzuć” zadaje dwa razy tyle, co rzucona broń, zamiast trzech.
9. Ochrona tarczy i napierśnika to jedna suma odejmowana od ciosu. Tarcza sama może zatrzymać cały cios, a napierśnik nie zdejmuje go do zera, jak dziś.
