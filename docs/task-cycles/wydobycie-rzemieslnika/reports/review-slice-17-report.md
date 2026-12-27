FAIL 811d82d9660e7c980e60794244d7f625920adcd5

# Review of slice 17 (458c0c3f..811d82d9)

2 blocking findings (Important), 2 Minor, 0 out of scope. The code does what the slice's section asks. What blocks is that two binding sentences of the foundation now say the opposite of the code, two tests quote those sentences while asserting the opposite, and no row of the plan's *Foundation entries* corrects either sentence.

## Important

### I1. D-720 forbids what „Naostrz — kilof” now does

- **Place:** `src/browser/sim/data/movements-doings.ts:808-811` (the target row of `sharpen`); `tests/view/doing-movements.test.mjs:91-99`; `foundations/decisions.md`, D-720, fifth paragraph.
- **What is wrong:** D-720 says "the prop is held in the hand and does not tell which item is its target; only at „Opatrz” does it differ with the item". „Naostrz” now holds the pickaxe or the hatchet by the item. The test at line 91 still carries that sentence in its `decision:` line, and its list was changed from `['tend']` to `['tend','sharpen']`, so it now asserts what the quoted sentence denies.
- **Why it matters:** the task asks for this behaviour (Pictures, „Ostrzenie kilofa”), so the decision is what has to change. The plan's row for D-720 covers only the movement at „Odłup” and „Rozłup” at the prop of the ore (slice 18), so nothing planned corrects this sentence. A later reader would take the sharpening row for a fault and remove it.
- **Fix:** have D-720 name „Naostrz” beside „Opatrz” (through the step of the cycle that writes foundation entries), and update the `decision:` line of the test with it.

### I2. D-711 keeps the pickaxe's picture out of the set loaded with the layers

- **Place:** `src/browser/sim/data/held-things.ts:46-54` (`pickaxe` in `WEAPON_THINGS`), which `src/browser/view/scene-pictures.ts:73-78,144` loads always; `tests/view/scene-pictures.test.mjs:101` and `:252-256`; D-711, third paragraph.
- **What is wrong:** D-711 says "the pictures of the held things other than the weapons are among the pictures the scene loads (D-552) only while the game's data play a described movement; the pictures of the weapons are among them together with the layers of the figure". The pickaxe is no weapon (D-456, D-540), yet its picture is now loaded with the layers. The test "plays of sheets alone add the frames of every layer and the weapons, and no part and no other thing" quotes that sentence and, through `COMMON`, now asserts that `held-pickaxe.png` is loaded with no described movement.
- **Why it matters:** the behaviour is right and required (D-540: the pickaxe is in the hand while the character stands), and no user sees a fault. The sentence of the decision is now false, the plan has no row for D-711 at all, and the test reads as holding a rule it contradicts. The executor named it (concern 3).
- **Fix:** have D-711 say "the weapons and the pickaxe" (or "what the main hand holds"), and update the two `decision:` lines, the test's name and the comment at `scene-pictures.ts:73`.

## Minor

### M1. The stand-in drawing is not the one the task and the slice describe, and its blow reads weakly

- **Place:** `assets/sprites/held-pickaxe.png`; `README.md`, point 2 on the graphics.
- **What:** the task and the slice give "the hatchet with a second blade drawn". The file holds the hatchet's handle with the blade replaced by a small curved head of two points. In the blow image of „Odłup” and „Rozłup” (image 2) the head shrinks to a thin crescent behind the hands and the handle lies across the mouth, where the hammer of „Wytwórz” shows a clear block over its work (`a screenshot or drawing kept out of the record, in the task's ignored working directory`; `reports/review-slice-17-probe.mjs` makes its data).
- **Why Minor:** it is a stand-in until the human chooses, it reads as a pickaxe when raised and when the character stands, and the README says what the file holds. The description of the request should show it and say that it departs from the proposal (task, Pictures: the request shows each stand-in). Slice 18's walk at the prop is the place to look at the blow again.
- **Face:** the pickaxe covers 1-3 pixels of the face in the raised images and 13-17 in the blow; the hammer covers 1-3 and 9-11, the hatchet at sharpening 10-15. The face is free in part of each movement, as the scene-art skill asks, so this is no finding of its own.

### M2. A comment that the change makes too narrow

- **Place:** `src/browser/view/scene-pictures.ts:73` ("The pictures of the weapons"), and the comment of `picturesOfScene` ("the weapons are among them").
- **What:** both now cover the pickaxe too. A like comment on `dressOf` in `worn-layers.ts` is already given to slice 23; these two are given to no slice. They go with the fix of I2.

## Declined to judge

- `weaponRows` of `src/browser/drawings/clip-rows.ts` gives the pickaxe no row in the drawings page's group of held things: the plan gives it to slice 23; the page shows the pickaxe through „Broń”.
- The second drawing `held-pickaxe/B`: in slice 23's *Change*.
- „Odłup” and „Rozłup” at the prop on the scene and their walk: slices 18 and 20.
- The 20 failing tests of the wide run (icon credits, the pick of an action): in files whose sources this slice does not touch, apart from one row of `PACK_OF_SPRITE` in `icons.test.mjs`.

## What was verified beside the findings

- Trust boundary `assets/sprites/**`: the new PNG holds `IHDR`, `IDAT` and `IEND` only (232 bytes), and `sprite-file-content` passes. A build and a test are the only readers added.
- The new tests fail for the right reasons by reading: a missing row of `WEAPON_THINGS`, a missing play of `chip`, `split` or the pickaxe target of `sharpen`. None computes its expected value with the code it checks.
- `PICKS` holds nothing in the far hand, and every image composes for both characters with the near thing present and nothing below the ground.
- No branch or value made for a test's input. No reserved choice. No screenshot file in the range. No changed invariant test.
- The author's walk agrees with the change (behaviour a user sees is altered; standing, walking and sharpening in both layouts; what was left unchecked has its reason).

## Checks

| Check | Result |
|---|---|
| `heavy.py --free 10 -- npm run build` (15.6 GB free before) | 0 |
| `heavy.py --free 10 -- node --test --test-concurrency=6` on `tests/view/*.test.mjs`, `ready-hands`, `mage-sprites`, `craftsman-sprites`, `drawing-variants`, `drawings-server` (log: `reports/review-slice-17-tests.log`) | 4237 tests, 4217 pass, 20 fail: 13 in the icon credits, 4 in `program-editor`, 2 in `rule-pick-view`, 1 in `rule-picks`. The slice's five test files are in this run and pass. That the 20 fail on the base too is the executor's measurement; I did not run the base |
| `heavy.py -- npm test -- tests/invariants/test_sprite_file_content.py` | 0, 6 tests |
| `npx eslint` on the changed `.ts`/`.mjs`; `npx prettier --check` on them and `README.md` | 0; 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| Probe: figures composed with the built code for „Odłup”, „Rozłup”, „Wytwórz”, both sharpenings and standing, both characters, bare and dressed; looked at enlarged | M1 |
| `npm run drawings`, the page by eye, and the game in a browser | not run by me; the drawings tests pass, the look was made on the composed figures |
| Full gate, `tests/quality`, `tests/sim`, `tests/browser` | not run |

No check took more than 15 minutes.

## Reaches beyond the dispatch

- D-711 (`foundations/decisions.md`): the loading of the pickaxe's picture touches it.
- D-953 and a search of `decisions.md` for the sentences on „Opatrz” and held things: to see whether an entry already covers I1 or I2.
- The plan's *Foundation entries* table and slice 23, and the task's Pictures table: to see whether I1, I2, the drawings row and the second drawing are planned.
- `src/browser/view/scene-pictures.ts`, `worn-layers.ts`, `drawings/drawings-list.ts`, `drawings/clip-rows.ts`, `tests/view/figure-pixels.mjs`: callers of the changed tables.
- `.claude/skills/loop2-scene-art/SKILL.md`, sections "The three checks" to "The weapon hand of a movement" (named by the slice's section).
- `.the-way/task-cycle/remarks_check.py`, its head: the form this report is read in.

## Working copies

- `.runs/review-slice-17/` under the worktree (the probe, the sheet script, its pictures and logs): removed. The probe, its picture and the test log are kept beside this report as `review-slice-17-probe.mjs` (run it from a directory two levels under the worktree root, after a build), `a screenshot or drawing kept out of the record, in the task's ignored working directory` and `review-slice-17-tests.log`. No worktree was made and no `node_modules` installed.

## Unread material

- `.claude/skills/loop2-play/SKILL.md`: not read, since I ran no game.
- `things-doings.ts:115-140` and the scene-art skill outside the sections named above: not read; the hatchet in the hand was judged from its picture and the composed figures.

## Searches not found or unclear

- none
