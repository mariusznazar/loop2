PASS 1159e6884be6d8e0298d002c90d61f7717deaf91

# Review of slice 11 — `73e3caa5..1159e688`

No blocking finding. Four Minor findings, none of them out of scope.

## Critical

None.

## Important

None.

## Minor

1. **A condition with an unreadable direction is named in the direction opposite to its own, and a test fixes that.** `src/browser/sim/carried-programs.ts`, `turnedDirection` with `conditionWords`; `tests/sim/carried-programs.test.mjs`, "a condition whose successor names a direction …", the case `{ ...held, opposite: false }`.
   - What: a former `stockAtLeast` ("at least") with `opposite: false` becomes the gone part „Zapas poniżej 8 szt. · Patyk”. `turnedDirection` drops the successor's turn for a value that is no direction, and `conditionWords` then reads anything but `true` as the plain direction.
   - Why it matters: the name says the reverse of what the condition was. The same garbage on a plain `awayFromCampfire` keeps that condition's own direction. The test's next comment says a condition that cannot be kept is named "in the direction it would have been carried in", which this case is not. D-547 wants the name the player read.
   - Why only Minor: no version of the game writes such a value, the table has no row with a direction yet, and the element does not work either way.
   - Evidence: `reports/review-slice-11-probe.mjs`, line `atLeast false`; the same condition with an unreadable number is named correctly („Zapas co najmniej · Patyk”).
   - A fix is best made before Slice 19 adds the row for `itemAtLeast`: take the successor's direction for the name where the held value is no direction, and correct the test's expectation.

2. **The *Verification* of D-549 is no longer true.** `foundations/decisions.md:4634-4652` says "No invariant and no test checks a successor with a direction". This range adds such tests in `tests/sim/former-names.test.mjs` (two) and `tests/sim/carried-programs.test.mjs` (one), each failing when the behaviour breaks (mutants below). This range does not write the entry, but the task's commit `c7878f4d` wrote that sentence, so it has to be corrected before the request. The executor's report lists D-549 as "unchanged and still true", which holds for the rule and not for this sentence. In the review of the whole change the same mismatch would be Important (WAY-263).

3. **The guideline on the table of former names does not say that a row may name a direction.** `guidelines/coding-content-data.md:69-74` describes a `became` row as the identifier alone. An author who follows it for a condition merged into the other direction of another would write a row that reverses the player's rule. The executor named the place and left it, as it is outside *Change*. It should be picked up by the slice or step that corrects the guidelines.

4. **The words of a direction are composed twice, and two comments are left unwrapped.**
   - `conditionWords` (`src/browser/sim/carried-programs.ts`) repeats `directionPiece` of `src/browser/view/rule-sentence.ts:70-83`. A change of one would let the reader's name drift from the program's line. The executor named it; a helper beside `conditionName` would hold both.
   - The changed doc comments in `src/browser/sim/data/former-names.ts` (line 7) and `src/browser/sim/former-names-lookup.ts` (the comment of `formerIdentifier`) run far past the width of the lines around them.

## What was judged and holds

- **Goal of the slice:** `opposite: true` on a `became` row, the answer of `formerIdentifier`, the combination along a chain, the direction given to the condition, the document's own `opposite: true` kept, the name with direction, version 34 in the two saved-game tests. All present. The table gained no row, as the section asks.
- **Task, To do 8, for this mechanism:** "at least 8" becomes „Zapas” 8 in the second direction with number and target kept, also within brackets (probe, `nested`).
- **The executor's choice 1** (the successor's direction and the document's own turn each other) is right: the opposite of "at least 8" is "below 8". It follows from the section's rule that a chain combines directions, and no former kind of one direction can hold `opposite` in a document the game wrote.
- **Changed expectation in an existing test:** „Puste — Szyja” to „Miejsce wyposażenia puste — Szyja” has its cause in the task's table of names and in D-547. The changes of the version number from 33 to 34 have theirs in D-206 and Slice 8, and the refusal of version 33 is added, so the checks are not weaker. No invariant test was changed in its assertion.
- **No code made for a test, no reserved choice, no operation that cannot be undone.**
- **Own-work check of the executor:** its requirement (names equal to the program's lines) fits the weakest place. It missed finding 1, since it did not combine a turned successor with an unreadable direction.
- **Walk of the executor:** its judgment that a user sees the direction word in a gone condition agrees with the change; the cases follow from the task and D-547, and each case left unchecked has a reason. I did not repeat the walk.

## Trust boundary

`src/browser/sim/carried-programs.ts`, by the probe with made-up rows (a turn, a turn to a kind of one direction, a circle, a turn that ends in a removal, a turn on an action):

- 2070 crafted conditions (every kind of the data, the made-up ones, `__proto__`, `constructor`, `toString`; 15 values of `opposite`, among them objects that refuse to become text, a symbol and a bigint; 6 numbers): none throws, and the strict load accepts every result.
- An accessor property `opposite` is not run. A `__proto__` key that holds `opposite` gives no direction.
- A turn to a kind of one direction gives a gone part and not a working condition. A circle ends. A direction on a row of an action turns nothing.

## Declined to judge

- `src/browser/sim/element-words.ts:43` still gives „Puste — Głowa” as an example of a condition's name, and several comments of the view and of `rule-faults.ts` name „Puste”, „Zapas poniżej” or „Mam co najmniej”: outside the range, left to the slices that change those files and to the review of the whole change.
- The row for `itemAtLeast` and the register of identifiers: Slice 19.

## Checks

The first seven ran in a worktree of the head commit, through `heavy.py`, with the compiler and the test runner called directly, since `npm test` needs its own `node_modules` in the directory. The build made there was the browser's (`tsconfig.browser.json`), which holds all these tests import.

| Check | Exit |
|---|---|
| `tsc -p tsconfig.sim.json` · `tsc -p tsconfig.server.json --noEmit` · `tsc -p tsconfig.browser.json` (what `npm run typecheck` checks) | 0 · 0 · 0 |
| `node --test tests/sim/former-names.test.mjs` | 0 |
| `node --test tests/sim/carried-programs.test.mjs` | 0 |
| `node --test tests/sim/carried-versions.test.mjs` | 0 |
| `node --test tests/sim/saved-game-pieces.test.mjs` | 0 |
| `node --test tests/sim/saved-game-spells.test.mjs` | 0 |
| `node --test tests/sim/carried-fields.test.mjs` (added by me: fields of the carried save) | 0 |
| `node reports/review-slice-11-probe.mjs <root of a built tree>` | 0; the names of 21 numbered conditions in their directions equal the program's own lines |

Hand-made mutants, each against `former-names.test.mjs` and `carried-programs.test.mjs`:

| Mutant | Result |
|---|---|
| a chain keeps any direction instead of turning it (`\|\|`) | caught |
| a chain takes the direction of the last row alone | caught |
| the document's own `opposite: true` is not turned | caught |
| the name always takes the plain word | caught |
| the name leaves out the joint „:” | caught |
| the document's direction is dropped from the carried condition | tests fail, but the mutant does not compile either, so it proves little |
| the guard `catalogue === "conditions"` is removed | survives; equivalent for the game's data, since no action's row names a direction and D-549 gives it to conditions alone |

Not run: `npm test` and `npm run typecheck` as commands (reason above; the executor ran both with exit 0); ESLint, Prettier and the size test (the executor's exit 0, not repeated); the foundation check (the executor's claim of 68 errors, the same on the base, not verified); StrykerJS (belongs to the review of the whole change); the full suite (CI).

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/sim/program-check.ts`, `checkCondition`: how the check takes `opposite`.
- `src/browser/view/rule-sentence.ts`, `directionPiece`: to compare the reader's name with the program's line.
- `scripts/build.mjs`: to build in the worktree of the head commit.
- `git diff a4ce2d94..HEAD -- foundations/decisions.md`, by the word "successor": whether the task wrote the *Verification* of finding 2.

## Working copies

- `.runs/review-slice-11/head`, a worktree of `1159e688`: removed and pruned.
- `.runs/review-slice-11/`, scripts and logs: removed. The probe is kept as `reports/review-slice-11-probe.mjs`. No remainder.

## Unread material

- `tests/sim/former-names.test.mjs`, `tests/sim/carried-programs.test.mjs`, `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game-spells.test.mjs`: the diff and the passages around it, not whole.

## Searches not found or unclear

None.
