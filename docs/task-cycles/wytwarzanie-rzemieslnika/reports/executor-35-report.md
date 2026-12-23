# Executor report — slice 35: the chronicle, the chest and Postać show the flint and its tree

**Status:** done

**Commit:** `552d99e5` on branch `task/wytwarzanie-rzemieslnika` (slice base `5f1aa82b`), one commit, only the three test files, added by path.

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/view/chronicle-entries.test.mjs` | 53 | 0 |
| `tests/view/chest-pieces.test.mjs` | 34 | 0 |
| `tests/view/character-skills.test.mjs` | 48 | 0 |

No file under `src/` changed. `src/browser/view/chronicle-entries.ts` was not touched: the chronicle already gives „Krzesiwo pękło” from the simulation's `pieceBroke` event and the item's gender, so no product change was needed.

## What each Goal sentence is confirmed by

1. **Chronicle: one entry „Krzesiwo pękło”, no name of a character, at the minute the last-use „Skrzesaj” ends, neuter form from the item's data.** New test `the lighting that takes the last use of a flint gives one entry „Krzesiwo pękło” with no actor, at the game minute in which the lighting ends` in `tests/view/chronicle-entries.test.mjs`. It steps a real map run of Las from minute 40 to 41 with a campfire on the tile, two sticks and one flint at 17 of 18 uses, and asserts exactly one entry `{ kind: "action", minute: 41, text: "Krzesiwo pękło", role: "text" }`.
2. **Chest: each flint is a tile of its own, „Krzesiwo — {n}/{limit} użyć” in name and details, „, {m} min szybciej” only where it shortens.** New test `each flint of the chest stands on a tile of its own named with its uses left, and the minutes of shortening come only where its piece shortens` in `tests/view/chest-pieces.test.mjs`: two flints, one with shortening 0 (`Krzesiwo — 12/18 użyć`), one with shortening 1 (`Krzesiwo — 3/20 użyć, 1 min szybciej`), counter `2 / 60`, details of the second tile checked after a press.
3. **Backpack of the map run shows counts alone.** Not confirmed by a flint-specific test. Covered by existing `tests/view/item-badges.test.mjs`, `two clubs of the backpack are one badge „2 × tłuk”` and `a backpack of two kinds gives one badge for each…`, which is the same count-by-kind rule for pieces kept piece by piece. I did not add a flint case there because that file is outside the slice's *Change* list.
4. **Postać: „Wprawne krzesanie”, „Oszczędne krzesanie”, „Ostrzenie”, „Łatanie”, „Sucha hubka”.** New test `the tree of lighting a fire reads „Wprawne krzesanie” with „do ”, „Oszczędne krzesanie” as its chance, and „Ostrzenie”, „Łatanie” and „Sucha hubka” with their prices alone` in `tests/view/character-skills.test.mjs`. Expected lines written out by hand:
   - `Wprawne krzesanie 0/3 — Krótsze krzesanie ognia · teraz 0 min skrócenia → po kupnie do 1 min skrócenia · cena 1`, then ranks 1 and 2 with `do`, and `3/3 … teraz do 3 min skrócenia`.
   - `Oszczędne krzesanie 0/2 — Krzesiwo zużywa się wolniej · teraz 0 % szansy → po kupnie 25 % szansy · cena 1`, rank 1 `teraz 25 % szansy → po kupnie 50 % szansy · cena 1`, rank 2 `teraz 50 % szansy`.
   - `Ostrzenie 0/1 — Kamień cofa 10 użyć zużycia toporka. · cena 3`, `Łatanie 0/1 — Włókno cofa 120 minut zużycia noszonego ubrania. · cena 3`, `Sucha hubka 0/1 — Rozpala ognisko krzesiwem bez zużywania patyków · cena 3`; no before-and-after value on any of the three.

### Reading choices (to check in review)

- **The Goal's shorthand is not the literal line.** The Goal writes „0 min skrócenia → do 1 min skrócenia” and „0 → 25 % szansy”. The screen, as D-199 writes it, is `teraz {v} → po kupnie {v}`, so the test asserts the full line that contains the Goal's before-and-after pair. The literal substring „0 min skrócenia → do 1 min skrócenia” does not occur, since „po kupnie” stands between. The chance value reads „teraz 0 % szansy → po kupnie 25 % szansy”, not „0 → 25 % szansy”. Cost if the Goal meant the literal: a product change to the preview text, which D-199 does not give; I kept the D-199 form and did not change the product.
- „Postać of a craftsman”: the branch words are data-level, so the tests use a generic character with the tree's practice at 999; the craftsman's own tree is not reached through the screen.

## Checks

| Check | Command | Result |
|---|---|---|
| Chronicle entries | `npm test -- tests/view/chronicle-entries.test.mjs` | exit 0, 17 of 17 pass |
| Chest pieces | `npm test -- tests/view/chest-pieces.test.mjs` | exit 0, 5 of 5 pass |
| Postać branches | `npm test -- tests/view/character-skills.test.mjs` | exit 0, 19 of 19 pass (second run, after one comment fix; first run also 19 of 19 pass) |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | exit 0, `0 errors` |
| Formatting | `npx prettier --check` on the three files | exit 0 |
| Lint | `npx eslint` on the three files | exit 0 |

Not run: the full `npm test` (the binding words forbid it), `content-identifiers.test.mjs` and `rules.test.mjs` (no TypeScript under `src/browser/` changed, so not required). The browser was not opened.

### Red first, and why

- **Chronicle, first run: red, for a fixture reason.** My first flint fixture had the flint in the backpack but no campfire on the tile and no sticks, so `flintCampfire` took no use and no `pieceBroke` event came (`actual: []`). That is an error in my fixture, not in the product. I fixed the fixture (campfire at the character's tile, two sticks, as `landing.ts` requires for `flintCampfire`) and the test then went green with the expected entry. The entry assertion is the one that catches the behaviour.
- **Chest and Postać: green on the first run.** The product already gives these texts (the slice's own statement), so no red was seen for them. They are not invariant tests, so the "seen failing once" rule does not apply.

### Own-work check

- Requirement: the break of the flint gives one entry, no actor, neuter form, at the minute the lighting ends.
- Check: the chronicle test asserts the exact entry, its minute 41 and its text `Krzesiwo pękło`.
- Mutations I reasoned through (not run): a masculine form (`Krzesiwo pękł`) fails the text assertion; an entry at the start minute 35 fails the minute; a second entry fails the single-element array; an actor's name would change the text. The chest test would fail if the suffix appeared on a flint with shortening 0 (first tile name) or if the uses were dropped (name and details both asserted).

## Decisions cited in test comments

All quoted sentences were copied and checked against the text of `foundations/decisions.md`:
- D-340 at the entry „The break of a flint (D-561) gives one entry of its own…” (the flint break sentence).
- D-467 at „A flint, which lies in the backpack, gives „Krzesiwo — {n}/{limit} użyć”…”.
- D-199 at „The preview of „Szybki posiłek” and of „Wprawne krzesanie” writes „do ”…” and at the numerical-branch sentence.
- D-562 at „Each rank of a branch of „Krzesanie ognia” gives: … (D-561), prices 1, 1; … price 3.” The quote was first copied without „(D-561)” and corrected to the file's text before the final run.
- D-475 quoted in the chest test, as the existing tests quote it.

No decision line was changed or added to the foundation. The foundation check ran with `--skip-test-citations`, as the slice's *Checks* name, so the quotes were checked by hand, not by that check.

## Other places that state what changed

`none` — the change is in test files only and alters no statement in the repository.

## Walkthrough and screen check

The slice changes no behaviour a user sees; it adds tests of what the product already shows. So `walkthrough.md` and `ui_check.md` were not needed for this change.

## Reaches beyond the dispatch

- `guidelines/testing.md` (both ranges), `guidelines/coding.md`, `src/browser/AGENTS.md`, `guidelines/styleguide-browser-view.md` (its top rule about design tokens; the Siedziba, Postać and map-run sections were not read whole).
- The user's rules files `scripts.md` and `git.md`, read because a hook demanded them before a script and a commit.
- `foundations/decisions.md`: read by grep and short ranges, not whole; the D-340, D-199, D-467, D-562 sentences quoted above were read at their lines. D-503 and the foundation entries of rows 16, 17 and 24 were not read whole.
- `src/browser/sim/landing.ts`, `run.ts`, `tools.ts`, `data/skills.ts`, `data/items.ts`: read in parts to understand what the flint fixture needs and what the branch data are. No product code was changed.

## Unread material

- `guidelines/coding-browser-module.md`: not read; no product code changed.
- `guidelines/styleguide-browser-view.md:1562-1630` and `:1715-1758`: not read; no screen changed.
- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`: not read; not needed (see above).
- `foundations/decisions.md` D-503 (lines 12023-12052), D-340 (13190-13278) and D-199 (8320-8388) as whole entries: read only at the lines that carry the quoted sentences.
- Foundation entries rows 16, 17, 24 as whole entries: not read whole.

## Searches not found or unclear

- A flint-specific backpack count test on the map run's screen: not found; the club test above is the nearest and is cited as such.
- The literal Goal strings „0 min skrócenia → do 1 min skrócenia” and „0 → 25 % szansy”: not found as literal product text; see reading choices.

## Working copies

- `.runs/executor-35/` held the run logs (`chronicle-run1.log`, `chronicle-entries-run.log`, `chest-pieces-run.log`, `character-skills-run.log`, `character-skills-run2.log`, `summary.txt`, `foundation-check.log`) and one debug script, which I deleted. The directory is removed at the end of this report; its logs are not kept, since the results are recorded above.
- No worktree or clone was made.
