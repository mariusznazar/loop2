# Return step report — czynnosc-nie-do-polowy

**Status:** done

**Commit (after `f55013912`):** `8efc3ff6e` say that the load reads from an action's row whether it moves the character

**Files changed:** `guidelines/coding-saved-game.md` +3 −1. Nothing under `src/` changed, so the built JavaScript is that of `fe91478d3`.

**Compared with the code**

- Written or changed by this change: D-1070, the invariants `new-mechanic-entries` and `content-identifiers`, the part map's row of the new test, the rules in `guidelines/coding-simulation-module.md` and `guidelines/coding-browser-module.md`. All match.
- Found by the search: D-18, D-213, D-393, D-992, D-1004, D-1016, D-1026, D-1040, the invariants `simulation-import-cycles` and `simulation-type-check`, the parts `simulation` and `browser-view` of the map. All match; nothing to correct.
- Corrected: `guidelines/coding-saved-game.md` lists all that the load reads from the game's data. The load now reads from an action's row whether the action moves the character, where `saved-game.ts` kept a list of its own before; the sentence names it.

**Where each settlement went**

- Row 1 → the invariant `new-mechanic-entries` and its test; the reason and the ways rejected in D-1070.
- Row 2 → the rule „Gdzie dochodzi nowa mechanika” of `guidelines/coding-simulation-module.md`, which holds the list; the choice in D-1070.
- Row 3 → the invariant `content-identifiers` and its test; the rule on names from the data in `guidelines/coding-browser-module.md` follows.

No row and no projected entry was missed. No environment fact: the change rests on no source outside the product; that the compiler reports a missing case is what the invariant's test shows on each run. No glossary entry: "a place of the list" is told by the list itself. No further choice binds after the merge; the others stay rows of the questions table, as my first report gives them.

**Foundation entries**

- D-1070 — `row 1` and `row 2`; its pair of examples makes it `the cycle's`. The pair, word for word:
  - complies: a common place whose answer for a kind the data do not hold becomes a case of each kind, and which joins the list
  - violates: a new common place that ends in a branch for the rest of the actions; a list of the actions that move no character beside data that tell it; a second list of the places in a test, a skill or a comment
  - EN: a new action or condition without an entry at a listed place that concerns it does not compile; the list stands once, and what the data or the shape tells gets no entry. PL: nowa czynność albo warunek bez wpisu w miejscu z listy, które ich dotyczy, nie przechodzi kompilacji; lista stoi w jednym miejscu, a to, co mówią dane albo kształt, nie dostaje wpisu.
- Invariant `new-mechanic-entries` — `row 1`. EN: the compiler refuses a new kind at each listed place that concerns it. PL: kompilator odrzuca nowy rodzaj w każdym miejscu z listy, które go dotyczy.
- Invariant `content-identifiers` — `row 3`. EN: no code of the browser outside the data names a creature either. PL: żaden plik przeglądarki poza danymi nie nazywa też zwierzęcia.
- Part map — `the cycle's`. EN: the new test belongs to the part `simulation`. PL: nowy test należy do części `simulation`.

**Parts and their checks:**

- D-1070, a new kind with no entry in a listed place that concerns it does not compile: the invariant `new-mechanic-entries`, `tests/invariants/test_new_mechanic_entries.py`.
- D-1070, the list stands at the rule on new mechanics: the same test, which reads it there and fails where it is missing.
- D-1070, the list stands once: unchecked, named in *Verification*.
- D-1070, the list holds each place that needs an entry: unchecked, named in *Verification*.
- D-1070, what the data or the shape tells is read and gets no entry: unchecked, named in *Verification*.
- D-18 (its invariant changed, its sentences did not): the creatures' names and identifiers are held by `content-identifiers`, `tests/sim/content-identifiers.test.mjs`.

**Checks (command → exit code)**

- `python -B .the-way/elements/common/foundation_check.py` → 0 errors; `python -B .the-way/instruction-files/check_instructions.py` → 0 errors, 0 warnings
- `python -B tests/invariants/test_new_mechanic_entries.py` → OK
- `node --test --test-concurrency=2 tests/sim/saved-game-moves.test.mjs tests/sim/content-identifiers.test.mjs tests/sim/camp-lantern.test.mjs` → 18 pass, 0 fail
- `python -B -m unittest tests/quality/test_guideline_tables.py` → OK; `npx prettier --check guidelines/coding-saved-game.md` → passes
- Not run: `npm test` (left to CI); the rest of the tests, since only a guideline changed.

**Checks over 15 minutes:** none.

**Own-work check:** the requirement most likely unmet was that no other place still states what the change altered. I searched the guidelines, the foundation, the skills and the tests for the files, functions and words of the change; it showed the one sentence corrected above.

**Walk through the running product:** none; no behaviour a user sees changed.

**Reaches beyond the dispatch:** none.

**Working copies:** none made.

**Other places that state what changed:** searched for the names of the changed files and functions, "new action", "new condition", "new creature", the moves, `stepTo` and the names of creatures in all tracked files outside `.the-way`. Changed: `guidelines/coding-saved-game.md`, above. Left as asked: the guideline's sentence on `resourceTargets`, the Minor finding that goes to the request's list.

**Unread material:** none

**Searches not found or unclear:** none

**Choices:** none.

**Problems observed:** none.
