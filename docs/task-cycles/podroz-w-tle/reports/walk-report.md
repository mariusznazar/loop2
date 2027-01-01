# Walk through the running game — podroz-w-tle

- **Status:** `done with concerns`. All acceptance behaviour walked holds; one minor fault (F1, a tutorial step when the sign arrives, computer).
- **Head:** `19d2df14c`. No tracked file changed, no commit, nothing pushed, no tests run.
- **The change alters what a player sees**, so the walk was made.
- **Where:** local start (`npm run local`) on Windows, headless Chromium through playwright-cli, one browser at a time; computer 1280 x 720 (also 1280 x 420 to force scrolling), phone 360 x 740 with touch. 12.9 GB memory and 49 GB disk free before the start. Start stopped, browser closed.
- **States:** composed with the built simulation and sent by the ordinary save request (a journey near its return, near a death, near a discovery, a camp with two characters); the main case set off by the player's own clicks and taps.
- **Console:** no `uncaught`, `scene-not-drawn` or `saved-game-load` line.

## Cases

| Case | Done and seen | Verdict |
|---|---|---|
| 1. Main criterion, computer | Set off as Ala; on Siedziba the link went minute 49 onwards. Ola on map „Las” at 16x: in 10.5 s the journey 73 to 83, the map 8 to 174 (15.9 per second). Frame gaps median 8 ms, 99th percentile 39 ms, longest 91 ms; 4 long tasks of 51–92 ms. On Programy added a rule to the program: rule count 5 to 6, journey 93 to 118 meanwhile. Back on the map: it stood where left (179, paused), went on after „Wznów” | holds |
| 1. Main criterion, phone | Same by tap: Siedziba 2 to 8; Programy rule added, journey 11 to 16; map at 16x: journey 18 to 29 and map 8 to 177 in 10.5 s. Median 6 ms, 99th percentile 49 ms, longest 103 ms; 14 long tasks of 50–90 ms | holds |
| 2. Map run ends or stops beside a journey | Ola's map run ended by death at 16x; journey went on. A discovery on Ola's map paused the map at minute 20; journey went 4 to 7 | holds |
| 3. Discovery in the background | Sign „Podróż: nowe odkrycie →” in the discovery colour; Ola's map run went on while the journey waited; on entry the band with „Wznów” at minute 62; a look did not clear the sign; after a reload it stood; „Wznów” turned it back into the link. No journey hint stood on Siedziba; one stood on entering the journey's screen | holds |
| 4. Return in the background | Sign „Podróż: postać wróciła →” (positive colour); chest `{}` to moss 3 in the save; save sent at the return while on Programy; window „Koniec podróży” on entry and on a second entry; chronicle holds minutes 45, 55, 60 passed off screen; „Zakończ” cleared the sign | holds |
| 4. Death in the background | Sign „Podróż: postać zginęła →” (danger colour); save sent at the death; window on entry; chronicle holds 210–234; „Restart” cleared the row and the link reads minute 1, going. The character had no practice, so no resurrection was taken | holds |
| 5. Leave during „Zapisać, odrzucić, wrócić?” | Question held minute 1; after leaving, 2 to 5; on return no question, journey going, unsaved changes there | holds |
| 5. Leave during „Jak Ala wybiera” | Held at 5; 6 to 9 after leaving; going on return | holds |
| 5. Leave after „Rozumiem” (tutorial's play on a journey) | Stood „(pauza)” after „Rozumiem”; 2 to 5 after leaving | holds |
| 5. Leave under „Pauza” | 14 „(pauza)” before and 3 s later | holds |
| 6. Page not running for 45 s | Page frozen through the browser protocol, then woken: minute 1 to 47 in one step | holds, emulated only (see below) |
| 6. Reload | „(pauza)” on Wiedza and Siedziba, not moving, until „Wznów” | holds |
| 7. Pace 2x off screen | 50 to 70 in 10 s on Programy | holds |
| 8. Save every 30 s off screen | Saves at 57 s and 87 s on Siedziba with the journey going and nothing else | holds |
| 9. Stuck sign | Row at 0–48 px when scrolled. Computer: Mapy (tabs under it at 48), map page (send card below it), rule editor (its head panel at 48), map run. Phone: Mapy (tabs at 48), map page, Programy, map run with its tab bar stuck at 48–100. No side scroll; `phone-measure.js` with no tutorial over the page: all lists empty. The link leads to the journey | holds |
| 10. Tutorial step on another screen while the journey comes to wait | Frame and light moved with the element in both layouts. Phone: the card stayed whole in the window. Computer: see F1 | frame holds; F1 |
| Side observation | See below | — |

## Fault

**F1 (minor, computer).** When the sign arrives while a tutorial step already stands, the step's card moves under its element and out of the window; „Dalej” and „Pomiń” are not visible until the player scrolls. Seen twice, same numbers.

Steps, at 1280 x 720: a game with the tutorial on and a journey about to discover something; on the journey press „Wznów” and go to Mapy at once, before the discovery. The step „Krainy i mapy” stands above the region strip (card 1–269 px). The sign arrives: the card stands at 534–802 px, its buttons at 747–787, in a window of 720. A wheel scroll of 200 px brings it whole into view (334–602), so nothing is locked. When the sign is already there as the step comes to stand, the page scrolls itself and the card is whole (451–719).

What the task asks there: point 5, at the tutorial the sign behaves as the upper bar (D-529); it does not speak of the step re-scrolling. The step's own comment allows a card partly out of the window where no place holds it. So this is a matter for the orchestrator, not a clear breach of the task. Screenshots: `computer-tutorial-before-sign.png`, `computer-tutorial-after-sign.png`.

## What I did not check

- A really hidden tab: headless kept `visibilityState` „visible”, so only the stopped-then-woken page was checked, not the browser's throttling of a hidden tab.
- On returning to the journey, that the scene stands at once with no walk, effect or landscape passage: motion, not read frame by frame. The minute shown was current.
- Smoothness by eye: numbers come from a headless browser without the graphics card and with no baseline without a journey.
- „Kup” inside a skill tree of the travelling character (the author's problem 1): the composed character has no points. The sentence over „Umiejętności” reads as the author describes.
- The order of one reading (loops, map, journey) for the last resurrection and a shared chest or discovery: not reachable on purpose by hand.
- Buttons of „Zapisać, odrzucić, wrócić?” after leaving (the question was gone on return, as asked).
- Slowing in a fight (no opponents on a journey yet), keyboard focus, Firefox and Edge, the card of Wiedza beside the list under a stuck row (at both window heights the page of Wiedza did not scroll, so nothing stuck).
- The „(pauza)” link scrolling away with the bar: not repeated; the sign author's walk covers it.

## Side observations (no fault of this task established)

- On a game with the tutorial on, a journey stands at minute 1 under the step „Jak {imię} wybiera regułę” until „Wznów” or leaving the screen. `loop2-play` says „A journey starts running, with no tutorial pause”; whoever checks a fresh account will see otherwise. I did not check whether this predates the change.

## Screenshots

All in `.runs/walk/`, not published (nothing pushed); made-up account only.

- Stuck sign, computer: `computer-stuck-mapy.png`, `computer-stuck-run.png`, `computer-stuck-editor.png` and `computer-stuck-sendcard.png` (the last two at 420 px height).
- Stuck sign, phone: `phone-stuck-run.png` (tab bar of the map run under it), `phone-stuck-mapy.png`, `phone-stuck-programy-death.png`, `phone-stuck-programy-ret.png`, `phone-stuck-sendcard.png`.
- Sign at the top of a page, phone: `phone-top-discovery.png`, `phone-top-ret.png`, `phone-top-death.png`.
- Main case: `computer-map16-with-journey.png`, `phone-map16-with-journey.png`.
- End windows and entry: `computer-end-ret.png`, `computer-end-death.png`, `phone-end-ret.png`, `phone-end-death.png`, `computer-journey-discovery.png`.

## After the merge

- **Status:** `done`. F1 is fixed; nothing wrong seen in the five cases below.
- **Head:** `0c88df04b` (main merged, save version 53). A short look, not a full walk. No tracked file changed, nothing pushed, no tests run. Same setup and limits as above (15.9 GB memory and 48 GB disk free); start stopped, browser closed. No console error and no `uncaught`, `scene-not-drawn` or `saved-game-load` line.

| Case | Done and seen | Verdict |
|---|---|---|
| 1. Journey with Siedziba and a map at 16x, computer | Siedziba: minute 3 to 9. In 8.5 s with Ola on „Las”: journey 11 to 20, map 10 to 144; frame gaps median 6 ms, 99th percentile 36 ms, longest 79 ms | holds |
| 1. Same, phone | Siedziba: 3 to 9. In 8.5 s: journey 11 to 20, map 8 to 145; median 6, 99th 42, longest 79 ms | holds |
| 2. Re-entry with the new world picture | Computer: minute 159 on return, „Okolica” with the revealed tiles. Phone, tab „Teren”: „Cały odkryty świat”; a finger drag moved the picture sideways, „Pokaż postać” appeared and the picture stayed put; after leaving and coming back the picture stood at its starting place, minute 169 | holds |
| 3. Waiting sign stuck after scrolling | Computer: row 0–48 on Mapy. Phone: row 0–48 on Mapy (tabs at 48–100) and on the map run with its tab bar under it (48–100); no side scroll | holds |
| 4. F1's case, computer 1280 x 720 | Card stood at 203–471 before the sign; with the sign it stands at 451–719, whole in the window (before the fix 534–802) | fixed |
| 5. Close a rule's editing while the sign waits, page scrolled | Phone at 360 x 740: rows 1.1 and 1.5 on Programy and on the map run, visible under the sign (and under the tab bar on the run) after „Gotowe”. At 360 x 420, so that a row can be scrolled under the sign: Programy row 1.1 opened at 18 px (sign ends at 48) stood at 209 after „Gotowe”; map run rows 1.1 and 1.3 opened at 70 px (tab bar ends at 100) stood at 225 and 226 | holds |

Not checked: (5) on the computer (at 1280 x 720 the Programy page did not scroll); a pan up or down and a pan over a wide world (the composed journey had revealed one or two tiles, so the reach is short); a hidden tab, ends in the background, the question and the pick play, as they were walked before the merge. States were composed as before.

Screenshots of this head, in `.runs/walk/final/`, not published:

- Sticky sign: `computer-stuck-discovery.png`, `phone-stuck-discovery.png`, `phone-stuck-run-tabs.png` (tab bar under it).
- Sign at the top of a page: `computer-top-discovery.png`, `phone-top-discovery.png`.
- Others: `computer-tutorial-step-with-sign.png`, `computer-journey-world.png`, `phone-journey-world.png`, `phone-journey-world-panned.png`, `phone-rule-closed-*.png`.

The screenshots of the section *Screenshots* above show the head before the merge.

## Unread material

none

## Searches not found or unclear

none
