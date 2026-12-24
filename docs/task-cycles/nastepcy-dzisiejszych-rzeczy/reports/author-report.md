# Author report: part one, the variants

**Status:** done

Part one of the task, items 1 to 4. Nothing in the game, no code of the drawings page, no foundation entry and no README line changed. The branch was not pushed and no request was opened. This report ranks no variant.

## Commits and files

- `55df8c37` the fifteen variants
- `4e7b1921` corrections after the first look on every landscape
- `458ed7c0` new colours of the dust

24 new files under `assets/sprite-variants/things/`: 18 PNG and 6 `variant.json` (1 line each, +6/-0). `stick`, `berry`, `moss`, `dust` and `campfire`, each with the labels `1`, `2`, `3`.

## The variants

Sizes in pixels of the scene. Today's sizes: sticks 22 x 13, bush 29 x 27, moss 12 x 9, dust 16 x 16 in 8 frames, campfire 32 x 32 in 4 frames.

| Thing | Label | What is drawn | File |
|---|---|---|---|
| sticks | 1 | three sticks thrown across one another | 22 x 14 |
| sticks | 2 | one fallen branch with its forks | 24 x 14 |
| sticks | 3 | a bundle on its side, bound with a cord, cut ends to the left | 22 x 13 |
| bush | 1 | a full round bush closed down to the ground, single berries | 29 x 27 |
| bush | 2 | open bare branches from one root, bunches of berries at the tips, few leaves | 31 x 27 |
| bush | 3 | three separate heads of leaves on bare stems, single berries | 29 x 27 |
| moss | 1 | one swollen cushion with spore stalks | 14 x 11 |
| moss | 2 | a flat mat that creeps out in lobes | 16 x 10 |
| moss | 3 | upright shoots with bristling leaves | 14 x 12 |
| dust | 1 | one billow that swells, rises and shrinks away upward | 16 x 16, 8 frames |
| dust | 2 | a low roll that runs out to both sides along the ground | 16 x 16, 6 frames |
| dust | 3 | puffs flung up and apart from a low mound, clods of soil falling back | 16 x 16, 7 frames |
| campfire | 1 | a ring of cobbles round crossed logs | 32 x 32, 4 frames, full and low |
| campfire | 2 | logs leaned into a cone, wedged by four stones | 32 x 32, 4 frames, full and low |
| campfire | 3 | logs laid square on a bed of flat slabs | 32 x 32, 4 frames, full and low |

How they were drawn: a pen script of mine filled empty grids of letters (`author-probe/art.mjs`, `author-probe/pen.mjs`; the grids are in `author-probe/grids/`), and the skill's `grid.mjs to-png` made each PNG. No script reads a picture as a source. I did look at the present pictures as grids and as images first, for their size, outline and number of colours.

## Facts for the request

- **Against today's pictures** (`author-probe/numbers.txt`): no variant shares a colour with the picture it would replace, and no filled pixel equals the pixel of today's picture at the same place. For the dust and the campfire the pixel comparison is of the first frame. This does not replace the comparison by an agent who did not draw them.
- **Room.** With the size and the place of each set put into the data and the centre kept, all 6 tests of `tests/view/scene-props.test.mjs` pass for label 1, 2 and 3 of the sticks, the bush and the moss.
- **Small flame.** In all twelve frames the low file differs from the full one only where the full one has a flame pixel; no new colour; stones, logs and pit are the same in every frame.
- **Embers** (pixels the shader takes as plain red), full / low, frames 1 to 4:
  - campfire 1: 65/16, 91/18, 85/16, 87/18
  - campfire 2: 59/14, 85/16, 77/13, 101/18
  - campfire 3: 44/14, 73/18, 67/15, 68/16
  - All three glow in the game with full and low flame, with no change of code.
- **Out.** The first full frame in grey was looked at for all three on every landscape checked; each still shows its stones and wood.
- **Length of the dust** in the game, at most 300 ms: 37.5 ms a frame for label 1, 50 for 2, 43 for 3. In a fight every frame takes 160 ms, so the cloud repeats after 1.28 s, 0.96 s and 1.12 s (today 1.28 s).
- On the drawings page at a window 1280 px wide the third variant is cut at the right edge and its row scrolls sideways; that is how the page works today.

### The dust: numbers and image (D-415)

All three labels have the same colours: rim `#4c3b32`, seam `#9c8a78`, body `#cbbca8`, light `#eee4d3`; label 3 also has clods `#3b2a22` and `#7d5a3e`. Contrast from the files, before the light of the scene:

| Ground | rim | body | light | today's rim | today's body |
|---|---|---|---|---|---|
| snow `#bccae5` | 6.43 | 1.13 | 1.31 | 8.33 | 3.13 |
| Pack, trodden snow `#aebedb` | 5.65 | 1.01 | 1.49 | 7.32 | 2.76 |
| dry ground `#a97f67` | 2.99 | 1.91 | 2.82 | 3.87 | 1.46 |
| Lair, snow and litter mixed `#8d8796` | 3.05 | 1.87 | 2.76 | 3.95 | 1.49 |
| Lair, litter `#6b5141` | 1.45 | 3.93 | 5.79 | 1.88 | 1.41 |
| dead zone `#98918c` | 3.42 | 1.67 | 2.47 | 4.43 | 1.67 |
| Zbocze, snow `#bccae6` | 6.43 | 1.13 | 1.31 | 8.33 | 3.14 |
| the ridge `#6f859a` | 2.78 | 2.06 | 3.03 | 3.60 | 1.35 |
| Edge, dry grass `#b39f78` | 4.12 | 1.39 | 2.05 | 5.33 | 2.01 |

Against the commonest colours of what it stands at, `numbers.txt` has a row for every prop, both characters and the three animals.

What I judge from the numbers and the images: on snow the body and the light are close to the ground in brightness, and the cloud is read by its dark rim and its warm colour; on dark ground the light body carries it. It is seen beside the sticks, and between the mage and the wolf, the bear and the fox. The last one or two frames are a few pixels and are hardly seen on any ground, as today's.

### Images

In `github.com/mariusznazar/screenshots`, branch `loop2/nastepcy-dzisiejszych-rzeczy`. Commit `99e8bc3133e4962794f5b99726198ae81c2ab049`, address of a file:
`https://github.com/mariusznazar/screenshots/blob/99e8bc3133e4962794f5b99726198ae81c2ab049/loop2/nastepcy-dzisiejszych-rzeczy/<name>.png?raw=true`

- In four columns, left to right today, 1, 2, 3: `dust-at-sticks` (rows Las, Edge, Lair, night), `dust-in-fight` (wolf, bear, fox, wolf by night), `landscapes-phone`, `dust-phone`.
- In two columns, for each map first today and 1, under them 2 and 3: `landscapes-day`, `landscapes-day-2`, `night`, `dust-at-props`, `campfire-out`.
- Enlarged from the files: `props-enlarged`, `campfire-frames` (full, low, out), `dust-frames`.
- Zbocze, the ridge by day and the ridge by night: `slope-and-ridge`, `slope-and-ridge-dust`, `slope-and-ridge-fight` (two columns), `slope-and-ridge-phone` (four).

## The check on the landscapes (item 4)

Checked in the game on a throw-away merge, in a headless browser drawing with the card (`ANGLE (NVIDIA ... RTX 3070 Ti ... D3D11)`, still picture absent), at 1280 x 720 (scene twice its size) and 360 x 740 (once).

- Day or evening: Las, Edge, Deep, Pack, Clearcut, Wasteland, Den, Lair, Ravine, Dead zone (`f1462047`).
- Night: `forestPack3`, `wastelandDen2` (`f1462047`).
- Zbocze (`slope`) and the ridge (`slopeRidge`, by night `slopeRidge3`), which that branch drew while I worked: on a second merge, with `35ebf785`. Nothing had to be corrected there.

How it was made visible: three passes, each with all things of one label, put into the merged copy only. The copy was patched (`author-probe/patch.py`) so that one paused frame shows the fire burning, low or out, a cloud at every prop, or a fight; the pause's grey and the badge over the head were switched off by CSS. The drawing, the light, the weather and the places are the game's own.

What I corrected after looking:

| Thing | Seen | Change |
|---|---|---|
| sticks 1, 2, 3 | dark on the litter of the Lair and by night | lighter wood in all three |
| moss 1, 2, 3 | dim by night | lighter greens in all three |
| moss 2 | a smooth pill at the small size | redrawn with lobes |
| bush 2 | the bunches looked like flowers | fewer light pixels |
| dust 1, 2, 3 | too regular; then so near the wood that a cloud on the sticks looked like a log | frames redrawn, colours paler and greyer |
| dust 3 | its second frame looked like a bowl round the prop | motion redrawn |

Not checked:

- Fourteen of the 29 maps were not opened: `forestDeep2`, `forestDeep3`, `forestDeep4`, `forestClearcut2`, `forestPack2`, `forestRavine2`, `forestRavine3`, `wasteland2`, `wasteland3`, `deadZone2`, `deadZone3`, `slope2`, `slope3`, `slopeRidge2`. Each has a landscape that was checked on another map; its own layout and light were not looked at. Every landscape was checked on at least one map.
- The twelve maps of `f1462047` were not shot again after that branch moved to `35ebf785`.
- Of the maps checked, Wasteland and the Den (both maps) hold only the bush, and Edge, Zbocze and the ridge hold no moss, so sticks and moss were not seen on those grounds.
- A real miss was not played: the cloud was put into the frame by the patched copy, with the game's own drawing of it.
- In the landscapes only the second frame of the flame and of the dust was looked at; the whole motion was seen on the drawings page on Las by day.
- The craftsman was not put into the scene beside the variants; the numbers hold his colours.
- The picture band of Siedziba with an own campfire: it belongs to Q3 and part two.

## Checks run

| Command | Exit |
|---|---|
| `node scripts/drawings.mjs --build-only` on the final commit | 0 |
| `node --test tests/drawing-variants.test.mjs` on the final commit `458ed7c0`, 18 passed (`author-probe/final-variants.txt`) | 0 |
| `node scripts/build.mjs` (at `4e7b1921`) | 0 |
| `node --test --test-concurrency=2` with `drawing-variants`, `drawings-list`, `drawings-page`, `drawings-unit`, `drawings-motion` (at `4e7b1921`), 95 passed | 0 |
| `python -B -m unittest test_sprite_file_content` in `tests/invariants` (at `4e7b1921`), 6 passed | 0 |
| `node --test tests/view/scene-props.test.mjs` in a throw-away merge of `458ed7c0` with `f1462047`, sizes and places of label 1 in the data, built before; 6 passed (`author-probe/final-props-f1462047-1.txt`) | 0 |
| `node --test tests/view/scene-props.test.mjs` in a throw-away merge of `458ed7c0` with `f1462047`, sizes and places of label 2 in the data, built before; 6 passed (`author-probe/final-props-f1462047-2.txt`) | 0 |
| `node --test tests/view/scene-props.test.mjs` in a throw-away merge of `458ed7c0` with `f1462047`, sizes and places of label 3 in the data, built before; 6 passed (`author-probe/final-props-f1462047-3.txt`) | 0 |
| `node --test tests/view/scene-props.test.mjs` in a throw-away merge of `458ed7c0` with `35ebf785`, sizes and places of label 1 in the data, built before; 6 passed (`author-probe/final-props-35ebf785-1.txt`) | 0 |
| `node --test tests/view/scene-props.test.mjs` in a throw-away merge of `458ed7c0` with `35ebf785`, sizes and places of label 2 in the data, built before; 6 passed (`author-probe/final-props-35ebf785-2.txt`) | 0 |
| `node --test tests/view/scene-props.test.mjs` in a throw-away merge of `458ed7c0` with `35ebf785`, sizes and places of label 3 in the data, built before; 6 passed (`author-probe/final-props-35ebf785-3.txt`) | 0 |
| `author-probe/page.mjs`: the page of the final commit at 1280 and 360 px | 0: no gap, no console line, dust and campfire move, no scroll of the page sideways |

After `4e7b1921` only the colours of the three dust files changed. The two rows with `author-probe/final-` files are a repeat made after the first version of this report, whose runs hid the exit code behind a pipe. In the repeat `scene-props` first ended with exit code 1 on all six, before any test ran: the fresh copy had no `node_modules`, so it could not be built and the test found no `dist/`. After `npm ci` through the queue and a build it ended with 0; no picture and no test was changed between. No other check failed and then passed. No test was written: the change is pictures. Not run: `npm test`, the foundation check and the instruction check, which the handoff leaves to CI.

**Own-work check.** The requirement most likely missed was that the dust stands out from the thing it stands at. The check was a cloud laid at every prop in the game. It failed for the first colours beside the sticks; after the new ones the cloud and the wood are told apart on Las, Edge, Lair and by night.

**Walk.** The change alters nothing a player sees, since the game takes nothing from `assets/sprite-variants/`. What it alters is the drawings page, opened as in the table above.

**Breach of a limit.** The first of my runs of `page.mjs` started a browser with 5.65 GB free, under the 6 GB of the handoff: my command printed the memory and did not stop on it. Nothing failed. Later runs waited for 6 GB. The early builds ran before the message about the shared queue; later ones went through it. After the message that builds may run outside it with 5 GB free, I stopped my own build, which had waited at its start since 03:55 under the old script, and ran the last three builds directly behind a 5 GB check.

## Choices

- Frames of the dust: 8, 6 and 7, so that each motion has its own length; rejected: 8 for all, which would leave label 2 with near-empty frames. Cost if wrong: redrawing one strip.
- The campfire keeps 4 frames, as today; the small flame is drawn inside the full one, so that cutting it leaves a whole flame. Rejected: a cut by height, which leaves a flat top.
- The flame has two plain reds that glow, and an orange and a yellow that do not. Rejected: reds alone, which gave no light middle.
- The first frame of each full flame is the lowest, because it is also the picture of the fire that is out.
- Berries are red on all three bushes: today's bush shows none.

**Reach beyond the dispatch:** `scene-timeline.ts`, `scene-gathering.ts`, `scene-fight.ts`, `stage-things.ts`, `stage-finish.ts` and `tests/browser/local-game.mjs`, to know the beat of the frames, the glow and how to start the game. The merge was also made with `35ebf785`, since the landscapes branch moved on during my work and drew Zbocze and the ridge.

**Other places that state what changed:** none; the change alters nothing a file states. No code was taken over.

**Unread material:** none. The decisions the handoff names, with D-389, were read whole only after the drawing; before it I had read parts of them. The late reading changed nothing in the pictures.

**For part two:** D-373 and the test of the smaller flame in `tests/view/scene-picture.test.mjs` say the flame is cut down to the pit's black. In all three campfires a removed flame pixel shows a stone, a log, the pit or nothing, as item 1 of the task asks. The task already plans the change of both.

**Searches not found or unclear:** none

## Working copies

All stood under `.runs/author/`: the merged worktree `merge` (made twice for the check of the landscapes and again for the repeat of `scene-props`, removed each time with `git worktree remove --force` and `git worktree prune`), the clone `screenshots`, scripts and images. The whole directory was removed after this report; no server or browser of mine runs. Kept in `reports/author-probe/`: the scripts, the grids, the numbers and the outputs of the tests. `.the-way` was not filled in the merged copy, as no check there needs it. `node_modules/` and `dist/` of the task's worktree stay; git ignores both.
