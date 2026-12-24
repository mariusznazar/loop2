PASS bb629667

Range `1e867923..bb629667`, `git rev-parse HEAD` at the head, tree clean.

## Findings

### Critical

None.

### Important

None.

### Minor

1. **The places cannot be worked out from the data alone.** `src/browser/sim/data/fight-effects.ts:12-20`: `up` and `along` are shares of the creature "standing", but no data hold the box of the standing figure; `SCENE_CREATURES` gives only the frame. Bear and fox have empty rows in theirs, so a consumer that takes the frame for the body puts the stars and the fire too high. The executor names this under Problems. I measured the boxes again with `sheet-frames.mjs measure` and they agree with its numbers (wolf x 1-63, y 0-32; bear x 2-62, y 11-60; fox x 7-63, y 17-48). Nothing reads the file yet, so nothing is broken now. Slice 11 has to be handed this, or it will guess.
2. **`startsAtMs` does not say what happens in a shortened turn.** `fight-effects.ts:43-46`: the field is milliseconds of the unshortened movement. `movementImage` shortens a movement by share when a turn gives it less time (`src/browser/view/scene-movement.ts:105-124`). A consumer that takes the number as it stands would start the flash of „Iskra” (300 ms) after the cast has ended, wherever the turn gives 300 ms or less. The slice that plans the flashes has to scale it by the same share. One sentence in the comment would settle it.

## Judged against the requirements

- Five spells each have a steady picture and a flash, three effects each have a sign, and no blow, kick or dodge has a row. The kinds of effects are held by the type too (`Record<LastingEffect["kind"], …>`), and the only code that records an effect, `leftOn` in `combat-spells.ts`, takes its kind from the data.
- Known without the flash (D-833): I looked at the executor's films of the steady pictures on wolf, bear and fox and at the still images. The five differ in shape, path and place, not in colour alone: thread, strokes, funnel, falling ball, spikes from the ground. This is a judgement by eye.
- The signs differ in shape and place: head, back, feet. The fire on the fox is the weakest, near in colour to the fur; its outline and its flames above the back keep it readable.
- Size: cells of 48 x 40 and 28 x 16, under 64 x 64. A flash is far below the 21,824 px of D-317 at twice the size too (48 x 40 x 4 = 7,680 px).
- No name of a creature in the data. No exception from the light of the scene added (D-315).
- Coding guidelines: only files of the simulation are imported, and only as types; no clock; no silencing comment. The row in `guidelines/coding-content-data.md` agrees with the file. No reserved choice is taken. No invariant test is changed.
- No code made for the input of a test found.
- Other places that list such files: I repeated the search by `held-weapons`, `held-things` and `held-bandage`. README, `PACK_OF_SPRITE` and the table of the guideline are the lists, and all three are changed. The remaining hits are tests and code of the held things. The scene's own list of pictures is slice 11's.
- The executor's own-work check aims at the weakest requirement. Its judgement that a user sees no change is right: nothing in `src` imports the new file.

## Trust boundary: `assets/sprites/`

- Both files as committed hold IHDR, one IDAT and IEND and nothing else. Every CRC is right, nothing follows IEND, the compressed data end where the pixels end, with no bytes over. Alpha is 0 or 255, and no fully transparent pixel hides a colour. Probe: `reports/review-slice-9-chunks.py`.
- Crafted input: the refusal test ran at this head and passed. It puts a PNG with a text chunk and a file that is no PNG before both builds. The slice does not change the check.

## Declined to judge

- How the pictures look in the running scene, their layer order, their mirroring and the signs on the poses of a lost turn, a bite or a fall: nothing shows them before slice 11, and slice 24 has the walk.
- The limit of three flashes in a second: the plan of flashes is another slice's.

## Checks

| Check | Result |
|---|---|
| `python .runs/review-slice-9/chunks.py` | 0 |
| `node --test --test-concurrency=2 tests/view/fight-effects.test.mjs tests/view/icons.test.mjs` | 59 pass, 0 fail |
| `npx eslint` on the new `.ts` and test | 0 |
| `npx prettier --check` on them and `icons.test.mjs` | all formatted |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| heavy.py `npm test -- tests/invariants/test_sprite_file_content.py` | 0, 6 tests |
| heavy.py `npm test -- tests/quality/test_function_and_file_size.py` | 0, 2 tests |
| `npm run typecheck` | 0 |
| `node .runs/review-slice-9/mutate.mjs`: the new test against seven broken forms of the data, in a copy | baseline passes, all seven fail |

The seven: a spell under another action's name, a cell shared by two spells, a flash equal to the steady picture, a missing sign, a cell past the file, a sign that plays once, a wrong width of a cell. Script: `reports/review-slice-9-mutate.mjs`.

Not run: `npm run build` as a check of its own (the sprite test builds the game in a copy of the tree); a browser and `flashes.mjs` (nothing shows the pictures yet); the full gate (excluded by the handoff). The contrast numbers of the executor and its shares of shared silhouette were not measured again. No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/view/scene-movement.ts` (`movementLength`, `movementImage`), `movements.ts` (`TimedMovement`), `movements-fight.ts` (the casts), `scene.ts` (`SCENE_CREATURES`, `SCENE_FIGHT`): how the rows will be timed and placed.
- `src/browser/sim/combat-spells.ts`, by search: which effects can be recorded.
- `guidelines/coding-content-data.md` and `src/browser/AGENTS.md`: the kind of the new file.
- `tests/invariants/test_sprite_file_content.py`: what the refusal covers.
- The executor's pictures and scripts in `reports/executor-9-pictures/`.

## Working copies

`.runs/review-slice-9/` held the scripts, the logs and the copy `m/` for the broken forms. Removed before the return, nothing left.

## Unread material

- `guidelines/testing.md`: read in seven consecutive parts that together cover the file.
- `.claude/skills/loop2-scene-art/SKILL.md`: lines 1-195 and 380-412, as the plan gives.
- D-271, D-315 and D-317 were not opened; I relied on what the dispatch, D-833 and the skill say of them.

## Searches not found or unclear

- Data with the box of a creature's standing figure: not found (Minor 1).
