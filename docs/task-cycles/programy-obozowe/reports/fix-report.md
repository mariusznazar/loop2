# Fix report: findings of the review of the whole change (`programy-obozowe`)

## Status

`done`. Fix range `5f49d350..6a2ed802`, one commit, not pushed. No product code changed: the fix is tests, one foundation entry and one guideline.

Files, added/removed:

- `foundations/decisions.md` +3/-3
- `guidelines/coding-browser-module.md` +4/-3
- `tests/sim/camp-programs.test.mjs` +83/-2
- `tests/view/camp-programs.test.mjs` +38/-2

## Findings

The red check broke one line at a time in the built files under `dist/` (not in the source), ran `node --test --test-reporter=tap tests/sim/camp-programs.test.mjs tests/view/camp-programs.test.mjs` and put the line back; the restored run exits 0.

1. **D-384, the first map program on the screen of a map run: fixed.** New test in `tests/view/camp-programs.test.mjs`, „the panel of a map run gives way to the first map program, never to a camp program before it”: `nextShown` with a camp program first on the list, after „Usuń” during the run, after „Zakończ”, and for a copy with no map run. With `state.programs[0].id` put back: exit 1.
2. **D-170, assigning during an earning loop: fixed.** New test in `tests/sim/camp-programs.test.mjs`, „an assignment made during an earning loop leaves the loop and its copy as they were”. With the throw for a character in a loop put into `pickProgram`, exit 1; into `pickCampProgram`, exit 1.
3. **D-446, the layout of the two lists: fixed** in *Verification*, as the finding asks. The added examples, word for word:
   - complies: „the two select lists in two columns of equal width in the computer layout and in one column in the phone layout”
   - violates: „the two select lists one under the other in the computer layout, or side by side in the phone layout”
4. **The boundary of the screen Postać in the guideline: fixed.** `guidelines/coding-browser-module.md` gives `onPickProgram` and `onPickCampProgram`, what they carry, and that the entry passes them through `act`.
5. **Weak spots of the tests: fixed**, each mutant now exits 1:
   - `some` to `every` in `knowsCampAction`: „Nowy program obozowy” is asserted with „Zjedz” as the one camp action known;
   - `program.groups.every` to `some`: a map action, a map condition of a rule and a map condition of the group are refused in the second rule group, and a camp rule is taken there;
   - `{ ...state.campPrograms }` to `{}`: two characters hold a camp program each, and taking one away leaves the other;
   - the conditions in `reset-scope.ts` to `true`, each apart: „Skrzynka” alone and „Mapy” alone keep both assignments. **One part contested:** „Odkrycia” alone does not keep them, and should not. `src/browser/sim/reset-scope.ts:34-36` ticks „Postacie” with it, so the characters and their assignments go. No assertion that they stay was written;
   - the condition in `programActionDef` to `false`: the three descriptions of the camp are asserted, and that „Zjedz” and „Zasil” keep theirs.
6. **The cited invariant: fixed**, `save-version` in place of `saved-game-reader`.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm run build`, `npm run typecheck` | 0 | |
| `node --test … tests/sim/camp-programs.test.mjs tests/view/camp-programs.test.mjs` | 0 | 35 pass, 0 fail |
| the same with each of nine broken lines | 1 each | as given above |
| `node --test … ` `tests/sim/reset-scope`, `tests/sim/program-list`, `tests/view/program-panel`, `tests/view/page-programs`, `tests/view/character-screen` | 0 | 167 pass, 0 fail |
| `npx eslint tests/sim tests/view` | 0 | clean |
| `npx prettier --check` on the two test files | 0 | clean |
| `npm test -- tests/quality/<file>` for `test_guideline_tables.py`, `test_function_and_file_size.py`, `test_styleguide_length.py` | 0 each | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |

No check ran longer than 15 minutes. **Not run:** the full gate (forbidden by the handoff); Stryker, since no source of the simulation changed and the reviewer's mutants were broken by hand; the rest of the suites, whose subject the fix does not touch; the browser, as a fix repeats no walk.

**Own-work check.** Most likely unmet: that the new tests really hold what the review found, not a neighbour of it. The nine broken lines are the check, each applied alone, and each failed the test written for it.

**Foundation entry.** D-446, mark `the cycle's`: no test holds how the two lists of programs stand to each other, so an agent compares it. Po polsku: żaden test nie sprawdza układu obu list programów, więc porównuje go agent.

**Reaches beyond the dispatch:** none. **Choice:** finding 1 is held on the pure function `nextShown` and not on the drawn panel; the cost if wrong is that the wiring of the panel to it is held only by the older tests of D-384.

**Other places that state what changed:** I searched `guidelines`, `foundations` and `.claude/skills` for `createCharacterScreen({`: only the changed line. **Defects left uncorrected:** none. **Unread material:** `review-whole-report.md` and `review-whole-handoff.md`, not named for me. **Searches not found or unclear:** none.

**Working copies:** `.runs/author/` (two scripts), removed. The probe `review-whole-mutants.diff` is the reviewer's and was not applied to the tree.
