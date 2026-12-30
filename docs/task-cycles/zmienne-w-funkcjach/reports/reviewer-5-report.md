PASS 021c664d2c2125377e9e55bc6d5045cfc06d4887

# Review of slice 5, range 1c58db2b7..021c664d2

No blocking finding.

## Critical

none

## Important

none

## Minor

1. **`foundations/decisions.md:10903-10917` (D-1209, *Verification*).** It says "No invariant and no test checks any part of this decision". `tests/sim/carried-functions.test.mjs` and `tests/sim/carried-versions.test.mjs` now quote D-1209 and check its sentences. D-547 ("No invariant and no test checks ... a value that the game no longer has"), D-1200, D-1204 and D-1205 are out of date in the same way for the parts these tests quote. The slice did not write these entries, and the executor named them. They have to be corrected before the task ends, or a later reader takes the parts for unchecked.
2. **`src/browser/sim/carried-programs.ts:485-516` (`underMarks`, `markedPart`).** A condition with a good thing mark that fails for another reason, such as `itemBelow` with `value: null`, is tried once for every item of the data, though no item can mend it. Measured with `reviewer-5-probe.mjs`: 600 such rules (about 70 KB, near the 64 KiB limit of a stored save) take 760 ms to carry, against 40 ms without the mark. The size limit bounds it, and only a damaged document meets it.
3. **`src/browser/sim/carried-programs.ts:371-384` (`carriedThingValue`).** A value or an initial value of the shape `{ "item": "stick" }`, which no version ever wrote, is taken as "stick" and does not give way to the initial value as an unreadable one (D-1209). The probe "proto keys" shows it. The result is a well-formed game, so nothing breaks.
4. **`src/browser/sim/carried-programs.ts` (about 776 lines of code by the executor's count, the limit of D-425 being 800).** It is below the threshold; the size check reports nothing. The variables (`readVariable`, `carriedVariables`, `carriedValue`, the marks) are a part that can stand in a file of its own before the next addition.

## The author's choices, judged

- Choice 1, `carried-save.ts` outside *Change*: needed. With `withUsesOf` taken out, its test fails.
- Choice 3, a marked rule whose own thing is gone keeps its mark with another thing: accepted. In a use the value counts, not the thing under the mark, and D-1204 allows no deletion of a variable that a rule holds, so the replacement does not come to act through a deletion. A whole gone part would pass the rule over in every use, against D-547.
- Choice 7, an initial number out of the range stays: accepted. The load reads stored numbers by type alone, and leaving the variable out would cost more. A use value out of the range then gives way to that initial value, and the game loads.
- Choice 8, no notice of a variable left out: see *Declined to judge*.
- The own-work check names the requirement where the change is weakest, and its check would catch it. The walk's judgment that players see a change only through the notice and the save agrees with the change; its unchecked cases carry no reason beyond a later slice for the screens.
- No code was found that exists only to make a test pass. No expectation of an invariant test was changed; the skipped fields added to `carried-fields-fixture.mjs` give a reason that agrees with `withCopyKept`. No reserved choice is taken.

## Declined to judge

- A live game, not the reader: `savedAsNew` and `savedIntoProgram` (`src/browser/sim/function-copy.ts`) leave the values of uses alone and compare functions by rules alone, so a program kept or saved from a map run may hold values that do not match the variables on the list, and the load would refuse such a save. Read in the code, not reproduced. Outside this slice, but the task needs it settled where variables become editable (task, item 12).
- The player is not told of a variable that was left out: neither the plan nor D-1209 asks for a notice.
- A value within the range but off the step stays (33.3 in the probe): the plan names the range alone, and the load takes it.

## Checks

| Check | Result |
|---|---|
| `git rev-parse` of the head, against the range given | 021c664d2, tree clean |
| `python .runs/heavy/heavy.py -- node --test --test-concurrency=2` with `tests/sim/carried-fields-26.test.mjs` to `-42.test.mjs`, each named | exit 0, 17 pass, 256 s |
| `node --test --test-concurrency=2` with carried-functions, carried-versions, carried-fields-44, carried-fields-versions, carried-save | 175 pass, 0 fail |
| The executor's fuzz with another seed, up to 9 broken places at once, 40000 documents | 0 throws, 0 games the load refused, 165 s |
| `reviewer-5-probe.mjs`: gone things under marks, resources, ranges, `__proto__` keys, time | every carried game loads; findings 2 and 3 |
| Five breaks in a copy of the built code, each with `carried-functions.test.mjs` alone: no `withUsesOf`, no `usesGoneValue`, no upper range, a mark of another condition, no limit of ten | each fails exactly one test, the one meant for it; the control passes 29 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `node --test tests/sim/import-cycles.test.mjs` (the reader has new imports) | pass, 0 fail |
| `node tests/quality/eslint-size-rules.mjs` | 0 over a threshold |

Not run: the sweep `carried-sweep-*` and the other files of the executor's queued run (the executor reports them green on the final `src/`; I did not repeat them, so that rests on its report); `npm run build` (I used the `dist/` in place, which holds the slice's code); `npm test` (left to CI). No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `variable-check.ts`, `program-check.ts`, `gone-parts.ts`, `document-checks.ts`, `former-names-lookup.ts`, `carried-numbers.ts`, `kept-copy.ts`, `function-copy.ts` and lines 60-420 of `carried-save.ts`: what the load takes and how the copy is kept.
- D-1200 to D-1208 in `foundations/decisions.md`: names, limits and values of variables.

## Working copies

`.runs/reviewer-5/` (the scripts and a copy of `dist/` and `tests/sim/` for the breaks) was removed. The log `.runs/reviewer-5-cf.log` stood by mistake directly under `.runs/`, outside that directory, and was removed too. The probe is kept as `reports/reviewer-5-probe.mjs`; to run it, put it in a directory directly under `.runs/`. The fuzz is the executor's script with `seed = 90210`, `i < 4000` and `1 + rnd(9)`.

## Unread material

Of `guidelines/coding-simulation-module.md`, part of its table of files. The ranges of `types.ts`, `carried-fields-43.test.mjs`, `carried-fields-versions.test.mjs` and the unchanged parts of `saved-game.test.mjs` that the plan's *Read* names were not opened.

## Searches not found or unclear

none
