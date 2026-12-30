PASS bd8b07a63fb33e019d0c59a4aab9405270901c75

Review of the fix, range `773dc485a..bd8b07a63`, against `reports/whole-findings.md`.

## Findings of the findings file

1. **„robi to {archetyp}” in D-1232 (Important): fixed.** *Verification* of D-1232 now says that no invariant and no test checks that „już na liście” yields to „robi to {archetyp}”, why no state of the game shows it, and gives an example that complies and one that violates. The reason given agrees with my probe of the first review: every archetype teaches „Idź” with every thing. The case in `tests/view/walk-fields.test.mjs` bears the name of what it holds, cites only that part of the sentence and has a precondition that the list holds things of both kinds. It fails when the behaviour breaks: with the reason of the map put before „już na liście” in `rule-picks.ts` it and the case of a click fail.
2. **Citation of D-547 (Minor): fixed.** The case of the reader cites the first sentence of D-547, which is what it checks.
3. **Doc comment in `rule-pick.tsx` (Minor): fixed.** The sentence names the targets and the fields, and the line of 177 characters is gone. Line 470 still has 138 characters; that text stood there before the change.
4. **Frame in `accent` (Minor): fixed.** The binding text of D-1232 holds the frame, its thickness and what it marks, with `narrows D-499`, as the rationale of D-499 asks of a use of one place. The styleguide and the stylesheet no longer cite D-499 for it.
5. **Height of a field (Minor): fixed.** Measured in Chromium: field, its buttons and „+ jeszcze jedna rzecz” 40 px at 1280 x 720 and 48 px at 360 x 740.

## New findings in the fix

### Critical

None.

### Important

None.

### Minor

None.

What was looked for in the fix diff: the frame laid over the buttons takes no pointer (`pointer-events: none`) and the ring of focus stays whole over it; the sheet takes its values from tokens; no code answers the input of a test.

The binding change outside the findings, version 46 in place of 47: `SAVED_GAME_VERSION`, the fixtures and the asserted numbers and comments of the tests agree. `carried-fields-versions.test.mjs` is again without a list of skipped versions, and it holds every version from 26 to 45, with 45 the one before. A search of `src`, `tests`, `balance`, `scripts`, `foundations`, `guidelines` and `.claude` finds no place that still gives 47 as the version.

## Declined to judge

- Which of the two parallel changes takes version 46: settled by the orchestrator's instruction.

## Checks run

- `npm run -s build`: 0.
- `node --test --test-concurrency=2` on `walk-fields`, `walk-things`, `rule-pick-view`, `carried-fields-versions`, `carried-versions`, `carried-save`, `carried-fields-45`, `saved-game`, `-dish`, `-functions`, `-pieces`, `-spells`: 0, 378 pass.
- The break of the order of the reasons, on trial in the working copy: `walk-fields.test.mjs` fails in 2 cases, as it is to; restored.
- `tests/quality/test_styleguide_length.py`, `tests/quality/test_guideline_tables.py`, `tests/invariants/test_browser_view_token_values.py`, `tests/invariants/test_browser_view_focus_outline.py`: 0 each.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings. `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- The running game in Chromium, both layouts: sizes as in finding 5, the look of the fields and of the focus, and `phone-measure.js` with every list empty.

## Checks not run

- `npm test` whole, ESLint, Prettier, the type check: left to CI on the request.

Check commands over 15 minutes: none.

Reaches beyond the dispatch: `npm ci` and the submodule used the network. None else.

## Working copies

One worktree of `bd8b07a63` at `.runs/review-whole/head`, removed with the whole of `.runs/review-whole/`, and `git worktree prune` run. The local game was stopped and the browser session closed.

## Unread material:

none

## Searches not found or unclear:

none
