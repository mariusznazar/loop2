PASS 6d22fcfca0fefb619fc964668af46ac2fc58a56e

# Review of the two test commits after the merge

Range `2bfeea32b..6d22fcfca`: `6696cbca5` (the gap the mutation run found) and `6d22fcfca` (Minor 1 of
`review-merge-report.md`). Tests only; nothing under `src/`, `foundations/` or `guidelines/` changes.

## The findings the range answers

- **The set of a waiting character cut by another character's backpack** (survivor `waited-things.ts:139`):
  **fixed.** The new test puts the waiting character second and gives it alone the hide carrier. Expected 20
  is 15 pieces of a character plus the 5 of the carrier, counted by hand in the test. With the set cut
  by the first character the new test fails, and only that one.
- **No carried version 39 save with an iron pickaxe or a breastplate** (Minor 1): **fixed.** The kept
  document holds a worn piece of each with numbers other than those of a new piece, and the tests assert
  counts, numbers and wear. Two mutants fail on it: a breastplate carried with a new one's
  insulation, and an iron pickaxe carried with no wear.

No assertion was weakened or removed; the version 39 test gained two and a longer name.

## New findings

Critical: none. Important: none.

### Minor

1. **Two comments say more than holds.**
   - `tests/sim/carried-versions.test.mjs`, at `FURNACE_THINGS` ("in the chest of the documents from version
     39 on") and in the loop over the documents ("from version 39 on the chest holds a breastplate and an
     iron pickaxe", `older.version >= 39`). They stand in the document of version 39 alone, added there by
     hand. `DOCUMENT` of `saved-game-fixture.mjs`, version 40, names both only with the count 0, so the copy
     of it that the next raise of the version makes will not hold them, and this test will fail for a reason
     its comment denies. The failure is loud, so nothing is hidden; `=== 39` with a comment to match, or the
     two pieces put into `DOCUMENT` as well, would spare the next author the search.
   - `tests/sim/carried-document-39.mjs`, header: "copied whole and unchanged" and, four lines on, "Added
     to the copy". The second sentence tells the truth, so a reader is not misled for long.

## The 28 survivors

I compared the list with the reports in `.runs/stryker/`: 28 survivors and uncovered mutants, the same ones.
**None that the report calls equivalent, held elsewhere or not worth holding is a real gap.**

| Survivors | My judgment |
|---|---|
| `waited-things.ts:152` | Equivalent: an empty `missing` maps to an empty list. |
| `loop.ts:498`, `499` | Equivalent: `takeSetOff` is private, and its one caller reaches it only through `campWaitingMinute`, for a place whose loop waits. |
| `loop.ts:517`, `373`, `377`, `401`, `690` | Equivalent: `passLoops` and `catchUpPart` compare the kind with `"stopped"` and `"covered"` alone, and a place with `camp`, `waiting` and `loop` alone. |
| `waiting-loop.ts:51` (three), `53` | Equivalent in what the game does. The set reads the counts of the chest, the capacity and the item on the back; during a wait a landing at the camp changes the character's skills only, and any change of the counts makes a new chest. All three changes of line 51 pass 69 tests in my run. See the note below. |
| `loop.ts:175` (three) | Equivalent: a character's completed maps are known maps in both readers, so the next condition refuses the same ids. |
| `loop.ts:202` (three), `204` (two) | Equivalent: slots are marked as changed only during a loop's map run, every end of one goes through `teamAtRunEnd`, which clears them, and the strict load refuses marks without such a run. |
| `loop.ts:670`, `708`, `798` | Equivalent, or not worth holding, as the report says: a stray text matches no kind and no character; only a `loop` place has `endMinute`. |
| `loop.ts:374`, `794` | Not worth holding: words of a RangeError. |
| `loop.ts:406` | Held: 9 failures in `loop`, `gear-acts` and `gear-transfer` in my run. |
| `carried-closing.ts:91` | Held: 9 failures in `carried-save` alone in my run. |

Note on `waiting-loop.ts:51` and `53`: what the memory of the check saves is time, and the task bounds the
time of a catch-up (12 characters, 30 days, at most 5 s). No test I ran holds that bound, so a change that
drops the memory would show only in the measurement the task asks for. I did not measure how much slower it
gets. That is no gap in behaviour, and a test of time would be fragile; it is named so that nobody takes
the line for dead code.

## Declined to judge

None.

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD` | `6d22fcfca`, the head of the range |
| `npm ci`, `node scripts/build.mjs` in a worktree of the head (queue) | exit 0 |
| `python review-gaps-mutants.py` (queue, 2 test processes): 11 files of `tests/sim` clean, then 8 hand mutants of the built files | clean: exit 0, 299 passed; mutants as above. Output in `reports/review-gaps-mutants.log` |
| `npx prettier --check` on the three files; `npx eslint` on the two test files | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `git diff --check` | nothing |

Not run: the full gate, `npm test`, `tests/quality`, StrykerJS, a browser. I ran no hand mutant for the
survivors other than those of `waiting-loop.ts:51`, `loop.ts:406` and `carried-closing.ts:91`; they are judged
by reading the code. That some mutants do not compile I took from the report. No check ran longer than 15 minutes.

## Walk

None is due: no behaviour a user sees changes. The author's report says the same.

## Reaches beyond the dispatch

- `.runs/stryker/*.json`: to compare the list of survivors with the run.
- `src/browser/sim/` `loop.ts`, `camp-minutes.ts`, `camp-landing.ts`, `gear.ts`, `character.ts`, `saved-game.ts`,
  `carried-closing.ts`, `loop-state.ts`: to judge the equivalences.

## Working copies

`.runs/review-merge/` with a worktree of `6d22fcfca` in `wt/`: removed, and `git worktree prune` run. The script
of the mutants and its output are kept in `reports/` as `review-gaps-mutants.py` and `review-gaps-mutants.log`.

## Unread material

`loop.ts`, `gear.ts`, `saved-game.ts` and `carried-closing.ts`: the parts the survivors touch, not whole.
`guidelines/testing.md`: the part read for the merge's review, not whole.

## Searches not found or unclear

None.
