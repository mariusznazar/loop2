# Report — slice 9: the game looks as before, pixel by pixel

- **Status:** done with concerns. No pixel differs between fe5dce56 and 8fce4f63 in any of the 720 comparisons; 31 of them needed a redraw (below). No file changed, no commit.
- Base of the slice and branch head: 8fce4f63. Old build: fe5dce56.

## How compared

A page of my own for each build (`slice-9-entry.js`) runs that build's real scene host, stage and `SceneView` with its own stylesheets and pictures, on a clock the page holds. Both builds get the same states, composed once with the branch's simulation (`slice-9-compose.mjs`, 52 cases per character). One browser (Playwright CLI, own session, `--use-angle=d3d11`), one page, one build after the other. Compared: a screenshot of the `.scene` element, so the canvas with the badge and the plaques over it. 672x304 at a 1280x720 page area, 336x152 at 360x740.

Renderer (the only one seen): `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`. Every draw: scene drawn (no still picture), the size of its column, no page or console error, the same count of badges and plaques in both builds.

## Controls

- One build drawn twice: 0 differing pixels.
- Difference made on purpose, one red 1x1 element over the scene: 1.
- Difference made on purpose, the new build 160 ms later (next frame of standing): 1346.

## Table (differing pixels of instants compared)

| Group | Case | mage 672x304 | mage 336x152 | craftsman 672x304 | craftsman 336x152 |
|---|---|---|---|---|---|
| standing | stand in the clearing | 0 of 4 | 0 of 4 | 0 of 4 | 0 of 4 |
| standing | stand at the right edge | 0 of 2 | 0 of 2 | 0 of 2 | 0 of 2 |
| standing | stand facing left after a walk | 0 of 2 | 0 of 2 | 0 of 2 | 0 of 2 |
| walking | walk right | 0 of 5 (2 redrawn) | 0 of 5 | 0 of 5 (1 redrawn) | 0 of 5 |
| walking | walk left | 0 of 4 | 0 of 4 | 0 of 4 | 0 of 4 |
| bending right | bend at the stick | 0 of 5 | 0 of 5 | 0 of 5 | 0 of 5 |
| bending right | bend at the berry bush | 0 of 3 | 0 of 3 | 0 of 3 | 0 of 3 |
| bending left | bend at the moss | 0 of 4 | 0 of 4 | 0 of 4 | 0 of 4 |
| bending left | walk to the moss and bend | 0 of 5 | 0 of 5 | 0 of 5 | 0 of 5 |
| bending right | walk to the berry bush and bend | 0 of 3 | 0 of 3 | 0 of 3 | 0 of 3 |
| bending | bend for fibre (no prop) | 0 of 2 | 0 of 2 | 0 of 2 | 0 of 2 |
| bending | patrol at the stick | 0 of 2 | 0 of 2 | 0 of 2 | 0 of 2 |
| fight | wolf attacks at the right edge | 0 of 6 | 0 of 6 | 0 of 6 | 0 of 6 |
| fight | wolf attacks in the clearing | 0 of 4 (1 redrawn) | 0 of 4 | 0 of 4 | 0 of 4 |
| fight | bear attacks by a fire | 0 of 3 | 0 of 3 | 0 of 3 (1 redrawn) | 0 of 3 (1 redrawn) |
| death | death of cold at the right edge | 0 of 8 (1 redrawn) | 0 of 8 | 0 of 8 (1 redrawn) | 0 of 8 |
| death | death of cold while bending left | 0 of 4 | 0 of 4 | 0 of 4 | 0 of 4 |
| death | death of hunger at the right edge | 0 of 8 (4 redrawn) | 0 of 8 | 0 of 8 (2 redrawn) | 0 of 8 |
| death | death of hunger while bending left | 0 of 4 | 0 of 4 | 0 of 4 (2 redrawn) | 0 of 4 |
| death | dead at a first draw | 0 of 1 | 0 of 1 | 0 of 1 | 0 of 1 |
| other | stand by a small fire | 0 of 2 | 0 of 2 | 0 of 2 | 0 of 2 |
| other | bend by a full fire | 0 of 2 | 0 of 2 | 0 of 2 | 0 of 2 |
| other | meeting of the craftsman | 0 of 2 | 0 of 2 | 0 of 2 | 0 of 2 |
| other | paused while bending | 0 of 1 | 0 of 1 | 0 of 1 | 0 of 1 |
| other | bend, reduced motion | 0 of 2 | 0 of 2 | 0 of 2 | 0 of 2 |
| other | walk, reduced motion | 0 of 2 | 0 of 2 | 0 of 2 | 0 of 2 |
| Otulina, standing | stand in the clearing + Otulina | 0 of 4 | 0 of 4 | 0 of 4 | 0 of 4 |
| Otulina, standing | stand at the right edge + Otulina | 0 of 2 | 0 of 2 | 0 of 2 | 0 of 2 |
| Otulina, standing | stand facing left after a walk + Otulina | 0 of 2 | 0 of 2 | 0 of 2 | 0 of 2 |
| Otulina, walking | walk right + Otulina | 0 of 5 (1 redrawn) | 0 of 5 | 0 of 5 (1 redrawn) | 0 of 5 |
| Otulina, walking | walk left + Otulina | 0 of 4 | 0 of 4 | 0 of 4 | 0 of 4 |
| Otulina, bending right | bend at the stick + Otulina | 0 of 5 | 0 of 5 | 0 of 5 | 0 of 5 |
| Otulina, bending right | bend at the berry bush + Otulina | 0 of 3 (1 redrawn) | 0 of 3 | 0 of 3 | 0 of 3 |
| Otulina, bending left | bend at the moss + Otulina | 0 of 4 | 0 of 4 | 0 of 4 | 0 of 4 |
| Otulina, bending left | walk to the moss and bend + Otulina | 0 of 5 | 0 of 5 | 0 of 5 (2 redrawn) | 0 of 5 |
| Otulina, bending right | walk to the berry bush and bend + Otulina | 0 of 3 (1 redrawn) | 0 of 3 | 0 of 3 | 0 of 3 |
| Otulina, bending | bend for fibre (no prop) + Otulina | 0 of 2 | 0 of 2 | 0 of 2 | 0 of 2 |
| Otulina, bending | patrol at the stick + Otulina | 0 of 2 | 0 of 2 | 0 of 2 | 0 of 2 |
| Otulina, fight | wolf attacks at the right edge + Otulina | 0 of 6 | 0 of 6 | 0 of 6 | 0 of 6 |
| Otulina, fight | wolf attacks in the clearing + Otulina | 0 of 4 | 0 of 4 | 0 of 4 | 0 of 4 |
| Otulina, fight | bear attacks by a fire + Otulina | 0 of 3 (1 redrawn) | 0 of 3 (1 redrawn) | 0 of 3 | 0 of 3 |
| Otulina, death | death of cold at the right edge + Otulina | 0 of 8 | 0 of 8 | 0 of 8 (1 redrawn) | 0 of 8 |
| Otulina, death | death of cold while bending left + Otulina | 0 of 4 | 0 of 4 | 0 of 4 | 0 of 4 |
| Otulina, death | death of hunger at the right edge + Otulina | 0 of 8 (4 redrawn) | 0 of 8 | 0 of 8 (2 redrawn) | 0 of 8 |
| Otulina, death | death of hunger while bending left + Otulina | 0 of 4 | 0 of 4 | 0 of 4 | 0 of 4 |
| Otulina, death | dead at a first draw + Otulina | 0 of 1 | 0 of 1 | 0 of 1 | 0 of 1 |
| Otulina, other | stand by a small fire + Otulina | 0 of 2 | 0 of 2 | 0 of 2 | 0 of 2 |
| Otulina, other | bend by a full fire + Otulina | 0 of 2 | 0 of 2 | 0 of 2 | 0 of 2 |
| Otulina, other | meeting of the craftsman + Otulina | 0 of 2 | 0 of 2 | 0 of 2 | 0 of 2 |
| Otulina, other | paused while bending + Otulina | 0 of 1 | 0 of 1 | 0 of 1 | 0 of 1 |
| Otulina, other | bend, reduced motion + Otulina | 0 of 2 | 0 of 2 | 0 of 2 | 0 of 2 |
| Otulina, other | walk, reduced motion + Otulina | 0 of 2 | 0 of 2 | 0 of 2 | 0 of 2 |

## The redraws

At the first draw 31 comparisons differed, by at most 7 pixels each. Each was drawn again up to five more times per build and counts as 0 only where a screenshot of the old build is byte for byte equal to one of the new. All were. In each of them at least one build gave two different pictures of the same state and instant (same harness, same browser).

An earlier full run without the redraw showed, besides such pixels, 500 to 714 differing pixels at some first instants. A separate pass redrew those four times per build: each build gave both pictures, in the box of the badge. They are gone since the page loads the fonts before the first reading. The cause, a guess not verified: `keepInFrame` of `scene-view.tsx` moves the badge by its width measured before the font arrived. In that pass the one-pixel differences were 1 step in one colour channel at (335, 89) or (502, 70) at 672x304, and seven such pixels in row 114 at 336x152, also between draws of one build. Cause not examined; a guess: the graphics card's blur or tint pass.

## Limits

- The harness is not the game's page: `app.ts`, the run screen around the scene and the server are not in it. The pictures are loaded by the harness's own function, the same four lines both builds use.
- Reduced motion is given to the host, not set in the browser.

## Checks

- The comparison (`playwright-cli --raw run-code --filename run.js`, exit 0): 0 differing pixels in every case, more than 0 in both made-up differences.
- `git status --short`: empty. `git worktree list`: without the working copy.
- No tests run: no file changed.

## Own-work check

Requirement most likely missed: the cases show what their names say (a "bending left" that bends right, an Otulina with no glow would pass as equal). Looked at five screenshots of the new build: walk to the moss and bend (mage faces left, to the moss), bend at the moss with Otulina (glow), wolf in the clearing with Otulina, death of cold (lying, cold tint), meeting of the craftsman (met figure and plaque). Each showed its case.

## Working copies

All under `.runs/executor-9/`: the worktree of fe5dce56 (`old/`, `.the-way` populated at 49639a42, no dependencies of its own, compiled with the task worktree's), the two harness sites, scripts, screenshots, the browser session's files. Removed. `harness-entry.js` written into `dist/browser/` of the task worktree, removed. The scripts are kept beside this report as `slice-9-*`; to run them again, copy them without the prefix into `.runs/executor-9/`, add `old/` with `git worktree add`, then `node setup.mjs <worktree>`, `node compose.mjs`, `node server.mjs`, and run.js in a browser opened at http://127.0.0.1:47802/.

- **The walk of walkthrough.md:** the slice alters no behaviour a user sees; it changes no file.
- **Other places that state what changed:** none.
- **Unread material:** none of the named passages; of the plan only the section given in the handoff.
- **Searches not found or unclear:** none.
- Reaches beyond the dispatch: `scene-host.ts`, `scene-view.tsx`, `scene-picture.ts`, `run-screen.css`, `scripts/static-files.mjs` and parts of the timeline tests, to build the harness and its states.
- Choices: a page of my own over the held clock of the game (rejected: two local starts, whose states and instants cannot be made the same to the millisecond; cost if wrong: a difference made only by `app.ts` or the run screen is unseen, and neither changed in a way that touches the scene beyond moving the picture loader).
