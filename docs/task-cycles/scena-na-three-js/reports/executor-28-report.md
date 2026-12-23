# Report: executor of slice 28 — the skill loop2-play tells how to hold the clock and prove the graphics card

- **Status:** done
- **Commit:** f349cc7d on `task/scena-na-three-js`, base 2e16d1e0

## Files

| File | Added | Removed |
| --- | --- | --- |
| `.claude/skills/loop2-play/SKILL.md` | 184 lines changed by `git diff --stat` | (part of the same count) |
| `.agents/skills/loop2-play/SKILL.md` | the same, byte for byte | |

Total: 358 insertions, 10 deletions over the two files.

What changed: a new section "Check the look of the scene" (start with the card, proof of the card, held clock, loss of drawing, blocked pictures); "Read the console" names `scene-not-drawn` as the game's own line; "Read motion from a stream of frames" now follows the canvas. The `description` is unchanged.

## Checks

| Command | Exit |
| --- | --- |
| `git diff --no-index .claude/skills/loop2-play/SKILL.md .agents/skills/loop2-play/SKILL.md` | 0, no difference |
| `npm test -- tests/agent_workflow/test_loop2_play_skill.py` (8 tests) | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0: 0 errors, 3 warnings, all dead paths in `guidelines/styleguide-browser-view.md` (lines 152 and 1709, files of the old scene, outside this slice) |
| the five `sh` blocks of the new section, extracted from the file and run with the port of this start | ran; results below |

The first run of `check_instructions.py` also warned that `main.js`, named in my new text, does not exist; I reworded that sentence and ran the diff, the test and the script again. The `sh` blocks did not change with the rewording.

Not run: the full gate and `progression` (the handoff forbids them), and `foundation_check.py` (not in the section's *Checks*, no foundation or guideline changed).

## Own-work check

Requirement: "nothing is written that was not run". Check: cut the `sh` blocks out of the committed text and ran them as they stand.

| Block | What it showed |
| --- | --- |
| config file, `close`, `open --config` | the browser opened and accepted the local certificate |
| renderer name | `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`, `still` false |
| held clock | both `performance.now()` readings 62673, the two files byte-equal |
| loss and regain | lost: no canvas, still picture, sentence; restored: canvas, neither |
| blocked pictures | once: still without sentence, then canvas; throughout: still and sentence, one line `code=pictures-missing`; next entry: canvas |

Also run, outside the blocks: the config made from `.playwright/cli.phone.config.json` (page 360 px wide, same card, held clock gives equal pictures); the frames command on a going map run (229 frames in 3 s) and on a paused one (1 frame); `playwright-cli console error` showed the `scene-not-drawn` line of the loss and of the pictures.

## Walk

The slice alters no behaviour a user sees in the running product: it changes a text for agents only.

## Choices

| Choice | Rejected | Cost if wrong |
| --- | --- | --- |
| The settings file of the browser is made by a command from the file the CLI already reads, under `.playwright-cli/` | a new file in the skill (the skill's test holds the list of its files) or in `.playwright/` (outside the *Change*) | one command more before each check |
| Pictures are blocked by making `HTMLImageElement.prototype.decode` fail in the page | blocking requests: the pictures are data URLs inside the built script (`scripts/build.mjs`, loader `dataurl`), so there is none | if the loader of pictures stops using `decode`, the block stops working and the reading shows a canvas |
| The commands are said to be those of the CLI; nothing is written for Playwright MCP | adapting them for MCP without running them | an agent on MCP has no described way to check the look |
| The `description` stays | naming the scene's look in it | an agent may not be led to the skill by that phrase; `AGENTS.md` already leads to it for a real browser |

The report of slice 27 gives no command for blocked pictures or for the loss, so both scripts are new here.

## Problems as observed

- On this computer a start of the CLI's browser with no extra arguments also read the NVIDIA card from the game's canvas (one reading). The skill keeps the arguments, which slice 27 and this run used, and makes the name, not the start, the proof.

## Reaches beyond the dispatch

- `src/browser/view/scene-host.ts`, `scene-view.tsx`, `scene-pictures.ts`, `stage.ts`, the loader of pictures in `app.ts`, the transitions in `run-screen.css`, the loader line of `scripts/build.mjs`: the selectors, the codes of the console line and the way pictures load.
- `tests/agent_workflow/test_loop2_play_skill.py`: what it holds about the skill.

## Working copies

- `.runs/executor-28/` (start log, cut-out blocks): removed.
- `.playwright-cli/` in the worktree (tool's files, my scripts and pictures): removed.
- The browser session was closed and `npm run local:stop` ended one start; its database under `.runs/local-start/` stays until the next start, as the skill says.

## Other places that state what changed

Searched the files git tracks, outside `.the-way`, for "one a second", "a paused map run gives", "`saved-game-load` or/is" and `scene-not-drawn`. The old sentences stood only in the two copies of the skill. `scene-not-drawn` stands besides in `src/browser/view/scene-host.ts:346`, `tests/view/scene-host-page.test.mjs:45` and `tests/view/scene-host-failures.test.mjs:14`, all consistent with the new text. No code was taken over.

## Unread material

none

## Searches not found or unclear

none
