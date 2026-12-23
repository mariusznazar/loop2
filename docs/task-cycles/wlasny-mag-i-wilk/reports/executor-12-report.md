# Report — executor of slice 4 of plan-2.md (the chosen wolf in the game)

**Commit: `5761feb9`**, `feat: :sparkles: draw the wolf of the game from the chosen drawing`, on `task/wlasny-mag-i-wilk`, base `edabba82`. Not pushed.

- **Status:** done with concerns. The concern is the overlap of figures in some moments of the walk (see "What fell wrong"); it comes from the view code and the mage's death sheet, and this slice may change neither data nor the drawing.

## Files changed (added / removed lines)

- `assets/sprites/wolf-{idle,run,bite,death}.png`: replaced by the four files of wolf 3 (binary, unchanged)
- removed: `assets/sprite-variants/creatures/wolf/{1,2,3}/*` (12 pictures, 3 `variant.json` of 8 lines); `assets/sprite-variants/README.md` stays
- `README.md` 2 / 2 (point 2 of "First run"; section "The mage made of parts")
- `tests/view/icons.test.mjs` 25 / 29
- `tests/agent_workflow/test_scene_art_sheet_frames.py` 5 / 5
- `guidelines/testing.md` 1 / 1

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/agent_workflow/test_scene_art_sheet_frames.py`, test changed, old wolf still in place | 1 | 1 of 9 fails: measured 63 x 31 where 62 x 32 is expected |
| the same after the move | 0 | 9 of 9 |
| `npm test -- tests/view/scene-picture.test.mjs` | 0 | 83 / 83 |
| `npm test -- tests/png-check.test.mjs` | 0 | 6 / 6 |
| `npm test -- tests/drawing-variants.test.mjs` | 0 | 16 / 16 |
| `npm test -- tests/view/icons.test.mjs`, first run after the edits | 1 | 46 pass, 5 fail: 4 on the wolf's credit line, 1 on `README.md` (my first sentence of point 2 held the key "the game's own drawings", so two sources stood in one sentence); corrected in `README.md` |
| the same, second run | 1 | 47 pass, 4 fail, all on the credit line of the wolf's pack alone (61 lines against 60, 3 pack lines against 2), as announced (Slice 5) |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `npx --no-install prettier --check tests/view/icons.test.mjs` | 0 | clean |
| `ruff check` and `ruff format --check` on the changed Python test, with `ruff.exe` of the main checkout's `.runs/quality-venv` (the worktree has none) | 0 | clean |
| `git diff -M --stat 8bc47261 -- assets/sprites assets/sprite-variants` | 0 | shows the four `wolf-*.png` as modified and the variants as deleted, no rename lines (both paths existed at `8bc47261`); the move with no change is shown by the blob hashes below |
| `git rev-parse :assets/sprites/wolf-<m>.png` against `edabba82:assets/sprite-variants/creatures/wolf/3/<m>.png` | 0 | equal for idle `5d5fa2c7`, run `c2a482ef`, bite `9109a82f`, death `cd998cfe` |

Not run: the full suite, `tests/quality` (handoff).

## Own-work check

Requirement most likely unmet: "neither figure is cut off nor covered by the other". Check: the walk below, frame by frame. Cut off: none seen. Covered: see "What fell wrong". Second check: `scene.ts` says the bite sheet starts on the frame the idle sheet is; frame 0 of the new `wolf-bite.png` and `wolf-idle.png` differ in 0 pixels.

## Walk

Windows 11, Chromium of Playwright CLI, `npm run local` at `https://127.0.0.1:50388`, renderer `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`, page 1280×720 and 360×740. Free memory before each browser: 11 to 13.8 GB. States composed with `reports/executor-12-compose.mjs` (map `forestPack`, one minute before a wolf's attack; all 12 loaded with `ok: true`), sent by the save request, then run under a held clock with one picture of the scene every 150 ms. Verdicts rest on my reading of contact sheets of those pictures, not on a measurement. In the 1280 px run an open hint window dimmed most frames; the 360 px run and the screenshot below closed the hints.

"Right side" is the character at the sticks (wolf on its right); "left side" is the character exploring at the right edge (wolf on its left).

| Case | By what | Verdict |
|---|---|---|
| Running in, mage, both sides, both sizes | scene frames | pass: whole; at the right edge it passes over the mage while running to the left side (below) |
| Biting, mage, both sides, both sizes | scene frames | pass: whole, apart from the mage |
| Dying (falls and lies), mage, both sides, both sizes | scene frames | pass for the wolf: whole; the mage walks off in front of it (below) |
| Running off, mage, both sides, both sizes | scene frames | pass: whole; from the left side it crosses the mage (below) |
| Standing beside the dead mage, both sides | scene frames | wolf whole; the lying mage's hat overlaps the muzzle (below) |
| All of the above against the craftsman | scene frames, both sizes | pass: whole, apart while standing and biting; the same transient crossings |
| Drawings page | `npm run drawings -- --build-only`, its own server function, browser | pass: wolf shows „obecny” alone in all four motions, its pictures drawn; mage the same; the only console error is `favicon.ico` 404 |
| Side observation | all of the above | the hint „Niezapisane zmiany” opened on the composed states, whose program differs from the saved one; an effect of the composing |

What I did not check: the wolf beside a met craftsman; reduced motion; the night of a map with night; the craftsman's last lying frame (the end-of-run window replaced the scene first); a narrowing by a scrollbar (the headless browser shows none); the credits screen (Slice 5).

### What fell wrong (not corrected)

1. **Lying dead mage and standing wolf overlap** by a few art pixels: the hat covers the tip of the muzzle, seen at 1280 px with the wolf on either side. The figure's columns in `SCENE_FIGHT.mageFigure` are those of a standing figure, and the death sheet reaches beyond them: the new `mage-death.png` spans x 13–56, the old one 22–64 (measured; the old drawing was not looked at beside a wolf, so whether it overlapped is a guess: it reached farther to one side). Mending it needs a change of data or of the chosen drawing, both outside this slice.
2. **Transient crossings of figures**: a wolf that runs to or from the left side of the character passes over it, and a character that starts to walk right after a fight passes in front of the falling wolf. The view code places the run-in from and the run-off to the right edge (`scene-fight.ts`, unchanged here), so this did not come with the drawing.

## Screenshot

`![Scena z wybranym wilkiem: u góry wilk po lewej od maga przy prawej krawędzi, u dołu po prawej od maga](https://github.com/mariusznazar/screenshots/blob/1e84f5b3d5314b6167cdb9c34c092385c045d0f5/loop2/wlasny-mag-i-wilk/slice4-wolf.png?raw=true)`

It shows only made-up characters of the local start. Pushed to branch `loop2/wlasny-mag-i-wilk` of the screenshots repository (D-418, D-419); the task's branch was not pushed.

## Other places that state what changed

Searched with a multiline search over the repository (without `.the-way`, `.runs`, `node_modules`, `dist`) for `LPC\s+Wolf`, `Wolf Animation`, `Redshrike`, `Thompsonj`, `lpc-wolf`, `four\s+packs`, `sprite-variants/creatures`, and for `wolf-(idle|run|bite|death)`, `63 px`, `31 px`, `1.03 times`, `0.40 times`, `sprite-variants`, `mage-sprites.test`.

Changed: `README.md` points named above (also the two places Slice 3 named there), `tests/view/icons.test.mjs` (table, comments, pack lines; also the mage's rows Slice 3 named), `guidelines/testing.md:435` (the mage's test compares the files of `assets/sprites/`, named by Slice 3).

Named only, outside my *Change*:
- `src/browser/sim/data/scene.ts:107-110`: comment still says the sheets are the pack LPC Wolf's own side views, the idle sheet the standing frame of its walk.
- `src/browser/view/credits.ts:68-72`: the credit line of the wolf's pack (Slice 5).

## Choices

- The own drawings are one more key, "the game's own drawings", in the picture test's table of sources, with `asksForCredit: false`, and `README.md` gives them one sentence of their own, starting "Besides the packs,". Rejected: a second table and a second parse of `README.md`; more code for the same rule. Cost if wrong: a key that is no pack in `SPRITE_PACKS`.
- The kaftan in `README.md` is described as a layer the game's pictures do not show, with no mention of the task that will use it.
- The drawings page was served by `serveDrawings` from a script of mine, since `npm run drawings` opens the user's default browser.
- The composed states use a dodge rule for the wolf that runs off and a club strike for the one that falls.

## Reach beyond the dispatch

`.the-way/task-cycle/change/slice.md` (the method's row for a slice); `reports/executor-11-report.md` and `executor-11-compose.mjs` (how the previous slice composed states); `scene-fight.ts`, `run.ts` (the attack and the end of a combat), `scripts/mage-sprites.mjs`, `scripts/drawings.mjs`, the scene test fixtures.

## Working copies

`.runs/executor-12/` (edit scripts, frames, sheets, states, logs), `.runs/screenshots/` and `.playwright-cli/`: removed. Kept: `reports/executor-12-compose.mjs`. Browser closed, local start stopped, the drawings server ended. `.runs/local-start/` and `.runs/checks/executor-12-console.txt` stay, as the play skill gives.

## Unread material

Of the files of my *Change*, `guidelines/testing.md` was read around the changed list alone; `.claude/skills/loop2-play/SKILL.md` was read in the ranges used. `foundations/invariants.md` and `decisions.md`: the named entries.

## Searches not found or unclear

`git diff -M --stat 8bc47261` in the slice's *Checks* cannot show the four files as moved, since both the old and the new paths existed at that commit; blob hashes were compared instead.
