Status: done with concerns

# Executor 28 — the steps of the page of a map

## Commits
- `75f0c09d` feat: the page of a map marks the section „Cel” and the card „Wyślij na wyprawę” for steps 2 and 3 of Mapy, and keeps „Wejdź jako {imię} →” and the bar of the phone clear of them.

## Files changed
- `src/browser/view/map-page.tsx` (+~20 / -3): `Part` takes an optional `mark`; „Cel” passes `mapGoal` (`TUTORIAL_MARKS.element`). Header comment extended.
- `src/browser/view/send-card.tsx` (+~7 / -2): the card's `<section>` carries `data-tutorial="mapSendCard"`; the `send-card-enter` row (the main button „Wejdź jako {imię} →”) carries `data-tutorial-clear`. Header comment extended.
- `src/browser/view/maps-phone-bar.tsx` (+~4 / -1): the bar's root carries `data-tutorial-clear`. Header comment extended.
- `tests/view/tutorial-map-page.test.mjs` (new, 6 cases).
No style, no change to the tracker or layer: the tracker already holds rows 18/41 (visit that begins on a map page waits, steps count together), proved by the new tests on the real tracker.

## Checks (command, exit code)
- Written first: `npm test -- tests/view/tutorial-map-page.test.mjs` before the code: exit 1; the marks absent (`expected 2, got 0` for zones, `expected "Cel mapy", got null`, button „Pomiń” not found, precondition mark absent). After the code: exit 0, 6 pass.
- `npm test -- tests/view/map-page.test.mjs` exit 0 (13 pass). `tests/view/maps-phone-bar.test.mjs` does not exist (the handoff names it; no such file in the repository) — not run; the bar is covered by `maps-screen`, `send-card`, `map-page` and the new test. Mismatch reported.
- Also, one by one, exit 0: `screen-focus` (2), `account-screen` (135), `maps-screen` (5), `send-card` (62), `tutorial-maps-catalogue` (6), `tutorial-layer` (12).
- `npx eslint` on the four files exit 0; `npx prettier --check` clean.
- `python -B .the-way/elements/common/foundation_check.py`: 2 errors, only the two lines of `guidelines/styleguide-browser-view.md` (1498, 1524) naming D-517 (slice 39). My first quotation of D-329 was not a binding sentence (error at the test line); I replaced it with the sentence „In the phone layout the card stands last … which does what „Wejdź jako {imię} →” does.” and the check no longer lists the test.
- Full gate: not run (by the handoff). No failing test, no base measure needed.

## Own-work check
Requirement most likely unmet: To do item 1, what a step never covers — „Wejdź jako {imię} →” and the bar of the phone. Check: the walk below with the frame's rectangle against the marked zones. Result: on the computer at 1280 × 720 steps 2 and 3 do not overlap either zone. On the phone at 360 × 740 step 3 does not, **step 2 „Cel mapy” does: the frame (8,476)–(352,707) lies over the bar (0,667)–(360,740) by 40 px, so it hides the name and program in the bar and the upper part of „Wejdź →”** (screenshot below). Not corrected, see Concerns.
Mutations in my head: mark on another section fails case 1 (text of the heading asserted); a clear mark on the whole card fails case 2 (the zone must not hold the tiles); missing bar mark fails case 2; steps standing at a visit that begins on the page fail case 5; no count at „Pomiń” fails case 4. Not protected by a test: the frame's real place (jsdom lays nothing out; the walk is the check, D-88).

## Concerns (the reason for the status)
1. **Step 2 covers the phone bar at 360 × 740.** Measured on the running game (Chromium, touch, account `agent28@example.test`, made up): after „Dalej” the page scrolls „Cel” to the middle of the window (rect 275–464); `stepPlace` in `src/browser/view/controls/react-tutorial-step.tsx:103-142` tries under (476–707: lies on the bar 667–740), stuck (501–732: lies on the bar), above (≈32–263: lies on the header), finds none clear, and falls to „under”, over the bar. The marks I added are read (the two zones are in `keepClear`); the placement has no room: window 740 − header − bar leaves less than the frame's 231 px on either side of an element centred in the window. Guess at the remedy, not verified: the control centres the element in the window instead of in the free part between header and bar, so a clear „under” (needs the element 40 px higher) is never reached; or the frame be placed in the free part by scrolling. That is the shared control (`react-tutorial-step.tsx`, not in this slice's *Change*; its tests are `tests/view/tutorial-step.test.mjs`), or the z-order of the bar and the layer in a stylesheet (`guidelines/styleguide-browser-view.md:1641` says the bar lies over the frames of hints; the screenshot shows the frame over the bar — also outside my *Change*). Needs a slice or a decision; I did not guess.
2. The handoff names `tests/view/maps-phone-bar.test.mjs`, which does not exist (small mismatch, adapted).

## Walk (walkthrough.md, ui_check.md)
Alters what a user sees, so walked. Where: Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` at `https://127.0.0.1:54085` (stopped after: 1 stopped), account made through the login card. Computer 1280 × 720 no touch; phone 360 × 740 touch (`.playwright/cli.phone.config.json`, taps). Frame and zone rectangles read with `getBoundingClientRect` in the page.

| Case | By what | Verdict |
|---|---|---|
| Computer: step 1 „Dalej” opens `#/mapy/forestEdge`; step 2 „Samouczek · 2 z 3 · Cel mapy” lights „Cel” (16,298–868,457); frame (16,469–396,670) beside, over „Teren”, covers neither „Cel” nor the card; zone `send-card-enter` (905,535–1243,587) free; bar not shown at 1280 | browser computer, read + screenshot | pass |
| Computer: „Dalej” to step 3 „3 z 3 · Wyślij postać”, the card lit; frame (884,108–1264,286) above the card, over the picture of the map, the main button free | browser computer, read + screenshot | pass |
| Phone: step 1 over the first region; „Dalej” opens the page; step 3 lights the card, frame (8,80–352,266) above it; bar (0,667–360,740) and the card's „Wejdź jako Ala →” free | browser phone, taps, read + screenshot | pass |
| Phone: step 2 „Cel mapy”: frame (8,476–352,707) over the bar (667–740): **overlaps** | browser phone, read + screenshot | **fell wrong**, not corrected (Concerns 1) |
| Reload on the page of a map in the middle of the steps (at step 3 on the computer; at step 2 area on the phone): no step, no frame, the page drawn | browser, `reload` with the console mark | pass |
| After that reload, „← Mapy” (a move within Mapy): no step; Siedziba then Mapy (an entry): step 1 „1 z 3” stands again, the path counted as shown only at its end | browser computer | pass |
| Phone measure: `scrollsToTheSide` false, `controlsSmallerThan48` empty, `outsideTheWindow` empty; `contentWiderThanItsBox` only `main.app-main`, `div.game-view`, `div.maps-screen-host`, 352 > 344, the 8 px of the bar of the page of a map the skill documents | skill measure, phone | pass |
| Side observation | — | none beyond Concerns 1 |

Not checked: Firefox and Edge (D-396); a character that is not at the camp (covered by the test, case 6); a solved map for the page; the second visit after „Pokaż podpowiedzi od nowa” on the page (tracker's own tests).

### Differences from the mockup `mapy.html`
I did not open the mockup file (private notes); the reading is from the task row 4 text (steps „Cel mapy” at the section „Cel”, „Wyślij postać” at the card, as the mockup's lines 342–345 give per the task). Differences I name from what the game draws: the game's frame is the shared control's (beside the element, left under „Cel” on the computer, above the card on the phone), not a popup centred or fixed as in the mockup; the text of the steps is the game's data; the mark on step 2 is the whole card „Cel” (its heading, sentence, bars and condition), on step 3 the whole card „Wyślij na wyprawę”.

### Screenshots (public repo `github.com/mariusznazar/screenshots`, branch `loop2/samouczek`, commit `98b24591496a5f83db23459c1898e7bee4c4940b`; each looked at before the push; only the made-up account, which does not show)
- 1280 × 720 step 2: ![step 2, computer](https://github.com/mariusznazar/screenshots/blob/98b24591496a5f83db23459c1898e7bee4c4940b/loop2/samouczek/slice28-desk-step2.png?raw=true)
- 1280 × 720 step 3: ![step 3, computer](https://github.com/mariusznazar/screenshots/blob/98b24591496a5f83db23459c1898e7bee4c4940b/loop2/samouczek/slice28-desk-step3.png?raw=true)
- 360 × 740 touch step 2 (shows the frame over the bar): ![step 2, phone](https://github.com/mariusznazar/screenshots/blob/98b24591496a5f83db23459c1898e7bee4c4940b/loop2/samouczek/slice28-ph-step2.png?raw=true)
- 360 × 740 touch step 3: ![step 3, phone](https://github.com/mariusznazar/screenshots/blob/98b24591496a5f83db23459c1898e7bee4c4940b/loop2/samouczek/slice28-ph-step3.png?raw=true)
No console saved; the page reads showed no error.

## Choices
- The clear zone on the card is the row `send-card-enter` (the button's row), not the card and not the `ReactButton` (it takes no extra attributes): the row is as wide as the card, the zone is the button's whole row. Rejected: the whole card — no room for the frame. Cost if wrong: one attribute.
- `Part` got a `mark` prop instead of marking „Cel” from `Goal`'s wrapper, since the section element is `Part`'s own. Rejected: an extra wrapper div (a layout change).
- The phone bar's mark is on its root, which has `display: none` at 1280 (a zero rect, which `overlaps` treats as no area), so no media query is needed in code.
- Test 6 and 5 tell the tracker of the moves as the registry does and give the screen the props; the registry itself is not built (as in slice 27).

## Other places that state what changed
Searched (git-listed files outside `.the-way`) for `mapGoal`, `mapSendCard`, `data-tutorial-clear`, `send-card-enter`, `maps-phone-bar` in prose: `hints.ts` and `tests/sim/hints.test.mjs` hold only the element names; `tutorial-layer.tsx` header already speaks of `data-tutorial-clear`; `guidelines/styleguide-browser-view.md:1640-1642` state the bar over the frames of hints (see Concerns 1: the walk disagrees with that sentence for step 2 — a place outside my *Change*, named, not changed). Changed: header comments of the three files. No code was taken over.

## Reaches beyond the handoff
- `src/browser/view/tutorial-layer.tsx` (1-560), `src/browser/view/controls/react-tutorial-step.tsx` (1-330), `src/browser/sim/data/hints.ts` (1-340), `src/browser/view/tutorial-tracker.ts` (200-315), `src/browser/view/maps-screen.tsx` (330-470), `tests/view/tutorial-maps-catalogue.test.mjs`, `tests/view/map-page.test.mjs` (1-120), `executor-27-report.md` and the git diff of `47f83922`: to see how marks, clear zones and the tracker work and how slice 27 tested. D-329 whole (to quote it) from `foundations/decisions.md`. `guidelines/styleguide-browser-view.md:1522-1650`.

## Unread material
- `guidelines/styleguide-browser-view.md`: read 1522-1650 only; not read 1-1521 and 1651-end. The change adds attributes and no style.
- `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`: not read (I wrote one test in the pattern of the existing `tutorial-maps-catalogue.test.mjs`, and no new function).
- `.runs/task-cycles/samouczek/task-frozen.md`: read lines 39 and 45 as the handoff names them; line 45 (row 4) read; not other lines.
- `.claude/skills/loop2-play/SKILL.md`: read 1-280 and 487-538; not 281-486 and 539-end.
- D-482, D-520, D-521, D-523 and the other decisions of the notes: not read whole; D-329 read whole. The decisions I quote in tests (D-482, D-520, D-521) are quoted from the sentences already carried by slice 27's tests, and the foundation check accepts them.
- The mockup `mapy.html`: not opened (private notes).

## Searches not found or unclear
- `tests/view/maps-phone-bar.test.mjs` named by the handoff does not exist.

## Working copies
`.runs/screenshots` (clone), `.playwright-cli/`, `.runs/executor-28-*` (logs, probe script) stood in the worktree; all removed. The local start stopped (`npm run local:stop`: 1 stopped), the browser closed. `.runs/executor-28/` was never made.
