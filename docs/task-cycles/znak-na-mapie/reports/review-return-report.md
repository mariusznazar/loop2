FAIL 3de1610f0da3c99318115399a9711d371074dc61

# Review of the return step, `bc1af3da..3de1610f`

## Findings

### Critical

None.

### Important

**F1. D-44 loses the only check of three parts of its binding sentences, and names none of them as unchecked.** Blocking, within the task (the return step removed the description of the tests and most of the pair).
Place: `foundations/decisions.md`, D-44, *Verification*.
The base held each part by its pair of examples. The step dropped those examples as "held by a test", but no test holds them:

| Part of the binding sentences | Example at the base, now gone | What the tests hold |
| --- | --- | --- |
| "the button in `positive` has its text in `positive` at rest and under the pointer" | violates: the text of the button in `positive` changing its colour under the pointer | only the class `button positive` (`tests/view/shared-controls.test.mjs:133`, `tests/view/headquarters-screen.test.mjs:2309`) |
| "one sentence below the form in `warning`" | complies: the refusal of a form standing under the form in `warning` | the class `form-warning`, the role and the sentence (`shared-controls.test.mjs:2095`, `login-card.test.mjs:702`), never the colour |
| the destructive buttons have their text and frame in `danger` at rest "in every layout" | violates: a destructive button with a look of its own in the phone layout | the look outside `@media` only (`shared-controls.test.mjs:188`, `:1571`; `lookOf` reads a block of `@media` only when given it, and is not) |

The example that remains about „Zakończ” in the phone layout speaks of the background `highlight` under the pointer, not of the text and frame at rest.
Why it matters: *Verification* now says that only two parts are unchecked, so a reader takes these three as checked, and a later change can break them with every test green and no example to compare with (WAY-419).
Evidence: in a copy of the head I set the text of `.button.positive` and of `.form-warning` to `var(--text)` and added `@media (max-width: 699px) { .button.destructive { color: var(--text) } }`. The 70 test files of `tests/view/` and `tests/` that read the stylesheets or name these controls gave 1412 of 1412 passed, the same as unchanged, and the 11 token tests of `tests/invariants/` passed. Positive control: `.button.destructive` itself set to `var(--text)` fails two tests.
Fix: a test with a line `decision:` for each part, or the examples back and the parts named as unchecked.

**F2. The new sentence of D-44 has a part with no test and no mention: "a light pill".** Blocking, within the task.
Place: `foundations/decisions.md`, D-44, third paragraph from the start of "The screens build from the shared controls as well the sign at an edge", and *Verification*.
The test `shared-controls.test.mjs:5625` holds the icon, the arrow of the side and the name, not the look. The author's report lists the whole sentence as held by it. D-331 does name "the measures and the colours of the badge and of the sign at an edge" as unchecked, so the gap is known one entry away, but D-44, which now states the look itself, does not say so (WAY-419 asks for the mention in the decision's own *Verification*).
Evidence: in the same run the sign had a `panel` background, `danger` text and radius 0, so it was neither light nor a pill; all 1412 tests passed.
Fix: name the look of the sign as unchecked in D-44, or hold it with a test.

### Minor

**F3. D-44's *Rejected* does not say that what was weighed for the new sentence is unknown.** The sentence is marked the cycle's own, and the decisions template (`.the-way/elements/decisions/template.md`, WAY-428) has such a sentence add that line, as the entry already does for the shared checkbox. Form only; no sentence is read wrongly (WAY-364).

### Checked and found right

- D-44's new sentence agrees with the code: the sign is `ReactButton` of the kind `edge-sign`, light (`text-strong`), pill radius, icon and arrow of its side.
- D-134: the pair is rightly gone. The tag's colours are held by `map-page.test.mjs:110`, the circle's „✓” and frame by `region-strips.test.mjs:416`, the state circle in „Co daje” by `map-catalog.test.mjs:408`. No test draws the state circle in „Postęp”, as the entry now says; the base only described such a test, and had no example for it.
- D-149: *Verification* `none` is right; its parts are held by the tests with its lines in `region-strips`, `strip-lines`, `icons`, `catalog-lines`, `map-catalog`, `maps-screen`, `map-lines` and `completion`.
- D-291: the unchecked parts are named and the examples for the row and the cell stay. The tile's icon was only described at the base, with no example.
- The line of the `unmetFigure` test now quotes the sentence of D-331 it holds. The other new `decision:` lines stand at tests that hold part of the sentence quoted.
- The comment over `readyFrame` says what the code does: a pose behind the head goes to the depth before, under every layer there.
- No assertion of a test changed; no invariant test changed; no reserved choice, no code made for a test, no screenshot in the range.

## Declined to judge

- D-331, D-27, D-272, D-328 and D-986: written before this range and not changed in it.
- The comment "fifteen looks" in `src/browser/styles.css:441`: not in the range.

## Checks

| Check | Result |
| --- | --- |
| `git rev-parse HEAD` is the head given; `.the-way` at the pinned commit | yes, both |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `node scripts/build.mjs` in the copy | exit 0 |
| `node --test --test-concurrency=2` on 70 files, unchanged | exit 0, 1412 passed |
| the same 70 files with the look broken as F1 and F2 give | exit 0, 1412 passed: the breaks go unseen |
| `python -B -m unittest discover -s tests/invariants -p "test_*token*.py"`, broken look | exit 0, 11 passed |
| positive control on `shared-controls.test.mjs` | 2 failed, as they should |
| `archetype-meeting`, `knowledge-card`, `map-catalog`, `run-header`, `shared-controls`, `knowledge-lines`, `catalog-lines` at the head | 273 passed |
| Prettier `--check` on the six changed code files | exit 0 |

Not run: the whole `npm test` (left to CI by the handoff); the browser tests (`tests/browser/`), which I searched and which name neither these buttons nor the form warning; ESLint, since the range changes comments alone in code.
No check ran longer than 15 minutes. Free disk space before the runs: 67 GB.

## Reaches beyond the dispatch

- `.the-way/foundations/decisions.md`, WAY-419 and WAY-30, and `.the-way/elements/decisions/template.md`: the rule for a removed example or description.
- `.the-way/task-cycle/skill/return_step.md`: what the step must do.
- D-39, D-279 and D-507: whether another decision holds the colours of F1. The pair of D-39 names „Zakończ” in `danger` at rest and under the pointer, but not the phone layout, the button in `positive` or the refusal of a form.
- `src/browser/styles.css`, `src/browser/maps-screen.css` and the tests named above.

## Working copies

One worktree, `.runs/review-return/copy`, with a copy of `node_modules`; `.the-way` was not populated in it, since no check of the-way ran there. Removed with `git worktree remove --force` and `git worktree prune`; the directory `.runs/review-return/` with its logs is removed too. The reviewed worktree is clean.

## Unread material

None of what the dispatch names. Of the entries reached for beyond it, D-39, D-279 and D-507 were read without *Rationale* and *Rejected*.

## Searches not found or unclear

none

# Review of the fix, `3de1610f..4fb6f380`

PASS 4fb6f3800a02a8326fe710dedfae789a2b703a7c

## Findings of the findings file

- **F1: fixed.** Each of the three parts of D-44 now has a test with its line `decision:`, in `tests/view/shared-controls.test.mjs`, read in the computer layout and in the blocks of the narrow window. I broke each look on its own in a copy, and the matching test failed each time (table below).
- **F2: fixed.** The new test of the sign at an edge holds its ground in `text-strong` and the radius of a pill, at rest and under the pointer, in both layouts. D-44's *Verification* therefore needs no new mention.
- **F3 (Minor): remains**, for the request's list, as the findings were handed on.

## New in the fix

No Critical or Important finding. The change adds tests alone; the existing test of the destructive button keeps its assertions and reads more layouts. The expected values come from D-44, not from the code.

Minor, blocks nothing:

- **F4.** D-331's *Verification* still names "the colours ... of the sign at an edge" as checked by no test, while the light ground of the sign now has one, under a line `decision:` for D-44 alone. The decisions template lets a part read as unchecked until a line names it, and the sizes and the colour of the arrow and bust do stay unchecked, so nobody is misled into trusting a check that is missing.

## Declined to judge

None.

## Checks

In a copy of the head, `node --test tests/view/shared-controls.test.mjs`:

| Look broken | Result |
| --- | --- |
| none | 188 passed |
| text of the button in `positive` neutral at rest | the new test of that button fails |
| the same, under the pointer alone | the same test fails |
| the refusal under a form neutral | the new test of the sentence fails |
| destructive button, text neutral in the phone layout | the widened test fails |
| destructive button, frame in `control-border` in the phone layout | the widened test fails |
| the sign on `panel` | the new test of the sign fails |
| the sign with radius 0 | the new test of the sign fails |

The build, Prettier and ESLint on the changed file, and `foundation_check.py` (0 errors) pass. Every width condition the stylesheets use today is in the list the tests read. Not run: the whole `npm test`, left to CI. No check ran longer than 15 minutes.

## Working copies

`.runs/review-return/copy`, a worktree with a copy of `node_modules` and no `.the-way`; removed with its directory and pruned.

## Reaches beyond the dispatch

`tests/quality/eslint-size-rules.mjs` and D-425: whether the longer test file breaks the limit of size; the limit on a file does not cover `tests/`.

## Unread material

none

## Searches not found or unclear

none
