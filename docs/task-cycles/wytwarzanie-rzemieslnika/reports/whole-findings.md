# Findings of the review of the whole change, in the reviewer's words: the blocking findings, then the Minor ones

## Critical

None.

## Important

### I1. The cards of the hatchet and of the clothing leave out what „Naostrz” and „Załataj” give back

- **Place:** `src/browser/view/knowledge-facts.ts:143-146`, `gearParts` (through `itemBaseValues`). The screen Wiedza shows the line, and the details of a chest tile repeat it (D-503).
- **What:** the line of base values writes „Napraw oddaje 10 ciosów” for the mark `repair` of the club and the spear. It writes nothing for the new marks `sharpen` (10 uses, the hatchet) and `patch` (120 minutes, five pieces of clothing).
- **Why it matters:** D-416 says the card holds "its base values, each number the game's data hold for the thing that the player feels in the game". Task, *To do*, point 12: in the remaining places that name actions, „Naostrz” and „Załataj” follow „Napraw”. A player reads on the card of the club what a repair gives, but cannot read it on the card of a hatchet or a tunic. The numbers stand only at the branches.
- **Evidence:** `reports/review-whole-probe-base-values.mjs`, run from the worktree's root after `npm run build`. It prints `club … · Napraw oddaje 10 ciosów · …`, but for `stoneHatchet` (`sharpen … wear: 10`) `Zbierz — Patyk o 4 min szybciej · wytrzymuje 30 użyć · wytwarzanie 15 min`, and for `fiberTunic` (`patch … minutes: 120`) `−16 % chłodu · wytrzymuje 600 min noszenia · wytwarzanie 20 min`. The reviews of slices 26 (finding 2) and 27 (Declined to judge) pointed at this place and asked that a later slice cover it; none did.
- **Note for the fix:** `tests/view/knowledge-facts.test.mjs:115` pins a line of clothing without the part. Its expectation changes by D-416.
- **Contradiction:** yes — D-416.
- **Slice:** none, a gap of the plan. Slices 26 and 27 brought the marks and held no view file; the *Goal* of slices 33 and 34 did not name this place.

### I2. The comment over `deadZone` still says the map must be lived through without fire

- **Place:** `src/browser/sim/data/maps.ts:711-712`: "with Płomyk suppressed the mage lights no fire at all, so the map must be lived through without fire."
- **What:** the task says of this very sentence (`task.md:318`): „Komentarz nad `deadZone`, „so the map must be lived through without fire”, jest odtąd prawdą tylko o magu i cykl go poprawia.” `maps.ts` is not in the change.
- **Why it matters:** it is an explicit requirement of the task that was missed. The comment gives a false reason to whoever next tunes the map: a craftsman lights a fire there with „Skrzesaj”.
- **Evidence:** `git diff --stat 1e83181b a433af13 -- src/browser/sim/data/maps.ts` prints nothing; the lines stand as quoted.
- **Contradiction:** no.
- **Slice:** a gap of the plan. The nearest is slice 37 (last commit 1d4d68a4), whose *Change* held `maps.ts` but whose *Goal* named only the comment on Zbocze — grań. The same words stand over `deadZoneClubAndBandages` in `tests/sim/reference-programs.mjs:916` ("which lays no stone and lights no fire").

## Minor

New in this review:

1. **Comments that say the archetype must be held.** `src/browser/view/item-target-pick.ts:119` ("while another archetype the Understanding holds does") and `src/browser/view/rule-picks.ts:245-246` ("when another archetype the Understanding holds teaches it", "for an action no held archetype teaches"). Since slices 14 and 34 the reason names an archetype not met too (D-289, D-310).
2. **`src/browser/sim/mending.ts:1-2`** tells the history: "„Naostrz — {narzędzie}” now, and the patching of clothing after it". Both actions stand in the file. `guidelines/coding.md`, "Comments".
3. **Comments of `BranchEffect` in `src/browser/sim/data/skills.ts`:** the comment about `flintSpare` stands above a union with other kinds, and the one about `cleanFlint` above the union shared with `cleanFlame` and `scout`, so each reads as if it described its neighbours.
4. **`TargetProperty` in `src/browser/sim/data/items.ts`:** the comment on `lightable` names „Zapal” and not „Skrzesaj”. `genitive` is optional in the type while the price text prints it with no guard; the data hold it wherever it is read today.
5. **`guidelines/coding-balance-instrument.md`, "Files of this kind", has no row for the new `balance/craftwork.mjs`** (slice 18). The table lists the instrument's other modules. The same gap for `mending.ts` was closed by the fix of slice 26.
6. **`tests/view/archetype-picks.test.mjs:101`** says „Napraw” belongs to „Wytwarzanie prostych narzędzi”, a tree that left the game; it is „Wytwarzanie broni” (D-562).
7. **`slopeBandages` and `slopeStoneCarrier` are now one program under two identifiers** (`tests/sim/reference-programs.mjs`, slice 20), so a full measurement runs the same rules twice on each map where both count. The comment says so, and nothing breaks.
8. **Clauses "which no test holds yet"** in *Verification* of D-560, D-561, D-467, D-469 and others are untrue now. The foundation report leaves them to the return step; it has to take them out.

Left open by the slice reviews, checked at this head and still standing:

9. **D-96 cited where D-563 holds the rule,** or where D-96 settles nothing: `src/browser/sim/carried-programs.ts:46,57,74,394`, `src/browser/sim/carried-save.ts:80,130,132`, `tests/sim/carried-save.test.mjs:187`, `tests/sim/carried-versions.test.mjs:145`. `tests/view/carried-notice.test.mjs:118-119` says no decision line holds the sentence, and line 133 says so of the wording; D-563 holds the first word for word (reviews of slice 13 and its fix).
10. **Comments the flint made false or incomplete** (review of slice 25, M3): `src/browser/sim/pieces.ts:80-81` ("names no action it serves yet (D-469)"), `tests/sim/pieces.test.mjs:410`, and `src/browser/view/program-editor.ts` over `actionTime` (names only the toporek) and over the price (names only pieces and nature energy). `rowOfKind` now needs no exception for a tool that shortens nothing, since the flint names what it serves.
11. **`src/browser/sim/carried-save.ts`: an unknown identifier in the Understanding's `trees` is dropped in silence,** where one in `actions` is named (review of slice 12, M3). Only a damaged or crafted document reaches it.
12. **Tests of the carrying** (reviews of slices 6 and 12): no case with a gone skill's practice both at the character and at a loop, named once; `tests/sim/carried-save.test.mjs:228` is named "carried with no loss" while its expectation holds a loss; the version 26 case asserts the programs' names and not their rules; the comment over `NOW` says "both documents" of three.
13. **`tests/sim/flint.test.mjs`** (review of slice 25): no case for an attack that interrupts „Skrzesaj” and takes neither the pieces nor the use; line 40 picks the stick by its place in the data, against `guidelines/testing.md`, "Test inputs and expected values".
14. **`tests/sim/mending.test.mjs`** (review of slice 27): every refusal and effect of „Załataj” is on the torso, so a wrong place for the cap or the leggings would pass.
15. **No test holds the range check of `flintRandom` in the strict load** (review of slice 29); the check itself is right.
16. **`guidelines/coding-simulation-module.md:55`:** the row of `mending.ts` stands before `map-card.ts`, out of the table's order (review of the fix of slice 26).

