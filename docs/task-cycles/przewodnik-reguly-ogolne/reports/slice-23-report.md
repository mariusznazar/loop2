# Slice 23 report: the screen of a map run (scene, world-area, body-row-motion)

**Status:** done

**Commits:** `115cbb2a` on `task/przewodnik-reguly-ogolne`, base `550eaaaf`.

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/view/scene.test.mjs` | 0 | 1 |
| `tests/view/world-area.test.mjs` | 1 | 1 |
| `tests/view/body-row-motion.test.mjs` | 2 | 1 |

Only comment lines changed. No test, expectation or assertion was removed or weakened.

## Changes

- `tests/view/scene.test.mjs:987`: the line `decision: D-40 "The badge over the mage's head ... so does the icon flying to the mage"` was removed. The test at line 986 (a gathering ends with a piece more in the backpack, the icon flies on a plaque) already holds `decision: D-365 "When a gathering ends with a piece more in the backpack"` at line 988, which quotes the flight. Nothing new was added there. The badge part was not added as D-320 because neither test checks the badge.
- `tests/view/world-area.test.mjs:750`: `decision: D-40 ...` replaced by `decision: D-512 "The icons of the drawing of the game map (D-19), which stand on `tile-revealed` (D-41), stand in `text-strong`, a role of the kind text, though they are no text and no text stands beside them"`. The test at line 749 checks that the icons of the drawing take `text-strong`, which is what D-512 says.
- `tests/view/body-row-motion.test.mjs:530`: the comment that cited the styleguide rule "The body row of a map run" now says the text stands still as decision D-450 gives it, and that the styleguide's section "The screen of a map run" holds that decision for the body row. The section `### The body row of a map run` no longer stands in `guidelines/styleguide-browser-view.md`; the section `### The screen of a map run` at its line 1605 lists D-450 and D-509.

## Checks

- `node --check tests/view/scene.test.mjs`: exit 0
- `node --check tests/view/world-area.test.mjs`: exit 0
- `node --check tests/view/body-row-motion.test.mjs`: exit 0
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 8 errors, none at `tests/view/scene.test.mjs` or `tests/view/world-area.test.mjs`. The errors left are at:
  - `tests/view/condition-window.test.mjs:757` (D-44)
  - `tests/view/menu-bar.test.mjs:471` (D-44)
  - `tests/view/previous-save.test.mjs:1041` (D-44)
  - `tests/view/run-header.test.mjs:208` (D-44)
  - `tests/view/run-header.test.mjs:209` (D-311)
  - `tests/view/run-header.test.mjs:626` (D-40)
  - `tests/view/run-header.test.mjs:627` (D-39)
  - `tests/view/run-header.test.mjs:679` (D-39)
  
  These belong to later slices. Before my edit the same check also listed `scene.test.mjs:987` and `world-area.test.mjs:750`; both are gone now.
- The first version of the scene quote was a D-365 quote that did not begin a sentence, and the check reported it as `does not begin a sentence`. It was removed, see above.
- `npm test`: not run (held back by the launch message). Nothing else of the full gate was run.

## Own-work check

- Requirement: the decision lines in the two files quote binding sentences word for word, each for what its test holds, and the body-row comment names where its rule stands.
- Check: the foundation check and `node --check` above. The foundation check shows no error at a line of the two files.
- Result: passed.

## Other places that state what changed

- Searched: the words "The body row of a map run" in `guidelines/` and `tests/`. Found the comment at `tests/view/body-row-motion.test.mjs:530`, changed. The styleguide no longer holds that section, so nothing in it to change.
- Searched: the phrase "the icon flying to the mage" with the drawing-of-the-map sentence in `foundations/`. It stands in D-43 and in D-365 and was not changed; D-43 is quoted by the tests, not changed by me.
- Not searched across the whole repository: the comment at `tests/view/world-area.test.mjs:746` still says "(D-40, D-43)" about the icons of the drawing. That is a comment, not a decision line, and it is outside my dispatch's lines. Named here, not changed.
- Named, not changed: the comment at `tests/view/body-row-motion.test.mjs:528` says the text "does not rise, as loop's does". I did not find a binding sentence that says the text does not rise; D-450 says only that the text stands still and goes. The comment's claim is unquoted now. Not changed.

## Unread material

- `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/styleguide-browser-view.md`: named in the slice's *Read*; I did not read them whole. I read only the headings of the styleguide (`rg "^## |^### "`) and the section `The screen of a map run` (lines 1605-1617). Reason: the change is comment-only and the decision lines follow the foundation check.
- `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:52-52` (To do, item 7): not read. The slice's *Goal* carries its content.
- `foundations/decisions.md:13613-13659` (D-320) and `:13767-13781` (D-365): not read in the given ranges; read through `decision_index.py --decision` for D-320, D-365, D-40, D-507 to D-514.

## Searches not found or unclear

- The rule "The body row of a map run" as a section of the styleguide: not found; it was no longer there.
- A binding sentence that says the text of a blow does not rise (the claim of the comment at `tests/view/body-row-motion.test.mjs:528`): not found in `foundations/decisions.md` or `guidelines/styleguide-browser-view.md`.

## Working copies

None made. Nothing to remove.

## Reach beyond the dispatch

- Read the make-change method and slice.md whole, as the dispatch's variant names them.
- Read the decision text of D-40, D-320, D-365, D-507 to D-514 through `decision_index.py`, to find where the moved sentences now stand.
- Read `tests/view/scene.test.mjs` and `tests/view/world-area.test.mjs` only around the named lines.

## Defects left uncorrected

- None of the defects of my task. The comment `tests/view/world-area.test.mjs:746` naming D-40 is named above, not corrected.
