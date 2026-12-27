PASS cab538e1bfd75c847ad4d6b0c7146b7b605e3884

# Review — slice 5: a tool without a shortening and a number that is fixed

Range `8576dadd..cab538e1`, one commit. No blocking finding.

## Findings

### Critical

none

### Important

none

### Minor

**M1 — `src/browser/sim/skills.ts:163-164`: the comment of `pieceNumberBonusOf` is no longer true.**
It says: "The caller asks only for the numbers the kind's row draws, so a branch naming a number the row does not draw never meets a piece that carries it." With this slice a piece can carry a number its row does not draw: a fixed one. The caller is what keeps the branch off it (`src/browser/sim/pieces.ts:232`, `if (drawn[name] === "fixed") continue;`), not the absence of the number from the piece. A reader who trusts the comment could call the function for every number of a piece and raise the whetstone's uses. The executor's search for places that state what changed did not name it.

**M2 — three `decision:` lines claim a sentence of D-469 that their tests do not hold: `tests/sim/pieces.test.mjs:847` and `:865`, `tests/sim/saved-game-pieces.test.mjs:831`.**
The sentence is "The pickaxe and the whetstone shorten no action, so their data give the uses alone (D-953, D-955)." All three tests use a made-up tool (`hone`, or a row laid as `axe`). Giving the pickaxe or the whetstone a shortening in the data would fail none of them. By `task-cycle/change/SKILL.md`, a test that only stands on a sentence holds nothing of it. With these lines a later reader takes "their data with no number of minutes", which D-469's *Verification* names as unchecked, for checked. The lines quoting D-472 are right: they hold the mechanism that sentence states. Either drop the D-469 lines or move them to the test of slice 6 that reads the real rows.

## What was checked and holds

- A fixed number takes no step, and gets no level bonus, no `pieceNumber` branch and no blows of „Mocne wiązanie”. Each was shown by breaking the built code (below).
- The move of the binding blows into the loop keeps the behaviour: a weapon's `blows` only, only with a maker.
- `toolShortening` gives 0 for a piece with no shortening, from a pocket and, by reading, from the backpack. No other reader of `shortening` in `src/` or `balance/` assumes it is there (`knowledge-facts.ts:132`, `gear-lines.ts:93` default to 0).
- Trust boundary, the saved game: `piece` takes its key set from `pieceNumberNames(kind)` through `fields`, so a shortening on a tool whose data give none and a missing `uses` are refused as `shape` (held by the new test). A fixed number is read within its type's bounds and not compared with the data, as D-213 has it and as `guidelines/coding-saved-game.md` now says. No item of the game changes, so no saved game changes meaning and the version needs no raise.
- No item of the game uses either feature, so nothing a user sees changes; the report's walk judgment agrees.

## Declined to judge

- D-472 *Verification* (`foundations/decisions.md:15651`) still says no test checks the fixed number or the missing shortening, which the new tests now make untrue: correcting it is the return step's work (`task-cycle/skill/return_step.md`). The executor's report names it. Out of the slice.
- `tests/sim/data.test.mjs:1315-1360` asks every tool row for `shortening` and `uses` with a width and a bonus, and will fail on the rows of slice 6: that file is in slice 6's *Change*. Out of the slice.

## Checks

| Command or method | Result |
| --- | --- |
| `npm test -- tests/sim/pieces.test.mjs` | exit 0, 29 pass |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` | exit 0, 27 pass |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors; one listed line on `trip-plan-progress` (`foundations/invariants.md:1027`), not this slice's |
| `python -B .runs/review-slice-5/mutate.py` (copy of the built `dist/` and of `pieces.test.mjs`; kept as `reports/review-slice-5-mutate.py`) | each of five breaks fails the test file, exit 1: fixed number not skipped by the bonuses (tests 24, 25, 26), fixed number taking a step (24, 25), shortening always named (24, 27, 28, 29), `?? 0` removed from `toolShortening` (28), binding blows set to 0 (6, 11) |

Not run: the full suite (the cycle's own run), lint, format and size checks (the executor reports them; not repeated), the mutation tool (the review of the whole change).

## Reaches beyond the dispatch

- `src/browser/sim/skills.ts:143-185` (by search), how a branch reaches a number.
- `src/browser/sim/tools.ts` whole, `view/knowledge-facts.ts` and `view/gear-lines.ts` (passages), the other readers of a shortening.
- `tests/sim/data.test.mjs:1300-1380`, the test of the draws on the real rows.
- `elements/decisions/template.md` (lines 315-345), `task-cycle/change/SKILL.md` (lines 136-160), `task-cycle/skill/return_step.md`, for the `decision:` lines and who corrects *Verification*.
- Slice 6 of the plan, for what its *Change* holds.
- `guidelines/coding.md` whole (the slice's *Read* names it).

## Working copies

`.runs/review-slice-5/` of the worktree: a copy of `dist/`, of `pieces.test.mjs` and the mutation script. Removed; the script is kept beside this report. `npm test` rebuilt the worktree's ignored `dist/`; `git status` is clean.

## Unread material

- `src/browser/sim/saved-game.ts`: read lines 780-905 and the diff, as the section names, not the whole file.
- `.runs/task-cycles/wydobycie-rzemieslnika/task.md`: the slice's section names no passage of it; only a search for the shortening and the fixed number.

## Searches not found or unclear

none
