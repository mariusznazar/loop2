# Report: executor of slice 23

**Status:** done with concerns (what the human should judge by eye, and two items the drawings cannot show in some poses; see *Concerns*).

## Change

Commit `449fc87e` on `task/ubrania-na-postaci`, "style: keep the skirt of the craftsman's leather kaftan at his back". Three binary files, no text lines:

| File | Bytes |
|---|---|
| `assets/sprite-sources/craftsman/leather-tunic.png` | 780 -> 778 |
| `assets/sprites/craftsman-leather-tunic.png` (script output) | 3460 -> 3451 |
| `assets/sprites/craftsman-leather-tunic-parts.png` (script output) | 763 -> 761 |

`src/browser/sim/data/worn-things.ts` and every drawing of the mage are unchanged. The scripts reported no obsolete output path.

## Checks

Each run through the queue of heavy packs after the correction, on the content of the commit; every one exit code 0:

- `npm test -- tests/view/worn-layers.test.mjs`
- `npm test -- tests/view/worn-coverage.test.mjs`
- `npm test -- tests/view/scene-figure.test.mjs`
- `npm test -- tests/mage-sprites.test.mjs`
- `npm test -- tests/craftsman-sprites.test.mjs`
- `npm test -- tests/invariants/test_sprite_file_content.py`
- `npm run build`, exit 0

Not run: the full gate (`npm test`), which common.md holds back on this computer. No new test: the correction is of drawn pixels, and the existing tests of the sprite files hold the output to its source; no test says that the hem "looks right".
No check command ran longer than 15 minutes. The walk took about 45 minutes of browser time.

## Own-work check

Requirement most likely unmet: an item covered in a pose that a moment of the walk happened to miss. Check: besides the browser, the game's own layer code was laid out for every distinct pose (130 of the mage, 132 of the craftsman) in 11 outfits, looked at, and the seen pixels of each item counted (`reports/executor-23-seen.mjs`; its needed import `reports/executor-23-sheet.mjs`; run from the repository root after a build). Result: cap at least 53, kaftans at least 33, carrier at least 40 pixels in every pose, in the full outfit too. Leggings and shield fall to 0-5 pixels in some poses (*Concerns*, 1 and 2).

## The walk

**What I did not check:** browsers other than Chromium; a real phone (the phone was a 360x740 touch viewport); the moments between the three to eight sampled in each doing, seen only in the sheets of poses outside the browser; fights against an animal other than the wolf; the window of the tutorial; at the phone size, the strike and the throw with every weapon (one weapon each there; at the computer size all). At the computer size, some sheets that hold only repeats of the strike and the throw with another weapon were captured and not looked at.

**Where:** Windows 11, headless Chromium through playwright-core 1.66.0, local game at `https://127.0.0.1:59731`, one browser at a time, 23 GB free memory. Computer 1280x720 (scene 672x304, 2x), phone 360x740 (scene 336x152, 1x). Graphics card that drew the scene: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`; movement was not reduced.

Outfits in every case marked *all*: starting clothes; each of the seven items alone; full with the fibre, the leather and the fur kaftan.

| What is checked | By what | Verdict |
|---|---|---|
| Standing, running; both characters, all, both sizes | scene of a map run, composed save | right |
| Death of hunger and of cold; same | same | right after the hem's correction; *Concerns* 1, 3, 4 |
| Gathering (7 resources), exploring, wandering, dropping; same | same | right |
| Campfire (make, light, flint, feed, dismantle), light and flint of an item, eating, both dressings, „Załóż”, crafting, repair, patch, sharpen; same | same | right; *Concerns* 1, 2, 4 |
| „Otul”, sense, renew, summon, patrol, „Wielka odnowa”; same | same | right; *Concerns* 1, 4 |
| Fight: strike with 5 weapons, kick, dodge, 5 spells, pressure, 5 throws, kick with the paw, a hit taken and held off, readiness; both characters, all, computer | fight with the wolf, composed save | right; *Concerns* 1, 4 |
| The same movements at the phone size, one weapon for strike and throw | same | same pixels as at 2x; right |
| Fibre cap covers the mage's hat | all the above | the hat is never seen under the cap |
| Siedziba (band and cards) and Postać, bare and full, both layouts | screens | figure and header picture show the tiles' items; no sideways overflow |
| Putting the cap on and taking it off in Postać, both layouts | tile's action | figure and header picture change at once |
| Joined run, both characters, real save on the server: Siedziba -> „Załóż” cap in the run -> break -> death -> Siedziba | Martwa strefa | right: the cap appears; the fibre kaftan is seen at minute 58 and the starting robe at minute 60, when it broke; death at minute 80 by the wolf; Siedziba and Postać then show cap, leggings, carrier and the starting robe, after a reload too |
| Browser console | all runs of the walk | empty |
| side observation | | on the screen of a map run the card „Wyposażenie” says „nic” while the character wears a cap, a kaftan, leggings and a carrier (*Outside the task's scope*) |

**What fell wrong and was corrected:** the back hem of the craftsman's leather kaftan poked out as a thin point and stood up as a spike in the last dying frames (the finding of slice 7's review). Corrected in the item's own material, both sprite scripts run. Tests: the six above.

**Left to a later slice:** none known to me.

### Concerns, for the human's eye

1. **The shield is hidden, or nearly, in some poses** (0-5 pixels): on the mage in one dying frame, one frame of running, gathering a herb, „Załóż”, hammering, renewing, one frame of the frost spell, a strike's follow-through, and both kicks; on the craftsman in the last three dying frames (0-2), one frame of renewing and the kick with the paw. This confirms slice 9's two points. The requirement lays the shield at the depth of the far arm, so the body stands before it there. Not corrected: it would need a different depth, against the requirement, or a clearly bigger shield, a drawing the human chose.
2. **The fibre leggings are little seen**: boots and long clothes cover most of them, and 0-3 pixels remain while sewing.
3. **Under the grey and blue layer of a death** the outline of cap, carrier and full outfit can be told apart at both sizes; the leggings, the shield on a lying figure and the kaftans from one another hardly can. This confirms slice 12's point. Not corrected: the layer colours all, not one item.
4. **The craftsman's cap looks tall and pointed** when he throws his head back („Otul”, a hit taken, eating, dismantling, first and last dying frames). It lies on the head, so it is not wrong by the requirement.

### Outside the task's scope

- „Wyposażenie” on the screen of a map run says „nic” for a character that wears four items: `gearBadges`, `src/browser/view/gear-lines.ts:213`, used at `src/browser/view/world-area.tsx:158`, lists only the main hand and the pockets. This cycle did not change that code. Now that the figure shows the clothes, the word contradicts the picture.

## Pictures for the request

Repository `mariusznazar/screenshots`, branch `loop2/ubrania-na-postaci`, directory `loop2/ubrania-na-postaci/`, all in commit `53cd64ab74ac12721fabb907efcb210d7cb464f9`, pushed. They show only the made-up account's characters.
Columns of the motion and fight pictures, left to right: starting clothes, cap, fibre, leather and fur kaftan, leggings, shield, carrier, full with fibre, leather and fur kaftan.

- Mage in the starting hat and in the fibre cap: `![Mage in the starting hat and in the fibre cap](https://github.com/mariusznazar/screenshots/blob/53cd64ab74ac12721fabb907efcb210d7cb464f9/loop2/ubrania-na-postaci/slice23-mage-hat-and-fibre-cap.png?raw=true)`
- Mage in motion, computer: `![Mage in motion, computer](https://github.com/mariusznazar/screenshots/blob/53cd64ab74ac12721fabb907efcb210d7cb464f9/loop2/ubrania-na-postaci/slice23-mage-motion.png?raw=true)`
- Craftsman in motion, computer: `![Craftsman in motion, computer](https://github.com/mariusznazar/screenshots/blob/53cd64ab74ac12721fabb907efcb210d7cb464f9/loop2/ubrania-na-postaci/slice23-craftsman-motion.png?raw=true)`
- Mage in motion, phone: `![Mage in motion, phone](https://github.com/mariusznazar/screenshots/blob/53cd64ab74ac12721fabb907efcb210d7cb464f9/loop2/ubrania-na-postaci/slice23-mage-motion-phone.png?raw=true)`
- Craftsman in motion, phone: `![Craftsman in motion, phone](https://github.com/mariusznazar/screenshots/blob/53cd64ab74ac12721fabb907efcb210d7cb464f9/loop2/ubrania-na-postaci/slice23-craftsman-motion-phone.png?raw=true)`
- Mage in a fight: `![Mage in a fight](https://github.com/mariusznazar/screenshots/blob/53cd64ab74ac12721fabb907efcb210d7cb464f9/loop2/ubrania-na-postaci/slice23-mage-fight.png?raw=true)`
- Craftsman in a fight: `![Craftsman in a fight](https://github.com/mariusznazar/screenshots/blob/53cd64ab74ac12721fabb907efcb210d7cb464f9/loop2/ubrania-na-postaci/slice23-craftsman-fight.png?raw=true)`
- Siedziba, starting clothes, computer: `![Siedziba, starting clothes, computer](https://github.com/mariusznazar/screenshots/blob/53cd64ab74ac12721fabb907efcb210d7cb464f9/loop2/ubrania-na-postaci/slice23-siedziba-bare-computer.png?raw=true)`
- Siedziba, starting clothes, phone: `![Siedziba, starting clothes, phone](https://github.com/mariusznazar/screenshots/blob/53cd64ab74ac12721fabb907efcb210d7cb464f9/loop2/ubrania-na-postaci/slice23-siedziba-bare-phone.png?raw=true)`
- Siedziba, full outfit, computer: `![Siedziba, full outfit, computer](https://github.com/mariusznazar/screenshots/blob/53cd64ab74ac12721fabb907efcb210d7cb464f9/loop2/ubrania-na-postaci/slice23-siedziba-full-computer.png?raw=true)`
- Siedziba, full outfit, phone: `![Siedziba, full outfit, phone](https://github.com/mariusznazar/screenshots/blob/53cd64ab74ac12721fabb907efcb210d7cb464f9/loop2/ubrania-na-postaci/slice23-siedziba-full-phone.png?raw=true)`
- Postać, mage in starting clothes, computer: `![Postać, mage in starting clothes, computer](https://github.com/mariusznazar/screenshots/blob/53cd64ab74ac12721fabb907efcb210d7cb464f9/loop2/ubrania-na-postaci/slice23-postac-mage-bare-computer.png?raw=true)`
- Postać, mage in starting clothes, phone: `![Postać, mage in starting clothes, phone](https://github.com/mariusznazar/screenshots/blob/53cd64ab74ac12721fabb907efcb210d7cb464f9/loop2/ubrania-na-postaci/slice23-postac-mage-bare-phone.png?raw=true)`
- Postać, mage in full outfit, computer: `![Postać, mage in full outfit, computer](https://github.com/mariusznazar/screenshots/blob/53cd64ab74ac12721fabb907efcb210d7cb464f9/loop2/ubrania-na-postaci/slice23-postac-mage-full-computer.png?raw=true)`
- Postać, mage in full outfit, phone: `![Postać, mage in full outfit, phone](https://github.com/mariusznazar/screenshots/blob/53cd64ab74ac12721fabb907efcb210d7cb464f9/loop2/ubrania-na-postaci/slice23-postac-mage-full-phone.png?raw=true)`
- Postać, craftsman in full outfit, computer: `![Postać, craftsman in full outfit, computer](https://github.com/mariusznazar/screenshots/blob/53cd64ab74ac12721fabb907efcb210d7cb464f9/loop2/ubrania-na-postaci/slice23-postac-craftsman-full-computer.png?raw=true)`
- Postać, craftsman in full outfit, phone: `![Postać, craftsman in full outfit, phone](https://github.com/mariusznazar/screenshots/blob/53cd64ab74ac12721fabb907efcb210d7cb464f9/loop2/ubrania-na-postaci/slice23-postac-craftsman-full-phone.png?raw=true)`
- Postać, the cap just put on, computer: `![Postać, the cap just put on, computer](https://github.com/mariusznazar/screenshots/blob/53cd64ab74ac12721fabb907efcb210d7cb464f9/loop2/ubrania-na-postaci/slice23-postac-mage-cap-put-on-computer.png?raw=true)`
- The fibre kaftan before and after it breaks in a run: `![The fibre kaftan before and after it breaks in a run](https://github.com/mariusznazar/screenshots/blob/53cd64ab74ac12721fabb907efcb210d7cb464f9/loop2/ubrania-na-postaci/slice23-break-in-the-map-run.png?raw=true)`

## Reaches beyond the dispatch

Read only, to compose the states and to know which movement each doing plays: in `src/browser/`, the modules `worn-layers.ts`, `scene-figure.ts`, `scene-movement.ts`, `scene-readings.ts`, `gear-lines.ts`, `world-area.tsx`, `character-gear.tsx`, `saved-game.ts`, `account-api.ts`, the data modules `scene.ts`, `actions.ts`, `maps.ts`, `items.ts`, `gear.ts`, `types.ts`, the modules of the drawings page; the two sprite scripts; the `parts.json` and frames files; fixtures of `tests/browser` and `tests/sim`.

**A deletion of files that were not mine.** In cleaning up I deleted `.playwright-cli/` of this worktree, taking it for mine without checking first. It held two files left by slice 22's executor (`console-2026-12-25T04-21-58-615Z.log`, `page-2026-12-25T04-21-58-887Z.yml`). That executor had already returned, git ignores the directory, and nothing here is known to need them; they are not restored. The console log's lines were a 401 on `/api/account` and two Canvas2D warnings.

## Working copies

`.runs/executor-23` (scripts, captures, the made-up account, and the clone of the screenshots repository, clean and pushed): removed. The local game was stopped. Kept beside this report: `executor-23-seen.mjs` and `executor-23-sheet.mjs`. Not mine and left: `.runs/checks/s19-console.txt`. `git status` is clean.

## Other places that state what changed

Searched `leather-tunic` in all tracked `.md`, `.ts`, `.mjs`, `.py` and `.json` files. Found the lists of file names and origins only (`README.md:32`, `README.md:41`, both `parts.json`, `worn-things.ts:97`, and tests under `tests/view/`). I read the matching lines, not whole files; those lines name the files, and none describes the shape of the hem. Nothing changed. No code was taken over.

**Unread material:** `guidelines/testing.md:1-157` read in part (about its first 15 KB); `guidelines/styleguide-browser-view.md:1868-1937` read in part (about its first 28 KB).

**Searches not found or unclear:** none.

## Choices and adaptations

- Playwright's library from Node in place of Playwright CLI, since the walk composed hundreds of states and wrote files. Rejected: CLI by hand; its cost is many fewer cases seen. Cost if wrong: none for the product.
- Composed saves answered by the browser's route for the walk, and a real save on the server for the joined run. Cost if wrong: a composed state the game cannot reach. Known instance: the craftsman was walked through spells he may not be able to learn, which only adds cases.
- The hem corrected in the item's material, not by depth: moving the kaftan's depth would change every other pose.
- No changed invariant test.

## Problems observed

- Movement `raiseLight` was at first missed, because the walk gave „Wielka odnowa” a target and the game refuses that; corrected in the walk's script and walked for both characters at both sizes.
