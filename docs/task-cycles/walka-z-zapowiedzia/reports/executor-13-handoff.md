# Handoff: executor-13 (Slice 13)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-13-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-13/`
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

### Slice 13 — the tests of the data and of the practice hold the new fight

- **Goal:** The tests of the data say the blows, the stamina and the defence of the creatures, the resources and the costs, the condition „Wytrzymałość” in its group and „obronę” as the third pick, the new effects and descriptions of the branches and the attackers of the maps; `tests/sim/skills.test.mjs` says the practice of each successful dodge. `tests/sim/data.test.mjs` is changed by search at the cases on creatures, first attacks, branches, conditions and maps; the cases of „Mocne plecy” and of its thresholds from pull request 311 stay. No code of the product changes; a test that fails for another reason is reported to the orchestrator.
- **Change:** `tests/sim/data.test.mjs` · `tests/sim/skills.test.mjs` · `tests/sim/eating-time.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `src/browser/sim/data/creatures.ts` · `src/browser/sim/data/skills.ts:495-764` the branches of a fight, read on to the end of the file · `tests/sim/data.test.mjs:735-870` cases of a fight · `tests/sim/data.test.mjs:1070-1320` cases of a fight · `tests/sim/data.test.mjs:2235-2260` cases of a fight · `tests/sim/data.test.mjs:2725-2825` cases of a fight · `.runs/task-cycles/walka-z-zapowiedzia/task.md:36-62` To do, items 1 to 5 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:70-70` To do, item 12 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:79-83` To do, item 21 · Foundation entries, rows 7, 8, 14, 23 and 34
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** none
- **Checks:** seen failing first: the files of *Change*; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/data.test.mjs tests/sim/skills.test.mjs tests/sim/eating-time.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 9 · Slice 44 · Slice 37 · Slice 38 · Foundation entries, rows 7, 8, 14, 23 and 34

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 5 — Lis się nie broni, wilk uskakuje, niedźwiedź kontratakuje; lis jest najłatwiejszy, niedźwiedź najtrudniejszy. — see the line of the Foundation entries row that names this row
- Settlements to record, row 6 — Na Las — głębiej napada lis, a na Las — jar wilk. — see the line of the Foundation entries row that names this row
- Settlements to record, row 10 — „Przeciwnik szykuje obronę” obejmuje każdy rodzaj obrony i może być spełnione razem z rodzajem ciosu. — see the line of the Foundation entries row that names this row

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 7 — D-1240, a move is an ordinary or a strong blow and no guard; the numbers of the three creatures and the defence of each: the fox none, the wolf a dodge, the bear a counterattack; the fox is the easiest and the bear the hardest — D-1240
- Foundation entries, row 8 — D-1242, the third pick is „obronę”, true while the creature has the stamina to defend, and it can hold together with the kind of the blow; the announcement holds to the end of the round — D-1242
- Foundation entries, row 14 — D-143, the first attack of any creature brings „Wytrzymałość” too, to every character — D-143
- Foundation entries, row 23 — D-290, „Wytrzymałość” stands right after „Energia natury” in Ciało — D-290
- Foundation entries, row 34 — D-388, a fox attacks on Las — głębiej and its rungs and a wolf on Las — jar and its rungs — D-388

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:36-62`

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

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:70-70`

12. Dochodzi warunek „Wytrzymałość” z liczbą, taki jak „Energia natury”. Odkrywa go pierwsza napaść, na każdą postać. Poza walką i u postaci bez wytrzymałości nigdy nie jest spełniony. Trzeci wybór warunku „Przeciwnik szykuje” nazywa się „obronę” zamiast „osłonę” i jest spełniony, gdy zwierzę ma siły się obronić. W jednej rundzie mogą być spełnione dwa wybory: rodzaj ciosu i obrona.

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:79-83`

21. Lis jest pierwszym i najłatwiejszym napastnikiem, potem wilk i niedźwiedź:
    - na Las — głębiej I–IV napada lis zamiast wilka, z dzisiejszą częstością; cele i zdania tych map mówią o lisach, a ich liczba zostaje;
    - na Las — jar I–III napada wilk zamiast lisa i przychodzi częściej, żeby jar został trudniejszy od watahy, która go otwiera: 0,024 na minutę i 60 minut spokoju, potem 0,028 i 50, potem 0,032 i 45; cele i zdania tych map mówią o wilkach, a ich liczba zostaje;
    - częstość napaści, spokój i mróz na tych siedmiu mapach są punktem startu: strojenie poprawia je tak, żeby każda była trudniejsza od mapy, która ją otwiera (D-448); przed scaleniem przechodzą krótkie sprawdzenie zmienionych map z `AGENTS.md`;
    - pozostałe mapy zostają przy swoim zwierzęciu; łup zwierząt się nie zmienia, więc lis dalej nic nie zostawia.
