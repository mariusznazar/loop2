# Report — merge of main into the task branch, task krajobrazy-map

**Status:** done with concerns (the concerns are for the plan: slices 12, 13, 14, 22 and 25 are too large, and the plan's line ranges have moved; see below)

## Commits

- `ccc8c845` — merge of `origin/main` at 6bf92893 (drawings page, mage and wolf, browser tests).
- `f701107e` — second merge, of `origin/main` at 1e83181b (PR 240, the props), as the orchestrator asked while the first was under way.

Not pushed. No rebase. Decision numbers unchanged.

## What was joined, and the choices

First merge, 12 conflicts:

- `foundations/decisions.md` (D-550, D-271, D-315, D-415): both sides joined word by word against the common ancestor and compared by a script afterwards; every other decision equals its one changed side. D-271 opens with main's sentences on own drawings and keeps the branch's paragraph on the landscapes and the forest; its rationale now says that the landscapes other than the forest replace no picture of a pack, so they wait for no choice (D-415). The pack LPC Wolf is gone, as on main. D-620, D-621, D-622 and D-640 all stand.
- `tests/forest-scene.test.mjs` removed; main's change (shared helpers of `tests/node-script-support.mjs`) carried to `tests/scene-stills.test.mjs`.
- `src/browser/view/stage.ts`, `scene-landscape.ts`: the branch's types (kind and layout); main's `trees`, `snow` and `treePictures` no longer exist.
- Drawings page: `drawnMaps` in `src/browser/drawings/drawings-list.ts` gives the maps whose kind and layout are both drawn, in the order of the data. The choice „Mapa” offers those (today Las, Las — jar, II, III) and gives their landscape; the backgrounds use the same function. A map not drawn yet is left out, not shown in the forest that stands in for it in the game: the way rejected, offering all 29 maps, would show the same forest under many names. It fills up by data alone. The light is the common clear noon until slice 25.
- Variants: `scripts/drawings.mjs` gives `drawing-variants.mjs` the keys of a kind's `pictures`; both copies of the skill and `assets/sprite-variants/README.md` say so. The forest's keys are unchanged.
- `README.md` and `tests/view/icons.test.mjs`: one source "the game's own drawings" for both sides. README has one sentence starting `The own drawings of the game are `, which lists mage, wolf, things to gather, ravine; main's "Besides the packs, " is gone. **A slice adds its kind to that sentence.** Files that are not of a kind of place (mage, wolf, props) stand in `PACK_OF_SPRITE`; those of a kind do not.

Second merge, 3 conflicts (`README.md`, D-271, D-316, D-415 in `decisions.md`, `icons.test.mjs`): both sides kept; the tint paragraph of D-316 stays removed. The duplicate rejected ways of D-271 (landscapes / own drawings) are one. Rationale of D-622: seven places because each resource has a prop with its own place (D-720), in place of "may come".

## The layout check and the real places of the props

`tests/view/layout-rules.mjs` counted free gaps of 29 columns beside three props. It now reads the seven places from `SCENE_PROPS`.

- **Nothing of today's forest or ravine covers a prop.** All four layouts pass with no exception, so no layout changed and `ROOM_EXCEPTIONS` stays empty. Also looked at: still frames with the props of each map laid in (`merge-props.mjs` beside this report draws them; it is run from `.runs/merge/`), and the drawings page.
- `placesLeft` counts the places no taken column touches.
- A listed wall may take a place only where the map of the layout does not hold its resource (its prop does not stand there, D-316). In front of a prop the map does show, or of the fire, it is refused with an exception too. Without this rule no exception could take a place at all, since D-622 forbids a wall before a prop. If this choice is wrong, it touches only the option `resources` of `layoutFaults` and one test.
- The met figure at the fibre starts at column 6 (before: 24, at the moss), so the check of figures starts there.

### For the slices that draw the next kinds

Room: columns 16 to 319, lines 122 to 151. Places (columns; line of the foot; top line):

| Thing | Columns | Foot | Top |
|---|---|---|---|
| fibre | 17–34 | 126 | 104 |
| moss | 40–51 | 128 | 119 |
| sticks | 80–101 | 132 | 119 |
| stone | 104–120 | 130 | 117 |
| mushroom | 192–207 | 132 | 116 |
| herb | 233–248 | 130 | 111 |
| berry bush | 252–280 | 122 | 95 |

- A standing thing has its foot at line 121 or farther; then it stands behind every prop. A wall at line 122 or farther does too.
- A left wall nearer than that: within columns 0 to 15 only to line 135; from line 136 on only within columns 0 to 5. **This replaces the note "a left wall within columns 0 to 15 may come nearer".** A right wall ends at line 135 or farther, as before.
- The props rise above line 122, so they are seen against the foot of what stands behind: the fibre (straw yellow) and the bush (olive brown) stand before the side walls. Choose the walls' foot so that they show; no test holds this. On the ravine both show, by outline and snow.
- Marks may lie under props: in ravine 1 and 3 the mushroom stands on the frozen stream, in ravine 2 the sticks and part of the fire. All are readable; whether a mushroom on ice pleases is a matter of taste, left as it is.
- Resources by map: Zbocze (all three) holds stone, sticks, berry, mushroom, herb; the ravines and the pack's ground six (no stone); the edge of the forest and the ridge sticks and berry; Pustkowie and the den berry alone; the other forest maps, the lair and Martwa strefa sticks, berry, moss, fibre.
- The stone prop is a grey boulder with a small one beside it: no loose grey rocks of that size on Zbocze or the ridge (D-622).

## Checks, on f701107e

| Command | Exit | Result |
|---|---|---|
| `npm ci` | 0 | lock file changed by main |
| `npm run build` | 0 | |
| `node --test --test-concurrency=3` over `tests/view`, `tests/sim`, `tests/*.test.mjs` | 0 | no failure; 10 min 19 s |
| `npm run typecheck` | 0 | |
| `npx eslint src tests scripts` | 0 | |
| `npx prettier --check src tests scripts` | 0 | |
| `npm test -- tests/quality/test_function_and_file_size.py` | OK | |
| `npm test -- tests/invariants/<file>`: token values, cross-part imports, node script rules, sprite file content, application build drawings / output / kitchen sink, view framework, token sources, token contrast, simulation isolation, simulation type check | OK | node script rules has 1 expected failure, marked in the file, which equals main's |
| `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py` | OK | |
| `npm run drawings -- --build-only` | 0 | |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings | |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 13 errors, all quotations of the tint sentences of D-316, which slices 13 and 14 mend: `scene-host` 752, `scene-memory` 164, `scene-picture` 1018, 1037, 1089, 1099, 1124, 1138, `scene-timeline-moments` 394, 404, 416, 425, 446. Not run on origin/main; they come from this branch's change of D-316 |

A first run of the Node tests, on the first merge, was stopped after 4171 passing cases when the second merge was asked for; no failure to that point.

Not run: `npm test` whole (CI is the gate), the browser tests in `tests/browser/`, the other Python tests, mutation tests.

**Own-work check.** Most likely unmet: the drawings page with real landscapes and variants. Built with two trial variants (forest with all six trees, ravine with one picture) and opened in a browser on `ANGLE (NVIDIA GeForce RTX 3070 Ti Laptop GPU, Direct3D11)`: the forest and the ravines draw, the variant of the forest stands in its layout, the incomplete ravine variant names its 8 missing files, the map „Las — jar” reaches the things, no error but a missing favicon. Not looked at: the characters and creatures there, phone width, the game itself. The trial variants were removed. No screenshot is kept for the request.

No new test was seen failing first: the changed cases follow changed data and rules. The new cases (maps of the choice, listed wall and absent resource, column 6) hold both a passing and a refused example, save the choice of maps, which lists maps to be left out.

## Slices from 12 on

`python -B .the-way/task-cycle/slice_size.py .runs/task-cycles/krajobrazy-map/plan.md`, limit 150000 tokens:

| Slice | Tokens | Verdict |
|---|---|---|
| 12 | 203359 | too large |
| 13 | 175840 | too large |
| 14 | 207564 | too large |
| 22 | 212739 | too large |
| 25 | 152090 | too large |

- Slices 16 to 20 read 149649 to 149677 each. They all read files that each slice makes longer (`README.md` among them), so the later ones will pass the limit.
- 15, 23 and 26 fit only by ranges of one file.
- **The plan's line ranges have moved** in `foundations/decisions.md` (every range used from slice 12 on), `.claude/skills/loop2-play/SKILL.md`, `.claude/skills/loop2-scene-art/SKILL.md`, `tests/view/scene-picture.test.mjs` and `foundations/invariants.md:1337`. The sizes above count the old ranges. Agents should find entries by number until the plan is corrected. Unchanged: the ranges of `tokens.css` and the other ones of `invariants.md`.

## Other places that state what changed

Searched over git's files: `SCENE_LANDSCAPES`, `SceneLandscape`, `treePictures`, `forest-scene.mjs`, `forest-scene.test`, `LPC Wolf`, `violet robe`, `three/four packs`, `sticks, the bush`, `seven places`. Changed: the files above. Nothing left that says the old thing. Repeated code: the test helpers of `scene-stills.test.mjs`, merged into `node-script-support.mjs`.

## The rest

- **Reaches beyond the handoff:** the skills `loop2-play` (opening a browser with the card) and `ui_check.md`; `src/browser/view/scene-archetype.ts` for the figure at the fibre.
- **Unread material:** `task.md` not read; `spec.md` and `plan.md` in the passages on the drawings page, the entries and slices 22 to 26; `guidelines/testing.md`, `coding-node-script.md`, `coding-browser-module.md` and `styleguide-browser-view.md` only in part or in their diffs.
- **Working copies:** `.runs/merge/` (scripts, outputs, screenshots), removed; `dist/drawings/`, built with the trial variants, removed.
- **Searches not found or unclear:** none.
- **Questions:** none.
