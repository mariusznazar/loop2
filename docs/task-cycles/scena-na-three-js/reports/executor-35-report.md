# Report: executor of slice 35 — the skill loop2-scene-art and the README describe the new scene

- **Status:** done
- **Commit:** ca785791 (base f2ac8589)

## Files changed

- `.claude/skills/loop2-scene-art/SKILL.md` — 51 lines touched
- `.agents/skills/loop2-scene-art/SKILL.md` — the same, byte for byte
- `README.md` — 2 lines replaced (build item 1; graphics item 2)
- git total: 3 files, 80 insertions, 26 deletions

In the skill: D-415 in its three places (maker judges, merge does not wait; the cold layer stays the human's); D-315 added to the rules list; a paragraph on the canvas, what the light falls on and what `forest-scene.png` is; the contrast check (samples of files are before the whole light, a frame of the game needs a browser that draws with the card, the four pixels of a 2 x 2 block may differ on the ground); the cover check (the still picture holds sky, snow and trees, page elements stand over the canvas); a new section "The still picture of the forest" with `npm run build` and `node scripts/forest-scene.mjs`.

In the README: the description of `forest-scene.png` and the script that draws it; the build description says the still picture stands in `main.js` and the licence of three.js is served as `dist/public/three-LICENSE.txt`.

## Checks

| Command | Result |
|---|---|
| `git diff --no-index .claude/skills/loop2-scene-art/SKILL.md .agents/skills/loop2-scene-art/SKILL.md` | exit 0, no difference |
| `npm test -- tests/agent_workflow/test_scene_art_preview.py` | exit 0, 7 tests |
| `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py` | exit 0, 7 tests |
| `npm test -- tests/view/icons.test.mjs` | exit 0, 51 pass |
| `npm test -- tests/forest-scene.test.mjs` (beyond the plan) | exit 0, 4 pass |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn |

Not run: the full gate and `progression` (excluded by the handoff); `foundation_check.py` (not in the slice's checks, no foundation or code file changed). No test was written: the change is prose.

## Each command of the skill, run once

The skill's example values are placeholders, so real files of the repository stood in for them, with outputs under `.runs/executor-35/` and `.playwright-cli/`.

- `preview.mjs --scene` (on `fire.png`), `sheet-frames.mjs cut` (0 differing pixels), `grid.mjs to-grid` and `to-png`, `sheet-frames.mjs measure`, `contrast.mjs` on `forest-scene.png` and `sticks.png`, `preview.mjs` with three `--put` over `forest-scene.png`: exit 0.
- `recolor.mjs`: the text's `--map #aaaaaa=#5a3d23` on `sticks.png` ends with exit 1, "no pixel of the region has the colour #aaaaaa" (`#aaaaaa` is a placeholder); rerun with `--map #9c794d=#5a3d23`: exit 0.
- `npm run build`, `node scripts/forest-scene.mjs`: the written picture equals the committed one (git showed no change of it).
- In a local start, a browser drawing with the card (ANGLE, NVIDIA RTX 3070 Ti, D3D11, `still` false): `playwright-cli screenshot`, both `eval` commands (ratio 1, width 1280, `.scene` 672 x 304 at 33,137), `frames.js | save-frames.mjs` (297 frames of 800 x 450), `flashes.mjs` with `--region 21,86,420,190 --scale 0.625` (at most 1390 moved px in one field, threshold 8525), `contrast.mjs` on the screenshot: exit 0.

## Own-work check

Requirement most likely missed: "preview.mjs and the commands of the skill take `forest-scene.png` as the ground as before; each command is run once and works". Check: the runs above; all work, with the `recolor` placeholder noted.

## Walk

The change alters no behaviour a user sees: it changes instructions for agents and the README.

## Reaches beyond the dispatch

- `scripts/forest-scene.mjs` whole, `scripts/static-files.mjs` and the head of `tests/invariants/test_application_build_output.py`, `src/browser/main.ts`: to state the build and the script as they are.
- D-550 to D-553 and the layer points of the section "The screen of a map run" of the style guide: what draws the scene and what the light falls on.
- D-315 whole (named as row 9), `.claude/skills/loop2-play/SKILL.md` (start, look of the scene, frames) to run the browser commands; `tests/agent_workflow/test_loop2_scene_art_skill.py` whole.

## Working copies

- `.runs/executor-35/` (inputs and outputs of the command runs) and `.playwright-cli/` (screenshot, frames, browser setting) in the worktree: both removed.
- The local start (`npm run local`, background task of mine) and my browser session: stopped. Its database under `.runs/local-start/` is the product tool's own file and is removed by the next start.

## Other places that state what changed

Searched, over tracked files without `.the-way`: `human judges`, `judges them`, `ocenia człowiek`, `człowiek ocenia`, `to the human at the` — no hit; `frame of a forest`, `tint of the scene's light` — the hits (`foundations/decisions.md` D-315, `src/browser/sim/data/scene.ts`, `src/browser/view/scene-picture.ts`) speak of the tint as it holds today, unchanged; `forest-scene` and `loop2-scene-art` — the other mentions (preview.mjs comment, tests, AGENTS.md, part map, coding guidelines) still hold. Nothing only named.

## Unread material

- `decisions.md` D-271 (row 7): read whole. `spec.md`, `task.md`: only the passages the handoff copies.

## Searches not found or unclear

- The handoff's ranges for D-415 differ from those in the plan's *Read* line (`14007-14020` against `14121-14137`); the handoff's current ranges held.

## Choices

- The new commands stand in their own section of the skill, not inside "The order of steps"; rejected: a sixth step there, which would read as a step of making a new picture. Cost if wrong: a move of one section.
- The `recolor` example keeps its placeholder `#aaaaaa`; rejected: a real colour of a real file, outside this slice's goal. Cost if wrong: a one-line edit.

## Problems observed

- In the screenshot of the running scene at minute 7 the far trees and snow are drawn as described; nothing wrong was looked for beyond the commands' own output.
