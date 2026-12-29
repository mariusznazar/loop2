# Report of the return step — wybor-rzeczy-w-regule

**Status:** done

## What was corrected

- `foundations/decisions.md`, D-299, the pair of examples: the `complies:` example still spoke of „no field above its cells”, a part a test now holds. It now reads, word for word: „the pick of actions of a game with every action discovered holding the names of its groups and their cells, with no row „ostatnio” above them”. The `violates:` example did not change. No binding sentence changed. Because the `complies:` example is newly worded and neither a row nor the projected entry gives it, D-299 is to be marked `the cycle's` in the request, beside `projected` for its first paragraph and rows 3, 4 and 6 for its second, with the pair quoted under it: „complies: the pick of actions of a game with every action discovered holding the names of its groups and their cells, with no row „ostatnio” above them” and „violates: a row „ostatnio” above the grid of targets”. Meaning of the entry, EN: a pick of a thing with more than eight things has a search by name; PL: wybór rzeczy z ponad ośmioma rzeczami ma szukanie po nazwie.
- `tests/view/icons.test.mjs`, the comment over `INTERFACE_ICONS`: it named the magnifying glass as that of the search of the catalog of maps alone. It now names the pick of a thing too.

No product code changed.

## Commit

- `def2fa2ff` docs: keep the pair of the pick to the part no test holds and name both search fields
  - `foundations/decisions.md` +2 -2, `tests/view/icons.test.mjs` +3 -2

## Settlements and their places

The return step writes no new settlement, entry, fact or glossary term. The rows of the task stand where the authoring stage wrote them: row 1 in D-1018; row 2 in the data (`src/browser/sim/data/items.ts`, `item-groups.ts`); row 3 in D-325 and D-299; rows 4 and 6 in D-299; row 5 in `guidelines/styleguide-browser-view.md`. The task carries no outside source the foundation lacks.

## Compared and found matching

- D-1018, D-299, D-325 against the code, the fix included.
- D-288, D-289, D-290, D-306, D-421, D-44, D-456, D-501.
- The part map: the new files fall under the entries of `browser-view` and `simulation`, and the foundation check passes.
- Guidelines: the styleguide's rules of the program editor and of the screen Mapy. The tables „Files of this kind” of `coding-browser-module.md` and `coding-content-data.md` hold no row for `name-search.ts`, `pick-grid.tsx`, `search-field.tsx`, `thing-pick.tsx` and `item-groups.ts`: left so, since the template of coding guidelines gives that a file added after the audit takes no row until the guidelines are refreshed or extended.
- Glossary: „kind” of a thing is used in its ordinary meaning, and „group” of things does not collide with „rule group” in any sentence; no entry.

Of the entries the task names, D-118, D-363, D-486, D-1013, D-1014 and D-28 were not read again in this step: the change does not touch what their headings ask about. They and the invariants the first handoff names were read at authoring.

## Parts and their checks

| Part | Held by |
|---|---|
| D-1018: more than eight things, greyed counted, are set in named groups by kind | tests: `thing-pick.test.mjs` („the field and the kinds stand over more than eight things…”), `tests/sim/data.test.mjs` („each item stands under its one kind”) |
| D-1018: a shorter pick stands as one list | test: the same case of `thing-pick.test.mjs`, its pick of eight things |
| D-1018: each thing made keeps a rule „Wytwórz” of its own | unchecked, named in *Verification* |
| D-1018: the names in a row, the things of one kind under them | tests: `thing-pick.test.mjs` (the opening case, the click on a kind) |
| D-1018: on open the kind of the held thing is shown | tests: `thing-pick.test.mjs` (the opening case, „when another condition comes under the open pick…”) |
| D-299: a field over more than eight things, none over eight or fewer | test: `thing-pick.test.mjs` |
| D-299: the picks of an action and of a condition hold no field | tests: `thing-pick.test.mjs`, `rule-pick-view.test.mjs` |
| D-299: no row of recent picks, the pick of conditions | test: `rule-pick-view.test.mjs` |
| D-299: no row of recent picks, the picks of actions and of a thing | unchecked, named in *Verification* |
| D-299: the search looks only at names, over all kinds | tests: `thing-pick.test.mjs` |
| D-299: Polish letters taken for plain ones | test: `thing-pick.test.mjs` |
| D-299: after the text is deleted, the kind of the held thing | test: `thing-pick.test.mjs` |
| D-325: a fragment of a name of a map or resource, Polish letters taken for plain ones | tests: `catalog-lines.test.mjs`, `map-catalog.test.mjs`, `region-strips.test.mjs` |

One boundary for the reader: the test of D-299 for the pick of conditions does not open the pick of a place of the gear, the target of „Miejsce wyposażenia”, so no test asserts that it holds no row of recent picks. It is part of the pick of a condition (D-306), and *Verification* was not widened for it.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npx prettier --check tests/view/icons.test.mjs` | 0 | |
| `npm run build` | 0 | |
| `node --test --test-concurrency=2 tests/view/icons.test.mjs` | 0 | 58 of 58 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |

Not run: `npm test`, `tests/quality`, `tests/browser/` — the step changes a comment and a pair of examples. Free memory was not read before this build and test run; it was read after them, 14 GB.

## Own-work check

The requirement most likely unmet: a place that still states the old purpose of the search icon or the old behaviour of the pick. Searched the tracked files outside `.the-way` and `foundations/` for phrases of the catalog's search, of the glass and of „one list of targets”; the one stale place was the comment above.

## Other places that state what changed

Searched for: search field, „no search”, „pole szukania”, „wyszukiwarka”, Polish letters, `search-field`, `maps-screen.css`, the lists of files of a screen in the styleguide. Changed: the comment in `icons.test.mjs`. Left as true: the styleguide's bullets of the screen Mapy and its line of files of that screen; the comments of `credits.ts`, `maps-screen.css` and `search-field.css`. The comment of `ThingPick` in `thing-pick.tsx` names the key by kind and not the fix's new start of the condition's pick; it stays true of what it says, and the handoff allows no product code change.

## Reaches beyond the dispatch

`task.md`, the two reports of this cycle, `.the-way/product-guidelines/coding/template.md` („Files of this kind”) and `.the-way/elements/decisions/template.md` („Verification”).

## Working copies

A script `.runs/author/return.py` and the directory `.runs/author/`: removed.

## Unread material

`return_step.md` and `foundation_step.md` were read whole. Of `elements/decisions/`, `skill/SKILL.md` was read after the commit and the section „Verification” of the template before it; `read.md` and `decide_entry.md` beside the skill were not read, since no entry was drafted.

## Searches not found or unclear

none
