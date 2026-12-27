PASS

# Spec review: Wydobycie rzemieślnika

Reviewed: `.runs/task-cycles/wydobycie-rzemieslnika/spec.md` against the frozen `task.md`, the named foundation entries and the code at 51590dde.

## Findings

none

The spec answers all four carried questions and the shape of the data marks. I found no requirement of the task dropped or changed, no invented behaviour, and no place where a wrong guess is likely and matters.

## Notes that do not hold the plan back

The task decides each of these, so the build does not go wrong. A sentence in the spec or the plan would save the maker the lookup.

- Decision 2 says of the one unit for both actions that it wears the pickaxe "hit or miss" and that "a pickaxe at its limit breaks". It never says that „Rozłup” always breaks the pickaxe, whatever uses are left. The task does (*To do* 4: "kilof przy tym pęka"), and the price in decision 8 ("one pickaxe") agrees. The plan should carry it as a rule of its own.
- *Foundation entries* names D-469 only for the kinds kept piece by piece. The task also names it among the entries that follow the change of D-136: its first paragraph says that a map run keeps how many pieces of a counted item "were made there". That sentence needs extracted pieces too, beside D-131, D-484 and D-474.
- D-622 speaks of "seven props, one for each resource", and ore is the eighth resource. The present layouts are not in danger: `tests/view/layout-rules.mjs` already keeps the whole room (columns 16 to 319, lines 122 to 151) clear in every layout, and its `ROOM_EXCEPTIONS` is empty. The entry and the tests that count seven (`placesLeft` in `tests/view/scene-landscape.test.mjs`) change to eight.
- Decision 4 removes things of ore on both sides of the comparison with the opener. `withOpenerOf` in `balance/progression.mjs` today reuses the best share from the opener's own measurement, so a pair in which only the opened map carries the mark needs the opener played again without those things.

## What was not proven

- No test, build, script of the product or measurement was run: the review is by reading.
- Whether the supplier of the gully feeds it, one level deep, with enough for ore to come out (decision 3) shows only in a measurement.

## Reaches beyond the dispatch

- Decisions D-23, D-206, D-472, D-479, D-495, D-621, D-794 in `foundations/decisions.md`: the spec or a named entry rests on them.
- `balance/stock.mjs`, `craftwork.mjs`, `character.mjs`, `counted-programs.mjs`, `overlay.mjs` (search only) and `progression.mjs` (lines 1 to 900): to check decisions 3 and 4 against today's stock, supplier and opener.
- `src/browser/sim/`: `made-here.ts`, `solving.ts`, `tools.ts`, `mending.ts`, `gathering.ts`, `wear.ts`, and parts of `landing.ts`, `run.ts`, `branch-actions.ts`, `understanding.ts`, `completed-understanding.ts`, `action-targets.ts`, `pieces.ts`; in `data/`: `revelations.ts`, `map-rows-orders.ts`, `map-defs.ts`, `resources.ts`, and parts of `maps.ts`, `scene.ts`, `actions.ts`: to check decisions 1, 2, 5, 7 and 8.
- `src/browser/view/scene-gathering.ts`, `tests/view/layout-rules.mjs` (lines 1 to 190), `tests/view/scene-landscape.test.mjs` (lines 300 to 440), `tests/view/scene-props.test.mjs` (lines 1 to 150): to check the place of the ore's prop against D-622.
- `tests/sim/reference-programs.mjs` (search only) and the messages of commits 0212ecef and f200aad6: the spec cites the commits.
- `.runs/pomiary/full/progression-238c6ce5.txt`, outside the worktree, read only: which map supplies which today.

**Unread material:**

- `guidelines/coding-browser-module.md`: part of the table of files; the rules and examples were read.
- `guidelines/coding-balance-instrument.md`: the end, after the rule on the clock and randomness.

**Searches not found or unclear:** none

## Working copies

- No worktree or clone was made. Working files (a script that extracts decisions, and its text outputs) stood in `.runs/spec-reviewer/`, which was removed.
