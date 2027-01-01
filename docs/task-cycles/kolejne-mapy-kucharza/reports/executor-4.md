# Report: executor of slice 4

**Status:** done with concerns (Slice 7 needs a vertical place for three of the pictures, below).

## For Slice 7: size, first column and bottom line

Columns and rows are those of the sheet's 336 x 152 canvas. "Bottom" is the lower edge of the picture against the line of the figures' feet; with the feet on `groundLine` (136), `place.y = groundLine + bottom`.

| File | Frame w x h | Frames | First column (`place.x`) | Bottom | `place.y` |
|---|---|---|---|---|---|
| `fed-grandfather.png` | 17 x 30 | 2, fed then hungry | 197 | 0 | 136 |
| `fed-mother.png` | 15 x 25 | 2 | 220 | 0 | 136 |
| `fed-daughter.png` | 17 x 24 | 2 | 244 | 0 | 136 |
| `fed-standing-trader.png` | 17 x 29 | 2 | 195 | 0 | 136 |
| `fed-sitting-trader.png` | 17 x 29 | 2 | 217 | +1 (the crate reaches one row lower) | 137 |
| `fed-hut.png` | 101 x 95 | 2, lit then dark | 194 | -6 | 130 |
| `fed-wagon.png` | 84 x 73 | 1 | 236 | +12 (the lying wheel and the crate) | 148 |

- The first columns differ from the script positions the slice's Goal names (hut 196, residents 196/220/244, traders 194/216): those are the drawing origins, the table gives the left edge of each file.
- The Goal's "foot 8 lines above the line of the figures" holds for the hut's walls; the ends of the logs reach lower, so the picture's lower edge is 6 rows above the line.
- The pictures are cropped to their drawn rows, with no transparent rows added below. The comment over `SCENE_FED` (`src/browser/sim/data/scene.ts`) says all the pictures reach down to the same line; that holds for the existing ones and not for the hut, the wagon and the sitting trader. Slice 7 either gives them their own `y` and corrects the comment, or asks for padded files. Padding cannot lower the wagon without moving the people off `groundLine`.

## Icons and colours

`pemmican.svg` needed no change of colour. Colours no icon file held, taken to the nearest held one by RGB distance:

| Icon | Drawing | File |
|---|---|---|
| `herb-broth` | `#b7d36a` | `#cfe46c` |
| `residents` | `#e8eef8` | `#f4f4f5` |
| `residents` | `#aebbd8` (shadow of the roof) | `#a9e3f2` |
| `residents` | `#4b3222` | `#5a3a28` |
| `residents` | `#f2b04a` | `#f2c14e` |

`#aebbd8` becomes a light cyan; by a weighted colour distance `#b9b0a4` would be nearer. I kept plain RGB distance; it reads as ice on the roof at 16 and 32 px.

The list of reserved pictures holds no entry, so nothing was removed there.

## Files and commit

Commit `7100adc6f` on the slice's branch (`task/kolejne-mapy-kucharza-s4`).

- `assets/sprites/fed-{grandfather,mother,daughter,standing-trader,sitting-trader,hut,wagon}.png` (new, binary)
- `assets/icons/{pemmican,herb-broth,residents}.svg` (new, +1 each)
- `README.md` (+1 -1), `tests/view/icons.test.mjs` (+7 -0)

## Checks

| Command | Exit | Result |
|---|---|---|
| first run of `npm test -- tests/view/icons.test.mjs`, `tests/invariants/test_sprite_file_content.py`, `tests/png-check.test.mjs` | 1 | failed: no `node_modules` under `wt-4` (`typescript-compiler/bin/tsc` not found). `test_icon_file_content.py` passed (0) in that run. |
| `python .runs/heavy/heavy.py -- npm.cmd ci` | 0 | |
| `npm test -- tests/view/icons.test.mjs` | 1 | 46 of 47 pass; the one failing case is "each icon the data and the interface name exists as a file, and each file is named by one of them", for `herb-broth`, `pemmican`, `residents`: announced by the Goal, repaired by Slice 7 (the dish icons with Slice 8 as the Goal says). |
| `npm test -- tests/invariants/test_icon_file_content.py` | 0 | 2 tests |
| `npm test -- tests/invariants/test_sprite_file_content.py` | 0 | 6 tests |
| `npm test -- tests/png-check.test.mjs` | 0 | 8 tests |
| `npx prettier --check tests/view/icons.test.mjs` | 0 | |

Free before the runs: 16.3 GB of memory, 52.5 GB of disk. Not run: the foundation check and `tests/quality` (not in the slice's Checks; no foundation change).

## Own-work check

Requirement: "copied pixel for pixel from the drawings" and "the whole stands as on the sheet". A script redrew each pose on an empty sheet canvas with the mock-up scripts' own functions and positions, then compared:

- each of the 13 drawings of people, hut and wagon equals its redrawn pose, and equals its frame cropped to the drawn pixels;
- each frame put back at the column and bottom of the table gives the redrawn canvas byte for byte;
- the three icons have the drawing's shape, and differ only in the colours of the table above;
- the drawings in the vault were only read.

Looked at: the frames beside the drawings at 4x, the icons at 16, 32 and 128 px, and both groups laid on the still pictures of `slope` and `wasteland` at the table's places, beside `wybrane.png`. Those composites have no light of night or dawn and no mage.

Scale against the standing mage (22 x 34 px), fed frame: grandfather 0.88 in height, mother 0.74, daughter 0.71, standing trader 0.85, sitting trader 0.85 (with the crate). The old man of `fed-old-man.png` is 0.97.

Pictures for the request, beside this report: `executor-4-slope.png`, `executor-4-wasteland.png`, `executor-4-icons.png`.

## Walk

The slice alters no behaviour a user sees: no data name the new files yet. The walk of both maps is Slice 7's.

## Reach beyond the dispatch

- `.runs/refine/kolejne-mapy-kucharza/` `people.py` (imported by my script beside `woz.py`) and `.runs/project-refinement/pierwsza-mapa-kucharza/wedrowcy.py`: to get the exact positions of the poses, which the cropped drawings do not keep.
- `.claude/skills/loop2-scene-art/reserved_icons.md`, `src/browser/view/scene-depth.ts`, `stage-light.ts`, `scene-picture.ts`: to decide how a vertical place is expressed.

## Working copies

- `wt-4/.runs/executor-4/` (scripts, composites, logs): removed.
- `node_modules` in `wt-4`, from `npm ci`: left, as the worktree's installed dependencies.
- By mistake `people.py` changes the working directory on import, so two of my preview pictures (`icons.png`, `icons-look.png`) were written into `.runs/refine/kolejne-mapy-kucharza/`. Neither name stood there before; one was moved out and one deleted. No other file of that directory or of the vault was written.

## Other places that state what changed

Searched for `fed-old-man.png`, `fed-lynx-kitten` and "sitting on a log".

- `README.md`, point 2 of "First run": changed.
- `src/browser/sim/data/scene.ts` (`SCENE_FED` and its comment), outside my Change: Slice 7.
- `tests/view/fed-pictures.test.mjs`, `drawings-list.test.mjs`, `scene-fed.test.mjs`, `scene-pictures.test.mjs`, outside my Change: they list the fed pictures that the data name today; they change with the data, not with these files.

No code was taken over.

**Unread material:** `guidelines/coding.md`: the first 150 lines. `guidelines/testing.md`: the first 250 lines. `guidelines/styleguide-browser-view.md`: the lines a search for pictures and icons found, and lines 1060-1100. `src/browser/AGENTS.md` whole. `.claude/skills/loop2-scene-art/SKILL.md:707-757` and `:111-193`: read from a saved output that began and ended a few lines off these ranges. The guideline files were read in part after the commit; the change adds pictures, one README sentence and seven rows of a test's list.

**Searches not found or unclear:** the slice's Goal asks for the size and first column of each picture and says nothing of the line each stands on, which differs for the hut, the wagon and the sitting trader.
