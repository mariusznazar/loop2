PASS 5a12b1aa

# Review of Slice 9 (10ee2f0e..5a12b1aa)

No blocking finding. Two Minor findings, none out of scope.

## Critical

none

## Important

none

## Minor

1. **D-376 now says no test holds the condition** (`foundations/decisions.md:9997`). The *Verification* of D-376 reads "For „Napaść możliwa za mniej niż”, which no test holds yet, an agent compares a change with the part no test holds". `tests/sim/attack-possible.test.mjs` now holds both "complies" items and "holding in combat". A later reader would compare by hand what a test already guards. Not among the slice's files; a matter for the return step.

2. **A test changes the shared game data** (`tests/sim/attack-possible.test.mjs:85-96`). "of several creatures the shortest quiet counts" assigns `MAPS.forestDeep.attackers` and restores it in `finally`. `guidelines/testing.md`, recipe `unit test`, *Data*, says a case owns the data it changes and only unmodified data is shared. No effect on a result today: the cases of one file run one after another and the value is restored. No map has several attackers and the function reads the map by identifier, so there is no other way in; other tests (`tests/sim/gear-transfer.test.mjs:223`, `tests/sim/laid-map.mjs`) do the same.

## What was checked and held

- Edges against the draw. With `left = first − minute`, "holds below {n}" agrees with the order of `run.ts` (the action's minute passes, then the draw): at 40 left a 40-minute „Obchód” picked now completes before the first possible attack is drawn, at 39 it can be cut. With 1 the condition holds from minute `first`, as the goal and D-376 give.
- The moved count: `attackCooldownPassed` gives the same answer as the removed expression on 36 000 combinations of cooldown (8 values, odd ones included), outcome (none, fled, departed), start and minute: 0 differences.
- Trust boundary (`program-check.ts`): NaN, Infinity, a string, `null`, `undefined`, an array and an object with a throwing `toString` are refused by `ProgramCheckError` by both the edit and the stored reading; −5, 1e308 and 1.5 are refused by the edit and kept by the stored reading, which is D-376 and D-213. None of them breaks the comparison in `attackPossibleWithin`.
- Tests: each of these mutants of the built `attack-cooldown.js` turns at least one case red: the fight guard off, `<` to `<=`, `floor` to `ceil`, `some` to `every`, the clamp at 0 removed. With the first assertion of the fight case removed too, its assertion on the turns' actions still catches the missing fight guard.
- Expected numbers are written by hand; no branch or value in the product is made for a test input.
- Own search for other switches over condition kinds that take a number (`healthBelow`): `program.ts`, `program-check.ts`, `condition-edits.ts` only, all three extended.
- The author's walk: its judgment (behaviour a user sees changes) agrees with the diff, its cases follow the requirements, each unchecked case has a reason. No screenshot file is in the range.

## Declined to judge

- A game in play does not reveal the condition at the first attack, although D-143 says it comes then (`newlyRevealed` reveals by `treeDiscovered` actions only): the slice's goal and the author give the branch and the reveal to Slice 10. Slice 10 has to do both, or D-143 stays unmet.
- `tests/sim/former-names.test.mjs` does not register `attackPossibleWithin`, though `guidelines/coding-content-data.md` asks for it in the same change: the slice's goal leaves the hand-written lists to later slices, and `throwWeapon`, `kickPaw` and `summon` are missing there too. I did not read the plan, so I did not confirm that a later slice names this file.
- The draw of attacks reads only `map.attackers?.[0]` (`src/browser/sim/run.ts:765`) while the condition takes the shortest quiet of all, as D-376 says: the draw is older than this change and no map has a second attacker.
- A map run completed in the middle of a fight keeps a fight with no result, so the sign of the condition stays unmet on that ended run: no rule is picked on an ended run.
- A carried save of an older version that holds the tree „Unik przed ciosem” gets the condition with no branch: Slice 10's matter; the goal accepts this on the task's branch.
- The other red lists the author names (`data.test.mjs`, `rule-pick-data.test.mjs`, `program-editor.test.mjs`): announced by the slice's goal; I did not rerun them.

## Checks

- `npm run build`: exit 0 (7.3 GB free before).
- `npm run typecheck`: exit 0.
- `node --test --test-concurrency=2 tests/sim/attack-possible.test.mjs tests/sim/conditions.test.mjs tests/sim/encounters.test.mjs tests/view/condition-edits.test.mjs`: 79 tests, 77 pass, 2 fail, both in `encounters.test.mjs` ("an ending exploration and first wolf …", "first chill and attack in one minute …"). Their differences are `throwWeapon`, `kickPaw` and `summon` of earlier slices, nothing of this one; I did not rerun them on the base.
- `python -B tests/quality/test_function_and_file_size.py` through the shared queue: 2 tests OK.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `npx eslint src/browser/sim src/browser/view/condition-edits.ts tests/sim/attack-possible.test.mjs`: no output; `npx prettier --check src/browser tests/sim/attack-possible.test.mjs`: all files match.
- Probe of the equivalence and of hostile values, and the mutants: run on a copy of `dist/` and the test as described above.
- Not run: `npm test` (the handoff forbids it), mutation testing with Stryker (belongs to the review of the whole change), a browser walk of my own, a `progression` measurement.
- No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `foundations/decisions.md`, D-143 whole: found by searching the label; it says when the condition enters the Understanding.
- `src/browser/sim/run.ts` (the minute of the draw), `combat.ts` (`viewOf`), `understanding.ts` (`newlyRevealed`), `completed-understanding.ts`, `saved-game.ts` (the reading of `lastCombat` and the start of the quiet), `data/maps.ts` (attackers), `data/skills.ts` (the tree „Unik przed ciosem”): callers and contracts of the change.
- `tests/sim/former-names.test.mjs`: the register the content-data guideline names.
- `guidelines/styleguide-browser-view.md`: AGENTS.md asks for it before a change of a `browser-view` file.

## Working copies

`.runs/review-9/` (a copy of `dist/`, the test, its fixture and a probe script): removed. No git worktree was made. No tracked file changed; `git status` is clean.

## Unread material

- `guidelines/styleguide-browser-view.md` (not named by the dispatch): only its opening and part of the table of roles; the one changed view line draws nothing.
- D-771, D-773, D-774, D-775: not read whole; the slice implements D-376 and D-772.
- Otherwise none.

## Searches not found or unclear

none
