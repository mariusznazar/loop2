# Author report — rekwizyty-zasobow

- **Status:** done with concerns

The concerns are the browser session opened below the memory limit, and two errors of the foundation check that the base branch brings; both are described under "Problems as observed".

## Commits

- `fc01967f` feat: draw the fibre, the stone, the mushroom and the herb of the scene
- `47ebf78c` feat: stand a prop of its own for each resource of the map in the scene
- `a95b5b4d` docs: record the prop of each resource and the drawings of the game's own

Base `706b2019`. 19 files, +449 −198 in all.

## Files changed

- `.agents/skills/loop2-scene-art/SKILL.md` +22 −1
- `.claude/skills/loop2-scene-art/SKILL.md` +22 −1
- `README.md` +1 −1
- `assets/sprites/dry-grass.png` +- −-
- `assets/sprites/herb.png` +- −-
- `assets/sprites/mushrooms.png` +- −-
- `assets/sprites/stones.png` +- −-
- `foundations/decisions.md` +55 −55
- `foundations/invariants.md` +11 −1
- `src/browser/sim/data/scene.ts` +38 −12
- `src/browser/view/scene-actions.ts` +3 −6
- `src/browser/view/scene-gathering.ts` +11 −29
- `src/browser/view/scene-picture.ts` +8 −7
- `tests/view/icons.test.mjs` +16 −11
- `tests/view/scene-picture.test.mjs` +69 −37
- `tests/view/scene-pictures.test.mjs` +4 −0
- `tests/view/scene-props.test.mjs` +157 −0
- `tests/view/scene-timeline-effects.test.mjs` +15 −14
- `tests/view/scene-timeline.test.mjs` +17 −23

## What the change does

- Each of the seven resources has a prop of its own: a picture, a place, and the place and side where the character stands. The scene shows the props of the map's resources and no others.
- The character walks to the prop of what it gathers and faces it. The icon always flies from the prop and the dust always stands at it; the case "under the mage's feet" is gone from the code.

| Resource | Picture | x | line | left edge of the character's frame | faces |
|---|---|---|---|---|---|
| fiber | dry-grass.png 18x22 | 17 | 126 | 14 | left |
| moss (unchanged) | present | 40 | 128 | 32 | left |
| stick (unchanged) | present | 80 | 132 | 42 | right |
| stone | stones.png 17x13 | 104 | 130 | 63 | right |
| mushroom | mushrooms.png 16x16 | 192 | 132 | 187 | left |
| herb | herb.png 16x19 | 233 | 130 | 191 | right |
| berry (unchanged) | present | 252 | 122 | 224 | right |

## Checks

| Command | Exit code | Result |
|---|---|---|
| `node --test tests/view/scene-props.test.mjs` before the data held the props | non-zero | the red run of `scene-picture-coverage`: "the resource fiber has no prop in SCENE_PROPS" |
| focused Node tests after the code, before the old tests were updated | non-zero | 407 pass, 18 fail; each of the 18 stated the old behaviour (no prop of fibre, sticks, bush and moss on every map, the picture set, the table of packs) |
| `node --test --test-concurrency=3 tests/view/*.test.mjs tests/drawing-variants.test.mjs tests/forest-scene.test.mjs tests/png-check.test.mjs` | 0 | 3390 pass, 0 fail, 372 s |
| `npm run build` | 0 | |
| `npm run typecheck` | 0 | |
| ESLint on the changed `.ts` and `.mjs` files | 0 | |
| Prettier `--check` on the changed `.ts`, `.mjs`, `SKILL.md` and `README.md` files | none of these files was named | the command itself exited 1 for the two foundation files alone, which the repository does not keep in Prettier's form (their base versions differ from it too) |
| `python -B .the-way/elements/common/foundation_check.py` | not 0 | 2 errors, neither from this change; see "Problems as observed" |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings | |
| unittest `test_loop2_scene_art_skill`, `test_tracked_file_private_paths`, `test_function_and_file_size`, `test_sprite_file_content`, `test_cross_part_imports` | OK | 7, 1, 2, 2 and 11 tests |
| unittest `test_application_build_output` | OK | 9 tests, 379 s |

Did not run:

- `npm test`, the full gate: the handoff forbids it here; CI runs it.
- `test_loop2_container_sprites` (needs Docker): stopped unfinished at a limit of 200 s, so it gave no result. The list of the container's pictures is thus unchecked here.
- One earlier run of the focused tests was stopped by me before its end, when the order of at most three processes came; the run in the table replaced it.

No check ran longer than 15 minutes. No check failed and then passed on an unchanged tree.

## Own-work check

- **Requirement most likely not met:** a character at a prop does not hide that thing whole, while no two props overlap and the creature still fits on the right. Seven things in 336 columns leave little room.
- **Check:** `tests/view/scene-props.test.mjs` compares the rectangles for every prop, both facings, the fire and the waiting character; the browser walk looks at it for the mage and the craftsman.
- **Result:** passes; every gathered thing is seen beside the character at both sizes. What is covered is a neighbour: the character gathering fibre hides the moss, and gathering stone hides most of the sticks, for as long as it stands there.

## Walk

**Where:** Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` at `https://127.0.0.1:51252`. The scene was drawn by the graphics card: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`, no still picture in its place. Desktop: page area 1280x720, scene at 2x. Phone: page area 360x740 with touch, scene at 1x. The pace of the game was 1×.

**How the states were made:** composed with the game's own simulation two minutes before a gathering ends, sent by the ordinary save request, with the browser's clock held. They were not reached by playing.

| Case | By what | Verdict |
|---|---|---|
| Each of the seven resources gathered by the mage and by the craftsman: the character stands at its prop, faces it and does not hide it whole | desktop, 14 states, badge words read from the page and pictures looked at | right, 14 of 14 |
| The same by the mage at 360 px | phone, 7 states | right, 7 of 7 |
| The icon flies from the thing to the character at fibre, stone, mushroom, herb | place of the plaque read twice, 150 ms apart; pictures looked at | right, 4 of 4 |
| The dust of a miss stands at the thing at fibre, stone, mushroom, herb | pictures looked at | right, 4 of 4 |
| „Obchód” at the herb: walks there, bends, one icon | desktop | right |
| Each of the five resource sets shows its resources and no others | one map each, desktop and phone | right, 5 of 5 in both |
| A map run saved before the change, in the middle of gathering fibre, loads and goes on | save made by the simulation built from `706b2019`, loaded in the new game | right: no sentence about a damaged save, minute 29 to 31 |
| The badge over the head at the left edge is not cut | its box read against the canvas | right: 39.7 against 33 px on the desktop; 11.7 against 12 px on the phone, a rounding of 0.3 px |
| Nothing scrolls to the side | read in every state | right |
| Console | `.runs/checks/rekwizyty-desktop-console.txt`, `rekwizyty-phone-console.txt` | no line of the game's own |
| Side observation | | on Las the fibre has the pale yellow of dry grass before a green tree; it is read by its shape and by its light tone |

**What I did not check:**

- The landscapes of task 3 are not merged, so the criterion that depends on them (maps of five and six resources, the landscape hiding no prop, the props standing out from its ground) was not exercised.
- Fight, a met archetype, the specks after a solved map and the campfire over or beside the new things: not looked at in the browser. The tests hold that no prop overlaps the fire.
- `phone-measure.js` was not run: no control or text of the page changed. I read only whether the page scrolls to the side.
- Reduced motion, other browsers and a real phone.
- The craftsman, and the misses at stone, mushroom and herb, at 360 px.

Nothing fell wrong, so the walk led to no correction. No error outside the task's scope was seen in the running game.

## Is the dust seen against each new thing (D-415)

My judgement: yes at all four. The numbers are contrast ratios of each of the dust's five colours against every pixel of the thing; "median" is the pixel in the middle. No threshold is set.

| Thing | lowest median | highest median | what is seen |
|---|---|---|---|
| fibre | 1.75 | 2.90 | brown cloud over pale yellow; the tips of the blades stand out above it |
| stone | 1.78 | 2.98 | brown over grey; the cloud covers the whole stone, the hue tells them apart |
| mushroom | 2.02 | 3.05 | brown over the pale stem; the orange cap stands out above it |
| herb | 1.44 | 1.89 | the weakest in numbers; brown against green and violet, told apart by hue and by the cloud's round shape |

Against the snow of `forest-scene.png@168,140` the dust gives 3.13 to 8.33. Single dark colours of the things come near 1:1 with the darkest browns. Whole output: `reports/author-probe/dust-contrast.txt`.

## Screenshots for the human

Pushed to `mariusznazar/screenshots`, branch `loop2/rekwizyty-zasobow`, commit `a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca`. Each was looked at before the push: they show the made-up character "Agent" and no address. The commit is signed with the account's noreply address.

- ![the four new drawings with the three present props, the mage and the dust, at 2x and 1x](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/cztery-rysunki.png?raw=true)
- ![Pustkowie, desktop: berry](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/komputer-1-pustkowie.png?raw=true)
- ![Skraj lasu, desktop: berry, stick](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/komputer-2-skraj-lasu.png?raw=true)
- ![Las, desktop: berry, fibre, moss, stick](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/komputer-3-las.png?raw=true)
- ![Zbocze, desktop: berry, herb, mushroom, stick, stone](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/komputer-4-zbocze.png?raw=true)
- ![Las - jar, desktop: berry, fibre, herb, moss, mushroom, stick](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/komputer-5-las-jar.png?raw=true)
- ![Pustkowie, page area 360 px](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/telefon-1-pustkowie.png?raw=true)
- ![Skraj lasu, page area 360 px](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/telefon-2-skraj-lasu.png?raw=true)
- ![Las, page area 360 px](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/telefon-3-las.png?raw=true)
- ![Zbocze, page area 360 px](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/telefon-4-zbocze.png?raw=true)
- ![Las - jar, page area 360 px](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/telefon-5-las-jar.png?raw=true)
- ![each new thing before a miss (left) and under the dust of the miss (right), enlarged from the running game](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/kurz-przy-rzeczach.png?raw=true)
- ![the mage and the craftsman gathering each of the four new resources](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/zbieranie-mag-i-rzemieslnik.png?raw=true)

## Foundation entries

| Entry | Kind | Meaning (English) | Znaczenie (po polsku) |
|---|---|---|---|
| D-316 (part) | the cycle's: projected, and the sentence on the tint reworded | The scene always shows the props of the resources the map holds, and no others. | W scenie zawsze stoją rekwizyty zasobów, które ma mapa, i żadne inne. |
| D-318 (whole) | the cycle's: projected, and examples changed | The character walks to the prop of what it gathers, and elsewhere to the fire, the right edge or the middle. | Postać idzie do rekwizytu tego, co zbiera, a poza tym do ogniska, prawej krawędzi albo na środek. |
| D-364 (part) | projected | The character always faces the prop it gathers from; the case with no prop is gone. | Postać zawsze jest zwrócona do rekwizytu, z którego zbiera; przypadek bez rekwizytu znika. |
| D-365 (whole) | projected | The icon of a gathered thing always flies from the prop. | Ikona zebranej rzeczy zawsze wylatuje od rekwizytu. |
| D-366 (whole) | projected | The dust of a miss always stands at the prop. | Kurz po chybieniu zawsze staje przy rekwizycie. |
| D-271 (part) | the cycle's: projected, narrowed to the four things, and a pair of examples added | Things no pack gives are drawn for the game, in the spirit of Pixel Crawler and traced from no pack. | Rzeczy, których nie daje żadna paczka, gra ma narysowane sama, w duchu Pixel Crawler i nieprzerysowane z żadnej paczki. |
| D-415 (part) | the cycle's: projected, and a pair of examples added | The maker draws a thing that has no picture yet, and the merge does not wait for the human. | Rzecz bez obrazka rysuje wykonawca, a scalenie nie czeka na człowieka. |
| D-720 (new, part) | the cycle's: projected, and the words that say what a prop is added | The game's data name the prop of each resource, and it enters the game together with the resource. | Dane gry nazywają rekwizyt każdego zasobu, a rekwizyt wchodzi do gry razem z zasobem. |
| `scene-picture-coverage` (new) | projected, narrowed to resources | Every resource names a picture for the scene that no other resource names. | Każdy zasób ma w scenie obrazek, którego nie ma żaden inny zasób. |
| `sprite-credits` (part) | the cycle's | The pack of a file is checked only for a file that comes from a pack. | Paczkę pliku sprawdza się tylko przy pliku, który pochodzi z paczki. |

The exact places of the props are data in `SCENE_PROPS` (row 1), held by a test and by no entry. In D-316 one sentence about the tint of the light was shortened with the same meaning ("it changes neither the brightness of the picture nor the game"), because the entry had passed the limit of 600 words by four.

The sentence of D-415 was not confirmed by the human, which its rationale says. No answer in this cycle is the human's approval.

## Choices

- **Every resource has its own place;** the exemption for fibre and stone was not used, so no test stops a map that has both. Cost if wrong: the left side is close.
- **Fibre far left, stone between the sticks and the fire, mushroom and herb on the right with the character between them.** Rejected: stone far left (the fibre by the fire would be hidden on more maps); a thing to the right of the bush (the character could not reach it with the creature in the frame); a thing between the moss and the sticks (hidden by the character at either). Cost if wrong: numbers in one file.
- **The present props were not moved.**
- **The test of a repeated picture compares pixels too,** not only the file name: a copied file under another name is the same picture to the player, and reading seven small files costs nothing. Cost if wrong: none seen.
- **Fibre is drawn as a clump of dry grass;** a sheaf and a flax plant were drawn first and read as other things.
- **Changed tests of invariants:** the tests of `sprite-credits` in `tests/view/icons.test.mjs` now know "The game's own drawings" beside the four packs. `tests/view/scene-picture.test.mjs` changed its expected props. The cause of both is the task's requirement.
- No threshold of the size rule was moved.

## Reaches beyond the dispatch

- The project's definition file, for the projected wording of the entries (sha256 begins b08713b34bcd).
- The element skills of `.the-way`, read as the method of the foundation step.
- D-367, D-319 and D-540, read to see whether they still hold; they do.
- The simulation of `706b2019`, built in my directory for the save made before the change.

## Working copies

All stood in `.runs/author/`, the build of the base (`base/`) and the clone of the screenshots repository (`screenshots/`) among them, and the browser tool's files in `.playwright-cli/`; both directories were removed. Kept: the inputs and results of the walk and the contrast in `reports/author-probe/`, the consoles in `.runs/checks/`, and the image in `.runs/for-human/`, which is not committed. The local game was stopped.

## Other places that state what changed

Searched the tracked files outside `.the-way` for "under the mage's feet", "has no prop", "sticks, the berry bush", "four packs" and their Polish forms, and `foundations/` for props, sticks and fibre.

- Changed: `README.md` point 2, both copies of `loop2-scene-art/SKILL.md`, the entries above, the tests listed above.
- Found and still true: D-319, D-349, D-315, D-367, D-540; `src/browser/drawings/drawings-list.ts` takes the props from `SCENE_PROPS`, so the drawings page shows the new ones by itself.
- Outside my change: none found. The part map, the glossary and the environment facts needed no change.
- No code was taken over, so there are no repeats to name.

## Unread material

- `guidelines/testing.md`: read in part (about the first 57 of 185 KB, much of it padding of tables).
- `guidelines/styleguide-browser-view.md`: read in part (the screen of a map run, the examples, and every line that names the scene or a picture).

## Searches not found or unclear

- No test cites the invariants `application-build-drawings` and `drawings-server-access` with an `invariant:` line, though the foundation says a test holds them.

## Problems as observed

1. **I opened a browser below the memory limit once.** The first opening of the browser came right after a reading of 5697 MB free, below the 6 GB the handoff requires: my command printed the number and did not stop on it. I closed the browser after one sign-up. Every later opening went through a script that refuses below 6144 MB; it refused once.
2. **The foundation check ends with 2 errors:** `foundations/invariants.md` lines 531 and 611, `application-build-drawings` and `drawings-server-access` have no test that cites them. Both come from commit `419f5f7a` of the base branch, and the base holds no such line either. They will stop the gate, since `npm test` runs this check, until the task of the drawings page corrects them. I did not touch them.
