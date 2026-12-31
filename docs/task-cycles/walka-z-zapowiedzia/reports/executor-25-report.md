# Executor report, Slice 25

## Status
done with concerns (walk findings below: one possible drawing fault of Slice 22, two places where content moves at 360 px)

## Files and commits
Commit e82dd954a `test: :white_check_mark: hold the scene around a fight to turns of their own time` (base 40b16e915). Not pushed.
- tests/view/scene-host-fight.test.mjs, tests/view/scene-fight-clothes.test.mjs, tests/view/scene-timeline-fight.test.mjs: 3 files, +218 -162 lines together.
- tests/view/scene-timeline-view.test.mjs and tests/view/scene-fight-end.test.mjs: not changed; they passed on the base and pass now, so they were not seen failing.

What the new tests say:
- The host test now passes time through the real state store and clock (mocked setInterval and performance.now) instead of passRealTime, because the clock waits for the turns. It fights the wolf of Wataha (the pause case fights the fox of Las — głębiej, which stands through a third „Iskra”). Rejected: keeping passRealTime, which would not exercise the slowed clock.
- "Same show after another screen, window, reduced motion" compares the acts and the frame each begins at, at most 3 frames (60 ms) apart, instead of byte-equal draws: the scene aligns to the clock within 50 ms. Cost if wrong: a drift under 60 ms goes unseen.
- The case "the sign of a hurt fore paw goes with the paws of a fox" is removed: „Kopnij w łapę” is no longer in the game (4610e12a3), and D-833 no longer names the paw.
- The old expectation of an ice sign on a falling wolf is replaced by the stars and the fire (D-833: there is no ice sign).
- A loaded fight far from its end now expects the pose of the announced bite standing still (D-1243), not a swaying threat.

## Checks
| Command | Exit |
|---|---|
| heavy.py -- npm run build | 0 |
| heavy.py -- node --test --test-concurrency=2 (the 8 files of Checks), before the change | 1 (27 of 143 fail) |
| the same after the change | 0 (142 of 142; one case removed) |
| npx eslint, npx prettier --check on the changed files | 0 |
| python -B .the-way/elements/common/foundation_check.py | 1: 7 quotation findings, all in tests/sim/saved-game-spells, tests/view/chronicle-game, gear-words, program-editor, spell-trees, tabs-area, which later slices own |
| full gate (npm test) | not run, by the handoff |

## Own-work check
Requirement most likely unmet: the changed tests really hold the new turn length. TURN_MS set to 900 in dist/browser/view/fight-time.js: scene-fight-clothes 6 fail, scene-timeline-fight 7 fail, scene-host-fight 4 fail. Restored afterwards (TURN_MS = 1000).

## Walk
Where: local start https://127.0.0.1:51561, Chromium through playwright-cli 0.1.22, headless, one browser, renderer ANGLE NVIDIA GeForce RTX 3070 Ti Direct3D11 (read with the same launch settings), states composed with the built simulation and sent by the save request, clock held by page.clock. 1280x900 and 360x740 with touch.
Screenshots (contact sheets of frames) in .runs\executor-25\walk\.

| Case | By what | Verdict |
|---|---|---|
| Wolf, craftsman, day, kick with „Podcięcie”, „Kontra” | browser, wolfDay-sheet | Turns in order; the wolf lies the next round under the stars with no sign; bars follow the turns. See finding 1 |
| Wolf, mage, clear night | wolfNight-sheet | Stars of the sky behind the signs, signs readable |
| Bear, mage, night (cave), „Żar” with a strike and counterattack | bearNight-sheet | Fire on the bear, blow and counterattack signs side by side, paw at counterattack. See finding 1 |
| Fox, craftsman, day, dodge without strength | foxDay-sheet | Blow lands with no jump; fox has no defence, so never a pair of signs |
| „Zawierucha” on wolf (night) and bear (day) | wolfGale-sheet, bearGale-sheet | Pair of signs stands above the stars, no overlap; after the casting turn the creature still strikes with the stars on |
| Dodge and failed dodge of each side | the sheets above | Seen for both sides; see finding 1 for the avoided blow with „Kontra” |
| Pause at the first attack of an unmet wolf | wolfFirst-sheet | Stops at minute 41 (pauza) with wolf rows full; goes on after „Wznów” |
| Centred pair of signs beside the nose (5 px wolf and bear) | the sheets | The pair stands above the heads and reads clearly; the px figure not measured |
| Pace 16× (bear, craftsman) | bearDay16-sheet | Signs and values change turn by turn, the fight ends and the run goes on; single actions are too short to judge at 60 ms sampling |
| Reduced motion | wolfRm-sheet | One still per turn. See finding 1 |
| Phone layout 360 px | wolfPhone-sheet, phone-page.png | Same scene and order; „Potem” names „Kopnij, reguła 1.2” |
| Header clock against turns | values read with each frame | A game minute stretches (about 2.8 s at 1× for 14 turns); bars change within the turn shown |
| Change of the program in the fight keeps the draw | built simulation headless (not the browser), strike program changed to kick after 1 minute | Same rounds keep the same dodge results; the pause change itself is held by the host test |
| Reload in the middle of a fight | not checked | Left to Slice 18 |
| 360 px, no jump at fight start and end (coordinator) | browser, element's place in the window each animation frame | See below |

Not checked: the header clock and bars frame by frame against each step at 16×; a mage against the fox; the wolf with a mage by day; keyboard.

### 360 px jump check (coordinator's addition)
- Rule list, page scrolled past the creature's row, long list (16 rules): 200 -> 201 -> 200 px. No jump.
- Rule editor open, scrolled to the end of the page: 166 -> 167 -> 166 px. No jump.
- Rule editor or list while the page is not scrolled past the place of the row (window top 706, body row ends 710): content under the row moves 87 px down and back. This is the movement the coordinator allows; named because only 4 px of the body row show there.
- Rule list, SHORT program (2 rules), page at its end: the first rule moves 462 -> 488 -> 462 (26 px). The page grows by less than the row because the rule rows themselves get shorter in a fight (the note „tylko w walce” goes from the rows), and at the end of the page the browser cannot make up the difference. The note exists on the task base (sim/program.ts), so the creature's row is not the cause. Nothing changed; no product code touched.

## Findings for the orchestrator
1. Slice 22 (c051d3b14): when the character dodges a bite or paw and „Kontra” hurts the creature, the flinch begins at 100 ms, the moment the strike image of the bite would begin, so the player sees the closed-mouth wind-up and then the flinch, never the blow. Under reduced motion the still of that turn is the flinch, so no blow is shown at all. Evidence: headless timeline shows only wolf-bite frame 1; browser sheets. tests/view/scene-fight-frame.test.mjs ("flinches once its bite is past") asserts exactly this, so it is a choice made there that may not be what was meant.
2. Slice 42 (as planned there): the mage's „Energia natury” stands at 100 through the fight and drops at its end, while the records of the rounds fall (80 ... 20 in the bear fight). The plan of Slice 42 says it changes as today; D-1264 says the values of both sides follow the turn shown. Not checked whether the drop is meant for a mage.
3. 360 px: the 26 px move above.
4. Observation, by design as far as read („All signs end with the fight”): a defeated fox lies with the sign of its last blow above it until the fight's picture ends.

## Reaches beyond the dispatch
Read D-1244, D-833, D-1245, D-1260 to D-1264, creature and action data, view sources of the fight, tests/sim/attack-fixture.mjs, scene-timeline-fixture.mjs, fight-clock.test.mjs and scene-fight-frame.test.mjs (parts), plan sections of Slices 25, 42 and others seen by search, task.md lines by search. No file changed outside the Change list.

## Working copies
None made. Helper scripts and logs stay in .runs\executor-25\; frame files under .playwright-cli\walk were removed. The local start was stopped.

## Other places that state what changed
none: test-only change; no file states what these tests held (searched only the headers of the five test files).

## Unread material
guidelines/styleguide-browser-view.md: read lines 1-818 of 1420 (no view code changed). ui_check.md: not read (no change of what a screen shows). loop2-play SKILL.md: the ranges named, read. task.md and plan.md: only the named lines and sections plus searches.

## Searches not found or unclear
- "The two signs beside the stars" in the Goal can mean the pair of signs beside the stars of a lost turn or signs before the stars of a night sky; both were walked.
