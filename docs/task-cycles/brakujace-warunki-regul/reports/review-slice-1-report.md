PASS b16fb645fe8fa0dc08e239e6e22bdf3ce5198e34

Range `a4ce2d949de5629a41ea07c4f17fba260478d573..b16fb645`: slice 1 and the foundation entries (plan slices 2 and 3).

## Findings

### Critical

none

### Important

none

### Minor

1. **`foundations/decisions.md`, D-151, the last binding sentence: "there" points at the wrong place.** The sentence reads "Outside combat … the opponent-health condition is false, while ordinary world conditions keep their meaning in combat; the opponent-health condition is false there in both its directions." The nearest place before "there" is "in combat", which is the opposite of what is meant (task point 3, D-376). The entry's first sentence, its pair of examples and D-376 make the meaning clear, so nobody would build it wrongly; hence Minor. Fix: "outside combat the opponent-health condition is false in both its directions".
2. **`src/browser/view/condition-edits.ts`, `newCondition`: four `as Condition` casts.** The compiler no longer checks that the made object has the fields its kind needs. A later slice that adds a direction to `Condition` gets no type error here if the direction is left out; only the program check or a test would show it. The slice's goal calls for making the condition from the data, and today's result is right for every kind (probe below). The author names the risk too. The slice that adds the direction should have a test that every kind made by `withConditionKind` passes `checkProgram`.
3. **`src/browser/view/condition-edits.ts` (comment of `withConditionKind`) and `src/browser/view/rule-picks.ts` (comment of `conditionTargetPick`)** still name „Zapas poniżej” and „Mam co najmniej” one by one, while the code under them now goes by the target. The comments are true today and go stale when the two kinds become one.
4. **`foundations/decisions.md`, D-376, *Rejected*:** "„Mam co najmniej” starting with 5 and not 1 — the player lowers the number for almost every recipe" stands without a word that the first number is now 8 (D-423, which accepts that cost). Read alone, it argues against the number the entry now gives. No binding sentence is affected.
5. **`foundations/decisions.md`, D-376, first sentence** opens with "holds while the value it reads is below the number and not at it" for every condition with a number, and says only near its end that this is one of two directions. Read whole it is right; the author names it as a concern too.

## Declined to judge

- Old names in code, tests and data (`conditions.ts`, `program.ts`, the comment of `gear-places.ts` moved word for word, 89 test files): later slices rename them.
- The 121 foundation-check errors: quotations in test files, planned for later slices.
- The `sweep` proof of the move: the plan gives it to Slice 23.

## What was checked and held

- **The move.** `fittedPlaces` and `placeHasEmptySlot` are word for word the same, with their comments. No re-export stays in `program.ts`; `gear-places.ts` imports only `data/gear.js`, `data/items.js` and the type `Gear` from `types.js`. Every importer was moved. The table of files has its row.
- **Trust boundary, `program-check.ts`.** Only the import changed. Crafted places (`pocket1`, `__proto__`, `constructor`, empty, null, an object, a number) get the same answer on base and head, through the load and through an edit. The new `in` tests of the view cannot be misled by a crafted save: the check rebuilds each condition from its known fields, and a stored `always` with extra `item`, `place` and `resource` comes back as `{"kind":"always"}`.
- **Code made for a test, reserved choices, irreversible operations:** none found.
- **Foundation against the task.** Settlements 1-8 stand in D-306, D-491, D-376 (3 and 4), D-121, D-128, D-305 and D-423; each entry of *Decisions in play* that was to change says what the task asks. The ranges, first numbers, starting directions, the cases with nothing to ask about, the map with no attacks and 0 minutes of campfire agree with the task's points 1-6. Row 9 goes to data, a later slice.
- **Old names left in `decisions.md`.** All occurrences outside *Rejected* are game sentences with their direction, so the five entries the author left unchanged (D-144, D-291, D-295, D-300, D-309) are right.
- **Checks of the altered binding sentences (WAY-419).** For each altered entry whose `tests:` clause was dropped, the base's binding sentences were compared with the `decision:` quotations of the tests; what no quotation covers was read against *Verification*. The new parts are named as unchecked with a pair of examples. For D-345 and D-178 the tests that hold the parts were found (`tests/view/archetype-band.test.mjs`, `tests/view/body-row-cells.test.mjs`). No part was found that lost its check.
- **Author's own-work check and walk.** The named requirement is where the slice is weakest, and the probe would catch it unmet. "No behaviour a user sees changes" agrees with the change.
- No invariant test was changed.

## Checks run

| Check | Exit | Result |
|---|---|---|
| Probe: `src/browser` of base and head transpiled side by side; `withConditionKind` for all 13 kinds with four lists of targets, then `withConditionResource`, `withConditionItem`, `withConditionPlace` with every target on a rule and on a group, `conditionTargetPick`, `checkProgram`, and the crafted places, gone parts and lists included | 0 | 5662 comparisons, 0 different |
| `heavy.py -- npm run typecheck` | 0 | |
| `heavy.py -- npm test -- tests/sim/gear-condition.test.mjs` | 0 | |
| `heavy.py -- npm test -- tests/sim/program-closed-lists.test.mjs` | 0 | |
| `heavy.py -- npm test -- tests/view/gear-editor.test.mjs` | 0 | |
| `heavy.py -- npm test -- tests/view/condition-edits.test.mjs` | 0 | |
| `heavy.py -- npm test -- tests/view/rule-picks.test.mjs` | 0 | |
| `heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` | 0 | |
| `heavy.py -- npm test -- tests/quality/test_guideline_tables.py` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 121 errors, every one "the quotation stands in no binding sentence"; planned |

Not run: the full gate, left to CI by the person's limits; Prettier and ESLint on the changed files, which the gate runs (the author reports ESLint at exit 0). No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/sim/data/conditions.ts`, `src/browser/sim/action-targets.ts`, `src/browser/sim/gone-parts.ts`, `src/browser/sim/types.ts`: the data and types the editor now goes by.
- `foundations/decisions.md`: D-289, D-305, D-306 and D-345 whole, the other altered entries through the diff, to judge them against the task.
- `.the-way/elements/decisions/template.md`, lines found by a search for *Verification*: what the field must say.
- Tests that quote D-151, D-178, D-345, D-459 and D-491: whether dropped `tests:` clauses are still held.

## Working copies

`.runs/review-slice-1/` in the task's worktree held the two extracted source trees, the probe, two scripts and logs. Removed.

## Unread material

The altered decisions other than D-289, D-305, D-306 and D-345 were read through their diff, not whole. The unchanged D-459 text and D-425 were read; the row lists of `guidelines/coding-browser-module.md` were read only in part (rows of status `copy` were filtered out).

## Searches not found or unclear

none
