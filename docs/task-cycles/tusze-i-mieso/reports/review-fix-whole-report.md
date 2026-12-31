PASS fe072a83d804ada59c890f534adacf4af02fae80

Review of the fix of the Minor findings of the whole change, range `ab27a0f58..fe072a83d`. Critical: 0. Important: 0. New Minor: 2. Of the 12 findings, 11 are fixed and 1 is contested, which I accept. Outside the task: 0.

## Critical

none

## Important

none

## Minor, new in the fix

1. **Two edited comments are left too long.** `tests/sim/saved-game-fixture.mjs:81` (128 characters) and `tests/sim/saved-game.test.mjs:113` got words added without a new wrap; `tests/sim/loot.test.mjs:3-4` likewise, by a few characters. This is the look finding 11 named in `src/`.
2. **Places that still count the room in pieces.** The fixer names `tests/sim/reference-programs.mjs:2708`, `src/browser/sim/revealing-events.ts:88`, the title at `tests/sim/discovery.test.mjs:1665` and the title at `tests/sim/traits.test.mjs:112`. I add `tests/sim/loot.test.mjs:6-7` ("a backpack of 15 pieces"), in the very header the fix edited. They are words alone; the code beside them counts places. The title in `traits` is quoted in `guidelines/testing.md:551` and in D-85, so it changes only together with both.

## The findings of the file

| # | Verdict | Evidence |
|---|---|---|
| 1 | contested; I accept it, code unchanged | D-1315 says the copy, the choice is recorded, and the fixer sends it to the description of the request. The author still has to hear of it: the mark stays after the list is written in Programy, while the task says „znika od razu”. |
| 2 | fixed | New case, the bear's carcass on `forestPack`. With `piece.item === item` made `true`, `rule-faults` fails (exit 1). |
| 3 | fixed | With `uint32` taken off `dressingRandom`, `saved-game-dish` fails (exit 1, 3 cases). The missing field is tried too. |
| 4 | fixed | `faultInSight` gives the reason in sight, and `withBegun` begins the entry with it. With the reason taken from the search again, `fault-marks` fails (exit 1). An entry judged anew after an edit is compared with the faults of the real backpack, so the count now stays. |
| 5 | fixed | D-1312 and D-121 no longer name the held parts. The `decision:` lines stand on tests that hold those sentences. No binding sentence changed. |
| 6 | fixed | Both rows are in the tables. |
| 7 | fixed | Every comment named is changed; see Minor 2 for the rest. |
| 8 | fixed | Both copies of the skill speak of no free place, and are identical (`cmp`). |
| 9 | fixed | The fixture cites `guidelines/coding-saved-game.md`. |
| 10 | fixed | `isCarcass` is shared; `drawnUnder` serves the three draws; `campGame` and `campPassed` serve the four camp tests. |
| 11 | fixed | All the comments named in `src/` are wrapped. |
| 12 | fixed | The five cells named were walked, each with a verdict. I looked at the two screenshots kept: on the phone the rule „Opraw — Tusza wilka” carries no mark after the switch; in the camp the report reads „zrobione mięso ×6 … zostaw co najmniej 1: tusza wilka”, chest 11 / 60. |

## What the fix could have broken

- **`drawnUnder`**: read against the three old forms. No draw at chance 0, the state moved by one step otherwise, and the same comparison. The room for the extra piece of meat is asked only on a hit, as before. Drawing always is caught by `dressing-tree` and `cooking-run`; never hitting is caught by `dressing-tree` and `camp-cooking`.
- **`faultInSight`**: one caller in the game and two test files, all changed. The two tests that compared a boolean now compare with null and assert the same.
- **The shared camp helpers**: the four files build the same teams as before, but for the names of characters and explicit values of the embers, which no assertion reads. No assertion changed.
- **Code made to pass a test, or an assertion weakened:** none found. No invariant test changed.

## Declined to judge

- That no map run changed by the shared draw: the orchestrator's sweep of the reference programs in `.runs/proof/` shows it. Its result was not known to me.

## Checks run

| Check | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |
| `cmp` of the two copies of the balance skill | 0 | identical |
| `node --test`, unbroken, one file at a time: `rule-faults`, `fault-marks`, `fault-marks-kept`, `condition-contradictions`, `saved-game-dish`, `dressing-tree`, `cooking-run`, `camp-cooking`, `camp-dressing`, `camp-energy`, `camp-minutes`, `flint` | 0 each | all pass |
| the trial breaks of findings 2, 3, 4 | 1 each | caught |
| `drawnUnder` drawing always: `dressing-tree`, `cooking-run`, `cooking-tree` | 1, 1, 0 | caught by the first two |
| `drawnUnder` never hitting: `dressing-tree`, `cooking-tree`, `camp-cooking` | 1, 0, 1 | caught by the first and the last |

The breaks were made in a copy of the built game. No check ran longer than 15 minutes.

Not run: the full gate and any CI result for this head; the size test, ESLint, Prettier and the type check (the fixer's report gives exit 0 for each); the sweep (the orchestrator's); a browser. The mutation run belongs to the review of the whole change and was not repeated.

## Reach beyond the dispatch

- `src/browser/sim/fault-marks.ts` outside the diff: how an entry is judged anew after an edit.

## Working copies

`.runs/review-whole/c`, a copy of `dist/`, `src/`, `assets/`, `package.json` and `tests/sim/`: removed with its directory. `.runs/proof/` was not touched.

**Unread material:** the two walk scripts `fix-whole-walk-compose.mjs` and `fix-whole-walk-loop.mjs`, and the console files under `.runs/checks/`: not opened.

**Searches not found or unclear:** none.
