# Report: executor of slice 24 — Wiedza and the end window tell of the furnace

- **Status:** done
- **Commit:** 82aa13fc (base 79a679fc), the author of the repository

## Files (added / removed)

- `src/browser/view/knowledge-facts.ts` +43 / -19
- `src/browser/view/knowledge-card-facts.ts` +6 / -0
- `src/browser/view/knowledge-card.tsx` +2 / -1
- `src/browser/view/end-window-lines.ts` +1 / -0
- `src/browser/view/tile-table.tsx` +4 / -4 (three comments)
- `tests/view/furnace-knowledge.test.mjs` +74 / -0 (new)
- `src/browser/view/knowledge-lines.ts` is in *Change* and needed no change: it already gives the furnace its card.

## Checks

Memory before the tests: 16.9 GB free.

- Written first, `npm test -- tests/view/furnace-knowledge.test.mjs`: 3 of 3 failed on their assertions (card with no facts; sword origin without the furnace; "Idź — piec" as its own piece of 75 % beside "W drodze" 25 %).
- After the code, exit 0 each, `npm test -- tests/view/<file>`: `furnace-knowledge` (3), `knowledge-facts` (8), `knowledge-lines` (10), `knowledge-card` (7), `knowledge-card-facts` (14), `end-window-lines` (12), `extraction-chronicle` (2, reads `itemOrigins`), `item-details` (13, shows `itemFacts`).
- After a last reflow of the header comment of `knowledge-facts.ts`: `furnace-knowledge` and `knowledge-facts` again, exit 0.
- `python -B .the-way/elements/common/foundation_check.py` (the test carries a `decision:` line): exit 0, 0 errors; run with the new test already added to the index.
- `npx eslint` on the changed files: exit 0. `npx prettier --check src/browser/view tests/view/furnace-knowledge.test.mjs`: exit 0.
- Not run: the full gate, by the handoff.
- Screenshot of `ui_check.md`: unchecked, since no map holds a furnace before slice 27 and the running product cannot show the card, the origin line or the walk. No kitchen-sink or shared control state changed.

## Own-work check

The requirement most likely to be missed: "the card of the sword says that it is made at a burning furnace". The sword's card takes its lines from `itemFacts`, which takes `itemOrigins`; the new test holds the line `Skąd: Wytwórz (6 rud, 1 sznur) przy płonącym piecu`, and a rope's line stays without it. The same line also shows in the details of a sword in the chest (`item-details.tsx` reads `itemFacts`).

## Walk

The change alters what a user sees (Wiedza card of the furnace, origin of a thing of the furnace, end window). No walk was made: the section leaves it to slice 27, for requirements To do, items 3 and 4, since no map holds a furnace yet.

## Choices

- Card of the furnace: one line of base values, "pali się 60 min · grzeje 0,5 °C na minutę na swoim kafelku · zapalenie zużywa 2 patyki", in the words of the campfire's, with no "Skąd" (D-487: the furnace is made of nothing). Rejected: also naming the 5 minutes of lighting and the use of the flint (they are not in `FURNACE`, and the campfire's card names neither) and the embers' minutes (`FURNACE.emberMinutes`; the section names lighting, minutes and warmth). Cost if wrong: one more part in the line.
- "Made at a burning furnace": the words " przy płonącym piecu" after the recipe in "Skąd", for every recipe with `workplace: "furnace"`, not for the sword alone. Rejected: a separate fact or a part of the base values. Cost if wrong: the wording of one line.
- The three lines of the campfire's and the furnace's burning are one helper, `fireParts`, used by both (code taken over, merged).
- `tile-table.tsx`: the section speaks of two comments; three comments there named the campfire and burning items without the furnace, and all three were changed.

## Other places that state what changed

Searched, over the files git lists without `.the-way`, svg and png, with `\s+` between words: "W drodze", "for the campfire", "item and for the campfire", "and of the campfire", "campfire and the burning"; also `walkToCampfire` in `src`, `foundations`, `guidelines`, `.claude`, and `itemOrigins` / `itemFacts(` in `src`, `tests`.

Changed (in *Change*): the header of `knowledge-facts.ts`, the comments of `tile-table.tsx`, `ON_THE_WAY` of `end-window-lines.ts`.

Named only, outside *Change*:

- `foundations/decisions.md:13279` (D-368): "„Idź”, „Idź — ognisko” and „Wędruj” join as „W drodze”" — since this slice „Idź — piec” joins too.
- `foundations/decisions.md:5151` (D-416): the card's facts are told "for an item and for the campfire where it comes from (D-487), „Skąd”, and its base values", with nothing of the furnace's card, and the campfire alone is named among the items. D-487 does say that the game computes the furnace's lighting, minutes and warmth from the data.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/slice.md`, `ui_check.md`, `walkthrough.md`: the method names them.
- `foundations/decisions.md`, D-994 whole (from line 7670): what a lighting uses up and where a thing of the furnace is made.
- `src/browser/sim/data/furnace.ts`, `campfire.ts`, rows of `items.ts` and `actions.ts`, `tile-list.ts`, and the neighbouring view tests: to write the facts and the expected values.

## Working copies

`.runs/executor-24/` (one edit script), removed. Test logs and the output of one search went to the session's scratch directory, against the handoff's paragraph on working copies; they were removed before this return.

## Unread material

none

## Searches not found or unclear

none
