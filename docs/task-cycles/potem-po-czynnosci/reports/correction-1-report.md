# Correction 1 report — remarks on the request

## Status

done

## Remarks as made, and how

- **Remark 1 (the missing test, from the review fix-1 report):** added the test `after a won fight an action that starts later names the rule the pick takes when it ends, not the action itself` in `tests/sim/rule-signs.test.mjs`, from the state of the resolution test advanced by 25 minutes to minute 206. Preconditions asserted: minute 206; no death; no active combat; a fight with a result behind (`lastCombat.result` not null, `resolveMinute` 186); an action starts at 206 (`current.startMinute`), the wander, rule 8, which is also the winner now; the pick at the end of that wander is the explore, rule 7 (asserted by advancing the state to the wander's end). Expected value: the rule 7 explore, as D-335 gives it (the rule the pick takes when the action ends). The break checks are below. The remark's "fix it as the finding says" is done; the comparison of the documents with the code and the refresh from the main branch are not part of this stage (per the handoff).
- **Remark 3, item 1 (D-309 *Rationale*):** the passage „Fixing it once keeps every sign that names the rule that wins now, „Potem” among them, from counting those minutes in its own way.” now reads „Fixing it once keeps every sign that names the rule that wins now, and „Potem” in the minutes of an attack, from counting those minutes in its own way; outside them „Potem” names the rule the pick takes when the action ends (D-335).” Only the *Rationale* passage changed; D-309's binding sentences, Verification and Relations are unchanged. Written as the decision skill's "Changing a decision" rule gives: an edit in place of the field.
- **Remark 3, item 2 (test title and `decision:` line):** the test `a death in the minutes between the end of the action and the end of the forecast from a later minute gives the rule that wins now` is renamed `a death after the end of the action leaves the forecast in force, counted from a later minute of the action`; its `decision:` line now quotes the D-335 sentence „The rule is counted on a copy of the state rewound to the minute the action ends” (the sentence the test checks: a span counted from a later minute), in place of the sentence about the fallback. The test body and its comment are unchanged apart from that; the comment already says the death lies outside the span, so the forecast stays.
- Remarks 2 and 4 to 7: no change asked of me; none made.

## The two deliberate breaks (remark 1)

Both on `src/browser/sim/game.ts`, one line each; the file restored with `git checkout -q -- src/browser/sim/game.ts` after each; `git status --short` showed only the two intended files after each restore.

1. `run.lastCombat.resolveMinute === run.minute &&` changed to `run.lastCombat.resolveMinute <= run.minute &&`.
   - Command: `sed -i 's/^    run\.lastCombat\.resolveMinute === run\.minute &&$/    run.lastCombat.resolveMinute <= run.minute \&\&/' src/browser/sim/game.ts` then `npm test -- tests/sim/rule-signs.test.mjs`.
   - Result: exit 1; 50 pass, 1 fail — the new test (`after a won fight an action that starts later …`), at its final assertion. No build error.
2. `run.lastCombat.resolveMinute === run.minute &&` removed (line deleted).
   - Command: `sed -i '/^    run\.lastCombat\.resolveMinute === run\.minute &&$/d' src/browser/sim/game.ts` then `npm test -- tests/sim/rule-signs.test.mjs`.
   - Result: exit 1; 50 pass, 1 fail — the same new test. No build error.

On the code as it stands, the same test file: exit 0, 51 pass, 0 fail.

## Files changed and commits

- Commit `8880a4bf` (test: a later action after a won fight, D-309 *Rationale*, the title and `decision:` line of the later-minute death test).
  - `foundations/decisions.md`: 2 lines added, 1 removed (the D-309 *Rationale* passage).
  - `tests/sim/rule-signs.test.mjs`: 48 insertions, 3 deletions (the new test; the renamed title and its `decision:` line).
  - Total: 2 files, 48 insertions, 3 deletions.
- No code file changed (`src/browser/sim/game.ts` restored after each break; it is not in the commit).

## Checks (command and exit code)

- `npm test -- tests/sim/rule-signs.test.mjs` — exit 0, 51 pass, 0 fail (on the committed state).
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors".
- `npx prettier --check tests/sim/rule-signs.test.mjs` — exit 0, "All matched files use Prettier code style!" (`foundations/decisions.md` is Markdown read by the foundation check; it has no prettier check in this repository's gate).
- `npx eslint tests/sim/rule-signs.test.mjs` — exit 0.
- The two break runs (exit 1 each), listed above.
- Not run: the full `npm test` (per the handoff).

## Own-work check (section 3 of SKILL.md)

- Requirement most likely missed: that a later action after a won fight is forecast from its own minute, and that the resolution-minute condition compares minutes rather than checking the result. Check: the new test with its preconditions, and the two breaks of the comparison. Showed: the test passes on the code as it stands and fails with each break, so the condition is protected; the preconditions hold on the code as it stands (the test would stop at a precondition otherwise).
- The expected value (rule 7 at the wander's end) comes from D-335 (the rule the pick takes when the action ends). The test also asserts that the game's pick at the wander's end is the explore, so that the expectation is not only a reading of the rules. That check runs the game once; it is a precondition, not the expectation.

## Working copies

None made. The two breaks edited `src/browser/sim/game.ts` in place and were restored by `git checkout` (checked with `git status --short`). The scratch file `newtest.mjs` is in the session's scratchpad (outside the repository) and was used only as an input to `sed -i`.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/skill/SKILL.md`, `decide_entry.md` and `read.md`, read as the foundation step gives (for the *Rationale* edit under "Changing a decision").
- `reports/review-fix-1-report.md` and `reports/review-fix-1-probe-resolve-minute.diff`: not read; the remark's own quotation of the reviewer's words was used.

## Other places that state what changed

- A search for any other statement that „Potem” names the rule that wins now (`foundations/`, `guidelines/`, `src/`): one hit, `src/browser/sim/game.ts` line 270, the doc comment of `nowAndNext`, which states the fallback correctly (an attack, a discovery, a death or a completion up to the end, or a run that has ended); no change.
- The D-335 binding sentence quoted by the renamed test's `decision:` line is unchanged.

## Defects left uncorrected

- none

## Unread material

- `.the-way/elements/common/way_of_working.md` (the decision skill's steps point there for "Reading the foundation"; the read of the current entry and its numbers was done by reading D-309 and D-335 directly).
- `reports/review-fix-1-report.md` and `reports/review-fix-1-probe-resolve-minute.diff` (named by the handoff as readable; not opened).

## Searches not found or unclear

- Whether the renamed test's title, as the reviewer offered it, should keep the phrase „forecast in force” or use the decision's word „Potem”; I used the reviewer's wording with the test's content.
- Whether the foundation check covers the Rationale text (it reported 0 errors; it checks binding sentences and `decision:` quotations, not Rationale prose).

## Choices made, with the way rejected and its cost if wrong

1. The new test runs the explore-wander sequence from the resolution fixture, not a new program (the remark allowed either). Rejected: a program where the pick after the wander differs by a condition that changes in time (needs a search for a satiety or temperature value). Cost if wrong: the test depends on the tile the wander reaches being unrevealed; the precondition on the wander's end would then fail rather than pass silently.
2. D-309 *Rationale* was edited in place with the sentence that keeps the attack-minute part of the claim, rather than deleting the sentence. Rejected: deletion (the attack-minute claim is true and was the point of the passage). Cost if wrong: a longer passage to read.
3. The renamed test's `decision:` line quotes the D-335 sentence about counting from a copy rewound to the minute the action ends, rather than the fallback sentence. Rejected: a new D-335 sentence about post-fight forecasts (not asked, and it would change the binding sentences). Cost if wrong: the quotation links the test to a sentence that is less specific about deaths.
