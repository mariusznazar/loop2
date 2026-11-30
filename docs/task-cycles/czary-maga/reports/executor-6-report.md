# Executor report — slice 6 of `czary-maga` (the reader of previous programs reads version 15)

**Status:** done

**Base:** `c0ecb39321ae5d6bb723a58ae6dd8b29b4595167`. **Commit:** `f01ba35e` (on branch `task/czary-maga`).

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/sim/previous-programs.test.mjs` | 12 | 3 |
| `tests/sim/team.test.mjs` | 6 | 0 |
| `tests/sim/tree-entry.test.mjs` | 6 | 2 |

`src/browser/sim/previous-programs.ts` is not changed. The reader already reads up to `SAVED_GAME_VERSION`, which slice 5 (commit `72d8729d`) set to 15 in `src/browser/sim/saved-game.ts:114`, so "reads version 15" needed no code. The plan's *Change* lists the reader; this is an adaptation, reported here in one line.

No test file was added, so `stryker.config.json` is not touched.

## What changed and why

- **`tests/sim/previous-programs.test.mjs`**: the table of documents gets a version 15 entry, the precondition asserts `SAVED_GAME_VERSION === 15`, and the loop over versions reads 6 to 15. Version 14 stays in the table among the earlier ones. The header comment now names version 15 as current. Cause: the requirement (task row 12, D-206, D-401, the version bump of slice 5). This is a changed expectation in an existing test, so the reason is named here.
- **`tests/sim/team.test.mjs`**: `ZERO_SKILLS` gets the five spell trees (`wrapSpell`, `sparkSpell`, `gustSpell`, `senseSpell`, `renewSpell`) at `{ practice: 0, ranks: {} }`. Cause: task row 15 and D-121 / D-379 (the spells with their trees enter in the first chill and exploration). The expectation is written as literals, not read from the data.
- **`tests/sim/tree-entry.test.mjs`**: the two expectations `trees ?? [] === []` (tests at lines 88 and 121) become `trees === ["wrapSpell"]`, with a comment naming the first chill bringing Otul with its tree (D-121). Cause: task row 15. The probe tree still does not enter, which is what these tests hold.

## Checks

| Command | Base (`c0ecb393`) | After (`f01ba35e`) |
|---|---|---|
| `npm run build` | exit 0 | exit 0 |
| `node scripts/test-node-file.mjs tests/sim/previous-programs.test.mjs` | exit 1: "a document of each readable version..." fails at the precondition `15 !== 14` | exit 0 (31 pass, 0 fail) |
| `node scripts/test-node-file.mjs tests/view/previous-save.test.mjs` | exit 0 (46 pass) | exit 0 (46 pass, 0 fail) |
| `python -B .the-way/elements/common/foundation_check.py` | not run on base (no foundation change) | exit 0, "0 errors" |
| `node scripts/test-node-file.mjs tests/sim/team.test.mjs` | exit 1: "a created character joins the end of the team's list..." (five spell keys missing from the expected skills) | exit 0 (27 pass, 0 fail) |
| `node scripts/test-node-file.mjs tests/sim/tree-entry.test.mjs` | exit 1: two tests fail, "a tree does not enter by an item new in the minute while the verb of its pair is not held" and "a tree whose pair holds both its verb and its item..." (`actual ['wrapSpell']`, `expected []`) | exit 0 (5 pass, 0 fail) |

Not run: `npm test` and every full gate, by design (handoff). The mutation tool was not run (no simulation source changed).

## Own-work check

- **Requirement judged weakest:** the reader must read a version 15 document and refuse a version 16 one (D-401: "from 1 up to the game's current one"). The new loop entry for 15 covers the read side; the existing save-version test (`SAVED_GAME_VERSION + 1` refused) covers the refusal side.
- **Check I reasoned through, not ran:** if `readableVersion` used `<` instead of `<=`, version 15 would be refused and the loop over 6 to 15 would fail at `documents[15]`. I did not run this mutation; it is reasoning from the code, not evidence.

## Walkthrough

The walkthrough (`.the-way/task-cycle/change/walkthrough.md`) is not read: this slice alters no behaviour a user sees. The reader's behaviour for version 15 came with slice 5's commit (`72d8729d`); this slice changes only tests. The screen check (`ui_check.md`) is not read either, since no screen changes.

## Reaches beyond the handoff

- `guidelines/testing.md` was read in three parts (lines 1–192, 193–352, 353–510), because the first read was cut at its size limit; all of it was read.
- The foundation ranges named in the handoff were read with `sed` (D-401, D-206, the two invariants, `part_map.md:34-65`, `task.md:39`).

## Working copies

None made. The checks ran in the worktree itself, which already had `node_modules` as a junction (not removed). Logs were written to the session scratch directory, not into the repository.

## Unread material

- `.the-way/task-cycle/change/ui_check.md`: not read; the change alters no screen.
- `.the-way/task-cycle/change/walkthrough.md`: not read; the change alters no user-visible behaviour.
- `foundations/part_map.md` and the other ranges: read as named.
- Nothing else named by the handoff was left unread.

## Searches not found or unclear

None.

## Choices and their cost if wrong

1. **No edit to `previous-programs.ts`.** The reader already takes its bound from `SAVED_GAME_VERSION`. Rejected: hard-coding 15 in the reader, which would drift at the next version bump. Cost if wrong: none found.
2. **`team.test.mjs` expectations written as five literal spell entries.** Rejected: importing them from the data, which would make the expectation depend on the code under test (testing guideline, "where the expected value comes from"). Cost if wrong: a future spell tree would need a line added here.
3. **`tree-entry.test.mjs` expects exactly `["wrapSpell"]`.** Rejected: filtering out `probe`, which would weaken the assertion. Cost if wrong: a change to the first chill's reveals breaks this test, which is the intended signal.

## Problems observed

None in the product. The only mismatch was the plan listing `previous-programs.ts` in *Change* while the code already needed no edit (above).
