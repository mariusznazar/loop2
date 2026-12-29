# Report — executor of slice 16

**Status:** done

**Commit:** 07a75935 `test: :white_check_mark: hold the frost on the measured ground of the two new furnace maps` (not pushed)

## Files changed
- `tests/view/scene-frost-contrast.test.mjs` (+5 / -2): rows `slopeLong`, `slopeForge` in `WORST_GROUND`; the comment on the measure names the three maps with a furnace.
- `.claude/skills/loop2-scene-art/SKILL.md` and `.agents/...` copy (+6 / -5 each), outside *Change*: `slope1` to `slope10`, `slope9` and `slope10` named, pairs `noon`/`clear` and `dusk`/`lightSnow` added.
- `.claude/skills/loop2-balance/SKILL.md` and `.agents/...` copy (+5 / -4 each), outside *Change*: the list of maps holds `slopeLong` and `slopeForge`; "40 maps and 60 programs" -> 42 maps; the example line "40 maps checked" -> 42.

The other four files of *Change* passed at the slice's base HEAD ea542ed8 and stay unchanged. Only the set-of-maps case of the frost test failed there (the two maps had no measured ground).

## Measured ground (order: streak 0, full streak, completion, after a death of cold)
- `slopeLong`: #8f8da0, #a68889, #b5873d, #6f8fcb (contrast 3.09, 3.09, 3.09, 3.10)
- `slopeForge`: #ab83a2, #bf7e7e, #bc843c, #868aca (3.085 to 3.087)

All are at least 3:1; no token or map changes.

Method: `executor-16-measure.mjs` beside this report (it ran from `.runs/executor-16/`, so its relative imports are from there; run as `node .runs/executor-16/measure.mjs slopeFurnace slopeLong slopeForge` after a build). Output: `executor-16-measure.txt`. Built game, local start, headless Chromium of playwright-core with `--use-angle=d3d11` (renderer: NVIDIA RTX 3070 Ti, D3D11), density 1, 1280x720 and 360x740 phone, clock installed, 20 frames 250 ms apart. States composed with the simulation and sent by the ordinary save request. The frost is not drawn because the body temperature is set to 60, so no page code is patched. Every HTML element over the canvas is hidden. Variants: without and with a full campfire; off the furnace, cold furnace, burning furnace.

Control of the method: `slopeFurnace`, measured the same way, reproduces its four committed colours exactly (minimum of the two sizes: #8a8ea0, #a28888, #b3873d, #758ecf).

Artifact of the measure: some element screenshots showed the page's marker colour in whole rows at the top, that is, an incompletely composited canvas. Such a shot was retaken after 150 ms (36 retakes in the final run), and none still showed it after the retakes. An earlier run that counted such a frame gave a wrong phone colour (#d5736c), so a future measure needs the retake.

## Checks
| Command | Exit |
|---|---|
| `npm test -- tests/view/end-window-lines.test.mjs` | 0 (before the edits) |
| `npm test -- tests/view/region-strips.test.mjs` | 0 (before the edits) |
| `npm test -- tests/view/scene-look.test.mjs` | 0 (before the edits) |
| `npm test -- tests/view/strip-lines.test.mjs` | 0 (before the edits) |
| `npm test -- tests/view/scene-frost-contrast.test.mjs` | 1 before (set of maps), 0 after (4/4) |
| `prettier --check tests/view/scene-frost-contrast.test.mjs` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors |

Not run: the full gate; the tests of `tests/agent_workflow/` (the skill copies were compared with `cmp`, identical).

**Own-work check:** the requirement most likely unmet is that the new colours are the real worst ground under the frost. Check: the same script on `slopeFurnace` against its committed literals; all four matched.

**Walk:** the slice alters no behaviour a user sees (a test and instruction texts only).

## Working copies
`.runs/executor-16/` (script, logs, screenshots, probe): removed; the script and its output were copied beside this report. The local starts were ended (`npm run local:stop` found none running).

## Other places that state what changed
Searched over `git ls-files` without `.the-way`: `40\s+maps`, `to\s+.slope8`, `map\s+with\s+a\s+furnace\s+of`, and `stary piec` in Markdown. Changed: the places above (four skill files, outside *Change*). Left: `loop2-balance/SKILL.md` "today „Zbocze — stary piec”" (the first map with a furnace, still true), and the Timing text on the older set of 29 maps and the "all 42 reference programs" of a past measurement (records of past runs).

## Choices
- Body temperature 60 to suppress the frost, rejected: patching the built bundle. Cost if wrong: the ground would differ with the temperature; the `slopeFurnace` control shows it does not.
- "40 maps checked" updated to 42 following commit a15fa972, which moved it with the map count; rejected: leaving it as an illustration. Cost if wrong: one number in an example line.

**Reach beyond the dispatch:** `.claude/skills/loop2-play/SKILL.md`, `tests/browser/local-game.mjs`, `src/browser/view/scene-picture.ts`, `scene-timeline.ts`, `stage-overlay.ts`, `src/browser/sim/saved-game.ts` (ranges), and the diff of commit 9295c83b, all to reproduce the measure of the frost, which the dispatch names but does not describe.

**Unread material:** none of the dispatch's reading (`guidelines/coding.md`, `guidelines/testing.md`, `map-rows-furnace.ts` whole). The guideline styleguide of browser-view was not read, since no file of that part changed.

**Searches not found or unclear:** no script of the earlier frost measure is in the repository; the test's comment describes it only in words.
