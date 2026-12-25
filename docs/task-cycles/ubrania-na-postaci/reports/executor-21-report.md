# Report: slice 21 (make-change)

**Status:** done with concerns (the plan's `rg` check still prints matches, all in test fixtures; one test file outside *Change* was changed)

## Commit

`4090ab05` chore: :fire: remove the joined figure files and say how to add a worn thing

| File | + | - |
|---|---|---|
| `assets/sprites/{mage,craftsman}-{idle,run,death,parts}.png` | deleted (8 files) | |
| `README.md` | 12 | 2 |
| `.claude/skills/loop2-scene-art/SKILL.md` | 35 | 6 |
| `.agents/skills/loop2-scene-art/SKILL.md` | 35 | 6 |
| `scripts/mage-sprites.mjs` | 11 | 0 |
| `scripts/craftsman-sprites.mjs` | 11 | 0 |
| `tests/view/icons.test.mjs` | 0 | 8 |
| `tests/agent_workflow/test_scene_art_sheet_frames.py` | 8 | 8 |
| `tests/craftsman-sprites.test.mjs` (outside *Change*) | 33 | 6 |

## Mismatches with the plan

1. `tests/craftsman-sprites.test.mjs`, a file of the slice's *Checks* but not of its *Change*, read `craftsman-idle.png`, `-run.png` and `-death.png` in two tests (standing box in columns 16-47 and rows 30-63; lowest pixel on the last row). Deleting the files made both fail with ENOENT. I changed only where the figure is read from: the starting dress from the committed layer files `body` and `start-*` (columns idle 0, run 4, death 10, all six depth rows), bending from `craftsman-bend.png` as before. The asserted numbers are unchanged. The cause lies in the requirement (the files go).
2. The `git ls-files ... | xargs -0 rg -U '(mage|craftsman)-(idle|run|death|parts)\.png|kaftan\.png'` check, "whose printed matches are none", prints matches in `tests/view/` (scene-timeline, scene-round, scene-host, scene-host-failures, scene-timeline-effects, scene-timeline-moments, scene-described-movement, drawings-motion) and two in `tests/mage-sprites.test.mjs`. No match is outside tests. The view ones are the names the tests give a drawn figure (`scene-timeline-fixture.mjs` maps layers back to `<who>-<motion>.png` and `<who>-parts.png`), not files on disk; the two in `mage-sprites.test.mjs` are a made-up obsolete file in a scratch repository. All those tests pass. I did not rename them: none of these files is in my *Change*.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/icons.test.mjs` | 0 |
| `npm test -- tests/mage-sprites.test.mjs` | 0 |
| `npm test -- tests/craftsman-sprites.test.mjs` | 1 before the test change (2 fail, ENOENT), 0 after (7 pass) |
| `npm test -- tests/agent_workflow/test_scene_art_sheet_frames.py` | 0 |
| `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py` | 0 |
| `npm test -- tests/invariants/test_sprite_file_content.py` | 0 |
| `npm run build` | 0 |
| `npm run drawings -- --build-only` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 |
| the `rg` check | matches, see mismatch 2 |
| `heavy.py -- node --test --test-concurrency=2 "tests/view/*.test.mjs"` (beyond the plan, after the deletion) | 0 (4094 pass, 0 fail) |
| prettier `--check` and eslint on the changed JS and README; ruff check and format check on the Python test (ruff of the main checkout's `.runs/quality-venv`, run read-only: the worktree has none) | 0 |

The full gate and `tests/quality` were not run (common.md: CI on the pull request).

## Own-work check

- Requirement: the two script commands, run at the end, name no obsolete file and change none. Ran both: each wrote 23 files, printed 0 `obsolete` lines, and `git status` showed no change in `assets/sprites/` beyond the eight deletions.
- Requirement: the skill's new examples work. `cut` of the third frame of `mage-bend.png` gave 0 differing pixels; `measure` gave the figure 22 x 34 px; `preview` with `mage-bend.png@100,100#2/64` exit 0.

## Walk

The slice changes no behaviour a user sees: the game has drawn the layer files since earlier slices, and the eight deleted files were not loaded; so no walk, as the slice says.

## Other places that state what changed

- Searched `(mage|craftsman)-(idle|run|death|parts|*)` over the tree without `.the-way`: changed those in `README.md`, both skill copies and `PACK_OF_SPRITE`; `tests/craftsman-sprites.test.mjs` changed outside *Change* (it reads the files); test fixture names only named (mismatch 2). `guidelines/styleguide-browser-view.md:1646-1648` names `mage-*.png` and `craftsman-*.png` as globs, still true. No match in `foundations/`.
- Searched `death|idle|run|standing|dying sheet(s)`, `still draws`, `those eight`, `picture of its/his parts`, `four sheets`: the hits in `scripts/`, `src/browser/` comments, the skill (`sheet \`run\``) and `README.md` ("four sheets in `frames.json`") speak of the sheets of the materials and of the data, which still exist. No change.
- Lists written by hand that a new worn thing must enter (`GAME_LAYERS` in `tests/view/scene-pictures.test.mjs`, `LAYERS` in `tests/view/drawings-list.test.mjs`, the outfit labels in `tests/view/drawings-page.test.mjs`) are named in the new steps.
- Code taken over: none. The six-line how-to stands in the head comments of both scripts, `README.md` and the skill, as the slice's *Goal* asks.

## Choices

- Sheet-frames test: cuts the third frame with the test support's own PNG reader and writer, not with `sheet-frames.mjs cut`, so the input of the script under test is not its own output. The test was renamed, since it no longer reads an idle file.
- Skill: `measure` compares first frames only, so the scale example first cuts the standing mage into `.runs/<name>/mage.png`.
- `README.md`: also dropped "none of the seven shown by the game's pictures" (the game now shows them) and added one sentence that the game lays the layers over the body.

## Reaches beyond the dispatch

- `.claude/skills/loop2-scene-art/sheet-frames.mjs` and `tests/agent_workflow/scene_art_support.py`: how `measure` compares and how to cut a frame.
- `tests/view/worn-coverage.test.mjs`, parts of `worn-layers.test.mjs`, `scene-pictures.test.mjs`, `drawings-list.test.mjs`, `drawings-page.test.mjs`, `scripts/mage-materials.mjs`, `drawings-list.ts` (`outfitsOf`): to name the right tests and steps for a new worn thing.

## Working copies

`.runs/executor-21/` (edit scripts, logs, two preview pictures) under the worktree; removed.

## Unread material

None of the dispatch's passages: `task.md:61`, `spec.md:56-65` and `spec.md:212-216` were read after the commit and agree with the work. Named for the orchestrator: spec section 11 also asks the style guide (model files of the mage's style, the drawings page) and the tables of files in the guidelines to name the new files and say how a worn thing is added. Those files are not in this slice's *Change*; I did not check whether an earlier slice did it, beyond seeing that `guidelines/styleguide-browser-view.md:1646-1648` names the files only as `mage-*.png` and `craftsman-*.png`.

## Searches not found or unclear

- The worktree has no `.runs/quality-venv`.
