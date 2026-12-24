# Report — executor of slice 9, task krajobrazy-map

- **Status:** done with concerns
- **Commit:** 58eb0739 `feat: :sparkles: draw the still picture of every kind of place with one script` (base 64ec508a)

## Files changed

- `scripts/forest-scene.mjs` removed (-148), `scripts/scene-stills.mjs` added (+267)
- `tests/forest-scene.test.mjs` removed (-134), `tests/scene-stills.test.mjs` added (+322)
- `foundations/part_map.md` (+2 -2), `guidelines/coding-node-script.md` (+1 -1), `guidelines/testing.md` (+2 -2), `README.md` (+1 -1)
- `.claude/skills/loop2-scene-art/SKILL.md`, `.agents/skills/loop2-scene-art/SKILL.md`: the section of the still pictures rewritten, byte-identical

No picture under `assets/sprites/` changed.

## Checks

- `npm test -- tests/scene-stills.test.mjs`, written first, with `composeStill` drawing nothing: 6 pass, 6 fail (the strip, ground end, mark and wall cases among them, on their assertions; also the committed-pictures and the options cases). With the drawing: 12 pass, 0 fail, exit 0; run again after the commit: 12 pass.
- `node scripts/scene-stills.mjs`, then `git status --short -- assets/sprites`: empty.
- `npm test -- tests/invariants/test_node_script_rules.py`: exit 0 (2 tests, 1 expected failure).
- `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py`: exit 0, 7 tests.
- `git diff --no-index` of the two skill copies: no difference.
- `npm test -- tests/view/icons.test.mjs` (reads README): 53 pass, 0 fail.
- `npx eslint` on the two new files: no output. `npx prettier --write` on them; `--check` on the documents warns only about `foundations/part_map.md`, which warns the same on the base.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: 15 errors, output identical to the base's; none about the part map or these files.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- `npm test -- tests/quality/test_function_and_file_size.py`: **failed**, exit 1: `src/browser/view/run-entry.ts:76: Function 'createRunEntry' has too many lines (204). Maximum allowed is 200.` The file is unchanged since the slice's base 64ec508a, so it fails on the base; not one of the slice's Checks. See concern.
- Not run: the full gate (the session forbids it; CI on the request).

## Concern

`createRunEntry` in `src/browser/view/run-entry.ts` stands over the size threshold of D-425 (204 lines, limit 200) on the branch, from an earlier slice. The gate on the request will fail on it unless a slice or a fix splits it.

## Own-work check

Requirement most likely missed: "`forest-scene.png` stays byte for byte" (the script now draws in a new order with strips, marks and walls). Check: run the script into `assets/sprites/` and ask git. Result: `git status --short -- assets/sprites` empty; the test also compares the pixels.

## Walkthrough

The change alters no behaviour a user sees in the running product: the script is a developer's tool and the committed picture the game shows is byte-identical.

## Choices

- CLI: `[--layout <key>] [--equal] [existing directory]`. With either option a directory outside `assets/sprites/` is required (exit 2 otherwise), so a maker's picture cannot overwrite a committed one. Rejected: a default directory under `.runs/`; cost if wrong: one argument more to type.
- `--equal` alone draws every kind at equal scale.
- The sky is `--scene-sky`, the only sky colour the token file holds today; "colour of noon" becomes a token of its own with the light of the hours (Slice 11), which changes `skyColour()` here.
- `composeStill` and `firstLayouts` are exported so the made-up kind is tested in process, with pictures handed in.
- On one line a wall is laid after the things, as the stage's `standingOf` does.
- The tracing of the colours (D-315) and the pixels-only test (D-271) now run over every kind of the data; the sky-and-snow test stays the forest's.

## Reach beyond the dispatch

`src/browser/view/stage-landscape.ts` and `stage-camera.ts` (`FARTHEST_LINE`), read for the order of drawing and where the ground starts; `tests/view/layout-rules.mjs` in part, `.the-way/elements/part-map/skill/write.md`.

## Working copies

`.runs/executor-9/` (a copy of the script for the failing run, an edit script, the outputs of the foundation check, and a worktree of 64ec508a at `.runs/executor-9/base`): worktree removed with `git worktree remove --force` and `git worktree prune`, directory removed.

## Other places that state what changed

Searched for `forest-scene.mjs`, `forest-scene.test`, `forest_scene`, "still picture of the forest". All mentions of the script and its test are changed (all in the Change). Named, not changed, outside the Change: "still picture of the forest" still says what the screen shows in `.claude/skills/loop2-play/SKILL.md` and `.agents/skills/loop2-play/SKILL.md` (lines 259, 488), `src/browser/run-screen.css:1208`, `src/browser/view/scene-view.tsx:5` and `:38`; since slice 8 the still is that of the kind of the run's map (in the running game still the forest for every map while no other kind is drawn). In `foundations/decisions.md:5571` and `:13524` the phrase names the forest's own file, which stays true.

No code was taken over from another file: the script is the old one renamed and extended.

## Unread material

`foundations/decisions.md` D-271 and D-551 read at the given ranges; `foundations/invariants.md` sprite-file-content read; `tests/view/png-pixels.mjs` read; none unread.

## Searches not found or unclear

none
