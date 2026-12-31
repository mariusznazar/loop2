# Handoff: reviewer of Slice 3 (role `review-slice-3`)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`
- Method of the stage: `.the-way/task-cycle/review/SKILL.md`
- What you review: Slice 3 of the plan, the range `9129f8d9b..281707fc6`; you made none of it. Read-only: you change no file of the branch
- Answers of the cycle's two questions: the change touches a trust boundary (here `src/browser/sim/program-check.ts` and `src/browser/sim/carried-programs.ts`, which take in data from saved documents) — check crafted input there; the task holds an irreversible operation (the carrying of saved games, in later slices) that the change must only prepare, never perform
- The author's report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-3-report.md`
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what the section's Read names). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/review-slice-3-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/review-slice-3/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The full gate is not run; run only tests named by their file, under the limits below.

## Current ranges of the foundation entries your Read names (they hold over the ranges in the section)

- D-143: `foundations/decisions.md:7946-7972`
- D-151: `foundations/decisions.md:8124-8140`
- D-376: `foundations/decisions.md:10124-10154`
- content-identifiers: `foundations/invariants.md:237-247`
- program-rule-pick: `foundations/invariants.md:248-263`
- new-mechanic-entries: `foundations/invariants.md:1628-1637`

## Given by the requester

- New decisions take numbers from D-1240 to D-1259.
- A parallel session (variables in functions) takes saved-game version 45; this task takes 46. `src/browser/sim/types.ts` and `src/browser/sim/program-check.ts` may be shared with it: keep the changes there narrow.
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

### Slice 3 — the condition „Przeciwnik szykuje” exists in the simulation

- **Goal:** A program can hold the condition „Przeciwnik szykuje” with one of the three kinds of a move. Its identifier is `opponentPrepares`, its field `move` with the values `blow`, `strongBlow` and `guard`, and its target in the data is the new kind `move` of `ConditionTarget`. The words are „zwykły cios”, „mocny cios” and „osłonę”, in this order, and a new condition starts with „zwykły cios”. It has one direction, stands in the group „Inne” right after „Zdrowie przeciwnika”, opens the pick of the actions of combat as the other conditions of a fight do, and is revealed by the first attack of any creature. The kinds of a move with their words stand in `src/browser/sim/data/creatures.ts`, and each creature there gains beside its present fields its ordered `moves`, each with an identifier, a kind, a damage where it is a blow, its frame of `*-poses.png` and its words for the chronicle (the announcement, as „szykuje się do skoku”, and the carried-out move), with the start numbers of Foundation entries, row 1; nothing reads `moves` for the fight yet. The choice of a rule in a fight takes the announced kind as an optional value that is none today, so the condition holds in no turn until Slice 7; it is false outside a fight and with no announced move, in its one direction (D-376). Two conditions that name different kinds are no doubles and no contradiction for the marks of the rules. A camp program does not take it. The changes in `src/browser/sim/types.ts` and `src/browser/sim/program-check.ts` stay to the new member and its reading, since another session changes both files. The register of identifiers in `tests/sim/former-names.test.mjs` gains the new one. A new sort of target has to be handled in two places of the simulation, `src/browser/sim/new-condition.ts` and `src/browser/sim/carried-programs.ts`; the comment of `defaultItem` in `src/browser/sim/data/conditions.ts` says that the program editor takes the first item the character knows, though the function now stands in `new-condition.ts`, and takes its true wording. It leaves these tests failing, each until the slice that owns it: Slice 6 — `tests/sim/completed-understanding.test.mjs` · `tests/sim/program-closed-lists.test.mjs` · `tests/sim/carried-decisions.test.mjs` · `tests/sim/rule-pick-data.test.mjs` · `tests/sim/rule-conditions.test.mjs`; Slice 10 — `tests/sim/combat-discovery.test.mjs`; Slice 9 — `tests/sim/encounters.test.mjs` · `tests/sim/fox.test.mjs`; Slice 13 — `tests/sim/data.test.mjs`; Slice 30 — `tests/view/program-editor.test.mjs` · `tests/view/rule-pick-view.test.mjs` · `tests/view/rule-picks.test.mjs`; Slice 32 — `tests/view/knowledge-lines.test.mjs`. The editor shows the condition by its name alone until Slices 26 and 27, which take the walk of To do 11 and 13.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/new-condition.ts` · `src/browser/sim/data/conditions.ts` · `src/browser/sim/data/creatures.ts` · `src/browser/sim/program.ts` · `src/browser/sim/program-check.ts` · `src/browser/sim/rule-conditions.ts` · `src/browser/sim/carried-programs.ts` · `tests/sim/opponent-prepares.test.mjs` · `tests/sim/former-names.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `guidelines/coding-saved-game.md` · `src/browser/sim/types.ts:30-90` the conditions of a program · `src/browser/sim/camp-programs.ts` · `.runs/task-cycles/walka-z-zapowiedzia/task.md:29-35` To do, item 2 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:51-52` To do, items 11 to 12 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:59-75` question M1 · Foundation entries, row 1 · Foundation entries, row 3 · Foundation entries, row 7 · Foundation entries, row 11 · `foundations/decisions.md:10080-10109` D-376 · `foundations/decisions.md:7987-8009` D-143 · `foundations/decisions.md:8194-8209` D-151 · `foundations/invariants.md:248-262` program-rule-pick · `foundations/invariants.md:1628-1636` new-mechanic-entries · `foundations/invariants.md:237-246` content-identifiers
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads about 140 000 tokens and then has to make its change
- **Risk:** trust boundary — `src/browser/sim/program-check.ts` and `src/browser/sim/carried-programs.ts` of the part map
- **Checks:** written first, failing: `tests/sim/opponent-prepares.test.mjs`, a condition inside a function among its cases; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/opponent-prepares.test.mjs tests/sim/former-names.test.mjs tests/sim/program-rule-pick.test.mjs tests/sim/program-functions.test.mjs tests/sim/conditions.test.mjs tests/sim/condition-directions.test.mjs tests/sim/condition-contradictions.test.mjs tests/sim/content-identifiers.test.mjs tests/sim/carried-programs.test.mjs tests/view/condition-edits.test.mjs`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/invariants -p "test_new_mechanic_entries.py"`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 2 · Slice 1 · Foundation entries, row 1 · Foundation entries, row 3

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Zwierzę powtarza stały ciąg ruchów z danych, bez losowania; ruch jest zwykłym ciosem, mocnym ciosem albo osłoną. — see the entry of the plan table row that names this row
- Settlements to record, row 6 — Warunek pyta o rodzaj ruchu, nie o konkretny ruch ani zwierzę. — see the entry of the plan table row that names this row
- Settlements to record, row 7 — Warunek „Przeciwnik szykuje” odkrywa pierwsza napaść. — see the entry of the plan table row that names this row

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-1240, a creature repeats one fixed sequence of moves from the game's data, with no draw and no condition, from its first move in every fight; a move is an ordinary blow, a strong blow or a guard; the numbers of the three creatures — D-1240
- Foundation entries, row 3 — D-1242, the condition „Przeciwnik szykuje” asks for the kind of the announced move and not for a move or a creature; it is false outside a fight and in a lost turn — D-1242
- Foundation entries, row 7 — D-143, the first attack of any creature brings „Przeciwnik szykuje” too; „Kopnij w łapę” leaves the list — D-143
- Foundation entries, row 11 — D-151, conditions are the character's alone; the creature chooses nothing — D-151

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:29-35`

2. Zwierzę powtarza w kółko stały ciąg ruchów z danych gry, bez losowania i bez warunków, od pierwszego ruchu w każdej walce. Liczby startowe:

   | Zwierzę | Zdrowie | Ciąg ruchów |
   |---|---|---|
   | wilk | 36 | ugryzienie 6 (zwykły cios) → skok 16 (mocny cios) → krąży (osłona) |
   | niedźwiedź | 90 | cios łapą 9 (zwykły cios) → cios łapą 9 (zwykły cios) → przygniecenie 30 (mocny cios) |
   | lis | 48 | ukąszenie 9 (zwykły cios) → uskakuje (osłona) |

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:51-52`

11. Warunek „Przeciwnik szykuje” z wyborem „zwykły cios”, „mocny cios” albo „osłonę” jest w programie. Jest spełniony, gdy zwierzę zapowiedziało w tej turze ruch tego rodzaju. Poza walką i w turze, którą zwierzę traci, nie jest spełniony żaden z trzech. Nowy warunek zaczyna od „zwykły cios”, pierwszego na liście.
12. Warunek odkrywa pierwsza napaść dowolnego zwierzęcia, razem z „Uderz”, „Kopnij” i „Odskocz”.

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:59-75`

### Questions to settle

- Czy jeden dobry program ma wystarczać na wszystkie zwierzęta, czyli czy warunek pyta o rodzaj ruchu, czy o konkretny ruch? (M1, Mariusz)
  - Answer: Jeden dobry program wystarcza na wszystkie zwierzęta. Warunek „Przeciwnik szykuje…” pyta o rodzaj ruchu: zwykły cios, mocny cios albo osłona.
  - Not chosen:
    - warunek o konkretny ruch, np. „skok wilka” — na każde zwierzę osobne reguły, a lista rośnie z każdym nowym
    - jeden program wygrywa z każdym zwierzęciem, a dopasowany traci mniej — drugi nowy warunek „Przeciwnik to…” i wyjątek od „kopnij w osłonę”, a w wyliczeniu wyraźny zysk tylko u niedźwiedzia
  - Source: Mariusz, 2026-12-29, przekazane przez doradcę dnia: „ok, a”
- Jak długo trwa tura na ekranie i czy przyspiesza razem z tempem gry? (M2, Mariusz)
  - Answer: Tura trwa 1,5 sekundy przy najwolniejszym tempie, a przy szybszych odpowiednio krócej.
  - Not chosen:
    - 1,5 sekundy przy każdym tempie — każdą walkę widać w całości, ale szybkie przewijanie zwalnia przy każdym ataku
  - Source: Mariusz, 2026-12-29, przekazane przez doradcę dnia: „a”
- Po czym widać na scenie i w kronice, co zwierzę szykuje? (M3, Mariusz)
  - Answer: Poza zwierzęcia i mały znak nad głową, jeden na każdy rodzaj ruchu, ten sam przy warunku w programie, a w kronice zdanie o zapowiedzi.
  - Not chosen:
    - sama poza — na telefonie łatwo ją przeoczyć
