# Executor report — slice 23 (the other tests of the screens hold the map, its pictures and the pick)

**Status:** questions

**Worktree:** the task's worktree
**Base:** 8a017ecb62a68a3a6825dad0bd86fbe49357d981
**Commit:** 71c7e7616 `test: :white_check_mark: write out Las — rozstaje in the other view tests` (on top of the base)

## Files changed

| File | Added | Removed |
|---|---|---|
| tests/view/strip-lines.test.mjs | 35 | 24 |
| tests/view/drawings-list.test.mjs | 5 | 4 |
| tests/view/end-window-lines.test.mjs | 2 | 1 |
| tests/view/maps-who.test.mjs | 4 | 4 |
| tests/view/maps-screen.test.mjs | 2 | 2 |
| tests/view/rule-pick-view.test.mjs | 8 | 1 |
| tests/view/breastplate-words.test.mjs | 2 | 2 |
| guidelines/testing.md | 1 | 1 |

Total 59 added, 39 removed (`git diff --stat` on the base, 8 files).

## What changed, test by test

- **strip-lines.test.mjs:** Las has twenty maps (count, share `300 / 20`, width 2820); the circle `forestCrossroads` (Las — rozstaje, waiting, no icon, no condition, centre 1340/124) stands after `forestClearcut2` and before `forestGlade`; the circles after it move one place; the tab counter of „Krainy” reads „5 czeka”.
- **drawings-list.test.mjs:** the forest's backgrounds list `Las — rozstaje` after `Las`; the variant of the forest is now cell 4 (after four maps), so its cell index and its destructuring move by one; comments say four maps.
- **end-window-lines.test.mjs:** after a completion of Las — głębiej the buttons end with `Otwarte: Las — rozstaje →` after `Zbocze`, which is the data order D-466 gives.
- **maps-who.test.mjs:** Kuba's counter reads „1 z 20”; the bar of the team reads 10 (2 of 20), Kuba's bar stays 5; the comment says twenty.
- **maps-screen.test.mjs:** the region counter of Las reads „0 z 20”.
- **rule-pick-view.test.mjs:** the actions of Ruch list `Idź — wędrowcy` after `Idź — piec` (six cells in the panel); the conditions of Ciało list `Sytość wędrowców` after `Sytość` in both Ciało cases; a new check of the group Żywność: `Zjedz`, `Ugotuj`, `Ugotuj w garnku`, `Nakarm` (names only, prices stripped — see Concerns).
- **breastplate-words.test.mjs:** the fall of temperature is written with two significant digits: `0,022` (was `0,0216`) and `0,019` (was `0,01944`), per D-1096.
- **guidelines/testing.md:** `tests/view/fed-pictures.test.mjs` added to the list of picture-reading tests (the browser-view row of "unit test" files, after `fight-movements`).

No expectation was weakened: each new value comes from the data or from the decisions named (D-290, D-466, D-1096), and the actual outputs were checked against them before they were written.

## Checks run

| Check | Command | Exit | Result |
|---|---|---|---|
| Build | `python <the shared queue's script> -- npm run build` | 0 | passed (heavy-queue notice reported exit 0) |
| Focused tests, first run (before changes) | `node --test --test-concurrency=2` on the 9 files of the plan's Checks | 1 | 119 tests, 106 pass, 13 fail, all in the six named files plus rule-pick-view |
| Focused tests, after changes | same 9 files, plus breastplate-words.test.mjs and maps-screen.test.mjs | 1 | 125 tests, 124 pass, **1 fail**: `every map on which a body cools has its measured ground` (scene-frost-contrast.test.mjs:125) |
| Prettier on the seven changed test files | `node node_modules/prettier/bin/prettier.cjs --check …` | 0 | all files use Prettier code style |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

Failing tests on the first run, all fixed by the expectation changes above: 13 (drawings-list ×3, end-window-lines ×1, maps-who ×2, rule-pick-view ×2, scene-frost-contrast ×1 [the cooling key, see below], strip-lines ×4, see the test names in `.runs/executor-23/executor-23-tests1.log`).

Not run: `tests/view/*` and `tests/sim/*` beyond the Checks list, the full gate `npm test` (not run on this computer by the rules of the task), and the `tests/quality` batch.

## Own-work check (section 3)

Requirement: the slice's tests hold „Las — rozstaje” wherever the screens write out the maps. Check: the nine Checks files, run on the changed tree. Result: all pass except the frost test below. The count of Las (twenty) and the placement of the new map were checked against the data order in D-466 by running the code, and the new expectations were read back against the decision text before commit.

## Follow-up commit: function size (coordinator's request)

- **Commit:** `9b996afb4` `test: :white_check_mark: take the circles of Las out of the strip test` — only `tests/view/strip-lines.test.mjs`.
- **Change:** the expected list of the circles of Las (KNOWS_COOK) moved out of the test function into the constant `LAS_CIRCLES_KNOWS_COOK` beside it; the assertion is the same (`assert.deepEqual(las.circles, LAS_CIRCLES_KNOWS_COOK)`), and no assertion was weakened or removed. The file was then formatted with Prettier (`--write`, formatting only).
- **Quality test:** `python <the shared queue's script> -- python -B -m unittest tests.quality.test_function_and_file_size` — exit 0, "Ran 2 tests … OK" (it reported the 205-line function before).
- **Strip test:** `python <the shared queue's script> -- node --test --test-concurrency=2 tests/view/strip-lines.test.mjs` — exit 0, 11 pass, 0 fail.

## Not done: the frost ground of „Las — rozstaje” (open question)

`tests/view/scene-frost-contrast.test.mjs` needs a measured ground for every map that cools. „Las — rozstaje” cools (−5 °C), so the key `forestCrossroads` must be in `WORST_GROUND` with four colours, one per state (streak 0, the full streak, completion, after a death of cold). The header of the test says these colours are the worst pixel in the outer 16 pixels of a screenshot of the built game, at density 1, both sizes, clock held, frost removed. I have not run that browser measurement and did not invent the four colours. Until the key exists, the test fails.

**Follow-up (coordinator's request to measure now, headless).** I checked feasibility and did not measure. The local game started and stopped (`node scripts/local-start.mjs --stop`); no browser was opened, and no colour or drawing was changed. Three blockers:
1. The renderer. The play skill ("Check the look of the scene") says a look is proven only on a card that draws (named by its WebGL renderer); a headless browser usually draws in software (SwiftShader), which the skill says proves nothing. Headless was your instruction; the skill's rule would then leave the measure unchecked.
2. The frost cannot be taken out of the canvas. The frost is drawn on the WebGL canvas by `src/browser/view/scene-timeline.ts`, from `frostOf` in `scene-picture.ts` (a function of the body's temperature). The skill's "Take the drawing away" removes the whole canvas, not the frost. The header of the test does not say how the frost was removed in the earlier measures, and a body at 37 °C also removes the cold layer, which changes the ground.
3. The four states are reproducible from the run's fields (`run.streak` for the warmth, `run.completion` for the gold, `run.death`, and the body's temperature), per `scene-picture.ts` lines 108-128 and 275-279. But the earlier measures' exact composition is not written down anywhere in the repo, so the numbers would not be comparable with the other maps' rows.

What I need from you before measuring:

**Question 1.** How do you want the frost ground of „Las — rozstaje” measured?
- a: I run the measurement now, with a browser that draws on the card (the skill's GPU configuration, not headless), and you tell me how to take the frost out (for example, a rule for a browser-only check that the frost is painted at zero, decided by you). I then compose the four states from the run's fields, take eight screenshots (four states at two sizes), sample the outer 16 px ring, and add the key with the four numbers and their date. Result: the check passes, and the numbers come from the game. If the card does not draw, the measure stays unchecked and nothing merges.
- b: the measurement moves to a separate slice or task step that the orchestrator plans, and this slice returns with the one check failing. Result: the slice is clean except this key; the cycle carries a known failing check into review.
- My recommendation: a. The test exists to prevent a map that cools from having no measured ground; leaving the key out until a later slice means a red check at review.

## Concerns and gaps

- **Prices in the Żywność check are stripped.** The test removes the bracketed price with the same regex the Walka block uses, so „Ugotuj w garnku” and „Nakarm” are checked by name and order, not by their price. The price of the pot is three times the dish's price (D-1026), which I did not derive by hand; a price check needs the dish's data value, which I did not read.
- **Idź — wędrowcy in the scene-art skill: already present.** The handoff asked to add „Idź — wędrowcy” near lines 301-302 of `.claude/skills/loop2-scene-art/SKILL.md` and its copy under `.agents/skills/loop2-scene-art/SKILL.md`. Both copies already list it on line 302 („„Idź — piec” and „Idź — wędrowcy” go in the ordinary step…”). I changed neither file.
- **Breastplate values:** two significant digits give `0,022` and `0,019` (D-1096). The test passes with them, so the screen rounds the same way.

## Unread material

- `guidelines/styleguide-browser-view.md`: not read; no change of browser-view styling was made.
- `foundations/part_map.md:3-35`: not read; the changed files are tests and a guideline, and their parts are unchanged.
- `docs/task-cycles/pierwsza-mapa-kucharza/task.md`: not read; the passages are those the handoff copied.
- `tests/view/rule-pick-view.test.mjs`: read in parts (lines 40-120, 250-350, 438-600 — the rest of the file not read).
- `tests/view/scene-frost-contrast.test.mjs`: read whole.
- `foundations/decisions.md`: D-290 (lines 12014-12047) and D-466 (6885-6905) read whole; D-1096 (13962-13975) read.
- `.claude/skills/loop2-scene-art/SKILL.md`: lines 100-140, 290-302, 628-641 read; the rest not.
- `.claude/skills/loop2-play/SKILL.md`: section headers and "Check the look of the scene" (481-530) read to judge the frost measurement; the measurement itself was not run.

## Searches not found or unclear

- The frost colours for „Las — rozstaje”: searched `tests/view/scene-frost-contrast.test.mjs`, the skill and the play skill for an existing value or a saved measurement; none exists.
- `Ugotuj w garnku` price: its data gives "three times that of the dish" (`src/browser/sim/data/actions.ts`) but no literal value; not derived.
- „Opraw” (task item 6): I did not search for it; the Żywność check was written from the actions in the data (`cookDish`, `cookPot`, `feed`) and the names the test lists, and passes.

## Working copies

No working copy of a worktree, clone or screenshot was made. My outputs are the logs in `.runs/executor-23/` (ignored by git): build, tests before and after, strip, and foundation check output. They are test outputs, kept for the cycle's review.
