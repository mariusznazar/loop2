# Handoff: executor-36 (Slice 36)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-36-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-36/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The foundation entries of the task are written (commits `852e6852b` and, for the reactions, `35f5c3f51`: D-1260 to D-1264 among them; report `.runs/task-cycles/walka-z-zapowiedzia/reports/foundation-2-report.md` gives each entry by its row of the plan's table). task.md holds two descriptions; its head says which binds.
- Where your section names the walk, walk it as `.the-way/task-cycle/change/walkthrough.md` gives; the limits on tests below do not hold back the walk.

## Current ranges of the foundation entries your Read names (they hold over the ranges in the section)

- D-1070: `foundations/decisions.md:1036-1050`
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

### Slice 36 — a round is an announcement and two turns with reactions

- **Goal:** The rules of a round, in the order they act: the announcement with whether the creature can defend; the character's turn, one action and the creature's reaction at once; the creature's turn, its blow and the character's defence at once; the return of both resources, also in a round the creature loses. Who is beaten does nothing more. The slice makes To do 1 to 5 and 8 to 11, and of To do 6 and 7 what „Kopnij”, the spells and „Rzuć” do without a branch. The two rule choices come from `chooseCombatRule` of `src/browser/sim/program.ts`, which takes whose turn it is: in the character's turn a rule with „Odskocz” is passed over, in the creature's turn every other. A rule whose cost the resource does not reach is refused with „brak wytrzymałości: {ma} z {trzeba}”, or for a mage with the words of nature energy. The creature pays for its defence at „Uderz” and „Kopnij”, also for a failed dodge; a bear hit by „Uderz” and alive gives back 15 at once, a kick is not countered, and a kick at a creature without the stamina takes none. The counterattack goes through the same code as every blow of a creature, with shield, breastplate, waiting „płomyk” and Otulina with „Druga skóra”. In the creature's turn „Odskocz” is drawn by the function of Slice 35, makes any blow miss whole, gives one practice and starts „Kontra”; with no blow in the round nobody dodges and nothing is paid. A missed strike wounds nobody, gives no practice, wears no weapon and starts no power, and its cost is paid. The fight of a mage takes nature energy from the map run as spells do (D-141). The creatures take the numbers of To do 5: fox 24 health, bite 3 → strong bite 8, both in the pose of the bite; wolf 24, bite 4 → leap 10; bear 66, paw 7 → paw 7 → crush 24; `strikeDamage` stays the damage of the strongest blow, the counterattack not counted. The moves of the kind guard leave the sequences, and a move is a blow or a strong blow alone; the key `guard` of `MOVE_KINDS` stays as the third pick of the condition with the word „obronę” and the shield, and `opponentPrepares` holds for the kind of the blow and for a defence at once. The descriptions of the actions lose the words on a guard and that of „Odskocz” gives the chance, computed in its row from the number the fight draws with, and that the character's turn pays first. The record of a round (`CombatExchange` in `src/browser/sim/types.ts`) holds: `announced`, the place of the announced blow in the creature's sequence, null in a round the creature loses; `defends`, whether the creature had the stamina for a defence at the announcement; the character's action with `missed` where the creature dodged it and `reaction`: null, a dodge with `avoided`, a counterattack with its damage and the character's health after it, or `drained` where the action only took the creature's stamina; the creature's part as a blow with `defence`, or as a lost turn; `defence` is null, or the rule that defended with `avoided`, the damage of „Kontra” and the creature's health, or `noStrength` where a rule with „Odskocz” held and the character's resource did not reach its cost; and `strengths`, the character's resource and the creature's stamina (null for a creature without a defence) after the character's turn, after the creature's turn and after the return at the end of the round. The new fields are optional and the old ones stay in the types until the reader of Slice 18. Until Slice 44 the branches „Podcięcie” and „Rozbłysk” do nothing and „Iskra” deals 6. `tests/sim/fight-turns.test.mjs` is rewritten to these rules, with a case for the acceptance criterion that the same attack gives the same draw in the same round after a change of the program. The slice stands on the merge of pull request 311 (steps of the orchestrator, 1): `backpackCap` takes the character and the map, and a new module that reads the skills of a fight takes `skillsOn` from `src/browser/sim/skills.ts`. It leaves these tests failing, each until the slice that owns it: Slice 44 — `tests/sim/rozblysk.test.mjs` · `tests/sim/weakening.test.mjs` · `tests/sim/counter.test.mjs`; Slice 38 — `tests/sim/rule-signs.test.mjs`; Slice 40 — `tests/sim/fight-losses.test.mjs`; Slice 9 — `tests/sim/combat.test.mjs` · `tests/sim/encounters.test.mjs` · `tests/sim/fox.test.mjs` · `tests/sim/joined-program.test.mjs` · `tests/sim/furnace-forge.test.mjs` · `tests/sim/furnace-long-slope.test.mjs` · `tests/sim/furnace-program.test.mjs` · `tests/sim/dead-zone-program.test.mjs`; Slice 10 — `tests/sim/combat-effects.test.mjs` · `tests/sim/combat-spells.test.mjs` · `tests/sim/effect-spells.test.mjs` · `tests/sim/effect-branches.test.mjs` · `tests/sim/combat-discovery.test.mjs` · `tests/sim/deeper-branches.test.mjs`; Slice 11 — `tests/sim/breastplate.test.mjs` · `tests/sim/throw.test.mjs` · `tests/sim/shield.test.mjs` · `tests/sim/weapon-powers.test.mjs` · `tests/sim/weapon-wear.test.mjs` · `tests/sim/gear-combat.test.mjs` · `tests/sim/gear-combat-wear.test.mjs` · `tests/sim/piece-wear.test.mjs` · `tests/sim/sword.test.mjs` · `tests/sim/pieces-run.test.mjs` · `tests/sim/made-here.test.mjs`; Slice 12 — `tests/sim/encounter-gear.test.mjs` · `tests/sim/suppression-effects.test.mjs` · `tests/sim/pressure.test.mjs` · `tests/sim/held-items.test.mjs` · `tests/sim/judging.test.mjs` · `tests/sim/tiers.test.mjs` · `tests/sim/spells-data.test.mjs`; Slice 13 — `tests/sim/data.test.mjs` · `tests/sim/skills.test.mjs`; Slice 45 — `tests/sim/attack-possible.test.mjs` · `tests/sim/otulina.test.mjs`; Slice 14 — `tests/balance/agreement.test.mjs` · `tests/balance/pieces.test.mjs`; Slice 16 — `tests/view/combat-line.test.mjs` · `tests/view/combat-line-powers.test.mjs` · `tests/view/combat-line-spells.test.mjs`; Slice 17 — `tests/view/scene-turn-looks.test.mjs` · `tests/view/fight-effects.test.mjs`; Slice 22 — `tests/view/scene-fight-frame.test.mjs`; Slice 25 — `tests/view/scene-host-fight.test.mjs` · `tests/view/scene-fight-clothes.test.mjs` · `tests/view/scene-timeline-fight.test.mjs`; Slice 28 — `tests/view/map-lines.test.mjs` · `tests/view/maps-record.test.mjs`; Slice 46 — `tests/view/map-catalog.test.mjs` · `tests/view/map-page.test.mjs`; Slice 47 — `tests/view/catalog-lines.test.mjs`; Slice 29 — `tests/view/end-window.test.mjs` · `tests/view/chronicle-game.test.mjs`; Slice 48 — `tests/view/tabs-area.test.mjs` · `tests/view/gear-words.test.mjs`; Slice 30 — `tests/view/program-editor.test.mjs` · `tests/view/rule-pick-view.test.mjs` · `tests/view/rule-picks.test.mjs`; Slice 31 — `tests/view/drawings-list.test.mjs` · `tests/view/knowledge-trees.test.mjs` · `tests/view/spell-trees.test.mjs` · `tests/view/branch-picks.test.mjs` · `tests/view/branch-fight-movements.test.mjs`; Slice 18 — `tests/sim/saved-game-admitted.test.mjs`; Slice 19 — `tests/sim/saved-game-tiers.test.mjs` · `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `tests/sim/saved-game-spells-cast.test.mjs` · `tests/sim/saved-game-suppression.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-functions.test.mjs`. The scene and the chronicle tell a fight wrongly until Slices 16 and 22, and the walk of a fight is left to Slices 16 and 25.
- **Change:** `src/browser/sim/combat.ts` · `src/browser/sim/combat-spells.ts` · `src/browser/sim/program.ts` · `src/browser/sim/types.ts` · `src/browser/sim/data/creatures.ts` · `src/browser/sim/data/actions.ts` · `tests/sim/fight-turns.test.mjs` · src/browser/sim/fight-round.ts, new, where `src/browser/sim/combat.ts` would pass 800 lines of code
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `src/browser/sim/types.ts:300-445` the record of a fight · `src/browser/sim/program.ts:185-240` whether a condition holds · `src/browser/sim/program.ts:365-395` the refusals · `src/browser/sim/program.ts:641-774` the judging and the pick · `src/browser/sim/run.ts:763-838` the minute of the turns · src/browser/sim/fight-resources.ts, made in Slice 35 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:36-71` To do, items 1 to 12 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:85-91` acceptance criteria · `foundations/decisions.md:1036-1049` D-1070 · `foundations/invariants.md:1628-1636` new-mechanic-entries · Foundation entries, rows 1, 2, 3, 4, 6, 7, 8, 10, 11, 13, 16, 17, 22, 29, 30, 38, 39, 40 and 41
- **Model:** strongest — the round decides every fight of every program, two sides pay and react within one turn, and a slip shows only in rare rounds
- **Risk:** none
- **Checks:** written first, failing: `tests/sim/fight-turns.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/fight-turns.test.mjs tests/sim/fight-resources.test.mjs tests/sim/opponent-prepares.test.mjs tests/sim/encounter-turns.test.mjs tests/sim/program-functions.test.mjs tests/sim/descriptions.test.mjs tests/balance/fingerprint.test.mjs`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 35 · Slice 7 · Foundation entries, rows 1, 2, 3, 4, 6, 7, 8, 10, 11, 13, 16, 17, 22, 29, 30, 38, 39, 40 and 41

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Runda walki to zapowiedź i dwie tury; na turę jednej strony druga od razu reaguje, a reakcja nie zabiera jej tury. — see the line of the Foundation entries row that names this row
- Settlements to record, row 2 — Czynności walki zużywają jeden zasób postaci, zależny od zawodu: mag energię natury, inni wytrzymałość; maksimum jest cechą postaci w danych. — see the line of the Foundation entries row that names this row
- Settlements to record, row 3 — Odskok i unik zwierzęcia mają szansę w procentach, a nic innego się nie losuje; wynik zależy od przejścia, napaści, rundy i strony, nie od programu. — see the line of the Foundation entries row that names this row
- Settlements to record, row 4 — Zwierzę broni się przed „Uderz” i „Kopnij”, dopóki starcza mu wytrzymałości; czary i rzut zawsze trafiają. — see the line of the Foundation entries row that names this row
- Settlements to record, row 5 — Lis się nie broni, wilk uskakuje, niedźwiedź kontratakuje; lis jest najłatwiejszy, niedźwiedź najtrudniejszy. — see the line of the Foundation entries row that names this row
- Settlements to record, row 9 — Program jest jedną listą reguł: w turze zwierzęcia działa tylko „Odskocz”, w turze postaci pozostałe, a przy regule stoi podpis. — see the line of the Foundation entries row that names this row
- Settlements to record, row 10 — „Przeciwnik szykuje obronę” obejmuje każdy rodzaj obrony i może być spełnione razem z rodzajem ciosu. — see the line of the Foundation entries row that names this row
- Settlements to record, row 13 — Kontratak jest ciosem zwierzęcia dla tarczy, napierśnika, „płomyka” i Otuliny, a postać przed nim nie odskakuje. — see the line of the Foundation entries row that names this row

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-1260, the actions of a fight use up one resource of the character, which the data of its archetype name: a mage nature energy, every other archetype stamina; the maximum, what a fight starts with, the cost of each action and what comes back in a round stand in the data and are read in one place for the character and the creature; an action the resource does not reach is passed over — D-1260
- Foundation entries, row 2 — D-1261, a dodge of the character and of a creature succeeds with a chance in percent from the data and nothing else of a fight is drawn; the draw depends on the seed of the map run, the minute of the attack, the round and the side, and not on the program or on the draws before it — D-1261
- Foundation entries, row 3 — D-1262, a creature that has a defence defends in the character's turn against „Uderz” and „Kopnij” while its stamina reaches the cost, and pays for a failed dodge too; spells and „Rzuć” always hit; „Kopnij” provokes the defence and takes one defence's worth of stamina and is not countered; a counterattack is a blow of the creature for the shield, the breastplate, the waiting „płomyk” and Otulina with „Druga skóra”, and no dodge comes before it; it takes the place of D-1241 — D-1262
- Foundation entries, row 4 — D-1263, a program is one list of rules: in the character's turn the first feasible rule with an action other than „Odskocz” acts, in the creature's turn the first feasible rule with „Odskocz”, read on the state after the character's turn; a rule of a fight carries a caption that says whose turn it works in — D-1263
- Foundation entries, row 6 — D-140, a round is an announcement and two turns, each with the other side's reaction, which takes no turn of its own; the sentences on lost turns and on burning stay, and a creature that loses its turn neither defends nor attacks; „Załóż” takes the character's turn — D-140
- Foundation entries, row 7 — D-1240, a move is an ordinary or a strong blow and no guard; the numbers of the three creatures and the defence of each: the fox none, the wolf a dodge, the bear a counterattack; the fox is the easiest and the bear the hardest — D-1240
- Foundation entries, row 8 — D-1242, the third pick is „obronę”, true while the creature has the stamina to defend, and it can hold together with the kind of the blow; the announcement holds to the end of the round — D-1242
- Foundation entries, row 10 — D-144, „Odskocz” is a reaction in the creature's turn with a chance of 70 % that makes any blow miss whole and is paid also when it fails; „Kontra” wounds at each successful dodge; „Iskra” deals 12; „Kopnij” 3 — D-144
- Foundation entries, row 11 — D-146, the limit of 40 counts rounds, and in a round the character has an action and a defence — D-146
- Foundation entries, row 13 — D-141, a change of the program in a fight leaves the draw of a dodge as it was, too — D-141
- Foundation entries, row 16 — D-175, „Uderz”, „Rzuć” and „Odskocz” take a mage's nature energy in a fight too, at their own lower costs — D-175
- Foundation entries, row 17 — D-177, an action of a fight the resource does not reach is passed over as a spell is, and its rule names „brak wytrzymałości: {ma} z {trzeba}” — D-177
- Foundation entries, row 22 — D-193, a dodge has its effect when any blow missed by it — D-193
- Foundation entries, row 29 — D-791, no power of a weapon acts at a blow the creature dodged; the words on a guard go — D-791
- Foundation entries, row 30 — D-774, a throw always hits; the words on a guard go — D-774
- Foundation entries, row 38 — D-487, the description of „Odskocz” gives its chance, which the data's row computes from the number the fight draws with — D-487
- Foundation entries, row 39 — „round of a fight”, an announcement and two turns, and „combat turn”, one side's action with the other side's reaction — no entry
- Foundation entries, row 40 — program-rule-pick, in a fight the pick is made in the character's turn among the rules without „Odskocz” and in the creature's turn among those with it — no entry
- Foundation entries, row 41 — D-1021, the counterattack is among the blows that the one sum of the shield and the breastplate lowers — D-1021

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:36-71`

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
5. Zwierzę ma własną wytrzymałość i zużywa ją tylko na obronę; jego ciosy są za darmo, więc zapowiedź zawsze się spełnia. Jednostka jest ta sama co u postaci, a maksimum, koszt obrony i to, ile wraca na rundę, są cechami zwierzęcia w danych. Zwierzę broni się przed „Uderz” i „Kopnij”, dopóki starcza mu wytrzymałości, i płaci także za nieudany unik. Liczby startowe, do strojenia razem z zadaniem o zapowiedziach:

   | Zwierzę | Zdrowie | Ciosy w jego turze | Obrona w turze postaci | Maksimum wytrzymałości / koszt obrony / wraca |
   |---|---|---|---|---|
   | lis | 24 | ukąszenie 3 (zwykły) → mocne ukąszenie 8 (mocny), w tej samej pozie | brak | — |
   | wilk | 24 | ugryzienie 4 (zwykły) → skok 10 (mocny) | unik z szansą 30 %: atak chybia | 30 / 30 / 30, więc broni się co rundę |
   | niedźwiedź | 66 | cios łapą 7 (zwykły) → cios łapą 7 (zwykły) → przygniecenie 24 (mocny) | kontratak: cios rani, a niedźwiedź od razu oddaje 15 | 100 / 100 / 50, więc broni się najwyżej co drugą rundę |

6. „Kopnij” zadaje 3, prowokuje obronę i zużywa wytrzymałość zwierzęcia, tyle co jedna obrona. Zwierzęciu, któremu nie starcza na obronę, nie zabiera nic. Niedźwiedź na kopniaka nie oddaje, a wilk może przed nim uskoczyć. „Podcięcie”: zwierzę, które szykowało obronę i zostało trafione kopniakiem, w następnej rundzie leży, czyli nie atakuje i nie broni się. Zapowiedziany cios tej rundy jeszcze zadaje.
7. Zwierzę nie broni się przed czarami ani przed „Rzuć”. „Iskra” zadaje 12 zamiast 6. „Rozbłysk” dostaje nowe działanie: „Iskra” zabiera zwierzęciu wytrzymałość tak samo jak kopniak.
8. Cios, który chybił, nie rani, nie daje wprawy, nie zużywa broni i nie uruchamia mocy zaklętej broni, ale zabiera zasób.
9. Kontratak jest ciosem zwierzęcia: zmniejsza go tarcza, napierśnik i czekający „płomyk”, zużywa je i liczy się do Otuliny z „Drugą skórą”. Postać nie odskakuje przed kontratakiem. Zwierzę pokonane ciosem nie oddaje.
10. Zwierzę, które traci turę, nie broni się i nie atakuje.
11. Program zostaje jedną listą reguł. W turze postaci gra bierze pierwszą wykonalną regułę z czynnością inną niż „Odskocz”, a w turze zwierzęcia pierwszą wykonalną regułę z „Odskocz”. Warunki w turze zwierzęcia czytają stan po turze postaci, a zapowiedź obowiązuje do końca rundy. Przy regule walki stoi podpis „Twoja tura” albo „tura zwierzęcia”.
12. Dochodzi warunek „Wytrzymałość” z liczbą, taki jak „Energia natury”. Odkrywa go pierwsza napaść, na każdą postać. Poza walką i u postaci bez wytrzymałości nigdy nie jest spełniony. Trzeci wybór warunku „Przeciwnik szykuje” nazywa się „obronę” zamiast „osłonę” i jest spełniony, gdy zwierzę ma siły się obronić. W jednej rundzie mogą być spełnione dwa wybory: rodzaj ciosu i obrona.
13. Nad zwierzęciem stoją obok siebie dwa znaki: cios i, gdy ma siły się obronić, znak jego obrony: osobny na unik i osobny na kontratak. Warunek „Przeciwnik szykuje obronę” jest jeden, ma ikonę tarczy, a jego opis mówi, że obejmuje oba znaki.

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:85-91`

### Acceptance criteria

- Z tłukiem bez tarczy program z kopniakiem, „Zawsze → Odskocz; obrona → Kopnij; Zawsze → Uderz; Zawsze → Kopnij”, ginie z niedźwiedziem w najwyżej 5 % walk, a „Zawsze → Uderz” ginie z nim zawsze.
- Z tłukiem bez tarczy ten sam program z kopniakiem traci na wilku co najmniej półtora raza więcej zdrowia niż program z zapasem sił, „Zawsze → Odskocz; Wytrzymałość od 50 → Uderz; Zawsze → Kopnij”.
- Z patykiem program z samym „Uderz” nie ginie z lisem, gdy zaczyna walkę ze 100 zdrowia, i traci na nim mniej niż na wilku.
- Na żadnej mapie z napaścią liczby i zdania celu nie wymieniają zwierzęcia, które tam nie napada.
- Ta sama napaść po zmianie programu albo po ponownym wczytaniu daje w tej samej rundzie ten sam wynik losowania uniku.
