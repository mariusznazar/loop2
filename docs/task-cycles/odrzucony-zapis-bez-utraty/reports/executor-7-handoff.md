# Handoff - executor of Slice 7 (`make-change`)

User's delegation: the person who started the cycle delegated intermediate choices to the orchestrator; no human answers questions in the cycle. Never label an answer as the human's approval.

- Worktree (work from its root): `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch `task/odrzucony-zapis-bez-utraty`. Slice base: `6abb6523dcd1fdd96496cb89ccbc14c34493dc96`. Your range runs from that base. Commit your work on this branch; commit paths explicitly (`git add <path>`), never `git add -A`; commit messages in English in the style of the repo log (`type: :emoji: text`); read `the author's git rules` before committing.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice", then `.the-way/task-cycle/change/slice.md` when its step comes; other files the method names only when the step that names them comes.
- Frozen task: `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md`; plan: `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md` (your section is copied below, word for word; read other parts of the plan only if the section sends you there). No spec.
- Trust boundary: YES for the change as a whole (the load of a saved game and the save route); irreversible operation: NO. The Foundation entries of rows 1 to 10 are already written (commit 872fcaaf); the agent's report on them, `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md`, lists the entries by identifier with their meaning: read it where your slice names a *Foundation entries* row. Find each entry by its heading in `foundations/decisions.md`, `foundations/invariants.md` and `foundations/glossary.md` (e.g. `rg -n '^## D-213' foundations/decisions.md`): the line ranges in the *Read* of the section are at the plan's base and have moved. The new invariant is `over-limit-game-state` (row 3), its test is written by Slice 10.
- Walk (WAY-406): no slice of this change shows the player anything new that the running game reaches in normal play; do not run the game in a browser. The full gate (`npm test` without a file) is NOT yours and is held back (it waits for a start signal); run only the focused checks your section's *Checks* names. The state of the foundation check: until the later slices make them pass, `python -B .the-way/elements/common/foundation_check.py` reports quotes of D-399 (`tests/account-storage.test.mjs`, `tests/http.test.mjs`) and D-386 (`tests/sim/team.test.mjs`) and, until Slice 10, the missing citation of `over-limit-game-state`; those errors are expected and are owned by Slices 14, 15, 7 and 10; any other error is yours to fix when your slice caused it.
- Your directory for working copies: `.runs/executor-7/`. Working copies rule, word for word: An agent of the cycle that makes a working copy to check something - a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test - makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. Before the agent returns, each time it returns, it removes its copy and states in the report where each copy stood and that it was removed.
- `cycle.md` and the other files of the record directory (other handoffs and reports) are not yours to read unless named here.
- Report path (the report file is the input of the cycle's scripts; `task-cycle/remarks_check.py` reads it): `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-7-report.md`. First line: your status. Include each check with command and exit code, the own-work check, **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (`none` is an answer). Return status, commits, one-line check result, report path.
- Write the report to the path under the worktree named above, never under the main checkout; use only paths inside the worktree.
- Since the plan was written: Slice 5's fixes restored eight refusals of fields of one document that read no game data (a rank only in a tree the Understanding holds, a damage-less "Załóż", the broken-weapon mark only on a strike, the place of a turn without a creature action, a move's step of one tile, the deposit within the bring plan, an earning loop only on a map its character completed, a report line with no minute only as an open-game stop) and kept D-403 and the check of the count of pieces against the places they stand in. The cases that guard those STAY. Only a case that fails because it expects the refusal of a state that today's rules or data would not make (a check against the data) is removed or keeps its loading half; a case that fails for another reason is a fault you name in your report. A program's condition number and place are read by type and name at the load (D-376, as amended). Slice 5's reports (`reports/executor-5-report.md`, `-fix-report.md`, `-fix2-report.md`, `-fix3-report.md`, `-fix4-report.md`) say which refusals the load keeps and drops; read them where your section names the load's refusals. Slice 6 (report `reports/executor-6-report.md`) already removed 57 cases from `tests/sim/saved-game.test.mjs`.
## Your slice (copied word for word from plan.md)

### Slice 7 — the tests of tiers, suppression, spells cast and the team follow the new load

- **Goal:** `tests/sim/saved-game-tiers.test.mjs`, `tests/sim/saved-game-suppression.test.mjs`,
  `tests/sim/saved-game-spells-cast.test.mjs`, `tests/sim/team.test.mjs` and `tests/sim/pressure.test.mjs`
  (the case „a turn of „Ucisk” dealing 3”, line 672, which Slice 5's report found failing and no slice owned;
  added by the orchestrator after Slice 5), which Slice 5 left
  failing, pass. Slice 5 made the load admit a well-formed state beyond today's rules and data
  (D-213 as Foundation entries, row 1 writes it), the uses of the resurrection spent above the
  data's number included (D-386 as Foundation entries, row 2 writes it): a case that expects the
  refusal of such a state is removed, or keeps its loading half; a case that fails for another
  reason is a fault, which the agent names in its report. Each removal is weighed by "Changing an
  existing test" of `guidelines/testing.md`. A file left with no case is deleted and taken off the
  list of `stryker.config.json`. The two `decision:` lines of `tests/sim/team.test.mjs` quoting the
  sentence of D-386 on a lowered number of uses go with their cases or quote the sentence Foundation
  entries, row 2 writes.
- **Change:** `tests/sim/saved-game-tiers.test.mjs` · `tests/sim/saved-game-suppression.test.mjs` ·
  `tests/sim/saved-game-spells-cast.test.mjs` · `tests/sim/team.test.mjs` · `tests/sim/pressure.test.mjs` · `stryker.config.json`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:35-35` To do ·
  Foundation entries, rows 1, 2 and 9 · `foundations/decisions.md:8371-8386` D-494 ·
  `foundations/decisions.md:8543-8585` D-120
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/saved-game-tiers.test.mjs`;
  `npm test -- tests/sim/saved-game-suppression.test.mjs`;
  `npm test -- tests/sim/saved-game-spells-cast.test.mjs`; `npm test -- tests/sim/team.test.mjs`;
  `npm test -- tests/quality/test_mutation_test_selection.py`;
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Wczytanie odmawia tylko dokumentowi źle zbudowanemu — klucze, typy i zakresy liczb, identyfikatory z danych, odwołania, za którymi idzie symulacja, luki w listach, liczba egzemplarzy wobec miejsc — a stan dobrze zbudowany, choć niemożliwy według dzisiejszych reguł i danych, wczytuje bez przycinania i naprawy.
- row 2 — Limitów balansu pilnuje symulacja w chwili ruchu; stan ponad limitem z danych znaczy pełne albo wyczerpane, a zużyte użycia wskrzeszenia ponad liczbę z danych dają zero pozostałych, nie odmowę.
- row 7 — Wczytanie odmawia stanu, w którym gra nie może iść dalej — dziś tylko Zrozumienie bez „Zawsze” i „Eksploruj” (D-403) — jako jedynego wyjątku od zasady wiersza 1; kolejny taki wyjątek wymaga zmiany D-213, nie osądu autora cyklu.
- row 9 — Zgodność pól tego samego dokumentu między sobą, która nie czyta danych gry, należy do budowy dokumentu i zostaje we wczytaniu; D-213 i wytyczne zapisu nazywają ją tak wprost.
