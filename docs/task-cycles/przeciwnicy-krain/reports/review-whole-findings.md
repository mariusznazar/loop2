# Findings of the review of the whole change (reports/review-whole-report.md), in the reviewer's words

## Important

### I1. D-142 still says of every attack what now holds for maps alone (blocking, within the task)

- **Place:** `foundations/decisions.md:8071` (D-142, first paragraph), beside the title at line 8069 and the new paragraph at line 8077.
- **What is wrong:** The change retitles the entry "When can a creature attack a map run or a journey?" and adds a paragraph on journeys, but leaves the first paragraph as it was: "An attack uses the per-game-minute chance and cooldown in its map's data" and "so two continuing runs on one seed meet their first attack in the same minute". The task, *Decisions in play*, D-142, says of the second sentence: "zostaje tylko dla map" (it stays for maps only). That restriction is nowhere in the entry. The new paragraph does not withdraw it, and its "The quiet is counted as on a map" supports the wrong reading.
- **Why it matters:** Under the new title the sentence reads as true of journeys, and it is false there. An agent who changes the draw or compares two programs on one journey seed would rely on it. The author qualified the same claim in the rationale of D-22 and missed the binding sentence. Graded by WAY-263: an entry the change writes states more than the code does, without the qualification.
- **Evidence:** `reports/review-whole-probe.mjs`, part 2: one seed and one attack stream, the character on tile 0 is attacked in minute 121, on a tile 20 from the camp in minute 81.
- **Way out:** say "of a map" in both sentences. The entry has 285 words of its 600. Tests quote the second sentence in their `decision:` lines (`tests/sim/encounters.test.mjs:141`, 153, 221, 760, 806, 1009) and `tests/sim/map-card.test.mjs:84` quotes the first, so these lines change with it.

### I2. "The fight shows no words of that distance" has no check and is not named as unchecked (blocking, within the task)

- **Place:** `foundations/decisions.md:14700` (D-1264, new paragraph, second sentence); *Verification* of D-1264 is `none`.
- **What is wrong:** The change writes this part of a binding sentence (row 5 of *Settlements to record*, "bez osobnego napisu o odległości"). No invariant and no test holds it, and *Verification* does not say it is unchecked. The author's report names no test for it either.
- **Why it matters:** A later change can add such words and no test or reviewer is warned. Graded by WAY-419.
- **Evidence:** In a copy of the build I made the fight paragraph (`view/combat-line.js`) and the name in the creature's row (`view/opponent-row.js`) both add "{n} kafelków od obozu". `node --test tests/view/combat-line.test.mjs tests/view/opponent-row.test.mjs tests/view/fight-strength.test.mjs`: exit 0, 32 of 32 pass.
- **Way out:** assert in the two new journey cases of `combat-line` and `opponent-row` that the whole text is that of the same fight with other numbers, or name the part as unchecked in *Verification*.

## Minor

- **M1** (within the task). `src/browser/sim/saved-game.ts:2347-2349`: the load does not compare the distance of the fight going on with that of `lastCombat`, which is the same fight while its result is `null`. A crafted save with 2 and 0 loads (`reports/review-whole-probe.mjs`, part 1); the creature's row then uses one distance and the chronicle the other until the fight resolves and overwrites `lastCombat`. No throw and no lasting damage. The same gap exists on the base for `creatureId` and the minutes of the two records, so the new field only adds to it; a comparison of the whole record would be the better form.
- **M2** (within the task). `tests/sim/journey-attacks.test.mjs`, the comment over the last test and its name ("The map runs of before the opponents of the lands … the rule maps had then", "as before the opponents of the lands"): they tell the history of the change, which the rule *Comments* of `guidelines/coding.md` leaves to git. The rule itself, one attacker with its own chance and cooldown, says enough.

