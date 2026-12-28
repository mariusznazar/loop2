FAIL fcc3d1fd094efa84e5dc3136b4f29c608c6152fc

Review of slice 17, range 5731a271..fcc3d1fd.

## Findings

### Critical

None.

### Important (1, blocking, within the task)

**1. In one frame of the mage's dying the sword parts from the hand.** `src/browser/sim/data/ready-hands.ts:160` (mage, ready frame 11, the second of dying), `sword: { ...DOWN_BEHIND, shift: { forward: -1, up: -1 } }`.

- What is wrong: the fist is pressed to the chest under the beard, and the pose points the sword down and back, under the near arm. The sleeve covers the hilt, the guard and the upper blade; what is seen is a piece of blade that comes out under the elbow at the cloak, 5 to 6 pixels or more from the hand, with nothing between them. In the frame before, the sword points down ahead from the fist, so the blade also jumps from the front of the figure to its back for one frame.
- Why it matters: the human's condition, item 8 of the task's To do and D-540 ask that the sword is held by its hilt "in every movement that shows it", and D-540 names as a violation a sword "that parts from the hand in a movement". The plan asks for a pose of the sword's own exactly where a shared pose lets it part from the hand, and to judge each frame, not the numbers. This is a pose written for the sword alone in this change.
- Evidence: `reports/review-17-gap.mjs` (run from the worktree root with `node`, after a build) measures over all 312 pictures of both characters, bare and in a full dress, how far the nearest seen pixel of the sword lies from the hand's point: 6 (full dress) and 5 (bare, where that pixel is one of the guard at the belt) in this frame, at most 3 in every other. `reports/review-17-mage-dying-11.png`: leftmost column the present pose, above bare, below in a full dress.
- The tests do not see it: `heldByHilt` in `tests/view/weapon-hand.test.mjs` reads the pixels of the sword whether or not they are covered, and `handShows` asks only about the head and is not used for the ready frames. So the test named "holds the sword by its hilt in every ready frame" passes on this frame.
- A pose that works: `sword: { ...DOWN_AHEAD, shift: { forward: 0, up: -1 }, behindHead: true }` (fourth column of the picture): the blade goes on from the pose of the frame before, comes out under the fist and leaves the beard free. With it both `tests/view/weapon-hand.test.mjs` and `tests/ready-hands.test.mjs` pass. A check that the seen part of the sword reaches the hand would hold it; at most 3 pixels is what every other picture has.

### Minor (1)

**2. Two images of „Uderz” now have the same arms.** `src/browser/sim/data/movements-fight.ts:107-114`. `strike` 1 took the near arm of `strike` 0, for every weapon, so the wind-up of the blow differs by the leap and the raised knee alone; the arm no longer passes over the head. The sword, club, spear, stone knife and pickaxe are all held well in it, and the author reports the change and its cost. Nothing to fix for the merge.

### Out of scope

None.

## What was judged and found good

- **Every other frame of both characters**, enlarged four times, bare and (the mage's first and the craftsman's second sheet of 32) in a full dress: standing, running, dying, wandering, mushroom, hearth, strike, throw, kick, dodge, the spells, hit taken and held off, ready stance, bell, kick in the paw. The fist lies on the hilt, the blade goes from the fist, the face and the ground are free. In the run frames 4 and 9 the cuff covers the guard, but the blade starts at the fist.
- **The three arms changed for every weapon** (`strike` 1, `takeHit` 0, `castFrost` 0) with the club, the spear, the stone knife and the pickaxe: held, face free.
- **The picture at the trust boundary:** 40 × 20, 8-bit RGBA, only IHDR, IDAT and IEND, each checksum right, the stream ends with exactly 3220 bytes and nothing after it, nothing after IEND; pixels fully opaque or clear; the five colours of `miecz-a.png` and no other. The straight frame is the chosen drawing turned over, pixel for pixel in shape. Both grips lie on the leather. The invariant `sprite-file-content` covers crafted files and passes.
- `movements-branches.ts` is outside the plan's Change list; its two poses are needed by the human's condition, and the author says so.
- The generic halves of a broken weapon take the picture's own height, so the sword needs no line there.
- No reserved choice, no code made for a test, no changed invariant test, no screenshot among the commits. No operation that cannot be undone.
- The author's walk follows from the requirements and gives reasons for what it left; its verdict on "dying", judged on the contact sheet only, is the one finding 1 contradicts.

## Declined to judge

- `.claude/skills/loop2-scene-art/SKILL.md` saying that a weapon's drawings are appended to `held-weapons.png`: a later slice of the plan changes that file.
- The comment "The weapons share one file" in `src/browser/view/standing-figure.tsx`: the plan gives the file to slice 19.

## Checks

| check | result |
| --- | --- |
| `npm test -- tests/view/held-things.test.mjs` | exit 0 |
| `npm test -- tests/view/weapon-hand.test.mjs` | exit 0 |
| `npm test -- tests/ready-hands.test.mjs` | exit 0 |
| `npm test -- tests/view/fight-coverage.test.mjs` | exit 0 |
| `npm test -- tests/view/fight-movements.test.mjs` | exit 0 |
| `npm test -- tests/view/scene-fight-frame.test.mjs` | exit 0 |
| `npm test -- tests/invariants/test_sprite_file_content.py` | exit 0, 6 tests |
| `drawings-list`, `drawings-page`, `scene-pictures`, `standing-figure`, `icons` of `tests/view/` | exit 1 each, as announced for slice 19; the failures looked into (`icons`, `scene-pictures`, `standing-figure`) name `held-sword.png` |
| `doing-movements`, `action-coverage` of `tests/view/` | exit 1; both stop at `walkToFurnace`, which has no movement yet; not of this slice |
| Broken on purpose in a copy of the built code: a ready pose of the sword set to `AT_SIDE`, `SWORD_AT_SIDE` taken from `kick` 2, the near arm of `castGust` 2 put back behind the head | `weapon-hand.test.mjs` fails and names each |
| All 312 pictures composed with the code of the scene and looked at, and the gap measured | finding 1 |

Not run:

- The game in a browser and the drawings page: not opened by me; the pictures above are composed by the same functions, `figureLayers` and `readyFrame`. The left facing, the light of the scene and the phone layout rest on the author's walk and are unverified here.
- `npm run drawings`: the author's `--build-only` run was not repeated.
- `python -B -m unittest tests.invariants.test_sprite_file_content`: not run in that form; the author reports it fails to import its helper. The same test ran through `npm test`.
- Linter and types: not repeated.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `tests/view/figure-pixels.mjs`, `src/browser/view/scene-fight-frame.ts` (halves of a broken weapon) and `src/browser/view/standing-figure.tsx`, in part: to know what the tests measure and whether the new sheet is handled.
- `plan.md`, a search for three file names, to see which slice owns the places left unchanged.
- `miecz-a.png` in the main checkout, read only; nothing in that directory was changed.

## Working copies

`.runs/review-17`, with a worktree of the head in `wt/`: both removed. Kept in `reports/`: `review-17-gap.mjs`, `review-17-mage-dying-11.png`.

## Unread material

`guidelines/styleguide-browser-view.md`: read in its passages on held things, weapons and the style of the mage, and by search, not whole. `guidelines/testing.md`: the sections *Trust boundaries* (its start only) to *Register of flaky tests* not read, and the recipes with long lines cut. `guidelines/coding-content-data.md`: its start and its end. `guidelines/coding.md`: read, but for its last lines and long table rows cut.

## Searches not found or unclear

None.
