# Handoff: executor-11 (Slice 11)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-11-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-11/`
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

### Slice 11 — the tests of weapons and armour hold the new rules

- **Goal:** The tests of the weapon, the throw, the shield, the breastplate, the wear and the powers of a weapon say the rules of Slice 36 with the numbers of Slice 9: a blow the wolf dodged wounds nobody, wears no weapon and starts no power but costs the resource; a throw always hits and deals twice; a counterattack is lowered by the one sum of the shield and the breastplate and by the waiting „płomyk”, wears them and counts for Otulina with „Druga skóra”; the frost of a weapon takes one turn. A case whose rule went is deleted. The one mention of D-771 in `tests/sim/weapon-powers.test.mjs` goes. No code of the product changes; a test that fails for another reason is reported to the orchestrator.
- **Change:** `tests/sim/breastplate.test.mjs` · `tests/sim/throw.test.mjs` · `tests/sim/shield.test.mjs` · `tests/sim/weapon-powers.test.mjs` · `tests/sim/weapon-wear.test.mjs` · `tests/sim/gear-combat.test.mjs` · `tests/sim/gear-combat-wear.test.mjs` · `tests/sim/piece-wear.test.mjs` · `tests/sim/sword.test.mjs` · `tests/sim/pieces-run.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `src/browser/sim/combat.ts` · `src/browser/sim/enchanting.ts` · `src/browser/sim/worn.ts` · `tests/sim/attack-fixture.mjs` · `.runs/task-cycles/walka-z-zapowiedzia/task.md:65-68` To do, items 7 to 10 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:354-357` To do of the second description, items 6 to 9 · Foundation entries, rows 3, 10, 29, 30 and 41
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** none
- **Checks:** seen failing first: the files of *Change*; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/breastplate.test.mjs tests/sim/throw.test.mjs tests/sim/shield.test.mjs tests/sim/weapon-powers.test.mjs tests/sim/weapon-wear.test.mjs tests/sim/gear-combat.test.mjs tests/sim/gear-combat-wear.test.mjs tests/sim/piece-wear.test.mjs tests/sim/sword.test.mjs tests/sim/pieces-run.test.mjs tests/sim/made-here.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 9 · Foundation entries, rows 3, 10, 29, 30 and 41

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 4 — Zwierzę broni się przed „Uderz” i „Kopnij”, dopóki starcza mu wytrzymałości; czary i rzut zawsze trafiają. — see the line of the Foundation entries row that names this row
- Settlements to record, row 13 — Kontratak jest ciosem zwierzęcia dla tarczy, napierśnika, „płomyka” i Otuliny, a postać przed nim nie odskakuje. — see the line of the Foundation entries row that names this row

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — D-1262, a creature that has a defence defends in the character's turn against „Uderz” and „Kopnij” while its stamina reaches the cost, and pays for a failed dodge too; spells and „Rzuć” always hit; „Kopnij” provokes the defence and takes one defence's worth of stamina and is not countered; a counterattack is a blow of the creature for the shield, the breastplate, the waiting „płomyk” and Otulina with „Druga skóra”, and no dodge comes before it; it takes the place of D-1241 — D-1262
- Foundation entries, row 10 — D-144, „Odskocz” is a reaction in the creature's turn with a chance of 70 % that makes any blow miss whole and is paid also when it fails; „Kontra” wounds at each successful dodge; „Iskra” deals 12; „Kopnij” 3 — D-144
- Foundation entries, row 29 — D-791, no power of a weapon acts at a blow the creature dodged; the words on a guard go — D-791
- Foundation entries, row 30 — D-774, a throw always hits; the words on a guard go — D-774
- Foundation entries, row 41 — D-1021, the counterattack is among the blows that the one sum of the shield and the breastplate lowers — D-1021

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:65-68`

7. Zwierzę nie broni się przed czarami ani przed „Rzuć”. „Iskra” zadaje 12 zamiast 6. „Rozbłysk” dostaje nowe działanie: „Iskra” zabiera zwierzęciu wytrzymałość tak samo jak kopniak.
8. Cios, który chybił, nie rani, nie daje wprawy, nie zużywa broni i nie uruchamia mocy zaklętej broni, ale zabiera zasób.
9. Kontratak jest ciosem zwierzęcia: zmniejsza go tarcza, napierśnik i czekający „płomyk”, zużywa je i liczy się do Otuliny z „Drugą skórą”. Postać nie odskakuje przed kontratakiem. Zwierzę pokonane ciosem nie oddaje.
10. Zwierzę, które traci turę, nie broni się i nie atakuje.

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:354-357`

6. „Traci tury” to jeden skutek, niezależnie od źródła: przewrócenie, „Zawierucha” (2 tury), „Szron” (1 tura) i szron z broni (1 tura). Liczy się od następnej tury, więc ruch już zapowiedziany dochodzi do skutku. Zwierzę, które traci turę, niczego nie zapowiada, a potem wraca do ruchu, który wypadłby w tej turze: stracona tura odkłada ruch, a go nie kasuje. Póki skutek trwa, „Zawieruchy” i „Szronu” nie da się rzucić, a szron z broni czeka.
7. „Żar”, „Szron” i „Zawierucha” działają także na zwierzę w osłonie. Ogień z „Żaru” zabiera zdrowie tuż przed ruchem zwierzęcia, jak dziś: pierwszy raz w turze rzucenia, także w turze, którą zwierzę traci. Tak samo ogień z broni.
8. „Rzuć” zadaje dwa razy tyle, co rzucona broń, zamiast trzech.
9. Ochrona tarczy i napierśnika to jedna suma odejmowana od ciosu. Tarcza sama może zatrzymać cały cios, a napierśnik nie zdejmuje go do zera, jak dziś.
