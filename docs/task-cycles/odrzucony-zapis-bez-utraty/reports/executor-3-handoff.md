# Handoff - executor of Slice 3 (`make-change`)

User's delegation: the person who started the cycle delegated intermediate choices to the orchestrator; no human answers questions in the cycle. Never label an answer as the human's approval.

- Worktree (work from its root): `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch `task/odrzucony-zapis-bez-utraty`. Slice base: `3c4237df17fff0efbc1096387859ed5896ea8a6f`. Your range runs from that base. Commit your work on this branch; commit paths explicitly (`git add <path>`), never `git add -A`; commit messages in English in the style of the repo log (`type: :emoji: text`); read `the author's git rules` before committing.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice", then `.the-way/task-cycle/change/slice.md` when its step comes; other files the method names only when the step that names them comes.
- Frozen task: `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md`; plan: `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md` (your section is copied below, word for word; read other parts of the plan only if the section sends you there). No spec.
- Trust boundary: YES for the change as a whole (the load of a saved game and the save route); irreversible operation: NO. The Foundation entries of rows 1 to 10 are already written (commit 872fcaaf); the agent's report on them, `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md`, lists the entries by identifier with their meaning: read it where your slice names a *Foundation entries* row. Find each entry by its heading in `foundations/decisions.md`, `foundations/invariants.md` and `foundations/glossary.md` (e.g. `rg -n '^## D-213' foundations/decisions.md`): the line ranges in the *Read* of the section are at the plan's base and have moved. The new invariant is `over-limit-game-state` (row 3), its test is written by Slice 10.
- Walk (WAY-406): no slice of this change shows the player anything new that the running game reaches in normal play; do not run the game in a browser. The full gate (`npm test` without a file) is NOT yours and is held back (it waits for a start signal); run only the focused checks your section's *Checks* names. The state of the foundation check: until the later slices make them pass, `python -B .the-way/elements/common/foundation_check.py` reports quotes of D-399 (`tests/account-storage.test.mjs`, `tests/http.test.mjs`) and D-386 (`tests/sim/team.test.mjs`) and, until Slice 10, the missing citation of `over-limit-game-state`; those errors are expected and are owned by Slices 14, 15, 7 and 10; any other error is yours to fix when your slice caused it.
- Your directory for working copies: `.runs/executor-3/`. Working copies rule, word for word: An agent of the cycle that makes a working copy to check something - a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test - makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. Before the agent returns, each time it returns, it removes its copy and states in the report where each copy stood and that it was removed.
- `cycle.md` and the other files of the record directory (other handoffs and reports) are not yours to read unless named here.
- Report path (the report file is the input of the cycle's scripts; `task-cycle/remarks_check.py` reads it): `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-3-report.md`. First line: your status. Include each check with command and exit code, the own-work check, **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (`none` is an answer). Return status, commits, one-line check result, report path.

## Your slice (copied word for word from plan.md)

### Slice 3 — the current document written out, a small document for each version

- **Goal:** In `tests/sim/saved-game.test.mjs` the document of the current version (`DOCUMENT`,
  and `HEADQUARTERS` beside it) is written out as it stands, no longer built from the chain of
  historical documents and the functions `inShapeOf…` that turn one into the next; it still fills
  every optional branch and loads into the state it describes (`guidelines/coding-saved-game.md`,
  "Wersja podnoszona razem z kształtem"). The refusal of each previous version is held by a small
  document of that version, one named test for each version as today, in the way of the block "A
  document of each version of the saved game the reader reads" of
  `tests/sim/previous-programs.test.mjs`; the case "a document of another version is refused as
  version, whatever its game holds" stays. The header of the file tells no history of versions. The
  constants and helpers the later cases of the file read keep their names or the cases are pointed
  at the new ones; no case below the documents changes what it checks. Each `decision:` line kept
  quotes its sentence word for word.
- **Change:** `tests/sim/saved-game.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-saved-game.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:35-35` To do ·
  `tests/sim/saved-game.test.mjs:1-2530` the documents and the first cases ·
  `tests/sim/saved-game.test.mjs:2756-3460` the refusals of versions ·
  `tests/sim/previous-programs.test.mjs:150-467` the block of the documents of each version ·
  `foundations/decisions.md:3895-3948` D-206 · `foundations/decisions.md:684-728` D-213 ·
  `foundations/invariants.md:1048-1057` save-version
- **Model:** same — a rewrite of 2 400 lines that keeps every check below them.
- **Risk:** none
- **Checks:** `npm test -- tests/sim/saved-game.test.mjs`;
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** none
