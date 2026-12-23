# Report: executor of slice 36 — the colours of the effects, and the walk of the whole scene

- **Status:** done with concerns
- **Commits:** none. No file of *Change* needed a change; the branch stays at ca785791.
- **Files changed:** none.

## Renderer

Read from the game's own canvas, still picture absent, computer layout, 360 px and equal scale:
`ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`.
Windows 11, Chrome through playwright-cli 0.1.22, local starts on `https://127.0.0.1`, made-up accounts at `example.test`, states composed with the simulation and sent by the save request.

## Colours of the effects: judged, nothing changed

Luminance and ratios from full-size screenshots unless it says "file".

| Effect | Against | Numbers | What covers it | Judgement |
| --- | --- | --- | --- | --- |
| Dust, its three lit colours `#7a6f46` 0.159, `#55503a` 0.080, `#2c301e` 0.027 | open snow 0.597 | 3.1, 5.0, 8.4 : 1 | see below | stands out |
| the same | lit sticks `#8e8157` 0.221 | 1.30, 2.08, 3.5 : 1 | | weakest place; reads by its dark shade, round shape and motion |
| the same, file colours, as the old scene drew them | file sticks `#9c794d` 0.213 | 1.30, 2.07, 2.48 : 1 | | the new light keeps the relation of the old scene |
| the same, file colours | wolf body `#624135` 0.066 (file) | 1.75 : 1 for the lit brown | cloud lies over wolf and character | stands out |
| Specks `#b21818`, `#985a3b` | snow at a completion 0.593 | 4.2, 3.3 : 1 (reckoned by slice 32, not measured again) | nothing: drawn last on the canvas | seen as small dots, at 336 px too |
| Glow of Otulina, core `#cabc8b`, rim `#c4c4ac` | snow `#bfcece` | 1.17 and 1.09 : 1; warm against a cool ground | the character (by design) and, on its upper edge, the badge | seen by its hue |
| the same over the sticks `#a39059` to `#b89f5c` | bare sticks `#8e8157` | 1.23 to 1.50 : 1 | | sticks stay readable |
| Frost | snow and sky | at least 3.19 : 1 (slice 33) | the page's badge where it reaches the left edge at 360 px | unchanged |

Dust cover: at the sticks and the moss nothing covers it. At the bush the character covers part of it. For fibre (no prop, at the feet) the character covers nearly all of it. The order dust, creature, met figure, character, scuffle is the order at 32172129 (`scene.tsx` there), so neither is new.

Why the dust stays: a lighter brown would lose against the snow, a darker one against the wolf, and the ratio against the sticks equals today's. `assets/sprites/dust.png` is unchanged.

## The walk

The slice changes nothing itself; the walk is of the whole scene as built.

| Case | By what | Verdict |
| --- | --- | --- |
| All 29 maps: each resource gathered, explore, full, low and extinguished fire, attack where the map has one, discovery, death, completion (334 states) | screen: canvas, still picture, sentence, standing, console; contact sheets looked at for the attacks, the discoveries and six maps | right: canvas in every one, no still picture but the loading one once, no sentence. Completions of the 11 cold maps needed a second composition (the first lost the streak to cold) |
| 41 acts beside the game at 32172129 (both archetypes, craft, campfire, turn, fires, wolf, bear, fox, fall and flight of a creature, meeting, Otulina, streak states, deaths, completion) | the same states composed with each build, three screenshots each, side by side | right: every picture of the old scene is in the new one |
| Patrol („Obchód”), both archetypes; eating | screen | right: bends at the bush; eating shows its badge and the standing figure |
| Miss dust at sticks, moss, bush, fibre; scuffle dust wolf and fox | held clock | right, cover as above |
| Walk cut by a completion | pace 16× | right: the character stands on the standing sheet at the place reached, between bush and fire (spec, "A walk cut by … a completion … stops at the place reached") |
| Walk cut by a death | pace 16× | right: falls and lies; the death landed at the start of the walk, at the bush |
| Turn and walk with pause, reduced motion, return from another screen, frozen tab, loss and regain | pace 16× | right: no running frame left, the character ends at a prop |
| Return from another screen; load in a pause (4 states) | screen | right |
| „Restart” after a death and in a pause; „Zakończ” | screen | right: the new run draws at once and goes; „Zakończ” leaves to the character's page |
| Death, completion and hidden scene: leaving mid-effect | screen | right: window at once on return, last picture after „✕”, no replay seen |
| Reduced motion: on entry, switched while the scene stands, switched during a death and a completion | `emulateMedia` | right: window at once |
| Frozen tab and scrolled away, while going and during a death and a completion | `Page.setWebLifecycleState` (plus a made `visibilitychange` once), scroll in a 420 px window | right |
| Loss and regain, while paused, and across a death, a completion, a meeting | `WEBGL_lose_context` | right: still picture, sentence and one `code=context-lost` line; scene back with the current moment |
| Pictures blocked once and throughout, with death, completion, meeting | `decode` made to fail | right: one `code=pictures-missing` line, end window at once, next entry draws |
| No WebGL, with death, completion, meeting | `getContext` answers null | right: one `code=webgl-unavailable` line, end window at once, next entry draws |
| 360 × 740 with touch: craftsman at sticks, fire, wolf, Otulina, required streak, meeting, death, completion, sticks | phone configuration | right: 336 × 152, no sideways scroll |
| Equal scale | a detached worktree with `FAR_SCALE` `equal`, `scripts/forest-scene.mjs`, build; one state | right: whole forest, nothing covers the props; not committed |
| Side observation | console | see "Problems", 1 |

### What I did not check

- A walk cut by a discovery, or by an action that leads nowhere: not reached; no state I composed puts one mid-walk. A walk cut clearly mid-way by the player's pause or by a death: not reached, both landed at a prop.
- Actions not walked: `walkTo`, `walkToCampfire`, `drop`, `lightCampfire`, `lightItem`, `tend`, `strike`, `pressure`, `equip`, `repair`, `sense`, `renew` (and on each map only the kinds in the first row).
- Each moment at 360 px on each map; equal scale at 360 px or with a creature.
- The end window before the pictures have loaded at all, other than through blocked pictures.
- A real background tab, a real driver loss, a browser truly without WebGL: the stand-ins above.
- Another browser, card, system, a real phone, a density other than 1.
- The chronicle was not saved: no error of the game was seen.

## Screenshots

Repository `github.com/mariusznazar/screenshots`, branch `loop2/scena-na-three-js`; each looked at before the push.

![The scene in the computer layout](https://github.com/mariusznazar/screenshots/blob/8565de059f24340f80ea24a6fcdd72e0c4582143/loop2/scena-na-three-js/slice-36-computer.png?raw=true)

![The scene at a page area of 360 px](https://github.com/mariusznazar/screenshots/blob/8565de059f24340f80ea24a6fcdd72e0c4582143/loop2/scena-na-three-js/slice-36-360.png?raw=true)

![The scene beside the screenshot of the trial on three.js](https://github.com/mariusznazar/screenshots/blob/8565de059f24340f80ea24a6fcdd72e0c4582143/loop2/scena-na-three-js/slice-36-beside-trial.png?raw=true)

![The effects: dust, glow of Otulina, specks](https://github.com/mariusznazar/screenshots/blob/8565de059f24340f80ea24a6fcdd72e0c4582143/loop2/scena-na-three-js/slice-36-effects.png?raw=true)

![The scene not drawn](https://github.com/mariusznazar/screenshots/blob/8565de059f24340f80ea24a6fcdd72e0c4582143/loop2/scena-na-three-js/slice-36-not-drawn.png?raw=true)

![The scene at equal scale, a setting that is not committed](https://github.com/mariusznazar/screenshots/blob/8565de059f24340f80ea24a6fcdd72e0c4582143/loop2/scena-na-three-js/slice-36-equal.png?raw=true)

## Checks

| Command | Exit |
| --- | --- |
| `npm test -- tests/invariants/test_design_token_sources.py` | 0 |
| `npm test -- tests/view/scene-look.test.mjs` | 0 |
| `npm test -- tests/view/scene-frost-contrast.test.mjs` | 0 |
| `npm test -- tests/view/icons.test.mjs` | 0 |
| `npm test -- tests/view/scene-picture.test.mjs` | 0 |

Not run: the full gate and `progression` (handoff). No check ran over 15 minutes. The walk's batch over the maps ran about 25 minutes in the background; it is a probe, not a check command.

## Own-work check

The requirement most likely missed: "no action loses the picture it has at 32172129". Check: the 41 acts side by side above. Nothing missing. The base build saves version 25 and the branch 26, so its states were composed with its own `dist`.

## Problems

1. **A shader warning in the player's console** (outside *Change*). Once per browser session, on the first drawing: `THREE.WebGLProgram: Program Info Log: (64,12-86): warning X3595: gradient instruction used in a loop with varying iteration; partial derivatives may have undefined value`. The scene draws right. Guess, not verified: the blur loop of `src/browser/view/stage-finish.ts` (near line 123), which samples a texture inside a loop, as Direct3D compiles it. For the orchestrator to give to an owner.
2. **Observed, held by the spec or by D-322, not corrected:** at a completion the flying icon of a finished action can stand still over the scene until the end window covers it, and a walking character stands where the completion caught it. The task's "Postać nie zostaje w pół drogi" is read by the spec as no running frame left.

## Choices

| Choice | Rejected | Cost if wrong |
| --- | --- | --- |
| `dust.png` and every token kept | a darker or lighter dust: each gains against one ground and loses against another | the dust stays faint on the sticks; a recolour with the skill's script |

## Other places that state what changed

none

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/` (`slice.md`, `walkthrough.md`, `ui_check.md`), as the method names them.
- Reports of executors 34 and 35; `executor-31-probe/compose.mjs` (reused), `executor-32-probe/ret.js`, `executor-33-probe/register.js`.
- `src/browser/sim/data/` (maps, scene, hints), passages of `sim/solving.ts`, `run.ts`, `program-check.ts`, `view/scene-timeline.ts`, `scene-gathering.ts`; `scene.tsx` and `run-screen.css` at 32172129; `.claude/skills/loop2-play/compose-state.mjs`; `spec.md` line 126 and search hits: to compose states and to judge what the walk showed.

## Working copies

- `.runs/executor-36/` (scripts, states, screenshots, the clone of the screenshots, and the detached worktrees `base/` at 32172129 and `eq/` at ca785791, each with a junction to `node_modules`) and `.playwright-cli/`: removed; the junctions first, the worktrees with `git worktree remove --force` and `git worktree prune`.
- All my starts of the game and browser sessions are ended.
- Kept: the probe scripts in `reports/executor-36-probe/` (their paths point at the removed directory); the console in `.runs/checks/slice-36-console.txt` (one line: the tool holds only what followed the last reload); the databases of the starts under `.runs/local-start/`, the tool's own.
- The trial was only read: one screenshot.

## Unread material

- `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`: only the opening of the printed output; no code changed. `guidelines/styleguide-browser-view.md`: search hits only.
- `foundations/decisions.md`: D-415 and D-418 read; D-321, D-551 and D-554 not read (D-554 as the skill `loop2-play` and the task state it).
- `.claude/skills/loop2-play` and `loop2-scene-art`: read whole.

## Searches not found or unclear

none
