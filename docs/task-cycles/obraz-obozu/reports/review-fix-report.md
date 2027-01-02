PASS 0a72bd54aceb97bb64f9f1bd2af2530d1f9b00ae

# Review of the fix, obraz-obozu, `e7caac021..0a72bd54a`

## The findings of the file

- **5 (Important) — fixed.** D-04 (`foundations/decisions.md:68-69`) names the camp picture of Siedziba (D-1690) beside the scene for the setting for reduced motion. D-532 gives the camp picture the two sources "whether its pictures have loaded" and "whether the browser can draw it". `guidelines/styleguide-browser-view.md:1388` says the same as D-04. The code that reads them did not change. Tests hold both sentences by lines `decision:` (`camp-view.test.mjs`, `camp-canvas.test.mjs`). The clause `tests:` of D-04 was removed as the decisions' template asks. The parts it named have tests with lines `decision: D-04`, except the memory of the hints, which now stands as unchecked; by the template a part whose test has no such line reads as unchecked.
- **1 (Minor) — fixed.** Both test files stand in *Files* of the integration test recipe.
- **2 (Minor) — fixed.** In the new screenshots the idle and stopped cook and craftsman sit with stretched legs, at once and twice the size. The seated mage is told by its legs more than by its height, as the fix report says; whether that is enough is the author's look at the screenshots.
- **3 (Minor) — fixed.** The close-up paints only the chosen character's mark. The new test fails on the old `camp-canvas.ts`. The styleguide rule gives the true reason now.
- **4 (Minor) — fixed.** The focus goes to the control of the character taken. The assertion fails on the old `camp-view.tsx`.
- **6 (Minor) — fixed.** The repeated sentences are replaced by references to D-396, D-1691 and D-1690.
- **7 (Minor) — fixed.** The hand-over calls `focus({ preventScroll: true })`. The assertion fails on the old `camp-view.tsx`.

## New findings in the fix

**Critical:** none. **Important:** none.

**Minor:**

1. `foundations/decisions.md:170`, D-04, *Rejected*. The added sentence stands in the middle of another one: "it would become sensible if movement and For the system's setting for reduced motion read for the camp picture of Siedziba: unknown. / collisions became the heart of the game's fun". The rejection of Godot can no longer be read as a sentence. No binding sentence is touched and no check sees it. Correction: move the added sentence to the end of the *Rejected* field. It is one line, and worth making before the merge, since a decision's record stays.

## Out of scope

- D-1690 and D-1691, *Verification*: still say that no test checks them, while tests carry lines `decision:` for both. The fix did not touch these entries; its report names the same.

## Declined to judge

- Whether the seated mage is good enough as a drawing: the task leaves the look to its author.

## Checks run on the head

- `npm test -- <file>`, each exit 0: `tests/view/camp-canvas`, `camp-view`, `camp-pictures`, `camp-scene`, `camp-figures`, `camp-choice`, `tutorial-step`, `tests/sim/camp-scene-data`.
- Old `camp-view.tsx` under the new tests: exit 1, the press test and the „›” test fail, as they should. Old `camp-canvas.ts`: exit 1, the test of the marks fails, as it should.
- `foundation_check.py`: 0 errors. `check_instructions.py`: 0 errors, 0 warnings. `test_styleguide_length.py`: exit 0. `git diff --check`: exit 0.
- The six retaken screenshots: all six viewed.

**Not run:** the full suite, `tests/browser/`, type check, ESLint and Prettier (the fix report gives the last three as clean); the scroll of finding 7 in a real browser. No CI run exists for this branch: it is not pushed.

**Long checks:** none over 5 minutes.

**Reaches beyond the dispatch:** read from the screenshots repository at the commit the fix report names; `tests/view/tutorial-tracker.test.mjs` read for the hints part of D-04.

**Working copies:** a worktree at `.runs/review-fix/head` and the screenshots at `.runs/review-fix/shots`; both removed.

**Unread material:** none

**Searches not found or unclear:** none
