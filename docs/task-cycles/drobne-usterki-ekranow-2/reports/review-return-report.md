PASS 1938ba82de548ffa08ee9a4f4a9c7d20fa2762cf

Review of the return step, range 3648af4d..1938ba82 (one commit, three files).

## Findings

### Critical

none

### Important

none

### Minor

1. `foundations/decisions.md`, D-75, first sentence and `tests:` of *Verification* (line 1064 and 1069): the list of what the permanent browser tests hold was not extended with the window „Autorzy grafiki”, while the same list in the skill `loop2-play` was.
   - What is wrong: D-75 lists the set by name and goes on "Every other player journey is checked manually after a change". `guidelines/testing.md:493` leans on that list ("Ścieżki gracza spoza zestawu testów w przeglądarce, który wymienia D-75"). After this commit the skill names one scenario that the decision it cites does not.
   - Why it matters: a reader of D-75 takes the scrolled window for one outside the set and checks it by hand. The cost is a needless check, not a lost protection: the test runs with `npm test`.
   - Why Minor: the last sentence of D-75 provides for a scenario that comes with the fix of a defect only a browser shows, so the new test departs from no entry, and the change does not write D-75. The author's report names the choice and its reason. D-88 needs nothing: its "measure of the layout" covers the test.
   - Evidence: the diff of the range; the text of D-75; `tests/browser/credits-window.test.mjs:68`.

## What was compared and holds

- D-27, new clause "the list of the window scrolling in it where it is longer than the window": true of the test. `tests/browser/credits-window.test.mjs` requires a way to scroll above 0, scrolls to the start, the middle and the end in both layouts, and requires the heading to stay at the same height, so a window that scrolls as a whole fails it. `src/browser/credits.css` gives the scroll to `.credits-window .credits`. The binding sentences of D-27 are unchanged, as *Decisions in play* requires.
- Skill `loop2-play`: the new item says what the test asserts, and the two copies are identical (`cmp`).
- Settlements 1–3 against D-147, D-334, D-335 and the code (`nowLine`, `nextLine`): they agree; the old exception of the resolution minute is gone from the sentences, *Verification* and code, and the variants not chosen stand in *Rejected*. Settlement 4 stands in `guidelines/styleguide-browser-view.md:1494` and agrees with the CSS.
- `rule-state-from-pick` ("in the minutes of an attack", as D-147 gives) and D-309 ("to the resolving of its turns") do not contradict the new text. No invariant and no invariant test changed in the range.
- No reserved choice, no trust boundary, no operation that cannot be undone, no code, no screenshot in the range. The author's judgment that nothing new binds after the merge holds.

## Declined to judge

- `README.md:95` tells the reader to expect "the collapsed section" „Autorzy grafiki” on Siedziba, where D-27 has a link that opens a window: it was so before this task and the range does not touch it. Out of scope.
- The code and tests of 3648af4d and before: read only to compare the entries with them; the review of the whole change judges them.

## Checks

| Check | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| `git diff --check 3648af4d..HEAD` | no output |
| `cmp` of the two copies of the skill | identical |
| `git rev-parse` of `.the-way` against the gitlink | both 49639a42 |
| `git log`, `git status --short` | HEAD 1938ba82, clean |

Not run:

- The browser test of the credits window: the handoff says no browser is needed, and 4.8 GB of memory was free, under the 5 GB it requires. That the test passes is unverified here; what it asserts was read.
- `tests/quality/test_source_tool_scope.py`, which the author reports as 4 OK: not repeated, for the same limit of memory.
- The `prettier --check` failure the author reports on the skill as older than the edit: not repeated.
- The full gate: the cycle's own run.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-75, D-88, D-147, D-309, D-334 (from its binding sentences to part of *Verification*), D-335 (the same) and the invariant `rule-state-from-pick`: to check the author's claims that they need no further change.
- `tests/browser/credits-window.test.mjs`, `src/browser/credits.css`, part of `src/browser/over-screen.css`, and the diff of guidelines and `src/` for 3648af4d~3..3648af4d: to compare the entries with the code.
- Matching lines of `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` and `README.md`: the repeated search for other places that list the browser tests or name the window.

## Working copies

None made; the directory `.runs/review-return/` was not created.

## Unread material

- Of the dispatch: the skill `loop2-play` was read in its changed part and its opening, not whole. The rest of the dispatch was read whole.
- Of the reaches: the guideline files were read by matching lines, not whole; *Rationale* and *Rejected* of D-334 and D-335 were read only as lines a search showed.

## Searches not found or unclear

none
