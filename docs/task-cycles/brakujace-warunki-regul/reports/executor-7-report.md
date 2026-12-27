# Executor 7 — a condition can hold in its second direction

**Status:** done with concerns

Concerns: `tests/sim/data.test.mjs` fails on 2 cases, as the *Goal* announces (Slice 21); the foundation check ends with 68 errors, the same as on the base; three *Verification* parts of decisions are now stale; `checkProgram` drops `opposite` (other readers below).

## Commit and files

`c0276c41` feat: :sparkles: let a condition hold in its second direction (not pushed)

| File | + | - |
|---|---|---|
| `src/browser/sim/attack-cooldown.ts` | 5 | 5 |
| `src/browser/sim/data/conditions.ts` | 36 | 0 |
| `src/browser/sim/element-words.ts` | 11 | 5 |
| `src/browser/sim/program.ts` | 25 | 9 |
| `src/browser/sim/types.ts` | 17 | 11 |
| `tests/sim/condition-directions.test.mjs` (new) | 265 | 0 |
| `tests/sim/element-words.test.mjs` | 34 | 0 |

## Checks

All through `python ../../heavy/heavy.py --`.

Tests written first, before the code:

- `npm test -- tests/sim/condition-directions.test.mjs`: exit 1, 13 of 16 failing on assertions (`opposite` ignored). The 3 passing were the "neither direction" cases outside combat, with no nature energy and during a fight, which held already because both directions read as the plain one.
- `npm test -- tests/sim/element-words.test.mjs`: exit 1, the 3 new cases failing on assertions (word missing).

On the committed code:

| Command | Exit |
|---|---|
| `npm run typecheck` | 0 |
| `npm test -- tests/sim/condition-directions.test.mjs` | 0 (16/16) |
| `npm test -- tests/sim/element-words.test.mjs` | 0 (15/15) |
| `npm test -- tests/sim/conditions.test.mjs` | 0 (17/17) |
| `npm test -- tests/sim/attack-possible.test.mjs` | 0 (9/9) |
| `npm test -- tests/sim/simulation-inputs.test.mjs` | 0 (2/2) |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npx eslint` on the seven changed files (no queue) | 0 |
| `npm test -- tests/sim/data.test.mjs` | 1 (79/81) |
| `python -B .the-way/elements/common/foundation_check.py` | 1 (68 errors) |

- **Size check, first run:** exit 1, `program.ts` 802 lines of 800, on my first design (each switch case wrapped in a call that applied the direction). I redesigned it instead of moving code out (see choices); the second run passed.
- **`data.test.mjs`:** the failing cases are "conditions carry labels and the value range of hereBelow" and "health conditions use the approved thresholds and are revealed by an attack"; each differs only by the new `directions` field. On the base (`1dffb61d`) the file passes (exit 0).
- **Foundation check:** the sorted output equals that on the base (68 errors, exit 1), and none names a file of mine. An earlier run showed 9 errors of mine (quotations starting mid-sentence); I corrected them to whole sentences from their start.
- Not run: the full suite (not mine to run), StrykerJS (the reviewer's).

## Own-work check

Requirement most likely unmet: "the game reads the second direction of every condition of today but „Zawsze”". Check: a probe (`reports/executor-7-probe.mjs`; it ran from a directory directly under `.runs/`, so its imports are relative to that place) listing the kinds with `directions`, against the kinds the tests reverse. Result: the 11 kinds `hereBelow temperatureBelow satietyBelow natureEnergyBelow itemBelow campfireLeftBelow healthBelow opponentHealthBelow awayFromCampfire emptyPlace attackPossibleWithin`, each with a case in the new test; without directions only `always` and `itemAtLeast`. The same probe shows that `checkProgram` turns `{"kind":"healthBelow","value":30,"opposite":true}` into `{"kind":"healthBelow","value":30}`: `program-check.ts` is outside my *Change*, so a program that goes through the check does not yet keep the second direction.

## Walk

The change alters no behaviour a user sees: no caller passes a direction to `conditionName`, no element of the product makes a condition with `opposite`, and labels and descriptions are unchanged.

## Choices

- **Where the direction is applied:** `kindHolds` (the former switch) answers in the kind's own direction, or `null` where there is nothing to ask about, and `conditionHolds` reverses it once. Rejected: reversing in each case (802 lines in `program.ts`); moving the condition judgment out of `program.ts` (the plan wrote no move for this slice). Cost if wrong: low, one function. `program.ts` stays close to 800 lines, so a later slice that adds to it may need a move.
- **`null` and not `undefined`:** with `boolean | null` the type check still stops on a kind with no case.
- **`attackPossibleWithin`** now returns `boolean | null`, `null` in a fight. Its one caller is `program.ts`.
- **Names of the data field:** `directions: { plain, opposite, first: "plain" | "opposite", joint?: ":" }`, `plain` being the direction of a condition without `opposite`. The type is `ConditionDirections`. Rejected: `today` (names a moment, not a thing).
- **`conditionName` piece:** `direction?: { word, joint?: ":" }`; the caller picks the word from the data.
- **`Reversible`** is intersected with each member of `Condition` that takes `opposite`; `always` and `itemAtLeast` take none.
- **No test of the words in the data:** a test of a constant's wording would check only a decision; `data.test.mjs` states the entries in Slice 21.

## Reach beyond the dispatch

- `src/browser/sim/program-check.ts:225-285`: whether the check keeps `opposite`.
- `src/browser/sim/gear-places.ts` and `data/gear.ts`: the pocket slots for the test.
- `foundations/decisions.md`, lines naming „co najmniej”, „zajęte” and "nothing to ask", and D-425: stale statements and the size thresholds.
- `tests/sim/program-fixture.mjs`, `tests/sim/attack-possible.test.mjs`: the shape of the test.

## Working copies

- `.runs/executor-7/` (edit scripts, logs, the probe): removed; the probe is kept as `reports/executor-7-probe.mjs`.
- `.runs/executor-7/base`, a worktree of `1dffb61d` with `.the-way` initialized and a junction `node_modules` to the worktree's own: the junction removed first (target intact), then `git worktree remove --force` and `git worktree prune`.

## Other places that state what changed

Searched: callers of `attackPossibleWithin`, `conditionHolds`, `conditionName`, `placeHasEmptySlot`; readers of `itemBelow`; „co najmniej”, „zajęte”, "nothing to ask" in the decision log. Changed: the comments of the files in my *Change*. Only named, all outside my *Change*:

- `foundations/decisions.md:8089` (D-151, *Verification*): says no test checks „co najmniej” of the health conditions, nor „Zdrowie przeciwnika co najmniej” false outside combat; `condition-directions.test.mjs` now does.
- `foundations/decisions.md:9887` (D-376, *Verification*): the same for „co najmniej” of the numbered conditions and the conditions with nothing to ask about.
- `foundations/decisions.md:15260` (D-459, *Verification*): the same for „zajęte”.
- `src/browser/sim/program-check.ts:225-285`: rebuilds conditions without `opposite`.
- `src/browser/sim/carried-programs.ts:232`, `src/browser/view/rule-sentence.ts:76-100`: name a condition without a direction.
- `src/browser/sim/rule-conditions.ts:141`, `src/browser/sim/rule-faults.ts:123` and `:313`: judge `itemBelow` as "below" whatever `opposite` says.

**Unread material:** `tests/sim/conditions.test.mjs` and the other files of *Read* were read; `.the-way/task-cycle/change/walkthrough.md` not read, since the change alters nothing a user sees. None otherwise.

**Searches not found or unclear:** none
