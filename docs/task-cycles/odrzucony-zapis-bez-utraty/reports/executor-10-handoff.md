# Handoff - executor of Slice 10 (`make-change`)

User's delegation: the person who started the cycle delegated intermediate choices to the orchestrator; no human answers questions in the cycle. Never label an answer as the human's approval.

- Worktree (work from its root): `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch `task/odrzucony-zapis-bez-utraty`. Slice base: `b76dcd0bae4af5bb5781454171009d40b384a5dc`. Your range runs from that base. Commit your work on this branch; commit paths explicitly (`git add <path>`), never `git add -A`; commit messages in English in the style of the repo log (`type: :emoji: text`); read `the author's git rules` before committing.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice", then `.the-way/task-cycle/change/slice.md` when its step comes; other files the method names only when the step that names them comes.
- Frozen task: `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md`; plan: `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md` (your section is copied below, word for word; read other parts of the plan only if the section sends you there). No spec.
- Trust boundary: YES for the change as a whole (the load of a saved game and the save route); irreversible operation: NO. The Foundation entries of rows 1 to 10 are already written (commit 872fcaaf); the agent's report on them, `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md`, lists the entries by identifier with their meaning: read it where your slice names a *Foundation entries* row. Find each entry by its heading in `foundations/decisions.md`, `foundations/invariants.md` and `foundations/glossary.md` (e.g. `rg -n '^## D-213' foundations/decisions.md`): the line ranges in the *Read* of the section are at the plan's base and have moved. The new invariant is `over-limit-game-state` (row 3), its test is written by Slice 10.
- Walk (WAY-406): no slice of this change shows the player anything new that the running game reaches in normal play; do not run the game in a browser. The full gate (`npm test` without a file) is NOT yours and is held back (it waits for a start signal); run only the focused checks your section's *Checks* names. The state of the foundation check: until the later slices make them pass, `python -B .the-way/elements/common/foundation_check.py` reports quotes of D-399 (`tests/account-storage.test.mjs`, `tests/http.test.mjs`) and D-386 (`tests/sim/team.test.mjs`) and, until Slice 10, the missing citation of `over-limit-game-state`; those errors are expected and are owned by Slices 14, 15, 7 and 10; any other error is yours to fix when your slice caused it.
- Your directory for working copies: `.runs/executor-10/`. Working copies rule, word for word: An agent of the cycle that makes a working copy to check something - a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test - makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. Before the agent returns, each time it returns, it removes its copy and states in the report where each copy stood and that it was removed.
- `cycle.md` and the other files of the record directory (other handoffs and reports) are not yours to read unless named here.
- Report path (the report file is the input of the cycle's scripts; `task-cycle/remarks_check.py` reads it): `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-10-report.md`. First line: your status. Include each check with command and exit code, the own-work check, **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (`none` is an answer). Return status, commits, one-line check result, report path.
- Write the report to the path under the worktree named above, never under the main checkout; use only paths inside the worktree.
- Since the plan was written: Slice 5's fixes restored eight refusals of fields of one document that read no game data (a rank only in a tree the Understanding holds, a damage-less "Załóż", the broken-weapon mark only on a strike, the place of a turn without a creature action, a move's step of one tile, the deposit within the bring plan, an earning loop only on a map its character completed, a report line with no minute only as an open-game stop) and kept D-403 and the check of the count of pieces against the places they stand in. The cases that guard those STAY. Only a case that fails because it expects the refusal of a state that today's rules or data would not make (a check against the data) is removed or keeps its loading half; a case that fails for another reason is a fault you name in your report. A program's condition number and place are read by type and name at the load (D-376, as amended). Slice 5's reports (`reports/executor-5-report.md`, `-fix-report.md`, `-fix2-report.md`, `-fix3-report.md`, `-fix4-report.md`) say which refusals the load keeps and drops; read them where your section names the load's refusals. Slice 6 (report `reports/executor-6-report.md`) already removed 57 cases from `tests/sim/saved-game.test.mjs`.
- The new invariant is `over-limit-game-state` (written by the foundation step; test file `tests/sim/over-limit.test.mjs` is yours, with its `invariant: over-limit-game-state` line). The invariant `nature-energy-range` was amended in Slice 5's fix (energy above the cap may be loaded). Program checks now live in `src/browser/sim/program-check.ts`.
## Your slice (copied word for word from plan.md)

### Slice 10 — the simulation tolerates a state above its limits: the test and the chest, the backpack and the trip

- **Goal:** Foundation entries, row 3 gets its test, `tests/sim/over-limit.test.mjs` (Choice 6),
  written first, marked `invariant:` with the identifier the foundation step gave that entry, and
  added to `stryker.config.json`: a saved document whose every counter and every number bounded by
  the data stands above its limit loads and, through several steps of play — map runs going on and
  ending, an earning loop, a completion depositing, a death settled, a gathering, a purchase of a
  rank — throws nothing and computes no `NaN` and no negative number. Its table of limits is the list
  of checks Slice 5 took out of the load: the chest's capacity and the length of the list of its
  pieces, the backpack's height (D-64), the uses of the resurrection spent (team and settlement of a
  death), a rank above the number of prices of its branch, points spent above the thresholds of
  practice, a rank above the level of its tier, a count of blows at or above its weapon's limit,
  nature energy above its cap (map run and result of a fight) and an Otulina above what the data
  give. A state above a limit reads as full or exhausted, as `chestFull` in `src/browser/sim/gear.ts`
  reads a full chest today (D-386 as Foundation entries, row 2 writes it). This slice hardens the
  chest, the backpack and the trip — `src/browser/sim/gear.ts`, `src/browser/sim/trip.ts`
  (`BALANCE.chestCapacity - pieceCount(chest.pieces)` in `Math.min` gives a negative number),
  `src/browser/sim/gathering.ts`, `src/browser/sim/loot.ts` and `src/browser/sim/character.ts` where
  `backpackCap` is read — and leaves the cases of the test for the resurrection, the ranks and
  points, the blows and nature energy failing, which Slice 11 makes pass. A place that already
  compares with `>=` and bears a state above the limit stays as it is.
- **Change:** `tests/sim/over-limit.test.mjs` · `stryker.config.json` · `src/browser/sim/gear.ts` ·
  `src/browser/sim/trip.ts` · `src/browser/sim/gathering.ts` · `src/browser/sim/loot.ts` ·
  `src/browser/sim/character.ts`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:31-32` To do ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:82-82` Context ·
  Foundation entries, rows 2 and 3 · `foundations/decisions.md:7092-7120` D-64 ·
  `foundations/decisions.md:9973-9991` D-189 · `foundations/invariants.md:978-1007` trip-transfer,
  trip-run-end and trip-plan-progress · `foundations/invariants.md:618-627` mutation-test-selection
  · `tests/sim/understanding-fixture.mjs` · `tests/sim/program-fixture.mjs`
- **Model:** strongest — what full and exhausted mean at each place, and a test over every limit.
- **Risk:** none
- **Checks:** `npm test -- tests/sim/over-limit.test.mjs` (written first; its cases of the chest, the
  backpack and the trip pass); `npm test -- tests/sim/trip.test.mjs`;
  `npm test -- tests/quality/test_mutation_test_selection.py`;
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5 · Foundation entries, rows 2 and 3

Rows of the task's *Settlements to record* that the section above names:
- row 2 — Limitów balansu pilnuje symulacja w chwili ruchu; stan ponad limitem z danych znaczy pełne albo wyczerpane, a zużyte użycia wskrzeszenia ponad liczbę z danych dają zero pozostałych, nie odmowę.
- row 3 — Symulacja na stanie gry, w którym każdy licznik i każda liczba ograniczona danymi stoi ponad limitem, przez kolejne kroki gry nie rzuca wyjątku i nie liczy `NaN` ani liczby ujemnej.
