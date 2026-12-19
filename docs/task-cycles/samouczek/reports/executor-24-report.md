Slice 24 - the steps of the first visit of Postać: status `done with concerns` (one defect of an earlier slice found in the walk, outside this slice's files; the walk left a few cases unchecked, named below).

## Status and commits

- Status: `done with concerns`.
- Commit: `93ccadf1` on `task/samouczek`, base `f61c592c`.
- Files changed (added/removed lines):
  - `src/browser/view/character-screen.tsx` +50 −4
  - `src/browser/view/character-entry.ts` +4 −1
  - `tests/view/tutorial-character.test.mjs` +245 −0 (new)

## What I made

- `character-screen.tsx`: the header card (`section.card.character-header`), the content of the tab „Wyposażenie” (`section.character-tab` of the gear, which carries `hidden` while the other tab is picked) and „Wybierz mapę →” (the link of the card) carry `data-tutorial` with the names `characterHeaderCard`, `characterEquipment` and `characterPickMap`. The attribute name is read from `TUTORIAL_MARKS.element` of `tutorial-layer.tsx`, not repeated as a literal.
- The screen takes an optional `hints` option (`Pick<TutorialTracker, "standing" | "subscribe">`), reads the standing hint with `useSyncExternalStore`, and, while the standing step is the one whose element is `characterEquipment` and the tab is not „Wyposażenie”, picks that tab (`setChosen("gear")` while drawing, the React way of a state that follows an outside value). Nothing returns the tab afterwards, so it stays as the step picked it (D-522, row 16 of the settlements).
- `character-entry.ts`: passes `store.hints` to the screen. The `store` type of the entry now also accepts `Partial<Pick<StateStore, "hints">>`.
- Choice: `hints` is optional in both the screen's options and the entry's store type. Rejected: required. Reason: seven other test files (`character-screen.test.mjs`, `character-gear*.test.mjs`, `wearable-words.test.mjs`, `tutorial-paths.test.mjs`, `character-gear-pick.test.mjs` and others) build the screen or the entry with a store that has no tracker, and they are not in this slice's *Change*. Cost if wrong: a production screen built without `hints` would silently never pick the tab; the only production caller, `game-view.ts` through the entry, always has `store.hints`.
- Choice: the pick is made while drawing and not in an effect or in the tracker's listener, because the guideline "Efekty" keeps effects for syncing with a layout outside React, and because it gives no draw in which the step stands over a hidden tab.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/tutorial-character.test.mjs` (4 cases) | 0 |
| `npm test -- tests/view/character-screen.test.mjs` (47 cases) | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 (`character-screen.tsx` now 379 lines; the test passes) |
| `npx eslint` on the three files | 0 |
| `npx prettier --check` on the three files | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1, with exactly the two expected lines `guidelines/styleguide-browser-view.md:1498` and `:1524` (`D-517` withdrawn) and nothing else |

The full gate was not run (handoff).

Test written first / seen failing: the cases were written together with the code (the screen and its marks are wiring around a rule, not a calculation I could name a first failing test for in one sentence); I saw the rule fail by breaking it. With the line `setChosen("gear")` replaced by `undefined`, `npm test -- tests/view/tutorial-character.test.mjs` failed the case "the step „Wyposażenie” picks its tab when „Umiejętności” is picked, and the tab stays picked after the steps" with `expected "Wyposażenie", got null` (nonzero exit, the three other cases passed); the code was restored and the same command then passes (exit 0). The failing run on the base: the new file did not exist on the base, and the marks and the pick were not on the base, so every case that reaches them would fail there; I did not run the file on the base.

Tests (`tests/view/tutorial-character.test.mjs`), real store, real tracker, real entry of Postać, real layer, on jsdom:

1. the three marks stand on the card, the gear content (it holds „Ręka główna”) and the link „Wybierz mapę →”, which stands in the card. Catches: a mark on a wrong element or missing.
2. a character in an earning loop has no mark on „Wybierz mapę →” (the link is not drawn), no step stands, and once the character is stopped and the screen drawn the mark stands. Catches: a mark kept where there is no link.
3. with „Umiejętności” picked while the character was away and the character back at the camp: step 1 leaves the tab as it was; at step 2 „Wyposażenie” the tab „Wyposażenie” is picked and its content is shown; step 3; „Rozumiem” counts `characterSteps` as shown, the frame goes and the tab stays „Wyposażenie”; the player's later pick of „Umiejętności” stands. Catches: the step over a hidden tab, a tab brought back, a pick that the screen forces after the steps.
4. at step 1, „Umiejętności” picked by the player stays, and so after „Pomiń”. Catches: a pick made at every step and not at that one.

Decision lines in the tests (each quotes a sentence from its beginning, word for word): D-482, D-520, D-522. The foundation check lists nothing else but the two expected lines.

Mutation in the head: the wrong element id of a step (`characterEquipment`) leaves the tab unpicked, test 3 catches it; an unconditional pick breaks test 4; a missing `hints` passes the screen alone, test 3 catches it through the real entry; the pick without the `chosen !== "gear"` guard would loop, React refuses at once.

## Own-work check

The requirement most likely not met: the step „Wyposażenie” standing over the tab the player picked before, on a real page, with the layer drawing it. The check is test 3, which goes through the real entry, tracker and layer (the character away, the tab picked, the character back). It showed the tab picked and the step drawn at its element. I could not walk this case in the running game: a new game has no known tree, so the tab „Umiejętności” does not stand (see the walk).

## The walk (walkthrough.md, ui_check.md)

The change alters what the screen Postać shows (the steps stand over it for the first time). I walked the running product.

Where: Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` at `https://127.0.0.1:54675` (stopped, started from this worktree). Computer layout: page area 1280 × 720, no touch, account 1. Phone layout: page area 360 × 740, touch (`.playwright/cli.phone.config.json`), taps, account 2 (a fresh game), both made through the login card with addresses at `example.test`.

Compared with the mockup `postac.html` (private notes: `the mockups folder in the author's private notes: postac.html`, CSS lines 139-145 and the `STEPS` and `render` code from line 338; `samouczek.html` lines 167-172).

### Plan of cases and verdicts

| Case | By what | Verdict |
|---|---|---|
| The three steps stand in order „Samouczek · 1 z 3” … „3 z 3” at the header card, the gear content and „Wybierz mapę →”, with „Pomiń” and „Dalej”, the last with „Rozumiem” | browser, 1280 × 720 and 360 × 740 touch, reading the page | pass. Texts as the data hold them. |
| Frame never over its element: its rectangle against the element's, each step, each layout | `getBoundingClientRect` in the page | pass at 1280 × 720 (step 1 under the card at 250–428 against 100–238; step 2 above the gear at 113–314 against 326–606, since below there was no room; step 3 under the button) and at 360 × 740 (410–596 under the card at 172–398; 153–384 above the gear at 396–740; 395–581 under the button at 331–383). |
| Frame never over the menu bar or the row of warnings | rectangles; a save refused by a route abort made the row of warnings stand | pass: at 360 × 740 with the row standing (116–158) the frame (460–646) lies under both. At 1280 × 720 the frame at 113 and 250 is under the bar (0–56). |
| Phone: frame sticks to the bottom when the element is out below it | browser | not seen at 360 × 740: at no step was the element out below the window with no room above. At 360 × 480 the class `stuck` came up at step 2 with the page scrolled to the top (frame 241–472, gear 474–818), as the layer's code gives. |
| „Dalej”/„Pomiń” reachable at 360 px with touch (slice 17's note: an element taller than the window may leave the frame out of sight) | browser, touch | pass at 360 × 740 at every step and every scroll position tried (all buttons in the window, 48 px high). At 360 × 480 (a window lower than the phone layout is made for) step 2's frame first lies below the window, at 492–723 against the window's 480, reachable by scrolling; and see the defect below. |
| Menu bar dimmed and out of reach, the row of warnings light | screenshots and a real mouse and touch | pass: the menu bar is dimmed in every screenshot, the row of warnings is amber and bright over the dimming (`ph-warn`); a mouse click on „Konto” opens no menu, a click on „Wybierz mapę →” and on the pick „Siedziba” of the bar change no address at 1280 × 720. |
| Escape does nothing | browser, keyboard, 1280 × 720 | pass (frame stays). Not repeated on the phone (a hardware keyboard is not the phone's way). |
| Scrolling kept; the frame moves with its element | wheel, End/Home/PageDown, a touch drag (CDP `touchStart`/`touchMove`/`touchEnd`) at 360 × 740 | pass: the page scrolled 0 to 78 by wheel, keys and touch drag, the gap between frame and element stayed 12 px in each. (`Input.synthesizeScrollGesture` does not scroll this page even with no step, so the tool, not the product; the drag with dispatched touch events does.) Scrolling of the strip of a region is the slice of Mapy. |
| Space and Enter on the step's button press the button | keyboard | pass: Space on „Rozumiem” closed the steps without scrolling; Enter on „Pomiń” closed them. |
| The focus on the step, and back off it | `document.activeElement` | pass: at each step the focus is on `section.tutorial-step`; after „Rozumiem” and after Space it is on „Wybierz mapę →”; after „Pomiń” it is on the screen's container (`div.character-screen-host`), never on the page. |
| No scrolling to the side at 360 px with a step standing | the measurement of the skill | pass: `scrollsToTheSide` false at each step; `outsideTheWindow` holds only the picture (`img`) of the character's sheet; `contentWiderThanItsBox` the known 4 px of the bar of tabs and its parents (`div.tab-bar` 348 > 344), the figure and its sheet; `controlsSmallerThan48` empty, with the step standing. The same lists stand with no step. |
| Steps count as shown together, do not come back after a reload; come back after „Pokaż podpowiedzi od nowa” at the next visit | browser | pass: after „Rozumiem” and a reload no frame; after the menu item and a visit of Siedziba and back the steps return from „1 z 3”. |
| The step „Wyposażenie” picks its tab when „Umiejętności” is picked | browser | **unchecked**: a new game holds no known tree, so the tab does not stand, and I could not make one known in the running game inside this slice. Checked by test 3 on jsdom only. |
| Side observation | - | see below. |

### What I did not check

- The step „Wyposażenie” over a real picked „Umiejętności” (above).
- The sticking to the bottom at 360 × 740 (the situation did not come up).
- The window of the first skills and the steps standing with it (later slices; the screen does not report `skillsEntry`).
- The look of the dimming against the mockup beyond the screenshots (no measurement of the colours).
- Firefox and Edge (D-396 leaves them to a human).
- Steps of Siedziba and Mapy (other slices); Siedziba's steps stand in the tracker with no mark yet, so on Siedziba the layer draws nothing for them.

### Difference from the mockup `postac.html` (for the cycle to judge against the task's "Zmiana wobec makiety" column)

1. Width of the frame: 380 px (`styles.css` `.tutorial-step`) against 340 px (`postac.html` `.pop`).
2. Dimming: `--tutorial-step-dim` 0.7 (from `samouczek.html` line 167) against 0.66 in `postac.html` line 140. The two mockups differ; the token follows `samouczek.html`.
3. Placement: the mockup always puts the frame 12 px under the element, left edge at the element's left (clamped to the window) and scrolls the page so the element sits at the centre. The game puts the frame under the element, or above it where there is no room, 12 px away (same 12), clamped inside the window (the frame at step 3 stands at 892-1272 against the button at 1078-1243); it scrolls to the element on the phone, but on the computer layout the page does not scroll here.
4. Text of step 3: mockup „Tam ustawisz program, według którego Ala będzie działać sama.”; the data: „Tam wybierzesz program, według którego postać będzie działać sama.” (the task's table; the name is nowhere in that text).
5. The mockup's frame has a shadow (`0 8px 24px`), the game's has it too (`--tutorial-step-shadow`), no difference.
6. The „Pomiń” in the mockup is a ghost button; in the game the side action of D-275, underlined `text-secondary`.
7. The mockup lights up the element by raising it above the dimming with a box-shadow; the game cuts a hole of the dimming over the element. The look is the same in the screenshots, which I compared by eye only.
8. The frame in the game covers other parts of the screen under it (at step 1 the tab bar and the top of the figure at 1280 × 720), as the mockup's frame does.

### Screenshots (public repo `github.com/mariusznazar/screenshots`, branch `loop2/samouczek`, commit `27c18f64a5deffdf05c00b0734567b7ca81116ba`, directory `loop2/samouczek/`; I looked at each before the push; they show only the made-up accounts' game, no address or password)

- 1280 × 720, step 1: ![computer, step 1](https://github.com/mariusznazar/screenshots/blob/27c18f64a5deffdf05c00b0734567b7ca81116ba/loop2/samouczek/slice24-desk-1.png?raw=true)
- 1280 × 720, step 2: ![computer, step 2](https://github.com/mariusznazar/screenshots/blob/27c18f64a5deffdf05c00b0734567b7ca81116ba/loop2/samouczek/slice24-desk-2.png?raw=true)
- 1280 × 720, step 3: ![computer, step 3](https://github.com/mariusznazar/screenshots/blob/27c18f64a5deffdf05c00b0734567b7ca81116ba/loop2/samouczek/slice24-desk-3.png?raw=true)
- 360 × 740 touch, step 1: ![phone, step 1](https://github.com/mariusznazar/screenshots/blob/27c18f64a5deffdf05c00b0734567b7ca81116ba/loop2/samouczek/slice24-ph-1.png?raw=true)
- 360 × 740 touch, step 2: ![phone, step 2](https://github.com/mariusznazar/screenshots/blob/27c18f64a5deffdf05c00b0734567b7ca81116ba/loop2/samouczek/slice24-ph-2.png?raw=true)
- 360 × 740 touch, step 3: ![phone, step 3](https://github.com/mariusznazar/screenshots/blob/27c18f64a5deffdf05c00b0734567b7ca81116ba/loop2/samouczek/slice24-ph-3.png?raw=true)
- 360 × 740 touch, step 1 with the row of warnings standing over the dimming: ![phone, warning row](https://github.com/mariusznazar/screenshots/blob/27c18f64a5deffdf05c00b0734567b7ca81116ba/loop2/samouczek/slice24-ph-warn.png?raw=true)

The console and the console files of the check are saved in `.runs/checks/slice24-console.txt` (in the worktree; git ignores it; it holds no commit or request). Playwright's console files, the clone of the screenshots repository and my working copies were removed; the local start was stopped (`npm run local:stop`: one start stopped).

### What fell wrong and what I corrected

Nothing of this slice's own. The defects below are in code of earlier slices and outside this slice's *Change*, so I corrected none.

### Defects and side observations outside this slice (for the request's findings outside the task's scope or for the cycle)

1. **Step 2 crashes the layer at 360 × 480** (a page area 360 wide, 480 high, set with `resize 360 480`, touch). Steps: step 2 „Wyposażenie” standing, scroll the page to its end (`scrollTo(0, 9999)` after `scrollTo(0, 300)`). The step goes, the focus falls to the screen container and the console holds `uncaught kind=Error code=none place=view/last-resort.installLastResort`. I caught the text through a listener of `error` in the page: `Minified React error #185` (a maximum depth of updates exceeded, ie. a loop of setState). Evidence: it happens at 360 × 480 and not at 360 × 740, where the same scrolls were run at every step (no error). Probable cause (a guess, not verified): the frame stands below the element and, being `position: absolute`, lengthens the page (the scroll range changed from 338 to 581 and 367 between reads), and the position of the frame, which depends on the room below and above, feeds back into the scroll range. It lies in `src/browser/view/controls/react-tutorial-step.tsx` (placement) or `tutorial-layer.tsx`, not in the files of this slice. D-396 leaves a window lower than the phone layout's 740 px open, so it may be outside the task's reach, but the effect is a lost step.
2. **After a refused save the steps did not come back.** Steps: a route abort of `PUT /api/saved-game` in the page, „Pomiń” on the steps (the row of warnings „Nie udało się zapisać postępu” stands), „Pokaż podpowiedzi od nowa”, a visit of Siedziba and back to Postać (twice): no step stood; after a reload the steps stood. After the aborted route was removed the row of warnings kept standing, too. I did not diagnose it; the tracker or the saver may be right (hints that count as shown but cannot be saved), and the walk's route abort is an artificial condition. Named so the cycle can judge it.
3. `uncaught … installLastResort` stood also at 153 s of the session, from defect 1's loop, not from anything else.

## Other places that state what changed

Searched, over the files git lists outside `.the-way`, for `createCharacterScreen({`, `onTakeOff,\s+props` (the boundary of the screen as it is written) and, by the distinctive words, for `data-tutorial` and `characterHeaderCard|characterEquipment|characterPickMap`:

- `guidelines/coding-browser-module.md:283` writes „Granicą jest `createCharacterScreen({ onBuy, onTakeBack, onStop, onPutOn, onTakeOff, props })`” and does not list the new optional `hints`. It is outside my *Change*; named for the orchestrator. The guideline describes the real boundary, so a new optional option is a small drift, not a false statement of a count.
- `character-screen.tsx` header comment: I changed it (it now says the screen marks the three elements and takes `hints`).
- The names `characterHeaderCard`, `characterEquipment`, `characterPickMap` stand in `src/browser/sim/data/hints.ts` (data), `tests/view/tutorial-layer.test.mjs` and my test: nothing else to change.
- Repeated code: I took no code over from another place. The `lit(...)` helper of the screen (the attribute from `TUTORIAL_MARKS`) is a one-line function; no other screen has one yet (the slices of Siedziba and Mapy will need it): a later slice may move it to a shared place. Not merged now, since no second screen exists.

## Reach beyond the handoff

- `.the-way/task-cycle/change/walkthrough.md`, `ui_check.md`: named by the method, read whole.
- `src/browser/view/tutorial-layer.tsx` (head to the layer's code), `tutorial-tracker.ts` (whole), `controls/tutorial-reach.ts` (first 140 lines), `styles.css` lines 2069-2110, `tokens.css` lines 329-350: read to learn how the layer takes a step, how the reach works and what the mockup compares to. The decisions D-482, D-520, D-522 and D-525 whole (D-522 and D-520 are in my cited decisions; the handoff names D-522 with the notes). `.runs/task-cycles/samouczek/task-frozen.md` lines 34-44, 115-117 as the handoff gives.
- `.claude/skills/loop2-play/SKILL.md` lines 280-345 ("Read the console", "Save the console and the chronicle"), which the handoff's range (1-279, 487-539, 597-613) leaves out, since the skill says to save the console before closing the browser.
- The mockup `postac.html` and `samouczek.html` lines named above (private notes, as the handoff says).

## Unread material

- `.runs/task-cycles/samouczek/task-frozen.md` lines 34-40 and 44 and 115-117: read whole (the lines are very long and I cut the printout at 3500 characters per line; line 34's bullets were read, a tail of the long bullets after the part on focus may be cut).
- `guidelines/styleguide-browser-view.md`, `testing.md`, `coding.md`, `coding-browser-module.md`, `src/browser/AGENTS.md`: read whole.
- "Foundation entries, rows 15, 25, 39, 43, 44, 45" of the plan: the handoff gives no table of the plan's foundation entries by those row numbers and no text for them. I read the decisions that the notes name and that this slice touches (D-482, D-520, D-522, D-525, D-529's text through the reach comment of the code and the quoted sentences of the task) and, in the styleguide, the sections that those rows' names suggest. I did not read D-518, D-519, D-521, D-523 (D-523 I read), D-524, D-526 to D-530 whole, nor D-501, D-447 and D-446 whole: my printout of them in the one command was cut with the 50 KB of the task file. Named so the cycle sees the gap.
- `src/browser/view/controls/react-tutorial-step.tsx` and the rest of `tutorial-reach.ts`: not read whole (placement code); the diagnosis of defect 1 is a guess for that reason.

## Searches not found or unclear

- Rows 15, 25, 39, 43, 44, 45 "Foundation entries" of the plan: unclear what they name (see above).
- The handoff's „Postać ... after the steps the tab stays as the step picked it (Foundation entries, row 39)”: I took row 39 as D-522 and the settlement row 16.
- The „stuck to the bottom on the phone” case: not reproduced at 360 × 740 (the situation did not come up); seen only at a height of 480.

## Working copies

None remain: my directory `.runs/executor-24/` (the scripts of the walk, the good copy of the screen made for the break-and-restore, the local start's log, the screenshots, the clone of the screenshots repository) and `.playwright-cli/` were removed in the worktree; the local start was stopped. `.runs/checks/slice24-console.txt` stays on purpose (the skill keeps it until the end of the cycle). The accounts of the check live in the database of the stopped start.
