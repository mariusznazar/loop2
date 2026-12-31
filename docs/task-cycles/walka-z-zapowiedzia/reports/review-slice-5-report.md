PASS 4610e12a31e013a4e44bcc044f37d15b48067ff0

# Review of Slice 5 — the action „Kopnij w łapę” is gone

Range `9bb553ebc..4610e12a3` (one commit, 10 files). HEAD confirmed equal to the head.

## Findings

Critical: none. Important: none. Minor: none.

What was checked and holds:

- Goal: in `src/`, `kickPaw` stands only in the row `actions: { kickPaw: { became: "kick" } }` of `src/browser/sim/data/former-names.ts`. The type, the closed lists, the price, the noun, the data row and the movement are removed. „Kopnij w łapę” stands in `src/` also in comments of `combat.ts` (Declined to judge).
- D-549 and former-identifiers: the action leaves a `became` row, and the register of `tests/sim/former-names.test.mjs` already lists `kickPaw`. The only change to that invariant test is one added case and its header line; no check is weakened.
- The new test: its `decision: D-1244` line quotes the binding sentence word for word. It drives `carriedFunctions` and `carriedPrograms`, and its expected value is written out in the test. The author saw it fail before the change; I did not repeat that.
- Trust boundary: `checkAction` refuses `kickPaw`, `__proto__` and `toString` as kinds, even when the kind is in the `allowed` set. The former-name lookup answers own keys only, so the last two come back as `gone`. The changes in `program-check.ts` and `types.ts` are the removal of the member alone.
- Irreversible operation: nothing in the range carries or writes a saved game. `SAVED_GAME_VERSION` and the carry code are unchanged.
- Removed movement: the imports, constants and type that only `KICKS_PAW` used went with it, and the header comment of the file agrees. The build (type check included), ESLint and Prettier pass.
- Walk in the author's report: its cases follow items 10 and 16 of the task, its judgment that a user sees the change agrees with the diff, and what it left unchecked carries reasons.
- The author's concern 2 (tests that name `kickPaw` outside this slice's list of failing tests): each of those files stands in the plan's list of failing tests of Slice 4 or in the Change of a later slice. `foundation_check.py` reports 131 errors, all quotations, all in files under `tests/`.

## Declined to judge

Each is outside this slice by the plan, so out of scope here.

- A version-44 save with a `kickPaw` rule fails the strict load and goes through the rescue reader until the version is raised: Slices 18 and 20.
- Comments in `src/browser/sim/combat.ts:164`, `:305`, `:400` still describe „Kopnij w łapę” as acting: Slice 7 changes that file. Its author should remove them.
- The unused cut effect (`blowCut`), its sign and the icon file `assets/icons/kick-paw.svg` stay in the code: Slices 7, 17 and 15. D-549's "nothing of itself in the data" is to be judged on the whole change.
- D-771 (`foundations/decisions.md:8225`) still says what the removed action does: withdrawn in Slice 33.
- The tests that the range leaves failing: each is owned by a later slice. I did not run them.

## Checks

| Command or method | Exit | Result |
|---|---|---|
| free memory before the build | 0 | 15.4 GB |
| `python .runs/heavy/heavy.py -- npm run build` | 0 | built |
| `heavy.py -- node --test --test-concurrency=2 tests/sim/former-names.test.mjs tests/sim/action-targets.test.mjs tests/sim/program-rule-pick.test.mjs tests/sim/program-functions-reading.test.mjs tests/sim/content-identifiers.test.mjs tests/sim/carried-programs.test.mjs` | 0 | 100 pass, 0 fail |
| `heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | 0 | 2 tests OK |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 131 errors, all quotations (expected by the plan) |
| `node -e` probe: `checkAction` and `formerIdentifier("actions", ...)` on `kickPaw`, `__proto__`, `toString` | 0 | as above |
| `npx eslint src/browser/sim tests/sim/former-names.test.mjs` | 0 | clean |
| `npx prettier --check` on the files of the range | 0 | clean |

Not run: the full suite (the cycle's own run), and no browser walk of my own.

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-1244 (the sentence the new test holds), D-498 (it names the removed branch; it agrees with the code), D-150 and D-309 (rows 10 and 13).
- `src/browser/sim/former-names-lookup.ts`, `carried-programs.ts`, `carried-save.ts` (parts): how a `became` row is followed, and that the lists of the Understanding drop the duplicate `kick`.
- The plan's list of slices with their Change lines, and the Goal of Slice 4: owners of the failing tests.
- `.runs/task-cycles/walka-z-zapowiedzia/task.md` around the named lines.

## Rows with missing words

None. The handoff gives the words of rows 10 and 13.

## Working copies

No worktree or clone, and `.runs/review-slice-5/` was not used. One output file of the foundation check stood at `.runs/rs5.txt` in the task's worktree, outside my directory; it is removed. The build wrote the ignored `dist/` of the reviewed worktree. `git status` stays clean.

## Unread material

D-309: read its statement and the head of its fields, not its rationale. Everything else the section names was read whole.

## Searches not found or unclear

none
