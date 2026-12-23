# executor-2.2, slice 2 of phase 2: the chosen craftsman stands in the game

- **Status:** done with concerns
- **Commit:** 1cf351f5 `feat: :sparkles: put the chosen craftsman into the game` (on 7e9c75d6)

## Files

65 files, 206 insertions, 2561 deletions (`git show --stat`, renames counted).

- `assets/sprite-sources/craftsman-3/` moved unchanged to `assets/sprite-sources/craftsman/` (5 files, `kaftan.png` among them); the 8 old files there, `craftsman-1/`, `craftsman-2/` removed
- `assets/sprite-variants/characters/craftsman/**` removed
- `assets/sprites/craftsman-{idle,run,bend,death}.png` made by the script, not edited by hand
- `scripts/craftsman-sprites.mjs` 27 / 146 (written anew); `scripts/craftsman-variants.mjs` 0 / 132
- `tests/craftsman-sprites.test.mjs` 160 / 282 (written anew); `tests/craftsman-variants.test.mjs` 0 / 231
- `guidelines/coding-node-script.md` 16 / 17 (variants row gone, table realigned by Prettier); `guidelines/testing.md` 1 / 2
- `foundations/part_map.md` 1 / 2 (Foundation entries, row 8); `foundations/decisions.md` 1 / 1 (D-539 *Verification*, `tests:` clause, as the handoff note asks; outside the slice's *Change*)

## Concerns

1. Lying craftsman at the right edge of the scene: when he dies at the frame's right edge his feet reach scene column 324 of 336 (old drawing: about 312), where the frost of a freezing death lies over them. He is inside the frame, not cut. Cause: the chosen drawing lies further from the middle of its 64 px frame (last death frame columns 15-45, old 27-58) and the scene mirrors it there. The drawing is not changed (Q10).
2. Tutorial window in the phone layout: with a team of mage and craftsman it shows the mage only. `.camp-team` wraps the second member to a hidden row (`src/browser/headquarters.css:60`), so which character shows follows the team's order, not the drawing; no CSS or code changed here.
3. `test_function_and_file_size.py` fails on the base too (below).

## Checks

- Case first, seen to fail: `node --test --test-concurrency=3 --test-name-pattern="committed sheets" tests/craftsman-sprites.test.mjs` exit 1 with the old script (usage refusal, no body strips in the new materials), exit 1 again with the new script and the old sheets (pixels differ: `craftsman-idle.png`), pass after `node scripts/craftsman-sprites.mjs`.
- Focused runs in place of `npm test -- <file>`: `node --test --test-concurrency=3 <file>`, all exit 0: `tests/craftsman-sprites.test.mjs` 7, `tests/mage-sprites.test.mjs` 33, `tests/view/scene-picture.test.mjs` 83, `scene-timeline` 31, `camp-picture` 7, `character-screen` 47, and `tests/drawing-variants.test.mjs` 18 (not in the list).
- The `hash-object` loop against `ed618247:.../craftsman/3/`: four `same` lines.
- `node scripts/craftsman-sprites.mjs` again: `git status --short -- assets` showed only the staged change, nothing further.
- `node scripts/craftsman-sprites.mjs surplus`: exit 2, `usage: node scripts/craftsman-sprites.mjs`.
- `python -B test_node_script_rules.py` (from its directory): exit 0, OK (1 expected failure). `test_sprite_file_content.py`: exit 0, 4 tests.
- `python -B test_function_and_file_size.py`: exit 1, `tests/png-check.test.mjs:112: Arrow function has too many lines (203)`. The same line and result on the base 7e9c75d6 in a working copy; the slice does not touch that file.
- `npx eslint` on the two files: exit 0. `npx prettier --check` on the three files: exit 1 once (`coding-node-script.md`, the table after the row went), exit 0 after `prettier --write`. `guidelines/testing.md` fails Prettier on the base already and is left so.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors. `node scripts/drawings.mjs --build-only`: exit 0.
- Not run: the product's gate (the handoff forbids it).

## Own-work check

Requirement most likely missed: "everywhere the game shows the old one". Check: the walk below, each place of *To do* 8.

## Walk

Change of behaviour: the craftsman's picture. Where: Windows 11, headless Chromium through `playwright-cli`, `npm run local` at `https://127.0.0.1:64898`, 1280 x 720 (scene 672 px) and the phone layout 360 x 740 with touch (scene 336 px). Game states composed with the built simulation and sent by the save request.

| Case | By what | Verdict |
|---|---|---|
| Siedziba band and character card | screen, both layouts | pass, whole figure |
| „Wyślij na wyprawę” tile | screen, both layouts | pass |
| Postać header and among the gear slots | screen, both layouts | pass, equal pixels |
| Tutorial window that opens a new part | screen, both layouts | computer: pass; phone: shows the first member only (concern 2) |
| Scene: standing, running | element screenshots, computer; phone: standing and the walk to the stick | pass |
| Scene: bending (gathering „Patyk”) | screenshots, both sizes | pass |
| Scene: death, fall and lying | screenshots, both sizes | pass, grey, inside the frame (concern 1) |
| Met on the map (Zbocze, the figure's tile set in the composed state to one that exploring reveals) | screenshot, computer | pass standing beside the mage; his running off after „Wznów” not caught in a picture |
| Mage beside him | the same screens | looks as before; its files and code are untouched |
| Phone layout measure on Postać | `phone-measure.js` after the three places | no side scroll, no text over frame, no small touch target |
| Side observation | | badge of an action at the right edge of the scene sticks out of the scene element in the screenshots; not compared with the base, view code untouched |

What I did not check: night maps (none on this branch); the met figure and its running off at 336 px; a saved game made before this change (a save holds no drawing); the running off of the met figure as motion at either size; the phone measure on other screens; the console saved to `.runs/checks/` (not done; `console error` in the phone session showed 0 messages). No case fell wrong in the craftsman's drawing, so nothing was corrected.

Left to later slices: `README.md`, the table of `tests/view/icons.test.mjs`, the comment of `mage-materials.mjs` (slice 4); comments of `scene.ts` and the glow box (slice 5).

## Screenshots (pushed to mariusznazar/screenshots, branch `loop2/wlasny-rzemieslnik-niedzwiedz-i-lis`)

- ![the craftsman in Siedziba](https://github.com/mariusznazar/screenshots/blob/1e6befde9815081a9086b02f6cd66143a3275b25/loop2/wlasny-rzemieslnik-niedzwiedz-i-lis/craftsman-siedziba.png?raw=true)
- ![the craftsman in the phone layout](https://github.com/mariusznazar/screenshots/blob/1e6befde9815081a9086b02f6cd66143a3275b25/loop2/wlasny-rzemieslnik-niedzwiedz-i-lis/craftsman-phone.png?raw=true)
- ![the craftsman gathering, twelve moments](https://github.com/mariusznazar/screenshots/blob/1e6befde9815081a9086b02f6cd66143a3275b25/loop2/wlasny-rzemieslnik-niedzwiedz-i-lis/craftsman-gathering.png?raw=true)

## Choices (way rejected; cost if wrong)

- `craftsman-sprites.mjs` imports `joinFigure` and `readFigure` and keeps its own `makeSprites` (rejected: a shared writer in `mage-sprites.mjs`, outside *Change*). Cost: a small merge later.
- The test uses its own made-up materials, taken over from the removed variants test (rejected: the mage test's helper, which a test file cannot export without running its tests).
- Refusal is tested with the last frame of the last sheet leaving the frame, so three sheets would join before it; the reader's other refusals stay with the mage's tests.
- Two lines `decision:` of D-539 stand on the craftsman's command and committed-sheets cases; D-539's `tests:` clause now names both scripts.

## Other places that state what changed

Searched tracked files outside `.the-way` and `assets/` for `outfit`, `body strip`, `body and the outfit`, `craftsman-variants`, `variants of the craftsman`, `craftsman-3`, `craftsman-(sprites|variants)`, `sprite-variants/characters/craftsman`.

- Changed: `part_map.md` build-tools, `coding-node-script.md`, `testing.md`, D-539 *Verification*.
- Only named, outside my *Change*: `README.md:32` and `:41` (slice 4), `src/browser/sim/data/scene.ts:74` (slice 5), `scripts/mage-materials.mjs:3` (names `craftsman-variants.mjs`; slice 4).
- `tests/drawing-variants.test.mjs` names a made-up `craftsman/c-1` directory of its own; it stays true.

Repeats of code, only named:

- `makeSprites` (read materials, join, make the directory, write the four files) in `scripts/craftsman-sprites.mjs` and `scripts/mage-sprites.mjs:141`. The command frame (`UsageError`, `readArguments`, the end block) is repeated on purpose (`coding-node-script.md`).
- The made-up materials writer and the committed-sheets comparison in `tests/craftsman-sprites.test.mjs` and `tests/mage-sprites.test.mjs` (`materials`/`writeMaterials` and the case of the committed sheets). They differ: the mage's builds one- and two-frame sheets and takes a change of all three inputs.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/{slice,walkthrough,ui_check}.md`, `.the-way/task-cycle/skill/foundation_step.md`, the decisions' `SKILL.md`, `read.md`, `decide_entry.md`, the part map's `decide_entry.md`, `write.md`, `common/way_of_working.md` from "Reading the foundation".
- D-539 whole and `elements/decisions/template.md` "Verification": for the `decision:` lines.
- `src/browser/sim/{game,run,understanding}.ts`, `src/browser/view/{scene-picture,scene-timeline,tutorial-picture,tutorial-layer,camp}.tsx`/`.ts`, `headquarters.css`, `data/{scene,maps,archetypes,hints}.ts`, by search: to compose the states of the walk and to explain concerns 1 and 2.
- `tests/craftsman-variants.test.mjs` (before removing it) and `tests/mage-sprites.test.mjs`.
- `scripts.md` and `git.md` of the vault's rules, served by the user's hook.

## Working copies

All under the worktree, all removed: `.runs/executor-2.2/base` (worktree of 7e9c75d6, `git worktree remove --force`, pruned), `.runs/executor-2.2/` (scripts, screenshots of the walk), `.runs/screenshots/` (clone), `.runs/edit.py`, `.runs/local.log`, `.playwright-cli/`. The browser is closed and the local start stopped.

## Unread material

- `foundations/part_map.md:3-35` (browser-view), named in the slice's *Read*: not read.
- `.claude/skills/loop2-play/SKILL.md`, `scripts/mage-*.mjs`, `tests/mage-sprites.test.mjs`, `tests/node-script-support.mjs`, `guidelines/coding.md`, D-537, D-273, D-601, D-540, the part map's `SKILL.md`, `build-tools`: read whole. `task.md`: lines 60-180, which hold the named ranges. The invariants `sprite-file-content` and `node-script-rules`: read whole.

## Searches not found or unclear

none
