# Executor report, Slice 7: the folded row of a rule with a function

**Status:** done with concerns

**Commit:** `d7fbb3bc6` feat: :sparkles: fold a rule with a function into one row of the list of rules (base `51b2f6025`, branch `task/funkcje-w-programach`, not pushed).

## Files changed (added / removed)

- `src/browser/program-functions.css` 57 / 0
- `src/browser/program-panel.css` 5 / 4 (outside the slice's list; two comments only)
- `src/browser/view/function-rows.tsx` 161 / 0 (new)
- `src/browser/view/program-panel.tsx` 24 / 7
- `src/browser/view/rule-fault.tsx` 2 / 1
- `src/browser/view/rule-list.tsx` 140 / 35
- `src/browser/view/rule-row.tsx` 308 / 136
- `src/browser/view/rule-sentence.ts` 10 / 2
- `tests/view/function-rows.test.mjs` 372 / 0 (new)
- `tests/view/rule-fault.test.mjs` 1 / 1

## Checks

`H` = `python .runs/heavy/heavy.py --`.
`T` = `H node --test --test-concurrency=2 tests/view/function-rows.test.mjs tests/view/rule-signs.test.mjs tests/view/rule-plaques.test.mjs tests/view/rule-fault.test.mjs tests/view/rule-drag.test.mjs tests/view/program-panel.test.mjs tests/view/pick-animation.test.mjs`

- Written first, failing: `H npm run build` exit 0, then `H node --test --test-concurrency=2 tests/view/function-rows.test.mjs` exit 1, 0 passed and 11 failed, each on an assertion.
- First run after the code: `T` exit 1, 157 passed and 2 failed. The two cases expected „potem” where the game has none (after the one exploration it waits); the fixture got a fourth rule, „Wędruj”.
- First size test: `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` failed, `RuleListView` at 222 lines of 200. Fixed by the hook `useOpened`; one build and test run between the two failed on a broken import line of my edit.
- The twelfth case (mark of a folded group header) was written after the code: with the old expression put back in `rule-row.tsx`, `H node --test ... tests/view/function-rows.test.mjs` exit 1, that case alone failed; restored, exit 0, 12 passed.
- Last run, on the committed code: `H npm run build` exit 0; `T` exit 0, 160 passed; the size test exit 0; `npx eslint` on the changed `.ts`, `.tsx` and test files exit 0; `npx prettier --check src/browser tests/view` exit 0.
- `python -B .the-way/elements/common/foundation_check.py` exit 0, 0 errors. It ran before the removal of one unused type in `rule-row.tsx`, which touches no decision line.
- Not run: `npm test` and the whole `tests/view` and `tests/sim` directories (forbidden by the handoff's machine limits).

## What each case catches

A row drawn as a plain rule or with „5 reguły”; a count or header sum that misses the rules inside; „teraz”/„potem” shown at the wrong use; a reason taken from the wrong rule or repeated for a gone part; wrong inner numbers or signs; the unfolding lost after the action changes; signs leaking to Programy; a scroll that misses the inner or folded row; a fault hidden by the folded row or group; a pick that skips a folded function.

## Screen check

No player or saved game can hold a function before Slice 9, so the running product cannot show this. Instead I rendered the panel in jsdom from a built game state and drew that HTML with the repository's stylesheets in headless Chrome at 1400 and 390 px (`playwright-core`, one browser). This is not the running product: no screen frame around the panel, and no fonts or icons beyond what `dist/public` serves. No scroll to the side at 390 px; collapser 32 px and 40 px. Pictures beside this report:

- `a screenshot of the folded and unfolded row, kept beside the original record`, `a screenshot of the folded and unfolded row, kept beside the original record` (first use unfolded)
- `a screenshot of the folded and unfolded row, kept beside the original record` (both folded, „teraz:” and „potem:” lines, the grip kept)

Not checked: hover, focus, drag, the pick animation and the fault mark in a real browser.

## Walk

Left to Slice 9, as the *Goal* says: To do items 11 and 12. Nothing of this slice is visible to a user yet.

## Own-work check

The requirement most likely unmet was the mark of a function's rule inside a folded rule group (the group looked up written numbers only). A case was added and seen failing on the old expression. The phone layout was checked by the pictures above.

## Concerns

1. `src/browser/view/rule-drag.ts` (not mine to change): the place „end of group” is the bottom of the last `[data-rule]` row. Where the last rule of a group is an unfolded function, the line „tu wyląduje” would stand between the use row and its inner rows. The landing itself is right. Read from the code, not tried.
2. `src/browser/view/tutorial-moments.ts` `amberRules` reads written numbers only, so the tutorial's amber hint never picks a use row or a rule of a function.
3. A click on a use row opens today's editing, which reads „postać robi: .” for a use (seen in a jsdom probe; no crash). Slice 8 owns the editing.
4. D-1148's „Używają jej: …” at an unfolded rule on Programy is not named in this slice's *Goal* and is not built. Check that a later slice holds it.

## Choices (rejected way; cost if wrong)

- The mark on a folded row unfolds the function and opens the explanation of its first faulty rule, as the mark of a folded group does (D-295). Rejected: the explanation under the folded row. Cost: one handler.
- The animation of the pick lights a folded function's row once, with the strongest finding among its rules (wins, cannot start, does not hold). Rejected: no light on that row. Cost: `pickMarks`.
- The header's „Wykonano” and the folded group's mark count the rules inside functions, so the header never reads „0×” over a row reading „1×”.
- Unfolded, the use row keeps its bar and count and drops reason, plaques, background and the „teraz:/potem:” lines, which the inner rows carry.
- The lines under a folded row number the rule within the function („potem: 4.”), as the mockup does. Rejected: the composed „1.1.4”, which settlement row 17 gives for „Teraz” and „Potem”; if those lines count as such, this is one template string.
- Which functions stand unfolded is held in the page's folding memory per program and reset with a new copy, as the folds of groups are.
- A use whose own condition holds a gone part shows the amber bar with no reason, as a plain rule with a gone part does.

## Reaches beyond the dispatch

- `src/browser/program-panel.css`: two comments said a rule row holds no button.
- `rule-list.tsx`: the state of the open explanation moved into a hook `useOpened` in the same file, to stay under 200 lines.
- `rule-sentence.ts`: `groupSummary` counts uses.

## Other places that state what changed

Searched the tracked files outside `.the-way` for „only button”, „holds no button” and like phrases.

- `guidelines/styleguide-browser-view.md:1029` says the mark is the only button of a rule's row: now true of a plain row only. Not edited (the styleguide has its own skill).
- `tests/view/rule-editor.test.mjs:570` names „a row with no mark holds no button”: its fixture has plain rules only, so it still passes.
- D-288 and the verification line at `foundations/decisions.md:6001` say the same of a row; D-1147 records the exception to D-288.
- `tests/view/rule-fault.test.mjs` case renamed to „a plain rule …”; `rule-fault.tsx`, `rule-row.tsx` comments changed.

## Unread material

None of what the handoff names.

## Searches not found or unclear

Whether a later slice holds D-1148's „Używają jej” (concern 4): the handoff does not let me read the whole plan.

## Working copies

No worktree or repository copy was made. `.runs/executor-7/` of the task's worktree held edit scripts, probes, logs and the render page; its pictures were copied beside this report and the directory was removed.
