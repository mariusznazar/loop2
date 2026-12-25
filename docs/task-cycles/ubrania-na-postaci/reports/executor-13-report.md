# Slice 13 — the met archetype is a figure of layers in its starting clothes

**Status:** done

## Commit and files

Commit `ed1c3a9b33e9bace62ef76edfd0e5f202e82ce25` on `task/ubrania-na-postaci` (added/removed lines):

| File | + | - |
|---|---|---|
| src/browser/view/scene-archetype.ts | 17 | 20 |
| src/browser/view/scene-memory.ts | 2 | 2 |
| src/browser/view/scene-picture.ts | 11 | 7 |
| src/browser/view/scene-timeline.ts | 22 | 15 |
| tests/view/scene-archetype.test.mjs | 41 | 8 |
| tests/view/scene-fight-places.test.mjs | 47 | 15 |
| tests/view/scene-picture.test.mjs | 11 | 3 |
| tests/view/scene-round.test.mjs | 2 | 4 |
| tests/view/scene-timeline-effects.test.mjs | 9 | 3 |

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/scene-archetype.test.mjs`, before the code (new case and changed expectations; 6 assertion failures, 3 passed) | 1 |
| the same, after the code (9 passed), run again after the fix of the quotation | 0 |
| `npm test -- tests/view/scene-timeline-effects.test.mjs` (29 passed) | 0 |
| `npm test -- tests/view/scene-round.test.mjs` (21) | 0 |
| `npm test -- tests/view/scene-fight-places.test.mjs` (3) | 0 |
| `npm test -- tests/view/scene-picture.test.mjs` (88) | 0 |
| `npm test -- tests/view/scene-memory.test.mjs` (13) | 0 |
| `npm test -- tests/view/scene-memory-fight.test.mjs` (16) | 0 |
| `npm test -- tests/view/scene-timeline-moments.test.mjs` (26) | 0 |
| `heavy.py -- node --test --test-concurrency=2 tests/view/scene-*.test.mjs` (759 passed) | 0 |
| `heavy.py -- python -B -m unittest tests/quality/test_function_and_file_size.py` | 0 |
| `npm run typecheck` | 0 |
| `npx eslint` and `npx prettier` on the changed files | 0 |
| `python -B .the-way/elements/common/foundation_check.py`, first run: the new `decision:` quotation did not begin a sentence of D-322 | 1 |
| the same, after the quotation was lengthened to the start of the sentence | 0 |

Not run: the full gate (`npm test`), by the cycle's rule for this computer; no mutation tool.

## Own-work check

The requirement most likely to be missed: "whatever the character wears", at the stop and in the run off alike. Check: the new case in `scene-archetype.test.mjs` dresses the character in a cap, a leather kaftan and leggings and reads the met figure's layer files at the stop and 150 ms into the run off; both times they are the craftsman's body and three starting layers. It failed before the code and passes after it. The walk showed the same on screen.

## Walk

The change alters what a player sees only where a layer differs from the finished sheet; the met figure is now drawn from layers, so it was walked. Windows 11, headless Chromium of `playwright-cli`, renderer `ANGLE (NVIDIA GeForce RTX 3070 Ti Laptop, D3D11)`, the local start over HTTPS, a composed save: Zbocze at minute 19, a mage wearing cap, leather kaftan, leggings, hide shield and hide carrier, the craftsman not yet in the Understanding. The browser clock was held.

| Case | By what | Verdict |
|---|---|---|
| At the meeting the craftsman stands in his starting clothes beside the character, the two facing each other, with his plaque | screen of the map run, „Wznów” at minute 19, „Poznano: rzemieślnik.”, screenshot | passed |
| The character beside him stays dressed in what it has | the same screenshot, enlarged | passed |
| After „Wznów” he runs to the right edge in frames of running, in the same clothes | screenshots at +48 and +160 ms; at +160 ms he is at the right edge, running | passed; at +48 ms he is behind the character, which is drawn above him, so that frame alone does not show him |
| He is gone after 300 ms | screenshot at +410 ms | passed |
| Side observation | the console during the meeting and the run off: no error | the login page showed one console error before signing in (not read; outside the task) |

What I did not check: the meeting under reduced motion, a meeting beside an attacking creature or on the character's left-to-right mirrored side, and a craftsman as the character; all four are left to the unit tests, which hold the places (`scene-archetype`, `scene-fight-places`, `scene-timeline-effects`). The phone layout was not looked at. No requirement is left to a later slice.

Screenshot (stop of the meeting), pushed to the screenshots repository:
![The met craftsman in his starting clothes beside the dressed mage](https://github.com/mariusznazar/screenshots/blob/29cb33afe1001e3401ad78c483f6fd3638815b52/loop2/ubrania-na-postaci/slice13-met-craftsman.png?raw=true)

## Choices

- `SceneMet` carries `figure`, `dress`, `columns` and the run sheet (for the count of its frames), the same shape as the drawing's mage; the standing sheet is gone from it. Rejected: keeping the standing sheet unread.
- `MetFigure` and `MetFigureOut` carry `met` with the place in place of placed sprites. Cost if wrong: internal shape only.
- `scene-fight-places.test.mjs` reads the pixels of the starting clothes from the layers' frames pictures, a line of cells for each depth, with a local reader; `filledAt` of `layout-rules.mjs` reads one line of cells alone and that file is outside this slice.
- Changed expectations follow from the requirement (the met figure is layers, not one picture): `.idle.x` to `.x`, the sheet's file names to layer files, `frame` and `mirrored` read from the layers, and in `scene-round.test.mjs` the character told by its sheet name, since the met figure is now layered too.

## Plan and code

No mismatch.

## Other places that state what changed

Searched `git ls-files` without `.the-way` and `assets`, whitespace across lines: "met archetype wear", "what the figure wears", "sheets of its figure", "standing sheet", "arkusza stania", "jej arkusze", "met figure's sheet/frame", "frames are of one width".

Named, not changed, outside my *Change*:

- `foundations/decisions.md:14545`, D-322 *Verification*: "No invariant and no test checks … what the dead mage and the met archetype wear." The new case in `tests/view/scene-archetype.test.mjs` now checks what the met archetype wears.
- `foundations/decisions.md:14715`, D-540 *Verification*: "No invariant and no test checks … what the figure wears in each place it stands" — the same case checks one of those places.
- `guidelines/styleguide-browser-view.md:1891`: "stoi … w pierwszej klatce arkusza stania … jej arkusze patrzą w prawo". Still true of the frames; the word "arkusz" now means the ready frames of the layers.

Also named: `characterOf` in `tests/view/scene-timeline-fixture.mjs` takes the first figure of layers as the character, so at the stop of a meeting it would return the met craftsman. No test calls it there today; the file is outside this slice. No code was taken over.

## Unread material

`.claude/skills/loop2-play/SKILL.md` and `guidelines/testing.md`: the named ranges only. `tests/view/scene-picture.test.mjs`: the two named ranges; the file was changed by search. Others read as named.

## Searches not found or unclear

none

## Reaches beyond the dispatch

`ui_check.md` (required by the method), `.claude/skills/loop2-scene-art/SKILL.md` (AGENTS.md: a change of a picture of the scene), `tests/sim/archetype-meeting.test.mjs`, `src/browser/sim/saved-game.ts` around the gear pieces and `src/browser/sim/pieces.ts` (to compose the walk's save: worn pieces need `gearPieces`, otherwise the game drops the map run), `tests/view/layout-rules.mjs` (`filledAt`), `src/browser/sim/data/worn-things.ts` (layer pictures).

## Working copies

All under the worktree, all removed: `.runs/executor-13/` (walk scripts, composed save, zoomed crops, clone of the screenshots repository), `.runs/executor-13-*.log`, `.runs/executor-13-edit.py`, my screenshots and browser setting under `.playwright-cli/`. The local start was ended with `npm run local:stop` and the browser closed. `.runs/local-start/` is the product tool's own.
