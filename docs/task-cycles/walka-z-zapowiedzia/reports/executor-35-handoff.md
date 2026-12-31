# Handoff: executor-35 (Slice 35)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-35-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-35/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The foundation entries of the task are written (commits `852e6852b` and, for the reactions, `35f5c3f51`: D-1260 to D-1264 among them; report `.runs/task-cycles/walka-z-zapowiedzia/reports/foundation-2-report.md` gives each entry by its row of the plan's table). task.md holds two descriptions; its head says which binds.
- Where your section names the walk, walk it as `.the-way/task-cycle/change/walkthrough.md` gives; the limits on tests below do not hold back the walk.

## Current ranges of the foundation entries your Read names (they hold over the ranges in the section)

- simulation-randomness: `foundations/invariants.md:176-187`
- content-identifiers: `foundations/invariants.md:237-247`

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

### Slice 35 — the resources of a fight and the draw of a dodge stand in the data and in one place

- **Goal:** The simulation can answer what a side has, pays and gets back in a fight, and whether a dodge of a round succeeds; no fight reads it yet, so the game plays as before. The data hold: in `src/browser/sim/data/archetypes.ts` which resource an archetype fights with, in place of `hasNatureEnergy` alone, from which `hasNatureEnergy` stays readable; in `src/browser/sim/data/balance.ts` stamina with its maximum 100 and its return 20 a round, and the return 0 a round of nature energy; in `src/browser/sim/data/actions.ts` the cost of each action of a fight in each resource, in a field of its own beside `natureEnergy`, since `isCombatSpell` tells a spell by that field („Uderz” and „Rzuć” 40 and 4, „Odskocz” 10 and 5, „Kopnij”, „Załóż” and „Ucisk” 0), and the chance 70 % of „Odskocz”; in `src/browser/sim/data/creatures.ts` an optional `defence` of a creature with its kind, a dodge with a chance or a counterattack with a damage, the actions it works against, and the creature's stamina with maximum, cost of a defence and return, filled for the wolf (dodge 30 %, 30 / 30 / 30) and the bear (counterattack 15, 100 / 100 / 50) and absent for the fox: the key is left out, since the fingerprint of the balance instrument refuses a value `undefined`. The new module `src/browser/sim/fight-resources.ts` alone reads maximum, start, cost and return, for the character and for the creature, so that a later item, spell or rest changes them in one place. `src/browser/sim/random.ts` gains the stream of a dodge and one pure function that takes the seed of the map run, the minute of the attack, the round and the side and gives a number from 0 up to 1, holds no state and moves no other stream.
- **Change:** `src/browser/sim/data/archetypes.ts` · `src/browser/sim/data/balance.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/creatures.ts` · `src/browser/sim/random.ts` · `src/browser/sim/fight-resources.ts` · `tests/sim/fight-resources.test.mjs` · `tests/sim/random.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `src/browser/sim/action-price.ts` · `src/browser/sim/body.ts:40-80` nature energy · `.runs/task-cycles/walka-z-zapowiedzia/task.md:36-55` To do, items 1 to 4 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:56-64` To do, items 5 and 6 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:76-76` To do, item 18 · `foundations/invariants.md:176-186` simulation-randomness · `foundations/invariants.md:237-246` content-identifiers · Foundation entries, rows 1, 2 and 37
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** none
- **Checks:** written first, failing: `tests/sim/fight-resources.test.mjs` and the cases of the dodge in `tests/sim/random.test.mjs`, among them the same number for the same four inputs, another for another round and side, and no other stream moved; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/fight-resources.test.mjs tests/sim/random.test.mjs tests/sim/archetypes.test.mjs tests/sim/content-identifiers.test.mjs tests/sim/fight-turns.test.mjs tests/balance/fingerprint.test.mjs`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/invariants -p "test_simulation_randomness.py"`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 34 · Foundation entries, rows 1, 2 and 37

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Czynności walki zużywają jeden zasób postaci, zależny od zawodu: mag energię natury, inni wytrzymałość; maksimum jest cechą postaci w danych. — see the line of the Foundation entries row that names this row
- Settlements to record, row 3 — Odskok i unik zwierzęcia mają szansę w procentach, a nic innego się nie losuje; wynik zależy od przejścia, napaści, rundy i strony, nie od programu. — see the line of the Foundation entries row that names this row

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-1260, the actions of a fight use up one resource of the character, which the data of its archetype name: a mage nature energy, every other archetype stamina; the maximum, what a fight starts with, the cost of each action and what comes back in a round stand in the data and are read in one place for the character and the creature; an action the resource does not reach is passed over — D-1260
- Foundation entries, row 2 — D-1261, a dodge of the character and of a creature succeeds with a chance in percent from the data and nothing else of a fight is drawn; the draw depends on the seed of the map run, the minute of the attack, the round and the side, and not on the program or on the draws before it — D-1261
- Foundation entries, row 37 — D-22, the draw of a dodge is a kind of draw of its own, made anew from the seed of the map run, the minute of the attack, the round and the side, and moves no other draw — D-22

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:36-55`

1. Runda walki ma zapowiedź i dwie tury. Zwierzę pokazuje cios swojej tury i to, czy ma siły się obronić. W turze postaci postać wykonuje jedną czynność, a zwierzę od razu na nią reaguje. W turze zwierzęcia zwierzę zadaje zapowiedziany cios, a postać od razu się broni. Reakcja nie zabiera nikomu jego własnej tury. Pokonany nie robi już nic.
2. Czynność w walce zużywa zasób postaci. Który to zasób, stoi w danych zawodu postaci: mag płaci energią natury, a zawód bez niej wytrzymałością. Dane zasobu to jego maksimum, cecha postaci, koszty czynności i to, ile go wraca na rundę walki. Czynność, na którą nie starcza zasobu, jest pomijana jak każda niewykonalna.

   | Zasób | Maksimum | Na początku walki | Wraca na rundę walki |
   |---|---|---|---|
   | wytrzymałość | 100 | pełna | 20 |
   | energia natury | 100 | tyle, ile mag ma na mapie | 0 |

   | Czynność | Koszt w wytrzymałości | Koszt w energii natury |
   |---|---|---|
   | „Uderz”, „Rzuć” | 40 | 4 |
   | „Odskocz”, także gdy się nie uda | 10 | 5 |
   | „Kopnij” | 0, więc wyczerpana postać zawsze ma co zrobić | 0 |
   | „Załóż”, „Ucisk” | 0 | 0 |
   | czary | — | dzisiejszy koszt |

   Energia natury ma własne, niższe koszty, bo w walce nie wraca. Zasób postaci i wytrzymałość zwierzęcia wracają na koniec rundy, po obu turach, także w rundzie, w której zwierzę traci turę.

3. „Odskocz” jest obroną w turze zwierzęcia. Udaje się z szansą 70 % i wtedy cios, zwykły albo mocny, chybia w całości. Każdy udany odskok daje jedną wprawę i uruchamia kupioną „Kontrę”. Gdy zwierzę nie zadaje w tej rundzie ciosu, postać nie odskakuje i nic nie płaci. Opis czynności podaje szansę i mówi, że najpierw płaci tura postaci, więc na odskok może zabraknąć sił.
4. Wynik losowania zależy od ziarna przejścia, minuty napaści, rundy i strony, a nie od programu ani liczby wcześniejszych losowań. Zmiana programu i ponowne wczytanie gry go nie zmieniają. Losuje się tylko unik; zapowiedź i obrażenia zostają stałe.

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:56-64`

5. Zwierzę ma własną wytrzymałość i zużywa ją tylko na obronę; jego ciosy są za darmo, więc zapowiedź zawsze się spełnia. Jednostka jest ta sama co u postaci, a maksimum, koszt obrony i to, ile wraca na rundę, są cechami zwierzęcia w danych. Zwierzę broni się przed „Uderz” i „Kopnij”, dopóki starcza mu wytrzymałości, i płaci także za nieudany unik. Liczby startowe, do strojenia razem z zadaniem o zapowiedziach:

   | Zwierzę | Zdrowie | Ciosy w jego turze | Obrona w turze postaci | Maksimum wytrzymałości / koszt obrony / wraca |
   |---|---|---|---|---|
   | lis | 24 | ukąszenie 3 (zwykły) → mocne ukąszenie 8 (mocny), w tej samej pozie | brak | — |
   | wilk | 24 | ugryzienie 4 (zwykły) → skok 10 (mocny) | unik z szansą 30 %: atak chybia | 30 / 30 / 30, więc broni się co rundę |
   | niedźwiedź | 66 | cios łapą 7 (zwykły) → cios łapą 7 (zwykły) → przygniecenie 24 (mocny) | kontratak: cios rani, a niedźwiedź od razu oddaje 15 | 100 / 100 / 50, więc broni się najwyżej co drugą rundę |

6. „Kopnij” zadaje 3, prowokuje obronę i zużywa wytrzymałość zwierzęcia, tyle co jedna obrona. Zwierzęciu, któremu nie starcza na obronę, nie zabiera nic. Niedźwiedź na kopniaka nie oddaje, a wilk może przed nim uskoczyć. „Podcięcie”: zwierzę, które szykowało obronę i zostało trafione kopniakiem, w następnej rundzie leży, czyli nie atakuje i nie broni się. Zapowiedziany cios tej rundy jeszcze zadaje.

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:76-76`

18. Koszt czynności, szansa uniku, rodzaj obrony, ataki, przed którymi działa, i wytrzymałość zwierzęcia są wpisami w danych. Maksimum, koszt i powrót zasobu czyta się z jednego miejsca, u postaci i u zwierzęcia, tak żeby przedmiot, czar albo odpoczynek poza walką mogły je później zmieniać.
