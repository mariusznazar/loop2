PASS 4193e145421e2765e2f3ce21eaa6e29628b81432

# Review of the return step — `d7a70219..4193e145`

Blocking: 0. Minor: 0. Out of scope: 0.

## What was judged

- **The rule for „Teraz” in the styleguide** (`guidelines/styleguide-browser-view.md:1860`) agrees with the advisor's decision as the handoff gives it, with the stylesheet (`src/browser/run-screen.css`, `.now-row .now-text`, a line clamp of 2 under 1280 px only) and with D-334 (one height) and D-396 (no text over its frame). In a real browser a long text ends with an ellipsis in the second line on a phone and in the first on a computer, and the whole text stands in the accessibility tree, as the rule says. The rule stands in the list of the screen's own rules with its reason, as the styleguide template asks. It says nothing of the computer layout, which did not change. „Potem” keeps growing by the line; the rule names „Teraz” alone.
- **D-337 replaced by D-509 for the frame of the temperature cell** (the styleguide at line 611, `run-screen.css:1003`, `body-row-cells.tsx:148`): the binding part of D-337 no longer speaks of the frame and D-509 does. The rest of the CSS comment is only rewrapped. I repeated the search (`D-337` over src, guidelines, tests, .claude; the frame by its words and class names): no remaining place gives D-337 as the source of the frame. The citations left speak of the cell, the scale, the note or the alarm.
- **Task:** row 16 of *Settlements to record* moves the sentence on the frame from D-337 to D-509, which these citations follow. Row 20 (D-71) is conditional on task 11; the author leaves it for the merge of `main` and says so. The range adds no reserved choice, no behaviour and no screenshot file, and changes no test and no foundation entry.
- **The author's judgment** that this step alters no behaviour a user sees is right: only comments and guideline text changed.

## Findings

None.

## Note on the author's report (no finding against the range)

- The report lists "six spell trees" in the *Verification* of D-379 as a defect left uncorrected. It is none: the sentence reads "the six spell trees … standing among the twenty-one character skills before those of „Żar” and „Szron”", so six and two make the eight that `src/browser/sim/data/skills.ts` holds. Nobody should "correct" it to eight.
- For the request: the rule for „Teraz” was not settled by the task but by the day advisor, so the description of the request names it to the human, as the author's report already says.

## Declined to judge

- The four points the author lists for the merge of `main` (the invariant `scene-picture-coverage`, `USES_BACKPACK`, row 20, the sentences of „Teraz” from pull request 255): they concern commits outside this range, and the review of the reconciliation judges them.

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD` against the range; `.the-way` against its pinned commit | both agree |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| `npx prettier --check src/browser/run-screen.css src/browser/view/body-row-cells.tsx` | exit 0 |
| `git diff --check d7a70219..4193e145` | clean |
| `node --test --test-concurrency=2 tests/view/world-look.test.mjs tests/view/body-row-cells.test.mjs tests/view/body-row-warm-clothing.test.mjs` | 24 pass, 0 fail |
| `node --test --test-concurrency=1 --test-name-pattern="Teraz" tests/browser/screen-layout.test.mjs` | 1 pass, 0 fail |
| Probe `reports/review-return-probe.test.mjs` (run from `.runs/review-return/`, since its imports are relative to it): a long text put into „Teraz” in Chromium, in both layouts, with a look at the picture | ellipsis in line 2 on a phone and in line 1 on a computer; whole text in the accessibility tree in both |

The tests ran on the `dist/` the author built at 11:12, not on a build of mine. The first two runs of the probe failed on its own setup (no saved state of the player), not on the product.

Not run: `npm test` whole (the handoff forbids it), the typecheck, `tests/quality`, a build of my own, the `progression` measurement, a real screen reader (the accessibility tree of Chromium stands for it).

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-334, D-337, D-379, D-396, D-509 and D-793 whole, the binding parts of D-335, D-336 and D-450 — to judge the rule, the citations and the author's reported defect.
- `.the-way/product-guidelines/template.md` and `styleguide/template.md` — the form of the new rule.
- Commits `cc5e4bc2` and `ba38a4b0` (the first part of their diff), `now-rows.tsx`, the passages of `run-screen.css` and the tests of „Teraz” — whether the rule says what the code does.

## Working copies

`.runs/review-return/` held the probe and two pictures; removed. The probe is kept beside this report.

## Unread material

- `task.md`: read the table *Settlements to record* (most cells whole, cut at 900 characters a line) and the lines on „Teraz”, the frame, D-337 and D-509; the rest not read.
- `guidelines/styleguide-browser-view.md`: not read whole; read the section "The screen of a map run" as far as line 1885, lines 755–772, and what the searches showed.
- `guidelines/coding.md`: read to the first part of its *Examples*; its later examples and *Where in code* not read. `guidelines/testing.md` not read, as the range changes no test.
- The day advisor's decision itself: known only as the handoff and the author's report give it.

## Searches not found or unclear

none
