PASS 6fb865df0795306ebf538a7db8d05957d3c2e60f

# Review of the return step — scena-kafelek, fe9ec1de..6fb865df

The range changes one clause of D-1012, two comments and one quotation in a test; no statement of code and no assertion.

## Findings

- Critical: none
- Important: none
- Minor: none

## What was judged

- **D-1012 against the code.** `src/browser/view/stage-things.ts` throws the shadow at `opacity >= SHADOW_FROM` (0.5), and `visible()` in `scene-props.ts` gives that opacity, also in a change that turned round. So the shadow follows the visible half, not the half of the 300 ms, and "where the prop is half visible" says what the code does. The other clauses of the sentence are unchanged and agree with `scene-props.ts`.
- **D-1012 against the task** (To do 4, question 6, settlement 2: "w połowie przejścia"). In a change that runs through, both halves are the same instant. They differ only in a change that turns round, which the task does not settle for the shadow. No requirement is departed from; the author's report tells the human of it.
- **The altered part has its test (WAY-419).** `tests/view/scene-marks.test.mjs:243` gives the stage the opacities 0.25, 0.49, 0.5, 1 and none, and expects no shadow for the first two and one from 0.5. It holds the reworded clause by itself, since the stage is given only the opacity. The range takes no invariant or test from any part.
- **D-316** is not changed in the range, and its sentence on the props agrees with the code.
- **Comment in `scene-host.ts`.** It now gives the reason for the argument of `settleProps` without a claim about browsers that no environment fact holds; `scene-host.test.mjs:858` holds the behaviour. It agrees with the rule "Comments" of `guidelines/coding.md`.
- **Test change.** Only the quotation follows the decision, word for word; the assertions are the same (testing guideline "Changing an existing test").
- **Search repeated** for the old wording ("at half of it", "half of it", `D-1012`, `SHADOW_FROM`, "shadow" with "prop", "slows the clock", "hidden tab") in src, tests, foundations, guidelines and the skills: no place left with the old rule.
- No reserved choice, trust boundary, irreversible operation or screenshot file in the range. No invariant test changed. The author's judgment that no behaviour a user sees changes agrees with the diff, so no walk is due.

## Declined to judge

none

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD` | 6fb865df, the head given; `.the-way` on the pinned commit |
| `node --test --test-concurrency=2 tests/view/scene-prop-changes.test.mjs tests/view/scene-host.test.mjs tests/view/scene-marks.test.mjs`, 14.7 GB free, on the author's build of 21:17:31, made just before the commit of 21:17:40; not rebuilt | exit 0, 91 passed |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `npx prettier --check` on the three code and test files | exit 0 |
| `git diff --check fe9ec1de..6fb865df`, `git status --short` | no output |

Not run: the full gate (rule of the human in the handoff), the typecheck, ESLint and the browser, since no statement of code changed.
No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `guidelines/coding.md` and `guidelines/testing.md`, whole: the range changes comments and a test file, and the dispatch named no guideline.
- `scene-props.ts`, part of `scene-readings.ts`, `stage-things.ts` and `scene-host.ts`, and the tests named above: to compare D-1012 with the code.

## Working copies

None made; `.runs/review-return/` was not created.

## Unread material

none

## Searches not found or unclear

none
