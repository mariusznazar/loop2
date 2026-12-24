PASS d463e7f5

Range 4811edff..d463e7f5: merge 965b8f56 of origin/main 522b22f6, then b9533062 and d463e7f5. Compared with git's own automatic merge of the same two parents, so that what was written by hand stands alone.

## Findings

Critical: none. Important: none.

### Minor

1. `src/browser/view/scene-fight-frame.ts:257` (with `src/browser/sim/data/movements-branches.ts:205`): the creature flinches before the thrown weapon reaches it. The creature's answer starts with the character's step. The wolf's "hurt" lasts 300 ms (images of 100 ms) and then it stands in its idle frame; at „Rzuć” the hand lets go at 250 ms and the weapon lands at 350 ms. At „Uderz” the blow lands at 150 ms, in the middle of the flinch, so this came with the flight. The merge agent's own `a screenshot of the walk, kept with the original record` shows it: the wolf crouches from the wind-up on and stands upright in the frame where the power's sign appears. D-831 asks only that action and answer play together, so no entry is broken. Fix: start the creature's answer at a throw later, or let the hand go earlier.
2. D-480 and D-481 still name D-71 twice in *Relations* (carried over from the first review).
3. D-791 still does not name in *Relations* D-774 and D-771, on which its binding sentence rests (carried over from the first review).

The two other Minors of the first review are gone: the comment above `THROWS` is true now, and the header of `carried-documents.mjs` names the six documents the file holds.

## Do the two sides hold together

- Foundation: every sentence of `decisions.md` that either side added, and every one neither removed, stands in the result, except for the intended rewording in D-305, D-306 (a line break), D-832 and D-833. The line of D-147 *Rejected* about a sign beside the creature is gone because main removed it.
- Marks of faulty rules (D-305) and the new actions: `returns` and `brings` are read in `putsIn` only from other rules in play, with the item compared, so a dead or unbought „Rozbierz”/„Przywołaj” silences no mark; tests hold both directions. „Napaść możliwa za mniej niż” with 0 is never fulfilled (`attack-cooldown.ts` gives at least 0), so the lowest value 0 is right.
- Saved game 32: `carried-document-30.mjs` is byte for byte main's. `DOCUMENT_OF_31` differs from main's `DOCUMENT` of version 31 only in the branches, the practice and the discoveries the report names. Versions 24 to 31 are carried, and 31 is refused as the current one. The tests of the seven trees and of „Przywołaj”/„Wielka odnowa” moved from document 30 to 31, with no assertion lost.

## Written beyond resolving lines

- Flight of the thrown weapon: length of the movement unchanged (450 ms); whole weapon drawn from the hand's last place, mirrored to the left, none under reduced motion, sign of the power from the landing. Matches D-832 and D-833. See Minor 1.
- Sign of „Kopnij w łapę”: stands from the kick to the end of the last turn, as D-771 and D-833 say; readable at the wolf's fore paws in `kick-sign-final-colour.png`. On the phone picture it is small but visible; that picture is from before the final colour.
- D-832 and D-833: the new sentences match the code, and both name the choice as the change's maker's, not the human's.

## The claim about the measurement

It holds: none of the 24 files under `src/browser/sim/` that differ from f50e8bf1 changes what a map measures, so the `progression` measurement on f50e8bf1 need not be repeated.

- By reading: the new `ruleFaults` is written in `game.ts`, `programs.ts`, `skills.ts`, `first-rule.ts` and `reset-scope.ts`, and nothing that picks an action, draws or resolves a fight reads it. The rule counts are summed each minute instead of at the end of a span, and play does not read them. `gatheringAmount` is the moved expression. `attackContext` is used by the readouts and the marks. `addsToBackpack` is read by the marks alone. `encounterTurns` serves the screen. The rest is data of pictures and hints. `balance/` and `tests/sim/reference-programs.mjs` do not differ.
- By running: the instrument at f50e8bf1 and at d463e7f5 gave the same output, character for character, in 104 of 104 comparisons: all 47 reference programs, each on 2 of the 29 maps with 15 seeds, 8 loops of 8 hours and 2 campaigns. This is a sample and no `progression` measurement. Probe: `reports/review-merge-probes/measure-compare.mjs` (needs the two versions unpacked and compiled beside it).

## Declined to judge

- Whether the look of the flight and of the sign pleases; the human has not confirmed either.

## Checks

- Focused tests, 754 in the files of carried versions, saved game, marks of rules, item sources, movements, fight frame and plan, signs, held things, drawings list: 754 pass, exit 0. A first run was cut by my own limit of 170 s (exit 124), with no result taken from it.
- `node scripts/build.mjs --check`: exit 0. Prettier on the changed ts, tsx, mjs and css files: clean.
- `foundation_check.py`: 0 errors, exit 0. `check_instructions.py`: 0 errors, exit 0.
- Not run: the whole of `tests/sim` and `tests/view` on d463e7f5 (the merge agent ran them on 965b8f56 and b9533062; CI runs on the request), `tests/balance`, `tests/invariants`, `tests/quality`, eslint, `tests/browser`, `tests/deploy`, the account server's tests, stryker, `progression`; reasons: already run by the merge agent or by CI, or not mine to start. No browser was opened: I read the merge agent's pictures.
- None took longer than 15 minutes.
- Invariant tests changed: `save-version` and `saved-game-reader` (raised to 32, document 31 added), `scene-picture-coverage` (`fight-coverage.test.mjs` widened to throws). None weakened.

## Reaches beyond the dispatch

None.

## Working copies

`.runs/review-merge-2/` in this worktree, removed. The only files kept are this report and the probe named above.

## Unread material

The hints' text and view that came with main (D-810, D-811), main's own code of the scene of a fight beyond the parts the merge touches, `README.md`.

## Searches not found or unclear

The bear, the fox and reduced motion have no picture of the kick sign or the throw to look at; tests alone cover them.
