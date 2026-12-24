# Report - executor of slice 3

**Status:** done with concerns (one skill file, outside the slice's Change, still states the removed `CREATURE_FIGURES`).

## Commit and files
Commit `072606f8` "feat: :sparkles: give each animal a table of its movements" (7 files, +292 / -111):
- `src/browser/sim/data/creature-movements.ts` (+171, new)
- `src/browser/sim/data/figures.ts` (CREATURE_FIGURES and its imports removed)
- `src/browser/sim/data/movements.ts` (+ `TimedMovement<Image>`, `DescribedMovement` built on it)
- `src/browser/view/scene-movement.ts` (`movementLength` and `movementImage` read only the shared frame; `movementImage` is generic)
- `tests/view/creature-movements.test.mjs` (+93, new)
- `tests/view/scene-figure.test.mjs` (wolf test and the CREATURE_FIGURES cell cases removed)
- `guidelines/coding-content-data.md` (+1 row in the table)

The test removals follow from the Goal ("CREATURE_FIGURES goes with its tests", spec choice 1). The line `decision: D-711 "An animal moves by a description of its own..."` of the removed test now stands in the new test.

## Checks
- Failing run first, with a stub table: `npm run build` exit 0, then `node --test --test-concurrency=2 tests/view/creature-movements.test.mjs`: 3 of 5 failed (missing rows, `fall` and `runIn` undefined), 2 structural ones passed vacuously on the empty table. The exit code was not recorded, the output was piped.
- `npm run typecheck`: exit 0
- `npm run build`: exit 0
- `node --test --test-concurrency=2 tests/view/creature-movements.test.mjs tests/view/scene-figure.test.mjs tests/view/scene-movement.test.mjs tests/view/scene-described-movement.test.mjs`: exit 0 (81 of 81)
- `node --test --test-concurrency=2 tests/view/drawings-motion.test.mjs tests/view/drawings-list.test.mjs` (they compile users of `movementImage`): exit 0 (41 of 41)
- `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_function_and_file_size.py`: exit 0 (2 tests)
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors
- `npx eslint` on the changed TS/MJS files: exit 0
- `npx prettier --check src tests/view guidelines/coding-content-data.md`: warns only on the guideline file. The base version fails the same check (exit 1 on HEAD before the commit), and the gate's Prettier check covers TS/JS only.
- Typecheck and build ran directly, not through the queue, as the handoff says (it prevails over the plan's Checks). Full `npm test` not run.

## Own-work check
Requirement most likely missed: task To do 4, a bite that takes no health looks different from one that takes it, and each thing done has its own movement. One-off `node -e` over the built table: within each creature the only rows with equal images are `runIn` and `runOff` (on purpose: both are the run cycle). Lengths: actions 400 ms, fall 350 ms, blownOff 300 ms, run cycle 640 or 800 ms per loop at the 160 ms beat.
Not checked: how the rows look in motion. Nothing draws them until Slice 24; the frames were chosen from still previews of the sheets.

## Walk
The change alters no behaviour a user sees: the game does not show the rows. The walk for To do 4 is left to Slice 24, as the Goal says.

## Choices (way rejected, cost if wrong)
- One builder `rowsOf(runFrames, {windUp, strike, bared})` for the three animals. Rejected: 33 literal rows. Cost: when slices 4 and 5 give one animal a different shape for a row, that row becomes a parameter or a per-animal override.
- An image is `{ sheet, frame, shift?, beats? }`, with `sheet` a key of the creature's own sheets, so another animal's picture cannot be named. Rejected: `PictureCell` with a `picture` object. Cost: the new sheet of slices 4 and 5 has to be a key of `SceneCreatureSheets`.
- `shift.forward` is the way the creature faces, as for characters.
- Row names: `bite`, `biteHeldOff`, `dodge`, `hurt`, `lostTurn`, `threat`, `balanceLost`, `fall`, `runIn`, `runOff`, `blownOff`.
- Stand-in poses until the new sheets: hurt, lost turn, loss of balance and blown off reuse death frames 0 and 1; dodge uses run frames. The bear's threat uses death frame 0 and bite frame 1 (no head-low bared frame in its bite sheet). The wolf has bite frames 3 and 4, the fox 2 and 1.
- `still`: the strike for a bite, the recoil for a bite held off, the lying frame for a fall.
- The test expects the fall of the wolf to last 350 ms and the fox's run cycle 640 ms: starting values from the Goal and D-319, so tuning them changes the test.

## Other places that state what changed
Searched `CREATURE_FIGURES`, `creature\s+figure`, `animals\s+that\s+take\s+from`, `plays\s+no\s+movement` over git files without `.the-way`, and `animal` in `src`, `guidelines`, `README.md`, `foundations/part_map.md`, `scripts`, `balance`.
- Changed (in my Change): the header of `figures.ts` ("each character and animal").
- Named only, outside my Change: `.claude/skills/loop2-scene-art/SKILL.md:271-275` and its twin `.agents/skills/loop2-scene-art/SKILL.md:271-275`. Both say "An animal is a row of `CREATURE_FIGURES`" with the wolf's `upright` and `leaning` torsos, and that the page gives a creature no row. Now an animal is a row of `CREATURE_MOVEMENTS` in `creature-movements.ts`; "the scene plays no movement of a creature yet" stays true until Slice 24.
- `figures.ts` header and `Figure` type still allow a figure with fewer parts and `drawnFacing: "left"`. No figure of the game uses either now; only the tests' `BODY` and `drawnLeft` figures do. The type and `scene-figure.ts` were left as they are.
- No repeat of code taken over.

## Working copies
`.runs/executor-3/` (sheet previews, logs) in the worktree, removed. A `.runs/executor-3/base-cd.md` copy was in it too.

## Reaches beyond the dispatch
- `.claude/skills/loop2-scene-art/SKILL.md` (AGENTS.md asks for it before changing a movement of a figure).
- `foundations/decisions.md` D-720, D-830, D-831, D-832, D-833 (they stand between D-711 and D-834 in the range read; used for the threat, the held-off bite and the loss of balance).
- `src/browser/sim/data/creatures.ts` (head) and the four sheets of each animal, to choose frames.
- `tests/view/scene-movement.test.mjs` (head), `tests/view/png-pixels.mjs` (head).
- `.the-way/task-cycle/change/slice.md` and the start of `walkthrough.md`.

## Unread material
`walkthrough.md`: read only its first 80 lines (the change has no walk). `ui_check.md`: not read, no screen changes. Everything else the handoff names was read; D-834 was read whole.

## Searches not found or unclear
none
