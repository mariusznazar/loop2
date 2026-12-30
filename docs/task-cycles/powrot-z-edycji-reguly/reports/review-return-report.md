PASS b17b63f2aebfe20af1d6039473bd1d356ca8377e

Review of the return step, range `db41ba21d..b17b63f2a` (one commit; HEAD confirmed).

## Critical

none

## Important

none

## Minor

1. **D-1221 does not say what the commit says it now says** — `foundations/decisions.md`, D-1221, first sentence.
   The commit message gives as the reason of the rewording that an editing closed by the question
   „Zapisać, odrzucić, wrócić?” or by another program marks nothing, "which the code did and the
   decision did not say". The decision still does not say it: "As the player closes an editing" only
   implies it, and a press that shows another program is also an act of the player that closes the
   editing. The author's report names this openly. The code marks nothing there, as the task's *Out of
   scope* requires (my probe below for another program; `open-rule.ts` read for the question, where
   neither `closed` nor `gone` is called). Neither case has a test. It costs a later reader a guess and
   breaks nothing now. A half-sentence in D-1221, or a test of the two cases, would settle it.

2. **The new assertion requires a line where the reworded sentence no longer gives one** —
   `tests/view/rule-return.test.mjs:534`, `lineBetween(held.root) === null` compared with `hidden`.
   For `hidden === false` it demands a line after a rule or a group was taken out of the saved program
   from outside (`takenAway`), not deleted by the player in its editing. D-1221 now gives the line only
   "Where the player deleted the rule or the rule group in its editing"; the wording before this commit
   covered the case. The shown half serves as the control that tells the hidden half apart, so the
   assertion is useful, but it pins behaviour no entry sets, and the test quotes D-1220 alone. I did not
   establish that a player can reach this case on a shown screen.

## Beyond the task

none

## What was checked against the task and the entries

- **D-1221** against rows 3-7 of *To do* and row 2 of *Settlements to record*: the rewording keeps the
  meaning of the row and agrees with `open-rule.ts`, `list-return.ts`, `change-marks.tsx` and
  `program-panel.css`. „Rozwiń na reguły” goes the way of `gone` and draws frames and no line, as the
  first paragraph says.
- **D-1220, D-350, D-499**, read whole, not altered in the range: they agree with the code and with each
  other. "the player closes an editing" is now the shared wording of D-1220 and D-1221.
- **Styleguide bullet**: agrees with D-1221 and the stylesheet. One clause changed; the shape of the
  rule did not, so I compared nothing further with the template of the-way.
- **Quotations** in the tests match the entries word for word; the old wording stands nowhere.
- **Parts of the altered sentences (WAY-419)**: I opened the tests for the frame, its time, thickness,
  colour, fading, place and the cases of a change; the line, its time, thickness, colour and places; and
  the neighbours left bare. Each is held. The background and the bar staying in sight is named unchecked
  in *Verification*.
- **The added assertions** each fail when what they protect breaks (probes below).
- No invariant test changed. No reserved choice, no trust boundary, no screenshot in the range. No
  product code changed, so no walk was due in this step.

## Declined to judge

- The product code of the earlier commits, save where the entries are compared with it: it lies outside
  the range of this review.

## Checks

| Check | Result |
|---|---|
| `node --test --test-concurrency=2 tests/view/rule-return.test.mjs`, in a copy with my probe added | 27 pass, 0 fail (26 of the file and the probe), 37 s; exit code not kept, the count is the evidence |
| Probe: rule 2 changed, then `showProgram(2)`, then `showProgram(1)` with the editing left open | the list stands, no frame in either program |
| Mutation: the timer in `dist/browser/view/list-return.js` keeps a mark that has a deletion (`setMarks((m) => m.deleted ? m : null)`); only "a mark goes after a second" run | fails at "the line goes as the frame" |
| Mutation: `opacity: 90%` in `@keyframes change-mark` of `program-panel.css`; only "the frame and the line stand" run | fails, `90%` in place of `0%` |
| Mutation: `gone` sets a line where the list is hidden, moving neither page nor focus; only the "hidden screen" test run | fails at "rule, hidden: line" |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn |
| Search of the old wording ("As an editing closes", "Where a rule or a rule group was deleted", „Po zamknięciu edycji”) over all tracked files | no place left |

The third mutation reaches the line the author's own breaking of the marks did not: his stopped at the
frame. The tests ran on the `dist` present in the worktree; no source changed in the range.

Not run: the full gate and `tests/quality`, which are CI's; the question „Zapisać, odrzucić, wrócić?” was
read in the code, not run. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `guidelines/testing.md`, whole: the range changes a test.
- `guidelines/styleguide-browser-view.md`, only the rule "Program editor and the editing of a rule" and
  the passage that names D-1221: the range changes one bullet there.
- D-288, D-303, D-306 and D-987 in `foundations/decisions.md`, their binding text: the neighbours of
  D-1221 on closing, deleting and copying.
- `src/browser/view/open-rule.ts`, `list-return.ts`, `change-marks.tsx` and the marks in
  `src/browser/program-panel.css`: to compare the entries with the code.

## Working copies

`.runs/review-return/` (a copy of `dist`,
`src`, `tests` and `package.json`), removed.

## Unread material

Of the files the dispatch names: none. The styleguide was read in the passages named above, not whole.

## Searches not found or unclear

- Whether a rule or a group can vanish from under an open editing on a shown screen other than by the
  player's own act in that editing (Minor 2): not established.
