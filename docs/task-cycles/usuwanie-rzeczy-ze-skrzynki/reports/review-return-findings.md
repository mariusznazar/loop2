# Findings of the review of the return step (reviewer's words), range 34abf078..4495dfb9

## Important

1. **The rewritten focus rule does not say what the code does.** `guidelines/styleguide-browser-view.md:1119`, the same claim in the header of `src/browser/view/chest-grid.tsx:22-24`.
   - What it says: after a piece is thrown out the focus goes to „kafel tego rodzaju stojący w miejscu tego, który je otworzył, a bez takiego na zakładkę „Skrzynka””.
   - What the code does: a tile's React key is `{item}-{place}`, where `place` is the index of the piece in the list of all pieces of the chest (`chest-grid.tsx`, `tilePlaces` and the `key` of the `li`). The grid shows the tiles grouped by kind (`chestTiles`), so that index is not the place a person sees. Where a piece of another kind came into the chest between two of the same kind, the tile of the opened place is dropped and the focus goes to the tab, although a tile of the kind stands in that very place of the grid.
   - Evidence: `reports/review-return-probe.mjs`, on jsdom over the built game. Pieces club, cap, club; the grid shows club, club, cap. The first club is opened and thrown out; the grid then shows club, cap, and the focus is on „Skrzynka 2 / 60”. By the rule it belongs on the first tile. With the clubs next to each other in the list, or the cap before both, the focus is on the first tile, as the rule says.
   - Why it matters: this sentence was written in this step to record the behaviour, and it binds after the merge. A chest that fills from trips mixes kinds as a matter of course, so the case is ordinary. A keyboard player gets one of two results for the same-looking grid, and the next agent reads a rule the code breaks. Graded by the paragraph on WAY-263 and WAY-364: content of an entry the change writes that does not agree with the code.
   - Within the task: row 5 of *Settlements to record* and the rule Focus does not fall to the page, which the task's Context names.
   - Two ways out, either enough: give the tile a key by its number among the pieces of its kind, with a case of a piece of another kind in between, so the code does what the rule says; or word the rule and the comment by what the code does. The first gives one result for the same-looking grid. The second changes text alone, but leaves the player's result dependent on an order the grid does not show.

