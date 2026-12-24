# Fix report: the findings of the review of the whole change (85bbb507)

**Status:** done. W1 and every Minor finding of `reports/whole-findings.md` are addressed on head `2b028da7`. No finding is left uncorrected; m2 and m4 changed design choices, named below.

## Commits (from 85bbb507)

- `b36fc1ec` test: keep the cause of a pair set apart in sight under the bar of tabs (failing first)
- `5fff39c0` fix: fit the pair set apart under the bar of tabs that sticks to the window (W1)
- `6cda83bb` test: quote a group condition joined with lub in round brackets (failing first)
- `c28d04d9` fix: quote a group condition joined with lub in round brackets, and drop the stale notes (m1, m3, m5)
- `72497736` fix: the tests of the version 29 document in the loop, the outing comment and the kept fault type (m9, m10, m11, m12, m13, m14, m6 part)
- `9b08bc23` fix: name every action kind in the noun table of a threshold (m4)
- `9b738f0b` test: keep the held advice while its program and group stand (failing first)
- `cc175d1a` fix: keep the held advice while its program and group stand (m2)
- `9b08537d` docs: name the mark as the sign of a covered rule in the rationale of D-93 (m7)
- `2b028da7` style: format the layout and held-advice tests

Diff against 85bbb507: 22 files, 296 insertions, 109 deletions (`git diff --numstat 85bbb507 HEAD`).

## Findings

- **W1 (blocking), fixed.** `src/browser/view/rule-list.tsx`: the scroll now counts the tab bar that sticks to the top of the window (`stuckBarBottom`, the `.tab-bar` whose top is at the window top) as obstruction: the pair is fitted and centred in the room under it, otherwise the cause is centred. The comment no longer cites D-811 for the scroll. New test `the cause of a pair set apart stays in sight under the bar of tabs` in `tests/browser/screen-layout.test.mjs`, in both layouts, on a made state of three groups (rule 1 alone, three gathering rules, covered rule 2) with the group of rule 1 folded. Failed first: phone layout, "the middle of the cause's row is hidden by another element, the bar of tabs in the phone layout". Passes after the fix in both layouts. Layouts are 1280 × 720 (computer) and 360 × 740 (phone), as `LAYOUTS` in `tests/browser/local-game.mjs` sets them; this is the walk of the fix, measured in Chromium headless.
- **m1, fixed.** `guidelines/styleguide-browser-view.md`: the clause "którego jeszcze nie ma; zmiana, która wyświetla znak, go tworzy" is dropped.
- **m2, fixed (design choice).** `src/browser/view/tutorial-shared.ts`: `nextShared` no longer moves a held advice to another group or program while its program and group still stand. The panel's report carries `place` (saved program number, or copy) and `groups`; `program-panel.tsx` sends them with stable dependencies (`useMemo`). A closed editing still begins the advice. Test `tests/view/tutorial-shared-held.test.mjs` (4 cases, failed first). Rejected: keeping a held advice by its group id alone, since the report does not say which program a group belongs to. Cost: the step may wait hidden on another program until the editing closes, as the reviewer's evidence allowed; a condition change of the held group is not shown until its editing closes (D-810).
- **m3, fixed.** `rule-fault-words.ts`: a group or rule condition that is a list joined with „lub” is set in round brackets in the covering quote (`joinedSentence`). Test "a group condition that is a list joined with „lub” is quoted in round brackets" (failed first, passes now). The task's words „oba połączone „i”” are kept.
- **m4, fixed (design choice).** `rule-fault-words.ts`: `DOING_NOUN` is `Record<Action["kind"], string | null>`, naming every kind (the build fails on a new kind). A kind with no noun takes its own label from `ACTIONS` as subject (no silent empty subject). Test "a threshold of an action with no noun of its own takes the action's label as the subject" (`Uderz wymaga 2 patyków`). Rejected: throwing for a kind with no noun, since a throw would break the screen for a player.
- **m5, fixed.** `src/browser/sim/data/actions.ts`: "(settlement 7)" removed.
- **m6, fixed.** The kept type in `src/browser/sim/types.ts` is `KeptRuleFault`; `saved-game.ts` imports it. The derived `RuleFault` in `rule-faults.ts` keeps its name.
- **m7, fixed.** `foundations/decisions.md`, Rationale of D-93: "giving no other sign of it" → "and the mark of its fault with the explanation under it is the one sign of it (D-305)". Edited in place as "Changing a decision" gives (the Rationale describes the decision as it stands). Written by hand under the method of `.the-way/elements/decisions/skill/SKILL.md`, `read.md`, `decide_entry.md` and the template's "Changing a decision"; no new number.
- **m8, fixed.** `src/browser/sim/types.ts`: the comment now says the rule's own condition and its group's contradict.
- **m9, fixed.** `tests/sim/saved-game.test.mjs`: the stray `// invariant: save-version` inside the test body is removed; the one above the test stands.
- **m10, fixed.** Version 29 refused directly: `saved-game.test.mjs` (version 29 case), `saved-game-pieces.test.mjs` (29 added to the loop of versions), `saved-game-spells.test.mjs` (version 29 case; comment "17 to 29").
- **m11, fixed.** `saved-game.test.mjs` comment gives the reason (the outing is null while no run has ended with a fault); `saved-game-documents.mjs` comment no longer states the false rule.
- **m12, fixed.** `saved-game.test.mjs`: the test name now says a mark with its outing loads.
- **m13, fixed.** `tests/sim/carried-versions.test.mjs`: version 29 is in the loop `[DOCUMENT_OF_27, DOCUMENT_OF_28, DOCUMENT_OF_29]`; the two copied 29 tests are removed, the `ruleFaults` assertion moved into the loop. `ROPES` gains `29: 4` (its own 2 + manual run 1 + loop run 1, as the comment says); the value is what the document gives, verified by the test.
- **m14, fixed (comments only).** `carried-document-29.mjs` stale header lines removed; `carried-documents.mjs` header names version 29's file. The copied exports nobody uses are kept, as the plan mandates the copy.

## Checks

- `npm run build`: exit 0 (type-checks the noun table and the renames).
- `node --test tests/browser/screen-layout.test.mjs` (full file, 9.4 GB free, one browser): 27 of 27 pass, exit 0.
- `node --test --test-concurrency=3 tests/view/rule-fault.test.mjs tests/view/rule-fault-both.test.mjs tests/view/rule-editor.test.mjs tests/view/program-panel.test.mjs tests/view/rule-drag.test.mjs tests/view/run-screen.test.mjs`: 211 of 211 pass.
- `node --test tests/view/rule-fault-words.test.mjs`: 18 of 18 pass.
- `node --test tests/view/tutorial-shared-held.test.mjs tests/view/tutorial-shared-condition.test.mjs tests/view/tutorial-tracker.test.mjs`: 27 of 27 pass.
- `node --test --test-concurrency=3 tests/view/program-panel.test.mjs tests/view/tutorial-*.test.mjs`: 268 of 268 pass.
- `node --test tests/sim/carried-versions.test.mjs`: 19 of 19 pass.
- `node --test tests/sim/saved-game.test.mjs tests/sim/saved-game-pieces.test.mjs tests/sim/saved-game-spells.test.mjs`: 126 of 126 pass.
- `python -B tests/invariants/test_browser_view_token_values.py`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors (after the D-93 edit).
- `npx prettier --check` on every changed TS, MJS file: clean after `--write` on the two test files.
- Not run: `npm test` (cycle limit), `npm run typecheck` (the build type-checks these files).

## Walk

The W1 walk is the layout test above, run in Chromium headless at 1280 × 720 and 360 × 740 on a made state with a covered rule three rules under its cover. No other walk was made in this fix; the findings are of code and tests, and the reviewer's probe `reports/review-whole-probe.test.mjs` was not re-run as a separate probe.

## Defects left uncorrected

- `none`

## Other places that state what changed

- The D-93 Rationale (m7) is the only foundation text changed. No other file states the count, name or list changed here: `RuleFault` is renamed only in the kept-type sites listed above (`types.ts`, `saved-game.ts`), and the derived `RuleFault` users are unchanged.
- The `DOING_NOUN` table of `rule-fault-words.ts` now names every action kind; `tests/view/rule-fault-words.test.mjs` holds the new label case.

## Working copies

- None made by this fix. `.runs/fix-whole/` was not created.

## Unread material

- `.the-way/elements/common/way_of_working.md` (215 lines) was not read whole; the decisions method needed only its "Reading the foundation" pointer, which `read.md` names.
- `guidelines/testing.md` was not re-read for this fix; the tests follow the existing files' patterns.

## Searches not found or unclear

- None.
