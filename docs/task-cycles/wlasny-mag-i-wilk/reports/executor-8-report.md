# Report of the executor of slice 8 — every variant looked at on the drawings page, and by night

**Status:** done with concerns

The concerns: no night check was possible; the weak points of styles 1 and 3 below are a judgment left to the orchestrator; the merge with `task/krajobrazy-map` will conflict.

**Files changed:** none. **Commits:** none, head stays `efaabc78`. `git status --short` prints nothing.

## Night: no map draws night

Looked at `task/krajobrazy-map` at `e467f768` (committed state only).

- `src/browser/sim/data/maps.ts` gives `time: "night"` to three rows: lines 594 (layout `den2`), 712 (`ridge3`) and 927 (`packGround3`).
- `git grep` over `src/browser/view` and `src/browser/drawings` of that commit finds no reader of a map's `time` or `weather`.
- `src/browser/sim/data/scene-landscape.ts` holds one kind, `forest`, and one layout, `forest1`. The only map with that layout is "Las", `time: "noon"`.
- `drawings-list.ts` of that commit draws only maps whose layout is drawn, so none of the three night maps can be chosen.
- On this branch the page offers one map, "Las".

So no trial merge was made, and **the request has to say that the variants were not looked at by night and that the matter may come back**. The uncommitted work of that worktree (`scene-depth.ts` and tests) was not read.

`git merge-tree --write-tree HEAD task/krajobrazy-map` reports one content conflict, in `src/browser/drawings/drawings-list.ts`, the `rows:` line of `landscapeGroup`. This branch has `{ kind: "landscapes", key: identifier, label: present.name, cells }`, the other has `{ key: identifier, label: name, cells }`; `{ kind: "landscapes", key: identifier, label: name, cells }` should join them (not tried).

## The page

- `npm run drawings` built and served; its output named no refused file. Stopped afterwards; nothing listens on its port.
- Every motion row has the mage with seven figures and the wolf with four; no gap.
- Graphics card, read from a WebGL 2 canvas made in the page (the page's visible canvases are 2D copies): `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`, at both window sizes.
- At 360 x 740 with touch: `scrollsToTheSide` false; a character or wolf cell is 320 px in a 326 px row, so both sizes show whole, one variant at a time, the rest by scrolling the row sideways.

How motion was looked at: the browser's clock held, each row stepped to the middle of every frame, the page's own canvases of all cells saved and laid out frame under frame (all mage and wolf frames at two times; at 360 px one instant of each cell at one and two times). No live video was watched. Script: `reports/executor-8-capture.js`.

## Per variant

Common to all nine: nothing cut off in any frame (mages stay in columns 13–56 of 64; wolves reach the left and right edges of their frame, and the zoomed samples show the muzzle and ears whole); idle, run, bend and bite close without a jump; all cells of a row start together. The first four run frames, which the game shows, read as a step for every mage.

| Variant | Seen | At one time on the 360 px page |
|---|---|---|
| mage `1` | Reads as a mage at once. Idle nearly still. Run closes but the legs are very short, so it reads as a waddle. Bend reads. Death falls right; the last two frames are a rounded lump under the tilted hat, read as "fallen", weakly as a person. | Good: blue and near-black outline stand out. |
| mage `1-kaftan` | As `1`; the straw kaftan covers body and arms, hat and legs stay. | Good, outline holds it. |
| mage `2` | Clearest run of the three. Bend reads well. Death reads, ends flat. | Good: dark and saturated. Thin figure, still clear. |
| mage `2-kaftan` | As `2`; the cape is gone under the kaftan, so the run loses its trailing shape but reads. | Good. |
| mage `3` | Reads as an old mage in fur. Run and bend read. Death: frames 1–5 read; the last frame (6) is the hardest of all to read — two boots stacked at the left with 1 px gaps of snow between them showing as a white line, and the beard and arm in a jumble. | Weakest of the mages: pale, no outline, little contrast with snow. Readable, the hat carries it. |
| mage `3-kaftan` | As `3`, same last death frame. | As `3`; the straw kaftan and white beard merge into one light patch. |
| wolf `1` | Reads at once. Gallop, bite (jaws open in frame 3) and death read. | Good. |
| wolf `2` | Reads; long legs make the clearest gallop. Bite and death read. | Good. |
| wolf `3` | Reads; mane and tail read in idle, run, bite. Death reads. | Weakest of the wolves: pale grey and cream on snow, the lying last frame is faint. |

**No fault found that I would hold a figure back for.** If the orchestrator wants the weak points corrected, under the same labels:

- `3` and `3-kaftan`, `death`, frame 6: close the 1 px gaps between the lying legs and give the body one clear lying shape, closer to frame 5.
- `3` (mage and wolf), all motions: a darker edge shade on the parts that meet the snow. Spec decision 7 keeps style 3 without an outline.

## Faults of the page itself (task 2), not of a variant

- The page is at most 1344 px wide, so a mage row (2336 px) never shows all seven side by side on any screen; `3` and `3-kaftan` are seen only after scrolling the row.
- One console error: 404 for `/favicon.ico`.

## Screenshots for the human

Made with one injected style, `.app-main.drawings-page { max-width: none; width: auto; }`, in a 2560 px wide window, so that all variants stand in one picture; the page without it scrolls the row. Each row picture shows both sizes. The two 360 px pictures are my montage of element screenshots of each cell (rows: idle, run, bend or bite, death). No night picture. Commit `a2aa5d9f24874f9829cde0e29b9cf1f89fc34d14`, branch `loop2/wlasny-mag-i-wilk` of `mariusznazar/screenshots`.

![mage, idle](https://github.com/mariusznazar/screenshots/blob/a2aa5d9f24874f9829cde0e29b9cf1f89fc34d14/loop2/wlasny-mag-i-wilk/drawings-mage-idle.png?raw=true)
![mage, run](https://github.com/mariusznazar/screenshots/blob/a2aa5d9f24874f9829cde0e29b9cf1f89fc34d14/loop2/wlasny-mag-i-wilk/drawings-mage-run.png?raw=true)
![mage, bend](https://github.com/mariusznazar/screenshots/blob/a2aa5d9f24874f9829cde0e29b9cf1f89fc34d14/loop2/wlasny-mag-i-wilk/drawings-mage-bend.png?raw=true)
![mage, death, last frame](https://github.com/mariusznazar/screenshots/blob/a2aa5d9f24874f9829cde0e29b9cf1f89fc34d14/loop2/wlasny-mag-i-wilk/drawings-mage-death.png?raw=true)
![wolf, idle](https://github.com/mariusznazar/screenshots/blob/a2aa5d9f24874f9829cde0e29b9cf1f89fc34d14/loop2/wlasny-mag-i-wilk/drawings-wolf-idle.png?raw=true)
![wolf, run](https://github.com/mariusznazar/screenshots/blob/a2aa5d9f24874f9829cde0e29b9cf1f89fc34d14/loop2/wlasny-mag-i-wilk/drawings-wolf-run.png?raw=true)
![wolf, bite](https://github.com/mariusznazar/screenshots/blob/a2aa5d9f24874f9829cde0e29b9cf1f89fc34d14/loop2/wlasny-mag-i-wilk/drawings-wolf-bite.png?raw=true)
![wolf, death, last frame](https://github.com/mariusznazar/screenshots/blob/a2aa5d9f24874f9829cde0e29b9cf1f89fc34d14/loop2/wlasny-mag-i-wilk/drawings-wolf-death.png?raw=true)
![mages at 360 px](https://github.com/mariusznazar/screenshots/blob/a2aa5d9f24874f9829cde0e29b9cf1f89fc34d14/loop2/wlasny-mag-i-wilk/drawings-360px-mage.png?raw=true)
![wolves at 360 px](https://github.com/mariusznazar/screenshots/blob/a2aa5d9f24874f9829cde0e29b9cf1f89fc34d14/loop2/wlasny-mag-i-wilk/drawings-360px-wolf.png?raw=true)

## Checks

| Check | Result |
|---|---|
| `npm run drawings` | served, no refused file; stopped by me |
| rows and figure counts, read from the page | 7 and 4 per motion, no gap |
| `playwright-cli run-code --filename .claude/skills/loop2-play/phone-measure.js` | exit 0, `scrollsToTheSide` false |
| `git status --short` | exit 0, empty |
| `git worktree list` | no worktree of mine |
| full test gate, Node tests | not run, as the handoff says |

**Own-work check.** The requirement most likely unmet: every one of the nine was really drawn on the page in every frame. At 1280 px the canvases out of horizontal sight stayed empty (300 x 150), and my first capture showed `2-kaftan`, `3`, `3-kaftan` black. Widened the page and captured again; all eleven figures show in all their frames.

**Walk through the product:** the slice changes no file, so it alters no behaviour a user sees.

**Choices.** Held clock and saved canvases instead of a live frame stream (cost if wrong: a stutter that only live playback shows would be missed). No trial merge, since no night can be drawn.

**Reach beyond the dispatch:** `src/browser/drawings/*`, `scripts/drawings.mjs` and `drawings-list.ts` of `task/krajobrazy-map`, to drive the page and to settle the night.

**Working copies:** `.runs/executor-8/` (scripts, browser settings, frames, a clone of `screenshots`) and `.playwright-cli/`; both removed. `dist/drawings/`, the product's build output, stays. `npm run drawings` also opens the page in the computer's default browser, so a tab may still be open there.

**Other places that state what changed:** none.

**Unread material:** the decisions D-315, D-349, D-554, D-600 and D-601 were not opened in the decision log; I relied on the passages and the skill that restate them.

**Searches not found or unclear:** none.
