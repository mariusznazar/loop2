# Handoff: foundation-2 (Slice 34)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: none of its rows; your stage is the Foundation entries of the plan
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages your Read names; do not read it whole unless a line of your section sends you there). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/foundation-2-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/foundation-2/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.

You are the agent of the plan's Foundation entries for the reactions; your stage is those entries, which are Slice 34 of the plan. Read whole `.the-way/task-cycle/skill/foundation_step.md`, and the `SKILL.md` of an element, at the path that file gives, when you write an entry of that element. Read what your section's Read names (the task.md line ranges name the parts of the first description; find a part by its heading where a range is off). The task.md holds two descriptions; its head says which binds. Commit your work on the branch, by paths. In the report give each entry its row in the plan.

## Given by the requester

- New decisions of the reactions take numbers from D-1260 to D-1279 (the earlier ones are D-1240 to D-1245).
- Saved-game version: this task takes 47. Parallel sessions take 45 (variables in functions) and 46 (a bigger backpack); main holds 44 now. They also touch `src/browser/sim/types.ts` and `src/browser/sim/program-check.ts`, and a session adds a map: keep changes in shared files narrow.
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

### Slice 34 — the decisions say the round with two turns and reactions

- **Goal:** The foundation says the rounds before any code changes: Foundation entries, rows 1-41. Start numbers stand in To do 2, 5, 6 and 21, and Slice 9 may correct them. D-1241 stays current here and is withdrawn in Slice 33; the other decisions stop leaning on it and on D-771. A decision whose binding text stands at 600 words takes no sentence more: then the sentence goes to the new decision it belongs to, and the report says so. A sentence that a test quotes on a line `decision:` and that stays true keeps its words. The quote of a sentence that had to change is reported by the check of the foundation until the slice that owns its file changes it: Slice 44 — `tests/sim/rozblysk.test.mjs` · `tests/sim/weakening.test.mjs`; Slice 9 — `tests/sim/combat.test.mjs` · `tests/sim/encounters.test.mjs` · `tests/sim/fox.test.mjs`; Slice 10 — `tests/sim/combat-discovery.test.mjs` · `tests/sim/combat-effects.test.mjs` · `tests/sim/effect-branches.test.mjs` · `tests/sim/effect-spells.test.mjs`; Slice 11 — `tests/sim/gear-combat.test.mjs` · `tests/sim/shield.test.mjs` · `tests/sim/throw.test.mjs` · `tests/sim/weapon-powers.test.mjs`; Slice 12 — `tests/sim/judging.test.mjs` · `tests/sim/spells-data.test.mjs`; Slice 13 — `tests/sim/data.test.mjs` · `tests/sim/eating-time.test.mjs` · `tests/sim/skills.test.mjs`; Slice 14 — `tests/sim/catch-up.test.mjs`; Slice 16 — `tests/view/combat-line-spells.test.mjs` · `tests/view/combat-line.test.mjs`; Slice 17 — `tests/view/creature-movements.test.mjs` · `tests/view/scene-turn-looks.test.mjs`; Slice 22 — `tests/view/scene-fight-frame.test.mjs`; Slice 25 — `tests/view/scene-timeline-fight.test.mjs`; Slice 29 — `tests/view/chronicle-game.test.mjs`; Slice 48 — `tests/view/gear-words.test.mjs` · `tests/view/tabs-area.test.mjs`; Slice 30 — `tests/view/program-editor.test.mjs`; Slice 31 — `tests/view/spell-trees.test.mjs`; Slice 19 — `tests/sim/saved-game-spells.test.mjs`; Slice 23 — `tests/view/scene-fight-plan.test.mjs` · `tests/view/scene-fight-plan-changes.test.mjs`. In a test file that no later slice changes, a sentence that had to change gets its new words in this slice, on the line `decision:` alone; the report names each. The *Verification* of each entry names no test that does not exist yet. The entries are written by the project skills `the-way-record-decision`, `the-way-record-glossary-term` and `the-way-record-invariant`, whose files the *Read* names.
- **Change:** `foundations/decisions.md` · `foundations/glossary.md` · `foundations/invariants.md` · the lines `decision:` of the test files the Goal speaks of
- **Read:** `.the-way/guidelines/prose.md` · `.the-way/elements/decisions/skill/SKILL.md` · `.the-way/elements/decisions/skill/decide_entry.md` · `.the-way/elements/decisions/template.md` · `.the-way/elements/glossary/template.md` · `.the-way/elements/invariants/template.md` · `.runs/task-cycles/walka-z-zapowiedzia/task.md:34-91` To do and acceptance criteria · `.runs/task-cycles/walka-z-zapowiedzia/task.md:93-134` Questions to settle · `.runs/task-cycles/walka-z-zapowiedzia/task.md:237-273` Decisions in play · `.runs/task-cycles/walka-z-zapowiedzia/task.md:275-296` Settlements to record · `foundations/decisions.md:6266-6313` D-22 · `foundations/decisions.md:7872-7908` D-140 · `foundations/decisions.md:7910-7927` D-141 · `foundations/decisions.md:7946-7971` D-143 · `foundations/decisions.md:7973-8000` D-144 · `foundations/decisions.md:8029-8052` D-146 · `foundations/decisions.md:8054-8088` D-147 · `foundations/decisions.md:8124-8139` D-151 · `foundations/decisions.md:8391-8412` D-175 · `foundations/decisions.md:8439-8487` D-177 · `foundations/decisions.md:8489-8518` D-178 · `foundations/decisions.md:8560-8573` D-193 · `foundations/decisions.md:12228-12264` D-290 · `foundations/decisions.md:12450-12490` D-309 · `foundations/decisions.md:13362-13478` D-311 · `foundations/decisions.md:12745-12766` D-327 · `foundations/decisions.md:12768-12787` D-328 · `foundations/decisions.md:13545-13598` D-335 · `foundations/decisions.md:13638-13748` D-337 · `foundations/decisions.md:8771-8798` D-379 · `foundations/decisions.md:6720-6731` D-388 · `foundations/decisions.md:13962-14022` D-450 · `foundations/decisions.md:9658-9677` D-487 · `foundations/decisions.md:8981-9001` D-498 · `foundations/decisions.md:9041-9054` D-581 · `foundations/decisions.md:8208-8223` D-582 · `foundations/decisions.md:9056-9072` D-770 · `foundations/decisions.md:8246-8265` D-774 · `foundations/decisions.md:16355-16380` D-791 · `foundations/decisions.md:15285-15304` D-830 · `foundations/decisions.md:15306-15335` D-831 · `foundations/decisions.md:16177-16188` D-1021 · `foundations/decisions.md:8267-8287` D-1240 · `foundations/decisions.md:8289-8310` D-1241 · `foundations/decisions.md:8312-8328` D-1242 · `foundations/decisions.md:8330-8346` D-1243 · `foundations/decisions.md:8348-8367` D-1244 · `foundations/glossary.md:181-191` beaten attack, combat turn · `foundations/invariants.md:248-262` program-rule-pick
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py`, whose only findings are the quotes in the test files the Goal names; `python -B .the-way/elements/common/foundation_check.py` run on the base of the slice too, so that the report tells the new findings from the 131 the head already has; `git ls-files -z -- foundations | xargs -0 rg -n "avoided a strong blow|bounced off|in its guard"` finds no sentence of a current decision but D-1241; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 1 · Slice 7

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Runda walki to zapowiedź i dwie tury; na turę jednej strony druga od razu reaguje, a reakcja nie zabiera jej tury.
- Settlements to record, row 2 — Czynności walki zużywają jeden zasób postaci, zależny od zawodu: mag energię natury, inni wytrzymałość; maksimum jest cechą postaci w danych.
- Settlements to record, row 3 — Odskok i unik zwierzęcia mają szansę w procentach, a nic innego się nie losuje; wynik zależy od przejścia, napaści, rundy i strony, nie od programu.
- Settlements to record, row 4 — Zwierzę broni się przed „Uderz” i „Kopnij”, dopóki starcza mu wytrzymałości; czary i rzut zawsze trafiają.
- Settlements to record, row 5 — Lis się nie broni, wilk uskakuje, niedźwiedź kontratakuje; lis jest najłatwiejszy, niedźwiedź najtrudniejszy.
- Settlements to record, row 6 — Na Las — głębiej napada lis, a na Las — jar wilk.
- Settlements to record, row 7 — „Kopnij” samo nie przewraca; robi to „Podcięcie”, a zużywanie sił zwierzęcia zostaje przy kopnięciu.
- Settlements to record, row 8 — „Rozbłysk” sprawia, że „Iskra” zabiera zwierzęciu siły.
- Settlements to record, row 9 — Program jest jedną listą reguł: w turze zwierzęcia działa tylko „Odskocz”, w turze postaci pozostałe, a przy regule stoi podpis.
- Settlements to record, row 10 — „Przeciwnik szykuje obronę” obejmuje każdy rodzaj obrony i może być spełnione razem z rodzajem ciosu.
- Settlements to record, row 11 — Unik i kontratak mają na scenie osobne znaki obok znaku ciosu; następna obrona nie dostaje znaku z automatu.
- Settlements to record, row 12 — Tura trwa 1 sekundę przy tempie 1×. — no entry
- Settlements to record, row 13 — Kontratak jest ciosem zwierzęcia dla tarczy, napierśnika, „płomyka” i Otuliny, a postać przed nim nie odskakuje. — no entry
- Settlements to record, row 14 — Każde drzewo ma gałąź, która nie jest liczbą, także „Kopanie”. — no entry

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-1260, the actions of a fight use up one resource of the character, which the data of its archetype name: a mage nature energy, every other archetype stamina; the maximum, what a fight starts with, the cost of each action and what comes back in a round stand in the data and are read in one place for the character and the creature; an action the resource does not reach is passed over — D-1260
- Foundation entries, row 2 — D-1261, a dodge of the character and of a creature succeeds with a chance in percent from the data and nothing else of a fight is drawn; the draw depends on the seed of the map run, the minute of the attack, the round and the side, and not on the program or on the draws before it — D-1261
- Foundation entries, row 3 — D-1262, a creature that has a defence defends in the character's turn against „Uderz” and „Kopnij” while its stamina reaches the cost, and pays for a failed dodge too; spells and „Rzuć” always hit; „Kopnij” provokes the defence and takes one defence's worth of stamina and is not countered; a counterattack is a blow of the creature for the shield, the breastplate, the waiting „płomyk” and Otulina with „Druga skóra”, and no dodge comes before it; it takes the place of D-1241 — D-1262
- Foundation entries, row 4 — D-1263, a program is one list of rules: in the character's turn the first feasible rule with an action other than „Odskocz” acts, in the creature's turn the first feasible rule with „Odskocz”, read on the state after the character's turn; a rule of a fight carries a caption that says whose turn it works in — D-1263
- Foundation entries, row 5 — D-1264, in the minutes of a fight stamina stands in the body row beside health and leaves it with the fight, and right under the body row stand the health of the creature and, where it has a defence, its stamina, both bars in one unit, each with its own maximum; both follow the turn the scene shows — D-1264
- Foundation entries, row 6 — D-140, a round is an announcement and two turns, each with the other side's reaction, which takes no turn of its own; the sentences on lost turns and on burning stay, and a creature that loses its turn neither defends nor attacks; „Załóż” takes the character's turn — D-140
- Foundation entries, row 7 — D-1240, a move is an ordinary or a strong blow and no guard; the numbers of the three creatures and the defence of each: the fox none, the wolf a dodge, the bear a counterattack; the fox is the easiest and the bear the hardest — D-1240
- Foundation entries, row 8 — D-1242, the third pick is „obronę”, true while the creature has the stamina to defend, and it can hold together with the kind of the blow; the announcement holds to the end of the round — D-1242
- Foundation entries, row 9 — D-1243, the sign of the blow and the sign of the defence stand side by side over the creature, one sign for a dodge and another for a counterattack, and a later defence gets no sign by itself; the condition keeps the shield and its description says it covers both — D-1243
- Foundation entries, row 10 — D-144, „Odskocz” is a reaction in the creature's turn with a chance of 70 % that makes any blow miss whole and is paid also when it fails; „Kontra” wounds at each successful dodge; „Iskra” deals 12; „Kopnij” 3 — D-144
- Foundation entries, row 11 — D-146, the limit of 40 counts rounds, and in a round the character has an action and a defence — D-146
- Foundation entries, row 12 — D-147, the paragraph gives before the turns the sequence of blows and one sentence on the defence, and in each round the announcement, the action, the creature's reaction, its blow and the character's defence; „Unik się nie udał” and „Brak sił na unik” are told apart — D-147
- Foundation entries, row 13 — D-141, a change of the program in a fight leaves the draw of a dodge as it was, too — D-141
- Foundation entries, row 14 — D-143, the first attack of any creature brings „Wytrzymałość” too, to every character — D-143
- Foundation entries, row 15 — D-151, „Wytrzymałość” compares the character's stamina with a number from 0 to 100 in steps of 1, 50 at first, in both directions, and holds in neither outside a fight nor for a character without stamina; a condition read in the creature's turn reads the state after the character's turn — D-151
- Foundation entries, row 16 — D-175, „Uderz”, „Rzuć” and „Odskocz” take a mage's nature energy in a fight too, at their own lower costs — D-175
- Foundation entries, row 17 — D-177, an action of a fight the resource does not reach is passed over as a spell is, and its rule names „brak wytrzymałości: {ma} z {trzeba}” — D-177
- Foundation entries, row 18 — D-178, the body row of a character without nature energy holds the cell „Wytrzymałość” in the minutes of a fight alone — D-178
- Foundation entries, row 19 — D-337, the cell of stamina stands after health with a bar full at its maximum and with no alarm — D-337
- Foundation entries, row 20 — D-450, the explanation of stamina says what an action costs and what comes back in a round — D-450
- Foundation entries, row 21 — D-311, in the minutes of a fight the row of the creature stands right under the body row — D-311
- Foundation entries, row 22 — D-193, a dodge has its effect when any blow missed by it — D-193
- Foundation entries, row 23 — D-290, „Wytrzymałość” stands right after „Energia natury” in Ciało — D-290
- Foundation entries, row 24 — D-309, two rules stand on `rule-winning` in the minutes of an attack: the one the character's first turn picks and the one its defence picks after that turn — D-309
- Foundation entries, row 25 — D-335, where two rules win, „Potem” names the rule of the character's turn — D-335
- Foundation entries, row 26 — D-379, „Rozbłysk” makes „Iskra” take the creature's stamina as „Kopnij” does; its price stays — D-379
- Foundation entries, row 27 — D-498, „Kopnij” alone throws nothing over; with „Podcięcie” a creature that was preparing a defence and was hit by „Kopnij” lies through the next round and still deals this round's blow; „Kontra” wounds at each successful dodge; the prices stay — D-498
- Foundation entries, row 28 — D-770, every tree has a branch that is no number, „Kopanie” too — D-770
- Foundation entries, row 29 — D-791, no power of a weapon acts at a blow the creature dodged; the words on a guard go — D-791
- Foundation entries, row 30 — D-774, a throw always hits; the words on a guard go — D-774
- Foundation entries, row 31 — D-581 and D-582, their examples name a creature that „Podcięcie” threw over, not one „Kopnij” did — D-581
- Foundation entries, row 32 — D-830, a turn lasts 1 second at the pace 1× and as many times less as the pace is faster, two turns a round — D-830
- Foundation entries, row 33 — D-831, a round begins with the announcement, each turn shows its action and the reaction to it, and the creature's announcement stands through both — D-831
- Foundation entries, row 34 — D-388, a fox attacks on Las — głębiej and its rungs and a wolf on Las — jar and its rungs — D-388
- Foundation entries, row 35 — D-327 and D-328, their examples on Las — głębiej name the fox — D-327
- Foundation entries, row 36 — D-1244, the sentence above a carried game says that actions of a fight use up strength, that part of the animals defends against a weapon and that „Przeciwnik szykuje” answers it — D-1244
- Foundation entries, row 37 — D-22, the draw of a dodge is a kind of draw of its own, made anew from the seed of the map run, the minute of the attack, the round and the side, and moves no other draw — D-22
- Foundation entries, row 38 — D-487, the description of „Odskocz” gives its chance, which the data's row computes from the number the fight draws with — D-487
- Foundation entries, row 39 — „round of a fight”, an announcement and two turns, and „combat turn”, one side's action with the other side's reaction — no entry
- Foundation entries, row 40 — program-rule-pick, in a fight the pick is made in the character's turn among the rules without „Odskocz” and in the creature's turn among those with it — no entry
- Foundation entries, row 41 — D-1021, the counterattack is among the blows that the one sum of the shield and the breastplate lowers — D-1021

## Foundation entries

New decisions take the numbers D-1260 to D-1264 of the range D-1260 to D-1279 kept for the reactions. Every entry is
written in Slice 34, but for Foundation entries, row 42, which is written in Slice 33: the check of the foundation reports
each mention of a withdrawn decision, so the withdrawal waits for the last one to go. The entries of the earlier plan are
written (Slice 1). D-145, D-438, D-448, D-464, D-480, D-496, D-545, D-833 and D-1245 stay as they are, and so do D-21 and
D-1070.

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| D-1260, the actions of a fight use up one resource of the character, which the data of its archetype name: a mage nature energy, every other archetype stamina; the maximum, what a fight starts with, the cost of each action and what comes back in a round stand in the data and are read in one place for the character and the creature; an action the resource does not reach is passed over | decision, new | Settlements to record of the first description, row 2; To do 2 and 18 | Slices 35, 36 |
| D-1261, a dodge of the character and of a creature succeeds with a chance in percent from the data and nothing else of a fight is drawn; the draw depends on the seed of the map run, the minute of the attack, the round and the side, and not on the program or on the draws before it | decision, new | Settlements to record of the first description, row 3; To do 4 | Slices 35, 36 |
| D-1262, a creature that has a defence defends in the character's turn against „Uderz” and „Kopnij” while its stamina reaches the cost, and pays for a failed dodge too; spells and „Rzuć” always hit; „Kopnij” provokes the defence and takes one defence's worth of stamina and is not countered; a counterattack is a blow of the creature for the shield, the breastplate, the waiting „płomyk” and Otulina with „Druga skóra”, and no dodge comes before it; it takes the place of D-1241 | decision, new | Settlements to record of the first description, row 4 and 13; To do 5, 6, 7 and 9 | Slices 36, 44 |
| D-1263, a program is one list of rules: in the character's turn the first feasible rule with an action other than „Odskocz” acts, in the creature's turn the first feasible rule with „Odskocz”, read on the state after the character's turn; a rule of a fight carries a caption that says whose turn it works in | decision, new | Settlements to record of the first description, row 9; To do 11 | Slices 36, 38, 43 |
| D-1264, in the minutes of a fight stamina stands in the body row beside health and leaves it with the fight, and right under the body row stand the health of the creature and, where it has a defence, its stamina, both bars in one unit, each with its own maximum; both follow the turn the scene shows | decision, new | To do 14, the place settled in *Choices* | Slice 42 |
| D-140, a round is an announcement and two turns, each with the other side's reaction, which takes no turn of its own; the sentences on lost turns and on burning stay, and a creature that loses its turn neither defends nor attacks; „Załóż” takes the character's turn | decision, change | Settlements to record of the first description, row 1; To do 1 and 10 | Slices 36, 16, 17 |
| D-1240, a move is an ordinary or a strong blow and no guard; the numbers of the three creatures and the defence of each: the fox none, the wolf a dodge, the bear a counterattack; the fox is the easiest and the bear the hardest | decision, change | Settlements to record of the first description, row 5; To do 5 | Slices 36, 9 |
| D-1242, the third pick is „obronę”, true while the creature has the stamina to defend, and it can hold together with the kind of the blow; the announcement holds to the end of the round | decision, change | Settlements to record of the first description, row 10; To do 12 | Slices 36, 26 |
| D-1243, the sign of the blow and the sign of the defence stand side by side over the creature, one sign for a dodge and another for a counterattack, and a later defence gets no sign by itself; the condition keeps the shield and its description says it covers both | decision, change | Settlements to record of the first description, row 11; To do 13 | Slices 41, 22, 27 |
| D-144, „Odskocz” is a reaction in the creature's turn with a chance of 70 % that makes any blow miss whole and is paid also when it fails; „Kontra” wounds at each successful dodge; „Iskra” deals 12; „Kopnij” 3 | decision, change | Decisions in play of the first description | Slices 36, 44 |
| D-146, the limit of 40 counts rounds, and in a round the character has an action and a defence | decision, change | Decisions in play of the first description | Slice 36 |
| D-147, the paragraph gives before the turns the sequence of blows and one sentence on the defence, and in each round the announcement, the action, the creature's reaction, its blow and the character's defence; „Unik się nie udał” and „Brak sił na unik” are told apart | decision, change | Decisions in play of the first description; To do 16 | Slice 16 |
| D-141, a change of the program in a fight leaves the draw of a dodge as it was, too | decision, change | Decisions in play of the first description | Slice 36 |
| D-143, the first attack of any creature brings „Wytrzymałość” too, to every character | decision, change | To do 12 | Slices 37, 20 |
| D-151, „Wytrzymałość” compares the character's stamina with a number from 0 to 100 in steps of 1, 50 at first, in both directions, and holds in neither outside a fight nor for a character without stamina; a condition read in the creature's turn reads the state after the character's turn | decision, change | To do 11 and 12 | Slice 37 |
| D-175, „Uderz”, „Rzuć” and „Odskocz” take a mage's nature energy in a fight too, at their own lower costs | decision, change | Decisions in play of the first description | Slice 36 |
| D-177, an action of a fight the resource does not reach is passed over as a spell is, and its rule names „brak wytrzymałości: {ma} z {trzeba}” | decision, change | Decisions in play of the first description | Slice 36 |
| D-178, the body row of a character without nature energy holds the cell „Wytrzymałość” in the minutes of a fight alone | decision, change | found by the planner: To do 14 adds a cell to the row this entry closes | Slice 42 |
| D-337, the cell of stamina stands after health with a bar full at its maximum and with no alarm | decision, change | found by the planner: To do 14 | Slice 42 |
| D-450, the explanation of stamina says what an action costs and what comes back in a round | decision, change | found by the planner: To do 14 with the rule that every cell explains its value | Slice 42 |
| D-311, in the minutes of a fight the row of the creature stands right under the body row | decision, change | found by the planner: the entry lays the screen out | Slice 42 |
| D-193, a dodge has its effect when any blow missed by it | decision, change | Decisions in play of the first description | Slice 36 |
| D-290, „Wytrzymałość” stands right after „Energia natury” in Ciało | decision, change | found by the planner: the entry lists every condition of the pick | Slices 37, 26 |
| D-309, two rules stand on `rule-winning` in the minutes of an attack: the one the character's first turn picks and the one its defence picks after that turn | decision, change | Decisions in play of the first description; To do 17 | Slices 38, 43 |
| D-335, where two rules win, „Potem” names the rule of the character's turn | decision, change | Decisions in play of the first description; To do 17 | Slice 38 |
| D-379, „Rozbłysk” makes „Iskra” take the creature's stamina as „Kopnij” does; its price stays | decision, change | Settlements to record of the first description, row 8; To do 7 | Slice 44 |
| D-498, „Kopnij” alone throws nothing over; with „Podcięcie” a creature that was preparing a defence and was hit by „Kopnij” lies through the next round and still deals this round's blow; „Kontra” wounds at each successful dodge; the prices stay | decision, change | Settlements to record of the first description, row 7; To do 3 and 6 | Slice 44 |
| D-770, every tree has a branch that is no number, „Kopanie” too | decision, change | Settlements to record of the first description, row 14 | Slice 44 |
| D-791, no power of a weapon acts at a blow the creature dodged; the words on a guard go | decision, change | Decisions in play of the first description; To do 8 | Slice 36 |
| D-774, a throw always hits; the words on a guard go | decision, change | To do 7 | Slice 36 |
| D-581 and D-582, their examples name a creature that „Podcięcie” threw over, not one „Kopnij” did | decision, change | found by the planner: To do 6 makes the examples untrue | Slice 44 |
| D-830, a turn lasts 1 second at the pace 1× and as many times less as the pace is faster, two turns a round | decision, change | Settlements to record of the first description, row 12; To do 15 | Slices 23, 24 |
| D-831, a round begins with the announcement, each turn shows its action and the reaction to it, and the creature's announcement stands through both | decision, change | Decisions in play of the first description; To do 15 | Slices 17, 22 |
| D-388, a fox attacks on Las — głębiej and its rungs and a wolf on Las — jar and its rungs | decision, change | Settlements to record of the first description, row 6; To do 21 | Slices 39, 9 |
| D-327 and D-328, their examples on Las — głębiej name the fox | decision, change | Decisions in play of the first description | Slice 39 |
| D-1244, the sentence above a carried game says that actions of a fight use up strength, that part of the animals defends against a weapon and that „Przeciwnik szykuje” answers it | decision, change | Decisions in play of the first description; To do 19 | Slices 20, 21 |
| D-22, the draw of a dodge is a kind of draw of its own, made anew from the seed of the map run, the minute of the attack, the round and the side, and moves no other draw | decision, change | found by the planner: To do 4 adds a draw to the entry that lists them | Slice 35 |
| D-487, the description of „Odskocz” gives its chance, which the data's row computes from the number the fight draws with | decision, change | found by the planner: To do 3 asks for a number in a description, which this entry forbids | Slice 36 |
| „round of a fight”, an announcement and two turns, and „combat turn”, one side's action with the other side's reaction | glossary term, one new and one changed | found by the planner: To do 1 changes what the glossary calls a combat turn | Slices 36, 16 |
| program-rule-pick, in a fight the pick is made in the character's turn among the rules without „Odskocz” and in the creature's turn among those with it | invariant, change | found by the planner: To do 11 changes what the invariant says of a turn of combat | Slices 36, 38 |
| D-1021, the counterattack is among the blows that the one sum of the shield and the breastplate lowers | decision, change | To do 9 | Slices 36, 11 |
| D-771 and D-1241 are withdrawn, their numbers kept in the section of withdrawn identifiers | decision, withdrawn | Decisions in play of both descriptions; Settlements to record of the first description, row 4 | Slice 33 |

