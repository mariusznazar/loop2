# Findings of the review of the whole change to fix (in the reviewer's words, from reports/review-whole-report.md)

## Important (blocking)

### 1. D-306 forbids the note that „Dołóż do pieca” shows

- **Place:** `foundations/decisions.md:11841` (D-306); `src/browser/view/rule-picks.ts:98-107` (`TAKE_FROM_BACKPACK` holds
  `feedFurnace`); `tests/view/furnace-pick.test.mjs:123-138`.
- **What:** D-306 lists by name the actions whose targets are taken from the backpack: „Wyrzuć”, „Zapal”, „Skrzesaj”,
  „Zasil”, „Zjedz”, „Opatrz” and „Załóż”. It then says that "at a target of any other action, a target stands with no
  note". The product shows „{n} w plecaku” and „brak w plecaku — reguła poczeka” at the fuels of „Dołóż do pieca”, and a
  new test holds that. „Przekuj” takes its target from the backpack too, shows no note, and stands in no list of D-306.
- **Why it matters:** the code does what a binding decision forbids, and a later agent that follows D-306 would take the note
  out. The behaviour is right (the task wants the feeding shown as „Zasil” is), so the decision is what has to change.
- **Fix:** through `the-way-record-decision`, add „Dołóż do pieca” to the actions of D-306 that take their targets from
  the backpack, and say where „Przekuj” belongs (today: neither, so no note). The two `decision:` lines of
  `tests/view/rule-picks.test.mjs:252` and `:433` quote that sentence whole and must follow it. `rule-picks.ts:93-97` names the
  actions with no note and should name „Przekuj”.
- **Comes from:** slice 25, which added the note and whose executor reported the gap, and a gap of the plan's *Foundation
  entries*, which have no row for D-306.

## Minor, within the task

1. **No test holds that „Przekuj” leaves other worn things alone.** `src/browser/sim/furnace.ts:131` and `:154-155`. The
   mutations that drop `piece.kind === item` from `turnedBack` and from the search for the most worn piece both survive:
   every case of `tests/sim/reforge.test.mjs` holds swords alone in the backpack. The code is right today, but with that
   condition lost a flint worn by half, which the reference program of this very map carries, would be turned into ore.
   One case with a flint worn past half before the sword, and one with only such a flint beside a sword worn little, close it.
2. **No test holds that „Przekuj” excuses a threshold on ore alone.** `src/browser/sim/rule-faults.ts:206-207`. Replacing
   either comparison with `true` survives, so „Przekuj” in a program could silence the mark at a rule that waits for another
   item (D-305) with no test failing. A second assertion with another item than ore in the last case of
   `tests/sim/reforge.test.mjs` holds it.
3. **Stale *Verification* fields.** Many entries the change writes or alters still say "No invariant and no test checks" what
   tests of this change now hold under `decision:` lines: D-993 to D-1001, D-58, D-71, D-24, D-118, D-121, D-144, D-290, D-316,
   D-318, D-344, D-376, D-380, D-466, D-479, D-487, D-496, D-540, D-560, D-622, D-720 and D-956. No part is left unnamed, so
   nothing is missing (WAY-419); a reader takes held behaviour as unprotected. The return step corrects them. This includes the
   Minor findings of reviews 3 (item 1), 9 (item 1) and 18 (item 1).
4. **Comments that say no map holds a furnace.** False since „Zbocze — stary piec” is in the data: `tests/balance/trace.test.mjs:123`,
   `tests/sim/forge.test.mjs:24`, `tests/sim/furnace-conditions.test.mjs:11`, `tests/sim/furnace-discovery.test.mjs:3`,
   `tests/sim/furnace-embers.test.mjs:17`, `tests/sim/furnace-fire.test.mjs:18`, `tests/sim/reforge.test.mjs:21`,
   `tests/sim/saved-game.test.mjs:105-106`, `tests/sim/carried-fields.test.mjs:309`, `tests/view/furnace-pick.test.mjs:3`,
   `tests/view/furnace-status.test.mjs:2`; look at the heads of `tests/sim/furnace.test.mjs`, `tests/view/furnace-terrain.test.mjs`
   and `tests/view/scene-furnace.test.mjs` too.
5. **The full saved document has no furnace.** `tests/sim/saved-game-fixture.mjs:69-74` says the document holds "every optional
   branch the game state has", and `guidelines/coding-saved-game.md` asks for that, while all its map runs hold `furnace: null`
   and `tests/sim/carried-fields.test.mjs:309-311` lists the field as empty in every save. The load of a real furnace is held by
   `tests/sim/furnace-map.test.mjs`, so nothing is unprotected; the sentence of the fixture is untrue.
6. **The head comment of `src/browser/sim/furnace.ts:3-4`** says „Przekuj” "pays no price", while D-999 and `actionPrice` give it
   the price of one sword.
7. **The instrument's first fire ignores the furnace.** `balance/engine.mjs:300-306`. `firstFire`, `healthAtFirstFire` and
   `noFire` count campfires alone, and the trace column `fire=[…]` lists campfires alone. On „Zbocze — stary piec” a run kept
   warm by the furnace is reported as one with no fire. No comparison of D-959 nor the short check reads these fields.
8. **The far strip of the scene is not in D-622** (review 18, item 2). `tests/view/layout-rules.mjs:211-220`: the test leaves the far
   strip out of what may stand over the place of the furnace, and the decision does not say so. One clause in D-622.
9. **The reach test does not catch a character that covers the furnace** (review 18, item 3). `tests/view/scene-props.test.mjs`,
   the case of the reach asserts only `between <= 0` and that the figure is in the frame. The present place is right by the
   screenshots. A bound on the overlap would hold it.
10. **The exact words „już przy piecu” asserted** (review 11). `tests/sim/furnace-walk.test.mjs:79`. No entry of the foundation
    fixes them; `guidelines/testing.md`, „Behaviour, not implementation”.
11. **Two images of „Uderz” have the same arms** (review 17, item 2). `src/browser/sim/data/movements-fight.ts:107-114`. The wind-up
    differs from the next image by the leap and the knee alone. The sword is held well in both; nothing to fix for the merge.
12. **The credits were not seen in the phone layout** (review 8, item 1). `src/browser/view/credit-lines.ts`. The walk of slice 27 has
    a row of the credits with both names, but names no layout for it. Two lines of the shape of those around them and no
    change of a stylesheet, so I expect no fault.

Slice findings that need nothing more: review 3 item 2 is fixed at the head; review 9 item 2 is about a report and slice 27's
walk saw the credits; review 4 M-1 (the load compares the tile of the furnace with the map's data) agrees with
`guidelines/coding-saved-game.md` and with D-213, whose load follows references to the data.
