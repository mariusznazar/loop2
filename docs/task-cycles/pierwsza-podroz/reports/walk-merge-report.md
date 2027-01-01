# Walk of the built game after the merge of main

**Status:** done, no fault found.

Head `eab630da1`, built with `npm run build`. Windows 11, headless Chromium of the pinned playwright-core, one browser, through `heavy.py --free 6`, the local game over HTTPS through `tests/browser/local-game.mjs` (14 GB of memory and 51.8 GB of disk free at the start). Computer 1280x720 with the mouse, phone 360x740 with touch and taps. States were composed with the simulation's functions and sent by the ordinary save request; the journey was played live at 2x. No code, test or tracked file changed, nothing committed.

## Verdicts

| Case | What was seen | Computer | Phone |
|---|---|---|---|
| 1. Send a character on a journey from Mapy | strip „Podróż” → „Wyrusz w podróż →” → page → „Wyrusz jako Agent →” → screen of a journey, minute 0, running; on the phone the bar „Wyrusz →” stands too | pass | pass |
| 2. Drawing of the map after a few steps | about minute 60: camp, revealed tiles, one ring, the character's tile outlined; legend and the line of the tile; „Powiększ” opens (computer only, the phone layout has none) | pass | pass |
| 3. Rules panel | marks „teraz”/„potem”, fault words, legend; a rule opens and closes with „Gotowe”; another program picked and „Przełącz postać na ten program” | pass | pass |
| 4. Table of tiles | 7 tiles, six columns, every header in its place (on the phone on two rows); phone tab „Teren” | pass | pass |
| 5. Return with loot, end window | program „Idź — obóz”; „Koniec podróży”, „Postać wróciła do obozu”, „Do skrzynki: patyk …, jagoda ….”, time bar, „Restart”/„Zakończ”; „Zakończ” leads to the character | pass | pass |
| 6. „Nakarm” on „Las — wykrot” | card „Wyślij na wyprawę” with the mage warning; row of the fed „Rysica”/„Rysiątko” at 100 % from minute 0; a run with 5 × suszone mięso and „Nakarm”, „Idź — podopieczni”: five feedings in the chronicle, then „brakuje 1 × suszone mięso”, the satiety falls after (85 % / 82 %) | pass | pass |

**Console:** no error and no `uncaught` or `saved-game-load` line in either layout. On the computer, four WebGL driver warnings „GPU stall due to ReadPixels” (a message of the browser).

**Measure** (`phone-measure.js` on the screens photographed): no sideways scroll of a page, no text over its frame, and on the phone no touch area under 48 px. The only frames that scroll sideways are the strips of the regions on Mapy (`div.region-scroll`), which may.

## Faults

None.

## What was not checked

- A journey ending in death; the lands Pustkowie and Martwa strefa; a journey farther than 1 tile from the camp; a long table of tiles.
- The „Wynieś” list was set in the composed state, not through the screen.
- „Las — wykrot” with a character that can skin animals, and with the map unsolved.
- Motion of the scene from frames, and the name of the renderer; the screenshots show the drawn scene.
- Mail, the test server, the tests of the repository (not asked).

## Working copies

The walk script, its probe, log and screenshots stood in `.runs/walk-merge/`: removed. No screenshot is kept. The local games of the walk ended with the script. A `local-start.mjs` process of another worktree (`kolejne-mapy-kucharza`) was running and was left alone.

## Unread material

- `guidelines/` (no code changed); the plan and the task's mock-ups, so the screens were judged as a player sees them and not against the mock-ups.
- Not every screenshot taken was opened: the after-end screen of the character and some duplicates (full-page repeats) were judged by the measure and the page's text alone.

## Searches not found or unclear

- `loop2-play` does not say that a journey puts into the chest only what the program's „Wynieś” list names; a composed program with an empty list returns „Do skrzynki nic nie trafiło.”
- `loop2-play` does not say that a composed backpack must keep every item key; one that holds only the item given is refused as `shape`, and the game then shows the state with no map run.
