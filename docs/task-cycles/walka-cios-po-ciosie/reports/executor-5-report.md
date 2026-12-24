# Report - executor of slice 5

**Status:** done

**Commit:** 109ad7e905178163bdb5168379fe16fdcfe27f55 on `task/walka-cios-po-ciosie`.

## Files changed (added / removed lines)

- `assets/sprites/bear-poses.png`: new, 704 x 64 px, 11 frames of 64 x 64.
- `assets/sprites/fox-poses.png`: new, the same size.
- `src/browser/sim/data/creature-movements.ts`: +8 / -56. The stand-in rows (`unposedRows`) are gone, `CREATURE_POSES` holds every creature, and all three animals take `POSED_ROWS`.
- `tests/view/creature-movements.test.mjs`: +26 / -14.
- `tests/view/icons.test.mjs`: +2 / -0.
- `README.md`, point 2: +1 / -1.

The frames stand in the wolf's order: 0-1 threat, 2-3 bite held off, 4-5 dodge, 6 hurt, 7-8 lost turn, 9-10 loss of balance.

## Checks

| Command | Exit code | Note |
|---|---|---|
| `node --test --test-concurrency=2 tests/view/creature-movements.test.mjs`, before the change | 1 | seen failing for the expected reason: `bear: bite in biteHeldOff`; the case of the sheets failed too, since the bear and the fox had none |
| `npm run typecheck` | 0 | outside the queue, as the handoff says; run before the bear's frame 9 was redrawn, no code changed after it |
| `npm run build` | 0 | outside the queue; run again on the final pictures |
| `node --test --test-concurrency=2 tests/view/creature-movements.test.mjs tests/view/icons.test.mjs` | 0 | 60 pass, on the final pictures |
| `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_sprite_file_content.py` | 0 | run again on the final pictures |
| `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py` | 0 | |
| `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_simulation_isolation.py` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `npx prettier --check` and `npx eslint` on the three code files | 0 | |

Not run: the full `npm test`, since CI is the gate; a browser, since the game does not show the poses.

The memory limit was broken once: the last build and tests started at 4.9 GB free, under the limit of 5 GB, because the reading and the runs stood in one command. No run failed. The runs before started at 5.8 and 5.9 GB. The first builds and the typecheck ran in the foreground, each under half a minute, and not in the background.

No check ran longer than 15 minutes.

## The three checks of the skill

All files are in `executor-5-poses/` beside this report.

1. **Scale** (`scale.txt`). Bear, standing 60 x 49 px: poses 50-62 wide and 37-58 high, feet on row 60 in every frame, 4 rows above the bottom. Fox, standing 56 x 31 px: poses 45-56 wide and 24-44 high, feet on row 48, 16 rows above the bottom. The tallest are the bear's topple and the fox's leap. Judged: the same animal in each frame.
2. **Colour** (`contrast.txt`). The new sheets hold no colour that the animal's own four sheets do not hold (compared pixel by pixel), so nothing changes against the ground. On the snow: the bear's edge 11.21:1, its fur 4.33:1 and 2.83:1; the fox's orange and its white 1.58:1 each, as in its standing drawing, whose colours D-415 does not let the maker change. Judged: the poses are told by silhouette.
3. **Covering** (`bear-layers.png`, `fox-layers.png`: the mage, a pose, the dust on top, in their places of `SCENE_FIGHT`). The dust comes near the muzzle in the threat and the teeth stay seen. The frames are laid without the shift of their row.

For the request, in motion (D-415): `bear-motion.gif` and `fox-motion.gif`, eight rows at once, drawn from the built data. Beside them: strips of the frames `*-rows-2x.png`, the sheets `*-poses-2x.png`, and the poses on the scene `*-scene-1x.png` and `*-scene-2x.png`. The gifs step by 100 ms, so the fall, 70 ms a beat in the data, plays slower there. I looked at the strips and not at the gifs in motion.

## Own-work check

The requirement most likely missed: each pose told from the others, with the loss of balance clear of the held-off bite from its first frame. The check: every row drawn from the built data, looked at beside the bite and the fall.

- Held off: standing on all fours, the head thrown up and back. Loss of balance: thrown forward over the forelegs with the hind legs in the air, then on the back with the paws up. Their first pictures of a pose differ in 2441 of 2677 pixels (bear) and 1224 of 1279 (fox).
- A fault found and corrected: the bear's first topple looked like its bite, with an open mouth and a lifted forepaw. It is redrawn with the mouth shut, standing on the forelegs. No test catches such a likeness; it is a judgement by eye.
- Left as is: the two pictures of the lost turn differ little, the head sinking a few pixels, as in the wolf's.

**Walk:** the change alters no behaviour a user sees, since nothing in the game reads these rows yet; slice 24 takes the walk.

## Reaches beyond the dispatch

- `src/browser/AGENTS.md`, since the repository's instructions ask for it in `src/browser/`.
- The commit of slice 4 (`git show a5e7c46a`) and `assets/sprites/wolf-poses.png`, for the order of the frames and how that sheet entered `README.md` and the table of packs.
- A listing of the record's `reports/` directory; no file in it but my handoff was opened.

## Working copies

`.runs/executor-5/` in the worktree held scripts, logs and previews and is removed. Kept in `executor-5-poses/`: the scripts that drew the sheets (`kit.py`, `bear.py`, `fox.py`, `strip.py`, `zoom.py`, `look.py`, `motion.py`, `rows.mjs`; their paths name the removed directory) and `red.log`, the failing run.

## Other places that state what changed

Searched the files git tracks, line breaks included, for `wolf-poses`, `CREATURE_POSES`, `unposed`, `CREATURE_FIGURES`, `sheet of poses`, `bear-death.png` and `fox-death.png`.

- Changed: `README.md` point 2, `PACK_OF_SPRITE` in `tests/view/icons.test.mjs`, the comments of `src/browser/sim/data/creature-movements.ts`.
- Only named, outside my *Change*: `.claude/skills/loop2-scene-art/SKILL.md:286` and its copy `.agents/skills/loop2-scene-art/SKILL.md:286` describe an animal as a row of `CREATURE_FIGURES`, which spec choice 1 removes. The passage was out of date before this slice.
- No code was taken over.

## Unread material

- `guidelines/testing.md`: all read but the later rows of the table "Who / Resource / Action" in "Trust boundaries" (accounts, sessions and the server) and the end of the list "Where in code".
- `src/browser/sim/data/scene.ts:130-200`: read, except a few lines about 187-199, of which the end of the comment of `SCENE_FIGHT` was cut from the output.
- `README.md` and `tests/view/icons.test.mjs`, files I changed: only the places the change touches, not whole; point 2 of `README.md` to about its first 6000 characters.
- `guidelines/styleguide-browser-view.md`: lines 1610-1700 only, which hold the named range.

## Searches not found or unclear

none

## Choices

- **One table of rows for all three animals.** Rejected: rows of their own for the bear and the fox. Cost if wrong: one animal's rows are written apart.
- **The loss of balance ends on the back**, unlike the wolf's, so that it is clear of the held-off bite and of the fall. The row moves the animal 2-4 px back while the drawing topples forward. Cost if wrong: two frames of each sheet redrawn.
- **The bear's dodge rears up on the hind legs, the fox's leaps from them.** Cost if wrong: one frame each.
- **The poses are made of parts of the animal's own frames**, turned and bent, with teeth, brows and shut eyes set by hand. Rejected: drawing from nothing, which drifts from the chosen drawing.
- **A changed test:** the case of the wolf now runs over every creature, and the precondition that the wolf has a sheet became that every creature has one. The cause is the goal of the slice.
