Executor of slice 37 — report

**Status:** done with concerns (concerns: the test was not written strictly first; one fix outside the slice's *Change*; one check of the handoff names a file that does not exist; see below)

## Commits
- `8f540db9` feat: the header of the program holds „▶ Jak {imię} wybiera”, the pause of the animation, its ends (6 source files + 2 test files)
- `264ead60` fix: the mark of a rule group stands in the title of its header, not in the unbreakable line of its counts (1 source file outside the *Change* + the test + a comment of `program-head.tsx`)

## Files changed
- `src/browser/view/run-screen-state.ts` (+~60): `PickPlaying`, `snapshot().pick`, `playPick()`, `stopPick()`; `taken` ends the play when the result leaves no map run or its events hold `mapRunStarted` or `mapRunEnded`; `left()` ends it; `settle` compares the play.
- `src/browser/view/program-head.tsx` (+~25): the button in `.program-actions` after „Objaśnienia”, `pickButtonText` (text from `HINTS.pickAnimation.playButton` with `{imię}` replaced by the nominative name of the run's character, as the tutorial layer does).
- `src/browser/view/program-panel.tsx`, `src/browser/view/program-panel-parts.ts`, `src/browser/view/run-screen.tsx`: the play reaches the list (`pick={copyShown ? pick : null}`), `PickControls` (`playPick`), `EndQuestionSource.answers` may carry it, the two empty readings hold `pick: null`.
- `src/browser/view/run-entry.ts` (+12): `playPick()` of the controls; `togglePause()` ends the play where it resumes.
- `src/browser/view/rule-row.tsx` (6 lines moved) — **outside the slice's *Change*** (slice 36's file), a fix of a fault of the walk, see Walk.
- `tests/view/pick-animation-button.test.mjs` (new, 8 cases); `tests/view/run-screen-state.test.mjs` (+6 −1: the two expected snapshots now hold `pick: null`; cause: the slice adds the play to the snapshot).

## What was made (behaviour)
- The button stands in the header of the program of the screen of a map run while the copy is shown and no editing of a rule or group stands in place of the list; it is a plain small button, like „Nowy program”. It stands only where the panel is given `playPick` (the real screen is; the fakes of older tests are not, so they draw none).
- A click: the state of the screen starts a play over `readPick(state)` (new round number), and where the map run goes on and is not paused the entry pauses it with `setPaused` (the same pause as „Pauza”; the scene greys by `state.paused`, no new code). Already paused: stays paused. A click during a play: new round, the list remounts its lights, so it starts from the top; the pause is kept.
- „Wznów” (and the „Wznów” of the band of a discovery, same act) ends the play and resumes. „Restart”, „Zakończ”, „Zapisz”/„Odrzuć” of the question end it through the result (`mapRunStarted`/`mapRunEnded` or no map run). Leaving the screen ends it (my choice, below).
- On an ended map run the button stands once the window is closed (the area is `hidden` under the window), plays with no `setPaused` and no „Wznów”; „Restart” ends it.

## Checks (command, exit code)
- Written after the code (see concerns); mutations seen failing instead: without `stopPick()` in `togglePause` `npm test -- tests/view/pick-animation-button.test.mjs` exit 1 (3 of 7 failed); with the pause turned to the ended-run case only, exit 1 (3 of 7 failed); with the old place of the group mark (the HEAD `rule-row.tsx`) exit 1 (the case of the mark's place failed); each restored.
- `npm test -- tests/view/pick-animation-button.test.mjs` exit 0 (8 pass).
- `npm test -- tests/view/run-screen-state.test.mjs` first exit 1 (the two expected snapshots lacked `pick: null`, a result of this slice's change), after the change of those two expectations exit 0 (18 pass).
- `npm test -- tests/view/program-head.test.mjs`: **not run, no such file** exists (exit 2, „the path is no test file”); the check of the slice names it. The head is covered by `program-panel.test.mjs`, `end-question.test.mjs` and my file.
- `npm test -- tests/invariants/test_player_map_run_pace.py` exit 0 (12 tests). `npm test -- tests/quality/test_function_and_file_size.py` exit 0 (run twice, after each commit's change). `npm test -- tests/invariants/test_browser_view_token_values.py` exit 0.
- Exit 0 (no failures) for: `tests/view/screen-focus.test.mjs`, `account-screen`, `run-screen`, `run-screen-phone`, `run-screen-phone-acts`, `end-question`, `program-panel`, `rule-editing`, `rule-editing-place`, `pick-animation`, `end-window-game`, `run-header`, `tutorial-first-run`, `tutorial-layer`, `chronicle-game`, `rule-plaques`, `condition-lines`, `rule-editor`.
- `npm run typecheck` exit 0; `npx eslint` on the changed files exit 0; `npx prettier --check` clean.
- `python -B .the-way/elements/common/foundation_check.py` exit 1: exactly the two lines of `guidelines/styleguide-browser-view.md` (1498, 1524) that name D-517 (slice 39's); nothing from the `// decision:` lines of my tests (quotes are whole sentences of D-518 and D-322).
- No failing test needed a measure on the base (the one that failed was the expectation changed by the slice). No full gate; `check_instructions.py` not run (not in the slice's checks).

## Own-work check
Requirement most likely missed: on a map run that goes on „Wznów” must end the play, the map run must pass no minute under the marks, and the pause must not be lifted by a second click. Checks: the three cases in my file (minute held after `pass(60 s)` and a reading; one „Wznów” after two clicks; „Pauza” then click then „Wznów”) and, in the real browser, minute 5 stayed „(pauza)” with marks standing for several seconds, a second click kept the pause, one „Wznów” gave marks=0 and a running clock. Second most likely: the page scrolling to the side in the phone layout while marks stand (slice 36 had named it unseen): it did, see Walk; corrected.

## Walk (`walkthrough.md`, `ui_check.md`)
Judged: the slice alters what a player sees (a button, a pause, marks on the list, the ended map run). Checked in the running game (`npm run local`, https, Chromium by Playwright CLI 0.1.22, Windows 11; computer layout 1280 × 720 with mouse, phone layout 360 × 740 with touch via `.playwright/cli.phone.config.json` and `tap`), game state composed with `PUT /api/saved-game` (Ala, two groups, four rules, hints counted as shown; the account `walker37@example.test`, made up).

| Case | By what | Verdict |
|---|---|---|
| 1. The button „▶ Jak Ala wybiera” stands in the header of the program, plain small, with the name in the nominative | browser 1280 and 360 (snapshot, screenshot) | right |
| 2. A click on a running map run: marks 5 (group skipped, group holds, 2.1 not fit, 2.2 cannot start, 2.3 cannot start, none wins is correct: the stick/berry state), clock „(pauza)”, scene grey | browser, `eval` of marks and clock, screenshot | right; marks come from `readPick` |
| 3. No minute passes under the marks | browser (clock stayed at 5 over several seconds) + jsdom case | right |
| 4. A second click starts it anew; the pause stays | browser (lights=5 marks=5, still „(pauza)”) + jsdom (lights are new nodes) | right (the restart from the top is the remount; the stylesheet's timing in the browser was seen by slice 36) |
| 5. „Wznów” takes marks off and resumes | browser (marks=0, clock grows) | right |
| 6. „Restart” ends it with the map run, the new run runs, no marks; „Zakończ” ends it with the map run, no marks, screen Postać | browser | right |
| 7. Map run ended (death at 16×): button hidden under the end-of-run window, stands after „✕”, plays the marks with no „Wznów” and no pause label | browser (`checkVisibility` false under the window; after „✕” marks played, clock „Minuta 243” without „(pauza)”, no „Wznów”), screenshot | right |
| 8. Phone layout 360 px with touch: the button as a control ≥ 48 px, nothing scrolls to the side while marks stand | browser, the measurement script of the skill | **fell wrong at first**: page 388 wide, `scrollsToTheSide` true; cause verified: hiding the group marks gave 360/360, hiding the rule marks did not; the group mark sat inside `.rule-list-meta` (`white-space: nowrap`, inline-flex), the unbreakable line grew past 360. Corrected (`264ead60`) by moving the mark to `.rule-list-title`, a wrapping flex; after it 360 × 740, no side scroll, my button not on the list of controls under 48 px; the two „Zwiń grupę” 40 × 40 and the 4 px of room on `content 348 > box 344` are of the base (the skill names the latter). Test: the case of the mark's place (fails on the old place). |
| 9. Reduced motion, keyboard focus after the click, the question „Zakończ” with unsaved changes while a play stands, contrast of the marks | not checked: reduced motion was checked by slice 36 in a headless page and my slice changes none of it; the others have no case in the task for this slice and no tool was missing, I did not plan them | unchecked |
| 10. Side observation | — | the base had no „Pauza” button with a long clock at 360 that scrolled the page (checked paused with „Pauza” and marks 0: 360, no side scroll), so the widening was the marks'. The ref of „Wznów” in the CLI snapshot changes after each render (the callback ref `markResume` is new each render); harmless, not mine. |

Screenshots (in `github.com/mariusznazar/screenshots`, branch `loop2/samouczek`, commit `2af2cade14bf02af200fceb929422132a9f4b2df`; only the made-up account; the repository holds no email on them):
- computer layout, animation playing, scene grey: `![computer layout: the animation of the pick, the scene grey, the marks on the rows](https://github.com/mariusznazar/screenshots/blob/2af2cade14bf02af200fceb929422132a9f4b2df/loop2/samouczek/slice37-desktop-animation.png?raw=true)`
- phone layout, the button in the header of the program: `![phone layout: the button Jak Ala wybiera in the header of the program](https://github.com/mariusznazar/screenshots/blob/2af2cade14bf02af200fceb929422132a9f4b2df/loop2/samouczek/slice37-phone-button.png?raw=true)`
- phone layout, the marks on the rows, after the fix: `![phone layout: marks of the pick on the rows, wrapping under the group titles](https://github.com/mariusznazar/screenshots/blob/2af2cade14bf02af200fceb929422132a9f4b2df/loop2/samouczek/slice37-phone-marks.png?raw=true)`

## Differences from the mockup (`samouczek.html` lines 128, 212-214, 271-285, 366-370)
1. The mockup puts the button in the heading row of the card, right of the title „Program”, before the select; here it stands in the row of the actions („Nowy program”, „Objaśnienia”), under the select, because the heading of the copy is in the copy's section below and the header's actions are one row (wraps on the phone).
2. The mockup draws the button only in the phase „later” (after the first map run); here it stands on every map run's copy, also in the first map run (D-518 says the button stands in the header of the program, with no phase).
3. The mockup's `runScan` sets `paused = true` for the play; same here, but the pause is the game's, so the clock text reads „(pauza)” and the band/buttons are the game's „Wznów”; the mockup has no end of the play by „Wznów”, here it does (D-518).
4. The mockup shows no button on an ended map run (it has no ended state); here it stands once the window is closed.
5. The look of the button: the mockup `.btn.sm`; here `ReactButton` variant `small`, plain kind — the same.
6. Marks/lighting (slice 36's) unchanged, apart from the place of the group mark (inside the title line, after the counts, wrapping as a separate item), which the mockup does not have (no groups).

## Other places that state what changed
- Searched `windowShown|RunScreenSnapshot|EndQuestionSource|useRunScreenSnapshot|question\s+and\s+whether` over tracked files. Places that state the snapshot as „the question and the window”, outside my *Change*, not changed: `src/browser/view/run-screen-reading.ts:1-9` (header comment names only the question and the window), `src/browser/view/program-panel.tsx:1-18` (header: the panel reads „the question” from the state), `src/browser/view/open-rule.ts` (reads `RunScreenSnapshot["question"]`, still true), the fakes of snapshot in `tests/view/rule-editing.test.mjs:75,86` and `tests/view/rule-editing-place.test.mjs:82,85` (`{ question, windowShown: false }` without `pick`; the code treats a missing `pick` as no play since `RuleListView` defaults `pick = null`; fixtures only). Changed in my files: the headers of `run-screen-state.ts` and `program-head.tsx`.
- `guidelines/styleguide-browser-view.md` (rule of the program editor / the screen of a map run, outside my *Change*, unread by me): it may need a line for the button in the header of the program and for the mark of a group in the title; named for `the-way-maintain-styleguide`.
- Repeats: none taken over. `NAME_PLACE = "{imię}"` in `program-head.tsx` repeats the constant `NAME` in `tutorial-layer.tsx:77` (not exported there; one line); not merged: the layer's constant is private to its module and `program-head.tsx` does not import the layer's other definitions except `TUTORIAL_MARKS`; the repeat is deliberate for now, named here.

## Reach beyond the handoff
- `src/browser/view/rule-row.tsx` changed (slice 36's file, not in my *Change*) to correct a fault of the walk (case 8); the part of the fault is the place of the group mark.
- Read `foundations/decisions.md` D-518, D-519, D-530, D-322 (whole), `src/browser/sim/pick-reading.ts`, `src/browser/sim/data/hints.ts` (the `pickAnimation` entry), `src/browser/view/run-header.tsx`, `run-entry.ts`, `run-screen.tsx`, `program-panel.tsx`, `program-panel-parts.ts`, `run-screen-reading.ts`, `game-view.ts`, `tests/view/end-question.test.mjs` (the pattern), `tests/view/pick-animation.test.mjs` (to 140), the mockup lines named.
- Read `guidelines/coding.md`, `testing.md`, `coding-browser-module.md`, `src/browser/AGENTS.md` whole.

## Choices (rejected way, cost if wrong)
1. The play ends at `left()` (leaving the screen): the map run is then paused by the entry anyway; rejected: leaving the marks standing, which on an ended map run (no „Wznów”) would have nothing to end them but the button. Cost if wrong: one line in `left()`.
2. The state of the screen holds the play (the rows read at the click, a round number), the entry does the pause: rejected: the state calling `setPaused` (the module „calls no act of the store”). Cost if wrong: moving one call.
3. The play is not ended by an edit of the copy under it (D-518 only names „Wznów”, „Rozumiem”, „Restart”, „Zakończ”); rejected: ending it on a change of the copy's program. Consequence: marks may refer to rows an edit has changed or removed (the list looks them up by id, so a removed row just has none). Cost if wrong: a compare of the program in `taken`.
4. The button's handler reaches the panel through `EndQuestionSource.answers` (`Partial<PickControls>`); rejected: a new fifth parameter of `createProgramPanel` and a change of every test that builds the panel. Cost: the name `EndQuestionSource` now covers more than the question (a rename would touch 8 files).
5. The button stands only while the copy is shown and no editing stands; rejected: standing on a saved program shown or over the editing (the list that the marks lie on is not drawn there).

## Concerns
- Order of work: the code was written before the test file, not after a first failing run; the tests were then seen failing by three mutations (above). The first full run of my file failed on a fixture error of mine (the game lacked the Understanding for the `NEVER` condition, so the first rule read „cannot start”), fixed by `newKnowingGame()`.
- `tests/view/program-head.test.mjs` named in the slice's *Checks* does not exist; not run.
- Slice 38 will need: `screenState.playPick()` / `stopPick()` and `controls.playPick`'s shape (the step „Pokaż jeszcze raz” = `playPick`, „Rozumiem” = `stopPick` then close the step, plus the pause the entry sets only in `playPick` of the controls: for the first play the tracker will have to set the pause itself).
- The data string of the button has „▶” with no U+FE0E; the header's own „▶︎ Wznów” adds it so a phone does not draw an emoji. In Chromium the sign is the text one (screenshots). Not checked on a real phone browser.

## Unread material
- `guidelines/styleguide-browser-view.md`: **not read at all** (1747 lines); I found the relevant behaviour from the stylesheet and the walk, not from its rules (the rule of the touch target and of the two layouts came from `loop2-play`). A rule in it about the header of the program or the buttons of a head may have been missed.
- `.claude/skills/loop2-play/SKILL.md`: read 1-285 and 401-540; not read 286-400 (console, chronicle, preceded by what the handoff did not name).
- `.runs/task-cycles/samouczek/task-frozen.md`: read 55-70 (item 9 whole), not other items. Foundation entries „rows 2, 12, 42, 47” of the plan: not in the handoff text; I read D-518 (rows 2/42/47 content), D-519, D-322, D-530 whole.
- The mockup: read only the lines the handoff names (128-135 near, 205-220, 265-290, 360-375).
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md` read whole.

## Searches not found or unclear
- The foundation „rows” of the slice (2, 12, 42, 47) are named by number only; I took them as D-518's paragraphs and the task rows 19 and 24 copied in the handoff.
- Where the player's button must stand while the editing of a rule stands (the list is replaced) is not settled by D-518; I hid it (choice 5).

## Defects left uncorrected
none beyond the two `D-517` lines of the foundation check (slice 39) and the two „Zwiń grupę” collapsers of 40 × 40 px in the phone layout (named by the measurement; of the base, not mine; below the 48 px of D-396 if the collapser counts as a control by itself — I did not check the exemption).

## Working copies
`.runs/executor-37/` (compose script, state document, send script, measurement scripts, screenshots, build log, backup copies of two files) and the clone `.runs/screenshots/` stood in the worktree and were removed; the game started by `npm run local` was stopped (`npm run local:stop`, one start stopped). The Playwright CLI's own files (`.playwright-cli/page-*.yml`, `console-*.log`, ignored by git) were written by the tool and remain. No worktree or clone other than the screenshots clone.
