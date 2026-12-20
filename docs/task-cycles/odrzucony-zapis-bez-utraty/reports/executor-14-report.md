Status: done with concerns

# Report — Slice 14 (make-change, executor): the database moves the stored save at a marked save

Worktree: `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch `task/odrzucony-zapis-bez-utraty`. Slice base `ece89648`.

## Commit and files changed

- Commit `3cc99126` — `feat: :sparkles: move the stored saved game state to the previous save at an accepted save marked as the first after a refused load, whatever the version` (author e-mail of the repo's private config, as the repo's rule gives).
- `src/server/database.ts`: 13 lines added, 5 removed.
- `tests/account-storage.test.mjs`: 135 lines added, 3 removed (three `decision:` quotes of D-399 and D-209 reworded, four new cases, prettier applied to my lines only).

Concerns (for the orchestrator):
1. The field is optional in the type (`afterRefusedLoad?: boolean`), not required. Reason: `writeSavedGame` has other callers that send no mark (`src/server/account-routes.ts:525`, `src/server/account-database-check.ts:56`, `tests/deploy/test_restore_trial.py:328`, and about 25 test calls); a required field would break their compile and their runtime until Slice 15. The route in Slice 15 reads a missing field as `false` (D-204), so a missing field here reads as `false` too. Cost if wrong: the type would be tightened in Slice 15 together with the route.
2. The size budget is tight. The file limit (D-425, `tests/quality/eslint-size-rules.mjs`, 800) counts code lines without comments and blank lines: 793 before, 799 after. The handoff's "793" is that count; the raw file is 998 lines, which is not over the rule. The size test passes.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/account-storage.test.mjs`, on the base `database.ts` with the new tests (red run) | 1 | 2 new cases failed on the expected assertion: the previous save is `null` where the marked save should have moved the stored save (`tests/account-storage.test.mjs` the first new case, and the second new case, which expects `{"fresh":1}` and got `{"newer":2}`). The third new case (refusals) passed on the base: it guards that a refused marked save moves nothing, which the base also does. |
| `npm test -- tests/account-storage.test.mjs` with the change | 0 | 98 pass, 0 fail |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests OK (run before and after the change) |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 1 error: `tests/http.test.mjs:4619` quotes D-399 which no binding sentence holds — Slice 15's file, expected by the handoff. The three account-storage quotes that failed before my edits now pass. |
| `npx prettier --check src/server/database.ts tests/account-storage.test.mjs` | 0 | all files formatted |

Not run: the full `npm test` (held back by the handoff, the cycle's run). The `test_function_and_file_size.py` check ran on the same files as the slice's own Checks. No check was run in a working copy.

Invariant test: `previous-save-slot` on the three new cases (`// invariant: previous-save-slot`), red run and green run as above.

## Own-work check

- Requirement most likely unmet: Choice 3 — "the stored saved game state moves to the previous save when the save's version is higher than the stored one or the save carries `afterRefusedLoad: true`, once, whatever the stored version; with no stored saved game state nothing moves", and a refused save moves nothing. Check: the new cases in `tests/account-storage.test.mjs` (a marked first save, a marked save of the same version, a marked save over a lower stored version, a marked save over a previous save of a higher version, a marked save refused as conflict, outdated and blocked). Result: green, 98 pass; the red run above shows the marked move was missing before the change.
- Requirement: Choice 8 — the move at a marked save writes no business event. Check: `writeSavedGame` gained no `writeEvent` call; the move is the existing `movePreviousSave`, a SQL copy inside the same transaction. Not separately tested; read in the diff.
- The "once" rule: one call to `movePreviousSave` in the transaction, guarded by one condition. Checked by reading the code and by the case where a higher version and a mark arrive together (it is one call, no second move).

## Other places that state what changed

Search: `git ls-files -z -- ':!.the-way' | xargs -0 rg -n "previous save|poprzedni… zapis|previous slot"` over `src`, `tests`, `guidelines`, `scripts`, and the foundation files; then the foundation-check results.

- `src/server/database.ts` comment above `writeSavedGame` (the move comment at the move's condition): changed in this slice (the sentence now names the marked save, D-399).
- `foundations/glossary.md:275`, `foundations/invariants.md:1380` (`previous-save-slot`), `foundations/decisions.md` D-399/D-206/D-204: already written by the foundation step (commit `872fcaaf`); not changed here.
- `src/server/account-routes.ts:556` and the comment at `:107`/`:151`: they state the previous-save route, not the move; not changed (Slice 15 owns the route).
- `.claude/skills/loop2-deploy/SKILL.md:573-619` and `troubleshooting.md`: they describe the privilege and the reset, not the move at a marked save; not changed, no statement of the old move rule found.
- `guidelines/testing.md`, `guidelines/coding-saved-game.md`: no sentence of the move rule found by the search; the trust-boundary text is Slices 1 and 5's.
- `tests/http.test.mjs:4619` quotes the old D-399 sentence: named, left for Slice 15 (the foundation check shows it).

## Unread material

- `tests/account-storage.test.mjs:1-120` (the helpers): not read whole; the new cases use the helpers `fixture`, `storedSave`, `savedGameCount`, `storedPreviousSave` as the neighbouring cases do, and the green run passes.
- `foundations/invariants.md:1008-1017` (`player-save-isolation`) and `:1438-1447` (`function-and-file-size`): not read whole; the size rule was read through `guidelines/coding.md` (`### Size of a function and a file`) and D-425's text in `foundations/decisions.md`.
- D-209, D-210, D-07, D-204 (whole entries): not read whole; read only the sentences the quotes need, by grep. D-399, D-206 (its paragraph on the refused-load save), D-402 (the reset) and `task.md` lines 25–57 were read.
- `tests/quality/test_function_and_file_size.py`: not read; its check ran.

## Searches not found or unclear

- Unclear: whether `writeSavedGame` should throw on a missing `afterRefusedLoad`, as the plan's "checks beside `version`, `basedOn` and `game`" could read. I chose "missing is false, non-boolean is refused" (see concern 1). The orchestrator may prefer a required field.
- Not found: any other statement of the move rule outside the foundation (see Other places).

## Choices made

- Optional `afterRefusedLoad?: boolean`, missing reads as `false`, a non-boolean value throws `Invalid saved game` in the same guard as `version`, `basedOn` and `game`. Rejected: a required field (breaks the other callers and the route until Slice 15). Cost if wrong: one type change in Slice 15.
- The third test case reads the plan's list "a stored save of the same, a lower-than-incoming and a higher-than-stored version" as: the stored version equal to the save's, lower than the save's, and a previous save of a version higher than the stored one (reached by a reset, then a version-1 save) that the marked move replaces. Cost if wrong: one case to adjust.
- The decision quotes in the new cases: the first sentence of D-399's marked paragraph and the sentence of D-206 on the refused-load save, quoted as the binding text stands.

## Working copies

- `.runs/executor-14/` (inside the worktree): held the pre-change `database.ts` copy, the base copy of the test file, the prettier output, and the red/green/foundation/size run logs. Removed before this report; the results are in the table above.
- One log under the system temp directory (the size run before the change) was removed as well.

## Walk

No walk: the change alters no behaviour a user sees. The route does not send the mark until Slice 15, so the running product is unchanged by this slice.

## Defects left uncorrected

- none
