# Report — Foundation entries of „mechanizm-zamowien”

**Status:** done with concerns

## Commit

`29afff4a` — docs: write the foundation entries of the orders mechanism. Base `bf4a94ca`.

`d16cf44a` — the comment of the judging says that the map's list cuts its take list too. It is a file outside the entry files, changed because the orchestrator sent the agent back to it.

| File | + | - |
|---|---|---|
| `foundations/decisions.md` | 71 | 47 |
| `foundations/glossary.md` | 6 | 0 |
| `foundations/invariants.md` | 2 | 2 |
| `tests/sim/completion.test.mjs` | 4 | 4 |
| `tests/sim/data.test.mjs` | 6 | 6 |
| `tests/sim/held-items.test.mjs` | 6 | 6 |
| `tests/sim/judging.test.mjs` | 3 | 3 |
| `tests/sim/pieces-transfer.test.mjs` | 1 | 1 |
| `tests/sim/trip.test.mjs` | 1 | 1 |
| `tests/view/map-lines.test.mjs` | 1 | 1 |
| `tests/view/map-page.test.mjs` | 2 | 2 |
| `tests/view/program-panel.test.mjs` | 1 | 1 |
| `tests/view/rule-editor.test.mjs` | 1 | 1 |
| `tests/view/send-card.test.mjs` | 4 | 4 |
| `tests/view/trip.test.mjs` | 2 | 2 |
| `src/browser/sim/judging.ts` (outside the entry files, `d16cf44a`) | 2 | 1 |

In the tests only the quotations of the lines `decision:` moved (32 lines).

## Entries

No entry is marked `the cycle's`. No new decision: nothing was split, so D-730 to D-749 are untouched. Word counts after the change: D-329 598, D-327 538, all under 600.

| Foundation entries, row | Entry | Mark | Meaning (en) | Znaczenie (pl) |
|---|---|---|---|---|
| 1 | D-131 | row 7 | Every edit, discard or switch that ends the streak ends the count of pieces made on the map; cold and hunger do not. | Każda zmiana, odrzucenie zmian i przełączenie, które zerują passę, zerują też licznik sztuk zrobionych na mapie; zimno i głód go nie ruszają. |
| 2 | D-133 | row 3 | The header shows the made pieces in one bar after the others. | Nagłówek pokazuje zrobione sztuki jednym paskiem po pozostałych. |
| 3 | D-136 | projected | Work a condition asks for counts only where done on that map in that run, and made pieces count while the character has them. | Praca, o którą prosi warunek, liczy się tylko zrobiona na tej mapie w tym przejściu, a sztuki liczą się, póki postać je ma. |
| 4 | D-179 | row 1 | What the map's list keeps out does not go into the backpack. | Rzecz z listy mapy nie trafia do plecaka. |
| 5 | D-187 | rows 1, 12 | A map can list items that do not go in; they take no place, and the gear is not affected. | Mapa może wymienić rzeczy, których się nie wnosi; nie zajmują miejsca, a rzeczy założone wchodzą. |
| 6 | D-188 | row 5 | The clipped plan is counted without listed items, and the list is shown on the page, in the card and beside „Restart”. | Przycięty plan liczy się bez rzeczy z listy, a listę widać na stronie, w karcie i przy „Restart”. |
| 7 | D-302 | row 6 | On a map asking for made pieces the rule panel names the count too. | Na mapie z zamówieniem uwaga przy regule wymienia też licznik. |
| 8 | D-327 | rows 1, 3, 4 | The page of a map shows a bar for each item to make, the list of items that do not go in, and the warning of a character that cannot make the thing. | Strona mapy pokazuje pasek każdej rzeczy do zrobienia, listę rzeczy, których się nie wnosi, i ostrzeżenie o postaci, która rzeczy nie zrobi. |
| 9 | D-329 | rows 4, 5 | The card holds the warnings of D-188 and D-327. | Karta wysyłania niesie ostrzeżenia z D-188 i D-327. |
| 10 | D-439 | row 1 | A judging's take list is cut by the map's list too. | Ocena też pomija rzeczy z listy mapy. |
| 11 | D-448 | row 8 | Work done on the map is a new rule of a solving condition, as combat is. | Praca wykonana na mapie jest nową regułą warunku, tak jak walka. |
| 12 | D-469 | row 9 | A run keeps, beside the count of a counted item, how many of them were made there. | Przejście pamięta, ile sztuk rzeczy liczonej liczbą zrobiono na mapie. |
| 13 | D-474 | row 2 | „Wyrzuć” takes a piece that does not count first. | „Wyrzuć” bierze najpierw sztukę, która się nie liczy. |
| 14 | D-484 | rows 2, 9 | The same for „Wyrzuć”, and every action takes uncounted pieces of a counted item first. | To samo dla „Wyrzuć”, a każda czynność bierze z rzeczy liczonej liczbą najpierw niepoliczone. |
| 15 | invariant `trip-transfer` | row 1 | The take list passes over the items the map keeps out. | Lista „Zabierz” pomija rzeczy z listy mapy. |
| 16 | invariant `trip-plan-progress` | row 7 | A change of the trip plan alone leaves the count of made pieces too. | Zmiana samego planu wyprawy zostawia też licznik sztuk. |
| 17 | glossary `order map` | row 11 | An order map is a game map whose solving condition asks for pieces of an item made on it in the map run. | Zamówienie to mapa, której warunek prosi o sztuki przedmiotu zrobione na niej w tym przejściu. |
| 18 | none | — | Not needed. | Niepotrzebny. |

The request names both changed invariants and what each sentence now says.

## Concerns

1. **The glossary heading is `order map`, not `order`** (the spec and the plan write „order”). „Order” already means „sequence” throughout the decision log, and the glossary rule forbids one word in two such meanings. `order map` stood in no foundation file. Later slices should use it in comments, the styleguide and test names where „order” alone could be read as sequence.
2. **D-327 against spec decision 12.** The entry keeps the task's wording: the sentence „w tej samej minucie, …” stands „once under them”. On a map that asks both for pieces in the backpack and for made pieces, the spec says the sentence is not written twice (it stays in the backpack row, above the new bars). Read to the letter the entry asks for it under the new bars. No map of the game does both. Recommendation: keep slice 10 as planned and let the return step add „where no row of pieces in the backpack carries it” to D-327 if the review holds it a contradiction.
3. **Verification runs ahead of the tests.** The `tests:` clauses of D-131, D-133, D-136, D-179, D-187, D-188, D-302, D-327, D-329, D-439, D-469, D-474 and D-484 name what slices 1 to 13 will test. No temporary pairs of examples were added: each decision already has tests holding it, and the foundation check asked for none. The return step checks each clause against the tests written.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| `Relations` gained links to D-136 (D-133, D-302, D-469, D-474, D-484) and D-484 to D-474 | leave the links out | nil |
| `Rejected` of each decision that got a sentence from a row gained that row's not-chosen ways, so the ways of „what a map keeps out” repeat in D-179, D-187, D-327 and D-439 | one copy in D-187 — the decisions' template gives each sentence its row's ways | low: longer prose |
| D-188 also keeps the Q20 way „two sentences” | the ways of Q11 alone, which row 5 names; Q11 itself says Q20 changes the words | nil |
| D-448 `Rejected` says „unknown” for the new clause | derive a way — its row keeps none | nil |
| Added parts of D-188 (clipped plan counted without listed items) and D-327 (sentence once) are not marked `the cycle's` | mark them — their wording is the task's accepted *Decisions in play* | low |

## Checks

| Check | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` before the quotations moved | exit 1: 32 stale quotations and the error below |
| the same, after the commit | exit 1: one error, `craftsman-first-maps` reads `test` and no test cites it |
| `npx prettier --check src/browser/sim/judging.ts` | exit 0 |
| the foundation check after `d16cf44a` | exit 1: the same single error |
| D-136 compared word for word with the definition | differs only in the two pieces left to tasks 9 and 12 and in the `TODO` of *Verification* |

- The one remaining error is not from this change: `git grep "invariant: craftsman-first-maps" bf4a94ca`, outside `.md` files, finds nothing (exit 1).
- Not run: `npm test` (handoff) and the test files whose comments changed (only comments moved).
- `npx prettier --check` reported `foundations/decisions.md` and `invariants.md`, and also two foundation files this change did not touch; nothing was reformatted.

## Other places that state what changed

Searched tracked files outside `foundations/` and `tests/` for „zeruje passę”, „entry cap”, „wejdzie przycięty”, „Odbiera”, „came first”, „solving condition”. All are outside this step's *Change*; only `judging.ts` was changed, as below.

- Slice 13: `src/browser/view/rule-editing.tsx:47-48`, `guidelines/styleguide-browser-view.md:1534`.
- Slice 10: `guidelines/styleguide-browser-view.md:1663` („Odbiera”), `src/browser/view/map-page.tsx:173` (comment of „Odbiera”), `src/browser/view/map-lines.ts:155`, `:279`.
- Slice 11: `src/browser/view/trip-lines.ts:15`, and the styleguide's point on the warning beside „Restart”.
- Slice 2: `src/browser/sim/trip.ts:49` (comment on what cuts the take list).
- **Changed outside *Change*, as the orchestrator sent:** `src/browser/sim/judging.ts:48`, the comment of `judgeOnSeeds` now says the take list is cut without the items the map's list keeps out (D-187). Slice 2 makes the code do it.
- Slice 4: `src/browser/sim/types.ts:605` (comment on what cuts the take), left to that slice as the orchestrator directs.
- Slice 9: `src/browser/sim/solving.ts:27` (the order of the requirements).

## Reading, reaches, working copies

- **Reaches beyond the handoff:** `plan.md` whole (the handoff says *Verification* names the new tests of its slices); `definicja_projektu_3_loop2.md`, the lines of D-136 (the projected entry), found through `~/.the-way/locations.json`.
- **Unread material:** none. The decision index was not built; the handoff names the entries, and each changed one was read whole.
- **Working copies:** scripts and their outputs in `.runs/foundation/`, removed. No worktree or clone was made.
- **Searches not found or unclear:** none.
