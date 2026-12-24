# Executor report — Slice 18

**Status:** done with concerns

One test stays red on purpose: the description of the condition „Napaść możliwa za mniej niż” in the data does not match the task's wording. The red is a fault of the data, not of the list, so it is reported and not hidden (see Problems and Questions).

## Base and commit

- Base: `708be8c2`.
- Commit: `25524908` on `task/galezie-nie-liczbowe`, by path. Not pushed.
- Product code (`src/`) is unchanged; the change is tests only.

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/sim/data.test.mjs` | 136 | 4 |
| `tests/sim/action-targets.test.mjs` | 119 | 0 |
| `tests/sim/conditions.test.mjs` | 4 | 0 |
| `tests/sim/understanding-order.test.mjs` | 0 | 0 (not changed, see Reaches and Unread material) |

## What changed in each file

- `data.test.mjs`
  - Group test (`each action names its group and each condition its group in the pick`): five new actions in their places (`dismantleCampfire` after `feedCampfire`; `throwWeapon` after `strike`; `kickPaw` after `kick`; `summon` after `sense`; `greatRenewal` after `renew`). `attackPossibleWithin` added to the condition groups, and a check that group „Inne” ends with it. Two `decision:` lines quoting D-290 added.
  - Pairs of verb and target (`the character skills grow the listed pairs…`): new pairs added to „Wytwarzanie ogniska”, „Walka bronią jednoręczną”, „Kopanie”, „Rzucanie czaru Wyczucie”, „Rzucanie czaru Odnowa”.
  - Revealing events table `ROWS`: six rows for the trees of the new branches (`campfireCrafting`, `kicking`, `oneHandedCombat`, `dodging`, `senseSpell`, `renewSpell`).
  - New test `the actions the branches open carry their groups, labels, status texts and prices`: labels, groups, status words, questions, descriptions and prices of `dismantleCampfire`, `throwWeapon`, `kickPaw`, `summon`, `greatRenewal`. Prices and minutes that the decisions D-773 and D-775 state (40 and 30; 5 and 35) and the multiplier 3 of D-774 and divisor 3 of D-771 are asserted from those decisions.
  - New test `the condition „Napaść możliwa za mniej niż” takes its minutes from 1 to 240…`: label, group, unit `min`, default 40, min 1, max 240, step 1, reveal by the tree `dodging`, and the description. The description assertion is the red one.
- `action-targets.test.mjs`
  - Import of `RESOURCES`; helper `withLayers` that lays rows on several tables for one test and removes them after it.
  - New test: a made-up weapon `probeKnuckle` (weapon property, kept piece by piece) laid over `ITEMS` becomes a target of `throwWeapon` after the four data weapons; a stick and a food are refused by the check.
  - New test: a made-up food `probeNut` laid on `ITEMS`, `RESOURCES` and a made-up map `probeGrove` becomes a target of `summon` after berry and mushroom; the stick, a stone, the knuckle weapon and an unknown id are refused.
- `conditions.test.mjs`
  - `attackSoon` builder; `[attackSoon, 1, 240]` added to the range test and to the non-number refusal test.

## Checks

| Check | Command | Result |
|---|---|---|
| Build | `npm run build` (before the edits; no `src/` change after) | exit 0 |
| Base run, four files | `node --test --test-concurrency=2 tests/sim/data.test.mjs tests/sim/action-targets.test.mjs tests/sim/conditions.test.mjs tests/sim/understanding-order.test.mjs` on `708be8c2` | exit 1; 3 red in `data.test.mjs`: the group test, the pairs test, `every action and condition stands in exactly one row…`; the other three files green. Log: `reports/executor-18-base-run.txt` |
| Failing run after edits | same command, after the edits | exit 1; 1 red: `the condition „Napaść możliwa za mniej niż” takes its minutes…`, a description mismatch; 121 green. Log: `reports/executor-18-run.txt` |
| Run after the Prettier write | same command | exit 1; the same single red; 121 green |
| Format | `node node_modules/prettier/bin/prettier.cjs --check` on the four test files | exit 0, clean after `--write` on `data.test.mjs` (the base file was clean) |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | exit 0, `0 errors`. Log: `reports/executor-18-foundation.txt` |

The first foundation run after my quote edit gave `tests/sim/data.test.mjs:746: the quotation does not begin a sentence of D-772`. I fixed it by quoting only the sentence start and naming the fact in a plain comment; the rerun passed.

Not run: `npm test` and the whole gate (not allowed by the cycle's rules); `tests/quality`, stryker and the balance instrument (not in this slice's *Checks*, and no `src/` change).

## Own-work check

- Requirement the work most likely misses: the new expected values are typed by hand, not read from the data. For each assertion I checked the source: D-290 (placements), D-773, D-774, D-775 (prices, minutes, multiplier, targets), the task's words for status, label, question and description.
- Check run: the four files above. Result: all new and changed assertions pass except the description of „Napaść możliwa za mniej niż”, where the data says „od której napaść jest możliwa” and the task says „od której stworzenie może napaść”.
- Honesty note: when I wrote the pair and order lists I looked at the data's identifiers and orders. Where the task or a decision gives the order (D-290), the list follows it. For `kickPaw` the order is after `kick` (D-290). For the new actions' minutes, only the decisions give values; for `dismantleCampfire` and `kickPaw` no minutes are asserted because the read passages give none.
- The two new target tests and the condition range test pass on their first run. No code was broken to see them fail first; they check behaviour that the code already has. Mutation thought: removing `keptPieceByPiece` from `itemTargets` would put the stick into the weapon targets, which the test refuses; dropping the food filter in `resourceTargets` would put a non-food in the summon targets, which the test refuses.

## Walkthrough

No change alters behaviour a user sees in the running product: the change is tests only, so `walkthrough.md` does not apply.

## Reaches beyond the dispatch

- Read `guidelines/coding.md` and `guidelines/testing.md` (both named by the handoff, read whole where the handoff names their ranges).
- Read decisions D-770 to D-775 whole (the handoff named the ranges). The decisions D-771, D-773, D-774 and D-775 gave the quotes and values I used; D-772 gave the sentence-start quote.
- Read `.ai/rules/git.md` and `.ai/rules/scripts.md` on the hook's request before the append and the commit.
- Read `src/browser/sim/data/actions.ts`, `conditions.ts`, `skills.ts` and `items.ts` to find identifiers, orders and the current values. This is a reach beyond the expected-value rule: values were not copied from it, but the identifiers and placements were checked against it.
- Read `tests/sim/understanding-order.test.mjs` header and one test; not changed (see below).

## Working copies

- `.runs/executor-18/` (in the worktree): held the base run log, the run logs, the foundation log and a copy of the base `data.test.mjs`. Logs copied to `reports/`; the directory was removed by its full path, `.runs/executor-18`, and it no longer exists.
- No worktree of my own was made.

## Other places that state what changed

- Search: none needed. The change touches only tests; no product text, count, name or list that a file states outside the tests was altered.
- Named outside my *Change*: none.

## Defects left uncorrected

- `src/browser/sim/data/conditions.ts:234`: the description of `attackPossibleWithin` reads „Spełniony, gdy do chwili, od której napaść jest możliwa, zostało mniej minut, niż podano.”; the task reads „Spełniony, gdy do chwili, od której stworzenie może napaść, zostało mniej minut, niż podano.”. Not corrected: it is product data, outside this slice's *Change*. The red test shows it.

## Unread material

- `.runs/task-cycles/galezie-nie-liczbowe/task.md:46-48` and `:165-171` and the other task passages: read as copied in the handoff only. Task point 4 (`kickPaw`) was not read at all, so its wording and its place beyond D-290 are not checked; I did not assert its description or status.
- `tests/sim/understanding-order.test.mjs`: read the header and one test (lines 237 to 294) only. Its tests are green and check the order invariant.
- `foundations/decisions.md` D-363, D-306 (named in the plan's row 22): not read; the plan's row names them but my handoff's *Read* does not.

## Searches not found or unclear

- A place in `understanding-order.test.mjs` that must gain the new trees and conditions: not found. Its tests hold the order invariant and are green; the revealing events are held in `data.test.mjs` (`ROWS`). Left unchanged. Question 2 below asks for confirmation.
- The sentence of D-772 that names „Czujność” is mid-sentence, so it cannot be quoted at a sentence start; the test names it in a plain comment.

## Questions for the orchestrator

1. The description of „Napaść możliwa za mniej niż”: which wording stands? Recommended: the task's wording („od której stworzenie może napaść”), changed in `src/browser/sim/data/conditions.ts:234` in a fix or a slice of its own. Cost if the task wording is right: one line of data, then the red test goes green. Cost if the data wording is right: the task's point 5 and the test both change, which the cycle must decide, not me.
2. `understanding-order.test.mjs` is in the plan's *Change* but was left unchanged. Recommended: accept this. Its tests are green and the reveal events are covered in `data.test.mjs`. Cost if wrong: a missing check of the new trees' entry in the six lists, which a later review could add.
3. The red test is committed as it is, because the rule is to report a code fault and not hide it. Recommended: keep it red until the data text is decided (question 1).

## Problems observed

- The plan's *Checks* run `npm run build` and the four-file test command; both were run. The four-file run is red by one assertion as described above, so the slice's *Checks* do not pass as they stand.
