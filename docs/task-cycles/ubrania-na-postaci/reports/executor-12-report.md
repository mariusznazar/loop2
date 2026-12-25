# Executor of slice 12: the dead character lies grey in what it wore

**Status:** done

## Files and commit
Commit `cff4d712` feat: :sparkles: lay the dead character grey in what it wore
- src/browser/view/scene-timeline.ts — `fallenThing` replaced by `fallenFigure`: a figure of the dress in the frames of dying (`columns.death.first + frame`), grey.
- tests/view/scene-clothes.test.mjs — death with worn items (the settlement takes the team's gear) and with none, both archetypes.
- tests/view/scene-host.test.mjs, tests/view/scene-timeline-moments.test.mjs, tests/view/scene-host-failures.test.mjs — read the figure's frame and its layers' mirroring instead of one picture's `frame` / `picture` / `mirrored`.
- 86 insertions, 35 deletions.

## Deviations from the plan
- tests/view/scene-host-failures.test.mjs is not in the slice's *Change*; five of its cases read `picture.frames` of the fallen character and failed because of this slice. Adapted (small mismatch).
- scene-picture.ts, scene-timeline.test.mjs and scene-round.test.mjs are in *Change* and needed no edit: the dress already comes from `run.character.gear`, and the two test files pass as they are.

## Checks
- Failing first: `npm test -- tests/view/scene-clothes.test.mjs` exit 1 (assertion "a figure of layers" in the new death cases), then exit 0 (12/12).
- `npm test -- tests/view/scene-timeline.test.mjs` exit 0 (37/37).
- `npm test -- tests/view/scene-timeline-moments.test.mjs` exit 1 (1 case read `mirrored` of one picture), then 0 (26/26).
- `npm test -- tests/view/scene-round.test.mjs` exit 0 (21/21).
- `npm test -- tests/view/scene-host.test.mjs` exit 1 (6 cases read `frame`), then 0 (55/55).
- `npm test -- tests/view/scene-stage-figure.test.mjs` exit 0 (25/25).
- Queue (heavy.py), build + `node --test tests/view/scene*.test.mjs tests/view/drawings*.test.mjs`: exit 1, 846/851, the 5 failures all in scene-host-failures; after the adaptation `npm test -- tests/view/scene-host-failures.test.mjs` 36/36.
- `node --test --test-concurrency=2` over end-window-game, run-screen and scene-host*: exit 0, 166/166 (run directly, not through the queue).
- `python -B .the-way/elements/common/foundation_check.py`: 1 error on my first test (a quotation not beginning a sentence of D-322), fixed, then 0 errors.
- prettier --check and eslint on the changed files: exit 0.
- Not run: the full gate (`npm test`), by the limits of this computer.

## Own-work check
Requirement most likely missed: the dead character keeps what it had where the death takes the team's gear (D-190). Check: a real death by cold settled with no resurrection use left, team's head gear asserted empty, scene layers asserted; in the game the same death shows „Wyposażenie: nic” beside the figure lying in its clothes. Passed.

## Walk (walkthrough.md)
Windows 11, `npm run local` at https://127.0.0.1:51718, headless Chromium of Playwright CLI drawing with the card (ANGLE, NVIDIA RTX 3070 Ti, Direct3D11; no still picture). States composed with the simulation and sent by the save request; Skraj lasu, death of cold in minute 1, no resurrection use left.

| Case | By what | Verdict |
|---|---|---|
| Mage with fur kaftan, fibre cap and leggings, hide shield and carrier dies: falls, lies grey in them though the death takes the gear | scene screenshots during and after the fall, run screen | pass; „Wyposażenie: nic”, figure differs from the bare one |
| Craftsman with the same items | the same | pass |
| Mage with nothing on dies | the same | pass, grey in starting clothes |
| Craftsman with nothing on | the same | pass |
| The fall is grey from its first frames; the cold layer and the end-of-run controls stand as before | screenshots | pass |
| Side observation | | nothing new seen |

Not checked: the count of fall frames, the side of the fall and the glow of Otulina in the browser (held by tests); death in a fight or of hunger in the browser; the phone layout (no layout change). Under the blue layer of a death of cold the lying figure reads blue-grey and small, and single items are hard to tell apart at 1×; the judgement of the look is the human's. The verdicts on grey and on items rest on screenshots, since the canvas gives no state to query.
Left to later slices: none of item 4's death part.

## Screenshots (D-418, D-419)
![Martwy mag w tym, co miał na sobie](https://github.com/mariusznazar/screenshots/blob/8c61d27ac031687d8b7d4d9ba3fb24ebccaae80f/loop2/ubrania-na-postaci/slice12-dead-mage-worn.png?raw=true)
![Martwy rzemieślnik w tym, co miał na sobie](https://github.com/mariusznazar/screenshots/blob/8c61d27ac031687d8b7d4d9ba3fb24ebccaae80f/loop2/ubrania-na-postaci/slice12-dead-craftsman-worn.png?raw=true)

## Other places that state what changed
Searched (git ls-files, rg -U): `fallenThing`, `frames of dying/death`, `death sheet`, `mage-death.png`, `lies grey`. None of `fallenThing` left. Changed nothing beyond my files. Named, outside *Change*:
- src/browser/sim/data/scene.ts:94-97 — says the death sheet "stands once it has played and wherever the scene shows the last image of a death"; the scene now shows the layers' frames of dying, and the sheet's row gives the count and size of frames. Also :165 and :186 speak of "its death sheet" as the frames where the character lies.
- README.md:41 — "The game still draws `mage-idle.png`, `mage-run.png`, `mage-death.png` ..." (and the craftsman's): the scene of a map run no longer draws the death sheets. README.md:32 lists them among the drawings in the scene. Expected to go with the slice that removes the obsolete sheets.
- No code taken over.

## Reach beyond the dispatch
- .claude/skills/loop2-play/compose-state.mjs, src/browser/sim/game.ts (`settleDeath`, `createCharacter`) and tests/sim/death.test.mjs (setup of a team with no use left): to compose the death.
- foundations/decisions.md D-418, D-419: named by the handoff's last sentence.

## Working copies
- `.runs/executor-12/` (compose script, four saved documents, a clone of the screenshots repository) and my logs `.runs/executor-12-*.log`: removed.
- Scripts and screenshots under `.playwright-cli/` (ignored): removed; the files Playwright CLI writes itself stay. Browser closed, local start stopped.

## Unread material
- guidelines/testing.md outside lines 1-157 and 375-392: not named by the slice. Everything the *Read* list names was read in its named ranges; `.claude/skills/loop2-play/SKILL.md` as its printed ranges gave it; `tests/view/scene-timeline-fixture.mjs` whole.

## Changed tests and their cause
The existing cases of scene-host, scene-host-failures and scene-timeline-moments read the fallen character as one picture (`frame`, `picture.frames`, `mirrored`); it is now a figure of layers (D-322, D-540), so they assert the same frame of the fall and the same mirroring on the figure.

## Searches not found or unclear
- none
