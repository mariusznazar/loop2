# Report — slice 14

- **Status:** done
- **Commit:** `31d1d0bb` — docs: say how to add a movement, a held thing and a figure (base `b8793f85`)

## Files (added / removed)

- `.claude/skills/loop2-scene-art/SKILL.md` 95 / 2 — new section "Movements"; the intro and the frontmatter description now name movements
- `.agents/skills/loop2-scene-art/SKILL.md` 95 / 2 — byte-for-byte copy
- `guidelines/styleguide-browser-view.md` 4 / 3 — the sentence on where the times stand, the list of files of the map run screen, the layers of the scene
- `tests/view/scene-picture.test.mjs` 2 / 1 — the stale comment only

## Third acceptance criterion (spec decision 11 against the built actions)

After `npm run build`, `parts-coverage.mjs` printed `26 actions, 0 problems`, exit 0. No action lacks a row, so there is no row to add to the cycle record and nothing the description cannot say.

## Checks

| Command | Exit / result |
|---|---|
| `npm run build` | 0 |
| `node .runs/task-cycles/ruch-osobno-od-rysunku/reports/parts-coverage.mjs` | 0, 0 problems |
| `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py` | 0, 7 tests (run again after the last edit of the skill) |
| `python -B .the-way/instruction-files/check_instructions.py` | first run: 0 errors, 2 warnings (`figures.ts` given without its path, one in each copy); after the fix: 0 errors, 0 warnings |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors (run before that one-path fix) |
| `node --test --test-concurrency=1 tests/view/scene-picture.test.mjs tests/view/scene-figure.test.mjs` | 0, 114 pass |
| `npx prettier --check` on the styleguide, the test and the Claude copy of the skill | pass (run before that one-path fix) |
| each path and name of the new text found in `src`, `tests`, `scripts` | all found |

Not run: the full gate (CI).

## Own-work check

The requirement most likely to be missed: "add a movement and its play by a change of data alone". I checked the text against `chooseMovement`, `heldOf`, `rowFor` and `picturesOfScene`. Two things a reader could get wrong are written out: a play's thing counts only for a hand the movement `holds`, and `when` does not count for a `{ way, place }` play. I did not try it by adding a row to the data and running the whole suite, so whether some test of today's data fails on the first real described play is not checked.

The slice changes no behaviour a user sees in the running product (documents and a comment), so there is no walk and no screen check.

## Choices

- The description of the skill now says "a picture, an effect or a movement", so that tasks 6 to 8 find the skill. Rejected: the body alone; cost if wrong: a few words in the description.
- The skill also says that a new picture goes into `README.md` point 2 and into `PACK_OF_SPRITE` of `tests/view/icons.test.mjs`, which a thing's picture needs. Cost if wrong: one extra sentence.
- The skill lists the tests of the trial among what its removal takes, beyond the four items of the Goal.

## Other places that state what changed

Searched the styleguide for `scene-timeline` and the tracked files for `scene draws no figure`, `Czasy ruchu sceny` and `loop2-scene-art`.

- Changed: the sentence on the times in the styleguide, and the list of files of the map run screen there, which named `scene-timeline.ts` alone for the movement and its times.
- Named only, outside my *Change*: `AGENTS.md:21` says to read the skill before adding or changing "a picture or an effect of the scene" and does not name a movement. The orchestrator then asked me to change it. I did not: `CLAUDE.md` loads `AGENTS.md` as the agents' instructions, and an agent's message cannot authorize me to change them. It waits for the human's approval. The smallest edit of that sentence: "Before adding or changing a picture or an effect of the scene, or a movement of a figure, read `.claude/skills/loop2-scene-art/SKILL.md`." `check_instructions.py` was not run for it, since nothing changed.

## Reach beyond the dispatch

- `src/browser/drawings/movement-rows.ts`, `scripts/drawings.mjs`, `src/browser/view/scene-pictures.ts`, parts of `scene-timeline.ts`, `tests/view/scene-figure.test.mjs`, `tests/view/icons.test.mjs`, `README.md` point 2 and `tests/agent_workflow/test_loop2_scene_art_skill.py`: to state in the skill what the code and tests actually ask.

## Working copies

`.runs/executor-14/` held the edit script and the logs; removed (see the return message if the removal failed).

## Unread material

The styleguide was read only in the passages named (the *Read* names no more of it).

## Searches not found or unclear

none
