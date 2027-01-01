# Report — slice 32 (executor)

**Status:** done with concerns

Concerns: one place outside my *Change* still states the old rule (`.claude/skills/loop2-play/SKILL.md`, see below), and the step target of a character beyond the ring is not drawn.

## Commit and files

- `474e54551` fix: :bug: draw the character of a journey beyond the ring (on the slice's branch, not pushed)

| File | Added | Removed |
|---|---|---|
| `src/browser/view/tile-list.ts` | 23 | 6 |
| `src/browser/view/terrain-picture.ts` | 1 | 1 |
| `src/browser/view/terrain-drawing.tsx` | 1 | 1 |
| `tests/view/journey-terrain.test.mjs` | 39 | 0 |
| `foundations/decisions.md` | 13 | 0 |

`seenTiles` now adds the character's tile, hidden, when the character is neither on a revealed tile nor on the ring. The drawing's bounds already come from its tiles, so it widens by itself. The line under the drawing then reads the tile's label, such as „(20, 0)”, in place of nothing. The list of revealed tiles and the drawing of an ordinary map do not change.

## Foundation entry

D-1476, new, at the end of the section "Journeys", marked **the cycle's**. No entry stated what the drawing of a journey shows.

- English: the drawing of a journey holds the revealed tiles, one ring around them and the character's tile wherever it is; that tile stays unrevealed and the drawing holds both it and the camp.
- Polish: rysunek podróży pokazuje odkryte kafelki, jeden pierścień wokół nich i kafelek postaci, gdziekolwiek jest; ten kafelek zostaje nieodkryty, a rysunek mieści i jego, i obóz.

The rule was settled on question Q7 by the day's advisor in Mariusz's name and is not confirmed by him; the request should say so. Number D-1476 was the first free one in this worktree; `slice-31`'s uncommitted diff added no D-147x when I looked.

## Checks

| Command | Exit | Note |
|---|---|---|
| `node scripts/build.mjs` | 0 | |
| `node scripts/test-node-file.mjs tests/view/journey-terrain.test.mjs` (test written first) | non-zero | 11 pass, 1 fail: `expected "character", got undefined` in the new far-character test |
| same, after the code | 0 | 12 pass |
| `tests/view/`: `terrain-picture`, `map-window`, `run-screen-phone`, `run-screen`, `world-goods`, `journey-screen`, `furnace-terrain`, `fed-terrain`, `terrain-drawing-numbers`; `tests/sim/journey-size`, each by `scripts/test-node-file.mjs` | 0 fail in each | run before the decision entry and the `decision:` lines were written |
| `python -B .the-way/elements/common/foundation_check.py` (after `git add`) | 0 | 0 errors |
| `prettier --check` and `eslint` on the four changed code files | 0 | a first `npx prettier` call with a glob failed with "The command line is too long." and was repeated on named files |

`journey-terrain` was not run again after the second `decision:` comment line was added; that edit is a comment only, and the foundation check ran after it. Not run: `tests/quality`, `tests/browser`, the full gate.

## Screenshots

Both are in `docs/task-cycles/pierwsza-podroz/reports/screens/`:

- `drawing-far-phone.png` — 360 x 740, tab „Teren”, character at (20, 0), 8 tiles revealed by the camp beside the camp tile.
- `drawing-far-computer.png` — 1280 x 720, window of „Powiększ”, same state.

Not pushed to the screenshots repository: the handoff names the record's directory.

**Readability (the handoff asks to describe it, nothing added).** The tiles become hard to read at 20 tiles:

- computer, card „Rysunek mapy” beside the program: drawing 186 x 39 px, a tile about 8 px wide; icons cannot be told apart;
- phone, tab „Teren”: drawing 318 x 66 px, a tile about 14 px wide (44 px with the character at the camp); icons cannot be told apart;
- computer, „Powiększ”: a tile about 27 px wide; tiles, campfire and character are clear, icons are tiny.

In all three the camp and the yellow outline of the character stay visible. The hidden tile under the character is nearly invisible against the card, so the outline carries it.

## Walk

Checked on Windows, headless Chromium of `playwright-core`, local game (`scripts/local-start.mjs`) at `https://127.0.0.1:<port>`, on a saved journey stopped at minute 200 with the character put at (20, 0).

| Case | By what | Verdict |
|---|---|---|
| Phone, „Teren”: the character's outline is drawn at distance 20 | DOM reading | pass |
| Computer card and „Powiększ”: the same | DOM reading | pass |
| The tile under the character is not revealed | DOM reading (class `tile`, no `revealed`) | pass |
| Camp and character both lie inside the drawing's box | DOM reading of the rectangles | pass |
| The line under the drawing names the tile „(20, 0)” | DOM reading | pass |
| No sideways scroll of the page | `phone-measure.js` | pass |
| No text over its frame | `phone-measure.js` | computer pass; phone fails on the table headers, see below, not from this change |
| Side observation | | the headers of the table of revealed tiles overlap on the phone |

What I did not check: the character moving out of and back into the ring while time runs (only a stopped state), hover and tap on the far tile in a real browser, Firefox and Edge, a distance in a direction other than east and west (the tests cover east and west). The walk of the other requirements of the task is Slice 25's, as the plan gives.

## Errors outside the task's scope

- Phone, 360 px, tab „Teren” of a journey: the headers of the table of revealed tiles run over their cells („patyk”, „jagoda”, „mech”, „włókno”, „grzyb”; for example „patyk” spans 105.8..145.9 in a frame 101.8..141.3). The reading is identical with the character at the camp. I did not run it on the slice's base; my diff does not touch the table. Seen in `drawing-far-phone.png`.

## Concern for the orchestrator

- The target of the current step (the dashed outline) is drawn only where its tile is drawn. A character beyond the ring walks between tiles that are not drawn, so the target does not show. The slice's *Goal* asks for the character only; I added nothing. Drawing it too would be a few lines in `seenTiles` and one sentence of D-1476.

## Choices

- The character's tile is added in `seenTiles`, not in `journeyPicture`. Rejected: adding it in the picture alone, which leaves the line under the drawing empty for a tile the player sees. Cost if wrong: small, one function.
- A new decision rather than a sentence in D-19 (interaction) or D-41 (meaning of roles). Cost if wrong: one entry to move.
- The added tile is made anew at each call, without a cache: one tile to redraw per game minute. Rejected: a cache by place. Cost if wrong: none seen.

## Other places that state what changed

Searched with `rg -U` over `git ls-files`, without `.the-way`: `one\s+ring`, `ring\s+of\s+(the\s+)?(hidden|unrevealed)`, `jeden\s+pierścień`, `pierścień\s+(nieodkryt|sąsiad)`, `a\s+journey\s+knows`, `knows\s+of`.

- Changed: the comments of `SeenTile` and `seenTiles` (`tile-list.ts`), of `journeyPicture` (`terrain-picture.ts`), the header of `terrain-drawing.tsx`.
- Named, outside my *Change*: `.claude/skills/loop2-play/SKILL.md`, line 139: „the drawing shows only the revealed tiles with one ring around them”. It holds today but for the character's tile; a suggested ending is „with one ring around them, and the character's tile wherever it is”.
- Left as they are: the name of the test "the drawing of a journey holds the revealed tiles and one ring of hidden neighbours" (true for its case, the character on the camp); the frozen task document.

Code taken over: none.

## Reaches beyond the dispatch

- The passage of `task.md` lines 48-54 (To do 5), which the section names by number, to word the decision.
- D-19, D-1420, D-1160 to D-1169, D-1470 to D-1475 and a search of the log for entries about the drawing of a journey: to find whether an entry states it and which numbers are taken.
- `tests/browser/local-game.mjs`, `journey.test.mjs`, `tests/sim/journey-fixture.mjs` and the journey reader in `src/browser/sim/saved-game.ts`: to make the state for the screenshots.

## Working copies

`.runs/slice-32/.runs/executor-32/` held the screenshot scripts, a probe of the loader, the output of the foundation check and throwaway images; removed. The directory `.runs/local-start/` of the slice's worktree is the local game's own. The two delivered screenshots stay in `reports/screens/`.

## Unread material

`guidelines/styleguide-browser-view.md`: read lines 1-799, the rest only by search for the drawing and the terrain. `.claude/skills/loop2-play/SKILL.md`: a preview and the passages on starting the game, screenshots and line 139. `.claude/skills/the-way-record-decision`'s pinned files: read in part (the decision template and the shared rules by their passages on the fields I wrote).

## Searches not found or unclear

- The handoff names "D-1489: no entry in the log" as a range of my section; numbers D-1470 to D-1475 of the same range were already taken, which the handoff does not say.
- The first hand-made saved states were refused by the loader as `shape`: a going journey needs a current action, and `farthest` must be no less than the character's distance. Both were faults of my input.
