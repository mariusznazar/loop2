# Handoff - executor of Slice 16 (`make-change`)

User's delegation: the person who started the cycle delegated intermediate choices to the orchestrator; no human answers questions in the cycle. Never label an answer as the human's approval.

- Worktree (work from its root): `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch `task/odrzucony-zapis-bez-utraty`. Slice base: `48fe1e4569fe50b3bcd144d42f3adb9873168a8d`. Your range runs from that base. Commit your work on this branch; commit paths explicitly (`git add <path>`), never `git add -A`; commit messages in English in the style of the repo log (`type: :emoji: text`); read `the author's git rules` before committing.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice", then `.the-way/task-cycle/change/slice.md` when its step comes; other files the method names only when the step that names them comes.
- Frozen task: `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md`; plan: `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md` (your section is copied below, word for word; read other parts of the plan only if the section sends you there). No spec.
- Trust boundary: YES for the change as a whole (the load of a saved game and the save route); irreversible operation: NO. The Foundation entries of rows 1 to 10 are already written (commit 872fcaaf); the agent's report on them, `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md`, lists the entries by identifier with their meaning: read it where your slice names a *Foundation entries* row. Find each entry by its heading in `foundations/decisions.md`, `foundations/invariants.md` and `foundations/glossary.md` (e.g. `rg -n '^## D-213' foundations/decisions.md`): the line ranges in the *Read* of the section are at the plan's base and have moved. The new invariant is `over-limit-game-state` (row 3), its test is written by Slice 10.
- Walk (WAY-406): no slice of this change shows the player anything new that the running game reaches in normal play; do not run the game in a browser. The full gate (`npm test` without a file) is NOT yours and is held back (it waits for a start signal); run only the focused checks your section's *Checks* names. The state of the foundation check: until the later slices make them pass, `python -B .the-way/elements/common/foundation_check.py` reports quotes of D-399 (`tests/account-storage.test.mjs`, `tests/http.test.mjs`) and D-386 (`tests/sim/team.test.mjs`) and, until Slice 10, the missing citation of `over-limit-game-state`; those errors are expected and are owned by Slices 14, 15, 7 and 10; any other error is yours to fix when your slice caused it.
- Your directory for working copies: `.runs/executor-16/`. Working copies rule, word for word: An agent of the cycle that makes a working copy to check something - a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test - makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. Before the agent returns, each time it returns, it removes its copy and states in the report where each copy stood and that it was removed.
- `cycle.md` and the other files of the record directory (other handoffs and reports) are not yours to read unless named here.
- Report path (the report file is the input of the cycle's scripts; `task-cycle/remarks_check.py` reads it): `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-16-report.md`. First line: your status. Include each check with command and exit code, the own-work check, **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (`none` is an answer). Return status, commits, one-line check result, report path.
- Write the report to the path under the worktree named above, never under the main checkout; use only paths inside the worktree.
- Since the plan was written: Slice 5's fixes restored eight refusals of fields of one document that read no game data (a rank only in a tree the Understanding holds, a damage-less "Załóż", the broken-weapon mark only on a strike, the place of a turn without a creature action, a move's step of one tile, the deposit within the bring plan, an earning loop only on a map its character completed, a report line with no minute only as an open-game stop) and kept D-403 and the check of the count of pieces against the places they stand in. The cases that guard those STAY. Only a case that fails because it expects the refusal of a state that today's rules or data would not make (a check against the data) is removed or keeps its loading half; a case that fails for another reason is a fault you name in your report. A program's condition number and place are read by type and name at the load (D-376, as amended). Slice 5's reports (`reports/executor-5-report.md`, `-fix-report.md`, `-fix2-report.md`, `-fix3-report.md`, `-fix4-report.md`) say which refusals the load keeps and drops; read them where your section names the load's refusals. Slice 6 (report `reports/executor-6-report.md`) already removed 57 cases from `tests/sim/saved-game.test.mjs`.
- Slices 14 and 15 are done and reviewed (PASS): the server accepts `afterRefusedLoad` as a boolean beside `version`, `basedOn` and `game` and reads a missing field as false (reports `reports/executor-14-report.md`, `reports/executor-15-report.md`). The shared checking functions are in `src/browser/sim/document-checks.ts` (Slice 2); program checks in `src/browser/sim/program-check.ts`. The foundation check currently reports 0 errors; keep it so.
## Your slice (copied word for word from plan.md)

### Slice 16 — the account client sends the mark and checks answers with the shared functions

- **Goal:** `src/browser/account-api.ts` reads the answers of the server through the shared
  functions of `src/browser/sim/document-checks.ts`, which Slice 2 made (Choice 4, word for word:
  "The shared functions stand in the new file `src/browser/sim/document-checks.ts` and return a value
  or a mark of failure — a type guard or `undefined` — and never throw; each caller keeps its own
  answer to a failure: `saved-game.ts` refuses through its thin forms `plainObject`, `own`,
  `fields`, `list` and `tripList` built on them, `previous-programs.ts` skips the item,
  `account-api.ts` answers `null`; the own keys are read with `Reflect.ownKeys`, so an inherited key
  never counts and an own `__proto__` does."); its own `hasExactKeys`, which lets an inherited key
  pass, goes (Foundation entries, row 12). `SavedGameSubmission` gets the optional
  `afterRefusedLoad`, and `saveGame` sends it as Choice 1 gives, word for word: "The body of `PUT
  /api/saved-game` holds `version`, `basedOn` and `game` and, on a save marked as the first after a
  refused load, also `afterRefusedLoad` with the value `true`; the server accepts a body of exactly
  those three fields or of those three and `afterRefusedLoad`, whose value must be a boolean,
  refuses any other value of it with 400 `invalid-request`, and reads a missing field as `false`." —
  the client sends the field only where the submission holds it `true`. The cases of
  `tests/account-api.test.mjs`, the failing one written first, hold the body of a marked and of an
  unmarked save, and an answer whose expected key is only inherited taken as no success; the
  `decision:` lines of D-204 there quote the sentences Foundation entries, row 8 writes.
- **Change:** `src/browser/account-api.ts` · `tests/account-api.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` ·
  `guidelines/coding.md` · `guidelines/coding-browser-api-client.md` · `src/browser/AGENTS.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:33-33` To do · Foundation entries, rows 8
  and 12 · `foundations/decisions.md:669-683` D-117 ·
  `foundations/invariants.md:828-847` account-client-requests and account-client-outcomes ·
  `foundations/invariants.md:1038-1047` saved-state-http-exchange ·
  `foundations/part_map.md:3-34` browser-view · `tests/account-api.test.mjs:1-80` the helpers ·
  `tests/account-api.test.mjs:650-830` the saved-game calls
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/account-api.ts`, which reads the answers of the server and
  sends the marker
- **Checks:** `npm test -- tests/account-api.test.mjs` (the new cases written first);
  `npm test -- tests/invariants/test_cross_part_imports.py`;
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2 · Slice 15

Rows of the task's *Settlements to record* that the section above names:
- row 6 — Kod, który czyta dokument spoza programu — zapis gry, poprzednie programy, odpowiedź serwera — sprawdza go wspólnymi funkcjami sprawdzającymi, a nie własną kopią.
