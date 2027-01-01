# Findings for the one fix

## From the review of the whole change (in the reviewer's words)

Head reviewed: 19d2df14c. The reviewer's evidence stands in `review-whole-report.md`.

### Important

**I-1. D-1193: two new parts of the sentence have no test, and one line `decision:` points at a test that does not hold its sentence.** Blocking, within the task. Comes from no slice (there is no plan); commit `7ab1b242f`.

- Place: `foundations/decisions.md`, D-1193; `src/browser/view/controls/react-tutorial-step.tsx`, `topCover`; `tests/view/tutorial-step.test.mjs:1099` and `:1265`.
- What is wrong:
  - "In both layouts that row lies so over an element that stands after it in the page." Only a page 360 px wide is tested. The computer layout is the new part, since a bar of tabs counts on a phone alone.
  - "a bar of tabs that sticks ... there to the foot of the row of a journey that waits ... takes it to the foot of the bar". No test puts the row and a bar of tabs over one element, so nothing holds that the two heights add up. `tests/view/journey-links.test.mjs` holds only the style `top` of the bar.
  - The line `decision: D-1193 "In both layouts that row lies so ..."` at `tests/view/tutorial-step.test.mjs:1099` stands at the test of the bar of tabs, which has no row of a journey in it.
  - *Verification* of D-1193 names other unchecked parts and neither of these.
- Fix: one case at a computer's width; one on a phone with the row and the bar together, whose scroll leaves room for both heights; take the wrong `decision:` line off the test of the bar.

**I-2. D-283: "and neither the player nor a discovery had" has no test for the discovery.** Blocking, within the task. Commit `fd658d37c`.

- Place: `foundations/decisions.md`, D-283 (*Verification*: `none`); `src/browser/view/run-screen-state.ts`, `goesOn`; `tests/view/journey-screen.test.mjs:282` and following.
- What is wrong: the test of the question and the animation runs each case on a journey that goes and on one the player paused. No case starts from a journey that stands at a discovery. Both tests with this `decision:` line quote the whole sentence.
- Fix: a third starting state in that test, paused with a discovery; after leaving, the journey is still paused and its discovery still stands.

### Minor (within the task)

**M-1. `guidelines/coding-browser-module.md`, "Pasek menu w Reactcie", no longer describes the boundary of the menu bar.** It says `createMenuBar` returns `element`, `update(props)` and `dispose()`. It now returns `sign` too, which `createPagePlaces` puts first in `main` (`src/browser/view/menu-bar.tsx`, `src/browser/view/page-places.ts`). One sentence closes it.

**M-2. D-250: *Verification* says "No invariant and no test checks a stop at a discovery or the screen after an end", with no word that this concerns earning loops and the camp alone.** The new test "a discovery, a pause and an end stop the outing they fell in and not the other" checks both stops for a map run and a journey. The examples below the sentence show what is meant, so it misleads little.

**M-3. D-1472: the sign after a return is tested for its text, not for going away at „Restart” and „Zakończ”.** The author's report names it, *Verification* does not. The discovery and the death are tested with the buttons, and the code path of a return is that of a death, so one more row in the table of that test is enough.

**M-4. `.claude/skills/loop2-play/SKILL.md` and its copy, step 3 "Read its sign": one line runs far past the width of the text around it** ("bar of tabs on a phone, stands under it. They stand until ..."), and "They" stands after two sentences about the row.

## From the red run of all tests on GitHub (head 19d2df14c)

Three tests fail, and the change causes it: the base's stylesheets give 0, which the tests expect. Each still expects the top edge of a stuck element at 0, where the change now gives `var(--journey-sign-cover, 0px)`:

1. `tests/view/run-screen-phone-look.test.mjs:184` — "every ancestor of the bar of the tabs below the column draws no box in the phone layout, and none clips or scrolls": expected "0px", got "var(--journey-sign-cover, 0px)".
2. `tests/view/shared-controls.test.mjs:4364` — "the stylesheets keep the bar at the top of the window on the surface it stands on, and scroll its tabs sideways, whole, with no scrollbar": "at the top: expected a true value, got false".
3. `tests/view/rule-editing.test.mjs:282` — "the editing of a rule opens with „← Program” and the breadcrumb ... in a bar pinned to the top of the column": "pinned at the top: expected a true value, got false".

Each test must still hold what it held (the bar sticks at the top of the window while no sign waits). If any of them shows that the code, not the test, is wrong, say so and fix the code. Search for other tests in `tests/browser` and `tests/view` that read the top of these sticky elements.

## From the walk through the running game (not graded by the reviewer)

The walk's report is `walk-report.md`.

**F1 (computer, 1280 x 720).** When the sign of a waiting journey arrives while a tutorial step already stands (seen with the step „Krainy i mapy” on Mapy), the step's card moves under its element and out of the window: „Dalej” and „Pomiń” are not visible until the player scrolls. A wheel scroll of 200 px brings it whole into view. When the sign is already there as the step comes to stand, the page scrolls itself and the card is whole. The change of this task causes the arrival of the row. Fix it where the fix is small and keeps the behaviour of a step otherwise; where it is not, say why and leave it.

**Side observation.** On a game with the tutorial on, a journey stands at minute 1 under the step „Jak {imię} wybiera regułę” until „Wznów” or leaving the screen, while `.claude/skills/loop2-play/SKILL.md` says „A journey starts running, with no tutorial pause”. Correct the sentence if it is not true of the code.
