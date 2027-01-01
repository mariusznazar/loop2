# Walk of the whole change

The change alters what a player sees. **No defect against the task found**, on the computer (1280x720) or the phone (360x740, touch). No tracked file changed, no commit.

Where: Windows, headless Chromium through Playwright CLI, `npm run local` over HTTPS.
- First session: build of `be956b653`, computer only; cut by a restart of the computer.
- Second session: fresh build of `71e99b97a` (main with the signposts of a journey merged), both layouts.

The merge changed the journey screen (new rule conditions and „Wędruj — dalej od obozu”); the walked journeys of the second session use them and that screen was looked at again in both layouts.

State: composed at the camp (solved maps up to „Las — głębiej”; Ala and Ola; Ala with practice). In the second session Ala also had „najdalej” 6, „z powrotem” 4 and no resurrection use left. No journey was composed; each was played.

## Cases

„C” computer, „P” phone.

| Case (requirement) | What was seen | C | P |
|---|---|---|---|
| Card in Siedziba (6) | no line at 0 (first session); „Podróże: najdalej 6 kafelków, z powrotem 4”, then 2 and 6, 42 and 0; Ola none | pass | pass |
| No records on screen Postać (6) | none | pass | pass |
| Strip „Podróż” (7) | names of lands at 0; „Ala · najdalej … · najdalej z powrotem …”; Ola picked: land names; „Cała drużyna”: Ala | pass | pass |
| Page of a journey (8) | „Ala w podróży”, both lines, both sentences (0 and above 0); above „Krainy”, on the phone under the card of sending | pass | pass |
| Screen of a journey, no counted action (9) | threshold 0: no line; above 0: „Wprawa dopiero dalej niż 4 kafelki od obozu.” (phone: tab „Plecak”) | pass | pass |
| Screen of a journey, practice (9) | „Wprawa w tej podróży: Eksploracja +N” | pass | pass |
| Line stays after the end (9) | after a death, window closed (first session) | pass | unchecked |
| Change of program on the way (4) | practice unchanged by the switch to a return program (first session) | pass | unchecked |
| First return (3, 10) | „… · nowy rekord powrotu”, „Wprawa: Eksploracja +N”; record of return rose (P: 4 to 6, a return past a non-zero threshold) | pass | pass |
| Closer return (3, 10) | 2 tiles at threshold 4: no suffix, „Bez wprawy: … dalej niż 4 kafelki od obozu.”, records unchanged | pass | pass |
| Death farther than „najdalej” (1, 10) | „· nowy rekord”, no practice line; „najdalej” rose | pass | pass |
| Death nearer than „najdalej” (10) | no suffix | pass | unchecked |
| Death with a use left (2) | use spent, „z powrotem” kept at 0, practice of the journey lost (first session) | pass | unchecked |
| Death taking all (2) | „z powrotem” from a non-zero value to 0, „najdalej” kept or raised, generation up, window says nothing of the record. C: 4 to 0 and 2 to 0; P: 6 to 0 | pass | pass |
| Same window after reload (10) | same words | pass | pass |
| Tab „Umiejętności”, journey going and paused (13) | the new sentence; „Kup” works; every „Cofnij” disabled | pass | pass (purchase tapped while paused only) |
| Rank acts in the same journey (13) | „Plecak” 15 to 16 (unpaused, first session), 16 to 17 (paused) | pass | pass (paused) |
| Tab after the end (13) | no sentence; „Cofnij” of a bought rank active | pass | pass |
| Tab „Wyposażenie” during a journey | „Podróż jest niezakończona. Wyposażenie zmienisz po jej zakończeniu.” | pass | pass |
| „Restart” (3, 13) | after a return: new journey with the bought rank (backpack 16) and the new threshold; after a death: starts from the camp | pass | pass |
| „Zakończ” in the middle (1, 3) | records unchanged at the card; phone: in the „⋯” menu | pass | pass |
| Measures of `phone-measure.js` | every state measured: no sideways scroll, no text over its frame, no small touch area; the only frames listed are the region strips of „Mapy”, which the skill allows | pass | pass |
| Console | no `uncaught`, `scene-not-drawn` or `saved-game-load` line in what was saved (only lines since the last load of each page, plus the tool's files) | pass | pass |

## What I did not check

- The strip with no switch (a team of one character): needs another account; slice 6 names a test for it.
- Carrying an older saved game and the reset of the game (5, 11): not screens of this walk; the tests of slices 8 and 12 cover them, and I did not run them.
- A fire or another discovery nearer than the threshold (3), blows and dodges in a fight counting as practice (3), a threshold tile exactly: left to the tests.
- The phone cases marked „unchecked” above. Closing the end window with „✕” was not tapped on the phone.

## Side observation (outside the task, not a defect of a requirement)

The tutorial window „Ala nabiera wprawy”, which came up on the screen Postać during the first journey, says practice gathered on an outing is paid when the character first solves the map. It says nothing of journeys, which pay by another rule.

## Screenshots

All in `.runs/walk/`, each looked at, second session, made-up characters only, not pushed.

Asked by the handoff:
- Card in Siedziba: `computer-card.png`, `phone-card.png`
- Page of a journey with the records: `computer-page.png`, `phone-page.png`
- End window after a return with a new record and practice: `computer-end-return.png`, `phone-end-return.png`
- End window after a death: `computer-end-death.png`, `phone-end-death.png`
- Tab „Umiejętności” during a journey: `computer-skills-journey.png`, `phone-skills-journey.png`

Further:
- Strip: `computer-strip.png`, `phone-strip.png`
- „Bez wprawy”: `computer-end-return-nothing.png`, `phone-end-return-nothing.png`
- Screen of a journey with practice: `computer-journey-practice.png`, `phone-journey-practice.png`
- Threshold line: `phone-journey-threshold.png`
- Tab after the end: `computer-skills-after-end.png`, `phone-skills-after-end.png`
- Death that zeroed a record: `computer-end-death-zeroed.png`
- Journey screen at start or paused, no practice line in the frame: `computer-journey-paused.png`, `phone-journey-paused.png`, `phone-journey-start.png`

Browser closed, local game stopped, browser lock removed.
