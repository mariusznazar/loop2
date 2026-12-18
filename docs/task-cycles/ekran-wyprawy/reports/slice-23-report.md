done with concerns

# Slice 23 report — the look of the header and the thickness of its bars and of the bars of the end-of-run window

Base: `2582e12505d2bc4a72824ee92e2751ff1e6f1477`. Branch `task/ekran-wyprawy`, no push of the branch. `.the-way` at `389d57f1` (not re-verified by me; the foundation check ran green).

## Commits

- `a8320d99` feat: the header look, the bars, the phone header (run-screen.css, run-header-look.test.mjs, end-window.test.mjs)
- `d342f7fb` fix: the container of „⋯” stands over the layers of the hints of the tutorial (run-screen.css, run-header-look.test.mjs) — found by the walk

## Files changed (added / removed lines, base to HEAD)

- `src/browser/run-screen.css` +73 −6
- `tests/view/run-header-look.test.mjs` +366 −0 (new)
- `tests/view/end-window.test.mjs` +50 −0 (outside the *Change* list, named by the *Goal*; see Concerns 1)

## What was made

- Clock: `background-color: var(--highlight)`, `border-radius: var(--radius-clock)`, `padding: var(--space-xs) var(--clock-padding-inline)`, no frame, text stays `text`; one rule for both layouts.
- Bar of the solving condition: `height: calc(var(--bar-width) * 1.5)`, `border-radius: calc(var(--bar-width) * 0.75)`, `overflow: hidden` so the fill is clipped to the rounded ends. The bar of the longest streak in the end-of-run window has the same class, so it has the same 3 px (measured 3 px, radius 1.5 px in the window).
- „Na co poszedł czas”: `height: calc(var(--bar-width) * 4)` in place of `--space-s`; track `highlight` and pieces `text` unchanged (measured 8 px).
- Phone header (new `@media (width < 1280px)` block after the rules it changes, comment names D-515/D-396): `column-gap: var(--space-xs)`, `row-gap: var(--space-s)`; clock `margin-left: auto`; `.run-header-solving` `flex: 1 1 100%` no wrap, each requirement `flex: 1 1 0` in a column (words over the bar, as the mock-up draws, lines 153–162), bar `width: auto`; `„⋯”` container `margin-left: auto`, `z-index: 3`.
  The selectors of the requirement and of its bar in the phone block are scoped to `.run-header-solving`, so the end-of-run window's streak bar (also class `run-header-requirement`) is untouched.
- 48 × 48 of „Pauza”, the five pace buttons and „⋯” come from the shared `.button` phone block in `styles.css` (no change there); measured 48 × 48 each.

## Choices

- Words over the bar (column) in the phone header, several requirements side by side, per mock-up lines 153–162. Rejected: words beside a fixed 8em bar as in the computer layout — would not give "bar across the whole width". Cost if wrong: one rule block.
- `z-index: 3` on the `„⋯”` container, in my slice's file (run-screen.css), not on `.more-menu-block` in `styles.css` (not in my *Change*). Cost if wrong: the layering lives in the screen's sheet rather than the shared control.
- The test helpers `rulesUnder`/`declared` are written again in the new test file, as in the other look tests (see "Other places").

## Checks (command → exit code)

Written first, failing for the expected reason (assertion failures on the base CSS), then passing:

- `npm test -- tests/view/run-header-look.test.mjs` — first run (CSS not yet changed, 10 cases): exit 1, 6 failed on assertions (clock plate `null`, bar `var(--bar-width)`/no radius, phone header values null, `margin-left` null); after the CSS: exit 0, 10 pass; after the walk fix: exit 0, 11 pass. With the line `z-index: 3;` deleted for a moment: exit 1, 1 fail (restored).
- `npm test -- tests/view/end-window.test.mjs` — with the base `run-screen.css` put back for a moment: exit 1, 1 fail (the new bars case); at HEAD: exit 0, 17 pass.
- `npm test -- tests/view/run-header.test.mjs` — exit 0, 26 pass.
- `npm test -- tests/invariants/test_browser_view_token_values.py` — exit 0 (4 tests OK).
- `npx eslint tests/view/run-header-look.test.mjs tests/view/end-window.test.mjs` — exit 0.
- `npx prettier --check src/browser/run-screen.css tests/view/run-header-look.test.mjs tests/view/end-window.test.mjs` — exit 0.
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors" (run after `git add` of the new file).
- Also run, all exit 0: `tests/view/run-controls-look`, `run-header-phone`, `run-screen-phone-look`, `run-screen`, `held-items-bar`, `world-look`, `end-question`.
- Not run: the full gate (`npm test` with no file), as the handoff gives.
- Failing tests with their result on the base: none failed at the end; nothing to measure on the base.

## Own-work check (WAY-164)

Requirement most likely unmet: Goal "„Pauza”, the switch of the pace and „⋯” in one line at a page area 360 px wide, 48 + 5 × 48 + 48 + 2 × 4 = 344 px". jsdom lays nothing out, so the test holds only the rules and the arithmetic from the tokens; the check that decides is in the browser. Walk result at 360 × 740 with touch: „Pauza” 8..56, buttons 60..300 (48 × 48 each, gaps 4), „⋯” 304..352, all at y 233.8, header 344 px wide; the row fits exactly; no side scroll. After the end: „Koniec przejścia” 141 × 48 and „⋯” at the right edge. At 1100 px: same rows.
Second requirement checked the same way: the bars (3 px, radius 1.5 px, fill clipped; time bar 8 px; the window's streak bar 3 px).

## The walk

The change alters what a user sees, so the walk was made. Where: Chromium through Playwright CLI (Playwright MCP unavailable), `npm run local` over HTTPS `127.0.0.1`, computer layout 1280 × 720 without touch, phone layout 360 × 740 with touch and `tap`, and 1100 px once; the made-up account at `example.test`. The mock-up `przejscie.html` (layout R-A) was opened through a local HTTP server on the notes folder (read only; stopped) because the browser blocks `file:`.

Plan of cases and verdicts:

| Case | By what | Verdict |
|---|---|---|
| Header, running (1×), computer | browser 1280, measured rects/styles | clock on plate (bg `rgb(41,34,28)` = `highlight`, radius 6 px, padding 4/10), bar 3 px radius 1.5 px, buttons 36 px pace; right |
| Header, paused („▶︎ Wznów”), computer | browser, screenshot | right |
| Header, bar of a discovery standing (first chill, minute 84) | browser, composed state | header as above; right |
| Question „Zapisać, odrzucić, wrócić?” | browser, composed state with changed copy, both layouts (phone through „⋯” → „Zakończ”) | question stands in the program, header intact; right |
| Death, window open, then closed, computer | browser, run to death at 16× | window: streak bar 3 px, time bar 8 px, pieces `text` on `highlight`; header after closing: „Koniec przejścia”, „Restart”, „Zakończ”; right |
| Completion with the window closed | not checked (see below) | unchecked |
| Header at 360 px: three lines, bar across, one row of three | browser, touch, measured | right (numbers above) |
| Header at 360 px paused, running, after death, with the question, with the band | browser, touch | right |
| Menu „⋯” under „⋯” | browser, touch | FELL WRONG at first: the open menu was drawn under the hint of the tutorial („Passa liczy minuty…”) because both stood at z-index 1 and the hint is later in the DOM. Corrected in `d342f7fb`, case "the container of „⋯” stands over the layers of the hints"; re-measured: `elementFromPoint` at the menu returns its button, menu over the hint |
| Two requirements side by side in the phone header | page DOM, one requirement cloned into the header (no game map in a composed state loads: `forestDeep` with counts was refused by the load) | each 168 px wide, bars 168 × 3 side by side; a measurement of the stylesheet on a cloned node, not a game state |
| Measurement of the phone layout (`scrollsToTheSide`, `contentWiderThanItsBox`, `outsideTheWindow`, `controlsSmallerThan48`) | browser | `scrollsToTheSide` false; lists hold only entries outside this slice's change (scene picture/badge crop, tab bar 346 > 342, `main.app-main` 347 > 344, the collapser „Zwiń grupę” 40 × 40, all as the skill says or earlier slices'); nothing from the header |
| Console errors | `playwright-cli console error` | 0 |
| Side observation | — | after login the app opens directly on the run screen when a run stands; the link „Wróć do przejścia” is not there then |

What I did not check: a completion (a composed document with the completion fields was refused on load as `shape`, and a run does not complete in a walk of this length: 480 minutes of streak), so the title in `positive` and the window with the header closed after a solving stand unchecked; Firefox, Edge and Chrome on Android (the skill gives only Chromium); the header with a long unbroken character name; „▶︎” drawn as text and not as emoji on a real phone (the task says the cycle checks it on Android; in desktop Chromium emulation it drew as text); real hover/focus rings.

Requirements left to a later slice: the styleguide sentences about these bars (rows 5 and 15 of *Settlements to record* are written by Slice 27), per the plan.

### Whole screen set beside the mock-up przejscie.html, layout R-A, by state; each difference with the passage that gives it

I looked at the mock-up in the computer view and the phone view (screenshots of the mock-up are in my working copies only, not published: the mock-up is in the author's private notes). I compared the header and read the rest of the screen only for what this slice touches.

Header, computer layout — differences:
1. Bar 3 px against the mock-up's 6 px, rounded: To do 1 (D-513's „twice as thick as the bar of the header”), Settlements row 15.
2. Clock text „Minuta 40 (pauza)” against „min 212”: not named in the passages I was given for this slice (the text comes from the existing clock text, D-132/D-311); I name it as a difference I could not trace to a passage.
3. The words of the requirement stand beside the bar (bar 8em = 120 px) against the mock-up's words over a bar of 156 px with a minimum width 320 px: not named in the passages I was given. In the phone layout the words stand over the bar as in the mock-up. Concern 2.
4. „❚❚ Pauza” / „▶︎ Wznów”: the mock-up shows „❚❚ Pauza” (line 194); the game shows the same signs; no difference. „Restart” plain and „Zakończ” in `danger`: as the mock-up.
5. Clock on a plate without frame, same radius and padding: as the mock-up (line 55); the colour is `highlight` (task: Q8) where the mock-up uses its `panel2`: To do 1.

Header, phone layout (360 px) — differences:
1. Gap `--space-xs` (4 px) in the row of „Pauza”, the switch and „⋯” against the mock-up's 8 px; buttons 48 × 48 against the mock-up's 44 px high with width from the text: To do 3 (D-396, 48 × 48; 344 px against 352 px).
2. „Pauza” drawn by its sign alone, 48 × 48, named for a screen reader: as the mock-up (line 159 `min-width:48px`), no difference; the menu „⋯” opens with „Restart” and „Zakończ” (and the warning of a cut plan when there is one): D-515.
3. Bar 3 px against 6 px: as in the computer layout.
4. The clock text, as in the computer layout (point 2 there).

States: running, paused, with the band of a discovery, with the question, after death with the window open and closed — the header differs from the mock-up only as above; I did not set the lower parts of the screen (scene, body row, program, tabs) against the mock-up in this slice beyond what the screenshots show; those parts are other slices'.

Screenshots shown to the human (public, made-up account only, `example.test`, pushed with `gh` as the skill gives): branch `loop2/ekran-wyprawy` of `mariusznazar/screenshots`, commit `10c4c31f8c885f4c4e6cd660d4beb6f09509cc09`, directory `loop2/ekran-wyprawy/`, files `slice23-*.png`. Embed as `![…](https://github.com/mariusznazar/screenshots/blob/10c4c31f8c885f4c4e6cd660d4beb6f09509cc09/loop2/ekran-wyprawy/<file>.png?raw=true)`:
- `slice23-desk-paused.png` (computer, paused, hints standing)
- `slice23-desk-band.png` (computer, band of a discovery)
- `slice23-desk-question.png` (computer, the question)
- `slice23-desk-end-window.png` (computer, end-of-run window after death)
- `slice23-desk-dead.png` (computer, header after death with the window closed)
- `slice23-phone-paused.png`, `slice23-phone-band.png`, `slice23-phone-question.png`, `slice23-phone-dead.png`, `slice23-phone-end-window.png`
- `slice23-phone-menu2.png` (phone, the open menu „⋯” over the hint, after the fix)
- `slice23-phone-two-bars.png` (phone, two requirements side by side: a cloned node, not a game state)
The mock-up's screenshots are not published (private notes).

## Concerns and questions

1. The *Change* list names only `run-screen.css` and `tests/view/run-header-look.test.mjs`, while the *Goal* says the end-window test also asserts, through the real stylesheet, the pieces in `text` on a track in `highlight` (the case carrying `decision: D-368`). I followed the Goal and changed `tests/view/end-window.test.mjs` (that case gets the stylesheet assertion; one new case without a `decision:` line holds the three heights/radius). Recommend: the orchestrator adds the file to the slice's *Change* in the record.
2. The words-beside-the-bar layout of a requirement in the computer layout differs from the mock-up (words over a wider bar) and I found no passage of the task in my reading that gives it. Recommend: the orchestrator confirms it is an agreed difference or hands it to the slice that owns the header's layout; I did not change it (my Goal gives only the thickness and the clock for the computer layout).
3. The `„⋯”` menu layering bug was in the shared control's neighbourhood; I fixed it in my own sheet (`z-index: 3` on `.run-header .more-menu`). The same covering would happen to any other menu opened under the hints, if one exists. Recommend: a later look at `.more-menu-block` in `styles.css` (z-index 1) if the control is used outside this header.
4. Completion state unchecked (above).

## Other places that state what changed (WAY-420)

Searched: `run-header-requirement-bar`, `end-window-time-bar`, `run-header-clock`, „Na co poszedł czas”, and by prose any statement of the thickness of the header bar or the height of the time bar, in the files git lists (not `.the-way`).
- Found, outside my *Change*: `guidelines/styleguide-browser-view.md` has no sentence that states the 2 px of the header bar or the 8 px / `--space-s` of the time bar today (the old rules were taken off by the foundation step); the sentences it needs (rows 5 and 15) are Slice 27's. Nothing changed by me.
- `foundations/decisions.md` D-133, D-135, D-368, D-513: state the roles and the relation, no thickness number for the header bar; unchanged by me.
- Comments in `src/browser/run-screen.css` that stated the old thickness (`--bar-width`) and the old time bar rule were updated in the same change.
- Repeat of code: the helpers `rulesUnder` and `declared` in `tests/view/run-header-look.test.mjs` repeat those of `tests/view/world-look.test.mjs` and 14 other test files (`body-row-cells`, `body-row-motion`, `character-gear-pick`, `character-gear`, `character-screen`, `condition-window`, `end-window` (a variant without media), `hints-maps-screen`, `map-page`, `over-screen`, `rule-plaques-look`, `run-screen-phone-look`, `send-card`, `world-goods-look`). Not merged: the merge touches files outside my *Change*; `end-window.test.mjs`'s `declared` takes `sheet` and no media, so it is a variant. Drift: none among the media-aware copies I read (world-look, my file); I did not diff the others. Recommend the orchestrator decides on a shared `tests/view` helper or adds the repeat to the testing guidelines' list of repeats on purpose.

## Reaches beyond the dispatch (section 1)

- `foundations/decisions.md` D-396 (grep + range of the entry): to quote its sentence exactly in a `decision:` line; read the entry's first paragraphs and Verification head, not the whole entry. The handoff did not name D-396.
- The mock-up lines 166–193 and 270–293 of `przejscie.html` (layout switch and the head markup) to run the comparison; the handoff names lines 51–66 and 150–162.

## Unread material

- `guidelines/styleguide-browser-view.md` (1658 lines): read lines 1–1260 and 1600–1658 (roles, rules, the controls, the layout rules, the screen of a map run); NOT read: lines 1259–1600 (rules of the menu bar and the list of programs, headings and cards, Siedziba, Postać, Mapy, Programy and Wiedza). Reason: size against the handoff's token budget; those sections are other screens.
- `guidelines/coding-browser-module.md`: read whole. `guidelines/coding.md`: read whole. `src/browser/AGENTS.md`: read whole. `guidelines/testing.md`: read lines 1–480 (rules and recipes; the end holds only the file list of "Where in code"); the big table of trust boundaries (lines 171–247) was read only in passing, as no boundary is touched.
- `src/browser/run-screen.css`: read lines 242–640 (the ranges the plan gives) and wrote the phone block I added; not the other 1800 lines. `tests/view/end-window.test.mjs` (829 lines): read about 1–200 and 410–560, not whole, though I changed it.
- Decisions D-130, D-133, D-135, D-368, D-513, D-515: read whole by the handoff's ranges. "Foundation entries row 17 and row 31" were the same entries D-515 and D-368.
- `.the-way/task-cycle/change/walkthrough.md`, `ui_check.md` (first 80 lines, whole), `slice.md`, `SKILL.md`: read whole. `.claude/skills/loop2-play/SKILL.md`: read lines 1–290 and 404–625; not read: lines 290–404 (console and save of the console) — I read the console with `playwright-cli console error` only.

## Searches not found or unclear

- `foundation_check.py` printed only "0 errors", so I could not see if it had a warnings section; the exit code was 0.
- The `D-396` sentence for the `decision:` line was found by reading the entry; the line was accepted by the foundation check (exit 0).
- The plan says "the phone layout's header in three lines" and "the menu „⋯” under „⋯”"; nothing in the passages says where the open menu must layer against the hints; I chose z-index 3 (Concern 3).
- No test asserts, as far as I read, the thickness of the header bar on the base (checked by running `run-header.test.mjs`, green before and after).

## Working copies (WAY: remove before returning)

- `.runs/slice-23/` (compose scripts, states JSON, a copy of the stylesheet): stood in the worktree, removed.
- `.playwright-cli/` (screenshots, measure scripts), `.runs/screenshots/` (clone of the screenshots repository), `.runs/slice-23-*.log` (logs), `.playwright-mcp`: stood in the worktree root and `.runs/`, removed. A local HTTP server on the mock-up folder (port 58123, read only) and `npm run local` were stopped (`npm run local:stop`: "Local starts stopped: 1"); the browser sessions `default` and `mock` were closed.
- `dist/` was rebuilt by `npm run build` and `npm run local`; it is ignored by git.
- `git status` is clean at HEAD `d342f7fb`.

## Sent back

The orchestrator answered: `tests/view/end-window.test.mjs` is in the *Change* (concern 1); the words-beside-the-bar arrangement in the computer header is no agreed difference (concern 2), so it was made as in the mock-up; the clock text stays.

Done in commit `b774d85e`:
- Case first, seen failing: "in the computer layout each requirement stands as a column of its words over its bar, the requirements side by side" and the phone case's bar width (`npm test -- tests/view/run-header-look.test.mjs`: exit 1, 2 fail). After the CSS: exit 0, 12 pass.
- CSS (`.run-header-solving`, scoped, so the end-of-run window's streak bar is untouched): `flex-wrap: nowrap`, `gap: var(--space-s)` (mock-up 8 px), `min-width: 20em` (mock-up 320 px at the size of the text; a layout dimension, no token), each requirement a column (`flex: 1 1 0`, `gap: var(--space-2xs)`, mock-up 3 px has no token), the bar `width: auto`. The phone block now only sets `flex: 1 1 100%`, `min-width: 0`, `margin-right: 0` for the group; the rest is shared with the computer layout.
- A value that needs a token and has none: the size of the words over the bar, 12 px in the mock-up (`.goalbar .t`). The existing 12 px tokens are named for other things (pill, tile name, now word, scene badge). The words keep the size of the text (about 15 px); a token `--font-size-requirement`, 12 px, source przejscie.html line 57, is for `tokens.css`, which is not in my *Change*. Not added. The mock-up's 3 px gap between words and bar is mapped to `--space-2xs` (2 px), the nearest step.
- Checks, exit 0 each: `run-header-look` (12), `run-header` (26), `end-window` (17), `test_browser_view_token_values.py`, `run-header-phone` (9), `run-screen-phone-look` (8); eslint, prettier on the changed files; `foundation_check.py` "0 errors". The end-window streak bar: its test passes and in the walk of that window earlier it was measured unchanged by this rule (rule scoped to `.run-header-solving`).
- Walk, computer header at 1280 × 720 in Chromium (`npm run local`): solving group 300 × 26 at x 293, words at y 63 over the 300 × 3 px bar at y 86; header height 40, no side scroll. Phone header at 360 px re-measured: row 3 still 8..56, 60..300, 304..352; solving 344 wide; no side scroll. Screenshot: `loop2/ekran-wyprawy/slice23-desk-header-requirements.png` at commit `704287adf032a5b3bada748b6bf2d76f3e091ecb` of `mariusznazar/screenshots`.
- The difference "words beside the bar" in the list of differences from the mock-up (computer, item 3) is gone; the remaining differences there: 3 px bar (To do 1), clock text (data), size of the words (token missing, above).
- Working copies of this round: `.playwright-cli/`, `.runs/screenshots/`, `.runs/slice-23/` removed; the local start stopped; the browser closed. Tree clean at `b774d85e`.

## Sent back, second round: the token of the words

The orchestrator added `src/browser/tokens.css` to the *Change* for one token. Done in commit `ef2c69cd`:
- `--font-size-requirement: 12px` in the block of the map run's screen tokens, after `--clock-padding-inline`, with the `Source:` comment in the wording of its neighbours: makiety_interfejsu/przejscie.html line 57 (`.goalbar .t`, `font-size:12px`).
- `.run-header-solving .run-header-requirement-text { font-size: var(--font-size-requirement) }`; the phone header shares it. The 3 px gap between words and bar stays `--space-2xs` (2 px), the nearest step; nothing else needed. The comment of the group's rules no longer says the token is missing; the earlier "concern" about the words' size is closed.
- Case first: the computer case gained the words' `font-size`; with the rule deleted for a moment: exit 1, 1 fail; with it: exit 0, 12 pass.
- Checks, exit 0: `test_browser_view_token_values.py`, `test_design_token_sources.py`, `test_design_token_contrast.py`, `run-header-look` (12), `run-header` (26), `end-window` (17); eslint; prettier on the three changed files; `foundation_check.py` "0 errors".
- Measure at 1280 × 720 in Chromium (`npm run local`): the words' computed font size is 12px, the header 40 px high.
- Working copies of this round removed; local start stopped; browser closed. No new screenshot pushed (the earlier one at commit `704287ad…` shows the arrangement; the words are now 12 px).
