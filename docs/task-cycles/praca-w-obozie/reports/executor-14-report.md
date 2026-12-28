# Executor 14 — slice 14, the report after an absence has a line of the camp

**Status:** done

## Files and commits

- `e4b4d052` feat: :sparkles: give the report after an absence a line of the camp
- `7627faf2` test: :white_check_mark: redraw the camp line where the number to leave changes

Added / removed lines over both commits:

- `src/browser/view/camp-report.ts` (new) 60 / 0
- `src/browser/view/away-report.ts` 50 / 16
- `src/browser/view/headquarters.tsx` 23 / 14
- `src/browser/headquarters.css` 9 / 5
- `tests/view/camp-report.test.mjs` (new) 265 / 0
- `tests/view/away-report.test.mjs` 7 / 2 (outside *Change*, see Choices)
- `guidelines/coding-browser-module.md` 1 / 0 (the row of the new source file, as note 58 of the handoff asks)

## Checks

- Failing run, tests first, against an empty `campReportText`: `npm test -- tests/view/camp-report.test.mjs`, exit 1, 8 of 9 failed on assertions. The one that passed is the guard "with a line of a loop the sentence counts the loops alone".
- `npm test -- tests/view/camp-report.test.mjs`, exit 0, 9 pass; after the second commit 10 pass.
- The tenth case seen failing with the comparison of `leaveAtLeast` removed from `sameDrawn` (1 fail), then the source restored with `git checkout`.
- `npm test -- tests/view/away-report.test.mjs`, exit 0, 23 pass.
- `npm test -- tests/view/headquarters-screen.test.mjs`, exit 0, 70 pass.
- `npm test -- tests/view/page-headquarters-report.test.mjs`, exit 0, 7 pass.
- `npm run typecheck`, exit 0.
- `python -B .the-way/elements/common/foundation_check.py`, exit 0, 0 errors.
- `eslint src/browser/view tests/view/camp-report.test.mjs`, exit 0.
- Measurements of the phone layout (`phone-measure.js`, page 360 x 740, touch), on the three reports: `scrollsToTheSide` false; `framesThatScrollToTheSide`, `textOverItsFrame`, `touchAreasSmallerThan48` empty.
- Not run: the full gate (`npm test`), which CI runs on the request. No Stryker: the slice changes `browser-view` only.

## Own-work check

Requirement most likely to be missed: Siedziba draws anew where what the camp line says changes. The report array is the same object in the open game, but the words of a "leave" stop read `leaveAtLeast`, so `headquarters.tsx` compares both. The first version of the tests did not hold the second comparison; the tenth case holds it now (runs above).

## Walk

The change alters what a user sees (Siedziba). Checked on Windows 11, headless Chromium through `playwright-cli`, against `npm run local` at `https://127.0.0.1:62494`, with a made-up account at `example.test` and states composed with the functions of the simulation and sent by the ordinary save request.

| Case | By what | Verdict |
|---|---|---|
| Camp lines alone, from a real catch-up of 1 h (eating): line per card "W obozie: wprawa Jedzenie +12", sentence "Obóz pracował bez ciebie." in `positive`, "Zamknij", no "Odbierz" | screen, 1280 x 720 and 360 x 740 | passed |
| All standing, real catch-up of 6 h: "Praca w obozie stała." in `warning`; stops hunger before fire, times as "4 godz. 4 min" | screen, both layouts | passed |
| A loop with the camp line of the same character under it: sentence counts the loop alone; "zrobione suszone jagody ×12, wprawa Jedzenie +12; praca stała 3 godz.: brak jedzenia" | screen, both layouts; the camp line of that card was preset in the composed state, the loop line came from the catch-up | passed |
| "Zamknij" closes the loop lines and the camp lines, focus on the tab "Drużyna" | screen, computer layout | passed |
| Nothing scrolls to the side, no text over its frame, touch targets | `phone-measure.js` | passed |
| Side observation | console | one 401 of `/api/account` before sign-in, expected; nothing else |

What I did not check: a second return before "Zamknij" adding to the same line (the sum is made by the catch-up of slice 8, not by this slice); "Skrzynka jest pełna." beside a sentence of the camp (same code as before, not walked); made things from a real catch-up in the browser (the made list was preset); Firefox, Edge and a real phone.

Requirements left to a later slice: none. Errors outside the task's scope: none seen.

Screenshots (made-up names only, no address visible), in `github.com/mariusznazar/screenshots`, commit `2589ed7ee75059207c94e1dcedef7cfbd260f79b`:

![A loop line with the line of the camp under it, phone layout](https://github.com/mariusznazar/screenshots/blob/2589ed7ee75059207c94e1dcedef7cfbd260f79b/loop2/praca-w-obozie/camp-report-under-loop-phone.png?raw=true)

![Lines of the camp alone, the work stood the whole time, computer layout](https://github.com/mariusznazar/screenshots/blob/2589ed7ee75059207c94e1dcedef7cfbd260f79b/loop2/praca-w-obozie/camp-report-stood-desktop.png?raw=true)

## Foundation entries, row 19

Parts that *Verification* calls unchecked and a test now holds (no entry changed):

- D-1009 ("No invariant and no test checks any part of this decision"): `tests/view/camp-report.test.mjs` now holds the line of the camp under the line of the loop, what it says and that it has no "Odbierz", and the two sentences of a report with lines of the camp alone. Not held by this slice's tests: the further return adding to the line and the open game not entering it.
- D-246: no part its *Verification* calls unchecked is newly held; the new `decision:` line on D-246 quotes the sentence of the row above the tabs.

## Other places that state what changed

Searched for "report on earning loops", "report on the earning loops", `reportLinesOf`, "raport z nieobecności", "raportu z nieobecności" in `src`, `guidelines`, `foundations/part_map.md`, `.claude/skills`, `scripts`, `tests`.

- Changed: the header of `away-report.ts`, the comments of `headquarters.tsx` and `headquarters.css` that called the report one on earning loops.
- Still true, left as they are: `sim/types.ts:732` (type of a loop line), `styles.css:497` ("Odbierz" belongs to loops alone), `guidelines/styleguide-browser-view.md` lines 719, 1109, 1113, the headers of `tests/view/away-report.test.mjs` and `tests/view/page-headquarters-report.test.mjs`.
- Named only: none that says a wrong thing.
- The doc comment of `team-cards.tsx` that note 60 of the handoff names already lists the action, the making, the stop and hunger.
- Code taken over: none; the words of a stop come from `campStopText`.

## Choices

- A made thing is always named by its plural (`plural.few`), as the card names a making: "suszone jagody ×1". Rejected: the singular name for a count of 1. Cost if wrong: one line of `camp-report.ts`.
- `ReportSummary` gets an optional `warning: true`, set only for "Praca w obozie stała.". Rejected: a field `tone`, which would have changed the assertions of existing tests.
- "The stops take all its minutes" is read as: the sum of the minutes of the stops is at least `minutes` of the line.
- Two stops of one kind (two causes of hunger, two items) keep the order in which the report holds them.
- `headquarters.tsx` also compares `camp.leaveAtLeast`, beside `camp.report` that the slice names.
- Adaptation: `tests/view/away-report.test.mjs` is not in *Change*, but its two helpers built a state without `camp`, which `reportLinesOf` and `reportSummary` now read. I added `camp` to the helpers; no assertion changed. Rejected: making `camp` optional in the product code for a fixture.
- The cases of the lines, the sentence and the redraw on jsdom stand in `camp-report.test.mjs`, the one test file of *Change*.

## Reaches beyond the dispatch

- `sim/camp-minutes.ts` 180-308 and `sim/types.ts` `CampReportLine`, `CampStop`: how the lines and stops are filled.
- `view/camp-lines.ts`, `view/away-report.ts`, `view/headquarters.tsx` whole; `sim/camp-state.ts` and greps of `sim/data/items.ts`, `skills.ts`: names and order.
- Parts of `tests/view/headquarters-screen.test.mjs`, `page-headquarters-report.test.mjs`, `camp-lines.test.mjs`, `tests/sim/camp-minutes.test.mjs`: fixtures and existing assertions.
- `loop2-play/compose-state.mjs` and lines 643-756 of the skill: screenshots and Playwright MCP. D-1009 whole, named by the entries of row 19.

## Working copies

`.runs/executor-14/` (logs, `compose.mjs`), `.playwright-cli/` and `.runs/screenshots/` of the worktree: all removed. The browser is closed and the local start stopped. The database of the start stays under `.runs/local-start/` until the next start, as the play skill gives.

**Unread material:** none.

**Searches not found or unclear:** none.
