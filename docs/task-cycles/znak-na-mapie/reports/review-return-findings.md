# Blocking findings of the review of the return step (the reviewer's words): the report reports/review-return-report.md, items F1 and F2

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

