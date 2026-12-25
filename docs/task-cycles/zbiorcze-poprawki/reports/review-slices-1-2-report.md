PASS f42c55992e94d97ac8858bfc2d0f980b5c88fa69

# Review of slices 1 and 2 (range b4980988..f42c5599)

No blocking finding. Three Minor findings, none out of scope.

The worktree stood at a later commit (e9e24d4f) when I finished; as the handoff says, later commits are not mine. All checks ran on a detached worktree of f42c5599.

## Findings

### Critical

None.

### Important

None.

### Minor

1. **The new comment on the fibre's place says something that is not so.** `src/browser/sim/data/scene.ts:370-374`: "at the fibre as far right as that lets it", where "that" is a part of the prop staying seen in every image.
   - `tests/view/scene-props.test.mjs` passes 9 of 9 with `fiber.across.mageAt` at -11, -10, -9, -8 and -7 (I changed the value in the built `scene.js` of my copy).
   - The worst covered share of the clump, in the starting clothes, is 0.594 at -12, 0.627 at -11, 0.643 at -7 and 0.667 at -6, against the test's limit of 2/3. With every worn thing on, it is 0.871 at -12 and 0.880 at -11 and -7, so the clump is never wholly hidden there either.
   - The same claim in `executor-1-report.md` ("-12 is the farthest right at which the test still leaves a third of the clump seen (65 % covered at worst)") is wrong too; do not repeat it in the request's description.
   - Why it matters: the next change of this place would take -12 for a limit that it is not. The place itself satisfies To do 4.
   - Probe: `reports/review-slices-1-2-probe-fiber.mjs`.

2. **The rule about near walls now lets a wall cover the character at the fibre.** `tests/view/layout-rules.mjs:64-78` and `tests/view/scene-landscape.test.mjs:119-144` (the made-up walls `slip` and `sliver`, lines 262-263).
   - `FIGURES.left` is derived from the standing figure's box, so the move of `mageAt` took it from 2 to 6.
   - The character across the fibre fills columns from 5 while gathering and from 4 while running (all gear, both archetypes; the probe above).
   - So a wall 5 or 6 px into the frame, nearer than the characters, now passes the rule and would stand over the character's cloak. Before, the rule refused it.
   - No landscape of the game has such a wall today (they passed the stricter rule), so the player sees nothing. The loss is in the guard. A fix would take the left bound from the pixels of the movements, or keep it at 4.

3. **D-379 *Verification* no longer says which prices are unchecked.** `foundations/decisions.md`, D-379: "some prices of the branches".
   - The old text said "the other prices", that is, those outside the list of tested ones. That list left with the `tests:` clause, so "some" points at nothing and an agent cannot tell which price to compare by hand.
   - The pair "violates: a rank of „Wprawne oko”, „Pełna garść” or „Szybka ręka” bought for a price other than the one listed" softens it.
   - The foundation report itself notes that the unchecked list may not match `tests/view/character-skills.test.mjs`; that part is older than this change.

## What I checked and found sound

- **Trust boundary, the pictures.** `dry-grass.png` (18 x 24), `herb.png` (18 x 21) and `login-backdrop.png` (480 x 270, RGB) hold only IHDR, IDAT and IEND, all CRCs hold, and no byte follows IEND. The fibre and herb files are byte-equal to the chosen variants 2 and 3 of the base. All six variant files of the two are gone, as D-601 asks.
- **Login picture.** 793 pixels differ, all inside columns 84-115 and rows 124-169. The second frame of `fire.png` at 0.75 brightness matches at (85, 137) with a mean error of 0.28 of 255. On an enlarged crop no old stone or spark is left and the rest is unchanged (To do 2).
- **README.** It names the campfire as the game's own drawing, and the picture stays listed under Pixel Crawler.
- **Dust.** The stage draws cards with no depth test in the order of the list (`stage-things.ts`, `renderOrder` is the index), so the move in `scene-timeline.ts` does put the cloud over the character. No code of the view takes the last thing of the list to be the character. The order test fails on the old order.
- **To do 4.** With every combination of worn things and weapons (384 for each archetype), every image of the round and every frame of the run stays inside the frame at fibre, moss and herb, at both places. The committed run test counts only the starting clothes and the spear.
- **Other places with old values.** I searched for the old sizes, -17, "as far left", the removed variant paths and the sentences on the login picture. I found nothing beyond D-271, which the handoff names as known, and the changed code.
- **Foundation entries of 86b80c0d.** The new or altered binding sentences of D-340, D-370, D-481 and D-831 are named as unchecked, with pairs. I saw no invariant taken away. The entries describe behaviour of slices 4, 6 and 7, so their agreement with code is for those reviews.
- **Reserved choice:** none taken. **Screenshots:** no screenshot file among the commits. **Executor's walk:** its cases follow To do 1, 2, 4 and 8; the unchecked ones give a reason.
- **Changed invariant tests:** none.

## Declined to judge

- The out-of-date sentences of D-271 and of the styleguide's order of layers: the handoff says they are being corrected in a later commit.
- The 3 foundation errors on D-481: expected until slice 7.
- The unchecked list of D-379 against `character-skills.test.mjs`: older than this change.
- Whether the login fire at 0.75 looks right beside the mage: the executor's stated choice; I saw no defect on the crop.

## Checks run

In `.runs/review-slices/head` (f42c5599):

- `npm run build`: exit 0.
- `node --test --test-concurrency=2` on `scene-props`, `scene-timeline-effects`, `scene-picture`, `scene-landscape`, `scene-timeline`, `scene-described-movement`, `icons`, `scene-fight-places` (all under `tests/view/`): 272 pass, 0 fail.
- `python -B -m unittest discover -s tests/invariants -p "test_sprite_file_content.py"`: 6 tests, OK.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, the 3 expected errors on D-481 only.
- `scene-props.test.mjs` with the fibre's place moved to -11 ... -7: 9 pass each (finding 1).
- Probes with a Python script (PNG chunks, picture difference) and a Node script (reach and cover of the character): results above.

Not run: `npm run typecheck`, eslint, prettier, the `application-build-drawings` invariant test (the executor reports them green; unverified by me), `npm test` (forbidden), a browser (no finding needed it).

## Reaches beyond the dispatch

- `src/browser/view/stage-things.ts`, to verify that list order is draw order.
- `src/browser/sim/data/things-doings.ts` and searches of `src/browser/`, for other users of the pictures and of the list of things.
- D-349 and the invariants around `sprite-file-content`, read with the entries of the slices.
- `tests/sim/shield.test.mjs`, a part, for what still holds D-481.

## Working copies

All stood in `.runs/review-slices/`: the worktree `head` of f42c5599 (with its `.the-way` and a junction `node_modules`), probe scripts and pictures. The junction was taken off first, the worktree removed with `git worktree remove --force` and `git worktree prune`, then the directory. Nothing is left; the worktree's `node_modules` is intact. Kept: `reports/review-slices-1-2-probe-fiber.mjs`. To run it again, put it in a directory beside a built checkout of f42c5599 named `head` and run `node review-slices-1-2-probe-fiber.mjs` from there.

## Unread material

- The skills `loop2-play` and `loop2-scene-art` (ranges the executor was given): not read.
- `foundations/part_map.md` ranges and D-364: not opened.
- D-311, D-340, D-481: read as their changed passages in the diff, not whole entries.
- `testing.md` and `styleguide-browser-view.md`: only the ranges the handoff names. The other guideline files of the slices were read whole.

## Searches not found or unclear

- none
