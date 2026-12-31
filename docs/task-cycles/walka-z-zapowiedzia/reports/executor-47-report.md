# executor-47 — Slice 47: tests of the catalogue lines and Wiedza cards show the new animals

**Status:** done

## Changes

Commit `50bac11e0` (base `ee013a6ce`), tests only, no product code:

| File | Added | Removed |
| --- | --- | --- |
| `tests/view/catalog-lines.test.mjs` | 8 | 7 |
| `tests/view/knowledge-card-facts.test.mjs` | 7 | 3 |
| `tests/view/knowledge-card.test.mjs` | 2 | 2 |

- Record of the lair: „24 z 70” / „0 z 70” → „24 ze 66” / „0 ze 66” (bear health 66, D-1240; „ze” before „sześćdziesiąt” by the styleguide rule of the screen Mapy); the comment above the case follows.
- Las — głębiej shows the fox icon; added: Las — jar shows the wolf icon (D-388).
- Wolf „Skąd”: the facts case now passes four solved maps and expects „Las — wataha, Zbocze, Las — jar, Las — wataha II”; the card case passes three and expects „Las — wataha, Zbocze”. With the old two solved maps the wolf has no open map, so the cases would no longer test „Skąd”.
- Fox „Skąd”: „Las — jar” → „Las — głębiej, Las — głębiej II”.
- Cause of every changed expectation is in the data and requirement (D-388, D-1240, Slice 9 and Slice 39), not a weakened assertion.

## Checks

| Command | Exit | Result |
| --- | --- | --- |
| `python .runs/heavy/heavy.py -- npm run build` | 0 | built |
| `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/view/catalog-lines.test.mjs tests/view/knowledge-card.test.mjs tests/view/knowledge-card-facts.test.mjs`, before the change | 1 | 42 tests, 7 fail (seen failing first): 4 in catalog-lines (bear record three times, wolf icon on Las — głębiej once), 2 in knowledge-card-facts (wolf and fox „Skąd”), 1 in knowledge-card (wolf card) |
| the same, after the change | 0 | 42 pass |
| `npx prettier --check` and `npx eslint` on the three files | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 7 errors, all quotes in files this slice does not change: `tests/sim/saved-game-spells.test.mjs:932` (D-140), `tests/view/chronicle-game.test.mjs:287`, `tests/view/gear-words.test.mjs:97`, `tests/view/tabs-area.test.mjs:562` and `:617` (D-147), `tests/view/program-editor.test.mjs:1271` (D-290), `tests/view/spell-trees.test.mjs:125` (D-379). Not run separately on the base; neither those files nor the foundation changed here. I did not check which later slice owns each. |

**Own-work check.** Requirement most at risk: the new jar assertion and the „Skąd” cases really detect a wrong animal on Las — jar (row 6). I appended to the built `dist/browser/sim/data/maps.js` an assignment giving `forestRavine` the fox, and ran the three test files: exit 1, 3 of 42 fail (the order-and-icons case, the wolf „Skąd” case, the fox „Skąd” case). A first attempt that edited the row itself failed at load on the data's rung guard („Las — jar II gives the attacker wolf, which its opener lacks”), so it showed nothing about the tests. After the check the build was run again (exit 0, the appended line gone).

Free memory was read once, before the first build (11.9 GB); I did not read it again before the later test runs and builds.

No check ran longer than 15 minutes. No long measurement left.

**Walk:** the slice alters no behaviour a user sees; it changes tests only.

## Notes for the orchestrator

- The *Verification* of D-388 says no test checks which creature attacks these maps, and that of D-1240 says none checks any part of it. These view tests (before this slice too) do depend on the attackers and on the bear's health. I added no `decision:` line, since it would contradict those sentences and the foundation is not in this slice's *Change*.

## Other places that state what changed

- Searched: `z 70`, `24 z`, `niedźwiedź: N z N`, `Skąd.*(głębiej|jar)` over tracked files outside `.the-way` and `foundations`.
- `tests/view/map-catalog.test.mjs`, `map-lines.test.mjs`, `maps-record.test.mjs` already read „ze 66”. Not changed.
- `guidelines/styleguide-browser-view.md:1218` has „niedźwiedź: 24 z 120” in a *Bad* example of a made-up health; it states no value of today. Not changed.
- Repeated code taken over: none.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/slice.md`: the method's row for a slice.
- The built game data (`dist/browser/sim/data/maps.js`, `creatureFacts`), queried by probe scripts: to know which maps each animal attacks and what opens with a given set of solved maps.
- `foundations/decisions.md`: D-388 and D-1240, the entries of rows 34 and 7 (the range read also showed D-397 and the start of D-1241).

## Working copies

`.runs/executor-47/` of the task's worktree held two probe scripts, an edit script, a break script and test logs; the whole directory was removed.

## Unread material

none

## Searches not found or unclear

none
