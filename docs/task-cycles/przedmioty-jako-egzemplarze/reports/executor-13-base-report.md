# Base measurement of slice 13: the lists of the phone measure on the base against the head

Base: commit `3c6082520d005283aaf40288ee8897cdc3d1dccd`, in a worktree `.runs/executor-13/base/` of its own, `.the-way` populated at `45802dc2` (the gitlink of that commit), `npm ci` and `npm run build` there, game started from it (`npm run local`, `https://127.0.0.1:51222`). Head: `4cff637a` (the measurement of the main report, game at `https://127.0.0.1:55061`). No change of this task is in the base. No tracked file changed and no commit made for this measurement.

Method on both: the exact script of the section „Check the phone layout” of `.claude/skills/loop2-play/SKILL.md` (`phone-measure.js`), 1280 × 720 px without touch (`.playwright/cli.config.json`) and 360 × 740 px with touch (`.playwright/cli.phone.config.json`, taps by `page.tap`), Chromium by Playwright CLI 0.1.22, Windows 11. Composed state, same on both except for what the base game has: one character „Agent”, tree „Wytwarzanie prostych narzędzi” known, 400 practice; chest 4 sticks, 6 berries, 3 moss, 5 fibre, 2 ropes and clubs; a club in the main hand; map run on Skraj lasu started, paused. Base: the clubs by count (chest 3, one put on the hand, chest „tłuk: 2”, hand „Tłuk — 20 z 20 ciosów”). Head: the clubs as pieces of different numbers (hand „Tłuk — 16 z 22 ciosów, 14 obrażeń”, chest two lines with their own numbers). Postać is measured with the pick of the main hand open and the tree expanded (base pick: „4 × patyk”, „2 × tłuk”, „Zdejmij”; head pick: „4 × patyk”, two piece cells, „Zdejmij”).

## The two lists, per screen and layout

`contentWiderThanItsBox` (A) and `outsideTheWindow` (B), the elements named as the measure prints them (the class and the box). „same” = the same elements with the same numbers on base and head.

| Screen, layout | A on the base | A on the head | B on the base | B on the head |
|---|---|---|---|---|
| Map run, 1280 | `div.world-area` 676 > 672; `div.scene-sheet` 512 > 128 | same | empty | empty |
| Map run, 360 | `div.world-area` 330 > 318; `div.scene-sheet` 256 > 64 | same | `img` (a sprite sheet) 156..412 | same |
| Postać, 1280 | `div.character-figure` 192 > 128; `div.scene-sheet` 1024 > 256 | same | `img` (sprite sheet) at −215..809 | `img` at −727..297 (same element, other frame) |
| Postać, 360 | same two | same | `img` at −460..564 | `img` at 52..1076, later −716..308 (same element, other frame) |
| Siedziba, 1280 | `div.camp` 1296 > 1248; `div.camp-member` 96 > 64; `div.scene-sheet` 512 > 128 and 256 > 64 | same | `img.camp-background` −32..1312 | same |
| Siedziba, 360 | `div.camp` 844 > 344; `div.camp-member` 96 > 64; `div.scene-sheet` 512 > 128 and 256 > 64 | same | `img.camp-background` −492..852 and one `img` (a camp sprite sheet) at −88..424 | `img.camp-background` −492..852 and two `img` at 40..552 and 148..404 |

Reading: the two lists are the same set of elements on base and head on every screen and in both layouts. The numbers of the sprite-sheet `img` entries differ between runs only by the animation frame the sheet shows at the moment of the read (the camp and the figure animate); the container boxes, the camp and the world area have identical numbers.

`scrollsToTheSide` is false on both for all six cases. `controlsSmallerThan48` at 360 px is `[]` on both for all three screens (at 1280 the list is the computer layout's controls, unchanged between base and head; on Postać the base lists its pick cells „4 × patyk”, „2 × tłuk”, „Zdejmij” at 134 × 22.8 and the head has the piece cells, none of them in the 360 px list).

## Gear line at 360 px, base against head

Base: „Wyposażenie: tłuk w ręku (Tłuk — 20 z 20 ciosów)”, one line, 18 px high, box 318 = scrollWidth 318. Head: „Wyposażenie: tłuk w ręku (Tłuk — 16 z 22 ciosów, 14 obrażeń)”, two lines, 36 px high, box 318 = scrollWidth 318. The line is not in either list; the head's longer words wrap between words inside the same box.

## Result for the orchestrator

Every entry of `contentWiderThanItsBox` and `outsideTheWindow` on the head is already there on the base, in the same elements and numbers (the picture of the scene, the camp and the figure; the world-area box 4 px at 1280 and 12 px at 360 by the scene picture): none is a fault of this change, and the change adds no entry to either list on any of the three screens. The slice's *Check* that the two lists come out empty cannot hold as written on this product, on the base either; no text line crosses its frame on the head.

## Working copies

- `.runs/executor-13/base/` (the worktree of `3c608252`, its `node_modules`, `dist`, the local start's database and `.playwright-cli/`): removed. `git worktree remove --force` first failed (`Invalid argument`) because the game of that start and the Playwright CLI browser of the session still held files; I ended the start (its process `node scripts/local-start.mjs`, which `npm run local:stop` run from the head checkout and from the worktree did not count: it answered „Local starts stopped: 0”) and the Playwright CLI daemon with its Chromium by their process numbers, then removed the directory with `Remove-Item -Recurse -Force` and ran `git worktree prune`; `.runs/executor-13/` no longer exists and `git worktree list` shows no entry of it.
- Left behind: nothing of mine. The game started from the head earlier (main report) was stopped then.
