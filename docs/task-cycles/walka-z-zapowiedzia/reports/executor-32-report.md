# Report: executor-32 (Slice 32)

**Status:** done with concerns

**Commit:** `e5d71eb93` "test: :white_check_mark: stand the trees on Postać and in Wiedza without what went"

No product code changed.

## Files changed

| File | + | - |
| --- | --- | --- |
| `tests/view/character-skills.test.mjs` | 12 | 4 |
| `tests/view/knowledge-lines.test.mjs` | 11 | 1 |
| `tests/view/scene-picture.test.mjs` | 0 | 1 |
| `tests/view/spells-pick.test.mjs` | 0 | 1 |
| `tests/view/gear-editor.test.mjs` | 0 | 1 |

- `character-skills`: the line of „Zwinny odskok” is gone; „Kontra” has its current description; a line for „Podcięcie” (one rank, price 3, „1 tura” → „2 tury”); a new case for „Kontra” in the tier of level 1.
- `knowledge-lines`: „Kopanie” has „2 gałęzie”; the steps of „Podcięcie” (price „3 pkt”); the tiers of the tree of dodging („Kontra” with no level).
- `scene-picture`, `spells-pick`, `gear-editor`: `kickPaw` / „Kopnij w łapę” removed from the lists.

## Concerns

1. The *Goal* says "Wiedza lists the new condition". The screen Wiedza lists no conditions: D-416 gives the tabs of actions, items, creatures and trees only, and `knownTabs` of conditions alone is `[]` (already asserted in `knowledge-lines.test.mjs`). I added no assertion for it. I read this as a loose phrase of the plan.
2. The *Goal* says `scene-picture` "takes another action where it named the removed one". The only place was the list `COMBAT_KINDS`, where every other combat kind it needs already stands, so the entry was removed and nothing put in its place.
3. `tests/view/knowledge-trees.test.mjs:104` still expects „Kopanie” with „3 gałęzie”. It is outside my *Change* and I did not run it; by the text it should fail now.

## Checks

- Failing first, base tests after `npm run build` (exit 0, through `heavy.py`): the `node --test --test-concurrency=2` command of the five files, exit 1, 137 of 142 passed. Failing: „the numerical branches of the other trees…” (character-skills), „„Załóż” sits at the end of „Walka”…” (gear-editor), „the known trees stand in the order of the data…” (knowledge-lines), „the badge shows the icon of the action…” (scene-picture), „the spells of combat stand in „Walka”…” (spells-pick).
- The same command after the change: exit 0, 143 of 143. The assertions added for „Podcięcie” and the tier of „Kontra” were not seen failing: the code already has that behaviour (tests-only slice).
- `npx prettier --check` on the five files: exit 0 (the two files edited last checked again). `npx eslint` on the five files: exit 0, run before the quotation fix, which changed comments only.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 131 errors, all quotation findings, none in my five files. A first run after my edit showed four findings of mine (quotations that did not begin a sentence); fixed before the commit.
  Files with findings: `tests/sim/` catch-up, combat-discovery, combat-effects, combat, data, eating-time, effect-branches, effect-spells, encounters, fox, gear-combat, judging, rozblysk, saved-game-spells, shield, skills, spells-data, throw, weakening, weapon-powers; `tests/view/` chronicle-game, combat-line-spells, combat-line, creature-movements, gear-words, program-editor, scene-fight-frame, scene-fight-plan-changes, scene-fight-plan, scene-timeline-fight, scene-turn-looks, spell-trees, tabs-area. I did not verify which later slice owns each.
- Not run: `npm test` and the gate (left to CI).

## Own-work check

Requirement: the five files stand without what went. `rg` for „Parowanie”, „Kop w łapę”, „Kopnij w łapę”, „Zwinny odskok”, `kickPaw`, `agileDodge` in the five files: no match.

## Walk

No behaviour a user sees changes: the slice changes tests only.

## Other places that state what changed

Searched the tracked files (without `.the-way`) for „Kopnij w łapę”, „Zwinny odskok”, „Parowanie”, „Kop w łapę”, `kickPaw`, `agileDodge`, and `tests/view` for „3 gałęzie”. Changed: only the five files. Named only, outside my *Change* (matches by file, not judged one by one: several are records of old saved games, the register of former names and the *Rejected* of decisions, which stay):
- `tests/view/knowledge-trees.test.mjs:104`: „Kopanie”, „3 gałęzie” (concern 3).
- `tests/view/`: creature-movements, combat-line, branch-picks, knowledge-trees, branch-fight-movements, program-editor, drawings-list, rule-picks, scene-fight-frame, spell-trees, rule-pick-view, scene-timeline-fight.
- `tests/sim/`: carried-document-31 to 44, carried-versions, breastplate, data, combat-spells, combat-discovery, counter, deeper-branches, eating-time, former-names, encounters, fox, pressure, shield, tiers, weakening, spells-data, throw, skills, weapon-powers.
- `src/browser/sim/data/former-names.ts`, `foundations/decisions.md`.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-416 and D-496 (whole), D-290 (its text), D-498 (lines found by search): for the quotations and for what Wiedza shows.
- `src/browser/sim/data/skills.ts`, `conditions.ts`, `branch-effects.ts` (passages found by search) and the built `knownTrees` output: names, tiers and unit forms of the two trees.

## Working copies

`.runs/executor-32/` held logs and a one-off script that rewrote the quotations in two test files; removed.

## Unread material

`tests/view/scene-picture.test.mjs`: read lines 60-309 and 440-499 and searched it by words, not whole (2080 lines; one list entry removed). The rest: none.

## Searches not found or unclear

- "Wiedza lists the new condition" in the *Goal* (concern 1).
- The *Read* range `scene-picture.test.mjs:462-478` is named as "the places that change", but the removed name stands at line 95.
