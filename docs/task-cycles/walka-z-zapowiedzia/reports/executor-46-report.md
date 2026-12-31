# Report: executor-46 (Slice 46)

**Status:** done

## Files and commits
- Commit `ee013a6ce`, base `020e74eaf`.
- `tests/view/map-catalog.test.mjs` +6 -6: the record of the lair reads „ze 66” (the bear's health, D-1240).
- `tests/view/map-page.test.mjs` +6 -6: the sentence of Las — głębiej names two beaten foxes; the D-328 case names the fox (30 health, blow 10, 2.8 %, 54 min, about 90 min, icon fox).
- `tests/view/strip-lines.test.mjs` +1 -1: the icon of Las — głębiej II is the fox.
- `tests/view/knowledge-view.test.mjs` +2 -2: the wolf's card case solves `forestDeep` too and expects „Las — wataha, Zbocze”.
- No product code changed.

## Checks
Free memory before the first build: 11.4 GB.
- `heavy.py -- npm run build`: exit 0.
- `heavy.py -- node --test --test-concurrency=2` on the five files of *Checks*, on the slice's base (failing first): exit 1, 83 tests, 77 pass, 6 fail (map-catalog 2, map-page 2, strip-lines 1, knowledge-view 1; run-screen none). Each failure showed the new animal or number against the old expectation.
- The same command after the change: exit 0, 83 of 83 pass.
- `prettier --check` and `eslint` on the four files: exit 0 each.
- `foundation_check.py` (after `git add`): exit 1, 7 errors, each a quotation that stands in no binding sentence, in `tests/sim/saved-game-spells`, `tests/view/chronicle-game`, `gear-words`, `program-editor`, `spell-trees` and `tabs-area` (2). None is in this slice's files.

## Own-work check
The requirement most likely to be missed: "where a case needs the wolf on an open map it takes Las — wataha". The only such case is the card of a creature. The run shows it names Las — wataha. It also names Zbocze, because `forestDeep`, the opener of Las — wataha, opens Zbocze too, where the wolf attacks.

## Walk
The slice changes no behaviour a user sees: it changes tests only, and its section names no walk.

## Choices
- The card case solves `forestDeep` and expects both open maps of the wolf. Rejected: a set of solved maps that opens Las — wataha and not Zbocze, which the data cannot give, since both open after `forestDeep`. Cost if wrong: one expected string.

## Reaches beyond the dispatch
- `plan.md`, searched for `catalog-lines`: to learn which slice owns the old bear record met in the search below (Slice 47).
- `foundations/decisions.md`: D-142 (the source of the chance and cooldown of Las — głębiej).
- `src/browser/sim/data/maps.ts`, `src/browser/view/knowledge-card-facts.ts`: searched for the attackers, the openers and the „Skąd” line.
- The personal rules `scripts.md` and `git.md`, which a hook gave before the script and the commit.

## Working copies
`.runs/executor-46/` (an edit script and two logs of checks): removed.

## Other places that state what changed
Searched, over tracked files without `.the-way`, for „z 70”, „24 ze 66”, „dwa pokonane wilki” and „cios 7”.
- `tests/view/catalog-lines.test.mjs:116, 346, 636-645` still state the record „z 70”. Outside my *Change*; only named. It is in the *Change* of Slice 47. Not run by me.
- `src/browser/sim/data/maps.ts:719` „dwa pokonane wilki”: left, a search hit for Las — jar, where the wolf attacks (D-388).
- `src/browser/view/map-lines.ts:319` „z 70”, „z 24”: left, examples of the form of the words, not a statement of the bear's health today (read in that line only).
- `tests/view/character-skills.test.mjs:320`, `tests/view/extraction-tree.test.mjs:51`: unrelated percentages.

**Unread material:** none

**Searches not found or unclear:** none
