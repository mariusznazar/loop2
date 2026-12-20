PASS 3cc99126aae8dbe7f108b72f3a0f52cf6f050df4

# Review - Slice 14 (review-change): the database moves the stored save at a marked save

Range `ece896489689a4db35881b2aea444b805ecece1a..3cc99126` (one commit, `3cc99126`), worktree
`the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`; `git rev-parse HEAD` =
`3cc99126aae8dbe7f108b72f3a0f52cf6f050df4`, the head given. `.the-way` at the pinned
`fad4c659650a3cfa7fe161de0a5dcd2e400fcc6f` (equal to the gitlink). Files: `src/server/database.ts`
(+13 -5), `tests/account-storage.test.mjs` (+135 -3).

Counts: blocking 0, Minor 4, out of scope 0 (2 lines under Declined to judge).

## What the change does, checked against the slice and the task

- Choice 3 / D-399 second paragraph / D-435 / `previous-save-slot`: `writeSavedGame`
  (`src/server/database.ts:814-818`) calls `movePreviousSave` once, after the block, outdated and
  conflict refusals, when a save is stored and either its version is higher or
  `save.afterRefusedLoad === true`. With no stored save nothing moves (the `stored &&` guard; the
  SQL `INSERT ... SELECT` would copy no row anyway). The move is the existing SQL copy, so the
  server reads nothing of the game (D-07, D-210). It replaces what the slot held (`ON CONFLICT ... DO
  UPDATE`). This agrees with the binding sentences of D-399, D-435 and the invariant.
- Choice 8: `database.ts` imports only `writeFailure`/`ReasonedFailure` from `log-line.js` and has no
  `writeEvent`; the marked move writes no business event, like the move at a higher version.
- D-204 (the cycle's third sentence): the field is optional (`afterRefusedLoad?: boolean`,
  `database.ts:109`), missing reads as unmarked, and a value that is not a boolean throws
  `Invalid saved game` in the same guard as `version`, `basedOn` and `game` (`database.ts:794-796`).
  The executor's concern 1 (optional and not required) agrees with D-204's "reads a missing
  `afterRefusedLoad` as `false`". It is no finding.
- Choice 11: the size run reports `0 functions and files over a threshold in 616 files`. The
  executor's count of 799 code lines out of 800 was not recounted separately.
- The test cases the slice lists: a first marked save moves nothing; a marked save moves a stored
  save of the same version, and one of a lower version than the incoming save, replacing what the
  previous save held (`tests/account-storage.test.mjs:1638`); a marked save replaces a previous save
  of a higher version than the stored one (`:1683`, D-399's `complies:` example); a marked save
  refused as conflict, outdated or blocked moves nothing (`:1733`). All three are marked
  `invariant: previous-save-slot`. The `decision:` lines quote the new D-399 and D-206 sentences
  word for word, and the foundation check now reports only `tests/http.test.mjs:4619` (Slice 15's,
  expected).
- Trust boundary: the only caller that takes input from outside, the route
  (`src/server/account-routes.ts:525-529`), still builds the `SaveRequest` as an object literal of
  three fields, so nothing a request body holds reaches the new field in this slice. The new guard
  reads the property with `typeof`, which cannot throw on any value. `Invalid saved game` is the
  method's intended throw for a caller that breaks the contract, as for the other three fields.
  Inherited keys, `__proto__`, holes and accessors cannot reach `writeSavedGame` while the route
  passes a literal. Whether the route refuses before calling belongs to Slice 15 (see Declined to
  judge).

## Findings

### Critical

none

### Important

none

### Minor

1. **An explicit `afterRefusedLoad: false` over a stored save is never tested; reading "the field is
   present" as "marked" passes every test.** Place: `src/server/database.ts:816`
   (`save.afterRefusedLoad === true`) and the new cases in `tests/account-storage.test.mjs:1638-1766`.
   What is wrong: the only call with an explicit `false` (`:1687`, the default parameter of the
   second new case) goes either to an account with no stored save or with a higher version, which
   moves anyway. No case sends `false` over a stored save of the same version. Why it matters:
   Slice 15's route reads a missing field as `false`. If it hands that `false` on, every autosave
   reaches this condition with `false`. The mutation `save.afterRefusedLoad !== undefined` would then
   overwrite the previous save at every autosave, which is the very way the task's *Context*
   rejected. Evidence: the mutation `=== true` -> `!== undefined` applied in a working copy of the
   head, `npm test -- tests/account-storage.test.mjs` exit 0, 98 pass. The positive control (the
   disjunct replaced by `false`) failed 2 cases, so the harness detects a broken move. The part "an
   unmarked save of the same version moves nothing" of D-399 does have a test, with the field
   absent (`:1568`), so this is broader coverage, not a missing test of a binding part. Slice 15's
   HTTP case "an unmarked save of the same version moving nothing" holds it end to end only if the
   route passes `false` rather than omitting the field. One more pair in the second new case (a
   `false` save over the stored v1 save, expecting the previous save unchanged) would hold it here.
2. **The new refusal of a non-boolean mark at `writeSavedGame` has no case.** Place:
   `src/server/database.ts:795-796` and the table of unusable fields at
   `tests/account-storage.test.mjs:1537-1549`, which lists a case for each of the other three fields
   and none for `afterRefusedLoad`. Why it matters: D-204's `violates:` example "a body whose
   `afterRefusedLoad` is `"true"` or `1` stored as a save" is guarded at the database only by this
   line. If the guard is dropped, such a value is stored as an unmarked save. Evidence: removing the
   two guard lines in a working copy, `npm test -- tests/account-storage.test.mjs` exit 0, 98 pass.
   Slice 15's 400 case guards the route. A row `["a mark that is not a boolean", { version: 1,
   basedOn: 1, game: "{}", afterRefusedLoad: "true" }]` in the existing table would close it here.
3. **Two test titles now read wrong against the new rule.** Place:
   `tests/account-storage.test.mjs:1568` ("... and a first or same-version save moves nothing") with
   its message at `:1590` ("a save of the same version moves nothing"). Since this slice, a marked
   save of the same version does move. The title and message should say "unmarked", as the reworded
   D-399 quote above them does. Also `:1683`: its title says "an unmarked save of the same version
   moves nothing", but the step it names (`:1700-1710`) is a first save after the reset (no stored
   save, version 1 against a previous save of version 2). The comment at `:1700-1701` says so
   correctly, and the title does not. Why it matters: a later reader takes the titles for the rule
   the cases hold.
4. **The executor recorded no failing run of the invariant case "a marked save refused as blocked,
   outdated or conflicting moves nothing" (`:1733`).** It passed on the base, and the method
   (`.the-way/task-cycle/change/SKILL.md:132-135`) asks that an invariant's test be seen failing
   once, by breaking the behaviour for a moment. The executor's report says it passed on the base
   and stops there. Evidence that it does catch the break: in a working copy, a marked move inserted
   before the refusals (right after `readSavedGame`) made exactly that case fail
   (`npm test -- tests/account-storage.test.mjs` exit 1, 97 pass, 1 fail). Nothing to change in the
   code. The record of the slice lacks the run, and this review supplies it.

## Declined to judge

- What `saveFields` and the route of `PUT /api/saved-game` pass for the mark: whether they refuse
  a non-boolean with 400 before `writeSavedGame` could throw (a 500), and whether they omit the field
  or pass `false`. This is Slice 15 (`plan.md` Slice 15), outside this slice's range.
- Making the field required in `SaveRequest`: the plan leaves the route to Slice 15, and D-204
  admits the absent field. Not judged here beyond agreeing that optional matches D-204.

## Checks

| Check | Where | Exit | Result |
|---|---|---|---|
| `npm test -- tests/account-storage.test.mjs` | working copy of `3cc99126` | 0 | 98 pass, 0 fail (22 s) |
| same, mutation `save.afterRefusedLoad === true` -> `!== undefined` | working copy | 0 | 98 pass: the mutation survives (Minor 1) |
| same, the guard of a non-boolean mark removed | working copy | 0 | 98 pass: the mutation survives (Minor 2) |
| same, the mark disjunct replaced by `false` (positive control) | working copy | 1 | the two new move cases fail |
| same, a marked move inserted before the refusals | working copy | 1 | "a marked save refused as blocked, outdated or conflicting moves nothing" fails (Minor 4) |
| `npm test -- tests/quality/test_function_and_file_size.py` | working copy | 0 | 2 tests OK |
| `node tests/quality/eslint-size-rules.mjs` | working copy | 0 | 0 functions and files over a threshold in 616 files |
| `npx prettier --check src/server/database.ts tests/account-storage.test.mjs` | working copy | 0 | formatted |
| `npx eslint src/server/database.ts tests/account-storage.test.mjs` | working copy | 0 | no report |
| `python -B .the-way/elements/common/foundation_check.py` | reviewed worktree (read-only check) | 1 | 1 error: `tests/http.test.mjs:4619` quotes D-399 in no binding sentence, Slice 15's file, expected by the handoff; the three quotes of `tests/account-storage.test.mjs` now pass |
| Repeat of the executor's search for other statements of the move rule: `git grep -n -i -E "higher version\|wyższ… wersj\|previous slot\|becomes the previous save\|only at an accepted save" -- ':!.the-way' ':!foundations'` | reviewed worktree | 0 | only `tests/http.test.mjs:4619` (Slice 15) and the titles of Minor 3 state the old rule; the comments in `src/browser/account-api.ts:127,165` do not state the move rule |

Not run: the full `npm test` (held back by the handoff, the cycle's own run). No check ran longer
than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-204 (3871-3915), D-206 (3946-4010), D-399 (4348-4363), D-400
  (4365-4380), D-401 (4382-4399), D-402 (4401-4416), and D-435's binding sentence and fields
  (3047-3068), read whole. These are the entries rows 4, 5 and 6 and the cycle's D-204 sentence
  write or change, which the code must agree with.
- `foundations/glossary.md:273-277` ("previous save", row 6).
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md:518-557` (Slice 15), to judge what the route
  will hand to the new field (Minor 1, Declined to judge).
- `src/server/account-routes.ts:490-549` (the save route, the trust boundary's caller).
- `.the-way/task-cycle/change/SKILL.md:125-154`, for the rules on the `decision:` line and the
  invariant test seen failing (Minor 4).
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md`, whole, for rows 4-6.

## Working copies

- `.runs/review-slice-14/head`: a
  detached `git worktree` of `3cc99126`, with `node_modules` as a junction to the reviewed
  worktree's. The mutations were made there and reverted after each run. The junction was removed
  first, so the target stayed intact, then the worktree was removed with `git worktree remove
  --force` and the directory `.runs/review-slice-14/` deleted. None remains, and the reviewed
  worktree's status is clean.

## Unread material

- `tests/account-storage.test.mjs:1522-1840`: read 1500-1640, 1768-1847 and the new cases through
  the diff. The lines between the diff hunks and 1640 were read as the diff shows them.
- Everything else the dispatch names was read whole: the method, the executor's handoff and report,
  `task.md` (whole, beyond lines 29 and 48-53), `guidelines/testing.md`, `guidelines/coding.md`,
  `guidelines/coding-database-access.md`, D-210, D-209, D-07, `player-save-isolation`,
  `function-and-file-size`, `previous-save-slot`, and `tests/account-storage.test.mjs:1-120`.

## Searches not found or unclear

- Unclear: the plan's "a higher-than-stored version" in the list of cases. I read it as the previous
  save holding a version higher than the stored one, as D-399's `complies:` example gives, and as
  the executor did. The case at `:1683` holds it.
- Not found: any test in the repository that sends `afterRefusedLoad` as anything but `true`,
  `false` or absent (`git grep afterRefusedLoad -- tests`: only the three new cases).
