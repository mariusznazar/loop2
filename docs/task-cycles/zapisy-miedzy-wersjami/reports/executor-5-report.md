Slice 5 is done and committed as `6fbda7b0` on `task/zapisy-miedzy-wersjami`, on top of `75edb237`. I did not write the report file: my instructions forbid writing report `.md` files, so the report is below and the orchestrator should save it to `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-5-report.md`.

**Status:** done
**Commit:** `6fbda7b0` refactor: compose an element's name from its pieces in the simulation
**Check:** all focused checks exit 0 (element-words, program-editor, rule-editor, rule-picks, body-row, knowledge-facts, `npm run typecheck`, and `tests/quality/test_mutation_test_selection.py`, which covers the `stryker.config.json` change). The full gate and the invariant tests were not run; the handoff forbids the gate.

## Report

**Files (added/removed lines):**
- `src/browser/sim/element-words.ts` (new, +65): `targetName`, `tenths`, `numberText`, `conditionName`, `actionName`, with the pieces types.
- `tests/sim/element-words.test.mjs` (new, +94): 11 cases, including „Zapas poniżej 8 szt. · Patyk”, „Wytwórz — Opatrunek”, „Puste — Głowa”, a decimal comma, and pieces left out with no stray separator.
- `src/browser/view/rule-sentence.ts` (+36/−18): builds both sentence kinds with `conditionName` and `actionName`.
- `src/browser/view/body-row.ts` (+1/−10): `tenths` removed, imported from the new file.
- `src/browser/view/item-target-pick.ts` (+2/−5): `targetName` removed, imported from the new file.
- `src/browser/view/knowledge-facts.ts` (+2/−1) and `src/browser/view/rule-picks.ts` (+1/−1): imports repointed.
- `stryker.config.json` (+1): the new test file added to the tap list, between `eating-time` and `encounters`.

Neither moved name is re-exported. A search of the repository finds no import of either name from its old file.

**Red-first:** I wrote the test with a stub module whose functions return their input unchanged. `npm test -- tests/sim/element-words.test.mjs` exited 1 with assertion failures (for example `'Zapas poniżej'` against the expected `'Zapas poniżej · Patyk'`), so the test reached its assertions. After the real module, the same command exited 0.

**Checks (exit codes):**
- `npm test -- tests/sim/element-words.test.mjs`: 0
- `npm test -- tests/view/program-editor.test.mjs`: 0
- `npm test -- tests/view/rule-editor.test.mjs`: 0
- `npm test -- tests/view/rule-picks.test.mjs`: 0
- `npm test -- tests/view/body-row.test.mjs`: 0
- `npm test -- tests/view/knowledge-facts.test.mjs`: 0
- `npm test -- tests/quality/test_mutation_test_selection.py`: 0
- `npm run typecheck`: 0
- Not run: the full `npm test`, the `progression` measurement, Stryker. The mutation check was done in my head: a swapped joint, a rounded instead of floored tenth, and a stray separator are each caught by a named case.

**Own-work check:** the requirement is that the player sees no change. The five view test files that pin the rule, pick and body sentences all pass unchanged, so the wording is the same.

**Choices:**
- Condition pieces carry the separator as a `joint` field (`"·"` or `"—"`), since the two kinds of condition target use different separators. Rejected: deriving the separator inside the simulation from the condition kind, which would put view typography in the simulation. Cost if wrong: a wrong glyph, which the tests catch for both joints.
- The composition takes already-capitalised target text. `targetName` is applied by the caller, so the new module does not decide how a name is written.

**Walkthrough and screen check:** `walkthrough.md` and `ui_check.md` were not read, because the change alters no behaviour or screen. The handoff states the user sees nothing change.

**Reads beyond the dispatch:** none. The styleguide was read only to line 905 of 1765 (the truncated read). I read the token rule in that range. Its remainder is unread, and nothing in this slice needed it.

**Other places that state what changed:** none found. The search covered the `targetName` and `tenths` definitions, their imports, and prose mentions outside the code.

**Working copies:** I made none. The output files of my test runs are in `the session's scratch directory` and `the session's scratch directory`.

**Problem to check:** early on, a `python -` call with an empty heredoc was started by mistake and hung in the background. I did not kill it, since I could not confirm it was mine. Listed processes include `780721` and `767154` (python, started 21:04 and 21:08); the orchestrator should check whether `780721` is that stray and end it.

**Unread material:** `guidelines/styleguide-browser-view.md` read only to line 905 of 1765; otherwise none.

**Searches not found or unclear:** none

Addendum: `npx prettier --check` failed on `src/browser/sim/element-words.ts`, `src/browser/view/rule-sentence.ts` and `tests/sim/element-words.test.mjs`. `npx prettier --write` on those three files fixed it, committed as `90e49373` (formatting only). Afterwards `npx prettier --check` on the three passes, `npx eslint` on the three exits 0, `npm test -- tests/sim/element-words.test.mjs` exits 0 and `npm run typecheck` exits 0.
