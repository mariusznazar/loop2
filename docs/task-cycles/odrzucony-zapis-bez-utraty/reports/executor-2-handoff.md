# Handoff - executor of Slice 2 (`make-change`)

User's delegation: the person who started the cycle delegated intermediate choices to the orchestrator; no human answers questions in the cycle. Never label an answer as the human's approval.

- Worktree (work from its root): `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch `task/odrzucony-zapis-bez-utraty`. Slice base: `9428641d6de095259105134d490152efd9a9ae52`. Your range runs from that base. Commit your work on this branch; commit paths explicitly (`git add <path>`), never `git add -A`; commit messages in English in the style of the repo log (`type: :emoji: text`); read `the author's git rules` before committing.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice", then `.the-way/task-cycle/change/slice.md` when its step comes; other files the method names only when the step that names them comes.
- Frozen task: `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md`; plan: `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md` (your section is copied below, word for word; read other parts of the plan only if the section sends you there). No spec.
- Trust boundary: YES for the change as a whole (the load of a saved game and the save route); irreversible operation: NO. The Foundation entries of rows 1 to 10 are already written (commit 872fcaaf); the agent's report on them, `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md`, lists the entries by identifier with their meaning: read it where your slice names a *Foundation entries* row. Find each entry by its heading in `foundations/decisions.md`, `foundations/invariants.md` and `foundations/glossary.md` (e.g. `rg -n '^## D-213' foundations/decisions.md`): the line ranges in the *Read* of the section are at the plan's base and have moved. The new invariant is `over-limit-game-state` (row 3), its test is written by Slice 10.
- Walk (WAY-406): no slice of this change shows the player anything new that the running game reaches in normal play; do not run the game in a browser. The full gate (`npm test` without a file) is NOT yours and is held back (it waits for a start signal); run only the focused checks your section's *Checks* names. The state of the foundation check: until the later slices make them pass, `python -B .the-way/elements/common/foundation_check.py` reports quotes of D-399 (`tests/account-storage.test.mjs`, `tests/http.test.mjs`) and D-386 (`tests/sim/team.test.mjs`) and, until Slice 10, the missing citation of `over-limit-game-state`; those errors are expected and are owned by Slices 14, 15, 7 and 10; any other error is yours to fix when your slice caused it.
- Your directory for working copies: `.runs/executor-2/`. Working copies rule, word for word: An agent of the cycle that makes a working copy to check something - a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test - makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. Before the agent returns, each time it returns, it removes its copy and states in the report where each copy stood and that it was removed.
- `cycle.md` and the other files of the record directory (other handoffs and reports) are not yours to read unless named here.
- Report path (the report file is the input of the cycle's scripts; `task-cycle/remarks_check.py` reads it): `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-2-report.md`. First line: your status. Include each check with command and exit code, the own-work check, **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (`none` is an answer). Return status, commits, one-line check result, report path.

## Your slice (copied word for word from plan.md)

### Slice 2 — one set of checking functions

- **Goal:** Choice 4 holds, word for word: "The shared functions stand in the new file
  `src/browser/sim/document-checks.ts` and return a value or a mark of failure — a type guard or
  `undefined` — and never throw; each caller keeps its own answer to a failure: `saved-game.ts`
  refuses through its thin forms `plainObject`, `own`, `fields`, `list` and `tripList` built on
  them, `previous-programs.ts` skips the item, `account-api.ts` answers `null`; the own keys are read
  with `Reflect.ownKeys`, so an inherited key never counts and an own `__proto__` does." In this
  slice `src/browser/sim/saved-game.ts` and `src/browser/sim/previous-programs.ts` read through the
  shared functions and keep the copies no more (`isPlainObject`, `ownData`, `hasExactKeys`,
  `listWithoutHoles` of the reader go); `account-api.ts` moves to them in Slice 16. Choice 5 holds,
  word for word: "`checkAction` is exported from `programs.ts` with no change of what it checks;
  `saved-game.ts` reads an action through it as `checkProgram(value, null)` reads one, and `matches`
  still compares the value with the action built, so a foreign key is refused." — the program of one
  rule built in `action` goes. The reader of previous programs stays a file of its own and still
  skips an item instead of throwing (D-401). No load and no reading changes what it admits. The new
  file enters the trust boundary of the part `simulation` in `foundations/part_map.md`, through
  `the-way-update-part-map` (its file `.the-way/elements/part-map/skill/SKILL.md`). Foundation
  entries, row 12 is written into `guidelines/coding.md` through `the-way-maintain-coding-guidelines`
  (its file `.the-way/product-guidelines/coding/SKILL.md`). The comments of `saved-game.ts` get the
  task's *To do* 6: the comment over `loadSavedGame` says again that the reasons of refusal are
  checked "in this order", and the comment over `earningLoop` says again that the map run of the
  loop "goes on", with D-241 beside the sentence it explains. The new test file
  `tests/sim/document-checks.test.mjs`, written first and seen failing, holds the shared functions:
  an inherited key not counted as present, an own `__proto__` counted, an accessor, a list with a
  hole or a key besides its indexes, and values of other prototypes; it is added to the list of
  `stryker.config.json`.
- **Change:** `src/browser/sim/document-checks.ts` · `src/browser/sim/saved-game.ts` ·
  `src/browser/sim/previous-programs.ts` · `src/browser/sim/programs.ts` ·
  `tests/sim/document-checks.test.mjs` · `stryker.config.json` · `foundations/part_map.md` ·
  `guidelines/coding.md`
- **Read:** `guidelines/testing.md` · `guidelines/coding-saved-game.md` ·
  `guidelines/coding-simulation-module.md` · `.the-way/product-guidelines/coding/SKILL.md` ·
  `.the-way/product-guidelines/coding/template.md` · `.the-way/elements/part-map/skill/SKILL.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:33-34` To do ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:123-123` Settlements to record ·
  `foundations/part_map.md:3-66` browser-view and simulation · Foundation entries, row 1 ·
  `foundations/decisions.md:4306-4324` D-401 · `foundations/decisions.md:729-778` D-351 ·
  `foundations/invariants.md:214-235` simulation-isolation and simulation-inputs ·
  `foundations/invariants.md:1048-1057` save-version ·
  `foundations/invariants.md:1388-1397` previous-save-programs-reader ·
  `foundations/invariants.md:618-627` mutation-test-selection
- **Model:** same — a shared reading for three files on two trust boundaries.
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`
  and the new `src/browser/sim/document-checks.ts`
- **Checks:** `npm test -- tests/sim/document-checks.test.mjs` (written first);
  `npm test -- tests/sim/saved-game.test.mjs`; `npm test -- tests/sim/previous-programs.test.mjs`;
  `npm test -- tests/invariants/test_simulation_inputs.py`;
  `npm test -- tests/invariants/test_simulation_isolation.py`;
  `npm test -- tests/quality/test_mutation_test_selection.py`;
  `python -B .the-way/elements/common/foundation_check.py`;
  `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n "in\s+this\s+order"` prints a line of
  `src/browser/sim/saved-game.ts` in the comment over `loadSavedGame`, and
  `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n "goes\s+on"` a line of it in the comment over
  `earningLoop`
- **Depends on:** Foundation entries, row 1

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Wczytanie odmawia tylko dokumentowi źle zbudowanemu — klucze, typy i zakresy liczb, identyfikatory z danych, odwołania, za którymi idzie symulacja, luki w listach, liczba egzemplarzy wobec miejsc — a stan dobrze zbudowany, choć niemożliwy według dzisiejszych reguł i danych, wczytuje bez przycinania i naprawy.
- row 6 — Kod, który czyta dokument spoza programu — zapis gry, poprzednie programy, odpowiedź serwera — sprawdza go wspólnymi funkcjami sprawdzającymi, a nie własną kopią.
- row 7 — Wczytanie odmawia stanu, w którym gra nie może iść dalej — dziś tylko Zrozumienie bez „Zawsze” i „Eksploruj” (D-403) — jako jedynego wyjątku od zasady wiersza 1; kolejny taki wyjątek wymaga zmiany D-213, nie osądu autora cyklu.
- row 9 — Zgodność pól tego samego dokumentu między sobą, która nie czyta danych gry, należy do budowy dokumentu i zostaje we wczytaniu; D-213 i wytyczne zapisu nazywają ją tak wprost.
