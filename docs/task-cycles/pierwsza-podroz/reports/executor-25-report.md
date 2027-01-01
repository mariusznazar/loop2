# Slice 25 — the journey walked in the real game

**Status:** done with concerns

The slice is made and walked. Two browser tests fail on a fault of the product that I was told not to mend: on a phone, the headers of the table of tiles stand over their cells. A second finding (the character is not drawn outside the ring) is for the orchestrator to judge.

## Faults of the product

### F1. Phone: the table of tiles has headers over their cells

- Steps: 360 x 740, a journey (or a map run on a map with six resources, for example `forestPack`), tab „Teren”, look at the header row of the table.
- Seen: „patykjagodamechwłóknogrzybzioło” runs together. `phone-measure.js` lists five of them in `textOverItsFrame`, for example `"włókno": text spans 224.4..275.5, its frame th "włókno" 220.4..259.9`.
- Not new in this task: the same five lines on the base `cfd1bea36`, map run of `forestPack` at 360 px. Six maps of the data have six resources.
- It breaks the acceptance criterion „żaden napis nie wychodzi poza swoje miejsce” on the screen of a journey, whose table has all six columns.
- Screenshot: `screens/terrain-long-phone.png`.

### F2. The drawing of a journey does not show the character outside the ring

- Steps: start a journey with a program of „Wędruj” alone (or any program that wanders without „Eksploruj”), wait until the header says 2 or more tiles from the camp, look at „Rysunek mapy” or open „Powiększ”.
- Seen: only the camp tile and its ring; no outline of the character anywhere, while the header reads „Pustkowie · 6 kafelków od obozu”. „Wędruj” reveals no tile.
- The task's point 5 gives „odkryte kafelki + jeden pierścień” and says nothing of the character. On a game map the character is always in sight, since the whole map is drawn. Whether this is to be changed is not mine to settle.
- Screenshots: `screens/border-computer-full.png`, `screens/enlarged-computer.png`.

## Files and commit

Commit `2708cc08c` on the branch of slice 25, not pushed.

| File | Added | Removed |
|---|---|---|
| `.claude/skills/loop2-play/SKILL.md` | 26 | 0 |
| `tests/browser/journey.test.mjs` (new) | 113 | 0 |
| `tests/browser/known-game.mjs` | 31 | 5 |
| `tests/browser/screens.mjs` | 3 | 0 |

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/browser/journey.test.mjs` | 1 | 5 pass, 1 fails: the phone layout, tab 4 of the screen of a journey (F1) |
| `npm test -- tests/browser/screen-layout.test.mjs` | 1 | 35 pass, 1 fails: „journey fits the phone layout under each of its tabs”, tab „Teren” (F1) |
| `npm test -- tests/browser/screen-acts.test.mjs` (it stands on `knownGame`, which changed) | 0 | 6 pass |
| `npm run build` | 0 | |
| `npx eslint tests/browser`, `npx prettier --check tests/browser` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `npx prettier --check .claude/skills/loop2-play/SKILL.md` | 1 | the same on `HEAD~1`, on code blocks I did not write |

Earlier runs of `journey.test.mjs` failed on faults of my test, mended before the commit: a selector that looked for the journey screen inside itself, a made state whose step began before minute 0 (the game refused it), and one player for both layouts, who already had a journey in the second.

No test was broken on purpose. The layout tests were seen to fail on F1.

Not run: `tests/quality`, the whole suite and the directories of tests.

## Own-work check

Requirement most at risk: „żaden napis nie wychodzi poza swoje miejsce” in both layouts. Check: `phone-measure.js` on the page, every tab of the screen and both end windows. It found F1 on the phone and nothing else.

## Walk

System: Windows 11, headless Chromium through Playwright CLI and playwright-core, `npm run local` at `https://127.0.0.1:<port>`. Scene renderer: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU, Direct3D11)`, no still picture. States were composed by the functions of the simulation and sent by the ordinary save request; the journeys themselves were played live at 2x.

Alters: the player can send a character on a journey from Mapy, watch it and end it. Shared code at risk: the screen of a map run, the card of sending, the end window of a map, the menu bar.

| Case | By what | Verdict |
|---|---|---|
| Strip „Podróż” on Mapy leads to the page; card first on a phone, bar „Wyrusz →” | both layouts, `strip-*`, `page-*` | pass |
| Set off, cross a border of lands, return with loot in the chest | computer once (returned, but the chest of my state was over its room, so nothing went in); phone by touch: „Martwa strefa” at minute 30, back, „Do skrzynki: patyk 8, jagoda 6.” | pass |
| Program changed during the journey („Powrót”, „Przełącz postać na ten program”) | screen | pass |
| A journey ends in death; the window | live, death by cold in minute 233: place, „Najdalej”, sentence of the resurrection | pass |
| End windows at both layouts | `end-returned-*`, `end-death-*` | pass |
| Header of the journey at 1280 px; „Las · N kafelków od obozu” in its own row on a phone | screenshots | pass |
| Background by land (Las, Pustkowie, Martwa strefa) | scene | pass |
| Journey of 1800 minutes at 2x: drawing, „Powiększ”, table | composed (72 tiles revealed, body held at its start so that it lasted); 19 minutes passed in 10 s, at 1852 still going | pass for keeping up; F1 for the table on a phone. The phone layout has no „Powiększ”, the drawing stands in „Teren” |
| Character on the drawing | screen | F2 |
| Scene at journey → map run → journey, real WebGL | four switches, one canvas, no still picture | pass |
| Two ways back in the menu bar; each on the screen of the other; own rows on a phone | `two-links-phone`, `journey-with-map-link-computer` | pass |
| Strip „Wróć do podróży →” while one goes on; card of Siedziba „Podróż: Las · minuta 4”, „Podejrzyj podróż” | screen | pass |
| After a load: map run opens first; a journey alone opens its screen paused; „Wznów” goes on; an ended one comes back with its window | reload and fresh load | pass |
| „Zakończ” of a going journey leads to the character | screen | pass |
| „Zacznij od nowa”: texts of the window; „Postacie”, „Odkrycia”, „Wszystko” during a journey | the account got the previous-save privilege from `account-previous-save.js grant` | pass: the journey goes, the page asks for a character; „Wszystko” takes the strip too |
| Card of sending, screen of a map run, end window of a completed map beside the base | same states on `cfd1bea36` and on this build, full-page shots at both layouts | pass: card and end window byte-equal, the run screen byte-equal on computer; on the phone it differs only in antialiasing at the „⋯” button, looked at enlarged |
| „Otwarte: podróż →” first among the opened maps | window of a completed „Las — głębiej”, both layouts | pass (the button was read, not clicked) |
| Side observation | | F1, F2 |

**What I did not check:** the sentences of the tabs Wyposażenie and Umiejętności during a journey; „wygaszone w tej krainie” and „w odkrytym świecie”; the marks of rules that cannot start; hints and the discovery ribbon during a journey; the header button „Koniec podróży” that reopens the window; a click on „Otwarte: podróż →”; the line of an ended journey on a character's tile of the card of sending; the recount of the marks at a border (acceptance criterion 4, a matter of tests, not seen on screen). The other sentence of the walk, „Zmiany tutaj nie dotykają podróży.”, was seen on Programy. No console line of the game's own (`uncaught`, `saved-game-load`, `scene-not-drawn`) in the logs of the browser; the one error seen was the ordinary 401 before sign-in. I did not save the console files under `.runs/checks/`, since none held such a line.

No requirement is left to a later slice. No error outside the task's scope beyond that F1 predates the task.

## Screenshots

`docs/task-cycles/pierwsza-podroz/reports/screens/` (29 files). Not pushed to the screenshots repository.

## Reach beyond the handoff

- Journey code and fixtures (`sim/journey*.ts`, `sim/program.ts`, `sim/saved-game.ts`, `tests/sim/journey-fixture.mjs`, view files of the journey and of the reset): to compose states and to find why a made state did not load.
- `tests/browser/local-game.mjs`, `screen-layout.test.mjs`: what the new test stands on.
- A build of the base `cfd1bea36`: for „beside their look before”.

## Working copies

All in `.runs/slice-25/.runs/executor-25/` (worktree of the base, scripts, states, shots) and `.runs/slice-25/.playwright-cli/`: removed. The junction `node_modules` inside the base copy was removed first, as a link alone. Both local games stopped. `.runs/slice-25/.runs/local-start/` stays, as the skill says.

## Other places that state what changed

Searched for `knownGame`, `knownTeam`, `SCREENS` and „one character”. Changed the first line of `known-game.mjs`, which said the state holds one character. `guidelines/testing.md`, recipe „browser test”, still holds: it speaks of a character that knows everything.

Repeat added, named and not merged: `tests/browser/journey.test.mjs` loads `phone-measure.js` with the same lines as `tests/browser/screen-layout.test.mjs` (`MEASURE`, `measure`). `screen-layout.test.mjs` is outside my *Change*; the merge would be to export the loader from `screens.mjs`.

## Unread material

- `guidelines/coding.md`, `guidelines/styleguide-browser-view.md`: not read. `guidelines/testing.md`: the recipe „browser test”, „Not tested on purpose”, „Test files in the gate” and search hits only.
- Mock-ups: `pierwsza-podroz-1.png` and `-2.png` looked at; `-3` to `-6` and `pytanie-4a.png` not, so the page, the card and the end windows were judged against the task's words and not against them.

## Searches not found or unclear

- The handoff sends the screenshots to `reports/screens/`, while `ui_check.md` says a shown screenshot is never a file of the cycle's record. I followed the handoff.
- `loop2-play` does not say that „Zacznij od nowa” needs the previous-save privilege, nor how to grant it in a local start.
- `loop2-play` does not say that the server takes five new accounts from one address in an hour, which stops a walk that makes an account per state.

## Choices

- `journey.test.mjs` measures what `screen-layout.test.mjs` does not: the computer layout's texts and the two end windows. The screen under way is left to the list of screens. Rejected: a second walk through all screens. Cost if wrong: low.
- `knownGame` gets the journey of a new second character; `knownTeam` is unchanged, since other tests count its team.
- The two failing tests stay as they are. Rejected: an exception in `ALLOWED`, which no decision gives. Cost: the gate stays red until the table is mended.

## Addition — CI red on the copies of loop2-play

**Status:** done

Commit `28dc81711` on the branch of slice 25, not pushed. `.claude/skills/loop2-play/SKILL.md` and `.agents/skills/loop2-play/SKILL.md` are byte-identical (`cmp` exit 0). The `.agents` copy had lacked the whole section „Send a character on a journey”; I wrote it in the first round into one copy only and did not run the test that compares them. The sentence on the drawing now says that it holds the revealed tiles, one ring around them and the character's tile however far from those (D-1476). This closes F2 above; F1 is mended on the task branch too.

| Command | Exit | Result |
|---|---|---|
| `heavy.py -- npm.cmd test -- tests/agent_workflow/test_loop2_play_skill.py` | 0 | 8 tests, OK |
| `npm run build` | 0 | |

The test that compares the copies is in `tests/agent_workflow/`, not in `tests/quality/` as the order said. I ran that file and did not run `tests/quality`.

`reports/screens/drawing-far-phone.png` is retaken at 360 x 740, tab „Teren”, the character on (20, 0) with 9 tiles revealed around the camp. It is a state made anew, so the body's numbers and the revealed tiles differ from the old picture. `phone-measure.js` on that page: nothing scrolls sideways and `textOverItsFrame` is empty. The headers of the table now stand on two rows, inside their cells.

Working copies: `.runs/slice-25/.runs/executor-25/` (a script, logs), removed. The local game is stopped.
