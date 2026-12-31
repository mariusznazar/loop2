# Handoff: executor-12 (Slice 12)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-12-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-12/`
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

### Slice 12 — the tests of the encounter around the fight hold the new rules

- **Goal:** The tests of the gear of the turns, of what a map silences, of „Ucisk”, of the judging, of the tiers of the branches and of the other parts of a map run that pass through a fight say the rules of Slices 36 and 44 and the numbers of Slice 9. No code of the product changes; a test that fails for another reason is reported to the orchestrator.
- **Change:** `tests/sim/encounter-gear.test.mjs` · `tests/sim/suppression-effects.test.mjs` · `tests/sim/pressure.test.mjs` · `tests/sim/held-items.test.mjs` · `tests/sim/judging.test.mjs` · `tests/sim/tiers.test.mjs` · `tests/sim/spells-data.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `src/browser/sim/combat.ts` · `tests/sim/attack-fixture.mjs` · `.runs/task-cycles/walka-z-zapowiedzia/task.md:36-55` To do, items 1 to 4 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:67-71` To do, items 9 to 12 · Foundation entries, rows 6, 10 and 27
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** none
- **Checks:** seen failing first: the files of *Change*; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/encounter-gear.test.mjs tests/sim/suppression-effects.test.mjs tests/sim/pressure.test.mjs tests/sim/held-items.test.mjs tests/sim/judging.test.mjs tests/sim/tiers.test.mjs tests/sim/spells-data.test.mjs tests/sim/suppression.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 9 · Slice 44 · Foundation entries, rows 6, 10 and 27

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Runda walki to zapowiedź i dwie tury; na turę jednej strony druga od razu reaguje, a reakcja nie zabiera jej tury. — see the line of the Foundation entries row that names this row
- Settlements to record, row 7 — „Kopnij” samo nie przewraca; robi to „Podcięcie”, a zużywanie sił zwierzęcia zostaje przy kopnięciu. — see the line of the Foundation entries row that names this row

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — D-140, a round is an announcement and two turns, each with the other side's reaction, which takes no turn of its own; the sentences on lost turns and on burning stay, and a creature that loses its turn neither defends nor attacks; „Załóż” takes the character's turn — D-140
- Foundation entries, row 10 — D-144, „Odskocz” is a reaction in the creature's turn with a chance of 70 % that makes any blow miss whole and is paid also when it fails; „Kontra” wounds at each successful dodge; „Iskra” deals 12; „Kopnij” 3 — D-144
- Foundation entries, row 27 — D-498, „Kopnij” alone throws nothing over; with „Podcięcie” a creature that was preparing a defence and was hit by „Kopnij” lies through the next round and still deals this round's blow; „Kontra” wounds at each successful dodge; the prices stay — D-498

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

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:67-71`

9. Kontratak jest ciosem zwierzęcia: zmniejsza go tarcza, napierśnik i czekający „płomyk”, zużywa je i liczy się do Otuliny z „Drugą skórą”. Postać nie odskakuje przed kontratakiem. Zwierzę pokonane ciosem nie oddaje.
10. Zwierzę, które traci turę, nie broni się i nie atakuje.
11. Program zostaje jedną listą reguł. W turze postaci gra bierze pierwszą wykonalną regułę z czynnością inną niż „Odskocz”, a w turze zwierzęcia pierwszą wykonalną regułę z „Odskocz”. Warunki w turze zwierzęcia czytają stan po turze postaci, a zapowiedź obowiązuje do końca rundy. Przy regule walki stoi podpis „Twoja tura” albo „tura zwierzęcia”.
12. Dochodzi warunek „Wytrzymałość” z liczbą, taki jak „Energia natury”. Odkrywa go pierwsza napaść, na każdą postać. Poza walką i u postaci bez wytrzymałości nigdy nie jest spełniony. Trzeci wybór warunku „Przeciwnik szykuje” nazywa się „obronę” zamiast „osłonę” i jest spełniony, gdy zwierzę ma siły się obronić. W jednej rundzie mogą być spełnione dwa wybory: rodzaj ciosu i obrona.
13. Nad zwierzęciem stoją obok siebie dwa znaki: cios i, gdy ma siły się obronić, znak jego obrony: osobny na unik i osobny na kontratak. Warunek „Przeciwnik szykuje obronę” jest jeden, ma ikonę tarczy, a jego opis mówi, że obejmuje oba znaki.
