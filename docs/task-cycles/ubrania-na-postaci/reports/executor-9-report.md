# Report: executor of slice 9 (the shield, the carrier and the test of the worn items)

- **Status:** done with concerns
- **Commit:** fe772223 on `task/ubrania-na-postaci`
- **Concern:** the shield is hidden, or shows 1 to 3 pixels, in the last frames of dying in which the straight far arm lies along the ground: frames 7 and 8 of the craftsman show none of it, his frame 6 and the mage's frame 5 a few pixels, the mage's last frame 12. So the dead craftsman lies with his shield under him, unseen. The limits below leave no room for a larger one. Showing it needs another arm or another frame of dying, which is outside this slice.

## Files changed (added / removed lines)

- `README.md` 2/2, `src/browser/sim/data/worn-things.ts` 2/0
- `assets/sprite-sources/mage/parts.json` 3/1, `assets/sprite-sources/craftsman/parts.json` 3/1
- `tests/view/worn-coverage.test.mjs` 100/0 (new), `tests/view/icons.test.mjs` 8/0, `tests/view/drawings-list.test.mjs` 2/0, `tests/view/drawings-page.test.mjs` 2/0
- new materials: `hide-shield.png` and `hide-carrier.png` in `assets/sprite-sources/mage/` and `assets/sprite-sources/craftsman/`
- new outputs of the scripts: `assets/sprites/{mage,craftsman}-{hide-shield,hide-carrier}{,-parts}.png` (8 files); the other files the scripts wrote are unchanged

`node scripts/mage-sprites.mjs` and `node scripts/craftsman-sprites.mjs` named only the eight files left to Slice 21 as obsolete.

## The drawings

- Shield: pale hide stretched in a round wooden rim, with a stick across at right angles to the forearm, so the turn of the arm shows. Four drawings for each character.
- Carrier: a brown hide pack with a flap tied with rope, a pale fur roll on top and a strap across the chest. Three drawings for each character; on the stooped back it lies along the back.

## Checks

One at a time, 23 GB of memory free.

| Command | Exit code |
|---|---|
| `npm test -- tests/view/worn-coverage.test.mjs`, before the drawings | 1 (2 of 6 fail: "hideShield, hideCarrier has no layer on the elementalMage", the same for the craftsman) |
| `npm test -- tests/view/worn-coverage.test.mjs`, after | 0 (6 pass) |
| `npm test -- tests/view/worn-layers.test.mjs` | 0 (16 pass) |
| `npm test -- tests/view/scene-figure.test.mjs` | 0 (27 pass) |
| `npm test -- tests/mage-sprites.test.mjs` | 0 (48 pass) |
| `npm test -- tests/craftsman-sprites.test.mjs` | 0 (7 pass) |
| `npm test -- tests/view/icons.test.mjs` | 0 (52 pass) |
| `npm test -- tests/view/drawings-list.test.mjs` | 0 (32 pass) |
| `npm test -- tests/view/drawings-page.test.mjs` | 0 (13 pass) |
| `npm test -- tests/invariants/test_sprite_file_content.py` | 0 |
| `npm test -- tests/invariants/test_simulation_type_check.py` (beyond the plan) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1, then 0: my line `decision:` quoted D-720 from the middle of a sentence; I quoted it from the start |
| `npx prettier --check` on the changed `.ts`, `.mjs` and `parts.json` files | 0 |
| `npx eslint` on the new test and `worn-things.ts` | 0 (before the correction of the `decision:` comment) |

- After the correction of the comment, `worn-coverage` was run again with `node --test`: exit code 0.
- The other two rules of the new test passed on the base, so I broke what they hold for a moment, on the built data and on one sprite file, and restored it. Two items with one file: "hideCarrier has the file mage-hide-carrier.png of hideShield on the elementalMage". The fur kaftan with the pixels of the leather one: "furTunic is drawn as leatherTunic on the elementalMage". A layer of `rope`: "the elementalMage has a layer of rope, which is no item worn on the body". A shield with the carrier's pictures also failed the first rule: "hideShield is not drawn on the farArm's straight of the elementalMage".
- Not run: the full `npm test` and `tests/quality`, left to CI by common.md.
- No check ran longer than 15 minutes.

## Own-work check

- Requirement most likely missed: the shield is seen past the torso's front edge and the carrier past the back's edge, under every coat.
- Check: `node .runs/task-cycles/ubrania-na-postaci/reports/executor-9-seen.mjs`, run from the worktree's root. It joins each frame with and without the item over the starting clothes and over each of the three kaftans, and prints the pixels of the item seen / those outside the rest of the figure.
- Result, standing: the shield 33 to 43 pixels on the mage and 48 to 56 on the craftsman, all outside the rest of the figure; the carrier 58 to 75 outside on the mage and 66 to 86 on the craftsman.
- Result, running: the shield is seen in every frame, least in the third (6 to 13 pixels on the mage, 22 to 28 on the craftsman), where the far arm swings back. The carrier is seen in every frame.
- Result, dying: the carrier is seen in every frame; the shield as the concern above says.

## The walk

The change alters what the drawings page shows. The game itself shows no worn item before Slice 11.

Where: Windows 11, the headless browser of `playwright-cli`, `http://127.0.0.1:53899/rysunki/`, map Skraj lasu. The page was built with `npm run drawings -- --build-only` and served by a small static server of my own, because `npm run drawings` opens the default browser. Judged by eye from stills of the canvases: three moments of each of the 59 rows, for each character and outfit.

| Case | By what | Verdict |
|---|---|---|
| The list „Ubranie” offers „tarcza ze skóry” and „nosidło ze skóry” | the options read from the page | right |
| The shield alone, 2x, both characters | stills of every row | right in the moments seen: it moves with the far arm, behind the arm and what the hand holds |
| The carrier alone, 2x, both characters | stills of every row | right in the moments seen: on the coat and on the mage's cape, below the head and the near arm |
| The full outfit with the leather kaftan, 2x | stills of every row: craftsman three moments; mage one moment of every row, three of some | right in the moments seen |
| The full outfits with the fur and with the fibre kaftan, 1x, both characters | stills of every row | right in the moments seen; both items can be told from the coats |
| Dying, greyed | stills of the row „śmierć”; every frame also looked at joined from the materials | the carrier right; the shield as the concern above says |
| Side observation | the page and its console | the row „schylanie” stays in the starting clothes, as D-539 gives; one console error, a missing `favicon.ico` on my own server |

**What I did not check:**

- Not every frame of every movement in the browser: the stills are samples, and many fight stills caught the figure standing.
- Each of the two items alone at 1x, and the fur and the fibre outfits at 2x in the browser. The fur one at a larger scale was seen on the mage only, joined from the materials.
- Other maps than Skraj lasu, so not by night nor on full snow, and the page in a phone-sized window.

Nothing fell wrong in the walk. Before it I changed the drawings after looking at the joined frames: the craftsman's pack hung behind his stooped back, and the shield had single pixels sticking out.

**Left to Slice 23:** the walk of these two items in the game, `task.md:70`.

**Screenshots:** none kept for the human; the stills were working copies and are removed.

**Errors outside the task's scope:** none seen.

## Mismatch between the plan and the pictures (adapted)

"Centred on the forearm" cannot be met to the pixel by a shield wide enough to be seen. The script refuses a pixel outside the 64 px frame, and these hold the size and the place:

- the arm along the ground in the last frames of dying limits how far the straight drawing may reach behind the arm: with the figures' points, column 22 on for the craftsman by my reckoning;
- the standing envelope ends at column 44, so column 31 of the craftsman's cell;
- the bending frames, which `worn-layers.test.mjs` joins with every outfit though the game draws them in the starting clothes, and the fourth frame of dying limit how low it may reach.

So the craftsman's straight shield is 10 px wide and 12 high, its middle about 2.5 px ahead of the arm's axis, its back edge flatter; the other drawings lie up to about 1 px off the forearm's middle. Along the forearm it is centred on the forearm and not on the hand.

## Reaches beyond the dispatch

- `scripts/mage-sprites.mjs`, `scripts/mage-materials.mjs` (in part), the skill's `image.mjs`: the form of the materials, and the join used for the previews.
- `src/browser/sim/data/items.ts`, the rows of the two items: names, gear places and what they are made of.
- `assets/sprite-sources/*/frames.json`: the bases and turns that limit the shield.
- `scripts/drawings.mjs`, `src/browser/drawings/drawings-list.ts` (in part): how the page is built and what it lists.
- The diff of commit f1d55bdc and `executor-8-report.md`: the pattern to follow.

## Working copies

- `.runs/executor-9/` held the drawing and preview scripts, the static server, the logs and the stills. Removed; `executor-9-seen.mjs` is kept here.
- The files `playwright-cli` wrote in `.playwright-cli/` are removed. The browser and the server are closed.
- `dist/drawings/` is the output of the product's own command and stays, ignored by git.

## Other places that state what changed

- Searched the files git lists, outside `.the-way`, for `fiber-leggings`, `fiberLeggings` and „nogawice z włókna”, to find each place that lists the worn layers.
- Changed: `README.md` (point 2 and "The mage made of parts", where "none of the five" is now "none of the seven"), both `parts.json`, `worn-things.ts`, `icons.test.mjs`, `drawings-list.test.mjs`, `drawings-page.test.mjs`. The other hits are about the items, not their layers.
- No code was taken over.

## Unread material

- `README.md`, `tests/view/icons.test.mjs`, `tests/view/drawings-list.test.mjs`, `tests/view/drawings-page.test.mjs`: changed by search, with only the passages around the change read.
- Everything else the handoff names was read in its ranges.

## Searches not found or unclear

none

## Choices

- **One motif for both characters**, placed for each figure, as the spec allows. The carrier's pack is the same grid on both; the straps and the shields differ.
- **Colours:** the shield pale with a wooden rim and the carrier dark brown with a pale roll, so that they part from the orange-brown leather kaftan. Rejected: the leather kaftan's colours for both. Cost if wrong: a recolour.
- **A strap across the chest** on the carrier, so that it reads as worn from the front too. Cost if wrong: a few pixels in three drawings.
- **The grids were written by a script** that sets the pixels, not by `grid.mjs` from text files. Only the PNG files are committed, as the spec asks.
- **The new test takes the characters from `ARCHETYPES`**, so a new archetype is checked too. In a ready frame it counts the depths that hold a pixel, since the parts' depths differ between frames.

## Problems

- Two of my own sampling runs overlapped in the one browser and mixed the outfits of the carrier's stills. I took those again alone; the leather outfit's stills of the mage are the ones the overlap cut short, which the table states.
