# Report — slice 19, Pustkowie and the den

**Status:** done

## Commit and files

`f1462047b77e0056a76e1664d15d7f74b22f8d10` on `task/krajobrazy-map`, base 28d3b3e4. Not pushed.

| File | + | − |
|---|---|---|
| `src/browser/sim/data/landscape-wasteland.ts` (new) | 165 | 0 |
| `src/browser/sim/data/landscape-den.ts` (new) | 110 | 0 |
| `src/browser/sim/data/scene-landscape.ts` | 6 | 0 |
| `src/browser/main.ts` | 4 | 0 |
| `README.md` | 1 | 1 |
| `guidelines/coding-content-data.md` | 2 | 0 |
| `assets/sprites/wasteland-*.png` (9 new) | tree-broad, tree-bent, tree-slim, far, frost-broad, frost-small, clay, ground, scene | |
| `assets/sprites/den-*.png` (10 new) | ledge, slab, ribs, skull, bones, far, frost-broad, frost-small, ground, scene | |

No case of a test was edited.

## Checks

Each run after `git add`.

| Command | Exit |
|---|---|
| `npm test -- tests/view/scene-landscape.test.mjs` | 0 |
| `npm test -- tests/view/icons.test.mjs` | 0 |
| `npm test -- tests/scene-stills.test.mjs` | 0 |
| `npm test -- tests/sim/map-landscapes.test.mjs` | 0 |
| `npm test -- tests/view/drawings-list.test.mjs` | 0 |
| `npm test -- tests/view/scene-pictures.test.mjs` | 0 |
| `npm test -- tests/view/map-landscape.test.mjs` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/invariants/test_sprite_file_content.py` | 0 |
| `npm run typecheck` | 0 |
| `npx eslint src/browser/sim/data src/browser/main.ts` | 0 |
| `npx prettier --check src/browser/sim/data src/browser/main.ts` | "All matched files use Prettier code style!" |
| `python -B .the-way/elements/common/foundation_check.py` | "0 errors", read from its output; the exit code was hidden by a pipe |
| `npm test -- tests/invariants/test_application_build_drawings.py` | 0 |
| `npm test -- tests/invariants/test_application_build_output.py` | 0 |

No test was written first: the slice adds drawings and data, and the rules of layouts are held by tests that exist. Not run: `npm test` whole (CI is the gate), other tests, mutation tests.

**Own-work check.** Most likely unmet: that the cave reads as dark under the weather of its map. It was unmet at first: with the ledge at line 112 the afternoon dust turned the mouth light brown. I moved the ledge of `den1` to line 117 and drew its foot running back to the right, so that it keeps clear of the specks; shot again, the mouth is dark at the top, with a band of drifting dust across its lower half.

## The look

Headless Chrome through Playwright CLI on Windows 11, `npm run local`, 1280 px and 360 px page width, clock held, 10.3 to 10.6 GB of memory free at the readings. No other headless browser was running. Renderer read from the game's canvas in the runs at both widths: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`, `still` false. States were composed with the simulation's functions and sent by the save request; the campfire was written into the state by hand, because a program did not light one.

"Final" is the committed data. "Earlier" is a run before the last changes, which were: `den1` rearranged, the broad tree of `wasteland3` moved nearer, and the earth of both kinds made slightly lighter and less red.

| Case | Where seen | Verdict |
|---|---|---|
| Pustkowie (noon, overcast): place recognised, character and bush seen | both widths, final | right |
| Pustkowie II (sunset, clear) | both widths, final | right; the red light makes the ground close to the mage's robe, the dark outline separates it |
| Pustkowie III (dawn, dust) | both widths, final | right; at first the broad tree was almost lost in the dust, so it stands at line 111 now |
| Legowisko (afternoon, dust) | both widths, final | right; the ribs and the low rock are pale in the dust but readable |
| Legowisko II (night, dust), standing | both widths, final | readable at 360 px |
| Legowisko II, moving | 360 px final (in the discovery shot); 1280 px earlier | readable at 360 px |
| The bear beside the mage, both dens | 360 px final; 1280 px earlier | right |
| Gathering a berry | dens and Pustkowie II, 1280 px, earlier for the successful one; missed ones as below | right |
| Plaques of a discovery come out of a tree or the rock | Pustkowie I and II and den II at 360 px, final; Pustkowie III at 1280 px, earlier, its points unchanged | right |
| Plaques in Legowisko | 1280 px, **earlier only** | right then; the rock and both points moved afterwards, so the final points are held by the test and were not looked at |
| Campfire on the earth | Pustkowie I and Legowisko II, 1280 px, earlier | right; its glow shows on the earth |
| Still picture gives way without a jump | Pustkowie and Legowisko, 360 px, final (1280 px earlier): the pictures blocked, then released | trees and rocks keep their places, judged by eye on shots before and after, not on the moment of change |
| Equal scale, all five layouts | `scene-stills.mjs --layout --equal`, final | everything whole, nothing covered |
| Nothing looks like a prop | all shots | right; bones scattered flat on the ground looked like sticks, so they became one heap of thick, pale, knuckled bones |
| Side observation | console | no error in the runs that went through; one run stopped at the server's limit on new accounts (429) and passed after a new local start |

**Not checked:** the craftsman, the specks after a completion and the thick frost of a death of cold on these maps (the paths of the specks are held by the test); a successful gathering on the final data; the waiting mage in the middle of the clearing in the running game (only pasted on the still pictures); real phones.

Contrast of the character with the ground beside it, final, 1280 px, WCAG ratio of the figure's dark pixels (5th percentile by luminance) to the median ground: Pustkowie 5.48, II 2.96, III 3.34, Legowisko 6.41, II 2.79. No threshold applies.

The frost at the edge of the frame (D-271, 3:1), measured with `executor-19-frost.py` on the final 1280 px shots, the better of outline and fill against every pixel beside it: at worst 3.09 on Pustkowie, 3.09 on II, 3.21 on III, 3.09 in Legowisko, 3.33 in Legowisko II; none below 3. Not measured at 360 px or after a death of cold.

### For Slice 23: the dust of a missed gathering

These maps hold only the berry, so the cloud always lies over the bush and the mage's hands, not over bare earth. There it is **nearly lost**: brown on olive brown, on Pustkowie, more so in Legowisko and most at night in Legowisko II. The dust of a scuffle lies on the bare rusty earth and is seen, darker than the ground, in both dens.

Pictures beside this report: `executor-19-look-pc.png`, `executor-19-look-phone.png`, `executor-19-look-layouts.png` (left the scene's scale, right equal scale). No screenshot was pushed to the repository of screenshots, because the handoff forbids a push; the ones for the request have to be put there when it is opened.

## Choices

- **The den has its own tile, frost and far plain**, in the same colours as Pustkowie. Rejected: sharing Pustkowie's files, which the spec allows, but the slice asks for names that begin with the kind's key. Cost: about four small files.
- **Three trees on each map of Pustkowie**, each layout with another tree near. Rejected: more trees, which would fill the empty plain.
- **A dried puddle of cracked clay** as a mark, beyond the task's table: it breaks up the flat ground. It goes by removing one picture and three marks.
- **One drawing of the ledge for both dens**, on the left and on the right. Rejected: mirroring, which would turn its light. Cost if wrong: a second drawing.
- **Nothing standing is mirrored**; frost and the far strips are.
- The drawings were painted by scripts into grids of letters, and `grid.mjs to-png` made the PNG files. It warned of single pixels in the frost and twigs, which are intended, and of marks that do not reach their last row.

## Other places that state what changed

Searched, over the files git tracks without `.the-way`: `kinds (of place) drawn`, `lack kinds`, `dead-zone-ground`, `dead-zone-scene`, `DEAD_ZONE_LAYOUTS`, `landscape-dead-zone`, as the places that list the kind before this one. Found: `main.ts`, `scene-landscape.ts`, `README.md`, `coding-content-data.md`, all changed here. The comment "The kinds of place drawn so far … the data may lack kinds" in `scene-landscape.ts` stays true, since Zbocze and the ridge are missing. No code was taken over.

## The rest

- **Reaches beyond the handoff:** `tests/view/layout-rules.mjs`, `landscape-dead-zone.ts`, `landscape-lair.ts` and `landscape-words.ts` for the form and the rules; `loop2-play/SKILL.md` "Compose a game state", "Check the phone layout" and "End the check"; `merge-3-report.md`, which the handoff names; types and functions of the simulation for the composed states. The names of the other files in `reports/` were listed; none of them was opened.
- **Unread material:** `styleguide-browser-view.md` only in part (the start of its roles table and most of the section on the style of the mage and the wolf); `coding-browser-module.md` its first 90 lines; `README.md` line 32 not to its end, changed by search; D-271 without its Verification list past the first lines and what follows it.
- **Working copies:** `.runs/executor-19/` and `.playwright-cli/`, both removed; the browser is closed and the local starts stopped. The scripts are kept here as `executor-19-*`; their paths point at the removed directory.
- **Searches not found or unclear:** none.
- **Questions:** none.
