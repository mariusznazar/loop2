# Handoff: executor-25 (Slice 25)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-25-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-25/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The foundation entries of the task are written (commits `852e6852b` and, for the reactions, `35f5c3f51`: D-1260 to D-1264 among them; report `.runs/task-cycles/walka-z-zapowiedzia/reports/foundation-2-report.md` gives each entry by its row of the plan's table). task.md holds two descriptions; its head says which binds.
- Where your section names the walk, walk it as `.the-way/task-cycle/change/walkthrough.md` gives; the limits on tests below do not hold back the walk.

## Current ranges of the foundation entries your Read names (they hold over the ranges in the section)

- none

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

### Slice 25 — a whole fight on the scene is checked and walked

- **Goal:** The tests of the scene around a fight, its host, its clothes, its timeline and its end, hold the turns of Slices 17 to 24. The walk takes what Slices 36, 17, 22, 23 and 24 left to it: fights with the wolf, the bear and the fox, by a mage and by a craftsman, by day and at night, in both layouts, at the paces 1× and 16×, with reduced motion; a dodge and a failed dodge of each side, a counterattack, a dodge without strength, a kick with „Podcięcie”, a spell and a burning together, the pause of the first attack, a change of the program in the fight, where the same round keeps its draw, and the two signs beside the stars. It compares the clock of the header and the bars of Slice 42 with the turns. A reload in the middle of a fight is left to Slice 18, since a saved fight of the new form loads only from there on. A fault of the drawing or of the time found there is reported to the orchestrator with its slice. The walk looks at a centred pair of signs, which passes the nose of the creature by 5 px on the wolf and the bear and 6 px on the fox (found by Slice 41). `main` with PR 317 is merged: read the line of this slice in the sections „What of PR 317 Slices 18 to 21 must cover” and „Other unmade slices made out of date” of `.runs/task-cycles/walka-z-zapowiedzia/reports/merge-5-report.md`; where this section states version 46 for the new record, 47 holds, and 46 is an older version.
- **Change:** `tests/view/scene-host-fight.test.mjs` · `tests/view/scene-fight-clothes.test.mjs` · `tests/view/scene-timeline-fight.test.mjs` · `tests/view/scene-timeline-view.test.mjs` · `tests/view/scene-fight-end.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.claude/skills/loop2-play/SKILL.md:31-68` Start the game · `.claude/skills/loop2-play/SKILL.md:70-114` Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-464` Compose a game state · `.claude/skills/loop2-play/SKILL.md:481-644` Check the look of the scene · `.runs/task-cycles/walka-z-zapowiedzia/task.md:35-36` To do, item 1 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:71-75` To do, items 13 to 17 · Foundation entries, rows 6 and 9
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** none
- **Checks:** seen failing first: the files of *Change*; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/view/scene-host-fight.test.mjs tests/view/scene-fight-clothes.test.mjs tests/view/scene-timeline-fight.test.mjs tests/view/scene-timeline-view.test.mjs tests/view/scene-fight-end.test.mjs tests/view/scene-view.test.mjs tests/view/scene-host.test.mjs tests/view/fight-coverage.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop; one browser at a time, headless, with at least 6 GB free, for the walk of the Goal
- **Depends on:** Slice 24 · Slice 22 · Slice 42 · Foundation entries, rows 6 and 9

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Runda walki to zapowiedź i dwie tury; na turę jednej strony druga od razu reaguje, a reakcja nie zabiera jej tury. — see the line of the Foundation entries row that names this row
- Settlements to record, row 11 — Unik i kontratak mają na scenie osobne znaki obok znaku ciosu; następna obrona nie dostaje znaku z automatu. — see the line of the Foundation entries row that names this row

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — D-140, a round is an announcement and two turns, each with the other side's reaction, which takes no turn of its own; the sentences on lost turns and on burning stay, and a creature that loses its turn neither defends nor attacks; „Załóż” takes the character's turn — D-140
- Foundation entries, row 9 — D-1243, the sign of the blow and the sign of the defence stand side by side over the creature, one sign for a dodge and another for a counterattack, and a later defence gets no sign by itself; the condition keeps the shield and its description says it covers both — D-1243

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:35-36`


1. Runda walki ma zapowiedź i dwie tury. Zwierzę pokazuje cios swojej tury i to, czy ma siły się obronić. W turze postaci postać wykonuje jedną czynność, a zwierzę od razu na nią reaguje. W turze zwierzęcia zwierzę zadaje zapowiedziany cios, a postać od razu się broni. Reakcja nie zabiera nikomu jego własnej tury. Pokonany nie robi już nic.

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:71-75`

13. Nad zwierzęciem stoją obok siebie dwa znaki: cios i, gdy ma siły się obronić, znak jego obrony: osobny na unik i osobny na kontratak. Warunek „Przeciwnik szykuje obronę” jest jeden, ma ikonę tarczy, a jego opis mówi, że obejmuje oba znaki.
14. Zasób postaci stoi przy zdrowiu jako pasek: u maga dzisiejsza energia natury, widoczna jak dziś, a u pozostałych wytrzymałość, widoczna tylko w walce. Wytrzymałość zwierzęcia ma przy jego zdrowiu pasek w tej samej jednostce, z jego własnym maksimum. Zwierzę bez obrony paska nie ma.
15. Scena pokazuje każdą turę osobno razem z reakcją drugiej strony: wilk uskakuje w pozie, którą ma dziś jego krążenie, a niedźwiedź oddaje ruchem ciosu łapą. Przy nieudanym uniku postać skacze i obrywa, a wilk po prostu przyjmuje cios. Tura trwa 1 sekundę przy tempie 1×, a przy szybszym odpowiednio krócej.
16. Kronika przed walką podaje ciąg ciosów i jedno zdanie o obronie. W rundzie podaje zapowiedź, czynność postaci, reakcję zwierzęcia, cios zwierzęcia i obronę postaci. Odróżnia „Unik się nie udał” od „Brak sił na unik”.
17. Oznaczenia reguł w minutach napaści pokazują jako wygrywające dwie reguły: tę, którą wybierze pierwsza tura postaci, i tę, którą wybierze jej obrona po tej turze. Wiersz „Potem” nazywa regułę z tury postaci.
