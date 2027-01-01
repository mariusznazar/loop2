# Author report: krajobrazy-krain

**Status:** done with concerns

The concerns, each for the human at the merge:

1. D-322 could not take row 2: it holds 595 of the 600 words a decision may have. By the template of a decision the row became a decision of its own, D-1491, which narrows D-322. It is accepted at the merge.
2. "The first map of the land" and "the map Las" are two different maps in the data (see "Choices").

## Commits

- `013ef7737` docs: record how a journey shows its lands and passes over a border
- `9629b24a5` feat: let the picture of a journey pass into the next land at a border

Not pushed.

## Files changed (added, removed)

- `.claude/skills/loop2-play/SKILL.md`: +12 -2
- `foundations/decisions.md`: +41 -8
- `guidelines/coding-browser-module.md`: +2 -0
- `guidelines/styleguide-browser-view.md`: +3 -2
- `src/browser/sim/data/lands.ts`: +5 -0
- `src/browser/view/journey-strip.tsx`: +4 -7
- `src/browser/view/map-landscape.ts`: +14 -9
- `src/browser/view/scene-closer-view.ts`: +6 -23
- `src/browser/view/scene-going.ts`: +36 -0
- `src/browser/view/scene-host.ts`: +65 -37
- `src/browser/view/scene-passage.ts`: +86 -0
- `src/browser/view/scene-readings.ts`: +74 -14
- `src/browser/view/stage-finish.ts`: +15 -3
- `src/browser/view/stage.ts`: +95 -25
- `tests/sim/land-bounds.test.mjs`: +5 -0
- `tests/view/journey-scene-host.test.mjs`: +242 -22
- `tests/view/journey-scene.test.mjs`: +2 -1
- `tests/view/scene-passage.test.mjs`: +79 -0
- `tests/view/scene-stage-weather.test.mjs`: +35 -0

## Foundation entries

| Entry | Mark | Meaning in English | Po polsku |
|---|---|---|---|
| D-1490, first paragraph | projected | A journey shows the landscape of the land the character stands in, one landscape, hour and weather for each land, and passes gently into the next at a border. | W podróży scena pokazuje krainę, w której stoi postać, każdą w jednym widoku, porze i pogodzie, a na granicy łagodnie przechodzi w następną. |
| D-1490, second paragraph | row 1 | The passage lasts 1.5 s at every pace; only background, light and weather change; the land stands at once after a load, a return and under reduced motion. | Przejście trwa 1,5 s w każdym tempie; zmienia się tylko tło, światło i pogoda; po wczytaniu, powrocie i przy ograniczeniu ruchu kraina stoi od razu. |
| D-1491 (new, narrows D-322) | row 2 | At a discovery and a death the passage ends during the stop with the effect; "Wznów" lets it run on; "Pauza" holds it midway. | Przy odkryciu i śmierci przejście kończy się w czasie postoju razem z efektem; „Wznów” puszcza je dalej, a „Pauza” zatrzymuje w pół drogi. |
| D-532 | row 3 | The scene remembers outside the game state from which land the picture passes and how far. | Scena pamięta poza stanem gry, z jakiej krainy obraz przechodzi i jak daleko zaszedł. |
| D-551 | row 4 | On a journey the still picture changes at once at a border. | W podróży nieruchomy obrazek zmienia się na granicy od razu. |
| D-552 | row 4 | The scene of a journey asks at the start for the pictures of all lands and comes once all have loaded. | Scena podróży ładuje na początku obrazki wszystkich krain i rusza, gdy ma komplet. |
| D-622 | row 5 | A land takes the layout, hour and weather of the first map of its own kind of place: Las, Pustkowie, Martwa strefa. | Kraina bierze układ, porę i pogodę pierwszej mapy swojego rodzaju miejsca: Las, Pustkowie, Martwa strefa. |

## How it works

On a journey the stage holds one scene for each land, with the same things at the same places. At a border it draws the whole finished picture of both lands and lays one over the other. The figures are therefore the same pixels in both and stay sharp, while the light on them passes with the background. A map run has one scene, as before.

## Checks run

| Command | Exit | Result |
|---|---|---|
| `npm run build` | 0 | |
| `npx eslint` and `npx prettier --check` on the changed code and tests | 0 | |
| `node tests/quality/eslint-size-rules.mjs` | 0 | nothing over a threshold |
| `npx tsc --noEmit -p` for browser, sim and drawings, on the committed tree | 0 | the kitchen-sink and server files printed no error before the commit; their exit code was not kept |
| `node --test --test-concurrency=2` on the tests of the scene, the journey, the stage, the still pictures and the lands | not kept (output was filtered) | 364 tests, 364 pass |
| The same command on the host, passage, stage, landscape, strip, camera and lands tests, on the committed tree | 0 | |
| `pytest tests/quality/test_styleguide_length.py tests/quality/test_guideline_tables.py`, through the shared queue | not kept (output was filtered) | 4 passed |
| `python -B .the-way/elements/common/foundation_check.py` | 1, then 0 | first run: 3 quotations of tests did not begin a sentence of their decision; corrected; 0 on the committed tree |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |

Not run, by the handoff: the whole test set and the full gate. The orchestrator orders them on GitHub. 
**The tests were written after the code, not before it.** In place of a first failing run I broke the built code in 12 places, one at a time, while running the tests meant to catch it. Eleven were caught. The survivor was a scene scrolled out of the window midway; I added that case and it was then caught. The places: reduced motion, the hidden tab, a start, the end of the effect, the out-of-sight case, the pause, the clock of a stop, the length, the turn back, the waiting for all pictures, the laying over, the map of a land.

Failing runs on the way, all corrected in the tests: three cases of the host tests failed on their first run (an assertion the helper lacks, a missing wait before the second try of the pictures, a state that brought no discovery), then one more (a minute that kills brings no step).

**Changed test:** in `tests/view/journey-scene-host.test.mjs`, "a step into another land loads its landscape at once and draws the scene in it" is replaced. The task contradicts it: the picture now passes over 1.5 s and the stage is not opened anew.

## Walk in the running game

Windows, Chromium by Playwright CLI, drawn by the graphics card (ANGLE, NVIDIA RTX 3070 Ti, Direct3D 11), local start at `https://127.0.0.1`. States were composed with the game's own code, and for the frame-by-frame cases the page's clock was moved by hand, 50 ms a frame.

| Case | Computer | Phone 360 × 740 |
|---|---|---|
| Las to Pustkowie and back, 50 frames each | pass | pass |
| Las to Martwa strefa and back | pass | pass |
| Pustkowie to Martwa strefa and back | pass | pass |
| 2× in real time over 10 borders | pass: median frame 16 ms, longest 42 ms in a passage | pass: median 7.7 ms, longest 36 ms |
| "Pauza" midway for 3 s, then "Wznów" | pass: pixel-identical, no draw calls, goes on from what is seen | not checked |
| No frames after the passage while paused | pass: 0 draw calls in 5 s | not checked |
| Discovery on the first tile; "Wznów" in the middle of its effect | pass | not checked |
| Death just after a border | pass | not checked |
| "Restart" midway | pass: Las at once | not checked |
| Leaving for Siedziba midway and returning | pass: the new land at once | not checked |
| Reduced motion | pass: at once | not checked |
| Pictures of Martwa strefa blocked | pass: still picture, changes at the border | pass: the sentence and the console line too |
| Scene of a map run, 4 maps, against a build of the base commit | pass: every pixel the same | not checked |

In all 12 crossings the change between frames rises and falls evenly over 1.5 s, the brightness never turns back and no frame is empty. I judged this by measuring every frame, and looked with my own eyes at contact sheets of two of the crossings and at the screenshots, not at all 600 frames.

Checked by tests only, not in the browser: a browser tab put in the background, a scene scrolled out of the window, a turn back or a third land before a passage is over. Not checked at all: a lost graphics context during a passage. The comparison of map runs covers one instant of Skraj lasu, Las, Pustkowie and Zbocze; the map Martwa strefa was not open in the composed state.

Seen outside the scene: in one crossing the dashed frame round the scene shifted by two pixels once, after the passage. The canvas inside was identical. I did not look for the cause or whether the base does it too.

## Screenshots

![Las, komputer](https://github.com/mariusznazar/screenshots/blob/0de2424a61e7df0c849ecc2fd0c7e3b311d97d92/loop2/krajobrazy-krain/komputer-las.png?raw=true)

![Przejście z Lasu w Pustkowie, komputer](https://github.com/mariusznazar/screenshots/blob/0de2424a61e7df0c849ecc2fd0c7e3b311d97d92/loop2/krajobrazy-krain/komputer-przejscie-las-pustkowie.png?raw=true)

![Pustkowie, komputer](https://github.com/mariusznazar/screenshots/blob/0de2424a61e7df0c849ecc2fd0c7e3b311d97d92/loop2/krajobrazy-krain/komputer-pustkowie.png?raw=true)

![Przejście z Pustkowia w Martwą strefę, komputer](https://github.com/mariusznazar/screenshots/blob/0de2424a61e7df0c849ecc2fd0c7e3b311d97d92/loop2/krajobrazy-krain/komputer-przejscie-pustkowie-martwa-strefa.png?raw=true)

![Martwa strefa, komputer](https://github.com/mariusznazar/screenshots/blob/0de2424a61e7df0c849ecc2fd0c7e3b311d97d92/loop2/krajobrazy-krain/komputer-martwa-strefa.png?raw=true)

![Las, telefon](https://github.com/mariusznazar/screenshots/blob/0de2424a61e7df0c849ecc2fd0c7e3b311d97d92/loop2/krajobrazy-krain/telefon-las.png?raw=true)

![Przejście z Lasu w Pustkowie, telefon](https://github.com/mariusznazar/screenshots/blob/0de2424a61e7df0c849ecc2fd0c7e3b311d97d92/loop2/krajobrazy-krain/telefon-przejscie-las-pustkowie.png?raw=true)

![Pustkowie, telefon](https://github.com/mariusznazar/screenshots/blob/0de2424a61e7df0c849ecc2fd0c7e3b311d97d92/loop2/krajobrazy-krain/telefon-pustkowie.png?raw=true)

![Przejście z Pustkowia w Martwą strefę, telefon](https://github.com/mariusznazar/screenshots/blob/0de2424a61e7df0c849ecc2fd0c7e3b311d97d92/loop2/krajobrazy-krain/telefon-przejscie-pustkowie-martwa-strefa.png?raw=true)

![Martwa strefa, telefon](https://github.com/mariusznazar/screenshots/blob/0de2424a61e7df0c849ecc2fd0c7e3b311d97d92/loop2/krajobrazy-krain/telefon-martwa-strefa.png?raw=true)

## Changes in files shared with the other sessions

- `src/browser/sim/data/lands.ts`: a field `shownAs` in the type and in each of the three lands. Nothing moved.
- `src/browser/view/journey-strip.tsx`: `regionOfLand` reads `shownAs`; its import of `landOfMap` is gone. The import of `JOURNEY_LANDS` is untouched.
- `src/browser/view/map-landscape.ts`: in `sceneMapOf` the line with `journeyTile(...)`, which loop2-porzadek-podrozy changes to `journeyStanding(run)`, stands as it was; the search after it is replaced by one `return`. New beside it: `sceneMapsOf`. `journeyStanding` does not exist on my base, so I did not use it.
- `scene-memory.ts`, `scene-fight.ts`, `scene-gathering.ts`, `tile-list.ts`: untouched.

## Choices

- **The map of a land stands in the data (`shownAs`) and is not looked up.** By `landOfMap` the first map of Las is Skraj lasu, in the morning, while the task names the map Las at a clear noon. I followed the names and the hour the task gives, and D-622 says "the first map of its own kind of place" and names the three maps. Rejected: one shared search for the first map; it needs a rule of its own to skip Skraj lasu. If wrong, one word in the data changes.
- **`landOfMap` is now called by tests only** (`tests/sim/land-bounds.test.mjs`, which holds D-1161). I left it, since another session edits that file.
- **The whole picture is drawn twice during a passage.** Rejected: mixing the lights and landscapes in one scene, which touches every shader and risks the map run. Cost: more work for the card for 1.5 s, and three scenes held on it during a journey.
- **All lands are drawn once with the first picture of a journey**, so that the first border does not stutter. Cost: a longer first frame, which I did not measure.
- **A passage begins and ends slowly**, as the move of the camera does; the task gives only its length. The two share `scene-going.ts`.
- **The effect of a discovery or a death ends no sooner than the passage.** Cost: an effect shorter than the rest of the passage stands on its last image a little longer.

## Other places that state what changed

Searched the tracked files outside `.the-way` in English and Polish for the first map of a land or kind, one map for a scene, and the old names `settleProps`, `followMap`, `stageMap`. Changed: `guidelines/styleguide-browser-view.md` (section of the screen of a map run), `guidelines/coding-browser-module.md` (table of files), `.claude/skills/loop2-play/SKILL.md` (the border of two lands; blocked pictures), the headers of `scene-host.ts` and `map-landscape.ts`. Left, since still true: the first map of a kind in D-551 and in `tests/scene-stills.test.mjs`.

Repeats: the timing and easing of `scene-closer-view.ts` moved into `scene-going.ts` and is shared. The two searches for the first map of a land are merged into `shownAs`.

## Reaches beyond the dispatch

None beyond the push of ten screenshots to the repository for screenshots, which the handoff orders.

## Working copies

- `.runs/author/` (scripts, frames, states) removed.
- `.runs/author/base`, a worktree of the base commit for the comparison of map runs, removed with `git worktree remove --force` and `git worktree prune`.
- `.runs/screenshots/` and `.playwright-cli/` removed. The local game is stopped. `.runs/local-start/`, which the game makes itself, stays.

## Unread material

- `guidelines/styleguide-browser-view.md`: read only the start and the section of the screen of a map run.
- `guidelines/testing.md`: the end of the table of boundaries.
- The template of a decision: to the start of its section "Verification". The shared rules and way of working of the elements, and `read.md` of the skill for decisions: not read.
- `walkthrough.md`: read to the start of its section 3; the plan of cases above follows the task and not that section's form.
- The invariants the handoff names, the glossary, D-04 and D-554: not read.

## Searches not found or unclear

- The task says "the first map of this land" and names Las; by the data's own rule that is Skraj lasu. See "Choices".

## Problems as observed

- A Playwright script that returns while the page's clock is paused leaves the CLI waiting without end. One run hung for 5 minutes so; the added text in `loop2-play` says to end with `page.clock.resume()`.
