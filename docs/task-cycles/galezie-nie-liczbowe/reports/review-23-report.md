PASS dd54e34a

# Review of Slice 23 (8c2a7671..dd54e34a)

No Critical or Important finding. 1 Minor. 0 out-of-scope findings.

## Minor

### M1. The last combat of the full document is now a record the game cannot make

Place: `tests/sim/saved-game-fixture.mjs`, `game.run.lastCombat.result` of `DOCUMENT`.

- `result.characterHealth` stays 100, while the two new turns end with the character at 93 and then 88. `src/browser/sim/combat.ts:493` writes the final health of the fight there. At the base both values were 100.
- `result.practice` stays `{ oneHandedCombat: 2, tending: 2 }` although one new turn is „Kopnij w łapę”, which grows „Kopanie” (`data/skills.ts`, `kicking.grownBy`).
- `gear.mainHand` still holds the club after the turn that threw it (the author names this one; D-774 says the main hand is empty after the throw).

Why it matters: the document stands for a full saved game of the current version, and later crafted cases and round trips start from it. The load reads none of these links (D-386), so every test passes and nothing a user sees is affected. `characterHealth: 88` and the practice of `kicking` would make the first two agree.

Evidence: `reports/review-23-probe.mjs`, output `head: result.characterHealth 100 last turn 88 practice {"oneHandedCombat":2,"tending":2} mainHand club` and `base: 100 100 creatureDeparted {...}`.

## Against the task (To do, point 8, and the Goal)

- Full document: the run has warm meal minutes (37, present before), the last fight has „Kopnij w łapę” and „Rzuć”, the seven branches are bought, and rules 7 to 11 hold the five actions and the condition. The new preconditions of the load test assert all of these except the meal minutes, which the `deepEqual` of the whole state round-trips.
- Version 29: ranks kept (existing case), the point of the new threshold (new case), actions and condition at the end of their lists and unseen (new cases, versions 24 to 29), two cases of a tree not known.
- No product line changed; the reader is untouched.

## Changed invariant test

`tests/sim/saved-game.test.mjs`, "a crafted document of the current version is refused whole as shape" (`invariant: save-version`): the case "a rank bought in a tree the Understanding lacks" moved from „Jedzenie” to „Krzesanie ognia”, because the document now knows „Jedzenie”. The cause is in the data of the test document. I checked that the new case is refused for its stated reason alone: the document is refused (`shape`), and loads when `fireStriking` is added to the known trees.

The other changed expectations (counts of the lists 16/18/10 to 19/23/11, two more turns) follow from the added data. The outcome of the last fight went from `creatureDeparted` to `creatureDefeated`; no case that passed for the old value was found to have lost its meaning (other tests set `creatureDeparted` themselves where they need it).

## Trust boundary

Crafted input against the new things in the full document (`reports/review-23-probe.mjs`): „Rzuć” with `berry`, with `__proto__`, with no item; „Przywołaj” with `club`, with `constructor`, with an `item` key; „Kopnij w łapę” with an extra key in a rule and in a turn; a turn that throws `berry`; the condition with a text value. Every one is refused as `shape`. The condition with value -1 loads (see Declined to judge).

## The new tests fail when what they protect breaks

In a copy of the built game:

- thresholds of `campfireCrafting` cut to end at 650: the case of the new threshold fails (`level 8, points 3` against `9, 4`);
- `attackPossibleWithin` revealed by no tree: the 6 per-version cases fail;
- restored: 9 of 9 cases of the selected names pass.

The author's two mutations of `treeDiscovered` I did not repeat.

## Declined to judge

- `tests/sim/discovery.test.mjs` fails `npx prettier --check` at the head. It is outside this range but inside the task: commit `d3cefdf4` (an earlier slice) introduced it, its parent passes. The `prettier-source-format` check of the gate is expected to be red on CI until it is formatted. The orchestrator should have it fixed.
- The load admits `attackPossibleWithin` with value -1: it reads it with the same number reading as the other numeric conditions (`program-check.ts:263-268`), which is D-213 and D-386, and this slice does not change the reader.
- The author started some test runs without reading free memory, against the cycle's rule; a matter of process, not of the change.

## Checks

- `git rev-parse HEAD` is `dd54e34a`; `.the-way` is at the pinned `49639a42`.
- `npm run build`: exit 0.
- `node --test --test-concurrency=2` on the eight files of the slice's *Checks* and `tests/sim/saved-game-made-here.test.mjs`, through the shared queue: exit 0, 239 tests, 239 pass, 0 fail, about 13 minutes. These are all the test files that import the fixture, directly or through `saved-game-documents.mjs`.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `npx eslint` and `npx prettier --check` on the three changed files: exit 0.
- `npx prettier --check tests/sim/discovery.test.mjs`: exit 1 (see Declined to judge); the same file at `d3cefdf4^`: exit 0.
- Probe `node .runs/review-23/probe.mjs` and the mutations above (single test file, outside the queue).
- Not run: `npm test`, `tests/quality`, stryker and a browser (the range changes no product code).

No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `.the-way/task-cycle/review/SKILL.md`: the method.
- `guidelines/testing.md` and `guidelines/coding.md` whole (the plan gave ranges; a guideline file is read whole).
- `src/browser/sim/completed-understanding.ts:49-117`, `combat.ts` (lines naming `characterHealth`), `program-check.ts` (actions and conditions), `data/skills.ts` (`kicking`, `fireStriking`): to verify claims and build the probes.
- A search for the importers of the fixture, to see that the focused run covers them.

## Working copies

`.runs/review-23/` under the task's worktree (build log, test log, probe, the fixture at the base, a copy of `dist` and `tests/sim` for the mutations): removed. The probe is kept as `reports/review-23-probe.mjs`; to run it again, put it in `.runs/review-23/` with `git show 8c2a7671:tests/sim/saved-game-fixture.mjs` saved beside it as `base-fixture.mjs`, after `npm run build`.

## Unread material

none of what the handoff names: D-531, save-version, saved-game-reader, D-770 to D-775, `guidelines/coding.md`, `guidelines/testing.md` and the task passage were read; of `guidelines/coding-saved-game.md` only the section the plan names (from "Wersja podnoszona razem z kształtem") and not the rest of the file. The other code and test files of the plan's *Read* were read only in the passages the diff and the probes reach.

## Searches not found or unclear

none
