# Executor report - slice 24

Status: done. The game shows the real turns of a fight; the walk found no fault that needed a repair.

## Files and commits

- `bb5c54a9` refactor: move the readings of the scene out of its host. New `src/browser/view/scene-readings.ts`, `src/browser/view/scene-host.ts`, a row in `guidelines/coding-browser-module.md`.
- `a0e03776` feat: show the real turns of a fight in the scene of a map run. `scene-readings.ts`, `scene-host.ts`, `src/browser/view/scene-memory.ts`, new `tests/view/scene-host-fight.test.mjs`.

Lines now: `scene-host.ts` 700, `scene-memory.ts` 781, `scene-readings.ts` 114.

`scene-memory.ts` is not in the plan's *Change* line; it takes the new optional time `late` (below).

## What was made

- At each reading `createReadings` asks `encounterTurns(state)` and hands the answer to `advanceMemory`, `noEncounter` included. No frame asks.
- After what runs is ended (screen left, a covering window, a change of reduced motion) the readings take the last state again at once, also at a stop. The reading says how long the scene has gone on since that state (`late`), and the plan takes it off the time left, so the plan made anew still ends when the fight does.
- `encounterTurns` runs inside the guard of the scene, so an error in it stops the scene and not the game.

## Choices

- Moved out of the host: the readings. The addition would have brought `scene-host.ts` to 801 lines. Rejected: moving the page part (`pageSurroundings`), which changes the imports of `app.ts` and of two tests outside the *Change*.
- The reading is taken inside `endRuns`, not only at the return to the screen. Rejected: waiting for `take`, which returns early on the same state and events.
- `late` among the times of a reading. Rejected: reading again with the time of the last reading, which would put the new plan's start in the past.

## Checks

First, with the test written and the code not: `node --test tests/view/scene-host-fight.test.mjs`, exit 1, all 10 fail by assertion.

| Command | Exit code | Result |
|---|---|---|
| `npm run typecheck` | 0 | |
| `npm run build` | 0 | |
| `node --test --test-concurrency=2` on `scene-host-fight`, `scene-host`, `scene-host-failures`, `scene-host-page`, `scene-view`, `scene-timeline-fight`, `scene-fight-end`, and also `scene-memory-fight`, `scene-memory` | 0 | 176 pass, 0 fail, 0 skipped |
| `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 pass |
| `python the shared queue script of the main checkout -- npm test -- tests/quality/test_quality_invariants.py` | 0 | 8 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `npx eslint` on the four TypeScript and test files | 0 | |
| `npx prettier --check` on the same files and the guideline | 0 | |

- Not run: the full gate, as the handoff says.
- The last typecheck and build ran directly and not through the shared queue, with 12.4 GB of memory free.
- Nothing under `src/browser/sim/` changed, so no isolation test was run.

### Cost of a reading in a fight

Five minutes passed on a fresh state, Node on this computer, 500 warm samples each:

| Fight | Median | 99th percentile | Largest |
|---|---|---|---|
| forestDeep, 5 turns | 0.97 ms | 1.9 ms | |
| forestLair, 9 turns | 1.13 ms | 2.5 ms | |
| forestRavine, 9 turns | 1.45 ms | 6.2 ms | 18.3 ms |

The first, cold call took 1.4 to 3.0 ms. The number was not measured in a phone's browser.

## Own-work check

- Requirement most likely unmet: after an interruption the turns must share the whole time of the fight as without one, and a fight whose attack is a discovery must start its turns after „Wznów”. Check: three interruptions, each in the middle of a fight after two lengths of absence and at the attack's own discovery stop. All pass.
- Four mutations of the new code, each caught: no reading after ending what runs (6 tests fail), no `late` (3 fail), no rectangle to the stage (4 fail), no turns at `noEncounter` (1 fails).

## Walk

The change alters what a user sees. Where: Windows 11, headless Chromium through playwright-cli 0.1.22, NVIDIA RTX 3070 Ti by ANGLE D3D11, local starts `https://127.0.0.1:55886` and, for the cases "held off" and "first blow", `https://127.0.0.1:56301`; made-up account at `example.test`. Computer 1280 × 720 px, phone 360 × 740 px with touch. The clock of the page was held and a screenshot of the scene taken every 100 ms (20 ms at 16×). The chronicle was read from the page. What the picture shows was judged by eye from the screenshots; nothing else measures it.

### What I did not check

- An attack in which the creature stands on the mage's left. No case brought it about.
- A program changed while the map would be solved first (To do 2, the last case of Q2).
- An encounter in which burning kills the creature.
- „Ucisk” with a poultice; seen with a bandage only.
- Real, unheld time: smoothness was judged from frames 100 ms apart, not on a stream of frames.
- A second browser and a real phone.
- 8× as a case of its own; 1×, 2×, 4× and 16× were seen.

### Cases

| Case | By what | Verdict |
|---|---|---|
| 2: run-in of 300 ms, then the turns in the order of the fight, the last ending with it | seven fights at 1×: wolf, bear, fox | right; each blow in the order of its chronicle |
| 2: „Rozbłysk” lets the character begin | wolf, branch on | right, the first act is „Iskra” |
| 2: few turns begin with the threat | fox, 2 turns; bear, 2 turns | right |
| 2: turns too short are passed over | fox, 40 turns at 1×; wolf at 16× | right, both threaten to the end |
| 2, 7: attack that is a discovery | wolf undiscovered | right: the wolf stands, the camera stays far, turns and camera start after „Wznów”; the same after leaving the screen at that stop and coming back |
| 2: pause and a change of pace in the fight | 1×, 2×, pause, 4× | right: the pause is still and grey, no blow plays twice |
| 2, 7: coming back to the screen and loading in the middle of a fight | „Siedziba” and back; reload | right: creature in its place, camera close at once, the turn that falls at that moment |
| 2: program changed in the pause | rule „Kopnij” deleted after the first turn | right: the remaining turns show „Iskra” where kicks stood, and the chronicle agrees |
| 2, 7: map solved before the end of the fight | wolf, 3 minutes left | right: threat, no blow, camera back with the effect |
| 3: actions of the character | „Uderz” with five weapons, „Kopnij”, „Odskocz”, five spells, „Ucisk”, „Załóż” | right: each differs, each weapon has its drawing, four of them break in two and the hand is empty after; none covers the face |
| 3: signs of lasting effects | stun, fire, frost on the bear; fire on the fox and wolf | right: they go when the chronicle says and at the end of the fight |
| 4: bite, dodge, hurt, lost turn, threat, fall, departure | the same fights | right; blown off by „Podmuch” differs from running off |
| 3, 4: a bite that takes no health | wolf against shield and dodge | right: another movement of the creature and of the character than a bite that hurts |
| 4: the fall | defeat; defeat in the minute the map is solved | right: falls where it stood and goes with the fight; at the solving it lies on the last picture |
| 4, 7: death in the fight | bear | right: last blow, then the fall, the camera back with it |
| 7: camera closer and back, centred between the two | all fights | right, the way there and back is even from frame to frame |
| 7: both sides whole in the frame and covered by nothing | one fight on each of the 24 maps with attacks, at 360 px | right on all 24; bush, flower and tree stand behind the figures |
| 7: frost and badge do not move with the camera | cold wolf fight; badge of the discovery | frost right. The badge was seen only with the camera standing, so its part is unchecked in the browser |
| 8: at most three flashes in a second, never the whole scene | flashes counted in Node on the scene's own things over real fights of „Iskra” only, three maps, paces 1× to 16×; flashes seen in the screenshots | right: at most 3 in any second, and they cover the creature only |
| 8: reduced motion | wolf | right: one still picture for each action, no threat before them, no flash, the camera stands |
| phone layout | `.claude/skills/loop2-play/phone-measure.js` at 360 × 740 | nothing scrolls to the side, no text over its frame, no touch area too small |
| side observation | whole run | no console errors; nothing in the saved console with `scene-not-drawn` or `uncaught` |

Side observations, no fault by the spec:

- The sign of a stun, of fire or of frost stands from the start of the character's action, so the fire burns on the animal some 100 to 200 ms before „Żar” reaches it. The spec says "from the action that leaves it" and `tests/view/scene-fight-frame.test.mjs` holds it so. It may read as an effect before its cause; whether to start it when the spell lands is the human's to judge.
- At 16× the camera starts towards the fight and turns back after a small part of the way. To do 7 allows it.

## Other places that state what changed

- Now false, outside the *Change*, left as it is: `.claude/skills/loop2-scene-art/SKILL.md:288` and `.agents/skills/loop2-scene-art/SKILL.md:288`, "The scene plays no movement of a creature yet".
- To check with the slice that settles the texts: `guidelines/styleguide-browser-view.md`, "The screen of a map run", names the cloud of the scuffle among the layers of the scene and as the file of the dust of a miss. I did not check whether the scene still draws it.

## Concerns

- After an error stops the scene, the reading at the next entry may use a state up to about 200 ms old, so the plan of a fight may end that much late. Rare, left.
- `tests/view/scene-host-fight.test.mjs` repeats a small part of the setup of `tests/view/scene-host.test.mjs`.
- The remembered flashes do not go over a restart of the map run (concern 6 of slice 20).

## Reaches beyond the dispatch

- `foundations/decisions.md`: the binding parts of D-316, D-317, D-322, D-555, D-831, D-833, D-835.
- `reports/executor-20-report.md`, and a search for "Slice 24" in the other reports.
- `src/browser/sim/` and `tests/` sources, to make the states of the walk.
- `guidelines/styleguide-browser-view.md`: only "No value in place of a design token" and "The screen of a map run", read after the code; `AGENTS.md` asks for the file before a change of `browser-view`. Nothing in the two sections goes against the change.

## Working copies

- `.runs/executor-24/`, `.playwright-cli/` and `.runs/screenshots/` of the task's worktree: scripts, states, screenshots and logs. All removed. The local starts were stopped.
- Kept: `reports/executor-24-walk/`, the contact sheets of the walk and the scripts that made its states and numbers; `.runs/checks/walka-24-*`, the console and the last entries of the chronicle of each case. No screenshot was pushed to the repository of screenshots.

## Unread material

- `guidelines/styleguide-browser-view.md`: all but the two sections named above. The handoff does not name the file.

## Searches not found or unclear

- The plan's *Change* leaves out `scene-memory.ts`, though the time left of a fight is counted there.
- No decision or skill gives a way to make a creature attack from the left in the running game.
