# Executor report — Slice 9 (task cycle `sciany-drabiny`)

**Status:** done with concerns

**Note:** Hand-built gears in 8 test files now hold `back: null` and their comments say nine slots; one case in `tests/sim/actions.test.mjs` still fails, with the same error on the base.

**Commit:** `4c099b1a` on branch `task/sciany-drabiny` (base `9875ab65`), not pushed.

**Check result:** `npm test -- <file>` for the nine files: 8 exit 0, `actions.test.mjs` exit 1 (one case, „Napraw” enters the Understanding…, fails on the base too). The `rg` check finds nothing (exit 1, as expected). Foundation check not run (not in this slice's Checks; no decision line or quotation changed).

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/sim/actions.test.mjs` | 2 | 1 |
| `tests/sim/gear-combat-wear.test.mjs` | 2 | 1 |
| `tests/sim/gear-combat.test.mjs` | 2 | 1 |
| `tests/sim/gear-transfer.test.mjs` | 2 | 1 |
| `tests/sim/gear-wear.test.mjs` | 2 | 1 |
| `tests/sim/hatchet-gathering.test.mjs` | 1 | 0 |
| `tests/sim/piece-wear.test.mjs` | 2 | 1 |
| `tests/sim/pressure.test.mjs` | 2 | 1 |

Total: 15 insertions, 7 deletions. Each change is `back: null,` added after `pocket3: null,` in the hand-built gear object, and the comment `the eight slots of the data` changed to `the nine slots of the data` (`hatchet-gathering` has no such comment; only the object changed). No expectation, input other than the slot, case name or `decision:` line was touched.

`tests/sim/gear-acts.test.mjs` has no hand-built gear object (its gear comes from the game's own helpers), so it is unchanged. `NO_GEAR_PIECES` in `actions` and `piece-wear` is derived from the keys of `EMPTY_GEAR`, so it picks up `back` without an edit.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/actions.test.mjs` | 1 | 35 tests, 34 pass, 1 fail: „Napraw” enters the Understanding… (see Concerns) |
| `npm test -- tests/sim/gear-acts.test.mjs` | 0 | pass |
| `npm test -- tests/sim/gear-combat-wear.test.mjs` | 0 | pass |
| `npm test -- tests/sim/gear-combat.test.mjs` | 0 | pass |
| `npm test -- tests/sim/gear-transfer.test.mjs` | 0 | pass |
| `npm test -- tests/sim/gear-wear.test.mjs` | 0 | pass |
| `npm test -- tests/sim/hatchet-gathering.test.mjs` | 0 | pass |
| `npm test -- tests/sim/piece-wear.test.mjs` | 0 | pass |
| `npm test -- tests/sim/pressure.test.mjs` | 0 | 16 tests, 16 pass |
| `rg -U "eight\s+slots" <the nine files>` | 1 | no match (the expected result) |

Logs are in `.runs\executor-9\` (`summary.txt`, one `<name>.log` per file, `actions-base.log`). They are in the ignored `.runs/` directory.

Not run: `npm test` with no file (the full gate, held back by the handoff); the foundation check (not in Checks).

## Concerns: one case fails on the base too

`tests/sim/actions.test.mjs:927`, „„Napraw” enters the Understanding with its tree, in the minute the first fibre is gathered, and not in a minute that reveals no tree”. It fails with `TypeError: Cannot read properties of undefined (reading 'back')` at `backpackCap` (`src/browser/sim/character.ts:37`), reached through `discover` in `understanding.ts`. The cause is the test's own fixture: `minuteRun()` builds a character with `traits` and `backpack` but no `gear`, and the code now reads `character.gear.back`. I did not change it, because the handoff says a case failing for another reason is named, not changed.

Measured on the base: I stashed only `tests/sim/actions.test.mjs`, ran the same file, and popped the stash (worktree restored). On the base 6 cases of the file fail (including this one, with the same `back` error for it). After the change, 5 of them pass, which is the intended effect of the `back: null` slot. This one remains and fails identically on the base, so it is not a failing check introduced by this slice.

## Other places that state what changed

Search: the phrase `eight slots` and the literal count of gear slots in the nine files of *Change* and in `tests/sim/`. Found and changed: the seven comments in the files of *Change* listed above. Other `eight`/`nine` matches in `tests/sim/` (hints, saved-game, `data.test.mjs` with „the slots of the gear are nine”) are already correct or unrelated, so nothing else was changed. `data.test.mjs:1198` and `gear-state.test.mjs:47` already say nine.

## Unread material

- `guidelines/testing.md` and `guidelines/coding.md`: read whole, in parts (testing.md is over a read's cap).
- `foundations/decisions.md:13677-13697` (D-456): read whole.
- `src/browser/sim/data/gear.ts`: read whole.
- The nine test files of *Change*: read in the regions around each hand-built gear object and its comment, plus the lines that use them; not read whole. The edits are confined to those objects and comments, which the grep for `pocket3`, `EMPTY_GEAR`, `NO_GEAR`, `NO_SLOTS` and `eight` covered for each file.
- `src/browser/sim/character.ts`, read lines 1-40 only (to read `backpackCap` for the concern above).
- `tests/sim/actions.test.mjs` read at lines 494-525 and 920-950.

## Searches not found or unclear

- `rg` is not on the PowerShell PATH in this session; the check was run through the Bash tool, where it resolves.
- No hand-built gear object was found in `tests/sim/gear-acts.test.mjs`; that file is unchanged.

## Working copies

No working copy was made. The base content of `actions.test.mjs` was measured by `git stash push` in the task worktree and restored with `git stash pop` (stash list empty afterward). The worktree is clean after the commit.

## Own-work check (section 3 of change/SKILL.md)

- **Requirement most likely unmet:** a hand-built gear in one of the nine files was missed, or a comment still counts eight.
- **Check:** `rg -U "eight\s+slots"` over the nine files, plus a grep for `pocket3`, `EMPTY_GEAR`, `NO_GEAR`, `NO_SLOTS` and `eight` in each file, with the diff reviewed (15 insertions and 7 deletions, all of them `back: null`, the nine-slot comment or the NO_SLOTS object). The nine focused runs.
- **Showed:** no `eight slots` left; every hand-built full gear object has `back: null`; the nine runs pass except the one base-failing case above.
- **Requirement risk not checked:** whether `back: null` in these objects is the right shape for every expectation in the file. The runs show the expectations hold for the files that pass; the one that fails is the fixture gap named above.
- No check failed and then passed on rerun, so there are no paired runs to report.
