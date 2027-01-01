FAIL fefebd3df22e2c2d3f1ad4765248c822d0eb0554

Range 4cd1e2ac5..fefebd3df, the whole change, no plan: no blocking finding comes from a slice. The code does what the task asks; both blocking findings are in `foundations/decisions.md` and its tests.

## Critical

None.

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

## Out of scope

None.

## Judged and found in order

- **Projected entries.** The sentences of D-1161 and D-1162 in the log are word for word those the task quotes. `projected.md` asks nothing more that applies: no exclusion of the project, no technology choice, no projected invariant. Their rationale and rejected options were not compared with the definition, which is outside the handoff.
- **Rows 3, 5 (part) and 6 as new entries** D-1511, D-1512, D-1513 in place of sentences of D-376, D-147, D-416: those entries hold 600, 589 and 594 binding words and the limit is 600, so the move is justified; their links `narrows` and `derives from` are right.
- **Acceptance criterion 1.** The committed test holds on every map the two things the change touches there, the draw of the attack and the numbers of the creature, with an expectation written out in the test. With the author's comparison of 408 whole runs this meets the criterion's purpose; the choice not to pin whole results is sound (`guidelines/testing.md`, *Where the expected value comes from*). I did not repeat the 408 runs.
- **Trust boundary.** The load refuses a distance that is missing, no whole number from 0, other than the tile of the character, beyond `farthest`, or present in a map run. Each guard was broken by hand and its test failed.
- **Code made for a test, reserved choices, screenshots in commits:** none found.
- **Structure.** Largest growths: `attack-cooldown.ts` 42 to 124 lines, `data/lands.ts` 185 to 258, `combat.ts` 848 to 866, `saved-game.ts` 2979 to 3002; `run.ts` shrank by 3. The removed `attackCooldownPassed` has no user left. Nothing is repeated: the health and blows of an opponent come from `opponent.ts` alone.
- **Author's walk.** Its cases follow from the task and each unchecked case is named. I looked at two of its screenshots (the journey page on desktop, the end window on a phone): the lines, the sentence, 106/106 and the counterattack of 24 are as the task gives.

## Declined to judge

- The attack on the camp tile itself (distance 0) while the character waits there: the task gives "od 0", so it is as asked.
- The conflict with the newest `origin/main` and versions 53 and 54: another step, by the handoff.
- The balance of the starting numbers: task 15 of the project's plan.

## Parts neither checked nor named

- D-1264: "The fight shows no words of that distance." (I2)

## Checks the product gives this review

- **Mutation testing** (`guidelines/testing.md`, *Mutation testing*; D-94): run in part. `attack-cooldown.ts:22-124` and the whole of `opponent.ts` with five test files: 98 changes, 93 killed, 5 survived, 2 minutes. None of the five is a gap: four do not compile (`lastCombat?.result.outcome`, a string in the list of attackers, `defence.kind`, and `...(true && …)` without the narrowing), and `<=` for `<` against a 32-bit draw differs only on an exact hit of the sum of chances.
  A second run over `saved-game.ts:1280-1288,2345-2349`, `combat.ts:668-671` and `run.ts:853-876` was stopped at the guideline's limit of 15 minutes with no result; in its place I broke four of those points by hand (below). `combat.ts:668-671` was not broken; the test "a fight keeps the numbers of the tile it began on" reads 34 minus the kick there.
- **Comparing the tests with the guidelines:** done, M2.

## Checks run

- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `python -B .the-way/task-cycle/change_file_sizes.py 4cd1e2ac5 fefebd3df`: exit 0, numbers above.
- `node node_modules/@stryker-mutator/core/bin/stryker.js run --concurrency 2 …` through `heavy.py`: first run exit 0; second stopped after about 14 minutes, last line "Initial test run succeeded. Ran 3 tests in 1 minute and 42 seconds".
- Four hand breaks in a copy of the build, `node --test --test-name-pattern="a fight on a journey keeps|a load refuses a fight whose" tests/sim/saved-game-journey.test.mjs`: exit 0 unbroken; exit 1 for each of: no comparison with the character's tile, no comparison with `farthest`, the journey read with the keys of a map's fight, the distance not kept by the attack.
- `node .runs/task-cycles/przeciwnicy-krain/reports/review-whole-probe.mjs` from the worktree root (it reads `dist/`): results in I1 and M1.
- CI run 53132210715, read with `gh run view`: head `fefebd3df…`, `success` in all four parts. It is a `workflow_dispatch` run, so not yet the run on the request.

Held back, run by CI on this commit: the whole suite and full gate, all of `tests/sim` and `tests/view`, and `tests/quality` with the test of the size rule (its invariant is not marked violated, so a green run means nothing is over a threshold). Not run: the game in a browser (handoff).

## Checks over 15 minutes

None; the second mutation run was stopped just before that. It uses two processes by `--concurrency 2` and can use more where memory allows.

## Reaches beyond the dispatch

- `.the-way/foundations/decisions.md`, WAY-419, for the grade of I2.
- The author's screenshots in `mariusznazar/screenshots`, for the walk.

## Working copies

- `.runs/review-whole/` (copy of the build and tests, logs, scripts, four screenshots): removed.
- `.stryker-tmp/` and `.runs/stryker/`, made by the mutation tool: removed.
- Kept: `reports/review-whole-probe.mjs`.

## Unread material

- Decisions of my index read whole: 9 (D-142, D-1161, D-1162, D-1264, D-1470, D-1510 to D-1513). The index, 56 decisions in full, was read whole. D-22, D-147, D-376, D-416 and D-1240, which bear on the change, were read in their binding sentences, without their rationale and rejected options.
- `guidelines/styleguide-browser-view.md`: not read whole; I read its roles for text, the sections *The screen Mapy* and *The screen Wiedza* with the longest rules cut, and its lines on journeys.
- `foundations/invariants.md` and `foundations/glossary.md`: searched by the words of attacks, creatures and journeys, not read whole.
- `tests/sim/carried-document-52.mjs`: not read; CI ran its tests.

## Searches not found or unclear

- I repeated the author's search for places that still say nobody attacks on a journey, in `src`, `tests`, `guidelines`, both skills and the foundation: nothing stale besides D-142 (I1).
