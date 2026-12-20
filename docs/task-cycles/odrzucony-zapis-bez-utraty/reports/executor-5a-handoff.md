# Handoff - executor of Slice 5a (`make-change`)

User's delegation: the person who started the cycle delegated intermediate choices to the orchestrator; no human answers questions in the cycle. Never label an answer as the human's approval.

- Worktree (work from its root): `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch `task/odrzucony-zapis-bez-utraty`. Slice base: `bfd0667bd595a7abf3359fde6946dc10601d01f8`. Your range runs from that base. Commit your work on this branch; commit paths explicitly (`git add <path>`), never `git add -A`; commit messages in English in the style of the repo log (`type: :emoji: text`); read `the author's git rules` before committing.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice", then `.the-way/task-cycle/change/slice.md` when its step comes; other files the method names only when the step that names them comes.
- Frozen task: `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md`; plan: `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md` (your section is copied below, word for word; read other parts of the plan only if the section sends you there). No spec.
- Trust boundary: YES for the change as a whole (the load of a saved game and the save route); irreversible operation: NO. The Foundation entries of rows 1 to 10 are already written (commit 872fcaaf); the agent's report on them, `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md`, lists the entries by identifier with their meaning: read it where your slice names a *Foundation entries* row. Find each entry by its heading in `foundations/decisions.md`, `foundations/invariants.md` and `foundations/glossary.md` (e.g. `rg -n '^## D-213' foundations/decisions.md`): the line ranges in the *Read* of the section are at the plan's base and have moved. The new invariant is `over-limit-game-state` (row 3), its test is written by Slice 10.
- Walk (WAY-406): no slice of this change shows the player anything new that the running game reaches in normal play; do not run the game in a browser. The full gate (`npm test` without a file) is NOT yours and is held back (it waits for a start signal); run only the focused checks your section's *Checks* names. The state of the foundation check: until the later slices make them pass, `python -B .the-way/elements/common/foundation_check.py` reports quotes of D-399 (`tests/account-storage.test.mjs`, `tests/http.test.mjs`) and D-386 (`tests/sim/team.test.mjs`) and, until Slice 10, the missing citation of `over-limit-game-state`; those errors are expected and are owned by Slices 14, 15, 7 and 10; any other error is yours to fix when your slice caused it.
- Your directory for working copies: `.runs/executor-5a/`. Working copies rule, word for word: An agent of the cycle that makes a working copy to check something - a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test - makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. Before the agent returns, each time it returns, it removes its copy and states in the report where each copy stood and that it was removed.
- `cycle.md` and the other files of the record directory (other handoffs and reports) are not yours to read unless named here.
- Report path (the report file is the input of the cycle's scripts; `task-cycle/remarks_check.py` reads it): `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-5a-report.md`. First line: your status. Include each check with command and exit code, the own-work check, **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (`none` is an answer). Return status, commits, one-line check result, report path.
- Write the report to the path under the worktree named above, never under the main checkout. Use only paths inside the worktree. The two tests of `tests/sim/saved-game-admitted.test.mjs` named in your section fail on purpose before and after your slice.
## Your slice (copied word for word from plan.md)

### Slice 5a — the check of programs moves out of `programs.ts` (added by the orchestrator after Slice 5's second fix)

- **Goal:** `src/browser/sim/programs.ts` holds 796 lines of code by the rule of size and the fix of
  Slice 5's finding N-1 needs about 32 more; no part can be split off the file except the checking of
  conditions and actions. This slice moves that checking — `checkAction`, the checking of conditions
  and of programs, the readings (`checkProgramBy` and the reading type), `ProgramCheckError` and what only
  they use — out of `src/browser/sim/programs.ts` into a new file of its own in `src/browser/sim/`
  (the name the agent chooses, e.g. `program-check.ts`), with no change of what any function checks
  or throws, no change of any test's expectations, and every import of the moved names changed to the
  new file (about 15 files; `programs.ts` may re-export nothing it did not export before). The new file
  enters the part `simulation` in `foundations/part_map.md` through `the-way-update-part-map`
  (its file `.the-way/elements/part-map/skill/SKILL.md`), and its trust-boundary row in
  `guidelines/testing.md` only if the file is one the part map names as a trust boundary. Each file
  stays under 800 lines of code (measured by the rule of size, as Choice 11 gives). Estimate of the
  move: about 300 lines out of `programs.ts`; the fix of N-1 that follows adds about 32. The two tests
  of `tests/sim/saved-game-admitted.test.mjs` that Slice 5's last fix committed failing stay failing here
  (the fix of N-1 makes them pass).
- **Change:** `src/browser/sim/programs.ts` · the new file of the check · the files that import the
  moved names (`src/browser/**`, `balance/**`, `tests/**` that import them) · `foundations/part_map.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` ·
  `.the-way/elements/part-map/skill/SKILL.md` · `foundations/part_map.md:35-66` simulation ·
  `foundations/invariants.md:1438-1447` function-and-file-size ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-5-fix2-report.md` (why the move) ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-slice-5-fix-report.md` finding N-1
- **Model:** same — a move of about 300 lines with imports in about 15 files and no change of behaviour.
- **Risk:** trust boundary — the check of programs is read by the load of the saved game
- **Checks:** `npm test -- tests/sim/previous-programs.test.mjs`; `npm test -- tests/sim/document-checks.test.mjs`;
  `npm test -- tests/quality/test_function_and_file_size.py`;
  `npm test -- tests/invariants/test_cross_part_imports.py`;
  `python -B .the-way/elements/common/foundation_check.py`; every test file that imported a moved name,
  run one at a time; `npm run` of the project's typecheck and lint scripts on the changed files if the project has them
- **Depends on:** Slice 5
