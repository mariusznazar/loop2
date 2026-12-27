FAIL 4495dfb913aa2e829d839adb289e7a19a65b2cdc

# Review of the return step — usuwanie-rzeczy-ze-skrzynki

Range `34abf078..4495dfb9`, one commit, four files. No behaviour of the product changes in it.

## Critical

none

## Important

1. **The rewritten focus rule does not say what the code does.** `guidelines/styleguide-browser-view.md:1119`, the same claim in the header of `src/browser/view/chest-grid.tsx:22-24`.
   - What it says: after a piece is thrown out the focus goes to „kafel tego rodzaju stojący w miejscu tego, który je otworzył, a bez takiego na zakładkę „Skrzynka””.
   - What the code does: a tile's React key is `{item}-{place}`, where `place` is the index of the piece in the list of all pieces of the chest (`chest-grid.tsx`, `tilePlaces` and the `key` of the `li`). The grid shows the tiles grouped by kind (`chestTiles`), so that index is not the place a person sees. Where a piece of another kind came into the chest between two of the same kind, the tile of the opened place is dropped and the focus goes to the tab, although a tile of the kind stands in that very place of the grid.
   - Evidence: `reports/review-return-probe.mjs`, on jsdom over the built game. Pieces club, cap, club; the grid shows club, club, cap. The first club is opened and thrown out; the grid then shows club, cap, and the focus is on „Skrzynka 2 / 60”. By the rule it belongs on the first tile. With the clubs next to each other in the list, or the cap before both, the focus is on the first tile, as the rule says.
   - Why it matters: this sentence was written in this step to record the behaviour, and it binds after the merge. A chest that fills from trips mixes kinds as a matter of course, so the case is ordinary. A keyboard player gets one of two results for the same-looking grid, and the next agent reads a rule the code breaks. Graded by the paragraph on WAY-263 and WAY-364: content of an entry the change writes that does not agree with the code.
   - Within the task: row 5 of *Settlements to record* and the rule Focus does not fall to the page, which the task's Context names.
   - Two ways out, either enough: give the tile a key by its number among the pieces of its kind, with a case of a piece of another kind in between, so the code does what the rule says; or word the rule and the comment by what the code does. The first gives one result for the same-looking grid. The second changes text alone, but leaves the player's result dependent on an order the grid does not show.

## Minor

none

## Checked and found in order

- Styleguide, the row of the field and „Wszystkie” with „Wyrzuć {n}” under them: agrees with `.chest-discard-counted` in `src/browser/headquarters.css:218-225`, two columns with the third control wrapping under them.
- Styleguide, the focus of the question: agrees with `PieceDiscard` in `src/browser/view/chest-discard.tsx`, and the view case of the question holds both directions.
- The list of accounts: `accounts-screen.tsx:229-230` does use the classes of `confirm-row.css` for the row and the sentence.
- D-983, D-984: each added line `decision:` quotes its sentence word for word, and the test under it holds the part it is placed for. The colour `warning` is named unchecked in D-984. The range alters no binding sentence of a decision and no invariant.
- „gives nothing in exchange”: the new assertion compares the whole state apart from the chest, so anything given to the team, the pieces or the characters breaks it. It replaces an identity check of the characters and covers more. Its comment gives the reason for comparing the whole state.
- The new rules follow the form of `product-guidelines/template.md` and the styleguide template: each has its reason, none repeats a decision.
- No reserved choice, no trust boundary, no code made for a test, no screenshot in the range. The author's report says no walk was made in this step; the range changes no behaviour, so none was due.
- The author's report says three tests got lines `decision:`. The diff adds three lines to two tests. A slip of the report alone, no finding.

## Declined to judge

none

## Checks

| Check | Result |
|---|---|
| `node .runs/review-return/probe.mjs` (kept as `reports/review-return-probe.mjs`) | exit 0; shows finding 1 |
| `node --test --test-concurrency=1 tests/view/chest-discard.test.mjs tests/sim/chest-discard.test.mjs`, on the `dist/` the author built | 17 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `npx prettier --check` on the three changed source and test files | exit 0 |
| `test_styleguide_length.py` through the shared queue | OK, 2 tests |

Not run: the full `npm test`, left to CI by the handoff; ESLint and the function and file size test, which the author's report gives as passed; a real browser, since the range changes no behaviour. The probe shows focus on jsdom, not in a real browser; the cause, the key of the tile, does not depend on the browser. No command ran longer than 15 minutes.

To run the probe again, copy it to a directory directly under `.runs/`, since its imports are relative, and run it with `node`.

## Reaches beyond the dispatch

- `src/browser/view/chest-grid.tsx`, `chest-discard.tsx`, `chest-lines.ts`, `src/browser/sim/chest-discard.ts`, parts of `src/browser/sim/pieces.ts`, `src/browser/headquarters.css`, `src/browser/confirm-row.css`: to compare the written rules with the code.
- D-985 and D-503 in `foundations/decisions.md`: the tests and the rules name them.
- `.the-way/product-guidelines/template.md` and `.the-way/product-guidelines/styleguide/template.md`: the form of the changed guidelines.

## Working copies

`.runs/review-return/`, which held the probe alone — removed. No worktree was made.

## Unread material

none

## Searches not found or unclear

none
