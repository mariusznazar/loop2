Status: done

# Report — Slice 2, one set of checking functions (make-change, slice)

Worktree `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch `task/odrzucony-zapis-bez-utraty`, base `9428641d`.

## Commit and files

One commit: `776c0599` refactor: :recycle: read a saved game and the programs of a previous save through one set of checking functions in a file of its own.

| File | Added / removed |
|---|---|
| `src/browser/sim/document-checks.ts` (new) | 47 / 0 |
| `tests/sim/document-checks.test.mjs` (new) | 151 / 0 |
| `src/browser/sim/saved-game.ts` | about 40 / 41 |
| `src/browser/sim/previous-programs.ts` | about 6 / 37 |
| `src/browser/sim/programs.ts` | 5 / 2 |
| `stryker.config.json` | 1 / 0 |
| `foundations/part_map.md` | 1 / 0 |
| `guidelines/coding.md` | 17 / 0 |

(whole range: 8 files, 269 insertions, 79 deletions.)

## What was done

- `document-checks.ts` holds `isPlainObject`, `ownData`, `hasExactKeys`, `listWithoutHoles`; each returns a type guard, `undefined` or a boolean and never throws; own keys through `Reflect.ownKeys`.
- `saved-game.ts`: `plainObject`, `own`, `fields`, `list` are thin forms over them (each `refuse()`s on a failure; `tripList` stays as it was, built on `list` and `fields`). `action` now reads through `checkAction(value, allowedResources(null))` followed by `matches(value, checked)`; the program of one rule is gone.
- `previous-programs.ts`: its four copies are gone; it imports the shared ones and still skips an item.
- `programs.ts`: `checkAction` exported with no change of what it checks; `allowedResources` exported too (see choices).
- Comments: over `loadSavedGame` "checked in this order"; over `earningLoop` "a `MapRun` of that character that goes on, as the loop's map run does (D-241)".
- Part map: `src/browser/sim/document-checks.ts` added to the trust boundary of `simulation` (the skill file `elements/part-map/skill/SKILL.md` and `decide_entry.md`, `write.md` read; the edit is a pattern of an existing field, no new entry).
- `guidelines/coding.md`: new rule `### Checking a document from outside` (row 12), before `### Reformatting commits`; *Decision* `none`, *Invariant* `none`, as the template allows for a rule that only says how to write code. Methods read: `product-guidelines/coding/template.md`, SKILL.md of maintain-coding-guidelines (partly: its preview, then the template and orchestrated mode; the interview steps do not apply to a cycle's author).
- `stryker.config.json`: `tests/sim/document-checks.test.mjs` added in order.

## Checks (command, exit code)

| Command | Exit |
|---|---|
| `npm test -- tests/sim/document-checks.test.mjs` with stubs returning wrong values (written first, seen failing on assertions) | 1 |
| `npm test -- tests/sim/document-checks.test.mjs` after the implementation (15 pass, 0 fail) | 0 |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 |
| `npm test -- tests/sim/previous-programs.test.mjs` | 0 |
| `npm test -- tests/invariants/test_simulation_inputs.py` | 0 |
| `npm test -- tests/invariants/test_simulation_isolation.py` | 0 |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1 (7 errors, all expected: D-399 quotes in `tests/account-storage.test.mjs:1569,1686,1774` and `tests/http.test.mjs:4619`; D-386 quotes `tests/sim/team.test.mjs:784,833`; missing citation of `over-limit-game-state`; plus the listed `previous-save-slot` line; none is caused by this slice) |
| `rg -U "in\s+this\s+order"` over `git ls-files` | prints `src/browser/sim/saved-game.ts:2037` |
| `rg -U "goes\s+on"` over `git ls-files` | prints `src/browser/sim/saved-game.ts:1682` (also 954, 1968, 2040) |
| `npx eslint` on the five touched code files (after the test fix) | 0 |
| `npx prettier --check` on the code files and `stryker.config.json` | 0 |

The first run of the new test after a first version used a sparse-array literal that ESLint rejects (`no-sparse-arrays`); it was changed to `delete middle[1]` and the test re-run (exit 0). The full gate was not run (not mine).

## Own-work check

Requirement most likely unmet: "No load and no reading changes what it admits" (Choice 4 and 5). Checks: the existing `saved-game.test.mjs` (action with a foreign key, actions of every kind, hostile documents) and `previous-programs.test.mjs` pass unchanged; the bodies of `plainObject`, `own`, `fields`, `list`, `isPlainObject`, `ownData`, `hasExactKeys`, `listWithoutHoles` are the former bodies moved. One behaviour in `action` was compared by reasoning: the former way wrapped the action in a program and ran `checkProgram(…, null)` then `matches` on the whole program; now `checkAction(value, allowedResources(null))` then `matches(value, checked)` on the action alone. The same `checkAction` reads the action in both ways, and a foreign key still fails `matches` (`fields` of the built action's keys).

Mutation in the head: `hasExactKeys` using `Object.keys` would pass inherited/symbol/hidden-key cases wrongly — covered by the symbol and non-enumerable and own `__proto__` cases; `listWithoutHoles` dropping the key count check — covered by the extra-key case and the hole cases; `ownData` taking inherited keys — covered. The reader's skip behaviour is held by the existing previous-programs tests.

## Walk (WAY-406)

The change alters no behaviour the player sees: no screen, answer or data changes; it moves code and exports one function. The handoff says not to run the game; none was run.

## Choices

1. `allowedResources` is exported from `programs.ts` beside `checkAction`, since `checkAction` takes the set of allowed resources and `checkProgram(value, null)` builds it with `allowedResources(null)`; the other way was a second copy of that set in `saved-game.ts`. Cost if wrong: one more export of `programs.ts`; nothing changes in what it checks.
2. `tripList` stays in `saved-game.ts` (it needs the data `ITEMS` and `identity`); it is thin over `list` and `fields`.
3. No `fields`-like function in the shared file: `fields` in `saved-game.ts` is `plainObject` + `hasExactKeys` + `own`, which is three shared calls; a shared `fields` would be a third form with no second user yet (`account-api.ts` moves in Slice 16).
4. *Decision* of the new rule in `coding.md` is `none` (the plan: "a guidelines discipline, no entry").
5. `node_modules` of the worktree did not exist; I ran `npm ci --no-audit --no-fund` in the worktree (33 s; the directory is ignored by git).

## Other places that state what changed

Searched (`git ls-files -z -- ':!.the-way' | xargs -0 rg -U`) for `program of one rule` / `ownData` / `listWithoutHoles` / `hasExactKeys` / `plainObject` / `isPlainObject`:
- `src/browser/account-api.ts:283,298,317,425,444` — its own `hasExactKeys` (inherited keys pass); named, not changed: Slice 16 owns it.
- `balance/overlay.mjs:33,42,51,63,77` — its own `isPlainObject` for the overlay of the balance instrument, a file of the author's balance tooling, not a document from outside the program; different and deliberately left; outside my *Change*, named.
- `guidelines/coding-simulation-module.md` table of files and `guidelines/testing.md:193` name `previous-programs.ts`; no statement there changed. `document-checks.ts` takes no row in `guidelines/coding-simulation-module.md` (a file added after an audit takes no row until the guidelines are refreshed); named as outside my *Change*.
- `guidelines/coding-saved-game.md` says "kolejność powodów" and what the load checks; unchanged by this slice, later slices own it.
- Code taken over: the four copies in `previous-programs.ts` and the four functions in `saved-game.ts` were merged in this slice into `document-checks.ts`; the copies had not drifted (same bodies; `ownData` in the reader returned `{value}` or `undefined`, `own` in the saved game refused).

## Reaches beyond the dispatch

`guidelines/coding-simulation-module.md` lines 25-45 (table of files) and `guidelines/testing.md:193`, to see whether a row names the new file; `rg` for `stryker`/`mutation-test-selection` in `tests/quality`; `.the-way/elements/part-map/skill/decide_entry.md` and `write.md` (named by the skill). `.runs/task-cycles/.../plan.md` lines 1-30 for the text of row 12 (the handoff names row 12 but does not copy it).

## Working copies

`.runs/executor-2/` held the logs of the focused runs; removed. No other copy was made.

## Unread material

- `foundations/decisions.md` D-401, D-351, `foundations/invariants.md` entries for simulation-isolation, simulation-inputs, save-version, previous-save-programs-reader, mutation-test-selection: not read whole by the entry; I read `mutation-test-selection` (lines 618-627) and relied on the test for the others. `guidelines/coding-saved-game.md` read lines 1-120 only; `guidelines/coding-simulation-module.md` lines 25-45 only; `guidelines/testing.md` lines 1-60 and a part of the rest (output cut). `.the-way/product-guidelines/coding/SKILL.md` read in its first lines only (output cut); template and orchestrated mode whole.
- `task.md` lines 33-34 and 123 read (the file's lines 30-36 and 123).

## Searches not found or unclear

- The text of row 12 is not in the handoff; found in `plan.md` line 29.
- The task's To do 6 says "says again": the two phrases were absent in the current comments; I wrote them back in the wording of the pre-`2807feea` text, not copied word for word.
- Choice 4 names `tripList` among the thin forms "built on" the shared functions; no shared `tripList` exists and none was made (choice 2).
