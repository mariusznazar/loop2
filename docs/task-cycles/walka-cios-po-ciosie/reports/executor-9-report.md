# Report - executor of slice 9

**Status:** done with concerns (one thing slice 11 has to add, under Problems).

**Commit:** bb629667 feat: draw the spells of a fight and the signs of the effects that last

**Files** (added / removed lines):

- `README.md` 1 / 1
- `assets/sprites/fight-signs.png`, `assets/sprites/fight-spells.png` new, binary
- `guidelines/coding-content-data.md` 1 / 0
- `src/browser/sim/data/fight-effects.ts` 193 / 0, new
- `tests/view/fight-effects.test.mjs` 119 / 0, new
- `tests/view/icons.test.mjs` 2 / 0

## What stands in the data

`src/browser/sim/data/fight-effects.ts` holds two tables.

- `SPELL_PICTURES`, by the action: `castFrom` (pixels ahead of the caster's middle and above its line), `steady` (does not flash) and `flash` with `startsAtMs`. Each picture is a `TimedMovement` with a `picture` and an `anchor`, so `movementImage` and `movementLength` of `src/browser/view/scene-movement.ts` time it.
- `EFFECT_SIGNS`, by the kind of the lasting effect: stun is stars going round the head, burn is fire on the back, slow is ice at the feet.

A spell's place is `way` (0 at `castFrom`, 1 at the middle of the creature, more beyond it) and `up` (share of the creature's standing height, for the creature's end). A point on the way lies on the line between the two ends. A sign's place is `along` (0 the nose, 1 the tail) and `up`. The rows are drawn with the caster on the left and are to be mirrored otherwise.

| Spell | Without the flash | Flash, from |
|---|---|---|
| Iskra | glint at the hand, jagged thread with a star, splinters | rays, 300 ms |
| Podmuch | curling strokes with leaves, through the creature and past it | bright crescent, 150 ms |
| Zawierucha | funnel turning round the creature | widening ring, 100 ms |
| Żar | ball of fire over the head, falls, bursts into flames | tongues, 250 ms |
| Szron | spikes of ice running along the ground to the legs | snowflake, 150 ms |

Each steady picture lasts 400 ms, as its cast movement does. The flashes last 100 or 150 ms. Every cell of a spell is 48 x 40 px, a sign's 28 x 16.

## Checks

| Command | Exit code |
|---|---|
| `node --test --test-concurrency=2 tests/view/fight-effects.test.mjs`, with both tables empty (written first) | 1, all 6 tests failing at an assertion |
| `npm run typecheck` | 0 |
| `npm run build` | 0 |
| `node --test --test-concurrency=2 tests/view/fight-effects.test.mjs tests/view/icons.test.mjs` | 0, 59 pass |
| `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_sprite_file_content.py` | 0; again after the last change of a picture: 0 |
| `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py` | 0; again on the final files: 0 |
| `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_simulation_isolation.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `npx eslint` on the new `.ts` and the new test; `npx prettier --check` on them and `icons.test.mjs` | 0 |

Typecheck and build ran outside the queue, as the handoff gives. `tests/view/scene-pictures.test.mjs` was run too, before the last change of colours: 0.

Not run: the full gate (CI on the request is the gate); `flashes.mjs` and a browser, since nothing in the game shows these pictures before slice 11. No command ran longer than 15 minutes.

## The three checks of the skill

The pictures and the scripts that made them are in `docs/task-cycles/walka-cios-po-ciosie/reports/executor-9-pictures/`. The scripts name their old place, `.runs/executor-9/`. The films show one image for each 50 ms side by side, a row for each spell.

1. **Scale** (`sheet-frames.mjs measure`). Mage 22 x 34 px, wolf 62 x 32. Steady pictures at their fullest: Iskra 39 x 15, Podmuch 44 x 28, Zawierucha 44 x 37, Żar 32 x 21, Szron 41 x 30. The largest flash is 47 x 37. Signs: 23-27 x 12-14.
2. **Colour** (`contrast.mjs`; snow `#bccae5`, dark trees `#0b5940`, two colours of the wolf, one of the bear, one of the fox). Every steady picture and sign has an outline of 5.9:1 to 8.2:1 on the snow and a light fill of 3.3:1 to 6.0:1 on the trees. Weakest on a creature: the fire on the fox, fill 1.0:1 to 1.5:1, outline 3.7:1. Iskra was first orange and hard to see on the fox at 1x, so it became yellow (1.9:1 to 2.6:1, outline 3.6:1).
3. **Cover**: `layers.png` (`preview.mjs`: campfire, mage, bear, spark and the three signs on top, laid by hand near their places) and the films with the wolf, bear and fox on snow and the bear on the dark ground of the lair. On the bear the three signs do not cover each other; all three at once on the wolf or the fox were not laid. In the films no steady picture covers the caster's face, after Podmuch's start was moved ahead of the hands. The final layer order is slice 11's.

## Own-work check

The requirement most likely missed: a spell is known with its flash left out (D-833).

- `measure.mjs` compared the silhouettes of the steady pictures, every cell of one spell against every cell of another. The largest shared share of any pair is 0.46 (Żar and Szron, which differ in colour, place and direction); the others are 0.44 or less.
- The mean relative luminance of a steady picture stays between 0.11 and 0.29 and changes by at most 0.08 from image to image. The flashes stand at 0.62 to 0.74.
- I looked at the films of the steady pictures alone and at the still images for reduced motion, and could tell all five apart. That is the maker's own judgement.

**Walk:** the slice alters nothing a user sees in the running product, since no code of the view reads the new file yet. Slice 24 takes the walk for To do 3 and 8.

## Reaches beyond the dispatch

- `src/browser/sim/data/movements-fight.ts`, `movements.ts`, `figures.ts`, `creature-movements.ts`, `held-things.ts`, `scene.ts` and `creatures.ts`, whole or in part: shapes of the data, timing of the casts, places of a fight.
- `src/browser/view/scene-movement.ts` and `scene-figure.ts` in part, `scene-pictures.ts`: how a movement is timed and a figure laid.
- `src/browser/sim/combat-spells.ts` in part: which actions are spells and which effects last.
- D-271 (to the start of its Verification), D-315 and D-317 in `foundations/decisions.md`: the skill names them.
- The section on the style of the mage and the wolf in `guidelines/styleguide-browser-view.md`, which the skill names, and `src/browser/AGENTS.md`.
- `reports/executor-6-hands.mjs` and the start of `reports/executor-6-compose.mjs`, for how an earlier sheet was composed; the handoff does not name them.

## Working copies

`.runs/executor-9/` held the scripts, grids and previews; removed before the return. What the report needs is in `reports/executor-9-pictures/`.

## Other places that state what changed

Searched `held-weapons`, `held-things`, `creature-movements` and `movements-fight` over the README, guidelines, foundations, tests, scripts, src and the skills, to find where a sprite or a data file of this kind is listed. Found and changed: point 2 of `README.md`, `PACK_OF_SPRITE`, the table of `guidelines/coding-content-data.md`. No other list found. No code was taken over.

`.claude/skills/loop2-scene-art/SKILL.md` says nothing of adding a picture of a spell or a sign; it is outside this slice's *Change* and only named here.

## Unread material

- `tests/view/icons.test.mjs`: about the first 29 KB and lines 735-924 read, not the rest; two rows of its table added.
- `README.md`: only parts of point 2.
- `guidelines/testing.md`: the end of the list "Where in code", and possibly a few lines at the cuts between the parts I read.

## Searches not found or unclear

- The size of a creature's standing figure: no data hold it (see Problems).

## Choices

- Places as shares of the way and of the creature's body. Rejected: fixed pixels, which would put the stars inside the bear or far above the wolf. Cost if wrong: the numbers of the rows change.
- `castFrom` as pixels in the row, chosen from the measured hands of both characters in the cast. Rejected: the name of a hand, which needs the view to work out the hand's place. Cost: a changed cast movement needs this number looked at again.
- `startsAtMs`, so a flash falls at the hit or the release. Rejected: a flash from the first moment.
- Flash rows carry a `still` that is never read, so that both pictures share `movementImage`.
- Tests beyond the plan's: no drawing shared inside one spell or between signs, the still image exists, the steady picture's lightest pixel is darker than the flash's, spells play once and signs repeat.
- The grids are not kept in the repository, as with the held weapons; `compose.mjs` stands beside this report.

## Problems

- **For slice 11:** the shares `up` and `along` need the box of the creature's standing figure, and no data hold it. `SCENE_CREATURES` gives only the frame, which has empty rows. Measured from the first idle frame, right and bottom edges not included: wolf x 1-63, y 0-32 of 64 x 32; bear x 2-62, y 11-60 of 64 x 64; fox x 7-63, y 17-48 of 64 x 64. Slice 11 has to add these to the data, for example beside `SCENE_FIGHT.sink`, or read them from the picture.
- The signs were judged on creatures in their standing frame only, not in the poses of a lost turn, a bite or a fall.
