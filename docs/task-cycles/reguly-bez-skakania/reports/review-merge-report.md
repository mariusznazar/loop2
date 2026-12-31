PASS c0f7e263c2bfb8cb6f62b24555cb8528cb1681a7

# Review of the return step and of the merge with main

Blocking: 0. Minor: 0. Out of scope: 0.

## Range 1: the return step, `96c0f3845..ad7c7b666`

No findings.

- The range changes one link in *Relations* of D-1373, tests, and comments or names of tests. No product code, no binding sentence and no invariant changed.
- `narrows D-1371` in D-1373 is right: D-1371 puts the reason after the action on a computer and the count on the line under the action on a phone, and D-1373 puts both elsewhere for the folded row of a function. The code does what D-1373 says (`UseLine` in `src/browser/view/function-rows.tsx`, the phone block of `src/browser/program-functions.css`).
- The checks the step added detect what they name. I broke the built stylesheet of a working copy, one rule at a time, and ran only the test concerned:

| Break added to the stylesheet | Test of `tests/browser/rule-row-heights.test.mjs` | Result |
|---|---|---|
| computer: `.rule-act` as a column, so the reason stands under the action | „every row of a map run…”, computer | fails, „the reason off the line of the action” |
| phone: every `.rule-list-body` with 52 px of padding at the right | „the mark of a fault…” | fails, „a row with no mark keeps its whole width” |
| phone: the count of a use right after its condition | „the count of a function…” | fails, „at the end” |
| `.rule-count` cut at 20 px | „every row of a map run…”, both layouts | fails, „rule-count cut” |

- The new `decision:` lines stand at tests that hold their parts: `open-rule-reason` (the reason under the sentence, in the copy) and `function-rows` (the reason in the folded row). I opened the tests that the report's table gives for D-1371, D-1372 and D-1373 in `rule-row-heights`, `rule-plaques-look` and `open-rule-reason` and they hold those parts; for `function-rows` and `rule-plaques` I compared the names of the tests and their `decision:` lines only.
- All 123 `decision:` quotes in the ten test files I compared stand in `foundations/decisions.md` as merged.
- The step leaves the walk of the running product as it was, since it alters no behaviour.

## Range 2: the merge, `c0f7e263c`

No findings.

- The merge is the automatic one: `git show --remerge-diff c0f7e263c` is empty, so nothing was resolved or added by hand.
- `src/browser/view/rule-row.tsx`: `main` moved `turnOfRule` to `src/browser/sim/combat-rules.ts`; the merged import takes it from there, `ConditionBar` stays in `program.js`, and the use in `RuleRow` is unchanged. `rule-reasons.ts`, new on the branch, imports nothing that `main` moved. The type check passes.
- `src/browser/sim/program.ts`: `main` moved the refusal for lack of strength and added `strengthAside`, used only by `dodgeOutOfStrength`. The judging that gives a row its reason runs without it, so the reasons are as before.
- `foundations/decisions.md`: `main` adds D-1420 and D-1340 and changes D-276 and D-515 among others; the branch adds D-1370 to D-1373 and changes D-1147, D-288 and D-293. No number is taken twice and no sentence of one side contradicts the other: D-1420 moves the drawing of the map and the table to the tab „Teren”, and the program stays whole under „Program”.
- `guidelines/styleguide-browser-view.md`: the two sides change different rules. I found no sentence left that puts the plaques at the right or names „teraz: …” and „potem: …” lines.
- D-691: the states of the row heights are read from the merged data (50 maps now) and name no content. The map they use is still the first one with attackers. The heights, the longest reason and the names of all actions hold on the new data.
- No new rule of the guidelines from `main` (`guidelines/testing.md`, the older versions of a save and the parts of the gate) reaches the branch's files.

## Declined to judge

None.

## Checks

| Command | Exit code | Result |
|---|---|---|
| `npm run build` in the worktree; its `dist` was from before the merge | 0 | built |
| `npm run typecheck` | 0 | clean |
| `node --test --test-concurrency=1 tests/browser/rule-row-heights.test.mjs tests/browser/screen-layout.test.mjs`, headless | 0 | 42 pass, about 2 min |
| `node --test --test-concurrency=2` on 24 files of `tests/view`, listed below | 0 | 360 pass, about 73 s |
| the four breaks above, in the working copy | 1 each | each fails as intended |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | not read | 0 errors, 0 warnings in its output |
| `npx eslint` on 9 files: `rule-row.tsx`, `rule-reasons.ts`, `function-rows.tsx` and six test files of the change | 0 | clean |
| `npx prettier --check` on `rule-row.tsx` and the two files of the row heights in `tests/browser` | not read | „All matched files use Prettier code style!” |
| `python -B -m unittest discover -s tests/quality -p test_function_and_file_size.py`, through `heavy.py` | 0 | 2 pass |

Files of `tests/view` run: `rule-plaques`, `rule-plaques-look`, `rule-turn-caption`, `rule-signs`, `function-rows`, `function-variable-rows`, `rule-editor`, `rule-editing`, `open-rule-reason`, `condition-lines`, `condition-frames`, `condition-window`, `announced-sign`, `program-copy`, `program-panel`, `rule-panel-descriptions`, `rule-running-reason`, `run-screen-phone`, `run-screen-phone-acts`, `run-screen-phone-look`, `run-screen`, `tabs-area`, `world-area`, `rule-fault`.

**Not run:** the whole `npm test`, which CI runs on the request. No screenshot was taken; the look rests on the measures of the browser tests.

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-1370 to D-1373 whole, as the entries the return step corrects or tests; the openings of D-293, D-305, D-310 and D-515, to compare the two sides.
- `src/browser/sim/program.ts`, `combat-rules.ts`, `fight-resources.ts`, `rule-faults.ts`: what `main` moved, since the rows read it.
- `src/browser/view/tabs-area.tsx`, `world-area.tsx`, `run-screen.tsx`: the new tab beside the program.
- `guidelines/testing.md`: the part `main` changed and the opening.

## Working copies

- `.runs/review-merge/wt`, a worktree of `c0f7e263c` with its own `npm ci`, for the breaks: removed with `git worktree remove --force` and `git worktree prune`. Its `.the-way` was not populated, since no check run there needs it.
- `.runs/review-merge/`, with logs and two small scripts: removed.
- Left on purpose: the ignored `dist` of the reviewed worktree, rebuilt from the merge commit. No tracked file changed.

## Unread material

- `guidelines/testing.md`: read in its opening and in what `main` changed, not whole.
- `guidelines/styleguide-browser-view.md`: read in the changes of both sides and in lines found by search, not whole.
- The diff of `main` outside the shared files, the view of the map run and the simulation files named above: read as a list of files only (maps, landscapes, saved game).

## Searches not found or unclear

None.
