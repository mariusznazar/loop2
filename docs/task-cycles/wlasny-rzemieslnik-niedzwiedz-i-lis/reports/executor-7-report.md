# Report: executor-7, slice 7 — the twelve variants on the drawings page

**Status:** done with concerns (one drawing fault for a correction: craftsman 1 and 1-kaftan, death; night unchecked, no night can be drawn).

## Files and commits

No file changed, no commit. HEAD 17b78724.

## Faults to correct

| Variant | Motion | Frames (0-based) | What is seen | What to change |
|---|---|---|---|---|
| craftsman 1 and 1-kaftan | death | 6 and 7, the fallen man held at the end | The far upper arm and forearm lie as a two-part square block on top of the torso, about 5 rows above it. It reads as a crate or a pack on his back, not as an arm. | Lower those two parts about 3 to 4 rows so they lie along the torso and rise at most 1 to 2 rows over it (as on craftsman 2), or take their square corners off. Both sheets. |

Judged from enlarged stills (`.runs/slice-7/zoom-craftsman-death.png`, `zoom-craftsman-kaftan-death.png`; the last two frames of 1, 1-kaftan, 2, 3 also in `zoom-final-death.png`). No other fault found.

## Checks

| Check | Exit | Result |
|---|---|---|
| `node scripts/drawings.mjs --build-only` | 0 | no refused file |
| `node .runs/slice-7/walk.mjs`, first run | 1 | the bundled headless shell of Playwright is not installed; the script then used the installed Chrome (`channel: "chrome"`) |
| same, second run | 0 | **incomplete though it ended with 0**: craftsman 2-kaftan, 3, 3-kaftan were out of sight in the 3200 px wide page (the page's max width holds the strip), so their canvases stayed empty |
| same, third run, with `.app-main` max width removed in the capture page | 0 | every cell drawn; craftsman strips 7 figures, bear 4, fox 4, on each of their four motions; 0 gaps; no sideways scroll of the page at 360 px and 1280 px |
| `zoom.mjs` (every frame enlarged) | 0 | looked at |
| `git status --short` | 0 | prints nothing |
| `git worktree list` | 0 | no worktree of the agent |

Graphics card, read from the page's own WebGL canvases: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`. Headless, one browser at a time, 13.7 GB of RAM and 6.7 GB of card memory free at the start. No window opened; the server and browser are closed by the script.

Not run: Node tests and `npm test` (the handoff; the slice names none).

The console of the page held one `404 (Not Found)` for a resource (guess: the page's icon; the address was not logged) and `getImageData` warnings from the capture script.

Screenshots, in `.runs/slice-7/` of the task worktree: `phone-<figure>-<motion>-<cell>.png` (360 x 740, touch), `desktop-*.png` (1280 x 720), `sheet-<figure>-<motion>-{1x,2x}.png` (every distinct picture of each row over time, as the page's canvases drew it, one column an instant), `zoom-*.png`, `grid-phone.png` (the 60 phone shots of the three figures in one picture).

## Per variant

"Feet" is measured: rows under the lowest opaque pixel of every frame, against today's sheets. Craftsman: 0 in every frame, today 0. Fox: 16 in every frame, today 16. Bear: 4 in every frame; today's bear stands at 4 when idle and at 2 to 7 in run, bite and death. So all stand on today's line. Nothing is cut off in any variant: no figure of the twelve touches a side or the top of its frame, and no crop on the page cuts one (crop and sizes seen at 360 px too). Motion and recognition are judged by eye from frame sequences, not from watching in real time.

| Variant | Motions read and close | Told apart at a glance | Notes |
|---|---|---|---|
| craftsman 1 (smith) | idle, run, bend read and close; death reads down to the last two frames | from the mage: yes, no hat, dark beard, apron | death fault above |
| craftsman 1-kaftan | same | yes | death fault above; the kaftan reads as the same garment as on the mage |
| craftsman 2 (carpenter) | all four read; run, bend close; death ends lying and holds | yes, flat green cap against the mage's pointed hat | fallen: the arm is a straight bar along the body, readable |
| craftsman 2-kaftan | same | yes | |
| craftsman 3 (leatherworker) | all four read; run, bend close; death ends lying | yes, long white hair and no hat; mage 1 and 3 are also white-bearded, the hat separates them | 29 rows tall against 32 and 33 of 1 and 2 |
| craftsman 3-kaftan | same | yes | |
| bear 1 (high-shouldered) | run gathers and stretches and closes; bite (stand, head down, open mouth with paw) closes; death sinks to lying flat | from wolf and fox: yes, by mass and hump | at 1x the hump over a sunk head is the least bear-like outline of the three (judgement) |
| bear 2 (heavy, black) | same, all read | yes, white collar, the best contrast on snow | |
| bear 3 (rangy, pale) | same, all read | yes | paler on snow than 1 and 2, held by dark legs and outline |
| fox 1 (winter) | run closes; bite leaps and lands, closes; death ends flat | from wolf and bear: yes, white ruff, black legs, level brush | |
| fox 2 (slender) | same; the rearing bite is the clearest of the three | yes, tall ears, thin legs, raised tail | the lowest contrast on snow of all twelve; still reads at 1x |
| fox 3 (stalker) | same; reads | yes, head low, large hanging white-tipped tail | |

**Night.** No night map was there, so none of the twelve was seen by night; the request has to tell the human. Checked again: `origin/main` (69af2bcb) has no map with night. `task/krajobrazy-map` (2cecebc3) has three maps with `time: "night"` in `maps.ts`, but nothing on that branch reads a map's time or weather to draw it (search of `src/browser` for `map|landscape|def` `.time|.weather` on the merged tree: no hit), and its `stage-light.ts` changes shadows alone. A trial merge in `.runs/slice-7/trial` (from 17b78724, `--no-commit`) stopped on conflicts in `drawings-list.ts`, `scene-timeline.ts` and `stage.ts`; I did not resolve them, since the merged code could still draw no night. The other session's uncommitted changes in its worktree were not read into the trial.

Seen from stills, not named as faults: in the craftsman's run, frames 4, 5 and 0 hold nearly the same stride (mage 2's run does the same, so it is the shared motion); the lowest frames of bend are on hands and knees and look like the kneeling frames of death, which differ by grey alone.

## Own-work check

Requirement most likely missed: "every one of the twelve has been looked at in motion". Check: each sheet of captured canvases shows a figure in every row and column. It failed on the second run (three craftsman variants blank, exit code 0 all the same) and passed on the third, see Checks.

## Walk

The slice changes no file, so no behaviour is altered; the walk is the slice's own look, on Windows 11, headless Chrome, `http://127.0.0.1:<port>/rysunki/`.

| Case | By what | Verdict |
|---|---|---|
| strips of 7, 4, 4 figures and no gap, each motion | the page's DOM | pass |
| no sideways scroll of the page | page at 360 and 1280 px | pass |
| every motion of the 12 reads and closes | canvases over a held and stepped clock, enlarged sheets | pass but for craftsman 1 and 1-kaftan death |
| nothing cut off | sheets measured, screenshots | pass |
| feet on today's line | sheets measured | pass |
| told from the mage and between animals | sheets at 1x and 2x | pass, judgement |
| readable by night | — | unchecked, no night can be drawn |
| side observation | — | the notes under the table of variants |

What I did not check: motion watched in real time; night; a figure turned the other way (the page never mirrors); the choice "wymagana" of the streak (the warm tint); any map but Las (the only one the page offers here); a screen density other than 1 and a real phone; the game itself; whether each craftsman has room for the other garments (not this slice).

**Left to a later slice:** none.

## Working copies

- `.runs/slice-7/trial` (worktree): removed with `git worktree remove --force` and `git worktree prune`.
- Scripts in `.runs/slice-7/`: removed; `walk.mjs`, `zoom.mjs` and the walk's data `walk.json` are kept as `reports/executor-7-walk.mjs`, `executor-7-zoom.mjs`, `executor-7-walk.json` (the scripts run from a directory two levels under the worktree's root).
- Screenshots stay in `.runs/slice-7/`, as the handoff says. `dist/drawings/` is the build's ignored output.

## Other places that state what changed

none

## Reaches beyond the dispatch

- `src/browser/drawings/*` (list, page, rows, unit, motion, css, entry), read to capture the canvases and to know how the page draws.
- `task/krajobrazy-map`: diffs of drawings list, landscape data, stage, light; decisions D-620 and D-621, to settle the night question.
- `src/browser/sim/data/scene.ts` sheets of creatures, for today's feet line.
- `.the-way/task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`.

## Unread material

none. Of `task.md` I read the ranges around those named (lines 20 to 70 and 150 to 175).

## Searches not found or unclear

none

## Choices

- Motion was judged from the page's own canvases read at every step of a held clock, not from a video; cost if wrong: a fault of tempo alone would pass.
- The frames were captured on a widened page and the 360 px page was shot as stills, since the crop and sizes of a drawing do not depend on the page's width.
