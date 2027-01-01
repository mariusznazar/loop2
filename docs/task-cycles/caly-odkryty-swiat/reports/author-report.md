# Report of the author: caly-odkryty-swiat

**Status:** done

## Files and commits

Commit `80402a2ed` (base `4cd1e2ac5`), not pushed.

| File | + | - |
|---|---|---|
| foundations/decisions.md | 34 | 13 |
| src/browser/journey-map.css | 89 | 2 |
| src/browser/run-screen.css (comments only) | 5 | 5 |
| src/browser/view/camp-arrow.ts (new) | 58 | 0 |
| src/browser/view/journey-pan.ts (new) | 114 | 0 |
| src/browser/view/journey-world-frame.tsx (new) | 257 | 0 |
| src/browser/view/map-card.tsx | 86 | 23 |
| src/browser/view/terrain-drawing.tsx | 31 | 4 |
| src/browser/view/terrain-picture.ts | 28 | 5 |
| src/browser/view/tile-list.ts | 30 | 4 |
| tests/browser/screen-layout.test.mjs | 7 | 1 |
| tests/view/journey-map.test.mjs (new) | 525 | 0 |
| tests/view/journey-pan.test.mjs (new) | 92 | 0 |
| tests/view/journey-terrain.test.mjs | 14 | 35 |

No trust boundary is touched, `assets/icons` and `assets/sprites` included. Nothing is added to the saved game; the save version is as it was. No new design token.

## Foundation entries

| Entry | Mark | Meaning (EN) | Znaczenie (PL) |
|---|---|---|---|
| D-1476, first paragraph | projected | On a journey the small drawing shows the surroundings with the arrow and the distance, „Powiększ” the whole discovered world; the phone shows the whole in the tab „Teren”. | W podróży mały rysunek pokazuje okolicę ze strzałką i odległością, a „Powiększ” cały odkryty świat; telefon pokazuje całość w zakładce „Teren”. |
| D-1476, second paragraph | row 1 | The small drawing shows all tiles up to 3 steps around the centred character, and the arrow stands while the camp is farther than 3 steps. | Mały rysunek pokazuje wszystkie kafelki do 3 kroków od postaci stojącej w środku, a strzałka stoi, gdy obóz jest dalej niż 3 kroki. |
| D-1595 (new), with the sentences that follow from it in D-19, D-396 and D-1100 | row 2 | On a phone the player pans the world of a journey with a finger in its frame, sideways too, and „Pokaż postać” returns to the character. | Na telefonie gracz przesuwa świat podróży palcem w jego ramce, także w bok, a „Pokaż postać” wraca do postaci. |
| D-1100, last paragraph | row 3 | The window of a journey always fits the whole discovered world, and a tile in it has an upper size limit. | Okno w podróży zawsze mieści cały odkryty świat, a kafelek ma w nim górną granicę wielkości. |

The two earlier sentences of D-1476 stand as its third paragraph, their subject now "the drawing of the whole discovered world". Links were added in *Relations*. No pair of examples was added. The pair that D-396 already held names the third exception too. What was weighed for the window of a journey stands as unknown in D-1100, since question 3 f keeps no rejected way.

## Checks

All exited 0 in their last run.

- `npm run build`, `npm run typecheck`; `npx prettier --check` and `npx eslint` on every changed file.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors. `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- `node --test` after the last edit: journey-pan 4, journey-map 13, journey-terrain 11, journey-screen 18, run-screen 27, map-window 13, world-area 20 (tests/view); journey 6, screen-layout 36 (tests/browser). None failed.
- `node --test` before the last two small edits of `journey-world-frame.tsx` (which scroll counts as the frame's own), not repeated: terrain-picture, terrain-drawing-numbers, tile-list, world-goods-look, run-screen-phone, run-screen-phone-acts, run-screen-phone-look, world-look, fed-terrain, furnace-terrain, fed-group-words. None failed.
- `python -B -m pytest`: tests/invariants token_values, token_sources, token_contrast, focus_outline, view_framework, cross_part_imports; tests/quality function_and_file_size, guideline_tables, node_test_selection, mutation_test_selection, quality_invariants.

**Failing runs.** The new tests were written after the code, so none was seen failing first. In place of that the built code was broken on purpose in 11 places (the wait for a finger, the two conditions of the return to the tab, the tap guard, the size observer, both axes of holding a tile, the key of a new journey, the limit of 3 steps, the line of a hidden tile, the reach), and each time a test meant for it failed. The test "a pan by one pixel" was not tried against the old code; the fault it names was seen in the browser (below). Two tests of journey-terrain failed after the change and were changed, as the requirement contradicts them: the legend under the small drawing is gone (its test moved to journey-map), and the test of the colours of the lands drew far tiles through the small drawing and now draws the whole world.

**Not run:** the whole test suite, left to CI by the handoff; Firefox and Edge; a real phone. No check ran longer than 15 minutes.

## The walk in the real game

`node scripts/local-start.mjs`, Chromium of playwright-core without a window, made-up account at example.test. The journeys were made with the simulation and read by the loader of saved games: 2, 14 and 42 tiles from the camp, a death at 43, a wander of 41 tiles that revealed nothing, a real one of 1800 minutes (72 tiles revealed) and a made-up world of 362 revealed tiles. Touch was sent as touch events of the browser's protocol. In the cases marked (*) the pan was made by script and not by touch.

| Case | By what | Verdict |
|---|---|---|
| Computer, near, middle, far, after the end: 37 tiles, character centred, distance, arrow only beyond 3 steps | browser 1280 × 720 | as required |
| Window at the same places: whole world inside, nothing scrolls, 1075 × 576 px, largest tile twice the phone's | browser 1280 × 720 | as required; the fit was measured at 42 tiles, the rest looked at |
| Window closes by „✕”, Escape and a click outside; follows the journey | browser 1280 × 720 | as required |
| A tile under the arrow is hovered; a tile outside the surroundings marked in the table has its numbers and no outline | browser 1280 × 720 | as required |
| Phone, the same four places: character in the middle of the frame, arrow, no scroll of the page sideways, no text over a frame, no touch target under 48 px; the card ends at 642 of 740 px with a two-line tile line (*) | browser 360 × 740, phone-measure.js | as required |
| Finger pans each way, then the page scrolls where nothing is left, up and down, to the table and back | browser 360 × 740 | as required, after a correction |
| 40 random drags at 42 tiles and the way to the camp of the world with nothing between: a tile in the frame in every animation frame | browser 360 × 740 | as required |
| World grows while the frame stands aside (160 minutes at 2×): the camp stays on the same pixel | browser 360 × 740 | as required; it grew right and down; left and up are held by a jsdom test |
| „Pokaż postać”, return to the tab, return to the screen, „Restart” | browser 360 × 740 | as required, after a correction |
| A tap marks; a drag marks nothing | browser 360 × 740 | as required |
| Window 1100 × 800: wheel pans both ways, then scrolls the page | browser | as required; the scrollbar itself was not tried |
| Pace 2× with the 1800-minute world and with 362 tiles, phone with the processor slowed 4 times | browser | 30 to 32 minutes in 15 s. In a trace without the slowing the longest script task was 41 ms in the 1800-minute world and 117 ms in the made-up one |
| Side observation | browser | the two items under "Problems observed" |

**What fell wrong and was corrected:**
1. After a return to the screen of the journey the frame could hardly be panned: the screen is built before it is in the page, where the frame has no size. Now it is placed once it has one; held by "a frame that gets its size after it was drawn goes to the character then".
2. A scroll by the last pixel was taken for the frame's own and undone, so a finger at that edge never scrolled the page. Held by "a pan by one pixel is a pan too".
3. Between two parts of the world a tile seen at the side of the frame could not be panned to. Found by the test of the empty part, which holds it.

## Screenshots

Looked at; they show only the made-up account. Repository of D-418, branch `loop2/caly-odkryty-swiat`, commit `64dad9b1dead0bf0d4b1dd9f64a5755ee2cccff3`. Address: `https://github.com/mariusznazar/screenshots/blob/64dad9b1dead0bf0d4b1dd9f64a5755ee2cccff3/loop2/caly-odkryty-swiat/<name>.png?raw=true`, with these names:

- `near-computer`, `near-window`, `near-phone`: 2 tiles from the camp
- `mid-computer`, `mid-window`, `mid-phone`: 14 tiles
- `far-computer`, `far-window`, `far-phone`: 42 tiles
- `far-phone-panned`: 42 tiles, after a pan, with „Pokaż postać”

## Own-work check

Each point of To do 1 to 4 was compared with the walk and the tests. To do 5 belongs to the other agent. The drawing of a game map, its heading and its window keep their code path, and their tests pass unchanged; the window of a map was not opened in the browser.

## Choices

- **The browser's own scroll**, and not a pan written by hand: momentum, wheel, scrollbar and the scroll of the page come with it. The frame sets how far it may go anew each time a pan rests. Cost if wrong: within one long gesture the reach is the one from its start, so around a bend the player lifts the finger and pans again.
- **Parts of the world with nothing between** (a character that wandered and explored nothing) are joined by a straight way. On it the nearest tiles stay at the edge of the frame until the other part is nearer. Cost: on such a way several drags move nothing visible. Rejected: leaving the camp out of reach, which the task forbids.
- **„Never disappear”** is read as: the middle of some tile always stands inside the frame. In the bottom right corner that tile can lie under „Pokaż postać”.
- **The closed end window** leaves a pan as it was; only the tab, the screen, „Pokaż postać” and „Restart” start the following, as the task lists.
- **The outline of the arrow** is `tile-hidden` at the width of the character's outline, half of which shows; no new token.
- **Frame height** is the window less 19rem, at least 10rem: 436 px at 740 px.
- The frame keeps a sideways overscroll to itself, since a browser may take it for the way back to the last page.
- No test of the pan in a real browser was added: D-75 keeps that set small and lets it grow with a fixed defect that only a browser shows; the faults above are held on jsdom.

## Reaches beyond the dispatch

None. The entry of D-1595 in `ALLOWED` of `tests/browser/screen-layout.test.mjs` was asked for by the coordinator on the way.

## Other places that state what changed

Searched: "Rysunek mapy", "drawing of the map", "large map", "one ring of", D-1476, D-1100 and D-19 in the source, guidelines, skills, README and foundation; and the lines `decision:` that quote a changed sentence.

- Changed: the comments of `map-card.tsx`, `terrain-drawing.tsx` and `run-screen.css`; the quotations in `tests/browser/screen-layout.test.mjs` and `tests/view/journey-terrain.test.mjs`.
- Only named, the other agent's: `guidelines/styleguide-browser-view.md` (around line 761 and the rule on scrolling to the side) and `.claude/skills/loop2-play/` (the sections on a journey and on the measure).

**For the docs part.** New source files: `camp-arrow.ts`, `journey-pan.ts`, `journey-world-frame.tsx` in `src/browser/view/`; the styles are in `src/browser/journey-map.css`. `journey-world-frame` is the first and only class of its div, which also has `role="region"`, the label „Cały odkryty świat” and `tabindex="0"`. The arrow is `polygon.camp-arrow`, the distance `p.journey-distance`, the window `.map-window.journey-map-window`. A tap on a tile of the phone frame works with the selector the skill gives.

## Working copies

`.runs/author/` in this worktree (scripts, states, screenshots and a clone of the screenshots repository) and `.runs/local-start/`, the database of the start: both removed, and the local game was ended. Nothing was made elsewhere.

**Unread material:** none of the named files was left out. The decisions of "Journeys" were read by the index, and whole only where they bear.

**Searches not found or unclear:** none

## Problems observed

- On the computer, hovering a row of the table with a longer tile line makes the small card taller, so the table under it moves down and the cursor may stand on another row. Seen in this change: the cursor was put on the row of the camp and the line named another tile. From reading, the line stood in that card in the same way before, so this is a guess that the fault is older; not corrected.
- In the computer layout the wide window covers „Powiększ” at 1280 × 720 px, so its second press is not reachable with a mouse there. The window of a map, about 648 px wide in the middle, covers the same place by its measures; not checked in the browser.
