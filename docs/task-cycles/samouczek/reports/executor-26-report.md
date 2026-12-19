Slice 26 - the window of the first skills on Postać: status `done with concerns` (the concerns: the shared window's new `note` has no sample on the kitchen-sink page; the guidelines were read in part, see Unread material).

## Commits and files

- `66d41796` feat: the screen Postać marks the area of its tabs for the window, tells the tracker an entry with the tab goes on, picks the tab at „Pokaż umiejętności”; the layer draws the window with the picture and the note.
- `019ae59c` test: the case of the map run left for Postać holds the window as shown (`tests/view/account-screen.test.mjs`).
- `0a926360` fix: the picture of the window keeps no space of the camp band under it (`src/browser/tutorial.css`).
- Files: `src/browser/view/character-screen.tsx` (+~50 -10), `tests/view/tutorial-skills-window.test.mjs` (new, 8 cases).
- Outside the slice's *Change* (named): `src/browser/view/tutorial-layer.tsx` (the note, the picture, the event of the button, as the orchestrator allowed), `src/browser/view/controls/react-tutorial-window.tsx` (a new `note` prop), `src/browser/styles.css` (rule `.tutorial-window-note`, label size and `text-label`), `src/browser/tutorial.css` (rule `.tutorial-picture .camp { margin-bottom: 0 }`), `tests/view/tutorial-character.test.mjs` and `tests/view/account-screen.test.mjs` (see "A failing test").

## What I made

- The screen marks the area of its tabs (`.character-tabs`) with `data-tutorial-window="skillsWindow"` only while the tab „Umiejętności” stands; an effect tells the tracker `skillsEntry: true` while it stands and `false` at the cleanup (screen left or tab gone), so the tracker's entry moment (slices 21, 22) follows the screen. The tracker, not the screen, orders steps and window (tested).
- The layer passes the `note` and, for the window whose moment is `skillsTab`, the picture `TutorialPicture` (slice 16) to the shared window. `ReactTutorialWindow` got `note?: HintText`.
- Choice: how „Pokaż umiejętności” reaches the screen. The layer sends a DOM event `tutorial-show-skills` (`TUTORIAL_EVENTS`, in the layer) to the marked element, and the screen listens on it and picks the tab; then the layer goes on through the tracker. Rejected: the screen guessing the button from the window leaving `standing` (a leave by another cause would pick the tab), and a new method of the tracker (a file outside the slice, and the screens would need it too). Cost if wrong: one more contract (the event) between layer and screen; a second window that needs a screen act would add a name to `TUTORIAL_EVENTS`.
- Choice: the mark on the tabs area, not on a tab: the section of „Umiejętności” is hidden while „Wyposażenie” stands, and a hidden element does not count (D-525).

## Checks

- `npm test -- tests/view/tutorial-skills-window.test.mjs` before the code: exit 1, 7 of 7 cases failed on their assertions (no window: `expected {"id":"skillsWindow"}, got null` and the like); after the code: exit 0, 7 pass. The 8th case (the picture's stylesheet) failed first with exit 1 (`.tutorial-picture .camp` rule missing), then exit 0 after `tutorial.css`. Final: exit 0, 8 pass, 0 fail.
- `npm test -- tests/view/character-screen.test.mjs`: exit 0, 47 pass.
- Also run: `tutorial-picture`, `tutorial-window`, `tutorial-layer`, `tutorial-character`, `tutorial-paths`, `tutorial-headquarters`, `character-gear*`, `character-skills`, `shared-controls`, `wearable-words`, `chronicle-game`, `descriptions-game`, `end-question`, `end-window-game`, `previous-save`, `run-screen-phone-acts`: all exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: 2 errors, the two lines of `guidelines/styleguide-browser-view.md` (1498, 1524) that name D-517, as allowed. (One error of mine, a quotation of D-482 that ended at a full stop where the sentence goes on, I fixed.)
- `npx eslint` on the four changed files: no output. `npx prettier` on the changed files: formatted.
- Not run: the full gate (named by the method).

### A failing test (the measure on the base)

- `tests/view/tutorial-character.test.mjs` (slice 24, 2 cases) and `tests/view/account-screen.test.mjs` (1 case, „← {name}” … „Kup”): passed on the base and failed after the change, because the window now stands at the first entry with the tab (the task expressly changes this, D-523). I changed the fixtures, not the assertions' meaning: `idle()` of the first file now holds `skillsWindow` as shown, and its one expectation of `hints.shown` lists it; the case of the second file holds the window as shown in its game (pressing the window's button would have made an extra save and moved the revisions the case counts).
- On the base (`git checkout 1930e45d -- src tests`, then restored): `tests/view/screen-focus.test.mjs` 2 fail (exit 1) and `tests/view/account-screen.test.mjs` 6 fail (exit 1). After my change: screen-focus the same 2, account-screen the same 6 (identical names, compared); they are not my slice's (the tutorial step takes the focus the case expects on the screen, and others), not fixed.

## Own-work check

Requirement most likely unmet: D-523, the window stands at the entry with the tab, after the steps where both fall on one entry, and brought back at the next such entry (rows 3, 4, 17). The check is the 8 cases of my test (steps first and „Pomiń” → window; after the last step; not between steps; brought back not at the click, at the next entry; once counted not again; no tab, no window, window with the tab) and the walk below in the real page. All pass.

Mutations in my head: no `skillsEntry: false` at the cleanup (case „next entry” / brought-back would stand at the wrong time); no dispatch (case „Pokaż umiejętności” picks the tab fails); the picture flag on every window (case 1 would not catch it for the other windows: the first-run and bracket windows are drawn in `tutorial-layer.test.mjs` for the first run, which has no picture assertion; a picture on `firstRunWindow` would go unseen: unprotected).

## The walk (walkthrough.md, ui_check.md)

Alters what a user sees, so walked. Where: Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` at `https://127.0.0.1:52978` (stopped). Computer 1280 × 720 without touch, phone 360 × 740 with touch (`.playwright/cli.phone.config.json`, taps); an account `agent26@example.test` made through the login card; the game state of Ala at the camp with the tree of exploration known was composed (skill "Compose a game state", my script `.runs/executor-26/compose.mjs`, removed) and sent by the save request, since playing reaches the tab only after a solved map.

| Case | By what | Verdict |
|---|---|---|
| Steps first: the first entry to Postać with the tab shows step „1 z 3 To jest Ala”, no window | browser, computer, page read | pass |
| „Pomiń” → the window stands at once; „Dalej”, „Dalej”, „Rozumiem” → the window after the last step, none between | browser, computer (after „Pokaż podpowiedzi od nowa”) | pass |
| Window words: „Nowe · Umiejętności”, „Ala nabiera wprawy”, 3 points, note, one button „Pokaż umiejętności” | page read, both layouts | pass |
| Window in the middle: top 144, height 489, in the room 64–712 under the menu bar (centre 388.5 against 388) | `getBoundingClientRect`, computer | pass |
| Picture: the band's middle, 96 px high (`camp` 96, picture box 96 after the fix), amber layer `rgba(232,168,56,0.12)`, fire, chest at right, character at left | page read and screenshot, both layouts | pass after a fix (below) |
| Out of reach: a click on „Mapy” in the bar and on „Wybierz mapę →” under the window changes nothing; Tab goes only between the window and the browser's own chrome | browser, computer | pass |
| Escape at the window does nothing | browser, computer | pass |
| No scrolling to the side at 360 px with the window standing; no control under 48 px | skill measure, phone | pass: `scrollsToTheSide` false, `controlsSmallerThan48` empty; `contentWiderThanItsBox` and `outsideTheWindow` hold only the known 4 px of the tab bar and its parents and the clipped pictures (camp, figure, scene sheets) |
| „Pokaż umiejętności” picks „Umiejętności” (shows the tree „Eksploracja”), the window closes; focus on the screen container; a reload brings no window | browser, computer; tap on the phone for the pick | pass |
| Hints brought back („Konto” → „Pokaż podpowiedzi od nowa”) while on Postać: nothing at the click; steps of Siedziba at the next visit; at the next entry to Postać steps then window | browser, computer | pass |
| Scrolling of the page and of the strip while the window stands | - | unchecked: the page held no scroll (height equal to the window) in this state; a wheel changed nothing and nothing to the side |
| Row of warnings light while the window stands | - | unchecked: needs a refused save |
| Side observation | - | after the window's button the tab „Umiejętności” stands picked and the focus lies on the screen container, not on the tab; the dimming leaves the card of the header visible through it (as designed). The phone's frame stands 9 px under the header in a 606 px frame at 740. |

What fell wrong: the window's picture box was 112 px (the band's `margin-bottom: var(--space-l)` stood under the picture): a 16 px empty strip under the camp, under the amber layer, seen in the screenshot. Corrected in `src/browser/tutorial.css`, with the 8th case of my test (a text check of the stylesheet, since jsdom lays nothing out). After it the picture box was 96. The picture itself is slice 16's, the layout of it in a window only became visible now.

What I did not check: Firefox and Edge (D-396), the first-run window and the bracket window (slice 28/29), the kitchen-sink page, `prefers-reduced-motion` for the fire.

### Differences

Against the approved sample `samouczek_projekt_4_loop2_probka_okna_warstwa.png`: the same picture — character at 31-39 % of the width, fire at 45-55 %, chest at 59-68 %, trees at the edges, the same light clearing, the layer over the whole picture the character included, 96 px high; I found no difference in the placement. The tint is very faint at both.
Against the mockup `postac.html` (lines 148-160, 252-264), each difference:
- the points are a bulleted list (`ul`, the shared window control), the mockup's is a numbered list (`ol`);
- the small heading is in normal case in `accent`; the mockup's is upper case with letter spacing (`text-transform: uppercase; letter-spacing: .08em`);
- the title is the control's `--font-size-heading` (about 16 px); the mockup's `h2` is 22 px;
- inner padding of the frame is the control's own (17 px at the sides in the measure); the mockup's is 18 px 22 px 20 px;
- the window stands centred in the room under the menu bar (task: „na środku ekranu”); the mockup's stands 80 px from the top (`padding-top: 80px`), on the phone 40 px;
- the dimming is `--tutorial-window-dim` (0.75); the mockup's is 0.72;
- the picture is 96 px, no single mage in the middle but a clearing with the fire and the chest (accepted by the human, task Q10), and the picture shows the characters of the team at the camp, which the mockup's one mage does not;
- the points' and the note's words are the game's data (longer than the mockup's);
- the note is in `text-label` at the label size; the mockup's `.muted.small` is `muted` at `--fs-small`.

### Screenshots (public repo `github.com/mariusznazar/screenshots`, branch `loop2/samouczek`, commit `49f11c792fcfa50b3dd95078468c0c780d850d25`; I looked at both before the push; the made-up account only)

- 1280 × 720: ![the window of the first skills, computer](https://github.com/mariusznazar/screenshots/blob/49f11c792fcfa50b3dd95078468c0c780d850d25/loop2/samouczek/slice26-desk-window.png?raw=true)
- 360 × 740 touch: ![the window of the first skills, phone](https://github.com/mariusznazar/screenshots/blob/49f11c792fcfa50b3dd95078468c0c780d850d25/loop2/samouczek/slice26-ph-window.png?raw=true)

I saved no console of the walk; no error showed in the page reads.

## Other places that state what changed

Searched, over the files git lists outside `.the-way`, for `tutorial-window-note`, the phrase „window of the first skills” with any whitespace, `skillsWindow`, `showSkills`, `data-tutorial-window`: the data (`hints.ts`), `tests/sim/hints.test.mjs`, `tests/view/tutorial-paths.test.mjs`, `tutorial-tracker.ts` (comment on the order) and my files; nothing states the old. Changed: the header comments of `character-screen.tsx`, `tutorial-layer.tsx` and `react-tutorial-window.tsx`. Named, not changed (outside my *Change*): `guidelines/coding-browser-module.md` (the example of Postać lists the boundary `createCharacterScreen({ onBuy, onTakeBack, onStop, onPutOn, onTakeOff, props })` without `hints`, which slice 24 added and I extended with `report`); `src/browser/kitchen-sink/tutorial-samples.tsx` has no sample of the window with a `note` (D-45, states of shared controls). No code was taken over.

## Reach beyond the handoff

`src/browser/styles.css` and `src/browser/tutorial.css` (rules above); `tests/view/game-stylesheets.mjs` read as a helper; `tests/view/tutorial-tracker.test.mjs`/`tutorial-paths.test.mjs` not changed. The styleguide's sections "Hints of the tutorial" (1522-1530), "The screen Postać" (1565-1598), "A stylesheet of its own…" (834-880), "Two layouts…" through "A change is checked in both layouts" (880-1063) I read; D-523, D-522, D-528, D-529 whole.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1-420, 834-1063 and 1522-1600 only; not read: 421-833, 1064-1521, 1601-1747 (the rules on states, tokens' sources, the kitchen sink, menu bar, other screens).
- `foundations/decisions.md:8026-8090` (D-199): not read whole; the tab's standing I took from the code and D-523. `D-482` read in part (the binding sentences I quote and the paragraph on steps and windows); D-518 to D-521, D-524 to D-527, D-530 not read.
- `task-frozen.md` lines 30-55 read; *Foundation entries* rows 10, 27, 28, 34, 40 are not in my handoff file as a separate text: I used the rows copied in the handoff (3, 4, 10, 17).
- `loop2-play/SKILL.md` read 1-280, 395-545.
- `executor-24-report.md`: not read (I read `executor-25-report.md` for the manner of walking).
- Mockup `postac.html` lines 140-166 and 248-266 read; the rest not.

## Searches not found or unclear

None.

## Working copies

`.runs/executor-26/` (the scripts of the walk, the compose script, outputs), `.playwright-cli/` and the clone `.runs/screenshots/` stood in the worktree; the clone and `.playwright-cli/` were removed, the local start was stopped (`npm run local:stop`: 1 stopped), the browser closed; `.runs/executor-26/` is removed after this report.

## Sent back by the coordinator: the failures "on the base too"

Commit `ec30e080` test: the games of the screen cases hold the hints of the first visits and of the first skills as shown. Files changed outside slice 26's list because the orchestrator sent me back: `tests/view/account-screen.test.mjs` and `tests/view/screen-focus.test.mjs` (fixtures only, no assertion changed; case (a) of the message).

Cause of each case (found from the failure messages, then confirmed because the fixture change alone clears them): the games these cases build hold a character at the camp, so the steps of the first visits of Siedziba and Postać stand at the first entry; a step takes the focus, holds the page out of reach (D-529) and its count is a save. The cases are about other things.
- `screen-focus.test.mjs` (2): `expected <div class="character-screen-host">, got <section class="tutorial-step">` — a step took the focus of the screen opened by the address. Fixture: `viewAt` holds `headquartersSteps` and `characterSteps` as shown.
- `account-screen.test.mjs`, one change at the common fixture `withCharacter()` (the base of `twoPrograms`, `eatingPoint`, `renewing`, `reported`, `passing`): it holds `headquartersSteps`, `characterSteps`, `mapsSteps`, `skillsWindow` as shown. Cases: "each act of the player…" (`Kup: Szybki posiłek` not found: out of reach under the window of the first skills), "a clock tick rewrites the time…" (plaque not found: under a step), "„Zamknij” closes the whole section…" (the save list held the step's count), "the report survives a reload…" (an extra/other save call), "the items of the bar…" (`got <section class="tutorial-step">` instead of the screen), "a send leads to the screen of the map run…" (focus on the step). I took back my earlier local override in the case of „← {name}” (now covered by the fixture).
- Not (b) or (c): no defect of the tutorial behaviour found (a modal step taking the focus and a count being saved are the behaviour of D-482, D-529), and no assertion describes behaviour the tutorial changes.

Commands (exit codes): `npm test -- tests/view/screen-focus.test.mjs` 0 (2 pass); `account-screen.test.mjs` 0 (135 pass); `tutorial-headquarters` 0 (3); `tutorial-character` 0 (4); `tutorial-skills-window` 0 (8); `character-screen` 0 (47); `headquarters-screen` 0 (66); `state-store` 0 (12); `python -B .the-way/elements/common/foundation_check.py`: only the two D-517 lines. Every other file: all 151 `tests/view/*.test.mjs` one by one, each exit 0 (none failing).
