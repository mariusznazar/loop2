# Handoff - executor of Slice 5 (`make-change`)

User's delegation: the person who started the cycle delegated intermediate choices to the orchestrator; no human answers questions in the cycle. Never label an answer as the human's approval.

- Worktree (work from its root): `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch `task/odrzucony-zapis-bez-utraty`. Slice base: `fc048385a93a0503d39c96f3aaacd04b502bbbd8`. Your range runs from that base. Commit your work on this branch; commit paths explicitly (`git add <path>`), never `git add -A`; commit messages in English in the style of the repo log (`type: :emoji: text`); read `the author's git rules` before committing.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice", then `.the-way/task-cycle/change/slice.md` when its step comes; other files the method names only when the step that names them comes.
- Frozen task: `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md`; plan: `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md` (your section is copied below, word for word; read other parts of the plan only if the section sends you there). No spec.
- Trust boundary: YES for the change as a whole (the load of a saved game and the save route); irreversible operation: NO. The Foundation entries of rows 1 to 10 are already written (commit 872fcaaf); the agent's report on them, `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md`, lists the entries by identifier with their meaning: read it where your slice names a *Foundation entries* row. Find each entry by its heading in `foundations/decisions.md`, `foundations/invariants.md` and `foundations/glossary.md` (e.g. `rg -n '^## D-213' foundations/decisions.md`): the line ranges in the *Read* of the section are at the plan's base and have moved. The new invariant is `over-limit-game-state` (row 3), its test is written by Slice 10.
- Walk (WAY-406): no slice of this change shows the player anything new that the running game reaches in normal play; do not run the game in a browser. The full gate (`npm test` without a file) is NOT yours and is held back (it waits for a start signal); run only the focused checks your section's *Checks* names. The state of the foundation check: until the later slices make them pass, `python -B .the-way/elements/common/foundation_check.py` reports quotes of D-399 (`tests/account-storage.test.mjs`, `tests/http.test.mjs`) and D-386 (`tests/sim/team.test.mjs`) and, until Slice 10, the missing citation of `over-limit-game-state`; those errors are expected and are owned by Slices 14, 15, 7 and 10; any other error is yours to fix when your slice caused it.
- Your directory for working copies: `.runs/executor-5/`. Working copies rule, word for word: An agent of the cycle that makes a working copy to check something - a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test - makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. Before the agent returns, each time it returns, it removes its copy and states in the report where each copy stood and that it was removed.
- `cycle.md` and the other files of the record directory (other handoffs and reports) are not yours to read unless named here.
- Report path (the report file is the input of the cycle's scripts; `task-cycle/remarks_check.py` reads it): `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-5-report.md`. First line: your status. Include each check with command and exit code, the own-work check, **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (`none` is an answer). Return status, commits, one-line check result, report path.
- Write the report to the path under the worktree named above, never under the main checkout. Use only paths inside the worktree.
## Your slice (copied word for word from plan.md)

### Slice 5 — the load checks the build of the document alone

- **Goal:** `src/browser/sim/saved-game.ts` refuses only what Foundation entries, row 1 (D-213)
  gives: keys (each present, none foreign, own alone), types and ranges of numbers, identifiers of
  the data, references the simulation follows, no holes in lists, counts of pieces equal to the
  pieces in the places they stand in, and the agreement of fields of the same document that reads no
  game data (the minute of a run written twice, the minutes of the actions summing to the minute of
  the run, the longest streak, the completed runs of a loop below its number); and the one exception,
  the Understanding without „Zawsze” and „Eksploruj” (D-403, unchanged). Every check against the
  balance and the rules of today goes — the chest's capacity (also the length of the list of its
  pieces), the backpack's height, the uses of the resurrection in the team and in the settlement of
  a death, the number of prices of a branch, the points to spend against the thresholds of practice,
  a rank against the level of its tier (D-494), the predispositions of the archetype, the limit of
  blows of a weapon, the cap of nature energy, the minutes and blows of an Otulina against the data
  and the skills, „Kontra” for the damage of „Odskocz”, „Rozbłysk” for the mage first, „Zawierucha”
  for a lost turn, a branch for a turn of a spell of combat, and all that a map's suppressed skills
  would refuse — and the load trims and repairs nothing. A check that keeps the simulation from
  following a missing reference stays (the tiles as many as the map's layout, a pace of the closed
  list). Where a check is uncertain, the agent weighs it against D-213 as Foundation entries, row 1
  writes it and names it in its report. A new test file `tests/sim/saved-game-admitted.test.mjs`
  (Choice 6), written first and seen failing, holds that a well-formed document beyond today's
  rules and data loads as it stands — at least one case for each kind of check that went — and is
  added to `stryker.config.json`. `guidelines/coding-saved-game.md` says the same through
  `the-way-maintain-coding-guidelines` (its file `.the-way/product-guidelines/coding/SKILL.md`): its
  rules "Odmowa zamiast wyjątku" and "Wersja podnoszona razem z kształtem" stop listing the checks of
  the state against the data, name the agreement of fields of one document as part of its build,
  and say that the previous versions are held by a small document of each (Slice 3); its examples
  stop naming checks that went. The agent measures with the rule of size how many lines of code
  `saved-game.ts` holds and gives the number in its report (Slice 9 reads it). This slice leaves
  failing `tests/sim/saved-game.test.mjs` (Slice 6 makes it pass),
  `tests/sim/saved-game-tiers.test.mjs`, `tests/sim/saved-game-suppression.test.mjs`,
  `tests/sim/saved-game-spells-cast.test.mjs` and `tests/sim/team.test.mjs` (Slice 7), and
  `tests/sim/saved-game-spells.test.mjs`, `tests/sim/saved-game-pieces.test.mjs` and
  `tests/sim/weapon-wear.test.mjs` (Slice 8); any other test that fails names a refusal that went,
  and the agent names it in its report.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game-admitted.test.mjs` ·
  `stryker.config.json` · `guidelines/coding-saved-game.md`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` ·
  `.the-way/product-guidelines/coding/SKILL.md` · `.the-way/product-guidelines/coding/template.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:30-30` To do ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:42-47` Questions to settle ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:60-64` Questions to settle ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:70-74` Questions to settle ·
  Foundation entries, rows 1, 2 and 9 · `foundations/decisions.md:4342-4382` D-403 ·
  `foundations/decisions.md:3895-3948` D-206 · `foundations/decisions.md:7318-7372` D-140 ·
  `foundations/decisions.md:8543-8585` D-120 · `foundations/invariants.md:1048-1057` save-version ·
  `tests/sim/saved-game-tiers.test.mjs` a small example of a document built for the load
- **Model:** strongest — each of about 110 refusals is judged against the new D-213.
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/saved-game-admitted.test.mjs` (written first);
  `npm test -- tests/sim/previous-programs.test.mjs`;
  `npm test -- tests/sim/document-checks.test.mjs`;
  `npm test -- tests/quality/test_mutation_test_selection.py`;
  `python -B .the-way/elements/common/foundation_check.py`;
  `git ls-files -z -- ':!.the-way' | xargs -0 rg -U "Wczytanie\s+sprawdza\s+też\s+wobec\s+danych"`
  prints nothing
- **Depends on:** Slice 2 · Slice 4 · Foundation entries, rows 1, 2 and 9

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Wczytanie odmawia tylko dokumentowi źle zbudowanemu — klucze, typy i zakresy liczb, identyfikatory z danych, odwołania, za którymi idzie symulacja, luki w listach, liczba egzemplarzy wobec miejsc — a stan dobrze zbudowany, choć niemożliwy według dzisiejszych reguł i danych, wczytuje bez przycinania i naprawy.
- row 2 — Limitów balansu pilnuje symulacja w chwili ruchu; stan ponad limitem z danych znaczy pełne albo wyczerpane, a zużyte użycia wskrzeszenia ponad liczbę z danych dają zero pozostałych, nie odmowę.
- row 7 — Wczytanie odmawia stanu, w którym gra nie może iść dalej — dziś tylko Zrozumienie bez „Zawsze” i „Eksploruj” (D-403) — jako jedynego wyjątku od zasady wiersza 1; kolejny taki wyjątek wymaga zmiany D-213, nie osądu autora cyklu.
- row 9 — Zgodność pól tego samego dokumentu między sobą, która nie czyta danych gry, należy do budowy dokumentu i zostaje we wczytaniu; D-213 i wytyczne zapisu nazywają ją tak wprost.
