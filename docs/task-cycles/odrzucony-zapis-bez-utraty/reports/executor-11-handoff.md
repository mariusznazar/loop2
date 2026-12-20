# Handoff - executor of Slice 11 (`make-change`)

User's delegation: the person who started the cycle delegated intermediate choices to the orchestrator; no human answers questions in the cycle. Never label an answer as the human's approval.

- Worktree (work from its root): `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch `task/odrzucony-zapis-bez-utraty`. Slice base: `34090e7caa9908b53e1dcb53a523ca566d91e2bf`. Your range runs from that base. Commit your work on this branch; commit paths explicitly (`git add <path>`), never `git add -A`; commit messages in English in the style of the repo log (`type: :emoji: text`); read `the author's git rules` before committing.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice", then `.the-way/task-cycle/change/slice.md` when its step comes; other files the method names only when the step that names them comes.
- Frozen task: `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md`; plan: `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md` (your section is copied below, word for word; read other parts of the plan only if the section sends you there). No spec.
- Trust boundary: YES for the change as a whole (the load of a saved game and the save route); irreversible operation: NO. The Foundation entries of rows 1 to 10 are already written (commit 872fcaaf); the agent's report on them, `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md`, lists the entries by identifier with their meaning: read it where your slice names a *Foundation entries* row. Find each entry by its heading in `foundations/decisions.md`, `foundations/invariants.md` and `foundations/glossary.md` (e.g. `rg -n '^## D-213' foundations/decisions.md`): the line ranges in the *Read* of the section are at the plan's base and have moved. The new invariant is `over-limit-game-state` (row 3), its test is written by Slice 10.
- Walk (WAY-406): no slice of this change shows the player anything new that the running game reaches in normal play; do not run the game in a browser. The full gate (`npm test` without a file) is NOT yours and is held back (it waits for a start signal); run only the focused checks your section's *Checks* names. The state of the foundation check: until the later slices make them pass, `python -B .the-way/elements/common/foundation_check.py` reports quotes of D-399 (`tests/account-storage.test.mjs`, `tests/http.test.mjs`) and D-386 (`tests/sim/team.test.mjs`) and, until Slice 10, the missing citation of `over-limit-game-state`; those errors are expected and are owned by Slices 14, 15, 7 and 10; any other error is yours to fix when your slice caused it.
- Your directory for working copies: `.runs/executor-11/`. Working copies rule, word for word: An agent of the cycle that makes a working copy to check something - a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test - makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. Before the agent returns, each time it returns, it removes its copy and states in the report where each copy stood and that it was removed.
- `cycle.md` and the other files of the record directory (other handoffs and reports) are not yours to read unless named here.
- Report path (the report file is the input of the cycle's scripts; `task-cycle/remarks_check.py` reads it): `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-11-report.md`. First line: your status. Include each check with command and exit code, the own-work check, **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (`none` is an answer). Return status, commits, one-line check result, report path.
- Write the report to the path under the worktree named above, never under the main checkout; use only paths inside the worktree.
- Since the plan was written: Slice 5's fixes restored eight refusals of fields of one document that read no game data (a rank only in a tree the Understanding holds, a damage-less "Załóż", the broken-weapon mark only on a strike, the place of a turn without a creature action, a move's step of one tile, the deposit within the bring plan, an earning loop only on a map its character completed, a report line with no minute only as an open-game stop) and kept D-403 and the check of the count of pieces against the places they stand in. The cases that guard those STAY. Only a case that fails because it expects the refusal of a state that today's rules or data would not make (a check against the data) is removed or keeps its loading half; a case that fails for another reason is a fault you name in your report. A program's condition number and place are read by type and name at the load (D-376, as amended). Slice 5's reports (`reports/executor-5-report.md`, `-fix-report.md`, `-fix2-report.md`, `-fix3-report.md`, `-fix4-report.md`) say which refusals the load keeps and drops; read them where your section names the load's refusals. Slice 6 (report `reports/executor-6-report.md`) already removed 57 cases from `tests/sim/saved-game.test.mjs`.
- Slice 10 (report `reports/executor-10-report.md`, commit 34090e7c) found that the cases of the blows and of nature energy already pass in `tests/sim/over-limit.test.mjs` (a stick that lost 1000 blows breaks at its first strike; energy 150 drops to the cap at the first well-fed minute) and that a negative count of blows left or of resurrection uses left exists only in the view (`src/browser/view/gear-lines.ts:22`, `src/browser/view/end-window-lines.ts:118`: Slices 12 and 13). Your work in the simulation: the three failing cases of the test (the uses of the resurrection, the ranks and points, every limit at once); where a part of your section is already true, say so in the report and change nothing there. Program checks live in `src/browser/sim/program-check.ts`.
## Your slice (copied word for word from plan.md)

### Slice 11 — the simulation tolerates a state above its limits: the resurrection, the ranks, the blows and nature energy

- **Goal:** `tests/sim/over-limit.test.mjs`, which Slice 10 wrote and left failing in its cases of the
  resurrection, the ranks and points, the blows and nature energy, passes. A state above a limit of
  the data reads as full or exhausted (D-386 as Foundation entries, row 2 writes it): uses of the
  resurrection spent above the data's number give none left (`src/browser/sim/game.ts`), a rank at
  or above the number of prices of its branch has no price and buys no further rank
  (`src/browser/sim/skills.ts`, `costs[rank]`), points spent above what practice gave leave none to
  spend, a count of blows at or above its weapon's limit gives no negative blows left
  (`src/browser/sim/wear.ts`), and nature energy above its cap stays a number within what the
  simulation computes from it (`src/browser/sim/body.ts`). `game.ts` holds 787 lines of code by the
  rule of size at the plan's base; its change keeps it at most 800, and where it would not, the
  agent stops and reports (Choice 11).
- **Change:** `src/browser/sim/game.ts` · `src/browser/sim/skills.ts` · `src/browser/sim/wear.ts` ·
  `src/browser/sim/body.ts` · `tests/sim/over-limit.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:31-32` To do ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:82-82` Context ·
  Foundation entries, rows 2 and 3 · `foundations/decisions.md:6932-6953` D-219 ·
  `foundations/decisions.md:7520-7588` D-145 · `foundations/decisions.md:8371-8386` D-494 ·
  `foundations/decisions.md:7805-7854` D-177 · `foundations/invariants.md:958-967`
  nature-energy-range · `foundations/invariants.md:1068-1077` resurrection-renewal ·
  `foundations/invariants.md:1438-1447` function-and-file-size
- **Model:** same — four rules of the simulation made to bear a state above their limits.
- **Risk:** none
- **Checks:** `npm test -- tests/sim/over-limit.test.mjs`; `npm test -- tests/sim/death.test.mjs`;
  `npm test -- tests/sim/weapon-wear.test.mjs`; `npm test -- tests/sim/body.test.mjs`;
  `npm test -- tests/quality/test_function_and_file_size.py`;
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 10

Rows of the task's *Settlements to record* that the section above names:
- row 2 — Limitów balansu pilnuje symulacja w chwili ruchu; stan ponad limitem z danych znaczy pełne albo wyczerpane, a zużyte użycia wskrzeszenia ponad liczbę z danych dają zero pozostałych, nie odmowę.
- row 3 — Symulacja na stanie gry, w którym każdy licznik i każda liczba ograniczona danymi stoi ponad limitem, przez kolejne kroki gry nie rzuca wyjątku i nie liczy `NaN` ani liczby ujemnej.
