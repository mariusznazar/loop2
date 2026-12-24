# Slice 7 — executor report

## Status

done with concerns. The concern: at 360 px the run screen's „Teraz” row clips a long action name, „Zaklnij płomykiem — Tłuk” included. An existing long name clips the same way (see Walk).

## Files and commits

Commit `fbb9262f` (base `429dc989`), not pushed. Added / removed lines:

- `src/browser/sim/data/actions.ts` 4/3
- `src/browser/sim/data/archetypes.ts` 1/0
- `src/browser/sim/data/branch-effects.ts` 5/0
- `src/browser/sim/data/enchanting.ts` 82/3
- `src/browser/sim/data/skills.ts` 3/0
- `src/browser/sim/enchanting.ts` 17/4
- `src/browser/sim/understanding.ts` 19/3
- `tests/sim/carried-versions.test.mjs` 33/0
- `tests/sim/enchanting-tree.test.mjs` 351/0 (new)
- `tests/sim/enchanting.test.mjs` 12/1 (outside *Change*)
- `tests/sim/former-names.test.mjs` 10/0 (outside *Change*)
- `tests/sim/saved-game-fixture.mjs` 6/0

## Checks

Test first: `node --test tests/sim/enchanting-tree.test.mjs` before the code, 1 pass and 8 fail, each on its assertion. After the code: 9 pass, 0 fail, exit 0.

- `npm test -- tests/sim/enchanting-tree.test.mjs` — after the code also run through `node --test`; final run through `npm test`: 9 pass.
- `npm test -- tests/sim/enchanting.test.mjs` — first run 8 pass, 1 fail („żar” and „szron” now answer „gałąź niewykupiona”, which D-793 requires); after giving that case's mage the two ranks: 9 pass.
- `npm test -- tests/sim/counter.test.mjs` 10 pass; `cheaper-spells` 6; `understanding-order` 6; `completed-understanding` 19; `saved-game` 84 (again 84 after the fixture change); `carried-versions` 21 (first run of my new case failed on its precondition: the version 29 document holds no „Odnów”, so the case adds it); `former-names` 17 (first failed on five ids, of which the four actions came from slice 6).
- One `node --test` loop over `enchanted-piece`, `action-targets`, `archetype-reason`, `carried-trees`, `saved-game-tiers` failed at import while a background `npm test` was rebuilding `dist`; all passed when run again alone (8, 21, 6, 14, 7).
- `npm test -- tests/quality/test_function_and_file_size.py` through the heavy queue: exit 0.
- `npm run typecheck`: exit 0.
- `node --test --test-concurrency=2 "tests/sim/*.test.mjs" "tests/view/*.test.mjs" "tests/balance/*.test.mjs"` through the heavy queue (not in the *Checks*; `tests/*.test.mjs`, `tests/quality` apart from the size test, and `tests/browser` not run): 6301 tests, 6280 pass, 21 fail, 888 s.
  - `tests/sim`: data 5, spells-data 4, program-closed-lists 1, rule-pick-data 1 (named by slice 6); craft-and-tend 1, spells-discovery 1, team 1 (named by slice 7).
  - `tests/view`: icons 2, program-editor 2, rule-pick-view 1, rule-picks 1, spells-pick 1 (named by slice 6).
  - No file is red that neither slice names. Files named as left red that pass today: `skills`, `archetypes`, `tending`, `discovery`, `tree-entry`, `tiers`, `character-skills`, `spell-trees`, `knowledge-trees`, `content-identifiers`, `former-names`.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: fails with 27 errors, all „the quotation stands in no binding sentence” of D-495, D-337 or D-306, in test files this slice did not change (the D-495 ones quote „twenty”; slices 14 to 16 own them). Three errors of my own new file were corrected.
- Break check of the `property` comparison in `sameRevelation`: with the line replaced by `true`, `enchanting-tree` gives 6 pass, 3 fail; restored, 9 pass.

`carried-versions.test.mjs`, which the plan calls red since slice 6, was green on the base (19 of 19).

## Entries that say no test holds yet (left as they are)

- D-121 (what brings the four actions): now held by `enchanting-tree.test.mjs` (club, clothing, hatchet and flint).
- D-793: its first sentence's numbers are tested, with a `decision:` line.
- D-497 („Tańsze zaklinanie”): tested, with a `decision:` line.
- D-495 (thresholds of „Zaklinanie przedmiotów”) and D-496 (its tiers): thresholds and levels tested; tiers only in part (level 2 opens „Dłuższe ciepło” and refuses „Żar w broni”). No `decision:` line.
- D-470 (numbers of an enchantment): ranks giving the numbers, and a later rank changing no piece, are tested.

## Own-work check

Requirement judged most likely unmet: „the first crafted clothing brings `ciepłem` and not the weapon actions, and the reverse”, which hangs on the `property` comparison. Check: the break above. It showed that three cases catch it.

Not tested one by one: the stone knife, spear and fang knife (they share the `enchantable` mark with the club).

## Walk

Windows 11, headless Chromium of `playwright-cli` 0.1.22, `npm run local` at `https://127.0.0.1:62610`, computer layout 1280×720 and phone 360×740 with touch. States composed with the game's functions (`executor-7-probe-compose.mjs`) and sent by the save request. Console: no `uncaught`, `saved-game-load` or `scene-not-drawn` line; saved in `.runs/checks/slice7-console*.txt`. The chronicle was not saved to a file.

| Case | By what | Verdict |
|---|---|---|
| The first club brings the three actions, „Odnów” and both trees in the band | run screen, craftsman crafting, both layouts | pass |
| A rule enchants: now row, badge „Zaklnij płomykiem · tłuk”, 60 min, fang 2 to 1, energy 100 to 63 (40 taken, then regain), practice +1 | run screen, computer; start of it on the phone | pass |
| Reasons beside rules: „gałąź niewykupiona”, „nic do zaklęcia”, then „już zaklęte: tłuk” | rule list | pass (the last on the computer only) |
| Pick: four cells with description, „(1 kieł wilka, 40 energii natury)”, 60 min; ember and frost greyed; target „Tłuk” with no backpack note | rule editor, both layouts | pass |
| Card on Wiedza: „Czas 60 min”, „Zużywa 1 kieł wilka, 40 energii natury” | Wiedza, card and phone sheet | pass |
| Tree on Postać: five branches, previews as the slice words them, „Żar w broni” and „Szron w broni” with a price alone | Postać, both layouts | pass |
| Tree on Wiedza: steps as tiles; the two opening branches with a price alone | Wiedza, both layouts | pass |
| 360 px: nothing over its frame | `phone-measure.js` | fails on the run screen only, see below |
| side observation | — | below |

What fell wrong: in the phone layout the „Teraz” row holds two lines, and „Zaklnij płomykiem — Tłuk” takes three beside „reguła 1.3 · zostało 56 z 60 min”, so the top line is cut. `phone-measure.js` reports it under `textOverItsFrame`. Probe `executor-7-probe-now-row.js`, row 52 px high: the same text 63 px, the existing „Wytwórz — Czapka z włókna” 63 px, „Zaklnij ciepłem — Nogawice z włókna” 84 px. I did not correct it: it is the row's own design (`src/browser/run-screen.css`, the block `.now-row` under `width < 1280px`), existing names hit it too, `browser-view` is outside this slice's *Change*, and another row height or a cut with an ellipsis is a design choice. The request should put it before the human.

What I did not check:

- „robi to mag” for the craftsman, a bought „Żar w broni” or „Szron w broni”, the first clothing crafted, and the carrying of an older save: not walked in the browser; tests cover them.
- The status „Zaklina” was not seen: the run screen shows the action's name, and the view reads `status` only in combat lines and at „Załóż”.
- The gear line says „Tłuk — 20/20 ciosów, 12 obrażeń” after the enchanting, with no „płomyk 4”: left to a later slice (To do, point 6).
- Earning loops.

Screenshots (made-up account, no address on them), commit `b01902cdb2141d33de8742cac711588827f262c8` of `mariusznazar/screenshots`:

![Wiedza, the tree Zaklinanie przedmiotów](https://github.com/mariusznazar/screenshots/blob/b01902cdb2141d33de8742cac711588827f262c8/loop2/zaklinanie/slice7-wiedza-tree.png?raw=true)
![Phone run screen while enchanting, the clipped Teraz row](https://github.com/mariusznazar/screenshots/blob/b01902cdb2141d33de8742cac711588827f262c8/loop2/zaklinanie/slice7-phone-enchanting.png?raw=true)
![Wiedza, the card of Zaklnij płomykiem](https://github.com/mariusznazar/screenshots/blob/b01902cdb2141d33de8742cac711588827f262c8/loop2/zaklinanie/slice7-wiedza-card.png?raw=true)

## Trust boundary

The slice changes no reader. The new ids pass the strict load and the reader from the data's lists; `saved-game.test.mjs` passes with `enchanting` in the fixture's mages. No crafted input of my own was added.

## Choices

- `raisedBy` in the rows of `ENCHANTMENTS` names the effect that adds to a power's number. Rejected: a map of power to effect in `sim/enchanting.ts`. Cost if wrong: small.
- `craftingsOfAny` makes one `craftedAny` event for each key of the item's row, with a cast to `TargetProperty`. Rejected: a list of the two properties in code, which repeats the data. A key no entry names matches nothing.
- „Tańsze zaklinanie” lowers ember and frost only once their branches are bought, by the existing rule of `energyPrice` (D-497, D-494).
- Preview bases of the flame and the warmth are read from `ENCHANTMENTS`; the energy 40 is a literal, as in the other „tańszy czar” rows.
- Changed existing test: `enchanting.test.mjs`, the mage of the „żar” and „szron” case holds `weaponEmber` and `weaponFrost`. Cause: D-793. No assertion changed.

## Reaches beyond the dispatch

- `tests/sim/former-names.test.mjs`: `guidelines/coding-content-data.md` asks for every new id in the register in the same change. I added my skill and five branches, and also the four actions of slice 6. Slice 14 lists these ids for this file, so that part of it is done.
- `tests/sim/enchanting.test.mjs`: see Choices.
- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`: read as the method gives.

## Other places that state what changed

Searched: „eight spell trees”, „twenty skills”, „come with „Zaklnij płomykiem””, „with its base number”. Changed: the comment in `data/actions.ts`, the docs of `enchanted` and of `ENCHANTMENTS`. Named only, outside *Change*: the `twenty` quotations and by-hand lists in `tests/sim/{data,spells-data,skills,tending,tiers}.test.mjs` and `tests/view/{character-skills,spell-trees}.test.mjs` (slices 14 to 16). The comment at `data/skills.ts:152` („eight spell trees”) stays true. No code was taken over.

## Working copies

`.runs/executor-7/` (scripts, composed states, a copy of built `sim`, screenshots, test logs), `.runs/screenshots/` (clone) and `.playwright-cli/`: removed. Kept beside this report: the two probe files. Kept by the product's rule: `.runs/checks/slice7-console*.txt`. The local start is stopped and the browser closed. Another session's headless browser was open during the wait; I did not touch it.

## Unread material

- `tests/sim/saved-game-fixture.mjs`: read lines 1-80, 225-335 and 365-385; the other named ranges were changed by a script and not read.
- D-195, D-199, D-416, D-473, D-493, D-494, D-498, D-790, D-496, D-379: my first read was truncated, and I read them whole only after the code.
- Changed files read in part, not whole: `data/actions.ts`, `sim/understanding.ts`, `former-names.test.mjs`, `carried-versions.test.mjs`, `enchanting.test.mjs`, the fixture.

## Searches not found or unclear

- The plan says `carried-versions.test.mjs` is red since slice 6; it passed on the base.
- The plan asks for „a case on the document of version 29” of a holder of „Odnów”; that document holds no „Odnów”.
- The slice's walk names the status „Zaklina”; I found no place where the run screen writes it for an action outside combat.
