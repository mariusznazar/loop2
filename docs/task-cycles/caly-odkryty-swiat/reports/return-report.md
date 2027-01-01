# Report of the return step: caly-odkryty-swiat

**Status:** done

Commit `70e42b454`, "docs(foundation): name what the tests of a journey's drawings hold and what stays unchecked"; not pushed.

## Corrected

| Place | What no longer matched | Now |
|---|---|---|
| D-19, *Verification* | It said that what the player does on the drawing other than a click is unchecked; a test now holds the pan. | The pan is unchecked only as a real browser delivers it. |
| D-1100, *Verification* | Nothing named the part "always fits all of it", which jsdom, with no layout, cannot hold. | Named as unchecked. |
| `tests/view/journey-map.test.mjs` | The test of the window quoted only the first part of the sentence, though it holds the upper size of a tile too; the test of the pan had no line for the sentences of D-19 and D-1100 that it holds. | The quotation is whole; two lines `decision:` added. No assertion changed. |
| `src/browser/run-screen.css`, comment over `.world-goods` | On a phone "the drawing takes the width of its card", which is not so on a journey. | Says it of a map, and names the frame of a journey. |

No binding sentence changed, so no entry takes a mark.

## Compared and right

D-19, D-41, D-42, D-70, D-125, D-396, D-512, D-1100, D-1420, D-1476, D-1595; the invariants `terrain-drawing-numbers` and `design-token-contrast`; the files of the part `browser-view` in the part map, which hold the new source files by their patterns (the styles of a journey are in a file that existed). Of D-70 and D-125 only the first sentences were read again.

D-41 gives `tile-hidden` the meaning of a place not yet known, while the outline of the arrow uses it as a dark line. The task says D-41 stays unchanged, so it was not touched; finding 1 of the review carries it.

## Settlements and projected entry

| What | Went to |
|---|---|
| projected entry | D-1476, first paragraph |
| row 1 | D-1476, second paragraph |
| row 2 | D-1595, with sentences in D-19, D-396 and D-1100 |
| row 3 | D-1100, last paragraph |

None was missed. No environment fact: the change rests on no source outside the product beyond those the foundation holds. No glossary term: the surroundings and the whole discovered world are said in full in D-1476. No further choice that binds after the merge: how the frame joins parts of a world, its height and its keeping of a sideways overscroll stay choices in `author-report.md`.

**Parts and their checks:**

| Part | Held by |
|---|---|
| D-1476: small drawing with the arrow and the distance, „Powiększ” with the whole world and its lands | journey-map, "on a computer the card shows the surroundings …" |
| D-1476: the phone shows the whole in the tab „Teren” | journey-map, "on a phone the card holds the whole world …" |
| D-1476: all tiles up to 3 steps, the character in the middle | journey-map, "the small drawing holds the 37 tiles …" |
| D-1476: the arrow only farther than 3 steps | journey-map, "the arrow points from the character …" |
| D-1476: what the whole world holds (reworded subject) | journey-terrain, the test that quotes it |
| D-1595: pan to each side, „Pokaż postać” | journey-map, "a pan keeps the same tiles …" |
| D-1595: the move of a real finger | unchecked, named in D-1595 |
| D-19: the player pans the world of a journey | the same test of the pan; as a real browser delivers it, unchecked and named |
| D-396: the third exception, the page keeping its width | screen-layout, the tests of each screen in the phone layout |
| D-1100: the world of a journey in a frame on a phone | the same test of the pan |
| D-1100: the window shows the whole world, a tile has an upper size | journey-map, "on a computer the card shows …" |
| D-1100: the window always fits all of it | unchecked, named in D-1100; measured in the browser at 42 tiles in the author's walk |

The change took no test from an invariant.

## Checks

Each exited 0: `npx prettier --check` on the two files of code; `npm run build`; the foundation check (0 errors); `node --test` of journey-map, map-window and world-goods-look (32 passed). **Not run:** the browser tests, since only comments and texts changed; the whole suite, which is CI's.

**Other places that state what changed:** searched in both languages, over the files git lists but the pinned the-way: "Rysunek mapy", "drawing of the (game) map", "large map", "dużej mapy", "scrolls to the side", "przewija … w bok", "revealed tiles, one", "legend", "pan". Changed: the comment of `run-screen.css` above. The styleguide and `loop2-play` match the code. General comments, such as "the drawing of the map" in `world-area.tsx`, still hold for a journey.

**Reaches beyond the dispatch:** `.the-way/elements/decisions/template.md`, section "Verification", for the form of the unchecked part and of the lines `decision:`.

**Working copies:** `.runs/author/` in this worktree (scripts of the edits): removed.

**Unread material:** none

**Searches not found or unclear:** none
