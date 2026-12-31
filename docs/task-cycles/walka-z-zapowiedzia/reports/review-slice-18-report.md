PASS 4c13a1bbc93de286841291be51112e2cdc29de88

Slice 18, range `e1981db0a..4c13a1bbc`. No blocking finding. Two Minor, one Minor out of scope.

## Critical

None.

## Important

None.

## Minor

1. **The outcome of a fight is not held to a last round in which the creature acted** — `src/browser/sim/saved-game.ts`, `agreeEnd` (the early return where `round.creatureAction !== null`). A record whose last blow left the character 0 health loads with the outcome `creatureDefeated`, `characterFled` or `creatureDeparted`, and one in which both sides stand after the last round loads with `characterDied`, `creatureDefeated` or `characterFled`. All these are fields of one record that disagree and read no game data, which D-213 has the load refuse; the function already compares the outcome where the creature has no part. Minor: the section's list does not name it, the reader before the slice let it through too, no fight of the game writes it, and it harms only the player who crafts it (a wrong closing sentence, or the shorter quiet after a flight). Evidence: the last eight lines of `reports/review-slice-18-probe.mjs`, `ok=true` in each. A fix would refuse where the outcome of the last round, by the blow, the fire and „Kontra”, differs from `outcome`.
2. **Stray blank lines** — `tests/sim/saved-game-fixture.mjs`, where `characterFirst` was taken out (before `natureEnergy: 0.5` and before `exchanges` of the bear's fight). Prettier lets them stand.

## Out of scope (Minor)

3. **A loaded record with `refill: true` on an action that names no item makes the paragraph of the fight throw** — `namedItem`/`refillWords` in `src/browser/view/combat-line.ts` ("the action kick names no item"). The load admits it on purpose (`tests/sim/saved-game-admitted.test.mjs`, "a kick marked as a refill"). It is the same class as the blow outside the sequence that `4c13a1bbc` made safe, but both the throw and the admission stand at the task base `3d32afc5d`, so this slice did not make it. Only a crafted save reaches it. Evidence: the probe's line "the paragraph threw"; it was the only kind of throw among about 3,200 crafted records that loaded.

## What was verified

- **Written fights load (D-386).** 12,000 random fights by the game's own `resolveCombat` against every creature, with and without branches, enchanted clubs, throws, „Załóż”, „Ucisk”, spells, low and fractional health and energy: none refused, each state equal to its document. Counterattacks, drained defences, no strength, lost turns, burning and all three powers occurred, and so did all four outcomes.
- **Crafted input.** 40,000 documents with one value replaced or removed at a random place in the rounds, `__proto__`, `constructor` and huge numbers among the values: the load never threw, and each one it admitted loaded again after a save.
- **The tests hold the refusals.** Each of the 26 `refuse()` calls from the defences to the rounds removed one at a time from a copy of the build: `saved-game-fight.test.mjs` failed every time. This confirms the author's claim.
- **The Goal's list**, read against the code: each agreement it names is there; the old fields left the types and the reader; `data/creatures.ts` needed no change; the version is 47; the „Idź” with `besides` stays in the fixture.
- **The author's reading of "a counterattack takes no more health than there was"** is right: `blowHits` records the full damage and leaves 0, so a bound on the damage would refuse the game's own saves.
- **`namesInnerRule`** with the rule of the dodge refuses nothing new for a written game, since `ruleStarts` already names that rule.
- **The irreversible operation** is only prepared: no code that carries or replaces a save changed; the version constant is what the load, the carrying and the page compare.
- **Files outside *Change***: each follows from the removed fields, from the *Checks* or from the orchestrator's message. The removed rows of `scene-fight-frame.test.mjs` have their cause in the requirement (the creature's turn of the kind `dodge` is gone).
- **The author's walk**: script and the two wolf screenshots looked at; its cases follow from the acceptance criterion, and both pictures show minute 93, health 12, stamina 30.
- **Search for other places** by `characterFirst`, `bounced`, `toppled`, `takesTurn`: the author's list holds. Left in `src`: `scene-fight-plan.ts` and `scene-turn-looks.ts` (`takesTurn`, never set).
- No reserved choice, no code made for a test, no screenshot in the commits, no foundation entry changed.

## Declined to judge

- Fallbacks in the view for fields no longer optional, and `takesTurn` there: dead but harmless code outside *Change*, named by the author.
- Tests of Slices 19 and 20 that fail: announced by the *Goal*. Until Slice 19, refusal cases built on an old document pass there for the wrong reason.

## Checks

| Check | Result |
|---|---|
| the 14 files of *Checks* with `scene-fight-frame`, `throw`, `weapon-wear`, `encounter-gear`, `pressure`, through the queue | exit 0, 265 of 265 |
| `saved-game`, `-spells`, `-pieces`, `-tiers`, `-spells-cast`, `-suppression`, `-functions`, `carried-fields-versions`, `carried-versions` | 257 of 281 pass; the 24 failures are the announced ones (5, 9, 1, 1, 3, 2, 2, 1) and `carried-versions` passes. Headline of each read: old form of the record, 46, or a precondition of the old fight |
| `test_function_and_file_size.py`, through the queue | exit 0 |
| `npx eslint` on the four main files, `npx prettier --check` on every changed code file | clean |
| `foundation_check.py` | one error, `tests/sim/saved-game-spells.test.mjs:932`, a file of Slice 19 |
| `reports/review-slice-18-probe.mjs` | as above |

Not run: the build (the tests used the `dist/` standing in the worktree, seen to hold 47 and the words of `4c13a1bbc`; the author reports the build as exit 0); a browser walk of my own (the author's was read instead); the full gate and Stryker, as the rules give.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/sim/combat.ts`: what a fight writes, to judge the reader against it.
- `src/browser/view/combat-line.ts` and the readers of `lastCombat` found by search: whether an admitted record breaks the page.
- D-213, its first lines (`foundations/decisions.md:707-721`): cited by the code and the tests.
- `reports/executor-18-walk.test.mjs` and two screenshots: the walk.

## Working copies

`.runs/review-slice-18/` (copies of `dist/` and `tests/sim/`, the probe, a script that removed the refusals, logs): removed. The probe stays as `reports/review-slice-18-probe.mjs`; to run it, put it at `<dir>/tests/fuzz.mjs` beside copies `<dir>/dist` and `<dir>/tests/sim`, with `<dir>` under the worktree.

## Unread material

- `guidelines/coding-simulation-module.md`: a part of its table of files; its rules were read.
- `.claude/skills/loop2-play/SKILL.md`: not read, since I ran no game.

## Searches not found or unclear

- The section and its heading say version 46; 47 holds, by the handoff.
