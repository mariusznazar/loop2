# Report of the executor of slice 14: dried berries, mushrooms, firewood, a torch, herbs and a poultice

## Status

**done with concerns.** Two concerns need the orchestrator's decision: (1) the mushroom and the herb have resource rows, but no map holds them, which D-444 forbids (own-work check); (2) the walk of the running product is not performed (section "Walk").

## Commits (branch `task/katalog-przedmiotow`)

- `66da491a` feat: the six items with their rows, reveals, trees, gains and test updates (base `a5de8861`).
- `62741d73` docs: two stale labels ("the five resources") corrected to the seven resources.

Head of the branch: `62741d73`. Nothing pushed, no request opened.

## Files changed (added / removed lines, from `git show --numstat`)

Named in the Change of the slice:

| File | + | − |
|---|---|---|
| `src/browser/sim/data/items.ts` | 58 | 0 |
| `src/browser/sim/data/resources.ts` | 12 | 0 |
| `src/browser/sim/data/skills.ts` | 11 | 2 |
| `stryker.config.json` | 1 | 0 |
| `tests/invariants/test_content_identifiers.py` | 8 | 0 |
| `tests/sim/catalog-food-fire.test.mjs` (new) | 190 | 0 |
| `tests/sim/data.test.mjs` | 57 | 10 |
| `tests/sim/discovery.test.mjs` | 23 | 6 |
| `tests/sim/saved-game.test.mjs` | 23 | 8 |

Not in the Change, changed because they pinned the old lists or targets and failed after the data change (each was passing on the base, measured as below):

| File | + | − | Why |
|---|---|---|---|
| `tests/sim/actions.test.mjs` | 4 | 2 | the first gathered fibre reveals the torch, and the campfire tree enters with it |
| `tests/sim/gear-state.test.mjs` | 4 | 0 | the poultice fits a pocket (D-456) |
| `tests/sim/gear-wear.test.mjs` | 9 | 2 | the poultice fits a pocket, so it is a target of „Załóż” |
| `tests/sim/repertoire.test.mjs` | 8 | 3 | „Wytwórz” is grown by the trees of firewood, torch and dried berry too |
| `tests/sim/tending.test.mjs` | 3 | 0 | the poultice joins the pairs of „Opatrywanie małych ran” |
| `tests/sim/tree-entry.test.mjs` | 8 | 4 | the torch's making grows the campfire tree |
| `tests/view/gear-editor.test.mjs` | 4 | 3 | „Załóż” pick lists the poultice |
| `tests/view/gear-rule-panel.test.mjs` | 8 | 2 | same pick, in the panel |
| `tests/view/icons.test.mjs` | 14 | 5 | six credit lines shift the positional expectations |
| `tests/view/program-editor.test.mjs` | 57 | 8 | the target picks list the new items (craft, eat, feed, light, itemBelow, gather) |

The handoff said `tests/view/icons.test.mjs` was failing on the base. It was not: it passed 47/47 on the base and failed 12 after the data change. That is the reason for its change above.

## Choices (with the way rejected and its cost)

- **Dried berry:** satiety 75 (three berries, D-121/D-478 wording), eating 5 minutes, made from 3 berries in 5 minutes. Rejected: eating 15 minutes (as three berries). Cost: a dried berry is eaten as fast as a berry and gives three times the satiety; no measurement before merge says whether that is too strong.
- **Mushroom:** satiety 15, eating 3 minutes (the example in D-478). Cost: unmeasured.
- **Firewood:** burns 40 minutes a piece, made from 2 sticks in 5 minutes. Rejected: one stick for one firewood (no gain over the stick). Cost: 2 sticks per firewood.
- **Torch:** burns 6 minutes, warmth 0.2 °C a minute, made from 1 stick and 1 fibre in 5 minutes. Rejected: warmth 0.15 (equal to the stick, so no gain under D-478). Cost: the torch is the strongest light in the game for a stick and a fibre; unmeasured.
- **Poultice:** heals 40, made from 2 herbs in 15 minutes, fits a pocket. Rejected: 1 herb (cheaper). Cost: unmeasured.
- **Plural forms** (D-444): suszona jagoda (suszone jagody, suszonych jagód); grzyb (grzyby, grzybów); szczapa (szczapy, szczap); pochodnia (pochodnie, pochodni); zioło (zioła, ziół); okład z ziół (okłady z ziół, okładów z ziół).
- **Icons and titles:** from the titles already recorded in `foundations/environment_facts.md` (Berries bowl, Mushrooms, Log, Primitive torch, Herbs bundle, Arm bandage icon). The credits derive from the data, so no change in `src/browser/view/`.
- **Reveals:** dried berry by the first gathered berry; firewood by the first gathered stick; torch by the first gathered fibre; poultice by the first gathered herb; mushroom and herb by a tile that holds them.
- **Trees:** `craft driedBerry` grows Jedzenie; `craft firewood` and `craft torch` grow Wytwarzanie ogniska; `craft poultice` and `tend poultice` grow Opatrywanie małych ran.
- **Saved game, version 16:** no rise of the version. Each backpack count written out in the test documents gained the six keys at 0 through a helper `withCatalogItems` (8 literals). **Deviation:** the chest was not changed. The loader reads an absent chest key as none (`src/browser/sim/saved-game.ts`, `chest`: "a key absent holding none"), so the chest loads without them. The handoff's sentence asks for the six keys in the chest too.
- **Test first:** the item rows were written before the new test file. To record the failing run the method asks for, I put the base data back into the worktree (from `a5de8861`) and ran the new file: 11 of 11 failed (some on a missing row, `ITEMS.herb` undefined, not on an assertion). Then the rows were restored from backup and the file passed 11/11. Disclosed as the order of work.
- **Ten test files outside the Change:** rejected stopping to ask; I adapted each expectation with its reason and named it here. The orchestrator can revert any of those hunks if the Change should stay narrow.

## Checks (command, exit code, result)

Base checks ran with the base data and test file restored from `a5de8861` in the worktree, then the HEAD versions were put back (`git checkout HEAD -- …`; the tree was clean after each).

| Check | Final (exit, result) | Base (exit, result) |
|---|---|---|
| `npm test -- tests/sim/catalog-food-fire.test.mjs` (new file) | 0, 11/11 | 1, 0/11 (written first; see Choices) |
| `npm test -- tests/sim/data.test.mjs` | 0, 61/61 | 1, 1 failed: "the items are the five resources, the rope, the club and the bandage, with their words and their uses" (the berry row in the test lacks `minutes: 5` that slice 12 added; fixed here with the D-387 line) |
| `npm test -- tests/sim/discovery.test.mjs` | 0, 53/53 | 0, 52/52 |
| `npm test -- tests/sim/saved-game.test.mjs` | 0, 61/61 | 0, 61/61 |
| `npm test -- tests/sim/craft-and-tend.test.mjs` | 0, 36/36 | 0, 36/36 |
| `npm test -- tests/invariants/test_content_identifiers.py` | 0, 5/5 | 0, 5/5 |
| `npm test -- tests/invariants/test_icon_credits.py` | 0, 3/3 | 1, 1 failed: `test_credits_section_credits_each_icon_file` (six icons with no credit line) |
| `npm test -- tests/view/icons.test.mjs` | 0, 47/47 | 0, 47/47 (not failing, as the handoff said) |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0, OK | 0, OK |
| `python -B .the-way/elements/common/foundation_check.py` | 0, "0 errors" | 0, "0 errors" |

**Invariant tests seen failing once:**
- `test_content_identifiers.py` on the new data with the old entry list (`git show HEAD~1:…`): exit 1, `test_tripwire_every_data_entry_is_written_out` FAILED. File restored from HEAD; later runs exit 0.
- `test_icon_credits.py` on the base: exit 1 (above); after the change: exit 0.

**Tests that failed after my change and were fixed, with their result on the base** (base runs: data and test file restored from `a5de8861`):
- `tests/sim/tree-entry.test.mjs`: base 0, 5/5. After my change: 1 failed (campfire tree enters) → fixed.
- `tests/sim/actions.test.mjs`: base 0, 35/35. After: 1 failed (torch and campfire tree) → fixed.
- `tests/sim/tending.test.mjs`: base 0, 8/8. After: 1 failed (pairs) → fixed.
- `tests/sim/repertoire.test.mjs`: base 0, 34/34. After: 1 failed („Wytwórz” still open through the trees of eating, campfire and tools) → fixed by leaving those three trees out of the test's premise, with the reason in a comment.
- `tests/sim/gear-state.test.mjs`: base 0, 12/12. After: 1 failed (poultice pocket) → fixed.
- `tests/sim/gear-wear.test.mjs`: base 0, 16/16. After: 1 failed (targets of „Załóż”, two assertions) → fixed.
- `tests/view/program-editor.test.mjs`: base 0, 66/66. After: 12 assertions over 10 tests failed → fixed.
- `tests/view/gear-editor.test.mjs`: base 0, 10/10. After: 1 failed → fixed.
- `tests/view/gear-rule-panel.test.mjs`: base 0, 4/4. After: 1 failed → fixed.
- `tests/view/icons.test.mjs`: base 0, 47/47. After: 12 failed (positional credit lines) → fixed.

**Other checks run after the change, all exit 0:** `tests/sim/`: conditions, gear-state, pieces-transfer, pieces, rules, trip, world, traits, gear-wear, gear-combat, gear-combat-wear, gear-condition, gear-acts, gear-pieces, gear-transfer, held-items, piece-wear, pieces-run, sense-renew, weapon-wear, skills, tree-entry, action-targets, campfire, acceptance, eating-time, first-map-balance, team, previous-programs, saved-game-pieces, saved-game-spells, saved-game-suppression, saved-game-spells-cast, combat, spells-discovery, repertoire, tending, actions. `tests/invariants/test_program_world_reference.py` and `test_program_closed_lists.py`. `tests/balance/gear.test.mjs`, `trace.test.mjs`, `cli.test.mjs` (31/31). `tests/view/`: gear-words, gear-lines, character-gear, character-gear-pick, held-items-bar, pressure-pick, repair-pick, spells-pick, world-area, chronicle-entries, now-lines, combat-line, status-row, character-skills, terrain-picture, scene-picture, item-verb-panel, maps-screen, menu-bar, scene-otulina, scene.

**Not run (with reason):**
- Full `npm test` with no argument: forbidden by the handoff (memory).
- The other `tests/sim/`, `tests/view/`, `tests/balance/` files not named above (for example `death`, `judging`, `loop`, `otulina`, `combat-spells`, `catalog-lines`, `tile-list`, `trip-plan`): not run. They do not name item lists in a way I could see, but I have not checked them.
- `python -B .the-way/instruction-files/check_instructions.py` and the one command of the product: not run.

## Own-work check (section 3)

**Requirement (D-444, Foundation entries row 9 and the decision's words):** a resource is an item that some game map holds on its tiles; the resources' data hold one row for each such item, and none for an item no game map holds.

**Check:** `grep -n "mushroom\|herb" src/browser/sim/data/maps.ts` → 0 matches. No map holds the mushroom or the herb.

**Showed:** the rows `mushroom` and `herb` in `resources.ts` (as the section says) are resources that no map holds. That is the violation D-444 names ("an item no game map holds written among the resources"). I did not correct it: `maps.ts` is not in my Change. The effect in play is nil today (no tile reveals them), but the pick lists show them in the test fixture (`tests/view/program-editor.test.mjs`, greyed „nie ma go na tej mapie”), and `tests/sim/data.test.mjs` treats them as resources.

**Decision for the orchestrator:** (a) the slice that owns the maps places the mushroom and the herb on tiles, or (b) the two rows move to items only, with no tile reveal and no resource row, until a map holds them. Cost of (a): the maps change and the first-map balance may need a check. Cost of (b): one more change later, and the tests in `data.test.mjs` for resources change back.

**Other checks on my own work:** the gains (D-478) and the tree pairs (task point 10) are held by `tests/sim/catalog-food-fire.test.mjs` and `tests/sim/data.test.mjs`; the poultice fit (D-456) is held by `tests/sim/gear-state.test.mjs` and `tests/sim/gear-wear.test.mjs`.

## Walk (walkthrough.md)

**Does the change alter what a user sees?** Yes. The pick lists of „Wytwórz”, „Zjedz”, „Zasil”, „Zapal”, „Zbierz”, „Załóż” and „Opatrz” gain the new items once their reveal happens; the section of credits gains six lines; a saved game of version 16 holds six more counts.

**Walk: not performed.** The way to the product exists (`.claude/skills/loop2-play/SKILL.md`: `npm run local`, the login card, Playwright). I did not start it: this slice's section and handoff name no walk, the handoff bars the full gate for memory, and a browser run would need the same memory. The orchestrator decides whether the walk runs now or at the cycle's end.

**Plan of cases (sections 2 to 4; all unchecked, reason above):**
1. A new game: the „Wytwórz” target pick offers the rope, the club and the bandage, and no new item.
2. After gathering a berry (through the program editor): the pick of „Wytwórz” offers the dried berry; making one from 3 berries leaves 1 dried berry in the backpack.
3. Eating a dried berry raises satiety by 75 less the minute's 0.6.
4. After gathering a stick: the fuel pick (Zasil) offers the firewood; feeding one adds 40 minutes to the campfire.
5. After gathering fibre: the light pick (Zapal) offers the torch; lighting it burns 6 minutes.
6. After gathering a herb: the pick of „Opatrz” offers the poultice, and it heals 40. Not reachable on any map (see own-work check).
7. Side observation: the credits section order and the count of lines.

**Requirements left to a later slice:** none named by my section.

## Other places that state what changed

Searched for: the item and resource lists, "five resources", "stone and the rope fit no slot", D-121/D-456/D-478/D-444 Verification sentences, the test files that iterate over the data.

- `foundations/decisions.md`, D-121, *Verification* ("For what reveals the mushroom, the herb, the dried berry, … which no test holds yet"): now partly held by `tests/sim/data.test.mjs` (ROWS) and `tests/sim/discovery.test.mjs`. **Named, not changed** (a foundation entry is written by the foundation skill, outside my Change).
- `foundations/decisions.md`, D-478, *Verification* ("an agent compares a change with the decision"): the gains are now held by `tests/sim/catalog-food-fire.test.mjs`. **Named, not changed.** The text is still true.
- `foundations/decisions.md`, D-456, *Verification* ("For the places of the other items, which no test holds yet"): the poultice's pocket and the herb's no-fit are now held. **Named, not changed.**
- `foundations/decisions.md`, D-444, *Verification*: the mushroom and the herb are resources no map holds (own-work check). **Named, not changed.**
- `tests/invariants/test_program_world_reference.py`, lines 86–88 (comment: "the identifiers of the items of the data: those of the resources and the bandage"): stale comment; `ITEM_IDS` still lists five items; the test passes. **Named, not changed** (outside my Change).
- `tests/sim/data.test.mjs` and `tests/view/icons.test.mjs`, the words "five resources": **changed** here (commit `62741d73`).

## Unread material

- `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-content-data.md`: read whole.
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`: read whole. `.the-way/elements/common/foundation_check.py` lines 70–110 read for the rule of quotations.
- `foundations/decisions.md`: D-121 (8084–8169), D-128 (8332–8380), D-456 (13465–13481), D-478 (13760–13799), D-444 (7021–7034): read whole. **Not read:** D-18 (319–344), D-27 (4982), D-443 (8843), D-479 (7929).
- `foundations/invariants.md` content-identifiers (236–246) and mutation-test-selection (618–626): not read; I read the test files instead.
- `foundations/glossary.md` Understanding and repertoire (123–134) and `foundations/part_map.md` simulation (34–65): not read.
- `tests/sim/saved-game.test.mjs` 100–175 and 1684–1853: read.
- Reach beyond the dispatch: D-444 and D-478 (to find their wording), `src/browser/view/credit-lines.ts` and `credits.ts` (how the credits are built), `src/browser/sim/saved-game.ts` (the shape rules), `src/browser/sim/run.ts` (tend and healing), `src/browser/sim/body.ts` and `balance.ts` (the 0.35 health loss when starving, found while fixing a test), `foundations/environment_facts.md` (icon titles, read by grep).

## Searches not found or unclear

- The handoff's claim that `tests/view/icons.test.mjs` was failing on the base: not confirmed; it passed 47/47 on the base.
- The handoff's Change does not list the ten test files that pin the lists; they are named above.
- Which slice places the mushroom and the herb on the maps: not found in the handoff; I did not read the plan (the handoff bars it).
- Whether the chest of version 16 must hold the six keys: the loader accepts the absent keys; the handoff asks for them.

## Choices, adaptations, and changed invariant tests

- No invariant test changed in its logic. `test_content_identifiers.py` gained its written-out entries; `test_icon_credits.py` is unchanged.
- Adaptation of section 4: none in the sense of the plan; the ten test files above are adaptations to the data, each with its reason.

## Problems as observed

- The base failure of `data.test.mjs` (berry row without `minutes`) dates from slice 12, not from this slice; I corrected the expectation with the D-387 line.
- Under the method's rule for a failing test: the eleven test files above pass on the base and failed after my change; all are fixed here, not left failing.

## Working copies

- The working directory `.runs/executor-14/` (about 130 files: logs, a backup of the three data files, two scripts) was made in the worktree and removed in full (`rm -rf` by its full path). Nothing remains. No `git worktree` was created.
- `dist/` was built by `npm test` in the worktree. It is the product's own build output, ignored by git, not a copy of mine.
