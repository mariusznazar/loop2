# Report: fix of the finding of the second review

**Status:** done

## Commit and files
- `d1aab0ea` test: :white_check_mark: hold that a craftsman stands as the craftsman on the screens
- `tests/view/headquarters-screen.test.mjs` +30 -0: picture band and card on Siedziba (D-550, D-446)
- `tests/view/character-screen.test.mjs` +28 -0: header card and slots (D-445, D-550, D-446)
- `tests/view/send-card.test.mjs` +20 -0: tile of the send card (D-550)

No product code. `foundations/decisions.md` unchanged: the Verification of D-445, D-446 and D-550 does not list this part as unchecked, and the new tests point to the three with `decision:` lines, so no sentence had to change.

## Important 1: fixed
Three new cases, each with a craftsman, assert the drawn files `craftsman-body`, `craftsman-start-head`, `craftsman-start-legs`, `craftsman-start-torso`.

Break shown for each place alone, in the built code (`dist/browser/view/`, ignored by git), the archetype of that one call replaced by `'elementalMage'`, the original bytes restored after each run. Probe: `reports/fix-whole-2-mutate.py`, run from the worktree root after `npm run build` as `python -B <path of the script>`; its output is `reports/fix-whole-2-mutate.log`. Each run held the three test files.

| Place | Built file | Exit | Failing test (the only one) |
|---|---|---|---|
| picture band | camp.js | 1 | "a craftsman stands as the craftsman in the picture band and on its card", at "the picture band" |
| card on Siedziba | team-cards.js | 1 | the same test, at "the card" |
| header card | character-screen.js | 1 | "a craftsman stands as the craftsman in the header card and among the slots", at "the header card" |
| slots | character-gear.js | 1 | the same test, at "among the slots" |
| tile of the send card | send-card.js | 1 | "a craftsman stands as the craftsman on its tile" |

As the code stands: 182 of 182 pass, exit 0.

## Checks
- `npm run build`: exit 0
- `node --test --test-concurrency=2 tests/view/{headquarters-screen,character-screen,send-card}.test.mjs`: exit 0, 182 pass (run again after the last edits and formatting)
- `npx prettier --check` on the three files: first exit 1 (send-card.test.mjs), after `--write` passes
- `npx eslint` on the three files: exit 0 (run before the formatting and the quotation edit)
- `python -B .the-way/elements/common/foundation_check.py`: first exit 1 (`character-screen.test.mjs:2250: the quotation does not begin a sentence of D-445`), quotation widened to the sentence's start, then exit 0, 0 errors
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0
- Not run: `npm test` (the handoff's common ground leaves it to CI), `tests/quality` (the size rules among them)

## Own-work check
Requirement: the test must not pass after the craftsman is replaced with the mage on each of the screens. Check: the five single-place breaks above; each failed exactly one new test.

## Reaches beyond the dispatch
The source of the views and their built files, and the helpers of the three test files, to place the cases and the breaks.

## Working copies
`.runs/fix-whole-2/` (scripts and logs): removed; the probe and its output are kept in `reports/`.

**Other places that state what changed:** none; the change adds tests and alters nothing a file states.

**Defects left uncorrected:** none met beside the finding (the reviewer's Minor on worn names ending in `-parts` is excluded by the handoff).

**Unread material:** none of what the handoff names. Of `guidelines/testing.md` (194 kB, asked for by AGENTS.md) read the rules on level, expected values, inputs, changing tests, behaviour, document imitation and test files in the gate (after the commit, no change needed), not the rest.

**Searches not found or unclear:** none.

## Choices
- Separate cases for the craftsman in the three files that already hold each screen, over one new file that would repeat their mounting helpers. Cost if wrong: the cases are moved.
- The tile of the send card got `decision:` of D-550 alone, since D-446 speaks of two places of the picture.
