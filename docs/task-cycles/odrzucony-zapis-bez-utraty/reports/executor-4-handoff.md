# Handoff - executor of Slice 4 (`make-change`)

User's delegation: the person who started the cycle delegated intermediate choices to the orchestrator; no human answers questions in the cycle. Never label an answer as the human's approval.

- Worktree (work from its root): `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch `task/odrzucony-zapis-bez-utraty`. Slice base: `695f0bda97e74c7f5fd0f05e0ffb7522d8e82555`. Your range runs from that base. Commit your work on this branch; commit paths explicitly (`git add <path>`), never `git add -A`; commit messages in English in the style of the repo log (`type: :emoji: text`); read `the author's git rules` before committing.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice", then `.the-way/task-cycle/change/slice.md` when its step comes; other files the method names only when the step that names them comes.
- Frozen task: `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md`; plan: `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md` (your section is copied below, word for word; read other parts of the plan only if the section sends you there). No spec.
- Trust boundary: YES for the change as a whole (the load of a saved game and the save route); irreversible operation: NO. The Foundation entries of rows 1 to 10 are already written (commit 872fcaaf); the agent's report on them, `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md`, lists the entries by identifier with their meaning: read it where your slice names a *Foundation entries* row. Find each entry by its heading in `foundations/decisions.md`, `foundations/invariants.md` and `foundations/glossary.md` (e.g. `rg -n '^## D-213' foundations/decisions.md`): the line ranges in the *Read* of the section are at the plan's base and have moved. The new invariant is `over-limit-game-state` (row 3), its test is written by Slice 10.
- Walk (WAY-406): no slice of this change shows the player anything new that the running game reaches in normal play; do not run the game in a browser. The full gate (`npm test` without a file) is NOT yours and is held back (it waits for a start signal); run only the focused checks your section's *Checks* names. The state of the foundation check: until the later slices make them pass, `python -B .the-way/elements/common/foundation_check.py` reports quotes of D-399 (`tests/account-storage.test.mjs`, `tests/http.test.mjs`) and D-386 (`tests/sim/team.test.mjs`) and, until Slice 10, the missing citation of `over-limit-game-state`; those errors are expected and are owned by Slices 14, 15, 7 and 10; any other error is yours to fix when your slice caused it.
- Your directory for working copies: `.runs/executor-4/`. Working copies rule, word for word: An agent of the cycle that makes a working copy to check something - a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test - makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. Before the agent returns, each time it returns, it removes its copy and states in the report where each copy stood and that it was removed.
- `cycle.md` and the other files of the record directory (other handoffs and reports) are not yours to read unless named here.
- Report path (the report file is the input of the cycle's scripts; `task-cycle/remarks_check.py` reads it): `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-4-report.md`. First line: your status. Include each check with command and exit code, the own-work check, **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (`none` is an answer). Return status, commits, one-line check result, report path.
- Write the report to the path under the WORKTREE named above (`` + that relative path), not under the main checkout `the ignored working directory of the main checkout `. Use only paths inside the worktree.
## Your slice (copied word for word from plan.md)

### Slice 4 — the matrix of bad numbers from a table

- **Goal:** In `tests/sim/saved-game.test.mjs` the cases of a bad number written field by field in
  the table `CRAFTED` — "fractional", "as text", "not a number", "infinite", "beyond the safe
  integers" — are made from one table of the fields and one of the kinds of bad value, as the table
  of the gear in the same file is made (`for (const [where, gearOf] of
  Object.entries(GEAR_PLACES_OF))`); each pair still gets its own named case, and no field or kind
  checked today is lost. Choice 10 holds, word for word: "The matrix of bad numbers is made from a
  table in `tests/sim/saved-game.test.mjs` alone; the bad numbers of
  `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game-spells.test.mjs` and
  `tests/sim/weapon-wear.test.mjs` stay as written."
- **Change:** `tests/sim/saved-game.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:36-36` To do ·
  `tests/sim/saved-game.test.mjs:3461-5060` the table CRAFTED and the table of the gear (lines at
  the plan's base; Slice 3 moves them, the declaration of CRAFTED finds them) ·
  `tests/sim/saved-game.test.mjs:5470-5540` the table NOT_COUNTS ·
  `tests/sim/saved-game.test.mjs:5912-5945` the case of the crafted document
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/saved-game.test.mjs`;
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3
