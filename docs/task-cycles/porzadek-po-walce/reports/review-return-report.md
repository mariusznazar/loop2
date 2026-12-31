PASS b2d610a3fe7f4422ae7d64db7902584590edaf25

# Review of the return step: porzadek-po-walce

Range `625df20367b24764701e0791d2cd6dec5f76e64d..b2d610a3f`, one commit, `foundations/decisions.md` +2 -4, only the *Verification* field of D-213. `git rev-parse HEAD` is the head given.

## Critical

none

## Important

none

## Minor

none

## What was judged

- The commit takes two clauses out of the pair of examples of D-213. The form of a decision keeps a pair only for a part no test holds, so each clause may go only where a test holds its part. Both do:
  - The minutes of the actions not summing to the minute of the map run (`complies`): `tests/sim/saved-game.test.mjs`, "a crafted document of the current version is refused whole as shape", cases "counts of game minutes summing to less than the game minute" and "... to more than the game minute". The probe below shows the test fails when the check is taken out. The wider part, the agreement of fields, is held by `tests/sim/saved-game-fight.test.mjs` ("a round whose fields disagree is refused"), `tests/sim/saved-game-archetypes.test.mjs` and `tests/sim/saved-game-spells-cast.test.mjs`, each with a line `decision:` for that sentence.
  - The load filling a missing key (`violates`): the same test of `saved-game.test.mjs` deletes keys and expects a refusal ("the map run without its longest streak" and others), and `saved-game-fight.test.mjs` deletes each key of a round in turn. A load that filled a key would admit these documents. Judged by reading, no probe.
- The clauses left illustrate the parts the field names as unchecked: the exemplar, its kind guidelines, the load inside the simulation, a further refusal of a well-formed game state. No part lost both its test and its pair.
- No binding sentence, *Rationale* or *Rejected* changed in the range. The new paragraph of D-213, written earlier in the change, is held by "a reaction loads after every action the data of a creature or of a branch name": both sources of data, and the refusal once the action is out of the data.
- The task: the range changes no code, test, number or saved shape. The trust boundary `src/browser/sim/saved-game.ts` is untouched by it. No reserved choice, no invariant changed.
- The author's report: its claims on the two clauses hold. A walk through the running product is not due for a change of one decision's text.

## Declined to judge

none

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 error, 0 warn.
- `node --test --test-concurrency=2 tests/sim/saved-game.test.mjs tests/sim/saved-game-fight.test.mjs`, in the copy: exit 0, 113 pass, 187 s.
- Probe, in the copy: `if (total !== run.minute)` in `dist/browser/sim/saved-game.js` replaced by `if (false)`, then `node --test --test-concurrency=2 tests/sim/saved-game.test.mjs`: exit 1, as expected, "a crafted document of the current version is refused whole as shape" fails at "counts of game minutes summing to less than the game minute".
- The tests ran on the `dist/` found in the worktree, not on a fresh build; it is newer than `src/browser/sim/saved-game.ts`, and the range changes no source.
- Free memory before the runs: 15.6 GB.
- Not run: the full gate, held back by the handoff; CI runs it on the request.
- No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `.the-way/elements/decisions/template.md`, the rules of *Verification*: when a pair of examples may go.
- `foundations/invariants.md`, `save-version` and `saved-game-reader`: the invariants D-213 names.
- `guidelines/coding-saved-game.md`, read whole: whether it states the same as the entry. It does: the refused sum of minutes, the missing key not filled in, and the reaction compared with the data.
- `reports/review-whole-findings.md`: the Minor finding the author's report answers.
- The tests named above, and `record` in `src/browser/sim/saved-game.ts`: whether they hold the removed clauses.

## Working copies

`.runs/review-return/` (a copy of `dist/`, `tests/` and `package.json`): removed.

## Unread material

none

## Searches not found or unclear

none
