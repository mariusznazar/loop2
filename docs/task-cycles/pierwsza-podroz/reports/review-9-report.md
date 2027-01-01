FAIL f416079e6d143b652d3eb6065ed2c2475ea8126d

Review of Slice 9, range 680ec3bee..f416079e6. One blocking finding (Important), one Minor, none out of scope. The code meets the slice's Goal; the blocker is that one of its address rules contradicts D-281 as it stands.

## Important

### 1. `#/postac/{n}/podroz` with no journey opens Postać, which D-281 does not allow

- **Place:** `src/browser/view/screen-address.ts`, `resolveScreen`, `case "journey"`, and the doc comment above it, which cites D-281 for this behaviour; `tests/view/journey-address.test.mjs` (case "#/postac/{n}/podroz opens the journey of that character, else the character's screen, else Siedziba") and `tests/view/screen-address.test.mjs` (case "the screen of a journey stays for the character on it ...").
- **What is wrong:** D-281 (`foundations/decisions.md:4962`) lists the fallbacks: "`#/postac/{n}/przejscie` with no map run the screen Postać of that character, `#/programy/{n}` with no such program `#/programy`, and any other Siedziba". A journey address with no journey of that character is "any other", so D-281 sends it to Siedziba. The rationale closes the other reading: "the rule that an address leading nowhere opens the nearest screen names only the two addresses above as falling back to a nearer one". The sentence this task added to D-281 only names the two addresses and says nothing of their fallback. The range leaves it so, and no later commit on the task branch changes it.
- **Why it matters:** the code departs from a binding decision under the invariant `page-address-fragment` ("only a screen that D-281 names or the nearest existing one"). The two tests fix the departing behaviour, and their `decision:` line quotes the sentence that names the addresses, which does not give the expected value. `guidelines/testing.md`, "Where the expected value comes from", says a requirement the foundation does not yet carry goes into the foundation first.
- **Mandated:** the plan's Goal of Slice 9 asks for Postać, and this matches the task's "the screen of a journey is as the screen of a map run" (To do 4). It is still a defect. The fix that keeps the code is one sentence in D-281 through `the-way-record-decision`: `#/postac/{n}/podroz` with no journey of that character opens Postać of that character. The tests then quote it. The other fix is to send the address to Siedziba. The final slice of the plan that corrects the *Verification* of D-281 and D-1474 names only their *Verification*, so nothing planned adds this sentence.
- **Evidence:** the entry's text against the code; both test files pass with the Postać fallback (runs below).

## Minor

### 2. The two stubs are drawn with `createElement` in a `.ts` module

- **Place:** `src/browser/view/journey-entry.ts`, `headingScreen`.
- `guidelines/coding-browser-module.md`, "TypeScript i DOM": a screen is a function component in a `.tsx` file. The heading is React's, so nothing is built through the DOM API beyond the host, but there is no component. No user effect; Slices 20 and 22 replace both uses. Whichever is later must delete `headingScreen`, as the executor notes.

## What was checked and holds

- `#/mapy/podroz` is read before the map pattern; the journey pattern is anchored and its number goes through the same `number()` as the other addresses. Crafted forms (trailing slash, upper case, zero, too large, a suffix) are in the no-screen table.
- The page gives Siedziba until `journeysOpen`.
- Landing: map run first, then journey, then Siedziba, for `sign-in` and for `address` with an empty fragment; `link` still gives Siedziba; a reload at another address keeps it (D-96, D-1474).
- Menu marks: "maps" for the page, none for the screen.
- Both entries are `while-shown` and taken down on leaving; a constant key is right while one journey exists.
- On the journey screen the bar keeps "Wróć do przejścia" (`returnToRunEntry` is left out only on `run`), as To do 11 asks.
- The change to `tests/view/screen-registry.test.mjs` (outside *Change*, in *Checks*) follows from the two new kinds and keeps the expected refusal; it is not a weakening.
- Executor's list of other places: I searched `src/browser/view` for tests of the screen kind. `tutorial-layer.tsx:322` and `tutorial-tracker.ts` name `run` alone; hints on the journey screen (To do 4) belong to the slice that fills that screen, not to this stub.
- Walk: the executor's judgment that behaviour changes agrees with the diff; the walk is left to Slice 25 by the plan, with that reason; no screenshot is among the commits.
- Reserved choices: none taken. Operation that cannot be undone: none.

## Declined to judge

- The *Verification* of D-281 and D-1474 now says no test checks what the new tests check: the plan's closing slice names exactly this correction.
- The content of the two screens, their styleguide sections and stylesheets, the pause on leaving the journey screen and its tutorial hints: Slices 20 to 22.
- `tests/browser/screen-layout.test.mjs` failing for the two new kinds: announced by the Goal, Slice 24; not run (no browser).
- A load now lands on a stub screen with no way to resume the journey: between slices of one task branch, and nothing in the game sends a journey from this slice.

## Checks

All in a detached worktree at f416079e6 with a `node_modules` junction.

- `npm test -- tests/view/screen-address.test.mjs`: exit 0, 76 passed
- `npm test -- tests/view/journey-address.test.mjs`: exit 0, 4 passed
- `npm test -- tests/view/screen-registry.test.mjs`: exit 0, 15 passed
- `npm test -- tests/view/page-screens-by-address.test.mjs`: exit 0, 23 passed
- `npm test -- tests/view/screen-focus.test.mjs`: exit 0, 2 passed
- `npm test -- tests/view/character-screen.test.mjs`: exit 0, 49 passed
- `npx eslint` on the seven changed files: exit 0
- `npx prettier --check` on the same: exit 0
- `node tests/quality/eslint-size-rules.mjs`: 0 over a threshold
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors
- Not run: the whole `npm test`, the browser tests (handoff limits). The executor's claim that the new tests failed on the base code was not re-run.

## Reaches beyond the dispatch

- `screen-registry.ts` (`createScreenRegistry`, `show`), `tests/view/page-setup.mjs` (`shownScreen`, `onPage`): how entries are built and how the tests read the shown screen.
- D-212 in `foundations/decisions.md`: how a loaded journey comes back. D-410: heading only, from the same search.
- `plan.md` (*Foundation entries* table, Slices 1, 20, 22, the closing slice) and `task.md` *Settlements to record* and the list of changed sentences: whether anything planned covers findings 1 and the stale *Verification*.
- `git log` and `git diff` of `foundations/` from the head to the task worktree's HEAD: whether D-281 was amended later.
- A grep of `src/browser/view` for tests of the screen kind.

## Working copies

`.runs/review-9/` (worktree `head`, its `node_modules` junction, logs): removed, the junction first with `rmdir`.

## Unread material

none

## Searches not found or unclear

none
