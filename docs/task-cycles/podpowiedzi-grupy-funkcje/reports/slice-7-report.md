# Slice 7 report: the words and the drawing of the two program-layout hints

**Status:** done

**Commit:** 46554b638 (on task/podpowiedzi-grupy-funkcje, parent 801f7692e). Author e-mail on the commit: mariusznn@gmail.com, set by the existing conditional git config, not changed.

## Files changed

| File | Added | Removed | Note |
|---|---|---|---|
| src/browser/view/program-advice-words.ts | 64 | 0 | new: the words of the two hints |
| src/browser/view/tutorial-layer.tsx | 61 | 9 | the drawing case, several names per mark, the `default` pass removed |
| src/browser/view/tutorial-shared.ts | 25 | 2 | the held-advice types of the three kinds and two guards |
| src/browser/view/tutorial-tracker.ts | 3 | 3 | one type line outside the Change list, see Reach |
| tests/view/program-advice-words.test.mjs | 243 | 0 | new: 9 tests, the words and the layer drawing both hints |

## Work done

- The test file was written first, with a stub `program-advice-words.ts` returning `""`. The first run failed on assertions (expected text, got `""`; `expected anything but null` for the layer). The stub was then replaced by the real functions.
- `sameRulesText` and `longGroupText` fill the data texts in one pass. The counts take their words and forms from the data and `countedName`: "Te trzy reguły", "Te cztery reguły", "Te 5 reguł", "Te 22 reguły"; "jest już 8 reguł", "są już 22 reguły". A saved program's name, a group's name or number, and the copy's sentence (P-9) are filled as the plan gives.
- The layer draws a `programAdvice` hint as one step at the header named by its element (`sameRulesHeader` or `longGroupHeader`), with heading "Podpowiedź", its title, its text and the one button "Rozumiem". The `default: return null` that passed over unknown kinds is gone, so the switch over the hint kinds is now exhaustive (P-11 is removed as the slice asks).
- The mark `data-tutorial` may hold several names separated by a space (P-8). The layer's element names now include the two new headers.
- `HeldAdvice` in tutorial-shared.ts is the union of the three kinds. `SameRulesHeld` is the reading plus `copy: boolean`. The guards `isSharedAdvice` and `isSameRulesAdvice` tell the kinds apart by a field each kind has (`condition`, `copy`); a long group has neither.

## Checks (command and exit code)

1. Failing run before the implementation: `npm test -- tests/view/program-advice-words.test.mjs` gave exit 1. 7 tests failed on their assertions, and the test "no header on the page leaves the hint undrawn" passed, as it should before the drawing exists.
2. `npm test -- tests/view/program-advice-words.test.mjs` gave exit 0: 9 of 9 pass.
   - One test expectation was wrong in my own first draft: the long-group layer test expected "są już 22 reguł." where the words are "reguły". I corrected the expectation to "reguły", which the words test already had, before the green run. The implementation was not changed for it.
3. `npm test -- tests/view/shared-condition-words.test.mjs`: exit 0, 7 of 7.
4. `npm test -- tests/view/tutorial-layer.test.mjs`: exit 0, 17 of 17.
5. `npm test -- tests/view/tutorial-shared-condition.test.mjs`: exit 0, 7 of 7.
6. `python <the shared queue script of the author's machine> -- npm test -- tests/quality/test_function_and_file_size.py` (background, through the shared queue): exit 0, "Ran 2 tests ... OK".
7. `npm run typecheck` (`node scripts/build.mjs --check`): exit 0.
8. `node node_modules/eslint/bin/eslint.js` on the four changed TS files and the test file: exit 0.
9. Prettier was run on the changed TS and test files (`node node_modules/prettier/bin/prettier.cjs --write ...`, exit 0) before the final test runs.

Not run: `python -B .the-way/elements/common/foundation_check.py` (not among this slice's Checks). The full test suite was not run; the cycle's run or CI on the request covers it.

Own-work check: the requirement is that the hints draw at the header, with the words and one button, and that nothing raises them before slice 8. The test "the same-rules hint stands at its header ..." and the long-group twin check the first part. For the second, `src/browser/view/tutorial-tracker.ts` `occasionLets`: the moments `sameRules` and `longGroup` fall into `default: return false`, so no real game raises either hint in this slice. The layer tests stand the tracker in with a stub, so they cannot show a hint raised in a game.

## Walk

No walk. The change alters no behaviour a user sees in the running product: nothing raises the two hints before slice 8, which walks them (the Goal of the slice leaves points 7, 8, 9 of To do to it). No screenshot, no `ui_check.md` case.

## Reach beyond the dispatch

- `src/browser/view/tutorial-tracker.ts`, the import list and `StandingHint.advice` (lines 42 and 53 before the edit): the type changed from `ProgramAdvice` to `HeldAdvice`. The file is not in the Change list. Reason: `StandingHint.advice` must carry the advice of all three kinds for the layer to read it; without this line the layer's narrowing is a lie. No behaviour changed. The orchestrator should accept it or name it as a slice 8 item.
- Read beyond the named passages: `src/browser/sim/program-advice.ts` (whole, its types are imported); `tests/view/tutorial-layer.test.mjs` lines 1-175 (the setup, as a template); `tests/view/page-document.mjs` exports; `src/browser/view/tutorial-tracker.ts` at lines 44-56, 136-200, 405-445 and the `StandingHint` type; `src/browser/sim/shared-condition.ts` lines 18-26 and 90-93 (the `SharedCondition` type and `sharedConditions`); `src/browser/sim/types.ts` lines 340-350 and 781-800 (the copy and the map run type); `src/browser/view/program-panel.tsx` by grep only; `plan.md` whole (the dispatch gave only the section; the plan's coverage and choices tables were read to check P-8 to P-11); `walkthrough.md` whole; `slice.md` whole; `foundations/decisions.md` only the ranges the handoff names; `task.md` lines 40-59 only.

## Working copies

None made. Scratch logs were written to the session scratchpad and removed before this report. No worktree of a commit or clone was made; `.runs/executor-7/` was not created.

## Other places that state what changed

Search: every tracked file, outside `.the-way`, for statements about the `data-tutorial` mark (regex `data-tutorial` followed by a non-hyphen), and for "one name" phrasing near it. Found: only code and tests that set one name per mark, which stays true for each of them (a single name is a valid list of one). Changed: the doc comment of `TUTORIAL_MARKS.element` and the module header in `src/browser/view/tutorial-layer.tsx`, which now say a mark may hold several names. Also the `StandingHint.advice` comment in `tutorial-tracker.ts`. No other place states it.

No code was taken over from another place; no repeat was made.

## Defects left uncorrected

- A name the player types for a program or a group that contains the placeholder `{imię}` is replaced by the character's name when the layer draws the step. Cause, read in code and not run: the layer's `write` (`drawingOf`, `named`) replaces `{imię}` in every text, and the words are filled before that. Scope: a rare player-typed name. Not corrected here; it is for slice 8 to decide with the walk. The one-pass fill protects the placeholders of the data, not this.

## Unread material

- `.runs/task-cycles/podpowiedzi-grupy-funkcje/task.md:60-61` (the third acceptance criterion): not in this slice's Read; not read.
- `foundations/decisions.md`: the four ranges the handoff names (D-1142, D-530, D-1190, D-1191) were read in full. `foundations/invariants.md` `cross-part-imports` was read in full.
- `guidelines/styleguide-browser-view.md`, `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`: read whole.
- `src/browser/sim/data/hints.ts` read whole; `src/browser/view/tutorial-tracker.ts` only in the places named under Reach.

## Searches not found or unclear

none

## Choices made

- Narrowing the held advice by fields (`"condition" in`, `"copy" in`) instead of a tag. Way rejected: a tag on the sim readings (`src/browser/sim/program-advice.ts`), which would change the slice-6 readings and their tests. Cost if wrong: a later field named `copy` or `condition` in the reading would route the advice to the wrong kind silently. The layer tests would catch it for the existing kinds.
- The `copy` flag is a field of the held advice, to be filled by slice 8 from the panel. Way rejected: working it out from the game state in the layer, since the panel's shown kind is not in the state. Cost if wrong: the copy sentence on a run screen where the panel shows a saved program.
- Single-pass placeholder fill with a regular expression, so a typed name stays as typed. Cost: none seen; the defect above is the layer's second pass, not this.
- The `default` case of the layer's switch removed, so the compiler checks that every kind has a case (P-11 removed as the slice asks).

## Problems observed

- None beyond the defect listed above.
