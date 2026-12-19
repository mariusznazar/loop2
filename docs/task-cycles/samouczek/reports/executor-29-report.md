Executor of slice 29 — report

**Status:** done with concerns (the concerns: three places outside the slice's *Change* were changed or named, see "Reach beyond the handoff"; the full gate was not run, as ordered)

## Commits
- `fb2ccec8` feat: the player's start goes through the start of the first map run on pause; „Teraz” reads „Czeka — pauza”; no plaque „teraz” while it does
- `147c46e8` feat: the header marks the window „Jak myśli {imię}” and the zone a later step keeps clear; the window draws the loop of the pick

## Files (lines added / removed)
- `src/browser/view/clock.ts` (+6 −4): `send` of the clock calls `sendPlayer` (slice 15) instead of `send`; the clock's only caller of it is the store's `send`, which is the player's „Wejdź”.
- `src/browser/view/state-store.ts` (+7 −2): comments of `send` only (it goes through the clock).
- `src/browser/view/now-lines.ts` (+31 −5): `PAUSE_WAIT_TEXT`, `waitsInPause(state, lines)`, third parameter `inPause` of `nowRows`.
- `src/browser/view/run-header.tsx` (+15 −2): `data-tutorial-window="firstRunWindow"` and `data-tutorial-clear` on `.run-header`.
- `src/browser/view/tutorial-loop.tsx` (new, +26): `TutorialLoop({ lines })`.
- `src/browser/tutorial.css` (+54 −1): rules of the loop drawing (`.tutorial-loop*`), tokens only.
- `tests/view/tutorial-first-run.test.mjs` (new, +349, 8 cases).
- Outside the slice's *Change* (see below): `src/browser/view/now-rows.tsx`, `src/browser/view/rule-list.tsx`, `src/browser/view/tutorial-layer.tsx`, and fixtures of `tests/view/account-screen.test.mjs`, `end-question.test.mjs`, `run-screen.test.mjs`, `run-screen-phone.test.mjs`, `uncaught-failure.test.mjs`.

## What was made
- **Start on pause.** `store.send` → `clock.send` → `sendPlayer`. The first map run of a game and the first after „Pokaż podpowiedzi od nowa” stand at game minute 0 in the pause of „Pauza” until „Wznów”, also after „Pomiń samouczek”; „Restart” and every later start run. Balance instrument and other callers use the simulation's `send`, so they start no pause (checked by search: the only caller of `clock.send` is `store.send`, and the only caller of that is `maps-entry.ts`).
- **„Teraz”.** `waitsInPause`: map run paused at game minute 0 and (the action the simulation has already picked for minute 0, or a wait with a rule that wins next). A first minute with no winning rule keeps „Czeka — żadna reguła nie pasuje”. In the pause the row has no icon, no rule number, no minutes, no bar, and is no control; the plaque „teraz” stands at no rule (`rule-list.tsx`).
- **Header marks.** The window's home is the header; the same element is the zone a later step keeps clear, so the frame of a step of a later moment never lies on „Pauza” / „Wznów”.
- **Loop drawing.** The layer passes `TutorialLoop` as the `drawing` of the shared window (the slot under the title that `react-tutorial-window.tsx` already has). Three boxes one under the other with „↓” between them (third box border in `running`), under them „↑ i od nowa — w kółko, aż do końca wyprawy”. The words are the four lines of the data, unchanged.

## Plan and code disagree (adaptation)
The plan says „Teraz” reads „Czeka — pauza” while the character "has begun no action". In the code the first pick is already made at game minute 0 for a copy that holds a rule (`current` is the action with „zostało 20 z 20 min”), so the row would have read the action, not a wait. I read „before the character has begun an action” as „no game minute of it has passed” (the mockup `samouczek.html` lines 241–243 show „Czeka — pauza” for the paused first phase with rules), and I made the pause row cover both the action picked for minute 0 and the wait with a winning rule. This needed the three files outside the *Change* below. Cost if the human reads D-334 the other way: the row shows „Eksploruj … zostało 20 z 20 min” in the pause, and the plaque stays; both are small reverts in `now-lines.ts` / `rule-list.tsx`.

## Checks (command, exit code)
- Test written first, seen failing: `npm test -- tests/view/tutorial-first-run.test.mjs` — before the code: 8 failed (assertions: `paused` expected true got false; mark expected "firstRunWindow" got null; "the window stands" got null; and so on), exit non-zero. After the code: exit 0, 8 pass.
- `npm test -- tests/view/now-lines.test.mjs` — exit 0 (13 pass).
- `npm test -- tests/view/state-store.test.mjs` — exit 0 (12 pass).
- `npm test -- tests/invariants/test_player_map_run_pace.py` — exit 0 (12 tests). Not seen failing: the slice changes no invariant test and the invariant's driver calls the simulation's `send`, `restart`, `setPaused`, not the store.
- `npm test -- tests/view/clock.test.mjs` — exit 0 (27). `screen-focus.test.mjs` — 0 (2). `account-screen.test.mjs` — 0 (135, after fixtures). `end-question`, `run-screen`, `run-screen-phone`, `uncaught-failure` — 0 each (after fixtures).
- 74 other `tests/view/*.test.mjs` files that mention the store, the clock, the header, the rows, the plaques, `setPaused` or „Wejdź” — each run singly, all exit 0 with 0 failures (list in my working notes, removed with my directory; they include every `tutorial-*.test.mjs`, `rule-plaques`, `run-header*`, `shared-controls`, `send-card`, `headquarters-screen`, `maps-screen`).
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0 (2).
- `tests/invariants/test_browser_view_focus_outline.py`, `test_browser_view_framework.py`, `test_content_identifiers.py` — 0. `test_browser_view_token_values.py` — **fails**, 5 findings "in a literal: the colour window" (`tutorial-layer.tsx` lines 260, 331, 345, 544 and `tutorial-tracker.ts` line 571, which are the word `"window"` of the data kinds); it fails the same way on the slice's base (`e61fe235`, lines 258, 327, 340, 538 and the same tracker line), so it is no failing check of this slice. The slice adds no finding (my CSS and TSX are not on the list).
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 2 errors, both `guidelines/styleguide-browser-view.md:1498` and `:1524` (`D-517` withdrawn), as the handoff expected (slice 39 fixes them). My `decision:` lines are not listed.
- `npx eslint` on the changed sources and the new test — exit 0; `npx prettier --check` — clean.
- Failing tests of my first full pass and their result on the base (`e61fe235`, in a worktree of it, every one passed there): `account-screen` 19 failed (base 135 pass), `end-question` 1 (base 17 pass), `run-screen` 4 (base 25 pass), `run-screen-phone` 2 (base 11 pass), `uncaught-failure` 4 (base 19 pass). Cause for each, from the failure text and the change: a game whose first map run is not counted as shown now (a) starts the player's map run paused with the window standing (the header now carries the window's mark, so a first map run paused at minute 0, also one loaded from a save, stands under its window, which takes the focus and adds a save), or (b) reads „Czeka — pauza” at a fixture paused at game minute 0. Fixed by fixtures only: the games the cases build hold `firstRunWindow` and `firstRunSteps` as shown (`account-screen`, `end-question`, `uncaught-failure`, and the one case of the three clicks), or the fixture map run is paused after its first game minute (`run-screen`, `run-screen-phone`). No assertion was changed. After the fixtures all five files pass.

## Own-work check
Requirement most likely missed: „Pomiń samouczek” leaves the run paused until „Wznów” and „Restart” runs (D-519), and „Czeka — pauza” stands only where a rule would win. Checks: cases 1, 2, 3, 6, 7 of `tutorial-first-run.test.mjs`; walk (below). Mutations considered and caught: `sendPlayer` replaced by `send` in the clock (case 1 fails; it failed before the code), dropping the `next.kind === "rule"` limb (case 3 second game fails), dropping the plaque guard in `rule-list.tsx` (case 4 fails), dropping the mark of the header (cases 5, 6, 7 fail), the loop lines in another order (case 6). Not caught by any test: the look of the drawing, the grey of the scene (both left to the walk; the grey is an existing rule of `state.paused`).

## Walk (Chromium through Playwright CLI 0.1.22, `npm run local`, https://127.0.0.1:61423, Windows 11; two made-up accounts at example.test; stopped and closed afterwards)
Plan of cases:

| Case | By what | Verdict |
|---|---|---|
| 1280 × 720, no touch: first map run of a new game via Siedziba → Mapy → circle → „Wejdź jako Ala →” begins paused: clock „Minuta 0 (pauza)”, „▶ Wznów” in the header, scene grey, the window „Jak myśli Ala” over it | browser, reading the page + screenshot | passed (`.tutorial-window` present, title „Jak myśli Ala”, buttons „Pomiń samouczek”, „Pokaż mi ekran”, loop lines in the right order, focus on the window) |
| the same, copy with no rule: „Teraz” reads „Czeka — żadna reguła nie pasuje” | browser | passed |
| „Pomiń samouczek” leaves the run at „Minuta 0 (pauza)” after 3 s, window and steps gone | browser | passed (focus then on `section.screen.run-screen`, not on the page) |
| a rule „Zawsze → Eksploruj” added to the copy while paused at minute 0: „Teraz” reads „Czeka — pauza” with no bar, no minutes; only the plaque „potem” stands, scene grey | browser | passed |
| „Wznów”: clock runs, „Teraz” holds „Eksploruj · reguła 1.1 · zostało 16 z 20 min”, plaques „teraz” and „potem” | browser | passed |
| „Restart” of that run: runs at once (main button „Pauza”), no window | browser | passed |
| 360 px, touch (`cli.phone.config.json`, taps): the same first map run: paused, window over the header, fits in 360 × 740, both buttons ≥ 48 px | browser + the measurement of the skill | passed: `scrollsToTheSide` false, `outsideTheWindow` only the scene picture, `controlsSmallerThan48` only „Zwiń grupę” 40 × 40 (existing, not the slice's), `contentWiderThanItsBox` the entries the skill names as not faults plus `div.scene-sheet` and the tab bar |
| 360 px: „Pomiń samouczek” leaves it paused at minute 0 after 3 s; „Wznów” (sign alone) runs it; Restart from the menu „⋯” (at a discovery pause, minute 84) → „Minuta 0” running, no window | browser, taps | passed |
| side observation | — | the chronicle keeps its entry „0 Czeka — żadna reguła nie pasuje” (written at the start of the wait, D-340) while „Teraz” reads „Czeka — pauza” once a rule is added; the clock of a map run that goes on right after „Wznów” still reads „Czeka — żadna reguła nie pasuje” for the part of the first game minute before the first minute passes where the copy holds no rule (it is the existing text) |

What I did not check, and why: the steps of the first map run (1–7) and the animation — their elements are marked by slice 30, so the window's „Pokaż mi ekran” leads to no step yet (left to slice 30); „Pokaż podpowiedzi od nowa” → a second first-run pause in the browser (covered by case 1 third game and the tracker tests, not walked); reload of a first map run under its window (covered by `tutorial-tracker.test.mjs` cases, not walked); Firefox and Edge (the skill makes those a manual step of a person).
Requirements left to a later slice: the marks of the seven steps and the program, scene, body row, solving bar, resume button (slice 30), the animation of the pick (later slices).
Errors outside the task: none found beyond the existing `Zwiń grupę` 40 × 40 and the token-values invariant's 5 findings that fail on the base.

Screenshots (public repo `mariusznazar/screenshots`, branch `loop2/samouczek`, commit `74f7f8852a44a348739831b044ecfedaa998a53c`; they show only the made-up account „Ala”):
- ![window at 1280 × 720](https://github.com/mariusznazar/screenshots/blob/74f7f8852a44a348739831b044ecfedaa998a53c/loop2/samouczek/slice29-window-1280x720.png?raw=true)
- ![window at 360 px with touch](https://github.com/mariusznazar/screenshots/blob/74f7f8852a44a348739831b044ecfedaa998a53c/loop2/samouczek/slice29-window-360-touch.png?raw=true)
- ![„Czeka — pauza” at 1280 × 720, with a rule in the copy](https://github.com/mariusznazar/screenshots/blob/74f7f8852a44a348739831b044ecfedaa998a53c/loop2/samouczek/slice29-paused-teraz-1280x720.png?raw=true)

## Differences from the mockup `samouczek.html` (window; the first-run steps have no marks yet, so they are not compared)
1. Drawing: the mockup draws an SVG ring (three boxes, three arrows, the label in the middle, the drawing on top of the window on a `panel2` band, 460 × 190); mine is HTML, three boxes one under the other with „↓”, the third in `running`, and the label „↑ i od nowa …” under them, standing under the title (the slot of the shared window, D-501). Reason: at 360 px an SVG of 460 px scales its 13 px text to ~8 px; the stack keeps the text at its real size. A real change from the mockup; the human has not seen it before this walk (screenshots above).
2. Texts: „Nie sterujesz postacią … a postać sama wykonuje go w kółko. Gra stoi na pauzie. Zanim ruszysz, pokażę ci, gdzie co jest.” in one paragraph (the mockup: two paragraphs, „Alą”, „ona”) — as the task's table gives.
3. The mockup's paused header carries a badge „pauza” (`.paused-badge`); the game's header shows „Minuta 0 (pauza)” and „▶ Wznów” (existing, D-311), no badge.
4. „Czeka — pauza” as the mockup (line 243) for a paused first minute with rules; with no rules the mockup shows „Czeka — żadna reguła nie pasuje” (line 241), as mine.

## Other places that state what changed
Search (Git Bash, `git ls-files | xargs rg -U` with `\s+`; phrases "number grows once a second", "rusza od razu", "begins running", "starts running", the words „Czeka — żadna reguła nie pasuje”, `WAIT_TEXT`):
- `.claude/skills/loop2-play/SKILL.md:97-98` and its copy `.agents/skills/loop2-play/SKILL.md:97-98`: step 3 of "The way into a map run" says the line „Minuta …” appears and its number grows once a second at 1×; the first map run now stands paused with the window („Pomiń samouczek” or „Pokaż mi ekran” → „Wznów”) first. **Outside my *Change*; named, not changed.** A person or agent following the skill reaches „Minuta 0 (pauza)” under the window.
- `src/browser/view/chronicle-entries.ts` uses `WAIT_TEXT` for the chronicle entry of a wait (D-340): unchanged on purpose (see side observation).
- `foundations/decisions.md` D-334, D-519, D-322: state the behaviour already (written by the foundation step); nothing to change.
- `guidelines/coding-browser-module.md` table "Files of this kind": has no row for `tutorial-loop.tsx` (nor for the other tutorial files of earlier slices, e.g. `tutorial-layer.tsx`); **outside my *Change*, named, not changed.**
Repeats of code: none taken over. `waitsInPause` is used by `now-rows.tsx` and `rule-list.tsx` (one function, not repeated).

## Reach beyond the handoff
- Changed `src/browser/view/now-rows.tsx` (the row, the bar and the click target must follow `waitsInPause`), `src/browser/view/rule-list.tsx` (the plaque „teraz” must not stand while the row names no rule, D-334) and `src/browser/view/tutorial-layer.tsx` (the shared window already has a `drawing` slot, but the layer passed none, and no other place could pass the loop): none is in the slice's *Change*; each is a few lines. Why: the *Change* names `now-lines.ts` and `run-header.tsx` only, but a function of a row cannot draw a row, and the window is drawn only by the layer.
- Changed fixtures of five existing test files (listed above) because they fail after the slice; the handoff note 8 orders fixtures only, and assertions were not changed.
- Read: `src/browser/view/tutorial-layer.tsx`, `controls/react-tutorial-window.tsx`, `tutorial-tracker.ts` lines 230–470, `sim/now-next.ts`, `sim/game.ts` 255–320, `sim/data/hints.ts` 100–400, `view/status-row.ts` (clock text), `view/rule-list.tsx` 1–110, `tests/view/rule-plaques.test.mjs` (setup), `tests/view/tutorial-layer.test.mjs`, `tutorial-paths.test.mjs`, the mockup `samouczek.html` lines 100–215 and 281–296, `foundations/decisions.md` D-322, D-334, D-519 (whole), `guidelines/styleguide-browser-view.md` lines 834–1063, 1290–1306, 1522–1530, 1667–1706 and the heading list.

## Unread material
- `guidelines/styleguide-browser-view.md`: read whole lines 1–420 (roles, token rule, focus, contrast, start of "States of shared controls") and the sections named above; **not read**: lines 420–833 (rest of "States of shared controls", fault-of-one-screen, sources of values, kitchen-sink, sections of screens), 1063–1289, 1308–1521, 1531–1666 (screens Siedziba, Postać, Mapy), 1709–end. The slice touches the part's CSS rules (read), the header and the shared window (read the rules that name them), not those screens.
- `guidelines/testing.md`: read lines 1–160 and 320–449; **not read** 160–320 (trust boundaries, AI in tests, mutation testing, flaky tests).
- `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`: read whole.
- `.runs/task-cycles/samouczek/task-frozen.md`: lines 1–226 read (the tool returned that page; the handoff's ranges 46–48 and 79 are inside it); lines 227–390 not read.
- `.claude/skills/loop2-play/SKILL.md` lines 1–280 and 487–539 read whole; 280–486 not read.
- Foundation entries "rows 3, 11, 12, 20": not named by identifier; I used D-519, D-334, D-322, and the task passages. D-482 not read whole (only the sentences quoted in the task and in the tests of earlier slices). The decisions D-518, D-520–D-530 named in the notes: not read (not needed by this slice).
- Reports of other slices: only `executor-15-report.md`, as the handoff names.

## Searches not found or unclear
- The slice says „Wejdź” starts the map run "through the function of Slice 15 (`state-store.ts`)": the call stands in `clock.ts` (`store.send` → `clock.send`); `state-store.ts` needed comments only. Taken as a small mismatch.
- „before the character has begun an action” of D-334 is unclear against the code (the first action is already picked at game minute 0); read as above, named for the human to confirm.
- The handoff names "`tests/view/tutorial-first-run.test.mjs` (written first)" but no case list; the cases are mine.

## Choices (way rejected, cost if wrong)
- The loop is HTML, not SVG (see difference 1). Rejected: an SVG scaled by `viewBox` (text too small at 360 px) and a ring drawn in CSS (arrows fragile in narrow layouts). Cost if wrong: replace `tutorial-loop.tsx` and its CSS; the data lines and the layer's call stay.
- `clock.send` itself now calls `sendPlayer`, and no second method was added. Rejected: keeping `send` and adding `sendPlayer` to the clock (the old one would have no caller). Cost: none for callers; clock tests that compare with the simulation's `send` use the program number only, and pass.
- The pause row is chosen by `waitsInPause(state, lines)` in the view and not by the simulation's `nowAndNext`, which the slice does not change. Cost if wrong: move the rule into `now-next.ts` with a new `NowLine` kind.
- The window's home and the clear zone are one element, `.run-header`. Cost if wrong: two elements.

## Defects left uncorrected
none (beyond the base failures named: `test_browser_view_token_values.py` 5 findings, the two `D-517` foundation errors, and the existing `Zwiń grupę` 40 × 40)

## Working copies
- `.runs/executor-29/` of the worktree (probe script, lists, outputs, screenshots clone, a worktree of `e61fe235` with a junction to `node_modules`): the worktree was removed with `git worktree remove --force` and `git worktree prune`, the junction with `rmdir`, then the whole directory with `rm -rf` (`node_modules` of the worktree intact). The screenshots clone stood at `.runs/executor-29/screenshots`; removed. The local game (`npm run local`) was stopped (`npm run local:stop`: "Local starts stopped: 1"), the browser closed. `.playwright-cli/` (ignored) still holds the tool's own files.

## Addendum: two things the orchestrator sent me back to

### Commits
- `fd31259b` fix: the files of the view name the kind of a window hint through a constant of the data (token-values invariant)
- `41b6ad71` docs: the skills say the first map run of a game starts paused under its window until „Wznów”

### (1) The word `window` read as a colour
Changed because the orchestrator sent me back to it (outside slice 29's list): `src/browser/sim/data/hints.ts` (new export `WINDOW_KIND = "window"`, the data's identifiers and kinds unchanged), `src/browser/view/tutorial-layer.tsx` (type, `case`, two comparisons now use `WINDOW_KIND`), `src/browser/view/tutorial-tracker.ts` (one comparison). No bare `window` literal is left in the view files; behaviour unchanged. Checked in the test that no other word of the fix is a colour: the invariant passes.
Commands: `npm test -- tests/invariants/test_browser_view_token_values.py` exit 0 (was failing); `tutorial-layer` 0 (12), `tutorial-tracker` 0 (16), `tutorial-paths` 0 (10), `tutorial-moments` 0 (9), `tutorial-first-run` 0 (8), `state-store` 0 (12), `screen-focus` 0 (2), `account-screen` 0 (135), `tests/quality/test_function_and_file_size.py` 0; eslint 0, prettier clean. `foundation_check.py`: the same two `D-517` errors only.
(The earlier statement "fails on the base" is right; it is now fixed.)

### (2) Skills
Changed because the orchestrator sent me back to it: `.claude/skills/loop2-play/SKILL.md` and its identical copy `.agents/skills/loop2-play/SKILL.md` (both listed by `git ls-files`, compared with `diff`: same after the edit), step 3 of "The way into a map run": the first map run of a game starts paused under the window „Jak myśli <name>”, the line reads „Minuta 0 (pauza)” until „Wznów”, „Pomiń samouczek” leaves it paused, so click „Wznów” after it; a later map run and „Restart” start running. Search of the other skill files (`.claude/skills/*/SKILL.md`, `.agents/skills`, "Wejdź", "map run", "paused", "Minuta", "goes on"): one more statement untrue for a new game, `loop2-scene-art/SKILL.md` line 117 ("Take it with a map run going and not paused"), in both copies: a parenthesis now says the first map run starts paused and how to get past it. The other hits (step 5 at line 447 of loop2-play, which only says the screen of the map run stands; the balance skill, which uses the simulation) stay true.
Commands: `npm test -- tests/agent_workflow/test_loop2_play_skill.py` exit 0 (8), `test_loop2_scene_art_skill.py` exit 0 (7).
