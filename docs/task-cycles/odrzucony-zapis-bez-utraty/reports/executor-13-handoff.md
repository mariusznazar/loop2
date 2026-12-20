# Handoff - executor of Slice 13 (`make-change`)

User's delegation: the person who started the cycle delegated intermediate choices to the orchestrator; no human answers questions in the cycle. Never label an answer as the human's approval.

- Worktree (work from its root): `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch `task/odrzucony-zapis-bez-utraty`. Slice base: `5629b0d9a7db67ab69a14e6050240cd70a4a94ba`. Your range runs from that base. Commit your work on this branch; commit paths explicitly (`git add <path>`), never `git add -A`; commit messages in English in the style of the repo log (`type: :emoji: text`); read `the author's git rules` before committing.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice", then `.the-way/task-cycle/change/slice.md` when its step comes; other files the method names only when the step that names them comes.
- Frozen task: `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md`; plan: `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md` (your section is copied below, word for word; read other parts of the plan only if the section sends you there). No spec.
- Trust boundary: YES for the change as a whole (the load of a saved game and the save route); irreversible operation: NO. The Foundation entries of rows 1 to 10 are already written (commit 872fcaaf); the agent's report on them, `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md`, lists the entries by identifier with their meaning: read it where your slice names a *Foundation entries* row. Find each entry by its heading in `foundations/decisions.md`, `foundations/invariants.md` and `foundations/glossary.md` (e.g. `rg -n '^## D-213' foundations/decisions.md`): the line ranges in the *Read* of the section are at the plan's base and have moved. The new invariant is `over-limit-game-state` (row 3), its test is written by Slice 10.
- Walk (WAY-406): no slice of this change shows the player anything new that the running game reaches in normal play; do not run the game in a browser. The full gate (`npm test` without a file) is NOT yours and is held back (it waits for a start signal); run only the focused checks your section's *Checks* names. The state of the foundation check: until the later slices make them pass, `python -B .the-way/elements/common/foundation_check.py` reports quotes of D-399 (`tests/account-storage.test.mjs`, `tests/http.test.mjs`) and D-386 (`tests/sim/team.test.mjs`) and, until Slice 10, the missing citation of `over-limit-game-state`; those errors are expected and are owned by Slices 14, 15, 7 and 10; any other error is yours to fix when your slice caused it.
- Your directory for working copies: `.runs/executor-13/`. Working copies rule, word for word: An agent of the cycle that makes a working copy to check something - a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test - makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. Before the agent returns, each time it returns, it removes its copy and states in the report where each copy stood and that it was removed.
- `cycle.md` and the other files of the record directory (other handoffs and reports) are not yours to read unless named here.
- Report path (the report file is the input of the cycle's scripts; `task-cycle/remarks_check.py` reads it): `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-13-report.md`. First line: your status. Include each check with command and exit code, the own-work check, **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (`none` is an answer). Return status, commits, one-line check result, report path.
- Write the report to the path under the worktree named above, never under the main checkout; use only paths inside the worktree.
- Since the plan was written: Slice 5's fixes restored eight refusals of fields of one document that read no game data (a rank only in a tree the Understanding holds, a damage-less "Załóż", the broken-weapon mark only on a strike, the place of a turn without a creature action, a move's step of one tile, the deposit within the bring plan, an earning loop only on a map its character completed, a report line with no minute only as an open-game stop) and kept D-403 and the check of the count of pieces against the places they stand in. The cases that guard those STAY. Only a case that fails because it expects the refusal of a state that today's rules or data would not make (a check against the data) is removed or keeps its loading half; a case that fails for another reason is a fault you name in your report. A program's condition number and place are read by type and name at the load (D-376, as amended). Slice 5's reports (`reports/executor-5-report.md`, `-fix-report.md`, `-fix2-report.md`, `-fix3-report.md`, `-fix4-report.md`) say which refusals the load keeps and drops; read them where your section names the load's refusals. Slice 6 (report `reports/executor-6-report.md`) already removed 57 cases from `tests/sim/saved-game.test.mjs`.
- Slice 12 (report `reports/executor-12-report.md`, commit 5629b0d9) made `tests/view/over-limit-lines.test.mjs` and hardened `chest-lines.ts` and `gear-lines.ts` (`wearWords`); its report names `nameAndLeft` and `pieceNumbers` of `gear-lines.ts` as having the same defect: they are now part of your section.
## Your slice (copied word for word from plan.md)

### Slice 13 — the end-of-run window and the cells of the body bear a state above its limits

- **Goal:** `src/browser/view/end-window-lines.ts` (the uses of the resurrection left after a death,
  `BALANCE.resurrectionUses - settlement.usesSpent`, gives a negative number) and
  `src/browser/view/body-row.ts` (the bar and the number of nature energy against
  `BALANCE.natureEnergy.max`) give no negative number and no value out of their type for a state
  above a limit of the data; a state above a limit reads as full or exhausted (D-386 as Foundation
  entries, row 2 writes it). Their cases go into `tests/view/over-limit-lines.test.mjs`, which Slice
  12 made, written first and seen failing. Added by the orchestrator after Slice 12's report: the same
  defect in `nameAndLeft` and `pieceNumbers` of `src/browser/view/gear-lines.ts` (a kept-piece item worn past
  its limit gives a negative number), which Slice 12's agent named and did not change: they get the same
  treatment and their cases go into the same test file.
- **Change:** `src/browser/view/end-window-lines.ts` · `src/browser/view/body-row.ts` ·
  `src/browser/view/gear-lines.ts` · `tests/view/over-limit-lines.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:31-31` To do · Foundation entries, row 2 ·
  `tests/view/end-window-lines.test.mjs:1-120` the helpers and the first cases ·
  `tests/view/body-row.test.mjs:1-120` the helpers and the first cases
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/over-limit-lines.test.mjs` (written first);
  `npm test -- tests/view/end-window-lines.test.mjs`; `npm test -- tests/view/body-row.test.mjs`
- **Depends on:** Slice 12

Rows of the task's *Settlements to record* that the section above names:
- row 2 — Limitów balansu pilnuje symulacja w chwili ruchu; stan ponad limitem z danych znaczy pełne albo wyczerpane, a zużyte użycia wskrzeszenia ponad liczbę z danych dają zero pozostałych, nie odmowę.
