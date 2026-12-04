FAIL 8cce3534ac6b11223b59f8855f813df598dd4ced

# Addendum to the review of the whole change — task katalog-przedmiotow

Range and head as in `review-whole-report.md` (`81bfa931451473bd471c0f53380ba04976f41a5a..8cce3534ac6b11223b59f8855f813df598dd4ced`; `git rev-parse HEAD` of the reviewed worktree is `8cce3534`). Handoff: `review-whole-handoff-2.md`. I have now read whole what my first report left unread or read in part, and judged the change against it:
- the two foundation reports;
- the 21 decisions that I had read in part, each whole, with its *Rationale* and *Rejected*;
- the rest of every executor report that I had read by sections only.

The reading found one finding that blocks, so the verdict of the review changes from PASS to FAIL.

## Important

**I1. D-23's *Verification* still says that a program rule naming the berry it eats is taken in without the berry. The program check now keeps it, and the test case behind the clause no longer checks it.** Within the task. The slice is the foundation entries (commit `393d5387`, which rewrote D-23's binding sentence and left its *Verification*), together with slice 3 (commit `86203cd9`, which turned the case into a check of identity).
- Place:
  - `foundations/decisions.md`, D-23 *Verification* (about line 8543): „tests: a program holding a rule group inside a rule group refused; a program rule naming the berry it eats taken in without it; …”.
  - `tests/sim/campfire.test.mjs:555-574`, the case „the program check takes the six actions before sending and during a map run”, which carries the line `decision: D-23` for that clause.
- What is wrong:
  - At the base, „Zjedz — jagoda” named no item. The case gave the check `{ kind: "eat", item: berry }` and asserted that the stored program held `EAT = { kind: "eat" }`, so the field was dropped. That is the clause of D-23.
  - Since slice 1 the berry is the target of „Zjedz” and the check keeps it (D-443, D-363; `src/browser/sim/programs.ts:204-214`).
  - Slice 3 changed `EAT` to `{ kind: "eat", item: berry }` (`tests/sim/campfire.test.mjs:44`). The second half of the case now asserts that the input comes back as it went in. The first half of the same case already asserts that, since `EAT` is among `NEW_ACTIONS`.
  - So the *Verification* states a behaviour that the code no longer has, and that D-443 now contradicts. The clause still cites a test case for it, and that case passes whatever the check does with a field it does not read.
- Why it matters:
  - D-23 is an entry this change changes. By WAY-263 and WAY-364, a finding that an entry's content disagrees with the code is Important.
  - A reader of D-23 is told that the program does not name the food it eats, the opposite of D-443.
  - What the clause was there to hold — that the check drops a field an action does not read — is no longer held by this case for any action. The test diff shows it, as described above.
- What would fix it:
  - Rewrite the clause of D-23's *Verification* (for example, a program rule whose action names no item taken in without a field given to it), or drop it.
  - Make the second half of the case check that clause with an action that takes no item (for example `{ kind: "walkToCampfire", item: berry }` stored as `{ kind: "walkToCampfire" }`), or remove the redundant half.
- Contradiction: yes — D-23 (its *Verification*), against D-443 and the code of the program check.
- Evidence: `git show 81bfa931:tests/sim/campfire.test.mjs` lines 556-574 (the base `EAT` is `{ kind: "eat" }`) against the head's lines 44 and 556-574; the D-23 entry at the head.

## Minor (new)

**M18. Changed decisions keep the former names of the rewritten actions in their *Rationale* and *Rejected*.** Within the task (foundation entries). The foundation report shows this was a deliberate choice („Renaming prose that records the old state”).
- Places:
  - D-121 *Rationale* („in one discovery line with „Zasil — ognisko””, „the first lit stick reveals „Zasil — ognisko” as a lit campfire does”);
  - D-290 *Rationale* and *Rejected* („„Opatrz” stands beside „Zjedz — jagoda””, „„Zapal — ognisko” and „Zapal — patyk” would leave „Ogień””);
  - D-318 *Rationale* („„Zapal — patyk” departs from loop”).
- Why it matters: those passages read as present facts („stands beside „Zjedz — jagoda””), while the pick holds „Zjedz” and no cell „Zjedz — jagoda”. A reader of the *Rationale* meets names the game no longer has. The binding sentences are right, so this is a matter of form (WAY-364).

**M19. D-128's *Verification* gives a reason that a test of this change disproves.** Within the task (slices 17 and 18). This extends M2 of the first report.
- Place: D-128 *Verification*: „the first beaten bear is read through the function that reads the minute, since no encounter of five minutes beats a bear, so a bear beaten in a run is not held”.
- What is wrong: `tests/sim/loot.test.mjs:143` („a beaten bear puts its fur into the backpack”) beats a bear in a run with a character of 300 health (the second report of slice 21). Slice 21 dropped the same reason from D-121 but not from D-128.
- Why it matters: the entry tells a reader that a bear cannot be beaten in a run, so a test of the bear's reveal in a run looks impossible when it is not.

**M20. Tests of the catalog write out free numbers of the data as their expectation.** Within the task (slice 14, and slices 17 and 21 in the same way). In my first report this point stood under *Declined to judge*; reading D-387 whole changes that.
- Place: `tests/sim/catalog-food-fire.test.mjs:85-118` (`assert.equal(ITEMS.mushroom.food.minutes, 3)`, `ITEMS.firewood.fuel.burnMinutes, 40`, `ITEMS.torch.lightable.burnMinutes, 6`, `warmth, 0.2`, `ITEMS.driedBerry.food.satiety, 75`).
- What is wrong:
  - D-478 says „Beyond these comparisons the numbers of these items are no requirement of the game”. D-387's *Rationale* gives the rule that „no test presents the data's current values as its own expectation (D-82)”.
  - `guidelines/testing.md`, *Where the expected value comes from*, says the same: „Dzisiejszy wynik programu nie jest dowodem poprawności”. The 75 of the dried berry is grounded (three berries, task point 1); the others are not.
- Why it matters:
  - Task point 11 lets the cycle change exactly these numbers when a map fails. Each such change then breaks a test that holds no requirement.
  - The comparisons that D-478 names are already asserted beside them, so the pinned values add nothing.

**M21. A sentence of `guidelines/coding-saved-game.md` states the load's rule for the main hand alone, while the load holds it for every slot.** Within the task (slice 29, which rewrote the sentences around it).
- Place: `guidelines/coding-saved-game.md:127`: „a broń w ręce ma egzemplarz wtedy i tylko wtedy, gdy jest to rodzaj trzymany egzemplarzami”.
- What is wrong: `agreeGearWithPieces` (`src/browser/sim/saved-game.ts:810-818`) holds this for every slot, clothing and the shield included (report of slice 29, *Other places*).
- Why it matters: the sentence is true but narrower than the load, so a reader of the guideline does not learn that a garment or a shield in a slot must have its piece.

## Findings of the first report

- No finding of the first report changes its grade or its place.
- M2 gains the D-128 clause above (M19). Under the same heading, the *Verification* of D-121 and D-128 still describe the bear as held only „through the function that reads the minute”.
- The item of *Declined to judge* on pinned free numbers is withdrawn from that list and stands as M20.
- One fact from the slice reports confirms that M6 is a matter of coverage only, not of behaviour: the load reads the action of an activity through the same program check as a rule (`src/browser/sim/saved-game.ts:312-328`).

## Declined to judge (added)

- Working directories that slices 2 and 5 left under `.runs/` (`.runs/executor-2/`, `.runs/executor-5/`). This is a matter of the cycle's process, outside the change and outside the task.

## Checks (added)

| Command or method | Result |
|---|---|
| `git show 81bfa931…:tests/sim/campfire.test.mjs`, lines 548-575, against the head's lines 44 and 548-575 | the base case dropped the item of `eat`; the head's case compares the action with itself (I1) |
| `git grep -n "decision: D-23 " <base>` and the same at the head | the D-23 clause on the berry is held only by the case above |
| Reading `src/browser/sim/saved-game.ts:300-330` and `:689-694` | an activity's action is read through the program check; a backpack is read with every key of the data, so the loot's `+=` never meets a missing key in the product |

No test was run in this step. The checks of the first report stand. The head has not changed.

## Reaches beyond the dispatch (added)

- `src/browser/sim/saved-game.ts` (`action`, `backpack`): to judge whether partial backpacks in test fixtures (reports of slices 18 and 32) could occur in the product.
- `tests/sim/campfire.test.mjs`, the D-23 case at the base and at the head.

## Working copies

- `.runs/review-whole/decisions-part.md`: the 21 decisions, extracted to be read whole. It has been removed together with `.runs/review-whole/`. No worktree was made in this step; no remainder.

## Unread material

- Decisions of my selection read whole: 41. These are the 20 of the first report and the 21 of this handoff: D-401, D-443, D-380, D-310, D-63, D-72, D-121, D-175, D-177, D-183, D-193, D-23, D-290, D-318, D-333, D-337, D-340, D-387, D-450, D-454, D-459. No decision that bears on the change stays unread in part. The other decisions of the index were read in their binding sentences in the index, as the method gives.
- Foundation reports: `foundation-report.md` and `foundation-report-2.md`, read whole.
- Executor reports: every report the first handoff names, now read whole.
- Guideline files: as in the first report; `guidelines/coding-balance-instrument.md` is still not read, since no file of `balance/` changed.
- Glossary of the product and of the-way: not read, as in the first report. The word „loot” stands in D-187, D-189 and D-245 for what a completion brings out, and in D-340 and D-480 for what a beaten attack leaves (foundation report, *Searches not found or unclear*). No sentence I found is misread for the lack of a glossary entry, so I name it here and not as a finding.

## Searches not found or unclear

- A test of this change that holds what D-23's *Verification* claims about the berry: none found (I1).
- A test of „Napraw — Włócznia” at 9 and 10 lost blows: none found, as in the first report. The probe there shows the requirement met.
