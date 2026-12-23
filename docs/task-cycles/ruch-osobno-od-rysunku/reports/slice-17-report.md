# Slice 17 — the own craftsman of main moves by the description

**Status:** done

## Commits

- `0d7c7c87` — the merge of `origin/main` (`72ebd332`) alone. 43 files.
- `79e8d2f5` — `feat: :sparkles: move the game's own craftsman by the described movements`. 14 files, +226 −222. Not pushed.

| File | + | − |
|---|---|---|
| `src/browser/sim/data/figures.ts` | 114 | 118 |
| `scripts/craftsman-sprites.mjs` | 8 | 18 |
| `scripts/mage-sprites.mjs` | 14 | 5 |
| `assets/sprites/craftsman-parts.png` | new, 1056 × 48 | |
| `assets/sprites/craftsman-bodies.png`, `craftsman-arms.png` | | removed |
| `tests/mage-sprites.test.mjs` | 45 | 41 |
| `tests/craftsman-sprites.test.mjs` | 15 | 4 |
| `tests/view/drawings-list.test.mjs` | 5 | 5 |
| `tests/view/icons.test.mjs` | 1 | 2 |
| `foundations/decisions.md` | 4 | 7 |
| `README.md` | 2 | 2 |
| `.claude/` and `.agents/skills/loop2-scene-art/SKILL.md`, identical | 9 each | 10 each |

**The merge.** Conflicts in the README, both skill copies, D-271, D-539, the icons and craftsman tests. main's text of the own craftsman, fox and bear was taken, with the branch's text on the mage's parts put into it. In that commit alone, D-271 and the README still speak of the arms and bodies drawn from the pack's craftsman, since the files are still there; the next commit removes both. Nothing broke without a conflict marker: main did not change the wolf, the only animal with a figure, so nothing was measured anew. On the merge: build and typecheck 0, foundation check 0 errors, 667 tests pass.

**What the slice does.** `node scripts/craftsman-sprites.mjs` now writes a fifth file, `craftsman-parts.png`: 22 drawings of the six parts, starting clothes over the body, 48 × 48 px each. main's four sheets came out unchanged, and so did the mage's five files. The craftsman's figure takes all six parts from it.

## Checks

| Command | Exit |
|---|---|
| `npm run build` · `npm run typecheck` · `npm run drawings -- --build-only` | 0 · 0 · 0 |
| `npm test -- tests/craftsman-sprites.test.mjs` · `tests/mage-sprites.test.mjs` | 0 (7 pass) · 0 (35 pass) |
| `npm test -- tests/invariants/test_sprite_file_content.py` · `test_application_build_drawings.py` | 0 · 0 |
| `npm test -- tests/invariants/test_node_script_rules.py` | 0 (its one expected failure) |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `node --test --test-concurrency=3`: craftsman-sprites, mage-sprites, forest-scene, icons, camp-picture, character-screen, all `tests/view/scene-*` and `drawings-*` | 0, 668 pass |
| the same without forest-scene, camp-picture and character-screen, on the committed tree after the cleaning | 609 pass, 0 fail (read from the counts, exit code not recorded) |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| ESLint, Prettier on the changed files | clean |

**Tests seen failing**, each on a deliberate break since restored (the tests were written after the code):
- parts drawn with the kaftan → `npm test -- tests/craftsman-sprites.test.mjs` exit 1: "the command writes the four sheets and the parts…" and "the committed pictures of the craftsman are what the script makes…";
- one hand point moved by a pixel → `npm test -- tests/mage-sprites.test.mjs` exit 1: "the figure craftsman in the game's data has each drawing of the materials…".

**Not run:** the full gate (CI runs it). No check ran longer than 15 minutes.

**Own-work check.** Most likely unmet: "no pixel of the game differs". The comparison below is that check.

## Pixel comparison of the game with `origin/main`

As in slices 9 and 16, with a fight with the fox added: 108 scenarios, 376 instants, two sizes, 752 comparisons, drawn by the graphics card (NVIDIA RTX 3070 Ti, D3D11). **0 differ**, no page error, same badges and plaques. Controls: same build twice 0 pixels, next frame of standing 505, one added pixel 1.

At the first draw 30 comparisons differed, by at most 7 pixels. Each was drawn again, up to five times per build, and counts as 0 only because a screenshot of the old build is then byte for byte equal to one of the new. In each of the 30 at least one build drew the same instant in two ways. Slice 9 saw this in 31, slice 16 in 28. Result: `slice-17-compare-result.json`.

## Walk of the drawings page

Windows 11, headless Chromium by playwright-cli, same card, `http://127.0.0.1:61034/rysunki/`, served by the command's own `serveDrawings`. Free memory before the two browsers: 9.7 GB about a minute before the first, 10.2 GB right before the second. One at a time, both closed.

| Case | By what | Verdict |
|---|---|---|
| Row "ruch próbny" at the mage and the craftsman, both sizes | page's document | passed |
| Each of 13 images, right and left, thing in hand, gone in one | canvases with a held clock | passed: 0 of the figure's pixels misplaced, 0 of the thing's wrong |
| Equal pixels, same colours in both sizes | same canvases | passed, spread 0 |
| Craftsman: feet on the ground, hop above it, shadow, both arms and legs, lying | my eye, enlarged and on the page | passed |
| Nothing of a figure below the ground line | `slice-17-low.mjs`, lowest row of each image | passed: row 63 in every image, 58 in the hop, both characters |
| Plays, rests, starts again | real clock, 9 s per row | passed: 13 distinct images in order, both sizes in step |
| Reduced motion | emulated, two readings 1.8 s apart | passed: stands on one image, unchanged |
| A variant without part pictures | made-up variant "proba", removed since | passed: "Brakuje: craftsman-parts.png", "Brakuje: mage-parts.png" |
| Side observation | console | one 404, `favicon.ico`, asked by the browser |

`trial-movement.ts` needed no change.

**Weak spots left:** in the first and last image the thing hides the craftsman's face, as it does the mage's; the order of the parts gives that.

**Not checked:** other browsers, a phone, a fractional screen density, the kaftan in a described movement (the figure has only the starting clothes).

## Screenshots (looked at; made-up content only)

`github.com/mariusznazar/screenshots`, branch `loop2/ruch-osobno-od-rysunku`, commit `c1a9065d884ec20199f24dc743452e838dad6d4e`. The three of the craftsman are new; the three of the mage were taken again and came out byte for byte the same, so all six links use this commit.

- ![Ruch próbny maga: każdy obraz, w obie strony](https://github.com/mariusznazar/screenshots/blob/c1a9065d884ec20199f24dc743452e838dad6d4e/loop2/ruch-osobno-od-rysunku/trial-mage-every-image.png?raw=true)
- ![Ruch próbny rzemieślnika: każdy obraz, w obie strony](https://github.com/mariusznazar/screenshots/blob/c1a9065d884ec20199f24dc743452e838dad6d4e/loop2/ruch-osobno-od-rysunku/trial-craftsman-every-image.png?raw=true)
- ![Rząd maga w ruchu, obie wielkości, z luką przy zmyślonej wersji](https://github.com/mariusznazar/screenshots/blob/c1a9065d884ec20199f24dc743452e838dad6d4e/loop2/ruch-osobno-od-rysunku/trial-mage-row-in-motion.png?raw=true)
- ![Rząd rzemieślnika w ruchu, obie wielkości, z luką przy zmyślonej wersji](https://github.com/mariusznazar/screenshots/blob/c1a9065d884ec20199f24dc743452e838dad6d4e/loop2/ruch-osobno-od-rysunku/trial-craftsman-row-in-motion.png?raw=true)
- ![Rząd maga przy ograniczonym ruchu](https://github.com/mariusznazar/screenshots/blob/c1a9065d884ec20199f24dc743452e838dad6d4e/loop2/ruch-osobno-od-rysunku/trial-mage-row-reduced-motion.png?raw=true)
- ![Rząd rzemieślnika przy ograniczonym ruchu](https://github.com/mariusznazar/screenshots/blob/c1a9065d884ec20199f24dc743452e838dad6d4e/loop2/ruch-osobno-od-rysunku/trial-craftsman-row-reduced-motion.png?raw=true)

## Foundation entries changed (the cycle's)

- **D-539.** EN: each of the two scripts also makes one picture of every part of its figure in the starting clothes, from which the scene puts a described movement together. PL: każdy z dwóch skryptów robi też jeden obraz wszystkich części swojej postaci w ubraniu startowym, z którego scena składa opisany ruch. The violating examples and the *Rationale* now speak of both characters; *Rejected* says `unknown` for the pictures of the parts.
- **D-271.** EN: the paragraph on arms and bodies drawn from a character of a pack is gone, since no character of a pack is left. PL: znika akapit o rękach i tułowiach rysowanych z postaci z paczki, bo żadnej takiej postaci już nie ma. The entry's text now comes from main.
- D-640, D-710 and D-711 stay true and were not changed.

## Choices

- `makePictures(repository, character)` in `scripts/mage-sprites.mjs` writes the files of either character, and the craftsman's script calls it, as it already took its joining from there. Rejected: a third module for the joining — it moves code main has just settled. Cost if wrong: one move of functions.
- The test that holds a figure's points and pixels to the materials runs for both characters and stays in `tests/mage-sprites.test.mjs`. Rejected: a copy in the craftsman's test. Cost: a wrong point of the craftsman fails in a file named after the mage; the skill names that file.
- The craftsman's points stand in `parts.json` and in `figures.ts`, held equal by that test, as slice 16 chose for the mage.

## Other sections

**Reaches beyond the dispatch.** The template of decisions, for editing D-539 and D-271; `ui_check.md`, `walkthrough.md`; the styleguide's section on the mage and the wolf; the scripts of slices 9 and 13; `scene-figure.test.mjs`.

**Other places that state what changed.** Searched the files git tracks for `craftsman-bodies`, `craftsman-arms`, `craftsman-*`, "bodies without arms", "base character", "outfit", "painted into", "made by hand", "drawn apart", over line breaks. Changed: the files above. No file names the two removed pictures any more. Named only, outside *Change*:
- `src/browser/view/scene-figure.ts:83-116`, `src/browser/drawings/movement-rows.ts:123` and the field `legs` of `TorsoCell` in `figures.ts`: a body cell chosen by the posture of the legs. No figure of the game uses it since the pack's craftsman is gone; only tests do. Left in place, since removing it changes the view and its tests outside this slice. The orchestrator may want to decide on it.
- `guidelines/styleguide-browser-view.md:1626` and `:1632`, `guidelines/testing.md:442`, `foundations/part_map.md:117` stay true.

**Code taken over:** the writing of the files, equal in the two scripts, merged into `makePictures`. The rows of the two figures in `figures.ts` have the same shape with other points; they are data and stay apart.

**Working copies.** All removed: `.runs/executor-17` with the worktree of `origin/main` at `old`; the clone `.runs/screenshots`; the made-up variants in `assets/sprite-variants/characters/`; `dist/browser/harness-entry.js`. The probes are those kept as `slice-9-*` and `slice-13-*`, run with `executor-9` and `executor-13` changed to `executor-17`; `slice-17-low.mjs` runs from the same directory.

**Unread material:** `guidelines/testing.md`, only its beginning and its list of files; `.claude/skills/loop2-play/SKILL.md`, only its parts on the look of the scene and on screenshots; `task.md`, `spec.md` and `plan.md`, not opened, the handoff carrying the section.

**Searches not found or unclear:** none.
