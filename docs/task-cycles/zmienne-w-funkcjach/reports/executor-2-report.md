# Report — slice 2, executor

**Status:** done with concerns

## Commit and files
Commit `3f0b60801` on the task branch, not pushed.

| File | + | - |
| --- | --- | --- |
| `src/browser/sim/variable-check.ts` (new, not in the slice's *Change*) | 283 | 0 |
| `src/browser/sim/program-check.ts` | 126 | 27 |
| `src/browser/sim/function-variables.ts` | 18 | 0 |
| `tests/sim/function-variables-check.test.mjs` (new) | 372 | 0 |
| `guidelines/coding-simulation-module.md` (rows for `function-variables.ts` and `variable-check.ts`) | 2 | 0 |

## Concerns
1. **The plan's size estimate did not hold.** With the variable check inside, `program-check.ts` measured 953 lines against the 800 of D-425. The new code for variables, marks, values and what an edit may add went into `variable-check.ts`; `program-check.ts` is now 766 (from 682). No existing code was moved, except the body of the multiset loop of `refuseAddedGoneParts`, which is now `refuseAddedNames` in the new file and used by both.
2. **The new file is part of the trust boundary.** Listed in the second commit, on the orchestrator's instruction (see "Changed outside Change"). The orchestrator also confirmed that the choice of point 3 stands.
3. **A gone value in a new use: the Goal and D-1201 differ.** The Goal says a gone value enters by an edit only where the program held it before. D-1201 says a new use holds the initial value and that, where the thing is gone and no discovered thing fits, the initial value stays. Refusing it would make the editor throw on picking such a function. I follow D-1201: a new use or a new variable holding its variable's own gone initial is taken. Cost: the check also takes a copy of a rule whose gone value equals that initial (D-987 keeps its copy button off in the view). To follow the Goal literally, drop the gone branch of `isInitial` and change the last assertion of the test "an edit keeps a gone value…".

## Checks
| Command | Exit | Note |
| --- | --- | --- |
| `node --test --test-concurrency=2 --test-name-pattern="a thing and a number" tests/sim/function-variables-check.test.mjs` before the code | 1 | assertion: variables, counter and marks dropped |
| `npm run build` | 0 | |
| `node --test --test-concurrency=2` over the six files of *Checks* | 0 | 102 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors. A first run gave exit 1: three quotations of my test did not begin a sentence; fixed |
| `node tests/quality/eslint-size-rules.mjs` | 0 | 0 over a threshold. First run listed `program-check.ts` at 953 (concern 1) |
| `npx eslint` on the changed source and test files | 0 | after fixing errors of a first run (exit 1) |
| `npx prettier --check` | 0 | |

Not run: the full gate and `tests/quality` (limits of the handoff, CI is the gate); Stryker (the reviewer's run by the testing guidelines); no long measurement.

## Own-work check
Requirement most likely unmet: "in a map run a value the map lacks is taken where the use already has it" together with "in a function put into the copy". Covered by the test "in a map run a value the map lacks is taken where the use has it or begins with it" (held, put in anew, new use, copied rule, initial of the function, a variable that stands in the stock alone): passes.

## Walk
Alters no behaviour a user sees: no act or screen makes a variable or a value yet, and a program without them is read as before.

## Choices (way rejected; cost if wrong)
- A new file that gets the check's readers and refusal handed in, so it does not import `program-check.ts` (rejected: moving `ProgramCheckError` and the small readers to a third file, which repoints many imports). Cost: a `ValueReading` object to pass around.
- A variable name with white space around it is refused, as the game's other stored names are (rejected: taking or trimming it). The acts of a later slice have to trim what the player types. Cost: one condition.
- A function with no thing restriction for the camp: every item of the data is taken as a value of a camp function, because a camp program may hold any item in "Zapas w skrzynce"; a thing of a furnace at "Wytwórz" is a misfit and is kept (rejected: refusing furnace things, which the verification of D-992 can be read to ask: "violates: ... or taking a thing made only at a furnace"). Cost if wrong: one condition in `checkVariable` and `checkUseValues`; worth a look by the reviewer.
- An unknown key is refused in a variable and in `values`; other keys of a use are still dropped, as the existing test "takes a use … from its number alone" expects.
- A function that lost its last variable (`variables: []`) takes a use with `values: {}` or none; a function that never had one gives a use without the field.
- A number of a use or variable that equals the variable's initial one is read as stored (D-1201), also outside today's range.
- "Already has it" for a lacking resource is read as: some use of the same function in the program before the edit holds that value for that variable, so a copied rule passes (D-990, D-987).

## For later slices (seen, not changed)
- `saved-game.ts` `functionList` reads five keys only, and `carried-programs.ts` `carriedUse` probes `{ use }` without values: a function with variables is refused by the load and a carried use of it becomes a gone part until the slices of the save take the variables.
- Every act that creates a use of a function with variables has to fill `values`, and every content passed to an edit has to carry `variables` and `nextVariableId`; `edition` in `function-acts.ts` spreads over the old function, and `sameData(before.rules, …)` there does not see a change of variables alone.
- `groupHoldsGone` does not look at gone values of uses, so the copy button of D-987 stays on for a rule that the check will refuse to double.

## Reach beyond the dispatch
- D-1201, D-1202, D-1203, D-1204, D-1206, D-987, D-164, D-1146, D-991 in `foundations/decisions.md`: how a new use begins and what may be added.
- Parts of `tests/sim/program-functions.test.mjs`, `saved-game.ts`, `carried-programs.ts`, `function-acts.ts`, `programName`, `tests/quality/eslint-size-rules.mjs`: callers of the check and conventions.

## Other places that state what changed
Searched `number\s+alone`, `counter\s+of\s+their\s+numbers`, `program-check\.ts` over the tracked files.
- The places outside my *Change* that the search and the trust boundary showed are changed, see below.
- `guidelines/coding-saved-game.md` (about lines 269-301) describes reading by `program-check.ts`; still true.

## Changed outside Change
Sent back by the orchestrator; second commit, `docs: :memo: list variable-check.ts in the trust boundary of the simulation`.
- `foundations/part_map.md`, part `simulation`, *Trust boundary*: `src/browser/sim/variable-check.ts` added (by the part-map skill; the field is outside the binding part, so no question arose).
- `guidelines/testing.md`, table of "Trust boundaries": a row for `src/browser/sim/variable-check.ts` with `saved-game-reader` and `save-version`, as for `program-check.ts`.
- `tests/sim/program-functions.test.mjs`, the title of the test of a use: "from its number alone" is now "from its number and its values alone".

After it: `foundation_check.py` exit 0 (0 errors); `npm run build` and `node --test --test-concurrency=2 tests/sim/program-functions.test.mjs` exit 0; `npx prettier --check` on the test file exit 0.

Read for it beyond the dispatch: `.the-way/elements/part-map/skill/` (SKILL.md, decide_entry.md, write.md), `part-map/template.md`, `common/rules.md`, `common/way_of_working.md`.

## Working copies
`.runs/executor-2/` held two edit scripts and a test log; removed.

## Unread material
none

## Searches not found or unclear
- Whether the variables of a camp function must exclude things made at a furnace: D-992's sentence and its verification can be read differently (see Choices).

## Fix of the slice review
Commit `b3f1ed890` (`fix: :bug: take a value the map lacks only where the use held it`), not pushed. It replaces the choice above on "already has it".

**Finding 1 (a lacking value spread into a use that did not hold it): fixed.** `refuseAddedValues` in `src/browser/sim/variable-check.ts` now takes the program before the edit. For a rule number that program has, a lacking value is taken only where that rule's use of the same function held it for that variable; another use's value counts only for a new rule number (D-987). `program-check.ts` passes `previous`. The test "in a map run a value the map lacks..." has the two-use case and a case of a rule that used no function.

| Check | Exit |
| --- | --- |
| that test with the new cases, before the fix (`--test-name-pattern="map run a value"`) | 1, "Missing expected exception: into another use" |
| `npm run build` | 0 |
| `node --test --test-concurrency=2` on `function-variables-check`, `program-functions`, `function-acts`, `function-copy`, `camp-programs`, `import-cycles`, `absent-resource-edit` (`tests/sim/*.test.mjs`, named one by one) | 0, 104 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 |
| `npx eslint` on the three changed files | 0 |
| `npx prettier --write` on the changed source and test | 0 |
| `node .runs/task-cycles/zmienne-w-funkcjach/reports/reviewer-2-probe.mjs` | 0; its first line now refuses, as its control does |

Not run: the full gate, `tests/quality`, Stryker.

Other places that state what changed: the comment of `refuseAddedValues`, changed; D-990 already says what now holds.

**Defects left uncorrected:** none. The probe's line "a rule with a gone initial value doubled -> ACCEPTED" shows the choice of concern 3, which the orchestrator let stand and the findings file does not hold.

Working copies: two test logs under `.runs/`, removed. Unread material: none. Searches not found or unclear: none.
