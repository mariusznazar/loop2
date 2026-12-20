# Handoff - executor of Slice 1 (`make-change`)

User's delegation: the person who started the cycle delegated intermediate choices to the orchestrator; no human answers questions in the cycle. Never label an answer as the human's approval.

- Worktree (work from its root): `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch `task/odrzucony-zapis-bez-utraty`. Slice base: `872fcaaf6b3314830d44be843c9c8fc7c0ba4001`. Your range runs from that base. Commit your work on this branch; commit paths explicitly (`git add <path>`), never `git add -A`; commit messages in English in the style of the repo log (`type: :emoji: text`); read `the author's git rules` before committing.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice", then `.the-way/task-cycle/change/slice.md` when its step comes; other files the method names only when the step that names them comes.
- Frozen task: `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md`; plan: `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md` (your section is copied below, word for word; read other parts of the plan only if the section sends you there). No spec.
- Trust boundary: YES for the change as a whole (the load of a saved game and the save route); irreversible operation: NO. The Foundation entries of rows 1 to 10 are already written (commit 872fcaaf); the agent's report on them, `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md`, lists the entries by identifier with their meaning: read it where your slice names a *Foundation entries* row. Find each entry by its heading in `foundations/decisions.md`, `foundations/invariants.md` and `foundations/glossary.md` (e.g. `rg -n '^## D-213' foundations/decisions.md`): the line ranges in the *Read* of the section are at the plan's base and have moved. The new invariant is `over-limit-game-state` (row 3), its test is written by Slice 10.
- Walk (WAY-406): no slice of this change shows the player anything new that the running game reaches in normal play; do not run the game in a browser. The full gate (`npm test` without a file) is NOT yours and is held back (it waits for a start signal); run only the focused checks your section's *Checks* names. The state of the foundation check: until the later slices make them pass, `python -B .the-way/elements/common/foundation_check.py` reports quotes of D-399 (`tests/account-storage.test.mjs`, `tests/http.test.mjs`) and D-386 (`tests/sim/team.test.mjs`) and, until Slice 10, the missing citation of `over-limit-game-state`; those errors are expected and are owned by Slices 14, 15, 7 and 10; any other error is yours to fix when your slice caused it.
- Your directory for working copies: `.runs/executor-1/`. Working copies rule, word for word: An agent of the cycle that makes a working copy to check something - a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test - makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. Before the agent returns, each time it returns, it removes its copy and states in the report where each copy stood and that it was removed.
- `cycle.md` and the other files of the record directory (other handoffs and reports) are not yours to read unless named here.
- Report path (the report file is the input of the cycle's scripts; `task-cycle/remarks_check.py` reads it): `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-1-report.md`. First line: your status. Include each check with command and exit code, the own-work check, **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (`none` is an answer). Return status, commits, one-line check result, report path.

## Your slice (copied word for word from plan.md)

### Slice 1 — the rule "Trust boundaries" without test names

- **Goal:** The rule "Trust boundaries" of `guidelines/testing.md` is changed through the project
  skill `the-way-maintain-testing-guidelines` (its file `.the-way/product-guidelines/testing/SKILL.md`)
  as the task's *To do* 9 and 10 give. The table "Granica z mapy | Reguła i bezpośrednie
  sprawdzenie" keeps only the pair of each boundary and its invariant (or, where a boundary has
  none, the decision or the review that stands for it, as each cell says today), and the rule gains
  the sentence that tests are not listed there, since each test names its invariant by its line
  `invariant:`. A sentence of a cell that is a rule and no list of tests moves into the text of the
  rule — such as the need of one named refusal test for each previous version of the saved game.
  The table of authorization (*Who*, *Resource*, *Action*, *Expected result*, *Decision*) stays as
  it is (WAY-235). The rule also gains what the pinned template asks at a boundary where a refusal
  loses the only copy of the data (`.the-way/product-guidelines/testing/template.md`, the point
  "Trust boundaries", the sentences from "At a boundary where a refusal means that the only copy of
  the data is lost"): for the load of the saved game it points to loop2's decisions on what becomes
  of a refused saved game state, D-206 and D-399 as Foundation entries, rows 7 and 4 write them, it
  settles that the unsaved state kept in the page's memory falls under them too, as those entries
  cover every refused load, and it tells a badly formed document from one impossible by today's
  rules, D-213 and D-386 as Foundation entries, rows 1 and 2 write them. The *Decision* line of the
  rule keeps naming every decision its text then names. Nothing else of the file changes.
- **Change:** `guidelines/testing.md`
- **Read:** `.the-way/product-guidelines/testing/SKILL.md` ·
  `.the-way/product-guidelines/testing/template.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:37-38` To do ·
  `foundations/decisions.md:933-947` D-73 · Foundation entries, rows 1, 2, 4 and 7 ·
  `foundations/part_map.md:1-216` the parts and their trust boundaries
- **Model:** same — a meaning-keeping rewrite of a rule over every boundary of the product.
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py`;
  `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -l "a\s+crafted\s+document\s+of\s+the\s+current\s+version\s+is\s+refused\s+whole\s+as\s+shape"`
  prints no `guidelines/testing.md`; `rg -n "D-206|D-399|D-213|D-386" guidelines/testing.md`
  prints lines of the rule "Trust boundaries"
- **Depends on:** Foundation entries, rows 1, 2, 4 and 7

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Wczytanie odmawia tylko dokumentowi źle zbudowanemu — klucze, typy i zakresy liczb, identyfikatory z danych, odwołania, za którymi idzie symulacja, luki w listach, liczba egzemplarzy wobec miejsc — a stan dobrze zbudowany, choć niemożliwy według dzisiejszych reguł i danych, wczytuje bez przycinania i naprawy.
- row 2 — Limitów balansu pilnuje symulacja w chwili ruchu; stan ponad limitem z danych znaczy pełne albo wyczerpane, a zużyte użycia wskrzeszenia ponad liczbę z danych dają zero pozostałych, nie odmowę.
- row 4 — Przyjęty zapis oznaczony jako pierwszy po odmowie wczytania przenosi zapis przechowywany do poprzedniego zapisu, każdej wersji, zastępując to, co tam stało; przyjęte ryzyko: dwie odmowy z rzędu, zanim ktoś odtworzy zapis ręcznie, zastępują prawdziwy postęp prawie pustą nową grą.
- row 5 — Przeglądarka oznacza pierwszy zapis po każdej odmowie wczytania — `version`, `archetype` i `shape`, także zapisu pobranego po konflikcie — a serwer rozpoznaje go po znaczniku, nie po wersji i nie czytając gry, bo bez znacznika przenosiłby przy każdym autozapisie tej samej wersji.
- row 7 — Wczytanie odmawia stanu, w którym gra nie może iść dalej — dziś tylko Zrozumienie bez „Zawsze” i „Eksploruj” (D-403) — jako jedynego wyjątku od zasady wiersza 1; kolejny taki wyjątek wymaga zmiany D-213, nie osądu autora cyklu.
- row 9 — Zgodność pól tego samego dokumentu między sobą, która nie czyta danych gry, należy do budowy dokumentu i zostaje we wczytaniu; D-213 i wytyczne zapisu nazywają ją tak wprost.
