# Slice 16 — the own mage of main moves by the description

**Status:** done

## Commits

- `0864ae23` — the merge of `origin/main` (`6bf92893`) alone, with two repairs it needed (below). 46 files.
- `f9498375` — `feat: :sparkles: move the game's own mage by the described movements`. 16 files, +299 −194. Not pushed.

| File | + | − |
|---|---|---|
| `src/browser/sim/data/figures.ts` | 108 | 124 |
| `scripts/mage-sprites.mjs` | 62 | 23 |
| `src/browser/drawings/trial-movement.ts` | 3 | 2 |
| `assets/sprites/mage-parts.png` | new, 1056 × 48 | |
| `assets/sprites/mage-bodies.png`, `mage-arms.png` | | removed |
| `tests/mage-sprites.test.mjs` | 77 | 12 |
| `tests/view/drawings-list.test.mjs` | 9 | 13 |
| `tests/view/scene-described-movement.test.mjs` | 7 | 3 |
| `tests/view/drawings-page.test.mjs` | 1 | 4 |
| `tests/view/icons.test.mjs` | 1 | 2 |
| `tests/view/drawings-motion.test.mjs` | 1 | 1 |
| `foundations/decisions.md` | 6 | 6 |
| `README.md` | 2 | 2 |
| `.claude/` and `.agents/skills/loop2-scene-art/SKILL.md`, identical | 11 each | 1 each |

**The merge.** Conflicts: both sides' text kept in the README, both skill copies, D-271, D-550, the order D-640 before D-710, `scene-picture.ts`, the icons and craftsman tests. Two repairs with no conflict marker: the figure of the wolf measured anew on main's new wolf (its test failed 535 pass / 1 fail, then passed), and a quotation of D-550 in `tests/view/character-screen.test.mjs` (foundation check 1 error, then 0).

**What the slice does.** `node scripts/mage-sprites.mjs` now writes a fifth file, `mage-parts.png`: the 22 drawings of the six parts, starting clothes over the body, 48 × 48 px each. main's four sheets came out unchanged. The mage's figure takes torso, head, both arms and both legs from it.

## Checks

| Command | Exit |
|---|---|
| `npm run build` · `npm run typecheck` · `npm run drawings -- --build-only` | 0 · 0 · 0 |
| `npm test --` each of `tests/mage-sprites`, `craftsman-sprites`, `view/scene-figure`, `view/icons`, `view/drawings-page` `.test.mjs` | 0 each |
| `npm test -- tests/invariants/test_sprite_file_content.py` · `test_application_build_drawings.py` | 0 · 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `node --test --test-concurrency=3`: mage-sprites, icons, camp-picture, character-screen, all `tests/view/scene-*` and `drawings-*`, on the committed tree | 0, 650 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| ESLint and Prettier on the changed files | clean |

An earlier run of the view tests gave 564 pass, 1 fail: `drawings-list.test.mjs`, "a movement added to the data is a row at each character", still expected the two removed pictures. Its expectation was updated; that is not a flaky test.

**Tests seen failing.** The tests were written after the code, so each was seen to fail on a deliberate break, then restored:
- parts drawn with the kaftan → "the command writes the four sheets and the parts…" and "the committed pictures of the mage are what the script makes…" failed (32 pass);
- one wrong cell number in the built figure → "the mage's figure in the game's data has each drawing of the materials…" failed (33 pass).
The exit codes of these two broken runs were not recorded, only the counts. A wrong point was not tried apart.

**Not run:** the full gate (CI runs it). No check ran longer than 15 minutes.

## Pixel comparison of the game with `origin/main`

As in slice 9: 104 scenarios, 360 instants, two sizes, 720 comparisons, drawn by the graphics card (NVIDIA RTX 3070 Ti, D3D11). **0 differ**, no page error, same badges and plaques. Controls: same build twice 0 pixels, next frame of standing 505, one added pixel 1.

At the first draw 28 comparisons differed, by at most 7 pixels. Each was drawn again, up to five times per build, and counts as 0 only because a screenshot of the old build is then byte for byte equal to one of the new; in each at least one build drew the same instant in two ways. Slice 9 saw the same in 31. The result: `slice-16-compare-result.json`.

## Walk of the drawings page

Windows 11, headless Chromium by playwright-cli, same card, `http://127.0.0.1:<port>/rysunki/`, served by the command's own `serveDrawings`. 13.4–14.4 GB of memory were free before each of the three browsers, one at a time.

| Case | By what | Verdict |
|---|---|---|
| Row "ruch próbny" at the mage and the craftsman, both sizes | page's document | passed |
| Each of 13 images, right and left, thing in hand, gone in one | canvases with a held clock | passed: 0 of the figure's pixels misplaced, 0 of the thing's wrong |
| Equal pixels, same colours in both sizes | same canvases | passed, spread 0 |
| Feet on the ground, hop above it, shadow, both arms and legs | my eye, enlarged and on the page | passed after the mend below |
| Plays, rests, starts again | real clock, 9 s per row | passed: 13 distinct images in order, both sizes in step |
| Reduced motion | emulated, two readings 1.8 s apart | passed: stands on one image, unchanged |
| A variant without part pictures | made-up variant "proba", removed since | passed: "Brakuje: mage-parts.png" |
| The craftsman | same measures and my eye | passed, its pictures unchanged |

**Mended after the look:** lying on its back with the head thrown back, the mage pushed the brim of its hat two or three pixels into the ground. The image now names the bowed head. No test holds this: the eye judges it, and the skill says to look.

**Weak spots left:** in the first and last image the thing hides the face, and raised in the hop it covers the hat; the order of the parts gives that, as in slice 13.

**Not checked:** other browsers, a phone, a fractional screen density, the kaftan in a described movement (the figure has only the starting clothes).

## Screenshots (looked at; made-up content only)

`github.com/mariusznazar/screenshots`, branch `loop2/ruch-osobno-od-rysunku`, commit `4c63a5f67e577b23de3d8074b9f06af2b880fb2c`. The three of the mage are new; the three of the craftsman were taken again and came out byte for byte the same, so all six links use this commit.

- ![Ruch próbny maga: każdy obraz, w obie strony](https://github.com/mariusznazar/screenshots/blob/4c63a5f67e577b23de3d8074b9f06af2b880fb2c/loop2/ruch-osobno-od-rysunku/trial-mage-every-image.png?raw=true)
- ![Ruch próbny rzemieślnika: każdy obraz, w obie strony](https://github.com/mariusznazar/screenshots/blob/4c63a5f67e577b23de3d8074b9f06af2b880fb2c/loop2/ruch-osobno-od-rysunku/trial-craftsman-every-image.png?raw=true)
- ![Rząd maga w ruchu, obie wielkości, z luką przy zmyślonej wersji](https://github.com/mariusznazar/screenshots/blob/4c63a5f67e577b23de3d8074b9f06af2b880fb2c/loop2/ruch-osobno-od-rysunku/trial-mage-row-in-motion.png?raw=true)
- ![Rząd rzemieślnika w ruchu, obie wielkości, z luką przy zmyślonej wersji](https://github.com/mariusznazar/screenshots/blob/4c63a5f67e577b23de3d8074b9f06af2b880fb2c/loop2/ruch-osobno-od-rysunku/trial-craftsman-row-in-motion.png?raw=true)
- ![Rząd maga przy ograniczonym ruchu](https://github.com/mariusznazar/screenshots/blob/4c63a5f67e577b23de3d8074b9f06af2b880fb2c/loop2/ruch-osobno-od-rysunku/trial-mage-row-reduced-motion.png?raw=true)
- ![Rząd rzemieślnika przy ograniczonym ruchu](https://github.com/mariusznazar/screenshots/blob/4c63a5f67e577b23de3d8074b9f06af2b880fb2c/loop2/ruch-osobno-od-rysunku/trial-craftsman-row-reduced-motion.png?raw=true)

## Foundation entries changed (the cycle's)

- **D-539.** EN: the script that joins the mage's parts also makes one picture of every part in the starting clothes, from which the scene puts a described movement together. PL: skrypt sklejający maga robi też jeden obraz wszystkich jego części w ubraniu startowym, z którego scena składa opisany ruch.
  - The violating example "a part of the mage in `assets/sprites/`" had become false. In its place, word for word: "a layer of the mage, its body without clothes or its kaftan, in `assets/sprites/`; the picture of the mage's parts changed by hand".
  - *Rationale* names the picture of parts; *Rejected* says `unknown` for it.
- **D-271.** EN: arms redrawn from a character's own frames are now an example of the craftsman, since the mage has parts of its own. PL: ręce przerysowane z klatek postaci są teraz przykładem rzemieślnika, bo mag ma własne części.
  - Complying example, word for word: "the arm of the craftsman redrawn from its own frames as an arm that a described movement moves". The binding text is unchanged.

In the merge, D-271 and D-550 hold both sides' text. D-640, D-710 and D-711 stay true of the mage and were not changed by the slice.

## Choices

- One picture of parts, a cell of 48 × 48 px each. Rejected: a file for each part. Cost if wrong: one function of the script and one table of data.
- The points stand in `parts.json` and again in `figures.ts`, held equal by a test. Rejected: `figures.ts` generated by the script. Cost: a changed point is written twice, and the test says where they differ. The boxes are held by `scene-figure.test.mjs`.
- The trial's lying image names another head, for both characters; the craftsman's head is painted into its body, so nothing changes there. Rejected: a change of the mage's head point, which would part it from main's sheets.
- The wolf and the quotation were repaired in the merge commit, so that commit passes its tests.

## Other sections

**Reaches beyond the dispatch.** Changed outside *Change*: `src/browser/drawings/trial-movement.ts`, the head of one image, because the look showed the fault there. In the merge, the wolf's figure. Read: `scene-figure.ts`, `scene.ts`, the styleguide's section on the mage and the wolf, the drawings tests, scripts of slices 9 and 13, the decision template of `.the-way`.

**Other places that state what changed.** Searched the files git tracks for `mage-arms`, `mage-bodies`, the pack's mage, "without arms", "made by hand", `mage-*`. Changed: the files above. After the change no file names the two removed pictures. Named only, outside *Change*:
- `guidelines/styleguide-browser-view.md:1624` takes `assets/sprites/mage-*.png` as the model of the style and as sheets the script joins; `mage-parts.png` now falls under that pattern, and both stay true.
- `foundations/part_map.md:81` and `guidelines/testing.md:442` stay true.

No code taken over.

**Working copies.** All removed: `.runs/executor-16`, the worktree of `origin/main` in it at `old`, the clone `.runs/screenshots`, `.playwright-cli/`, and the made-up variants in `assets/sprite-variants/characters/`. The probes are those kept as `slice-9-*` and `slice-13-*`, run with `executor-9` and `executor-13` changed to `executor-16`.

**Unread material:** the last lines of the decision template of `.the-way`, cut off in reading; `.claude/skills/loop2-play/SKILL.md`, read in its parts on starting, on the look of the scene and on screenshots, the rest not.

**Searches not found or unclear:** none.
