# Fix report — slice 19, the finding of the review (`reports/review-19-findings.md`), task `mapy`

**Status:** done.

## Commits (after my head `5310ee2b`)

- `9cab7e52` test: the case of the row, failing first.
- `a571a81b` fix: the rule of the row in `src/browser/maps-screen.css` and the one expectation of that case that I corrected (below).

## Finding 1 (Important, blocking): the line of the practice and „Oceń na 12 ziarnach” stand one under the other — fixed

Way (a) of the orchestrator's ruling: the line takes the room left of the button and breaks inside its own area; D-329 and the styleguide stay as they are, the button's size and place, the row's other rules and the earlier cases are kept.

How: in `src/browser/maps-screen.css`, `.send-card-foot > .send-card-practice { flex: 1 1 0; min-width: 0; }`; the comment of `.send-card-foot` says why (the two forms of the line are longer than the mockup's, so a line at the width of its text fills the column). The row keeps `flex-wrap: wrap` and `justify-content: space-between`, and the button its own width and `margin-left: auto`, so Slice 20's „Puść w pętlę” and its warning join the same row: the line takes what the buttons leave, and buttons too wide for the card together wrap under one another and not out of it. No change to `send-card.tsx`, the styleguide or D-329.

Check that shows it:
- The case „the line of the practice takes the room left of the button of a judging and breaks inside its own area, so the button stands beside it”, in both forms of the line, quoting the D-329 sentence that names the place („… and under it the line of the practice of the map in `text-secondary` beside „Oceń na 12 ziarnach””). It reads the rules of the real stylesheet (jsdom lays nothing out): the row `display: flex`, the line `flex-basis` `0px`, `flex-grow` 1, `min-width` `0px`, and the button's box without `flex-grow` 1. Failing first: `npm test -- tests/view/send-card.test.mjs` → exit 1, 37 pass, 1 fail, `the line takes what is left, not the width of its text: expected "0px", got null` (saved as `reports/fix-19-red-run.txt`). After the fix: exit 0, 38 pass. The mutation `flex: 1 1 auto` is caught by the same assertion (flex-basis `auto`, not `0px`; not run as a separate mutation).
- My own mistake in that case: I wrote `min-width` expected as `"0"` and jsdom gives `"0px"`; I corrected the expectation in the fix commit, after the first run of the fix showed it. The case's other assertions were not touched.

The walk in a real browser (what I measured; Chromium by `playwright-cli` 0.1.22, the game by `npm run local`, account `fix19@example.test` made by the request of the login card, two characters, Las open and unsolved or solved, both forms of the line, readings by `getBoundingClientRect` and `getComputedStyle`):

| Width | Form of the line | Row | Line | Button | Beside? |
|---|---|---|---|---|---|
| 1280 × 720 (card 380 px, row 338 px) | „Za pierwsze rozwiązanie tej mapy dostanie wprawę.” | 338 × 63 | 159 × 63 px, 3 lines of 21 px | 172 × 40 px at the right of the line | yes: the line's right edge is left of the button's left edge, and their vertical centres differ by under 2 px |
| 1280 × 720 | „Tę mapę już rozwiązała: przejście nie da jej wprawy.” | 338 × 63 | 159 × 63 px, 3 lines | 172 × 40 px | yes |
| 360 × 740, touch (card 344 px, row 314 px) | the first form | 314 × 84 | 135 × 84 px, 4 lines | 172 × 48 px | yes |
| 360 × 740, touch | the second form | 314 × 84 | 135 × 84 px, 4 lines | 172 × 48 px | yes |

On the phone, with the judging tapped: the result stood under the row (its top not above the row's bottom), heading „Ocena na 12 ziarnach: 0 z 12 rozwiązanych”; the phone measure of the play skill before and after: `scrollsToTheSide: false`, `contentWiderThanItsBox: []`, `outsideTheWindow: []`, `controlsSmallerThan48: []`. The page did not scroll to the side at 1280 × 720. The console held 0 errors and 0 warnings. A screenshot of the phone card was looked at (the line in four short lines at the left, the button at the right, the result under them) and not pushed: it shows what the figures say, and the finding asks for measurement; the earlier four screenshots of the slice (`cd3effaf…`) show the card before this fix.

Not checked: the row with „Puść w pętlę” beside the button (Slice 20 adds it); I left room for it by the rule above but there is no second button to measure.

## Own-work check

- Requirement most likely not met by this fix: the line and the button beside each other at both widths in both forms of the line, and nothing else of the card changed. Check: the walk above (beside at 1280 and at 360 in both forms, the result still under the row, no side scroll, touch targets) and the re-run of the affected tests: `npm test -- tests/view/send-card.test.mjs` → 0, 38 pass; `…/maps-screen.test.mjs` → 0, 8; `…/judging-cache-gear.test.mjs` → 0, 12; `…/maps-record.test.mjs` → 0, 10; `npm run typecheck` → 0; `npm test -- tests/quality/test_function_and_file_size.py` → 0; `npm test -- tests/invariants/test_browser_view_token_values.py` → 0 (no length in `px`, `rem` or `em` was added: `flex: 1 1 0`, `min-width: 0`); `prettier --check` on the stylesheet and the test → 0; `eslint` on the test → 0; `python -B .the-way/elements/common/foundation_check.py` → exit 1, 27 errors, all in `tests/view/account-screen.test.mjs` (Slice 22's, the same 27 as before), none in my files.
- A cost the fix accepts and the finding foresaw: the line breaks into 3 lines at 1280 and 4 lines at 360. Measured, not judged against the mockup (the mockup's short line is one line).

## Other places that state what changed

Search: `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n "flex-wrap|send-card-foot|button\s+under\s+the\s+line|too\s+narrow\s+for\s+both"`, read the matches. Changed: the comment of `.send-card-foot` in `src/browser/maps-screen.css`, which said a row too narrow for both breaks with the button under the line. Slice 19's report (`executor-19-report.md`, Concerns 1 and the row of the walk) states the old behaviour; it is a record of the earlier run and stays. The styleguide (`guidelines/styleguide-browser-view.md:1466`) and D-329 say „w jednym wierszu … obok” and are now true. None other.

## Unread material

- `.runs/task-cycles/mapy/reports/review-19-report.md`: not read (the handoff gives the finding and the ruling in the findings file; its Minor findings are not mine). `reports/review-19-foot-probe.html`: not opened.
- `guidelines/coding.md`, `coding-browser-module.md`, `testing.md`, `src/browser/AGENTS.md`: read in the first run of this slice, not again.

## Searches not found or unclear

- Unclear: the ruling says „add a case that measures nothing a jsdom cannot”; read as: a case that reads only what jsdom gives (the rules of the stylesheet), the width the row really takes being the walk's. The case stands so.

## Defects left uncorrected

none (the defects I met are the earlier report's: the hint frame over the first tile of the card, Slice 20's).

## Working copies

- `.runs/fix-19/` of the worktree (the composing script, the states, the walk's scripts, the screenshot): removed with `rm -rf` on its full path; `ls .runs` shows `checks/`, `local-start/`, `task-cycles/`. `.playwright-cli/` removed, the browser closed, the game stopped (`npm run local:stop`: „Local starts stopped: 1”). Kept: `reports/fix-19-red-run.txt`. My scratch files for the red run and the case text stood in the session's scratchpad directory, not in the repository.
