# Handoff: executor-33 (Slice 33)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-33-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-33/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The foundation entries of the task are written (commits `852e6852b` and, for the reactions, `35f5c3f51`: D-1260 to D-1264 among them; report `.runs/task-cycles/walka-z-zapowiedzia/reports/foundation-2-report.md` gives each entry by its row of the plan's table). task.md holds two descriptions; its head says which binds.
- Where your section names the walk, walk it as `.the-way/task-cycle/change/walkthrough.md` gives; the limits on tests below do not hold back the walk.

## Since the plan was written

`main` with PR 318 is merged: keep its new wording in `guidelines/styleguide-browser-view.md` (the bullet of the header of a group and the section on tutorial hints). Line ranges of `foundations/decisions.md` in the plan are out of date: find entries by number. The saved-game version is 47. The fox has 30 health and blows 4 and 10 (the answer of the author), more health than the wolf. The *Verification* lines of D-1243, D-1244, D-833 and others that say no test checks them are for the return step, not yours.

## Current ranges of the foundation entries your Read names (they hold over the ranges in the section)

- D-1060: `foundations/decisions.md:6209-6225`
- D-140: `foundations/decisions.md:7905-7940`
- D-582: `foundations/decisions.md:8238-8254`
- D-771: `foundations/decisions.md:8255-8275`
- D-1240: `foundations/decisions.md:8297-8317`
- D-1241: `foundations/decisions.md:8318-8340`
- D-1242: `foundations/decisions.md:8341-8359`
- D-1243: `foundations/decisions.md:8360-8377`
- D-1244: `foundations/decisions.md:8378-8397`
- D-1245: `foundations/decisions.md:8398-8415`
- D-193: `foundations/decisions.md:8632-8646`
- D-833: `foundations/decisions.md:15698-15718`
- D-791: `foundations/decisions.md:16725-16751`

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

### Slice 33 — the guides say the new fight, and D-771 and D-1241 are withdrawn

- **Goal:** What a later agent reads agrees with the game. `guidelines/styleguide-browser-view.md` says in „The screen of a map run” how the two turns of a round are shown, the two signs over the creature above the place of the stars, the cell of stamina and the row of the creature, and in „Program editor and the editing of a rule” the sign at a condition and the caption of whose turn. The skill of the drawings says that the five signs are drawn: they leave the list of reserved pictures and stand in its section on signs, with the dodge and the counterattack among what an animal does in a fight; the ice and the mark of a cut blow go. Each skill file stands twice, in `.claude/skills/` and `.agents/skills/`, equal to the byte. With no mention of D-771 and D-1241 left in code and tests, Foundation entries, row 42 is written and the search of the Checks finds the numbers only among the withdrawn ones. The *Verification* of Foundation entries, rows 1-41 names the tests that hold them by now, and so do those of D-1242 to D-1245, D-193, D-582, D-791 and D-833. `main` with PR 317 is merged: read the line of this slice in the sections „What of PR 317 Slices 18 to 21 must cover” and „Other unmade slices made out of date” of `.runs/task-cycles/walka-z-zapowiedzia/reports/merge-5-report.md`; where this section states version 46 for the new record, 47 holds, and 46 is an older version. Three places list what an icon is drawn for and leave out a move of a creature: `src/browser/view/controls/react-game-icon.tsx:2-3`, `src/browser/view/icon-look.ts:17-18` and the section „An icon keeps its own colours” of the styleguide; add it (found by Slice 26).
- **Change:** `guidelines/styleguide-browser-view.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `.agents/skills/loop2-scene-art/SKILL.md` · `.claude/skills/loop2-scene-art/reserved_icons.md` · `.agents/skills/loop2-scene-art/reserved_icons.md` · `foundations/decisions.md` · `src/browser/view/controls/react-game-icon.tsx` · `src/browser/view/icon-look.ts`
- **Read:** `.the-way/guidelines/prose.md` · `.the-way/elements/decisions/skill/SKILL.md` · `foundations/decisions.md:8225-8244` D-771 · `foundations/decisions.md:8289-8310` D-1241 · `foundations/decisions.md:6207-6222` D-1060 · `foundations/decisions.md:7872-7908` D-140 · `foundations/decisions.md:8267-8287` D-1240 · `foundations/decisions.md:8312-8328` D-1242 · `foundations/decisions.md:8330-8346` D-1243 · `foundations/decisions.md:8348-8367` D-1244 · `foundations/decisions.md:8369-8385` D-1245 · `foundations/decisions.md:15360-15379` D-833 · `foundations/decisions.md:8208-8223` D-582 · `foundations/decisions.md:16355-16380` D-791 · `foundations/decisions.md:8560-8573` D-193 · `foundations/decisions.md:16970-16984` Withdrawn identifiers · `.runs/task-cycles/walka-z-zapowiedzia/task.md:71-75` To do, items 13 to 17 · Foundation entries, rows 1-42
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** none
- **Checks:** `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/view/icons.test.mjs`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/quality -p "test_styleguide_length.py"`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/quality -p "test_guideline_tables.py"`; `git ls-files -z -- ':!.the-way' | xargs -0 rg -n "D-771|D-1241|kickPaw|kick-paw|pawKick|agileDodge"` prints only the withdrawn numbers, the table of former names, the older documents and their tests; `python -B .the-way/instruction-files/check_instructions.py`; the whole gate is the orchestrator's run of the tests in CI on the branch; `python -B .the-way/elements/common/foundation_check.py` with no finding; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 27 · Slice 25 · Slice 31 · Slice 14 · Slice 21 · Slice 28 · Slice 46 · Slice 47 · Slice 29 · Slice 48 · Slice 30 · Slice 45 · Slice 13 · Slice 12 · Slice 11 · Slice 10 · Foundation entries, rows 1-42

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Runda walki to zapowiedź i dwie tury; na turę jednej strony druga od razu reaguje, a reakcja nie zabiera jej tury. — see the line of the Foundation entries row that names this row
- Settlements to record, row 2 — Czynności walki zużywają jeden zasób postaci, zależny od zawodu: mag energię natury, inni wytrzymałość; maksimum jest cechą postaci w danych. — see the line of the Foundation entries row that names this row
- Settlements to record, row 3 — Odskok i unik zwierzęcia mają szansę w procentach, a nic innego się nie losuje; wynik zależy od przejścia, napaści, rundy i strony, nie od programu. — see the line of the Foundation entries row that names this row
- Settlements to record, row 4 — Zwierzę broni się przed „Uderz” i „Kopnij”, dopóki starcza mu wytrzymałości; czary i rzut zawsze trafiają. — see the line of the Foundation entries row that names this row
- Settlements to record, row 5 — Lis się nie broni, wilk uskakuje, niedźwiedź kontratakuje; lis jest najłatwiejszy, niedźwiedź najtrudniejszy. — see the line of the Foundation entries row that names this row
- Settlements to record, row 6 — Na Las — głębiej napada lis, a na Las — jar wilk. — see the line of the Foundation entries row that names this row
- Settlements to record, row 7 — „Kopnij” samo nie przewraca; robi to „Podcięcie”, a zużywanie sił zwierzęcia zostaje przy kopnięciu. — see the line of the Foundation entries row that names this row
- Settlements to record, row 8 — „Rozbłysk” sprawia, że „Iskra” zabiera zwierzęciu siły. — see the line of the Foundation entries row that names this row
- Settlements to record, row 9 — Program jest jedną listą reguł: w turze zwierzęcia działa tylko „Odskocz”, w turze postaci pozostałe, a przy regule stoi podpis. — see the line of the Foundation entries row that names this row
- Settlements to record, row 10 — „Przeciwnik szykuje obronę” obejmuje każdy rodzaj obrony i może być spełnione razem z rodzajem ciosu. — see the line of the Foundation entries row that names this row
- Settlements to record, row 11 — Unik i kontratak mają na scenie osobne znaki obok znaku ciosu; następna obrona nie dostaje znaku z automatu. — see the line of the Foundation entries row that names this row
- Settlements to record, row 12 — Tura trwa 1 sekundę przy tempie 1×. — see the line of the Foundation entries row that names this row
- Settlements to record, row 13 — Kontratak jest ciosem zwierzęcia dla tarczy, napierśnika, „płomyka” i Otuliny, a postać przed nim nie odskakuje. — see the line of the Foundation entries row that names this row
- Settlements to record, row 14 — Każde drzewo ma gałąź, która nie jest liczbą, także „Kopanie”. — see the line of the Foundation entries row that names this row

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
- Foundation entries, row 42 — D-771 and D-1241 are withdrawn, their numbers kept in the section of withdrawn identifiers — D-771

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:71-75`

13. Nad zwierzęciem stoją obok siebie dwa znaki: cios i, gdy ma siły się obronić, znak jego obrony: osobny na unik i osobny na kontratak. Warunek „Przeciwnik szykuje obronę” jest jeden, ma ikonę tarczy, a jego opis mówi, że obejmuje oba znaki.
14. Zasób postaci stoi przy zdrowiu jako pasek: u maga dzisiejsza energia natury, widoczna jak dziś, a u pozostałych wytrzymałość, widoczna tylko w walce. Wytrzymałość zwierzęcia ma przy jego zdrowiu pasek w tej samej jednostce, z jego własnym maksimum. Zwierzę bez obrony paska nie ma.
15. Scena pokazuje każdą turę osobno razem z reakcją drugiej strony: wilk uskakuje w pozie, którą ma dziś jego krążenie, a niedźwiedź oddaje ruchem ciosu łapą. Przy nieudanym uniku postać skacze i obrywa, a wilk po prostu przyjmuje cios. Tura trwa 1 sekundę przy tempie 1×, a przy szybszym odpowiednio krócej.
16. Kronika przed walką podaje ciąg ciosów i jedno zdanie o obronie. W rundzie podaje zapowiedź, czynność postaci, reakcję zwierzęcia, cios zwierzęcia i obronę postaci. Odróżnia „Unik się nie udał” od „Brak sił na unik”.
17. Oznaczenia reguł w minutach napaści pokazują jako wygrywające dwie reguły: tę, którą wybierze pierwsza tura postaci, i tę, którą wybierze jej obrona po tej turze. Wiersz „Potem” nazywa regułę z tury postaci.
