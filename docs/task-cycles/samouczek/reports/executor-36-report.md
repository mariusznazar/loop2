Executor of slice 36 — report

**Status:** done

## Commits
- `c54630de` feat: the list of the program plays the animation of the pick when asked (4 files)

## Files changed
- `src/browser/view/rule-row.tsx` (+~110): types `PickPlay`, `PickMarks`; `pickMarks(play, program, folded)`; components `PickLight`, `PickWords`; `ListParts.pick`; the row and the group header carry the light, the mark and the class `scanning` where the play marks them.
- `src/browser/view/rule-list.tsx` (+16): prop `pick?: PickPlay | null`, passed through `pickMarks` into `ListParts`; comments.
- `src/browser/program-panel.css` (+~75): the rules of the animation (`.scanning`, `.scan-light`, `.scan-mark*`, two `@keyframes`).
- `tests/view/pick-animation.test.mjs` (new, 9 cases).

## What was made
- The page gives the list a play `{ round, rows }`; `rows` is the output of `readPick(state)` (slice 15), so every found-kind comes from the simulation. The list maps a found-kind to the words of `HINTS.pickAnimation.marks` (slice 12) and works out no mark itself. Left out or null: nothing is drawn.
- Order and steps: the pick's order of rows; a row's step is its index among the rows the list draws (a rule of a folded group has no row, takes no step). Row n lights at n × 900 ms and its mark stands from then on; the light is on for 900 ms. The first row lights at once.
- Restart: the light and the mark are drawn under `key={round}`; a new round number remounts them, so the CSS animations begin again from the top; the same round drawn again keeps the elements.
- Timing and reduced motion are CSS only: hiding (`visibility`) and animation stand inside `@media (prefers-reduced-motion: no-preference)`; outside it every mark stands and the light is `display: none`. TypeScript reads no setting (D-04 gives the setting to the scene alone; styleguide, rule of the screen of a map run: „D-04 pozwala czytać to ustawienie w TypeScripcie tylko scenie”).
- No timer in TypeScript. The animation is not ended by itself: the marks stay after the last row (the ending is slice 37's: „Wznów”, „Rozumiem”, „Restart”, „Zakończ”).

## Differences from the mockup (`samouczek.html` lines 192-195, 271-285, 353-366)
1. Mockup lights the first row after 900 ms (`setInterval` first fires at 900 ms); here the first row lights at once (step 0, delay 0), so the click has an immediate answer. Cost if wrong: one constant (step offset).
2. Mockup lights with `outline: 2px solid var(--strong)`; here an inset `box-shadow` of `--bar-width` in `--text-strong`, because the styleguide forbids `outline` outside `:focus-visible`.
3. Mockup marks: `yes` filled with `positive` and text in `page`, `no` text2 with border. Here the pill of a plaque (same tokens as `.rule-plaque`), frame `currentColor`: `positive` for „grupa spełniona” and „✓ wygrywa”, `text-secondary` for „grupa pominięta” and „✗ nie pasuje”, `warning` for „✗ nie może ruszyć”. Reason: text `page` on a `positive` fill is a pair the table of roles does not hold. The three colours are my choice, not a named decision; „✗ nie może ruszyć” in `warning` (mockup has no such mark).
4. Mockup puts the mark inside `.t`/`.act` of the row; here at the end of the line of the action of a rule (after its reason) and after the counts in the title of a group header.
5. Mockup lights a row that, after the last step, is un-lit; same here (the light ends after 900 ms; marks stay). Mockup has three marks, the data five.
6. The mockup runs on a mock; folded groups are not in it (the mockup has none): steps skip them here.

## Checks (command, exit code)
- Written first, seen failing on assertions: `npm test -- tests/view/pick-animation.test.mjs` — exit 1, 8 of 9 failed (got `[]` marks; the ninth, „a list nothing asks to play”, passes by design), before any code.
- After: `npm test -- tests/view/pick-animation.test.mjs` — exit 0, 9 pass.
- Mutation: removing `key={pick.round}` made the restart case fail (exit 1), restored.
- `npm test -- tests/view/rule-editor.test.mjs` 0 · `tests/view/rule-plaques.test.mjs` 0 · `tests/view/rule-plaques-look.test.mjs` 0 · `tests/view/program-panel.test.mjs` 0 · `tests/view/program-list.test.mjs` 0 · `tests/view/rule-drag.test.mjs` 0 · `tests/view/rule-legend.test.mjs` 0 · `tests/view/screen-focus.test.mjs` 0 · `tests/view/account-screen.test.mjs` 0.
- `npm test -- tests/quality/test_function_and_file_size.py` 0.
- `npm test -- tests/invariants/test_browser_view_token_values.py`: first run exit 1 (my `opacity: 1` in a keyframe, „the unitless opacity value 1”); I changed the light to animate `visibility` instead; second run exit 0. Not a failure on the base.
- `python -B .the-way/elements/common/foundation_check.py` exit 1: exactly the two lines of `guidelines/styleguide-browser-view.md` (1498, 1524) that name D-517; listed nothing from my `// decision:` lines.
- `npx eslint` on the 3 source/test files 0; `npx prettier --check` clean. No full gate run. `check_instructions.py` not run (not in the slice's checks).
- No failing test needed a measure on the base.

## Own-work check
Requirement most likely missed: under reduced motion „every mark at once, with no lighting run”, and the same for a hidden row (mark standing before its turn). Checks: test „under reduced motion …” (the stylesheet's rules: `visibility` and the `animation` of the mark stand only inside the no-preference block, the light is `display: none` outside it); and a real browser: a static page with the real `tokens.css` and `program-panel.css` and the markup the list draws, run in headless Chrome (`--virtual-time-budget`, computed `visibility` of light and mark sampled at 300, 1200, 2100, 3000 ms): without the flag, row 0 lit at 300 ms, row 1 at 1200, row 2 at 2100, none at 3000, marks standing from their step on and none before; with `--force-prefers-reduced-motion` every mark visible at every sample and no light drawn. The page and its copies were removed.

## Walk (`walkthrough.md`, `ui_check.md`)
Not read; not walked. Nothing a player sees changes yet (no caller passes `pick`): the walk is slice 37's. What I saw instead: the stylesheet in headless Chrome on a hand-made page (above). What I could not see: the list in the running game with the animation (nothing asks for it), the phone layout (360 px) with the marks in the row (the mark sits in the flex line of the action; it may wrap in a narrow row), contrast of the three mark colours (they are roles that already pass 4.5:1 on all five backgrounds by the styleguide), the light ring on a row that is lifted by a drag or on `rule-winning`/`rule-running` backgrounds. These are for slice 37's walk.

## Requirements left to later slices
The button, the pause, the ending of a play („Wznów”, „Rozumiem”, „Restart”, „Zakończ”), reading `readPick(state)` and the round number from the page (slice 37); the first play (slice 38). The list takes `{ round, rows }` and the caller reads `readPick`. A repeat of the player editing the copy during a play changes the program under the marks: not guarded here, since the pause (D-518) holds the state; the caller holds `rows` fixed.

## Other places that state what changed
- Searched (`git ls-files … | rg`) for `ListParts|RuleListProps|scan-mark|pickAnimation`: other hits are `src/browser/sim/data/hints.ts` and `tests/sim/hints.test.mjs` (the data, unchanged). No other place states the props of the list or the classes.
- `guidelines/styleguide-browser-view.md` (rule „Program editor and the editing of a rule” and „The screen of a map run”): they list files and rules of the list; neither states the animation; not changed (outside my Change). The rule of the lighting ring (`--text-strong` as a ring line) and the three mark colours may need a line there (`the-way-maintain-styleguide`); named for the orchestrator.
- Repeats: none taken over. The mark pill repeats the declarations of `.rule-plaque` (padding, frame, radius, size, weight) in `.scan-mark`; not merged into one selector list since the plaque rule stands in a block with its own comment and colours, and merging would change that rule's text; no drift between them.

## Reach beyond the handoff
- Read `foundations/decisions.md` D-04 whole (to settle where the setting for reduced motion may be read), D-518 and D-519 (D-518 was named; D-519 read for the pause), `foundations/invariants.md` `rule-state-from-pick` (named in the notes, read whole).
- Read `guidelines/styleguide-browser-view.md` lines 1-450, 676-1005, 1228-1297, 1496-1535, 1667-1725 (see Unread material).
- Read `tests/view/rule-reading.mjs`, `stylesheet-rules.mjs`, `game-stylesheets.mjs`, `page-document.mjs` (parts), `tests/view/rule-plaques.test.mjs`, `tests/sim/pick-reading.test.mjs`, `src/browser/sim/pick-reading.ts`, `src/browser/sim/data/hints.ts:520-560`.

## Unread material
- `guidelines/styleguide-browser-view.md`: not read whole (1747 lines). Read lines 1-450, 676-1005, 1228-1297, 1496-1535 and 1667-1725; not read 451-675 (states of shared controls, main button), 1005-1227 (touch targets, both-layout check, main button/secondary/tab), 1297-1495 (focus, menu bar, program list, headings), 1535-1666 (screens Siedziba, Postać, Mapy, Programy, Wiedza). Found by heading search that they concern other screens and controls; a rule in them about rows of the program list could have been missed.
- `guidelines/testing.md` read whole; `guidelines/coding.md` whole; `guidelines/coding-browser-module.md` whole; `src/browser/AGENTS.md` whole.
- `.runs/task-cycles/samouczek/task-frozen.md:62-63, 95-95, 271-271` — I read lines 55-66, 93-97 and 269-273 (a wider range); item 9, item 11 and the tempo question read whole. `src/browser/program-panel.css:330-360` read together with 355-520.
- `walkthrough.md`, `ui_check.md`: not read (no walk; see above). `.the-way/task-cycle/change/SKILL.md` and `slice.md` read whole.
- The plan's „Foundation entries” rows 2 and 20: not in the handoff text; taken as D-518 and `rule-state-from-pick`.

## Searches not found or unclear
- The handoff says the animation is „played by a function of the view”; no such function stands; I made the play a prop of `RuleListView` (`pick`), since the list draws the rows. Treated as the intended shape; slice 37 passes it.
- The handoff's „Choices” of the plan (tempo) is copied in the slice section; no more.

## Choices (rejected way, cost if wrong)
1. CSS-only timing and reduced motion, with `--scan-step` from TypeScript; rejected: a timer in TypeScript reading `matchMedia` (against D-04 and the styleguide) — cost if wrong: rewrite to a timer, the DOM contract (marks, steps) stays.
2. The list takes ready `rows` from the caller rather than calling `readPick(state)` itself; rejected: reading inside the list, which would re-read the pick at each drawing and change marks under an edit. Cost if wrong: a one-line change.
3. Round number as `key` to restart; rejected: toggling an animation-name parity. Cost: none known.
4. The ring in `--text-strong` and the mark colours (Differences 2 and 3): the styleguide has no role for „the row the animation lights”; the mockup uses `--strong`. If the human wants another role it is a decision of roles.
5. Light removed after its row's 900 ms (as the mockup) rather than staying on the winner.

## Defects left uncorrected
none (besides the two `D-517` foundation_check errors on the base, in `guidelines/styleguide-browser-view.md`, slice 39's).

## Working copies
`.runs/executor-36/` (a static page and copies of two stylesheets, `.runs/executor-36-*.txt` logs, one backup file) stood in the worktree and were removed. Output logs of the checks went to the session scratchpad. No worktree or clone made.
