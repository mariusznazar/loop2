# Handoff: executor-9 (Slice 9)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-9-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-9/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The foundation entries of the task are written (commits `852e6852b` and, for the reactions, `35f5c3f51`: D-1260 to D-1264 among them; report `.runs/task-cycles/walka-z-zapowiedzia/reports/foundation-2-report.md` gives each entry by its row of the plan's table). task.md holds two descriptions; its head says which binds.
- Where your section names the walk, walk it as `.the-way/task-cycle/change/walkthrough.md` gives; the limits on tests below do not hold back the walk.

## The measurement this slice starts from

`.runs/task-cycles/walka-z-zapowiedzia/measurements/round/progression-0396cb2e.txt` (37 maps, commit 0396cb2ee, run 52773349867; `measurement.txt` beside it holds the flags). The measurement of `main` is in `measurements/base/`. Since that commit `main` was merged twice more (variables in functions, no number of a fight changed). Corrected numbers are measured again by the orchestrator: name in your report the flags and what the result has to show. The map „Las — młodnik” has no attacker and is not tuned.

## Current ranges of the foundation entries your Read names (they hold over the ranges in the section)

- D-438: `foundations/decisions.md:6802-6824`
- D-448: `foundations/decisions.md:6825-6845`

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

### Slice 9 — the numbers of the fight are settled by the measurement

- **Goal:** The numbers are final. This slice starts once the orchestrator has the quick measurement that Slice 40 names and gives its file. Corrected, each by the smallest change and all in one tuning: the numbers of the creatures and their stamina, the damage of „Iskra”, the costs in either resource, and the chance of an attack, the quiet time and the cold of the seven maps of Slice 39, so that no map that its best reference program solved on `main` stops being solved, each of those seven maps is harder than the map that opens it (D-448), Martwa strefa stays harder than Las — jar, and the acceptance criteria of `tests/sim/fight-losses.test.mjs` hold. A program is corrected where it, and not a number, is at fault. Las — głębiej was no harder than Las before this change either, and its rungs with the fox may not grow: where the cold and the frequency of these maps do not suffice, the report says so to the orchestrator and nothing outside the task is changed. A correction is measured again by the orchestrator with the changed maps and those they open, and the last result goes into the report. Foundation entries, rows 1, 7, 10 and 34 take the final numbers. With the numbers settled the tests of the course of a fight are rewritten to the new rules, a case whose rule went deleted and not bent, and the draw of a dodge always from the seed the case names. No test but those of Slices 35 to 40 takes a number before this slice. It leaves these tests failing, each until the slice that owns it: Slice 10 — `tests/sim/combat-effects.test.mjs` · `tests/sim/combat-spells.test.mjs` · `tests/sim/effect-spells.test.mjs` · `tests/sim/effect-branches.test.mjs` · `tests/sim/combat-discovery.test.mjs` · `tests/sim/deeper-branches.test.mjs`; Slice 11 — `tests/sim/breastplate.test.mjs` · `tests/sim/throw.test.mjs` · `tests/sim/shield.test.mjs` · `tests/sim/weapon-powers.test.mjs` · `tests/sim/weapon-wear.test.mjs` · `tests/sim/gear-combat.test.mjs` · `tests/sim/gear-combat-wear.test.mjs` · `tests/sim/piece-wear.test.mjs` · `tests/sim/sword.test.mjs` · `tests/sim/pieces-run.test.mjs` · `tests/sim/made-here.test.mjs`; Slice 12 — `tests/sim/encounter-gear.test.mjs` · `tests/sim/suppression-effects.test.mjs` · `tests/sim/pressure.test.mjs` · `tests/sim/held-items.test.mjs` · `tests/sim/judging.test.mjs` · `tests/sim/tiers.test.mjs` · `tests/sim/spells-data.test.mjs`; Slice 13 — `tests/sim/data.test.mjs` · `tests/sim/skills.test.mjs`; Slice 45 — `tests/sim/attack-possible.test.mjs` · `tests/sim/catalog-loot-weapons.test.mjs` · `tests/sim/encounter-turns.test.mjs` · `tests/sim/otulina.test.mjs` · `tests/sim/rule-faults.test.mjs` · `tests/sim/spells-discovery.test.mjs` · `tests/sim/understanding-order.test.mjs`; Slice 14 — `tests/balance/agreement.test.mjs` · `tests/balance/pieces.test.mjs`; Slice 16 — `tests/view/combat-line.test.mjs` · `tests/view/combat-line-powers.test.mjs` · `tests/view/combat-line-spells.test.mjs`; Slice 17 — `tests/view/scene-turn-looks.test.mjs` · `tests/view/fight-effects.test.mjs`; Slice 22 — `tests/view/scene-fight-frame.test.mjs`; Slice 25 — `tests/view/scene-host-fight.test.mjs` · `tests/view/scene-fight-clothes.test.mjs` · `tests/view/scene-timeline-fight.test.mjs`; Slice 28 — `tests/view/map-lines.test.mjs` · `tests/view/maps-record.test.mjs`; Slice 46 — `tests/view/map-catalog.test.mjs` · `tests/view/map-page.test.mjs` · `tests/view/strip-lines.test.mjs` · `tests/view/knowledge-view.test.mjs`; Slice 47 — `tests/view/catalog-lines.test.mjs` · `tests/view/knowledge-card.test.mjs` · `tests/view/knowledge-card-facts.test.mjs`; Slice 29 — `tests/view/end-window.test.mjs` · `tests/view/chronicle-game.test.mjs`; Slice 48 — `tests/view/tabs-area.test.mjs` · `tests/view/gear-words.test.mjs`; Slice 30 — `tests/view/program-editor.test.mjs` · `tests/view/rule-pick-view.test.mjs` · `tests/view/rule-picks.test.mjs`; Slice 31 — `tests/view/drawings-list.test.mjs` · `tests/view/knowledge-trees.test.mjs` · `tests/view/spell-trees.test.mjs` · `tests/view/branch-picks.test.mjs` · `tests/view/branch-fight-movements.test.mjs`; Slice 18 — `tests/sim/saved-game-admitted.test.mjs`; Slice 19 — `tests/sim/saved-game-tiers.test.mjs` · `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `tests/sim/saved-game-spells-cast.test.mjs` · `tests/sim/saved-game-suppression.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-functions.test.mjs`.
- **Change:** `src/browser/sim/data/creatures.ts` · `src/browser/sim/data/maps.ts` · `src/browser/sim/data/actions.ts` · `tests/sim/reference-programs.mjs` · `foundations/decisions.md` · `tests/sim/combat.test.mjs` · `tests/sim/encounters.test.mjs` · `tests/sim/fox.test.mjs` · `tests/sim/joined-program.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `.claude/skills/loop2-balance/SKILL.md:809-836` The margins of the maps · `src/browser/sim/data/maps.ts:290-380` Las — głębiej and Las — wataha · `src/browser/sim/data/maps.ts:695-722` Las — jar · `src/browser/sim/data/maps.ts:815-884` the rungs · `src/browser/sim/data/actions.ts:545-700` the actions of a fight · `tests/sim/reference-programs.mjs:1-130` the notation · `tests/sim/reference-programs.mjs:1190-1240` the fights of a mage · `.runs/task-cycles/walka-z-zapowiedzia/task.md:56-62` To do, item 5 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:78-83` To do, items 20 and 21 · `foundations/decisions.md:6790-6811` D-438 · `foundations/decisions.md:6813-6832` D-448 · Foundation entries, rows 1, 7, 10 and 34
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** none
- **Checks:** seen failing first: the test files of *Change*; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/combat.test.mjs tests/sim/encounters.test.mjs tests/sim/fox.test.mjs tests/sim/joined-program.test.mjs tests/sim/fight-losses.test.mjs tests/sim/fight-turns.test.mjs tests/sim/furnace-forge.test.mjs tests/sim/furnace-long-slope.test.mjs tests/sim/furnace-program.test.mjs tests/sim/dead-zone-program.test.mjs`; the orchestrator's quick measurement on GitHub at the last commit that changes a number; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 40 · Foundation entries, rows 1, 7, 10 and 34

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Czynności walki zużywają jeden zasób postaci, zależny od zawodu: mag energię natury, inni wytrzymałość; maksimum jest cechą postaci w danych. — see the line of the Foundation entries row that names this row
- Settlements to record, row 5 — Lis się nie broni, wilk uskakuje, niedźwiedź kontratakuje; lis jest najłatwiejszy, niedźwiedź najtrudniejszy. — see the line of the Foundation entries row that names this row
- Settlements to record, row 6 — Na Las — głębiej napada lis, a na Las — jar wilk. — see the line of the Foundation entries row that names this row

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-1260, the actions of a fight use up one resource of the character, which the data of its archetype name: a mage nature energy, every other archetype stamina; the maximum, what a fight starts with, the cost of each action and what comes back in a round stand in the data and are read in one place for the character and the creature; an action the resource does not reach is passed over — D-1260
- Foundation entries, row 7 — D-1240, a move is an ordinary or a strong blow and no guard; the numbers of the three creatures and the defence of each: the fox none, the wolf a dodge, the bear a counterattack; the fox is the easiest and the bear the hardest — D-1240
- Foundation entries, row 10 — D-144, „Odskocz” is a reaction in the creature's turn with a chance of 70 % that makes any blow miss whole and is paid also when it fails; „Kontra” wounds at each successful dodge; „Iskra” deals 12; „Kopnij” 3 — D-144
- Foundation entries, row 34 — D-388, a fox attacks on Las — głębiej and its rungs and a wolf on Las — jar and its rungs — D-388

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:56-62`

5. Zwierzę ma własną wytrzymałość i zużywa ją tylko na obronę; jego ciosy są za darmo, więc zapowiedź zawsze się spełnia. Jednostka jest ta sama co u postaci, a maksimum, koszt obrony i to, ile wraca na rundę, są cechami zwierzęcia w danych. Zwierzę broni się przed „Uderz” i „Kopnij”, dopóki starcza mu wytrzymałości, i płaci także za nieudany unik. Liczby startowe, do strojenia razem z zadaniem o zapowiedziach:

   | Zwierzę | Zdrowie | Ciosy w jego turze | Obrona w turze postaci | Maksimum wytrzymałości / koszt obrony / wraca |
   |---|---|---|---|---|
   | lis | 24 | ukąszenie 3 (zwykły) → mocne ukąszenie 8 (mocny), w tej samej pozie | brak | — |
   | wilk | 24 | ugryzienie 4 (zwykły) → skok 10 (mocny) | unik z szansą 30 %: atak chybia | 30 / 30 / 30, więc broni się co rundę |
   | niedźwiedź | 66 | cios łapą 7 (zwykły) → cios łapą 7 (zwykły) → przygniecenie 24 (mocny) | kontratak: cios rani, a niedźwiedź od razu oddaje 15 | 100 / 100 / 50, więc broni się najwyżej co drugą rundę |

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:78-83`

20. Programy wzorcowe map z walką są dopasowane do nowych zasad, a strojenie z zadania o zapowiedziach robi się raz, po tej zmianie. Na wilka program nie kopie w obronę. Strojenie obejmuje maga i postać z wytrzymałością.
21. Lis jest pierwszym i najłatwiejszym napastnikiem, potem wilk i niedźwiedź:
    - na Las — głębiej I–IV napada lis zamiast wilka, z dzisiejszą częstością; cele i zdania tych map mówią o lisach, a ich liczba zostaje;
    - na Las — jar I–III napada wilk zamiast lisa i przychodzi częściej, żeby jar został trudniejszy od watahy, która go otwiera: 0,024 na minutę i 60 minut spokoju, potem 0,028 i 50, potem 0,032 i 45; cele i zdania tych map mówią o wilkach, a ich liczba zostaje;
    - częstość napaści, spokój i mróz na tych siedmiu mapach są punktem startu: strojenie poprawia je tak, żeby każda była trudniejsza od mapy, która ją otwiera (D-448); przed scaleniem przechodzą krótkie sprawdzenie zmienionych map z `AGENTS.md`;
    - pozostałe mapy zostają przy swoim zwierzęciu; łup zwierząt się nie zmienia, więc lis dalej nic nie zostawia.
