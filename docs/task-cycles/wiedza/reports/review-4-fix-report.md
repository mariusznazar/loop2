PASS c86c5d04ba8edbdddf06b541cf7356a5283a317b

# Review of the fix of slice 4 (review-4, fix round)

- Range: `d958bc31..c86c5d04`, one commit `c86c5d04` („docs: :memo: say in D-519 that bringing the hints back takes the mark off, the pause staying”). `git rev-parse HEAD` = `c86c5d04ba8edbdddf06b541cf7356a5283a317b`, which matches the head given.
- Files: `foundations/decisions.md` (D-519: second paragraph, *Verification*, *Rejected*) and `tests/sim/hints.test.mjs:585` (the `decision:` line).
- What bounds this review: the findings file `reports/slice4-fix-findings.md` (Important 1 alone) and the fix report `reports/executor-4-fix-report.md`. The orchestrator ruled that amending D-519 is within the task (item 14 (a)).
- Counts: findings fixed 1 of 1; new blocking 0; new Minor 3; Minor remaining from the first round 1 (it was not in the findings file).

## The findings of the findings file

1. **Important 1: D-519 stated the mark's lifetime more narrowly than the code. Fixed.**
   - D-519, second paragraph, now ends with „Bringing the hints back (D-280) takes the mark off such a map run too, and its pause stays as it is.” This matches `restoreHints` (`src/browser/sim/hints.ts:25-34`): the mark comes off a map run that carries it, and `paused` is left alone.
   - *Verification* now names that the mark is taken off by bringing the hints back, the pause staying.
   - The test's `decision:` line quotes the new sentence word for word, and the foundation check confirms the quotation (see Checks).
   - The two earlier sentences of the paragraph keep their wording. So the quotations of them stay valid: `tests/sim/tutorial.test.mjs:96`, `:121`, `:141`, `tests/sim/saved-game.test.mjs:2551`, `tests/view/tutorial-paths.test.mjs:389`, `:414`.
   - A later reader of D-519 now finds the behaviour stated, so the defect the finding named no longer exists on the new head.

## The amended wording, against the element's limits and the rest of the foundation

- **Limits of the decision template** (`.the-way/elements/decisions/template.md`, "Binding sentences"): one to three sentences per paragraph, at most 300 words per paragraph and at most 600 words across all paragraphs. The second paragraph now has three sentences and well under 300 words. `foundation_check.py`, which counts these limits for every decision whose binding sentences a change alters, reports nothing for D-519.
- ***Rejected*:** the new line „For the sentence on bringing the hints back, what was weighed is `unknown`.” follows the template's rule for a sentence the cycle writes on its own (template lines 110-120, WAY-428). No row of *Settlements to record* and no statement of the human names the ways weighed for it. The plan's *Choices* row is the cycle's own weighing, not the human's. The existing rejected way is kept.
- **The other sentences of D-519.**
  - The first paragraph says which map run the player starts begins paused. The new sentence does not touch that.
  - Sentence 1 of the second paragraph („… until „Wznów” or a game minute passed takes it out of that pause”) reads as a full list on its own. Sentence 3 extends it with „too”. Together they say what the code does. Minor 3 below covers the wording.
  - Sentence 2 (after a reload, the window and the steps stand only on a map run that carries the mark) is what makes the new sentence work: with the mark gone, after a reload the window does not stand on that map run. That is the outcome item 14 (a) requires.
- **Entries that cite D-519.** No entry of `foundations/` cites D-519 besides its own heading; I searched `D-519` over the repository, excluding `dist`, `node_modules`, `.runs` and `.the-way`. No invariant derives from it. D-482, third paragraph („Brought back, … those of the first map run at the next map run the player starts”), agrees with the new sentence. The code comments that cite D-519 are covered under Minor 2.
- ***Relations*:** the new sentence cites D-280, which *Relations* does not list. The first paragraph already cites D-280 the same way, so the fix changes nothing there.

## New findings in the fix (Minor, block nothing)

1. **The *Verification* of D-519 now holds a file path and a test name, which the template forbids.**
   - Place: `foundations/decisions.md:14634`: „… the mark taken off a first map run waiting in its pause by bringing the hints back, the pause staying (`tests/sim/hints.test.mjs`, „restoring the hints takes the tutorial's mark off a first map run waiting in its pause, and the pause stays”); …”.
   - The rule: the template, "Verification", says the `tests:` clause names the parts of the sentences the tests hold „with no path, no test name and no number: the lines `decision:` find the tests, so the clause is no second copy of the link” (WAY-12, WAY-18). No other *Verification* in the log names a test by path and name; the one other `tests/` path, at `foundations/decisions.md:1393`, belongs to a different construct.
   - Why it matters: the parenthesis is a second copy of the link the `decision:` line already makes. A later rename of the test leaves the copy wrong, and no script reads the clause.
   - Grade: Minor by WAY-364, because the entry's content agrees with the code. My first-round finding asked for *Verification* to „name the case of `tests/sim/hints.test.mjs`”, which invited this form. The fix is to drop the parenthesis and keep the words before it.
2. **The doc comment of the field `pausedForTutorial` still describes the old behaviour of the mark.**
   - Place: `src/browser/sim/types.ts:538-541`: „Whether the player's start began this map run paused for the tutorial (D-519) and it still stands in that pause, at its first game minute: set by `sendPlayer`, dropped by „Wznów” and by the first game minute passed.”
   - After the slice, `restoreHints` sets the field to false on a map run that still meets both halves of that definition. The list of what drops the mark also leaves out bringing the hints back, which D-519 now names.
   - This place states what the fix itself changed (the mark's lifetime in D-519), so by WAY-420 it is a finding in the fix. Graded as any other: a stale comment with no effect on behaviour, so Minor, like the comment in `tests/sim/tutorial.test.mjs:1-3` of the first round. My first-round search used the words „mark … until” and did not catch this comment. The other code comments that cite D-519 stay true: `src/browser/sim/saved-game.ts:1933` (a condition the mark needs, not a full list), `src/browser/sim/tutorial.ts:6-13`, `src/browser/view/tutorial-tracker.ts:246-254`, `src/browser/view/clock.ts:35` and `src/browser/view/state-store.ts:88`.
3. **The new sentence says „such a map run”, but the nearest map run before it is the wrong one, and *Rationale* gives no reason for the new sentence.**
   - Place: `foundations/decisions.md:14629`. The nearest map run before „such a map run” is the one in sentence 2: „a map run that comes back paused from the saved game (D-212) without it”, a map run with no mark. The reader has to reach back over sentence 2 to sentence 1. Reading it the wrong way is self-defeating (there is no mark to take off), so the meaning can still be worked out. Wording such as „takes the mark off a map run that carries it” would remove the doubt.
   - *Rationale* does not say why bringing the hints back takes the mark off: the map run started before the hints came back is not the first map run after they came back (D-482), so a reload must not put the window on it. The template does not demand a reason for each sentence, so this is polish.

## Remaining from the first round (not in the findings file)

- Minor 1 of the first review, the header comment of `tests/sim/tutorial.test.mjs:1-3` („marked so until it leaves that pause”), remains. The fix report says the coordinator left it out of this round. It blocks nothing.

## What the fix might have broken

- Neither the code nor the test logic changed; only the comment line at `tests/sim/hints.test.mjs:585` did. Every existing `decision:` quotation of D-519 still stands in its binding sentences: the full foundation check, with test citations, reports no D-519 error.
- The fix holds no code made to pass a test.

## Declined to judge

- none

## Checks run

- `python -B .the-way/elements/common/foundation_check.py`, the full check with test citations, not `--skip-test-citations`, at `c86c5d04`: exit 1, 6 errors. All six are `the quotation stands in no binding sentence of D-416`, at `tests/view/knowledge-lines.test.mjs:56`, `:98` and `tests/view/knowledge-screen.test.mjs:166`, `:189`, `:190`, `:281`; the plan expects these until Slices 18 and 21. There are no errors for D-519, its paragraph limits or the new `decision:` line.
- `npm test -- tests/sim/hints.test.mjs` at `c86c5d04`: exit 0, 18 of 18 pass.
- Not run: the full gate (`npm test` with no file), held back by the instruction. StrykerJS was not repeated, because the fix changes no file of `simulation`; the first round's run on `hints.ts:25-34` stands, with 12 of 12 killed.
- No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/task-cycle/review/fix.md`: the method of this review, read whole.
- `.the-way/elements/decisions/template.md`: lines 20-125 and 300-339, the entry form, *Rejected* and "Verification"; lines 148-170, "Binding sentences", through the matching lines of a search. I needed them to check the amended wording against the element's limits, as asked.
- `src/browser/sim/types.ts:535-543`, `tests/view/tutorial-paths.test.mjs:385-429`: places that cite D-519, found by searching `D-519`.

## Working copies

- None made. `git status --short` is empty; `dist/` was rebuilt by the focused test run, as before.

## Unread material

- `.the-way/elements/decisions/template.md`: not read whole. I read lines 20-125 and 300-339 and the matching lines of a search for its limits, for `unknown` and for *Rationale*. I did not read "Relations and precedence", "Origin", "Recovered decisions" or the parts on technology decisions; the fix touches no relation, origin or technology choice.
- D-280 was not read whole. The fix only cites it by number, as the first paragraph already does.

## Searches not found or unclear

- I searched `D-519` over the repository, excluding `dist`, `node_modules`, `.runs`, `.the-way` and `.stryker-tmp`. No entry of `foundations/` other than D-519 itself cites it. I checked by a positive control: the search finds the D-519 heading and the comments in `src/`.
- Unclear: whether the plan's *Choices* row counts as a „statement of the human” naming the ways weighed for the new sentence. I read it as the cycle's own weighing, so `unknown` in *Rejected* is right. If the orchestrator reads it otherwise, *Rejected* should carry that row's rejected ways.
