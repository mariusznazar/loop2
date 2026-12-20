# Report — executor of Slice 28

**Status:** done with concerns (concerns: the pair of examples of D-536, and files outside my Change that still name the mockup; both below)

## Commit

- `3b86445f` (base `bb27379c`): `guidelines/styleguide-browser-view.md` (+6/-8), `tests/view/tutorial-step-place.test.mjs` (+13/-3), `tests/view/tutorial-step.test.mjs` (+30/-5).

## What was made

- Rule "Hints of the tutorial" of the styleguide: `D-536` joins its *Decision* line; one new bullet says that the place of the frame of a step at its element and the scroll a step makes are given by D-536 and the rest by D-501, D-482, D-525 and D-529, and that a screen passes a zone to keep clear to the step and does not move the step. The rule's sentences on the menu bar, the row of warnings and the header of the screen of a map run are unchanged. No value of D-536 is copied into the styleguide.
- Size: to pay for the bullet, three other rules were shortened by one reason each, with what each rule binds kept: "Bars of the game" (reason of the ratios), "A name typed by the player breaks in its row" (reason), "The menu bar stays in sight when the screen of a map run opens" (reason), and in "A block over the screen closes where the click lands" the second reason that repeated the rule it points to. Result: 174 073 bytes (`wc -c`), 6 under the base 174 079.
- Tests: `decision: D-536` lines (quotations from the start of a sentence of D-536) at 19 tests of `tutorial-step.test.mjs` and 5 of `tutorial-step-place.test.mjs`, each at the test whose break is code going against that sentence: sentence 1 (order of places, 12 px, phone stuck, beside the element) at the tests of `stepPlace`; sentence 2 (level with the left edge, 8 px from the edges, header, open menu „Konto”, zone of the screen) at the edge, header, zone and menu tests; sentence 3 (fallback under, past each zone) at the three tests where no place holds the frame; sentence 4 (scroll of a first visit) at `standingScroll` tests and the test of the first scroll; sentence 5 (later moment) at the `laterScroll` and later-moment tests; sentence 6 (the player's scroll, again only at another element) at "scrolls ... once, and again for a new element". The comments that name `samouczek.html` and `showPop` are gone from both test files; the phrase "as slice 28's walk measured it" in a comment went too. Header comments name D-536.

## Checks (all run after `git add` of the files)

| Check | Exit |
|---|---|
| `npm test -- tests/view/tutorial-step.test.mjs` (30 pass) | 0 |
| `npm test -- tests/view/tutorial-step-place.test.mjs` (5 pass) | 0 |
| `wc -c guidelines/styleguide-browser-view.md` prints 174073 (at most 174079) | 0 |
| `git ls-files -z -- tests/view/tutorial-step.test.mjs tests/view/tutorial-step-place.test.mjs \| xargs -0 rg -n 'samouczek\.html\|showPop'` prints no match | 123 from xargs (no match; as the method says, read the output, not the code) |
| `python -B .the-way/elements/common/foundation_check.py` ("0 errors") | 0 |
| `npm test -- tests/quality/test_quality_invariants.py` (8 tests OK) | 0 |
| `npx prettier --check` of the two test files | 0 |

Not run: the full gate (not mine). No test failed, so no base measure was needed.

## Own-work check (WAY-164)

- Requirement most likely not met: a `decision:` line whose quotation is not a sentence of D-536 (or a test holding a sentence it does not break on), which the slice's goal makes a requirement.
- Check: after writing, I changed one word of a quotation in `tutorial-step-place.test.mjs` ("holds" to "hold") and ran the foundation check: `python -B .the-way/elements/common/foundation_check.py` exit 1, "the quotation stands in no binding sentence of `D-536`" at two lines; I restored the file and the check passed, exit 0 ("0 errors"). So the quotations are checked against the decision's text. That each test truly holds its sentence I judged by reading the test against the sentence (not a script).

## Walkthrough

My change alters no behaviour a user sees: it changes a guideline and comments of tests.

## Concerns and things named, not changed

- **The pair of examples of D-536** (`complies:`/`violates:` in *Verification* of `foundations/decisions.md`, around line 14891) is now partly held by tests (all six sentences have a test); per the template a decision whose tests hold its sentences in whole carries no pair, and the entry has no `tests:` clause. The foundation file is not in my *Change*; whoever writes foundation entries should drop the pair and add the `tests:` clause with the skill `the-way-record-decision`.
- **Other places that name the mockup** (outside my *Change*, found by the search for `samouczek\.html|showPop`, so named, not changed): `src/browser/view/controls/react-tutorial-step.tsx:56` and `:216`, `src/browser/styles.css`, `src/browser/tokens.css`, `src/browser/program-panel.css`.
- Test comment `tests/view/tutorial-step.test.mjs:650` still says "(the walk's numbers)": a process mention, no document, left.
- Line 1 of `tests/view/tutorial-step.test.mjs` is a few characters over 120 columns after adding D-536; prettier does not check comments.

## Other places that state what changed

Searched: `samouczek.html` and `showPop` over the files git lists (outside `.the-way`): found the five files above plus the two test files (cleaned). Searched the styleguide and the foundation for the rule of the place of a step by its words (`stepPlace`, `standingScroll`, `laterScroll`, "12 px", "keepClear", "under its element") and in Polish ("pod swoim elementem", "ramka kroku"): the styleguide's only statements are the rule edited here; no other place states the place of the frame as a rule that went stale. No code was taken over.

## Unread material

- `guidelines/styleguide-browser-view.md` read in part only: the rule "Hints of the tutorial" and its neighbours, "Bars of the game" to "Menu bar…", and the lines of the three shortened rules, with the headings of the whole file; not the whole 174 KB (the handoff allowed offset reads).
- `guidelines/testing.md` read to line 459 (the whole text; the "Where in code" list after it not).
- `foundations/decisions.md`: D-536 whole; D-501, D-482, D-525, D-529, D-82 not opened (their sentences were taken from the quotations already in the tests).
- `src/browser/view/controls/react-tutorial-step.tsx`: only the searched lines (names, `keepClear` use); not read whole.
- `.the-way/product-guidelines/styleguide/SKILL.md` and `styleguide/template.md` read whole; `product-guidelines/template.md` not read.

## Searches not found or unclear

- None not found. Unclear: the handoff says the styleguide goes "through `.the-way/product-guidelines/styleguide/SKILL.md`", a skill for refining a styleguide task with the human; I used its `template.md` ("Writing the file": point to the values, write none) as the rule for the new bullet.

## Choices

- New bullet gives no numbers and points to D-536 (rejected: restating order and distances; cost if wrong: two sources of a value to keep equal).
- Shortened only reasons that repeated the rule or a referred rule (rejected: dropping a Good or Bad example; cost if wrong: a lost example, not a lost rule).
- Sentence 3 of D-536 is quoted whole at the one test of "past each zone"; shorter prefixes elsewhere.

## Working copies

Made `.runs/executor-28/` for scripts and run logs; removed before return. None remain.
