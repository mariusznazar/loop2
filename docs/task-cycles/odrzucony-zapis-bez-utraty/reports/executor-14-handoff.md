# Handoff - executor of Slice 14 (`make-change`)

User's delegation: the person who started the cycle delegated intermediate choices to the orchestrator; no human answers questions in the cycle. Never label an answer as the human's approval.

- Worktree (work from its root): `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch `task/odrzucony-zapis-bez-utraty`. Slice base: `ece896489689a4db35881b2aea444b805ecece1a`. Your range runs from that base. Commit your work on this branch; commit paths explicitly (`git add <path>`), never `git add -A`; commit messages in English in the style of the repo log (`type: :emoji: text`); read `the author's git rules` before committing.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice", then `.the-way/task-cycle/change/slice.md` when its step comes; other files the method names only when the step that names them comes.
- Frozen task: `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md`; plan: `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md` (your section is copied below, word for word; read other parts of the plan only if the section sends you there). No spec.
- Trust boundary: YES for the change as a whole (the load of a saved game and the save route); irreversible operation: NO. The Foundation entries of rows 1 to 10 are already written (commit 872fcaaf); the agent's report on them, `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md`, lists the entries by identifier with their meaning: read it where your slice names a *Foundation entries* row. Find each entry by its heading in `foundations/decisions.md`, `foundations/invariants.md` and `foundations/glossary.md` (e.g. `rg -n '^## D-213' foundations/decisions.md`): the line ranges in the *Read* of the section are at the plan's base and have moved. The new invariant is `over-limit-game-state` (row 3), its test is written by Slice 10.
- Walk (WAY-406): no slice of this change shows the player anything new that the running game reaches in normal play; do not run the game in a browser. The full gate (`npm test` without a file) is NOT yours and is held back (it waits for a start signal); run only the focused checks your section's *Checks* names. The state of the foundation check: until the later slices make them pass, `python -B .the-way/elements/common/foundation_check.py` reports quotes of D-399 (`tests/account-storage.test.mjs`, `tests/http.test.mjs`) and D-386 (`tests/sim/team.test.mjs`) and, until Slice 10, the missing citation of `over-limit-game-state`; those errors are expected and are owned by Slices 14, 15, 7 and 10; any other error is yours to fix when your slice caused it.
- Your directory for working copies: `.runs/executor-14/`. Working copies rule, word for word: An agent of the cycle that makes a working copy to check something - a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test - makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. Before the agent returns, each time it returns, it removes its copy and states in the report where each copy stood and that it was removed.
- `cycle.md` and the other files of the record directory (other handoffs and reports) are not yours to read unless named here.
- Report path (the report file is the input of the cycle's scripts; `task-cycle/remarks_check.py` reads it): `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-14-report.md`. First line: your status. Include each check with command and exit code, the own-work check, **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (`none` is an answer). Return status, commits, one-line check result, report path.
- Write the report to the path under the worktree named above, never under the main checkout; use only paths inside the worktree.
- Since the plan was written: Slice 5's fixes restored eight refusals of fields of one document that read no game data (a rank only in a tree the Understanding holds, a damage-less "Załóż", the broken-weapon mark only on a strike, the place of a turn without a creature action, a move's step of one tile, the deposit within the bring plan, an earning loop only on a map its character completed, a report line with no minute only as an open-game stop) and kept D-403 and the check of the count of pieces against the places they stand in. The cases that guard those STAY. Only a case that fails because it expects the refusal of a state that today's rules or data would not make (a check against the data) is removed or keeps its loading half; a case that fails for another reason is a fault you name in your report. A program's condition number and place are read by type and name at the load (D-376, as amended). Slice 5's reports (`reports/executor-5-report.md`, `-fix-report.md`, `-fix2-report.md`, `-fix3-report.md`, `-fix4-report.md`) say which refusals the load keeps and drops; read them where your section names the load's refusals. Slice 6 (report `reports/executor-6-report.md`) already removed 57 cases from `tests/sim/saved-game.test.mjs`.
- The sim/load part of the change is done (Slices 1-13). The foundation text of the marker is in D-399 (third move), D-206, D-204 and the invariant `previous-save-slot` as the foundation step wrote them (`reports/foundation-report.md`); the `decision:` quotes of D-399 in `tests/account-storage.test.mjs` (the foundation check reports them now) must quote the new D-399 sentences word for word.
## Your slice (copied word for word from plan.md)

### Slice 14 — the database moves the stored save at a marked save

- **Goal:** Choice 3 holds, word for word: "In the transaction of an accepted save, the stored saved
  game state moves to the previous save when the save's version is higher than the stored one or
  the save carries `afterRefusedLoad: true`, once, whatever the stored version; with no stored saved
  game state nothing moves." `SaveRequest` of `src/server/database.ts` gets the field
  `afterRefusedLoad`, a boolean that `writeSavedGame` checks beside `version`, `basedOn` and `game`;
  a save refused as blocked, outdated or conflicting moves nothing, marked or not (D-399 as
  Foundation entries, row 4 writes it; the invariant `previous-save-slot` as Foundation entries, row
  5 writes it). Choice 8 holds, word for word: "The move at a marked save writes no line of a
  business event, as the move at a save of a higher version writes none." `database.ts` holds 793
  lines of code by the rule of size at the plan's base and the change is estimated at 3 to 5 lines;
  it keeps the file at most 800, and where it would not, the agent stops and reports (Choice 11).
  The cases of `tests/account-storage.test.mjs`, the failing one written first, hold the marked
  save moving a stored save of the same, a lower-than-incoming and a higher-than-stored version,
  replacing what the previous save held, a marked first save moving nothing, and a marked save
  refused moving nothing; they are marked `invariant: previous-save-slot`. The `decision:` lines of
  D-399 in that file quote the sentences Foundation entries, row 4 writes.
- **Change:** `src/server/database.ts` · `tests/account-storage.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-database-access.md`
  · `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:29-29` To do ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:48-53` Questions to settle ·
  Foundation entries, rows 4, 5 and 6 · `foundations/decisions.md:4116-4150` D-210 ·
  `foundations/decisions.md:4069-4115` D-209 · `foundations/decisions.md:263-299` D-07 ·
  `foundations/invariants.md:1008-1017` player-save-isolation ·
  `foundations/invariants.md:1438-1447` function-and-file-size ·
  `tests/account-storage.test.mjs:1-120` the helpers ·
  `tests/account-storage.test.mjs:1522-1840` the saves, the moves and the resets
- **Model:** cheaper
- **Risk:** trust boundary — `src/server/database.ts` (the part map's `src/server/**`), the move of
  the marker
- **Checks:** `npm test -- tests/account-storage.test.mjs` (the new cases written first);
  `npm test -- tests/quality/test_function_and_file_size.py`;
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, rows 4, 5 and 6

Rows of the task's *Settlements to record* that the section above names:
- row 4 — Przyjęty zapis oznaczony jako pierwszy po odmowie wczytania przenosi zapis przechowywany do poprzedniego zapisu, każdej wersji, zastępując to, co tam stało; przyjęte ryzyko: dwie odmowy z rzędu, zanim ktoś odtworzy zapis ręcznie, zastępują prawdziwy postęp prawie pustą nową grą.
