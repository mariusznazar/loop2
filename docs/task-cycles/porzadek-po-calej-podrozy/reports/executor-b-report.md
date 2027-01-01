# Report: executor-b (items 7, 8, 16)

**Status:** done with concerns (concerns: one file outside the handoff's list; a new browser test that two lists of browser tests do not name; see "Concerns").

## Commits (branch `wip/porzadek-b`, base 99facb883, not pushed)

- 04bfb82b0 `fix: :bug: name the direction away from the camp on the badge over the head` (item 7)
- 5fdbfa37f `fix: :lipstick: keep the room of the longest tile line under the drawing of the card` (item 8)
- 24bb0ee80 `style: :art: rewrap the opening comment of the scene readings` (item 16)

Files: `src/browser/view/scene-picture.ts`, `src/browser/view/map-card.tsx`, `src/browser/run-screen.css`, `src/browser/view/tile-list.ts`, `src/browser/view/scene-readings.ts`, `tests/view/scene-badge-words.test.mjs`, `tests/view/tile-list.test.mjs`, `tests/view/journey-map.test.mjs`, `tests/browser/map-card-room.test.mjs` (new).

## What was made

- Item 7: `badgeWords` writes „Wędruj · dalej od obozu” for `wander` with `away`, read from the action under way (`current.activity.action`), so a rule changed during the step does not change the badge. The word comes from `WANDER_DIRECTIONS`.
- Item 8: `longestTileLine(state)` in `tile-list.ts` builds the longest line from the data of the map or of all lands. In the computer layout the card puts it in `data-longest`; the stylesheet lays it unseen in the same grid cell as the shown line. The phone layout gets no attribute. The window of the large map is unchanged. No DOM child of the card is added or renamed.
- Item 16: comment rewrapped.

## Screenshots for the request

Commit aa1a297149f649cae90c50019f9cae09e15715a1, branch `loop2/porzadek-po-calej-podrozy` of `mariusznazar/screenshots`:

![Rysunek mapy, najkrótszy opis](https://github.com/mariusznazar/screenshots/blob/aa1a297149f649cae90c50019f9cae09e15715a1/loop2/porzadek-po-calej-podrozy/card-map-shortest.png?raw=true)
![Rysunek mapy, najdłuższy opis](https://github.com/mariusznazar/screenshots/blob/aa1a297149f649cae90c50019f9cae09e15715a1/loop2/porzadek-po-calej-podrozy/card-map-longest.png?raw=true)
![Okolica, najkrótszy opis](https://github.com/mariusznazar/screenshots/blob/aa1a297149f649cae90c50019f9cae09e15715a1/loop2/porzadek-po-calej-podrozy/card-journey-shortest.png?raw=true)
![Okolica, najdłuższy opis](https://github.com/mariusznazar/screenshots/blob/aa1a297149f649cae90c50019f9cae09e15715a1/loop2/porzadek-po-calej-podrozy/card-journey-longest.png?raw=true)

"Shortest" and "longest" are the shortest and longest lines among the tiles of the drawing of that state, not of the whole game.

## Checks

| Check | Result |
|---|---|
| `npm ci` through the queue | exit 0 |
| `node --test` of `tests/view/scene-badge-words.test.mjs` with `scene-picture.ts` at the base (after `npm run build`) | 1 fail, as expected: `wander: expected "Wędruj · dalej od obozu", got "Wędruj"` |
| `npm test -- tests/browser/map-card-room.test.mjs` with `content: attr(data-longest)` replaced by `content: none` | exit 1, as expected: journey `card: 331.203125,289.203125` |
| `node --test --test-concurrency=2` of scene-badge-words, tile-list, journey-map, map-window, world-goods, world-goods-look, run-screen, run-screen-phone, run-screen-phone-look, journey-terrain, scene-view, world-look, world-area, scene-picture (`tests/view/*.test.mjs`) | exit 0 of the shell; 247 pass, 1 fail: the new map case of tile-list expected the label „(3, 3)” where the code gives „(0, 0)” (equal width); expectation of my own new test corrected |
| `node --test tests/view/tile-list.test.mjs` after the correction | 17 pass |
| `tests/browser/map-card-room.test.mjs`, first run | exit 1 twice: the test itself did not open the tab „Teren” where the table stands; corrected |
| `node --test tests/browser/map-card-room.test.mjs` (final) | exit 0 |
| `node --test tests/browser/screen-layout.test.mjs` | exit 0, 36 pass |
| `node --test tests/view/terrain-drawing-numbers.test.mjs` | exit 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | exit 0, 4 tests |
| `npm test -- tests/quality/test_function_and_file_size.py` | exit 0, 2 tests |
| `foundation_check.py` (after commits) | 0 errors |
| `check_instructions.py` | 0 error, 0 warn |
| `npx eslint` on the changed `.ts`, `.tsx`, `.mjs` files; `npx prettier --write` changed nothing further | exit 0 |

Not run: the full suite and the directories `tests/view`, `tests/sim` (forbidden by the handoff); `npm run typecheck` on its own (the build passed).

## Own-work check

Requirement most likely unmet: "the room is that of the longest description, and the card never grows on the way". Check: in the running game, computer layout, read the wrap of sample lines in the card's column (186 px) and the card height over every tile of the drawing. Result: card height constant (map 272.375 px, journey 352.203 px). Map: reserved 2 rows, longest line shown 2 rows. Journey: reserved 4 rows (84 px); a line with a one-digit label takes 3 rows (63 px), one with a two-digit negative pair („(-99, -99)”, same width as „(-30, -15)”) takes 4. So near the camp there is one row more than any line shown there, and under a label-only line 63 px stay empty (the task reckoned "up to about 60 px").

## Walk (running built game, headless Chromium from playwright-core, local HTTPS start, made-up accounts, Windows)

Driven by a script on the helpers of `tests/browser/`, not by Playwright CLI; one browser at a time. Change in the user's words: the badge names the direction away from the camp; the table under the card no longer moves when another tile is marked.

| Case | By what | Verdict |
|---|---|---|
| Badge says „Wędruj · dalej od obozu” on a map run, computer and phone | text of the badge, screenshot | pass |
| The same on a journey, computer and phone | same | pass |
| The longer badge stays in the scene, no sideways scroll, no text over its frame | `phone-measure.js`, screenshot | pass |
| Card „Rysunek mapy” keeps its height over every tile, computer | measured heights | pass (272.375 px only) |
| Card „Okolica” keeps its height over every tile, computer | measured heights | pass (352.203 px only) |
| Line stands whole under the drawing | screenshots | pass |
| Phone layout unchanged for item 8 | no `data-longest`, line `display: block`, text 1-2 rows by content | pass (read of the DOM, no pixel comparison with the base) |
| „—” against digits in Geist | measured: „—” 13.6 px, one digit 9 px, two 18 px | confirms the choice of cell |
| Side observation | | nothing outside the task seen |

What I did not check: „Wędruj” with „Gdziekolwiek” in the running game (test holds it); a rule changed during a step in the running game (the badge reads the action under way; no separate test); a tapped tile by finger on the phone; Firefox and Edge; a journey far enough to show a two-digit label; the window of the large map (not changed).

## Choices

1. Longest line from the data, with the label „(-99, -99)” on a journey; rejected: label from the tiles known (the card would grow on the way) and a one-digit label (the card would grow past 10 tiles). Cost if wrong: one empty row (21 px) near the camp; beyond 99 tiles a line could wrap once more.
2. A cell of the longest line is the largest stock where it has two digits, else „—”. Rejected: both stacked per cell. Cost if wrong (another font): a line a few px short of the longest.
3. CSS pseudo-element with `data-longest`; rejected: a second hidden paragraph (changes the card's DOM and text) and measuring in JavaScript. Cost if wrong: a screen reader that reads hidden generated content (`visibility: hidden` should keep it out; not checked with one).
4. The phone layout is told by the `phone` prop, not by a `@media` block, so no computer rule is rewritten.
5. `WANDER_DIRECTIONS.away.label.toLocaleLowerCase("pl")` stands now in `scene-picture.ts` and `rule-sentence.ts` (one expression, different separators); not merged.
6. The browser test reads the journey alone: on the map of the known state every line is one row, so a map case would catch nothing.

## Concerns

- `src/browser/view/tile-list.ts` is not in the handoff's list of my files. I edited it so that the format of the line stands once (`stockLine`, used by `tileLine` and `longestTileLine`). It belongs to neither part A's rules nor part C as the handoff describes them; check for a clash at the merge.
- `tests/browser/map-card-room.test.mjs` is new and outside `tests/view/**`: the testing guidelines and D-75 ask a browser scenario for a fix of a defect only a browser shows.

## Other places that state what changed

Searched `line\s+of\s+a\s+tile`, `tileLine`, `linia\s+kafelka`, `opis\s+kafelka`, `wiersz\s+kafelka`, `badgeWords` over tracked files outside `tests/` and `.the-way`. Hits in D-1100, D-1420, D-19, `run-screen.css`, `journey-map.css`, `world-area.tsx` stay true. Named, not changed (outside my files):

- `.claude/skills/loop2-play/SKILL.md` lines 14-18 (and the copy under `.agents/skills/`), the list of what the permanent browser tests hold: lacks the card's height (part C's file).
- `foundations/decisions.md`, D-75, *Verification*, "tests:" list: lacks it too; the sentence stays true as a chosen set.

## Repeats of code

The format of the tile line, merged as above. Choice 5 names the other near repeat.

## Reach beyond the dispatch

- D-1100, D-1595 (the card's window and frame), D-75, D-515, D-19 (browser test and phone layout).
- `tile-list.ts`, `rule-sentence.ts`, data of maps, lands and resources, `journey-tiles.ts` (stock bounds), helpers of `tests/browser/`.

## Working copies

- Worktree `.runs/executor-b/wt`, screenshots clone `.runs/executor-b/screenshots`, `.runs/executor-b/walk.test.mjs`, `.runs/executor-b/shots/` and the logs under `.runs/executor-b/`: removed after this report was written; the branch `wip/porzadek-b` stays.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1-1115 of 1459; the rest (styles of figures and later screen sections) not read.
- `foundations/part_map.md` (entry browser-view) and the invariants of `browser-view` were read after the commits; nothing in them changes the work.

## Searches not found or unclear

none
