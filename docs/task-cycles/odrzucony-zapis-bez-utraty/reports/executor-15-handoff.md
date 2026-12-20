# Handoff - executor of Slice 15 (`make-change`)

User's delegation: the person who started the cycle delegated intermediate choices to the orchestrator; no human answers questions in the cycle. Never label an answer as the human's approval.

- Worktree (work from its root): `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch `task/odrzucony-zapis-bez-utraty`. Slice base: `3cc99126aae8dbe7f108b72f3a0f52cf6f050df4`. Your range runs from that base. Commit your work on this branch; commit paths explicitly (`git add <path>`), never `git add -A`; commit messages in English in the style of the repo log (`type: :emoji: text`); read `the author's git rules` before committing.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice", then `.the-way/task-cycle/change/slice.md` when its step comes; other files the method names only when the step that names them comes.
- Frozen task: `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md`; plan: `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md` (your section is copied below, word for word; read other parts of the plan only if the section sends you there). No spec.
- Trust boundary: YES for the change as a whole (the load of a saved game and the save route); irreversible operation: NO. The Foundation entries of rows 1 to 10 are already written (commit 872fcaaf); the agent's report on them, `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md`, lists the entries by identifier with their meaning: read it where your slice names a *Foundation entries* row. Find each entry by its heading in `foundations/decisions.md`, `foundations/invariants.md` and `foundations/glossary.md` (e.g. `rg -n '^## D-213' foundations/decisions.md`): the line ranges in the *Read* of the section are at the plan's base and have moved. The new invariant is `over-limit-game-state` (row 3), its test is written by Slice 10.
- Walk (WAY-406): no slice of this change shows the player anything new that the running game reaches in normal play; do not run the game in a browser. The full gate (`npm test` without a file) is NOT yours and is held back (it waits for a start signal); run only the focused checks your section's *Checks* names. The state of the foundation check: until the later slices make them pass, `python -B .the-way/elements/common/foundation_check.py` reports quotes of D-399 (`tests/account-storage.test.mjs`, `tests/http.test.mjs`) and D-386 (`tests/sim/team.test.mjs`) and, until Slice 10, the missing citation of `over-limit-game-state`; those errors are expected and are owned by Slices 14, 15, 7 and 10; any other error is yours to fix when your slice caused it.
- Your directory for working copies: `.runs/executor-15/`. Working copies rule, word for word: An agent of the cycle that makes a working copy to check something - a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test - makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. Before the agent returns, each time it returns, it removes its copy and states in the report where each copy stood and that it was removed.
- `cycle.md` and the other files of the record directory (other handoffs and reports) are not yours to read unless named here.
- Report path (the report file is the input of the cycle's scripts; `task-cycle/remarks_check.py` reads it): `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-15-report.md`. First line: your status. Include each check with command and exit code, the own-work check, **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (`none` is an answer). Return status, commits, one-line check result, report path.
- Write the report to the path under the worktree named above, never under the main checkout; use only paths inside the worktree.
- Since the plan was written: Slice 5's fixes restored eight refusals of fields of one document that read no game data (a rank only in a tree the Understanding holds, a damage-less "Załóż", the broken-weapon mark only on a strike, the place of a turn without a creature action, a move's step of one tile, the deposit within the bring plan, an earning loop only on a map its character completed, a report line with no minute only as an open-game stop) and kept D-403 and the check of the count of pieces against the places they stand in. The cases that guard those STAY. Only a case that fails because it expects the refusal of a state that today's rules or data would not make (a check against the data) is removed or keeps its loading half; a case that fails for another reason is a fault you name in your report. A program's condition number and place are read by type and name at the load (D-376, as amended). Slice 5's reports (`reports/executor-5-report.md`, `-fix-report.md`, `-fix2-report.md`, `-fix3-report.md`, `-fix4-report.md`) say which refusals the load keeps and drops; read them where your section names the load's refusals. Slice 6 (report `reports/executor-6-report.md`) already removed 57 cases from `tests/sim/saved-game.test.mjs`.
- Slice 14 (commit 3cc99126, report `reports/executor-14-report.md`, review `reports/review-slice-14-report.md`, PASS) made `writeSavedGame` take an optional boolean `afterRefusedLoad` of `SaveRequest` (refused if it is present and not a boolean; `database.ts` holds 799 of 800 lines of code: your route change goes in `account-routes.ts` and must not touch the size of `database.ts`). Carry from its review: no case yet sends `afterRefusedLoad: false` over an existing stored save — your http case of an unmarked save must hold that an unmarked save, and one marked `false` if the route admits it, move nothing; and the route must pass the mark to the database as `true` only where the body holds `true`. The D-104 *Verification* says a save body with an added field is refused: it stays true for a foreign field; the field `afterRefusedLoad` is the one admitted (D-204 as amended).
## Your slice (copied word for word from plan.md)

### Slice 15 — the save route takes the mark

- **Goal:** Choice 1 holds, word for word: "The body of `PUT /api/saved-game` holds `version`,
  `basedOn` and `game` and, on a save marked as the first after a refused load, also
  `afterRefusedLoad` with the value `true`; the server accepts a body of exactly those three fields
  or of those three and `afterRefusedLoad`, whose value must be a boolean, refuses any other value of
  it with 400 `invalid-request`, and reads a missing field as `false`." `saveFields` of
  `src/server/account-routes.ts` reads it so and the route hands it to `writeSavedGame`, which
  Slice 14 taught to move the stored saved game state into the previous save at an accepted marked
  save, whatever its version. The cases of `tests/http.test.mjs`, the failing one written first,
  hold, on real HTTP and SQLite, a marked save moving the stored save of the same version into the
  previous slot, which the privileged account then reads, an unmarked save of the same version
  moving nothing, and a mark that is no boolean refused with 400 and nothing stored; they are marked
  `invariant: previous-save-slot` and `invariant: account-mutation-request-guards` as each holds.
  `account-routes.ts` holds 775 lines of code by the rule of size at the plan's base; its change
  keeps it at most 800 (Choice 11). The `decision:` lines of D-399 and D-204 in that file quote the
  sentences Foundation entries, rows 4 and 8 write.
- **Change:** `src/server/account-routes.ts` · `tests/http.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-http-application.md`
  · `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:29-29` To do ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:87-89` Questions carried to cycle ·
  Foundation entries, rows 4, 5 and 8 · `foundations/decisions.md:2699-2721` D-104 ·
  `foundations/decisions.md:4116-4150` D-210 ·
  `foundations/invariants.md:758-767` account-mutation-request-guards ·
  `foundations/invariants.md:1038-1047` saved-state-http-exchange ·
  `tests/http.test.mjs:1-140` the helpers · `tests/http.test.mjs:3968-4054` the isolation of saves
  · `tests/http.test.mjs:4170-4325` the save routes and the malformed bodies ·
  `tests/http.test.mjs:4614-4734` the previous slot of a privileged account
- **Model:** cheaper
- **Risk:** trust boundary — `src/server/account-routes.ts` (the part map's `src/server/**`), the
  route of the save
- **Checks:** `npm test -- tests/http.test.mjs` (the new cases written first);
  `npm test -- tests/transport.test.mjs`;
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 14 · Foundation entries, row 8

Rows of the task's *Settlements to record* that the section above names:
- row 4 — Przyjęty zapis oznaczony jako pierwszy po odmowie wczytania przenosi zapis przechowywany do poprzedniego zapisu, każdej wersji, zastępując to, co tam stało; przyjęte ryzyko: dwie odmowy z rzędu, zanim ktoś odtworzy zapis ręcznie, zastępują prawdziwy postęp prawie pustą nową grą.
