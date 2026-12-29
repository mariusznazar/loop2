FAIL 8e66784b69345458d76abf8fd80bff150b41f725

# Review of slice 11, the condition „Działanie potrawy”, range 29a439ce6..8e66784b6

## Findings

### Critical

None.

### Important (blocking)

**I1. The foundation check fails with 4 errors, all in the new test file.** `tests/sim/dish-condition.test.mjs`, lines 32, 71, 80 and 88.

`python -B .the-way/elements/common/foundation_check.py` at the head exits 1 (output: `reports/review-slice-11-foundation-check.txt`):

- line 32: the quotation does not begin a sentence of `D-290`. The sentence starts with „Ugotuj” and „Ugotuj garnek”, and the test quotes it from the middle.
- line 71: the quotation stands in no binding sentence of `D-1023`. The words "the minutes left to the working dish" are in D-376 (`foundations/decisions.md:9951`), not in D-1023.
- line 80: the quotation does not begin a sentence of `D-376` ("in „co najmniej” each condition …" is the middle of a sentence).
- line 88: the quotation stands in no binding sentence of `D-376` (it joins two pieces with "…").

Why it matters: each `decision:` line claims that the test holds that sentence, and four of these claims are wrong or cannot be matched. The one command of tests runs this check (`AGENTS.md`), so the gate and the CI of the request fail. The executor's report gives "`0 errors`, exit 0 (run after the change and after the last test edit)"; that does not hold at the committed head.

Fix direction: quote each sentence from its start and without an ellipsis, and take the line at 71 from D-376, not D-1023.

### Minor

**M1. A comment cites the wrong decision.** `src/browser/sim/program.ts:460` says "No working dish reads as 0 minutes … (D-1023)". D-1023 says nothing about 0 where none works; D-376 states it.

**M2. No test holds the floor of 0 for `dishBelow`.** `src/browser/sim/rule-conditions.ts:57` sets `LOWEST_READ.dishBelow: 0`, which makes „poniżej 0” a condition that never holds in the fault marks. No test in the range or in the existing files names `dishBelow` for it. Also, the list `NUMBERED` in `tests/sim/condition-contradictions.test.mjs:86-97` ("every kind that takes a number", the D-305 test) does not gain `dishBelow`. A wrong entry there (`null`, say) would pass the focused tests. Established by reading and search, not by a mutation run.

**M3. *Verification* of D-376, D-290 and D-988 says no test checks what the new tests now check.** D-376 (range, step and first number of „Działanie potrawy”), D-290 (its place) and D-988 (what „Działanie potrawy” and „Zapas” of a dish suggest, now partly held by the table in `tests/sim/data.test.mjs`) read "No invariant and no test checks …". The foundation is outside the slice's *Change*, but the executor's list of other places does not name these sentences. It is for the return step.

## Judged and found sound

- Trust boundary, `program-check.ts`: a probe of crafted conditions against the built check refused NaN, Infinity, a string, a missing number, an object, `opposite: false`, `opposite: "true"`, a number off the step and the kind `__proto__`, in map and camp programs. Extra keys are dropped from the copy. A camp program holding `dishBelow` is refused ("a camp program holds a part of a map program alone").
- `kindHolds`, `campView`, the data row (group, place 6, directions, range, suggestions, revealing event) and the order dish, recipe, combat of `itemBelow` agree with D-376, D-290, D-988 and D-1017.
- No reserved choice, no screenshot file among the commits.
- The executor's walk: its judgment that a user sees a change agrees with the diff, and its cases follow from the task. The one unwalked case (minutes read in a running map run) gives a reason and is covered by unit tests.

## Left to later slices (no finding, as the handoff says)

The register in `tests/sim/former-names.test.mjs` (slice 12), the view tests of the pick (slice 20), a camp program holding the condition (slice 15).

## Declined to judge

None.

## Checks

- `git rev-parse HEAD`: 8e66784b6, the head given; `git status --short` clean at the end. `.the-way` at the pinned commit bc3ad67ed.
- `node --test --test-concurrency=2` on the 12 files of the slice's *Checks*, in the reviewed worktree against its existing `dist/`: exit not captured (piped), 325 pass, 0 fail. I did not rebuild: a build writes into the reviewed worktree; `dist/browser/sim/program-check.js` holds `dishBelow`.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 4 errors (I1).
- `npx prettier --check` on the changed files: passes. `npx eslint` on them: exit 0.
- `node tests/quality/eslint-size-rules.mjs`: exit 0, 0 functions and files over a threshold.
- Probe of crafted input (`node` script calling `checkProgram` for map and camp): results above.
- Not run: `npm run build` and typecheck (not repeated, see above; the executor reports exit 0), the full gate (forbidden on this computer), view and browser tests, the walk in a browser, Stryker (whole-change review).

No check command ran longer than 15 minutes.

## Reach beyond the dispatch

- `src/browser/sim/camp-programs.ts`, `program-check.ts` (number check, camp refusal), `carried-programs.ts` (lines 260-320), `rule-conditions.ts`, `src/browser/view/action-suggestion.ts`, `completed-understanding.ts` (search): callers and contracts of the new kind.
- D-1023 (the test cites it), D-425 (size), `tests/sim/condition-contradictions.test.mjs:75-115` (M2).
- `.the-way/task-cycle/change/SKILL.md` and `elements/decisions/template.md` (search for the rule on *Verification* and `decision:` lines).
- `tests/quality/eslint-size-rules.mjs`.

## Working copies

`.runs/review-slice-11/` (the probe script and the output of the foundation check), removed. The output of the check is kept as `reports/review-slice-11-foundation-check.txt`. No worktree made.

## Unread material

Of the passages the section's *Read* names, I did not read: `.claude/skills/loop2-play/SKILL.md` (the four ranges, the method of the walk, which I did not repeat); `tests/sim/data.test.mjs:1106-1350` and `2864-2959` beyond the hunks of the diff and their context; `src/browser/sim/types.ts:40-82` and `camp-pick.ts:98-143` beyond the hunks and searches. Of the task I read lines 1-80, which hold the passage named. Every foundation entry given, D-121 included, and every guideline file the dispatch names were read whole. No row of the handoff lacked its words.

## Searches not found or unclear

None.
