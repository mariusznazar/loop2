# Executor of slice 10 — the iron pickaxe is a drawn thing of the hand

**Status:** done with concerns

## Commit and files

`82e63b59` feat: :sparkles: draw the iron pickaxe in the hand, posed as the pickaxe is (15 files, +118/-13; not pushed)

- In the slice's Change: `assets/sprites/held-iron-pickaxe.png` (new, the file of variant kilof-1), `src/browser/sim/data/held-things.ts` (+19/-4), `src/browser/sim/data/ready-hands.ts` (+3), `README.md` (+1/-1), `tests/view/held-things.test.mjs` (+52), `tests/view/icons.test.mjs` (+1).
- Outside the Change (plan mismatch, adapted):
  - `src/browser/sim/data/figures.ts` (+2): `HeldThing.posedAs?: ThingId`.
  - `src/browser/view/scene-figure.ts` (+12/-1): `ownPose(own, weapon)`, the one lookup of an image's or frame's own pose (by item, then by `posedAs`).
  - `src/browser/view/worn-layers.ts` (+8/-3): uses `ownPose`; comment.
  - `tests/ready-hands.test.mjs`, `tests/view/weapon-hand.test.mjs`: `ironPickaxe` added to `WIELDED`; without it the check of the Goal does not look at the iron pickaxe.
  - `tests/view/drawings-list.test.mjs`, `drawings-page.test.mjs`, `scene-pictures.test.mjs`, `standing-figure.test.mjs`: lists written by hand of weapons and pictures; they failed with the new thing.

The Goal asks for the iron pickaxe to be "posed as the pickaxe is through its held thing, without copying those poses". No such mechanism existed (two places looked up `own[weapon.id]`), and the plan's Change listed neither the type nor the view files. I took it as a small omission of the Change list, not a structural mismatch. The rejected way was to copy every `pickaxe` own pose (ready-hands and the movement files) under `ironPickaxe`. Cost if wrong: one field and one function to remove.

## Checks

- Written first, failing: `npm test -- tests/view/held-things.test.mjs` exit 1 (`actual: undefined, expected: 'held-iron-pickaxe.png'`); after the code, exit 0.
- Row added without own poses: `npm test -- tests/ready-hands.test.mjs` exit 1, the iron pickaxe covering the face exactly at elementalMage columns 8 and 13 and craftsman column 13; with the README's poses, exit 0.
- Exit 0: `npm test -- tests/view/weapon-hand.test.mjs`, `held-things`, `drawings-list`, `drawings-page`, `scene-pictures`, `standing-figure`, `worn-layers`, `scene-figure`, `tests/ready-hands.test.mjs`.
- Exit 0, run before the edit of the four list tests (which touches none of them): `fight-coverage`, `fight-movements`, `scene-fight-end`, `scene-fight-places`, `scene-picture`, `scene-props`, `scene-timeline-fight`, `drawing-variants`, `mage-sprites`.
- `npm run typecheck` exit 0; `npx eslint` on the touched view, data and test paths exit 0; `python -B .the-way/elements/common/foundation_check.py` exit 0, 0 errors (after the commit).
- **`npm test -- tests/view/icons.test.mjs` exit 1, 44 pass, 14 fail** — failing on the slice's base too: a worktree of `b2d9ec48` after `npm ci` gives the same 14 names (lists diffed, identical). They are tests of the credits section (e.g. "the section credits the campfire's icon…", `81 !== 79`). The sprite-assignment and README test of that file passes. Not this slice's; an earlier slice left it, and the gate will fail on it unless a later slice or the return step repairs it.
- Not run: the full gate (CI runs it).

Own-work check: the requirement most likely unmet was "posed as the pickaxe is" in movement images as well as ready frames. The new test compares cell, position and turns of the two pickaxes in every ready frame and every image of every free-hand movement, both characters; only the three named ready frames may differ. It passes.

## Walk

`npm run local`, Playwright CLI (headless Chromium), 1280 × 720, https://127.0.0.1:58208, Windows. The pickaxe was not crafted: it was put into the mage's main hand by writing the account's save through `PUT /api/saved-game` (piece `{kind:"ironPickaxe", numbers:{uses:50}, wear:0}`), and Las was opened the same way by `solvedMaps`.

| Case | By what | Verdict |
|---|---|---|
| Standing: the iron pickaxe is in the hand | Siedziba picture band and tile; scene of Skraj lasu before resume | passed (a small dark head at the side) |
| Walking: it stays in the hand | scene during „Eksploruj” on Skraj lasu, frames while walking | passed |
| Busy hand: not seen while the hand holds the spyglass | same frames | passed |
| Fighting: it is in the hand | wolf fight on Las — głębiej, frames | passed |
| Gear names it | „Wyposażenie” of the run | passed („żelazny kilof w ręku”, 50/50) |
| The new picture is the one loaded | resource list of the page | passed (`held-iron-pickaxe.png`) |
| Side observation | — | nothing about the product; see below |

What I did not check: the craftsman in the running game (tests only); the phone layout; the screen Postać; the drawings page in a browser (its tests only); the exact pixels of the three own poses in motion (tests only); crafting the pickaxe at the furnace. The console held `saved-game-rescue` lines, which I caused by my own injected saves (first a piece with no numbers, then maps solved under a run still open), not by the change.

Left to slice 10b: „Odłup”, „Rozłup” and „Naostrz”.

## Other places that state what changed

Searched (multiline `rg`, `.the-way` and README left out) for "weapons and the pickaxe", "pickaxe of its/the main hand", "pickaxe is in that hand", "pickaxe, which is none", "the pickaxe's wide".

Changed: comments in `held-things.ts` (head and `WEAPON_THINGS`), `worn-layers.ts`, the two `WIELDED` comments, README point 2.

Named only, not changed:
- `foundations/decisions.md:14412` (D-540, "The pickaxe is in that hand as a weapon is") and `:14589` (D-711, "the weapons and the pickaxe") now hold for the iron one too; for the *Foundation entries* step.
- `src/browser/view/scene-pictures.ts:121` (and `:75`), `src/browser/sim/data/movements.ts:90`, `tests/view/scene-pictures.test.mjs:11` and `:255` say "the pickaxe" in the singular; outside the Change.
- The remaining hits (D-953 on extraction, `movements-doings.ts:590`, the sim tests, D-720 and its quotes) concern what „Odłup”, „Rozłup”, mending and „Naostrz” take: the ground of slice 10b or earlier slices.
- `.claude/skills/loop2-scene-art/SKILL.md:341` and its `.agents` twin keep the pickaxe as an example of an own pose; still true.

Code taken over: the two identical lookups of an own pose are now `ownPose` in `scene-figure.ts`.

## Reaches beyond the dispatch

`src/browser/view/scene-figure.ts`, `worn-layers.ts`, `figures.ts` (where poses are looked up); the hand-written lists of the four view tests; `tests/view/figure-pixels.mjs` `faults`; `items.ts` row of `ironPickaxe`; the save routes of `account-api.ts` (to seed the walk).

## Working copies

`.runs/executor-10/` (a worktree `base` of `b2d9ec48`, walk scripts and frames) and `.runs/executor-10-*.txt`: all removed, worktree pruned. The local start was stopped and the browser closed. The Playwright CLI's own files under `.playwright-cli/` stay, as the tool's.

## Unread material

`.claude/skills/loop2-play/SKILL.md` lines 1-115 read, and further to the console section; `guidelines/testing.md` and `guidelines/styleguide-browser-view.md` were not read whole (output truncated, only the head); `guidelines/coding-content-data.md` read only at its head. `guidelines/coding.md` read whole.

## Searches not found or unclear

none
