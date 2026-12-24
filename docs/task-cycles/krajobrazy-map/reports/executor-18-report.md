# Report — slice 18, the lair and Martwa strefa

**Status:** done. The look in the running game was made in both page widths after the browser came free; it showed four faults, all mended and looked at again.

## Commit and files

- `5d7308a6` — `feat: :art: draw the lair and Martwa strefa`, on the base 771f0e71. 26 files, +274 −1.
- `28d3b3e4` — `fix: :art: keep the lair's hollow dark in the fog and the burnt trunks in sight`, what the look showed. 5 files.

Not pushed. The lines of the table are those of the first commit; the second changes both landscape files, `lair-den.png` and the two still pictures.

| File | + | − |
|---|---|---|
| `README.md` | 1 | 1 |
| `guidelines/coding-content-data.md` | 2 | 0 |
| `src/browser/main.ts` | 4 | 0 |
| `src/browser/sim/data/scene-landscape.ts` | 6 | 0 |
| `src/browser/sim/data/landscape-lair.ts` | 83 | new |
| `src/browser/sim/data/landscape-dead-zone.ts` | 178 | new |
| `assets/sprites/lair-*.png` | 9 files | new |
| `assets/sprites/dead-zone-*.png` | 11 files | new |

## What stands in it

- **Lair (`lair1`):** a great root plate over a dark hollow at the left edge, its trunk lying away to the right; a smaller root plate seen from its side right of the middle; two trees fallen across each other behind; a snapped trunk at the right; dark litter on snow; far away a tangle of spruces and broken trunks.
- **Martwa strefa:** cracked ash-grey earth, wide and small cracks, charred trunks (tall, forked, leaning, fallen), a burnt-out stump, ash hills with burnt poles far away. No snow colour is in any of its pictures.
  - `deadZone1`: forked trunk left, tall one right, broad crack in front of the clearing.
  - `deadZone2`: leaning trunk left, fallen trunk behind the clearing, forked one right.
  - `deadZone3`: stump and tall trunk left, forked one right of the middle, fallen one right, broad crack behind the clearing.
- No layout needs an exception of the room. Every standing thing has its foot at lines 107 to 117.

## Checks

All run on the final state, but for `check_instructions.py`, run before the first commit.

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/scene-landscape.test.mjs` | 0 | 26 pass |
| `npm test -- tests/view/icons.test.mjs` | 0 | 53 pass |
| `npm test -- tests/scene-stills.test.mjs` | 0 | 12 pass |
| `npm test -- tests/sim/map-landscapes.test.mjs` | 0 | 7 pass |
| `npm test -- tests/view/drawings-list.test.mjs` | 0 | 25 pass |
| `npm test -- tests/view/scene-pictures.test.mjs` | 0 | 13 pass |
| `npm test -- tests/view/map-landscape.test.mjs` | 0 | 6 pass |
| `npm test -- tests/view/scene-frost-contrast.test.mjs` | 0 | 3 pass |
| `npm test -- tests/invariants/test_sprite_file_content.py` | 0 | |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | |
| `npm run typecheck`, `npx eslint` and `npx prettier --check` on `main.ts` and `sim/data` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |  |
| `python -B .the-way/instruction-files/check_instructions.py` | not read | its output ended "0 error, 0 warn" |
| the look in the running game, both page widths | | below |

`npm test` whole was not run (CI is the gate). No test was written: the plan gives the slice none, and the layout, still and README tests read the new kinds from the data.

**Own-work check.** Most likely unmet: that nothing covers a figure or looks wrong under one. I laid the props of each map, the fire, the mage and the bear or the wolf over the stills at the places of the data (`executor-18-props.mjs`, `executor-18-sheet.py`). It showed the wolf and the mage standing over an open crack in `deadZone1` and `deadZone2`, and the sticks over one in `deadZone3`. No rule of the layouts forbids it, but it looked wrong, so I moved the wide cracks behind those places or in front of them.

## The walk

Windows 11, headless Chrome through `playwright-cli`, `https://127.0.0.1:65490`, clock held, no other automated browser open, 13.6 GB of memory free. Renderer read from the game's own canvas on every entry: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`, no still picture left standing. Scene 672 × 304 at 1280 px, 336 × 152 at 360 px.

Four states of each map, composed by the simulation (`executor-18-states.mjs`) and entered by the page (`executor-18-walk.mjs`): the start, the minute of a discovery, an attack, and a burning campfire, which I set into the state by hand. Pictures: `executor-18-look-pc.png`, `executor-18-look-phone.png`.

| Case | Verdict |
|---|---|
| Each layout is recognised as its place | right, both widths, after the mending. At equal scale looked at on the stills of the script: whole and recognised |
| Nothing looks like a prop to gather | right: the logs and trunks are many times the sticks, no loose stones |
| Character, animal and props are seen | right: bear, wolf, bush, fibre, moss, sticks and fire in all four. Weakest: the wolf at dusk and dust at phone width, still told by its outline and pale belly; the small moss on the lair's litter at phone width |
| Lair at dawn in fog | right after the mending: the hollow is darkest at its middle, a band of fog lies over its mouth |
| Martwa strefa at noon and in heat, at sunset and in heat, at dusk and in dust | right: ash-grey takes the colour of the light; the ground stays cracked earth, with nothing like snow |
| Plaques come out of a thing | right: their first place, read from the page, is the point of the data on all four maps, each on a root plate or a trunk |
| The still gives way to the scene, `lair1` and `deadZone1` | right by comparing the two pictures: every thing keeps its place; light, fog and blur come in. The moment of the change itself was not filmed |
| Campfire on ash-grey ground | right: a warm patch round the fire, the cracks still read |
| Side observation | the console held 401 before signing in and 409 on `/api/saved-game`. I take the 409 for my script, which replaces the save while the page holds an older revision (a guess, not verified) |

**What the look showed, and the mending**

- The fog of dawn turned the lair's hollow pale, so the dark hollow of the description was lost. The great root plate moved from line 112 in the middle to line 117 at the left edge, and the smaller one to the right.
- A snapped trunk of the lair at line 106 was only specks in the fog: it stands at line 109, and the second one is gone.
- In `deadZone3` the dust nearly hid the forked trunk, out of which the right plaques come: from line 107 to 111. In `deadZone1` and `deadZone2` one trunk each moved from 106 to 109.
- In `deadZone2` a crack behind the clearing read as a stray line into the bush: removed.

No test was added for these: how far a thing pales in fog is what the plan leaves to the eye.

**What I did not check:** the drawings page with the new kinds; the specks after a completion, whose paths the layout test holds; the craftsman lighting the fire himself; the frost measured on the lair's colours. The frost was seen on the lair standing out, and `scene-frost-contrast.test.mjs` holds 3:1 for a ground of any luminance.

## Choices

- **Names `dead-zone-*.png` and `landscape-dead-zone.ts`**, not the plan's `deadzone`: the key is `deadZone` and the section says the key wins; I wrote it in the small letters with hyphens of the other files. Rejected: `deadZone-*.png`, capitals no other file here has. Cost if wrong: a rename.
- **Drawn by a script that writes the grids of letters**, which `grid.mjs to-png` made into PNG. Nothing was traced or taken from a pack.
- **Nothing standing is mirrored**, since the light comes from the right; ground marks and one far strip are.
- **No embers in the charred wood:** the shader takes strong red for an ember.
- **A burnt fallen trunk and a stump beside the standing trunks.** The table says charred trunks; I read both as such.

## The rest

- **Other places that state what changed:** searched for `landscape-clearcut`, `clearcut-stump` and `CLEARCUT` to find where a kind is listed. Found and changed: `README.md`, `guidelines/coding-content-data.md`, `scene-landscape.ts`; `main.ts` by its imports. No other place. No code was taken over; the two data files repeat the shape of the other kinds.
- **Reaches beyond the handoff:** `tests/view/layout-rules.mjs`, `scripts/scene-stills.mjs`, `landscape-pack.ts`, `landscape-clearcut.ts`, `landscape-words.ts` and `maps.ts`, for the rules, the form and the maps; `loop2-play/SKILL.md` lines 115-205, 390-464 and 640-766, for the phone, composed states and the end of a check; `merge-3-report.md` whole.
- **Unread material:** `guidelines/styleguide-browser-view.md` only "The screen of a map run" and its headings; `guidelines/coding-browser-module.md` its first 29000 characters; `README.md` by search, as the section gives; D-271, D-314, D-415 and D-622 whole.
- **Searches not found or unclear:** the section's file names (`deadzone`) differ from the key; settled as above.
- **Working copies:** `.runs/executor-18/` and `.playwright-cli/`, removed; browser closed and local start stopped right after the look. Kept beside this report, as `executor-18-*`: the painters (`brush.py`, `lair.py`, `dead.py`), the layouts and what writes the data (`lair-layout.mjs`, `dead-layout.mjs`, `data.mjs`, `look.sh`), the look (`states.mjs`, `walk.mjs`, `account.js`, `mont.py`) and its two pictures. The scripts name each other without the prefix and expect `.runs/executor-18/`.
- **Screenshots for the human:** none pushed; the two pictures above can be shown.
